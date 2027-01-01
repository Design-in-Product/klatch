import { Hono } from 'hono';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { parseClaudeCodeSession, parseClaudeCodeSessionFromContent } from '../import/parser.js';
import { parseClaudeAiConversation } from '../import/claude-ai-parser.js';
import { extractFromZip } from '../import/claude-ai-zip.js';
import { scanClaudeCodeSessions, scanExportedSessions, encodeProjectDirName, getClaudeProjectsDir } from '../import/session-scanner.js';
import { importKlatchPackage } from '../import/klatch-import.js';
import { resolveImportEntity } from '../import/entity-resolve.js';
import { guessEntityName } from '../import/entity-guess.js';
import { getExportRoot } from '../paths.js';
import { importSession, findChannelByOriginalSessionId, createChannelBySessionIdResolver, getImportConflictInfo, countChannelsByOriginalSessionId, findOrCreateProject, findOrCreateProjectWithMatch, findUniqueProjectByName } from '../db/queries.js';
import { MODEL_ALIASES, AVAILABLE_MODELS } from '@klatch/shared';
import type { ModelId } from '@klatch/shared';
import { readJsonBody } from './json-body.js';
import { readFormBody } from './form-body.js';
import { rejectOversizeBeforeRead as rejectOversizeHeader } from './size-cap.js';

// Max file size for imports (50 MB)
const MAX_IMPORT_SIZE = 50 * 1024 * 1024;

/**
 * Refuse an oversized multipart upload BEFORE `c.req.formData()` reads it.
 *
 * The fall-through rules and the Round 151 measurement behind them now live in
 * `size-cap.ts`, shared with `files.ts`, which got the same guard in Round 218.
 * This wrapper exists to hold the *import* family's sentence and cap; read
 * `size-cap.ts` for why the message is a callback rather than a shared string.
 *
 * The message reports the envelope size and says "uploaded", deliberately —
 * `rejectOversizeFile` below reports the file's own size and does not. Keeping
 * the two sentences distinguishable is how anyone reading a support report can
 * tell which check answered.
 */
function rejectOversizeBeforeRead(c: any): Response | null {
  return rejectOversizeHeader(
    c,
    MAX_IMPORT_SIZE,
    (declared, max) =>
      `File too large (${Math.round(declared / 1024 / 1024)}MB uploaded). Maximum is ${max / 1024 / 1024}MB.`
  );
}

/**
 * The exact per-file cap check — now read from `file.size`, not from the copy.
 *
 * `rejectOversizeBeforeRead` above handles the common case, but it deliberately
 * falls through when Content-Length is absent or malformed. On that fall-through
 * the request body has been buffered by `formData()` and the file is over the
 * cap — and every site here used to spend a SECOND full copy on
 * `await file.arrayBuffer()` before looking at its `byteLength`, purely to
 * learn a number `file.size` already had.
 *
 * Measured on 2026-09-05 (Round 154, `probe-accepted-multipart-allocation.mts`,
 * arm F) on a 45.3 MB payload: refusing on `file.size` peaks at 153.8 MB over
 * baseline (3.40x the file); refusing on `arrayBuffer.byteLength` peaks at
 * 249.1 MB (5.50x). 95.3 MB — more than two full copies of the file — spent to
 * reject it. The same arm verified `file.size === (await file.arrayBuffer())
 * .byteLength` on a real multipart File rather than taking it from the spec,
 * because the cap's correctness rides on the two being the same authority.
 *
 * This does NOT change what size is allowed. Same threshold, same message, same
 * status; it only stops making the copy before deciding not to use it.
 */
function rejectOversizeFile(c: any, file: File): Response | null {
  if (file.size <= MAX_IMPORT_SIZE) return null;
  return c.json({
    error: `File too large (${Math.round(file.size / 1024 / 1024)}MB). Maximum is ${MAX_IMPORT_SIZE / 1024 / 1024}MB.`,
  }, 400);
}

/**
 * Stat a validated import path, turning a refused or absent file into a 403/404
 * response instead of a thrown error.
 *
 * `fs.existsSync` returns `false` for both "does not exist" and "exists but the
 * process can't read it" (EACCES/EPERM) — it can't tell them apart. A guard of
 * the shape `if (!existsSync(p)) return 404` therefore reports "File not found"
 * for a file that is actually there and just refused, which sends the reader to
 * a fix (re-type the path) that cannot work. Statting directly and reading the
 * thrown error's `code` keeps the two cases distinct.
 */
function statImportPathOrError(c: any, expandedPath: string): fs.Stats | Response {
  try {
    return fs.statSync(expandedPath);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === 'EACCES' || code === 'EPERM') {
      return c.json({ error: 'Permission denied reading file' }, 403);
    }
    return c.json({ error: 'File not found' }, 404);
  }
}

/** Expand ~ to home directory safely using os.homedir() */
function expandHome(filePath: string): string {
  if (filePath.startsWith('~/') || filePath === '~') {
    return path.join(os.homedir(), filePath.slice(1));
  }
  return filePath;
}

/**
 * Outside review K2: an absolute, traversal-free path was still unscoped --
 * any file the server process could read was importable, not just a
 * conversation export. `~/.claude/projects` (where sessions actually live)
 * and `~/Downloads` (where a browser puts a claude.ai export or a Klatch
 * package) are the two places an import legitimately starts from.
 *
 * Additive, `path.delimiter`-separated, matching `KLATCH_EXTRA_SESSION_ROOTS`
 * in session-scanner.ts: a misconfigured extra root adds nothing rather than
 * locking the user out of their own default roots. Tests use this to point
 * at fixtures without widening what the running server accepts.
 */
function getAllowedImportRoots(): string[] {
  const roots = [getClaudeProjectsDir(), path.join(os.homedir(), 'Downloads')];
  const extra = process.env.KLATCH_EXTRA_IMPORT_ROOTS?.trim();
  if (extra) {
    for (const entry of extra.split(path.delimiter)) {
      const trimmed = entry.trim();
      if (trimmed) roots.push(trimmed);
    }
  }
  return roots;
}

function isUnderRoot(resolved: string, root: string): boolean {
  const resolvedRoot = path.resolve(root);
  const relative = path.relative(resolvedRoot, resolved);
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative));
}

/**
 * Validate that a resolved path is an absolute path, doesn't escape via
 * directory traversal, and sits under one of `getAllowedImportRoots()`.
 * Returns the resolved path or null if invalid.
 */
function validateImportPath(filePath: string): string | null {
  const resolved = path.resolve(filePath);
  // Must be absolute (resolve guarantees this, but belt-and-suspenders)
  if (!path.isAbsolute(resolved)) return null;
  // Block obvious traversal patterns in the original input
  if (filePath.includes('..')) return null;
  if (!getAllowedImportRoots().some((root) => isUnderRoot(resolved, root))) return null;
  return resolved;
}

const app = new Hono();

/**
 * GET /import/claude-code/sessions
 *
 * Scan ~/.claude/projects/ for available Claude Code sessions.
 * Returns sessions grouped by project, with dedup detection.
 */
app.get('/import/claude-code/sessions', async (c) => {
  try {
    const projects = await scanClaudeCodeSessions();

    // Also scan the repo's exports/sessions/ directory for cloud agent sessions.
    // The repo root, not the working directory: the server is launched from
    // `packages/server`, so a working-directory lookup resolved to a path that
    // has never existed and the scan silently returned nothing (Round 233).
    // `getExportRoot()` is that root, with `KLATCH_EXPORT_ROOT` as the override a
    // probe needs to isolate the export corpus — `CLAUDE_CONFIG_DIR` moves the
    // session roots and cannot reach this one (Round 235).
    const exported = await scanExportedSessions(getExportRoot());
    if (exported) {
      projects.push(exported);
    }

    // Attach a proposed entity name to each session so the import UI can
    // pre-fill the confirm step rather than asking the user to invent one.
    // The guess ships with its `basis` and `rationale` — a confirmation the
    // user can't evaluate is a rubber stamp, and a plausible wrong name is
    // likelier to be waved through than a blank field.
    const projectsWithGuesses = projects.map((p) => ({
      ...p,
      sessions: p.sessions.map((s) => ({
        ...s,
        entityGuess: guessEntityName(s.firstUserMessage, p.projectName ?? s.projectName),
      })),
    }));

    const totalSessions = projects.reduce((sum, p) => sum + p.sessions.length, 0);
    return c.json({
      projects: projectsWithGuesses,
      totalProjects: projects.length,
      totalSessions,
    }, 200);
  } catch (err) {
    return c.json({
      error: 'Failed to scan sessions',
      detail: err instanceof Error ? err.message : 'Unknown error',
    }, 500);
  }
});

/**
 * POST /import/claude-code
 *
 * Import a Claude Code JSONL session file into Klatch as a new channel.
 *
 * Accepts either:
 * - JSON body: { sessionPath: string, channelName?: string, forceImport?: boolean }
 * - Multipart form data: file (.jsonl), channelName?, forceImport? (for cloud agent uploads)
 *
 * Returns: 201 with ImportResult, or 400/404/409 on error.
 */
app.post('/import/claude-code', async (c) => {
  const contentType = c.req.header('content-type') || '';

  if (contentType.includes('multipart/form-data')) {
    // ── File upload path (cloud agent sessions) ──
    const early = rejectOversizeBeforeRead(c);
    if (early) return early;
    const formData = await readFormBody(c);
    const file = formData.get('file');
    if (!file || !(file instanceof File)) {
      return c.json({ error: 'No file uploaded. Please choose a session file (.jsonl).' }, 400);
    }
    if (!file.name.endsWith('.jsonl')) {
      return c.json({ error: 'File must be a Claude Code session file (.jsonl).' }, 400);
    }
    const oversize = rejectOversizeFile(c, file);
    if (oversize) return oversize;
    const arrayBuffer = await file.arrayBuffer();
    const channelName = formData.get('channelName') as string | null;
    const forceImport = formData.get('forceImport') === 'true';
    const entityName = formData.get('entityName') as string | null;
    const entityId = formData.get('entityId') as string | null;
    const content = Buffer.from(arrayBuffer).toString('utf-8');
    const session = parseClaudeCodeSessionFromContent(content);

    return processClaudeCodeImport(c, session, channelName || undefined, forceImport, true, {
      entityId: entityId || undefined,
      entityName: entityName || undefined,
    });
  } else {
    // ── Path-based import (local sessions) ──
    const { sessionPath, channelName, forceImport, entityName, entityId } = await readJsonBody<{
      sessionPath: string;
      channelName?: string;
      forceImport?: boolean;
      /** Confirmed entity name — reused if one already has it, minted otherwise. */
      entityName?: string;
      /** Existing entity chosen explicitly; wins over entityName. */
      entityId?: string;
    }>(c);

    if (!sessionPath) {
      return c.json({ error: 'sessionPath is required' }, 400);
    }
    if (!sessionPath.endsWith('.jsonl')) {
      return c.json({ error: 'File must be a Claude Code session file (.jsonl).' }, 400);
    }

    const expandedPath = validateImportPath(expandHome(sessionPath));
    if (!expandedPath) {
      return c.json({ error: 'Invalid file path' }, 400);
    }
    const stat = statImportPathOrError(c, expandedPath);
    if (stat instanceof Response) return stat;
    if (stat.size > MAX_IMPORT_SIZE) {
      return c.json({ error: `File too large (${Math.round(stat.size / 1024 / 1024)}MB). Maximum is ${MAX_IMPORT_SIZE / 1024 / 1024}MB.` }, 400);
    }

    const session = await parseClaudeCodeSession(expandedPath);
    return processClaudeCodeImport(c, session, channelName, forceImport === true, false, {
      entityId,
      entityName,
    });
  }
});

/**
 * Why a session produced no turns, in words that name something the reader can act on.
 *
 * Theseus, Round 242 §4a: importing a 583 KiB subagent transcript returned
 * `Session is empty — no conversation events found`. Every word of that was true and none of it
 * was actionable — the file is visibly not empty, and the actual cause (it is a subagent
 * sidechain, which Klatch imports as part of its parent session, never on its own) appeared
 * nowhere. A refusal that misattributes its own cause sends the reader to a fix that does not
 * exist; the same failure mode `scripts/lib/probe-corpus-sessions.mts` was built to remove from
 * the probe side.
 *
 * The four causes are genuinely different and have different remedies, so they get different
 * sentences. Ordered most-specific first.
 */
function describeEmptySession(session: import('../import/parser.js').ParsedSession): string {
  const i = session.integrity;
  const events = i?.eventCount ?? session.eventCount ?? 0;

  if (events === 0) {
    return 'Session is empty — no events could be read from this file';
  }

  if (i && i.conversationEvents === 0 && i.sidechainEvents > 0) {
    // "N of M", not "all M": a subagent file also carries a few non-conversation events
    // (system, progress), so claiming all of them are sidechain would be wrong in the
    // direction that gets a reader to stop trusting the number.
    return `This is a subagent transcript, not a session — ${i.sidechainEvents} of its ` +
      `${events} events are subagent sidechain, and none of the remainder is a conversation ` +
      `message. Klatch imports subagent work as part of its parent session; import that instead — ` +
      `it is the <session-id>.jsonl file, where <session-id> is the name of the folder that holds ` +
      `this file's "subagents" folder, and it sits beside that folder rather than inside it.`;
  }

  if (i && i.conversationEvents === 0) {
    const types = Object.keys(i.unrecognizedEventTypes).join(', ') || 'none';
    return `Session is empty — read ${events} events, none of them a conversation message ` +
      `(event types present: ${types})`;
  }

  if (i) {
    return `Session is empty — ${i.conversationEvents} conversation events read, but none of ` +
      `them is a human prompt, so there is no turn to import ` +
      `(${i.injectedUserEventsFiltered} user events were tool results or other machine-authored text)`;
  }

  return 'Session is empty — no conversation events found';
}

/** Shared import logic for Claude Code sessions (both path-based and uploaded) */
function processClaudeCodeImport(
  c: any,
  session: import('../import/parser.js').ParsedSession,
  channelName: string | undefined,
  forceImport: boolean,
  isCloudUpload: boolean,
  /**
   * The entity the user confirmed this session belongs to (xian, 2026-08-08:
   * Klatch guesses, the user confirms). Omit both fields and the import binds
   * to the default entity exactly as it did before — every pre-existing
   * caller and the ~49 already-imported channels are unaffected.
   */
  confirmedEntity?: { entityId?: string; entityName?: string },
) {
  // Validate non-empty
  if (session.turns.length === 0) {
    return c.json({ error: describeEmptySession(session) }, 400);
  }

  // Check for duplicate import (skip if forceImport)
  if (session.sessionId && !forceImport) {
    const existing = findChannelByOriginalSessionId(session.sessionId);
    if (existing) {
      const conflict = getImportConflictInfo(existing.id);
      return c.json({
        error: 'duplicate',
        existingChannelId: existing.id,
        existingChannelName: existing.name,
        existingMessageCount: conflict.messageCount,
        hasNewMessages: conflict.hasNewMessages,
        nativeMessageCount: conflict.nativeMessageCount,
        sessionId: session.sessionId,
      }, 409);
    }
  }

  // Generate channel name, with disambiguation suffix for fork-again imports
  let name = channelName || generateChannelName(session.cwd, session.firstTimestamp);
  if (forceImport && session.sessionId) {
    const existingCount = countChannelsByOriginalSessionId(session.sessionId);
    if (existingCount > 0) {
      name = `${name} (${existingCount + 1})`;
    }
  }

  // Resolve model: map legacy IDs to current ones
  const resolvedModel = resolveModel(session.model);

  // Read project context files (best-effort, only if cwd exists locally)
  let claudeMd: string | undefined;
  let memoryMd: string | undefined;
  const cwdExistsLocally = session.cwd && fs.existsSync(session.cwd);

  if (session.cwd && cwdExistsLocally) {
    const claudeMdPath = path.join(session.cwd, 'CLAUDE.md');
    try {
      if (fs.existsSync(claudeMdPath)) {
        claudeMd = fs.readFileSync(claudeMdPath, 'utf-8');
      }
    } catch { /* best-effort — file may be unreadable */ }

    // Claude Code replaces every non-alphanumeric character with '-', not just '/'.
    // The old `replace(/\//g, '-')` therefore missed any path containing '.', '_' or a
    // space, so this lookup silently found nothing and no project memory was injected.
    const encodedCwd = encodeProjectDirName(session.cwd);
    if (encodedCwd) {
      const memoryMdPath = path.join(
        getClaudeProjectsDir(), encodedCwd, 'memory', 'MEMORY.md'
      );
      try {
        if (fs.existsSync(memoryMdPath)) {
          memoryMd = fs.readFileSync(memoryMdPath, 'utf-8');
        }
      } catch { /* best-effort — file may be unreadable */ }
    }
  }

  // ── Create/find project ──
  // For local sessions: match by exact cwd (existing behavior)
  // For cloud uploads: try exact cwd first, then fall back to basename matching
  let projectId: string | undefined;
  if (session.cwd) {
    const instructions = claudeMd || '';
    const projectName = path.basename(session.cwd);

    if (cwdExistsLocally) {
      // Local cwd: exact match by cwd (existing behavior)
      const project = findOrCreateProject(
        projectName, instructions, 'claude-code',
        { cwd: session.cwd }, 'cwd', session.cwd, memoryMd || ''
      );
      projectId = project.id;
    } else {
      // Cloud cwd: try exact cwd match first, then fall back to basename
      const project = findOrCreateProject(
        projectName, instructions, 'claude-code',
        { cwd: session.cwd }, 'cwd', session.cwd, memoryMd || ''
      );
      projectId = project.id;

      // If a new project was just created with the cloud cwd, check if an existing
      // project with the same basename already has real content (instructions/memory).
      // If so, link to the existing one instead and clean up the empty new one.
      if (!project.instructions && !project.memory) {
        const existing = findUniqueProjectByName(projectName);
        if (existing && existing.id !== project.id) {
          projectId = existing.id;
        }
      }
    }
  }

  // Resolve the owning entity from what the user confirmed. Reuse-by-name is
  // what turns five confirmed "Daedalus" imports into one Daedalus whose
  // transcript spans all five, rather than five look-alike entities.
  let resolvedEntity: ReturnType<typeof resolveImportEntity>;
  try {
    resolvedEntity = resolveImportEntity({
      entityId: confirmedEntity?.entityId,
      entityName: confirmedEntity?.entityName,
      model: resolvedModel,
    });
  } catch (err) {
    return c.json({ error: err instanceof Error ? err.message : 'Invalid entity' }, 400);
  }

  // Import into database
  const result = importSession({
    channelName: name,
    source: 'claude-code',
    sourceMetadata: {
      originalSessionId: session.sessionId,
      cwd: session.cwd,
      gitBranch: session.gitBranch,
      slug: session.slug,
      version: session.version,
      eventCount: session.eventCount,
      firstTimestamp: session.firstTimestamp,
      lastTimestamp: session.lastTimestamp,
      compactionSummary: session.compactionSummary,
      importedAt: new Date().toISOString(),
      claudeMd,
      memoryMd,
      ...(isCloudUpload ? { cloudUpload: true } : {}),
    },
    model: resolvedModel,
    turns: session.turns,
    projectId,
    entityId: resolvedEntity.entityId,
  });

  // DRIFT CANARY.
  // A Claude Code schema change that empties every turn while preserving turn boundaries
  // used to return `201 Created, messageCount: 0` — a successful import of nothing, with
  // the operator learning exactly as much as if it had worked. The parsers are frozen
  // (see docs/import-pipeline-review-2026-08-28.md), and a frozen parser whose failure
  // mode is silent is worse than a deleted one. This is the price of freezing safely.
  //
  // The same discipline already exists for our OWN format at
  // import/klatch-import.ts:189, where an unrecognized format_version is refused outright
  // with the comment "accepting a version we don't recognize would silently drop fields we
  // can't model — the worst kind of fidelity loss." We were version-disciplined exactly
  // where we control the format and version-blind exactly where we don't.
  if (session.turns.length > 0 && result.messageCount === 0) {
    return c.json({
      error:
        `Import produced no messages from ${session.turns.length} parsed turn(s). ` +
        `This usually means the Claude Code transcript format has changed and the parser ` +
        `no longer recognizes message content. Nothing was written.`,
      turnsParsed: session.turns.length,
      versionsSeen: session.versions,
      integrity: session.integrity,
    }, 422);
  }

  return c.json({
    ...result,
    sessionId: session.sessionId,
    ...(resolvedEntity.entityId
      ? {
          entityId: resolvedEntity.entityId,
          entityDisposition: resolvedEntity.disposition,
          // The name as stored, so the client's result line can name the record
          // it wrote to instead of echoing what the user typed (Round 207 arm D).
          entityName: resolvedEntity.entityName,
          // Present only when the confirmed name was carried by more than one
          // entity — i.e. exactly when the binding above was an arbitrary pick.
          ...(resolvedEntity.sameNameEntityIds
            ? { sameNameEntityIds: resolvedEntity.sameNameEntityIds }
            : {}),
        }
      : {}),
    ...(session.skippedLines ? { skippedLines: session.skippedLines } : {}),
    // Integrity receipt: every silent drop in the parser surfaced as a number, so a
    // Claude Code format change reads as a suspicious count rather than a thin import.
    ...(session.integrity ? { integrity: session.integrity } : {}),
    // Say out loud when the transcript carried event types we walked past. `attachment`
    // is the live case: 622 of 3,096 events in a September 2026 survey, all skipped.
    ...(session.integrity && session.integrity.skippedContentBearing.total > 0
      ? {
          warning:
            `Skipped ${session.integrity.skippedContentBearing.total} event(s) that may carry content: ` +
            Object.entries(session.integrity.skippedContentBearing.byType)
              .map(([t, n]) => `${t} (${n})`).join(', ') +
            `. These event types are not yet handled by the importer.`,
        }
      : {}),
  }, 201);
}

/**
 * Generate a channel name from the session's working directory and timestamp.
 * Format: "{project} — {YYYY-MM-DD}"
 */
function generateChannelName(cwd?: string, timestamp?: string): string {
  const project = cwd ? path.basename(cwd) : 'import';
  const date = timestamp
    ? timestamp.slice(0, 10)  // "2026-03-08T..." → "2026-03-08"
    : new Date().toISOString().slice(0, 10);
  return `${project} — ${date}`;
}

/**
 * Resolve a Claude Code model ID to a Klatch-recognized model ID.
 * Falls back to DEFAULT_MODEL if unrecognized.
 */
function resolveModel(modelId?: string): ModelId | undefined {
  if (!modelId) return undefined;
  // Direct match
  if (modelId in AVAILABLE_MODELS) return modelId as ModelId;
  // Legacy alias
  if (modelId in MODEL_ALIASES) return MODEL_ALIASES[modelId];
  // Unrecognized — return undefined to use channel default
  return undefined;
}

/**
 * POST /import/claude-ai/preview
 *
 * Preview a claude.ai export ZIP — returns metadata about conversations,
 * projects, and memories without importing anything.
 *
 * Returns: 200 with { conversations, projects, memories }
 */
app.post('/import/claude-ai/preview', async (c) => {
  const contentType = c.req.header('content-type') || '';
  let zipBuffer: Buffer;

  if (contentType.includes('multipart/form-data')) {
    const early = rejectOversizeBeforeRead(c);
    if (early) return early;
    const formData = await readFormBody(c);
    const file = formData.get('file');
    if (!file || !(file instanceof File)) {
      return c.json({ error: 'No file uploaded. Send a ZIP file as "file" in multipart form data.' }, 400);
    }
    if (!file.name.endsWith('.zip')) {
      return c.json({ error: 'File must be a .zip file' }, 400);
    }
    const oversize = rejectOversizeFile(c, file);
    if (oversize) return oversize;
    const arrayBuffer = await file.arrayBuffer();
    zipBuffer = Buffer.from(arrayBuffer);
  } else {
    const body = await readJsonBody<{ zipPath: string }>(c);
    const { zipPath } = body;
    if (!zipPath || !zipPath.endsWith('.zip')) {
      return c.json({ error: 'File must be a .zip file' }, 400);
    }
    const expandedZipPath = validateImportPath(expandHome(zipPath));
    if (!expandedZipPath) {
      return c.json({ error: 'Invalid file path' }, 400);
    }
    const stat = statImportPathOrError(c, expandedZipPath);
    if (stat instanceof Response) return stat;
    if (stat.size > MAX_IMPORT_SIZE) {
      return c.json({ error: `File too large (${Math.round(stat.size / 1024 / 1024)}MB). Maximum is ${MAX_IMPORT_SIZE / 1024 / 1024}MB.` }, 400);
    }
    zipBuffer = fs.readFileSync(expandedZipPath);
  }

  let exportData;
  try {
    exportData = extractFromZip(zipBuffer);
  } catch {
    return c.json({ error: 'Invalid ZIP file' }, 400);
  }

  const { conversations: conversationFiles, projects, memories, skippedEntries } = exportData;

  try {
    // Build conversation previews with dedup detection. One channels scan for
    // the whole export, not one per conversation — same O(items x channels)
    // shape as the browse scan. Preview only; nothing here writes channels.
    const findChannel = createChannelBySessionIdResolver();
    const conversations = conversationFiles.map(({ conversation }) => {
      const conv = conversation as {
        uuid?: string; name?: string; created_at?: string; updated_at?: string;
        project_uuid?: string; chat_messages?: unknown[];
      };

      const uuid = conv.uuid || '';
      const existing = uuid ? findChannel(uuid) : undefined;
      const projectName = conv.project_uuid ? projects.get(conv.project_uuid)?.name : undefined;

      return {
        uuid,
        name: conv.name || 'Untitled',
        messageCount: Array.isArray(conv.chat_messages) ? conv.chat_messages.length : 0,
        projectUuid: conv.project_uuid,
        projectName,
        createdAt: conv.created_at || '',
        updatedAt: conv.updated_at || '',
        alreadyImported: !!existing,
        existingChannelId: existing?.id,
      };
    });

    // Build project list (include prompt template presence for UI display)
    const projectList = Array.from(projects.values()).map((p) => ({
      uuid: p.uuid,
      name: p.name,
      documentCount: p.documentCount || 0,
      hasPromptTemplate: !!p.promptTemplate,
      hasDocsContent: !!p.docsContent,
    }));

    // Preview is where a user FIRST sees what the export holds, so an entry that would not
    // decompress has to be visible here or the undercount is invisible at the only moment the user
    // could act on it. Added only when non-empty, so a clean export's response is byte-identical
    // to what it was before — a field that always appears would change every preview's shape for
    // the sake of a case that almost never happens. unit-694 arm C.
    const unreadableEntries = skippedEntries.filter((s) => s.reason === 'decompression');

    return c.json({
      conversations,
      projects: projectList,
      memories: memories.map((m) => ({
        uuid: m.uuid,
        content: m.content.length > 200 ? m.content.slice(0, 200) + '...' : m.content,
        createdAt: m.createdAt || '',
      })),
      ...(unreadableEntries.length > 0 ? { unreadableEntries } : {}),
    }, 200);
  } catch (err) {
    console.error('Preview failed:', err);
    return c.json({
      error: `Preview failed: ${err instanceof Error ? err.message : 'Unknown error'}`,
    }, 500);
  }
});

/**
 * POST /import/claude-ai
 *
 * Import conversations from a claude.ai email export ZIP file.
 * Supports both multipart file upload and JSON body with file path.
 *
 * Multipart: Send ZIP as "file" field in multipart/form-data.
 * JSON: { zipPath: string, selectedConversationIds?: string[] } — for testing/CLI use.
 *
 * Optional: selectedConversationIds — if provided, only import matching UUIDs.
 * Omit to import all (backward compatible).
 *
 * Returns: 201 with { imported, skipped, totalImported, totalSkipped }
 */
app.post('/import/claude-ai', async (c) => {
  // Extract selectedConversationIds from JSON body (if present) before reading ZIP
  let selectedConversationIds: string[] | undefined;
  const contentType = c.req.header('content-type') || '';
  if (contentType.includes('multipart/form-data')) {
    // For multipart, selectedConversationIds comes as a form field
    const early = rejectOversizeBeforeRead(c);
    if (early) return early;
    const formData = await readFormBody(c);
    const file = formData.get('file');
    if (!file || !(file instanceof File)) {
      return c.json({ error: 'No file uploaded. Send a ZIP file as "file" in multipart form data.' }, 400);
    }
    if (!file.name.endsWith('.zip')) {
      return c.json({ error: 'File must be a .zip file' }, 400);
    }
    const oversize = rejectOversizeFile(c, file);
    if (oversize) return oversize;
    const arrayBuffer = await file.arrayBuffer();
    const selectionField = formData.get('selectedConversationIds');
    if (selectionField && typeof selectionField === 'string') {
      try {
        selectedConversationIds = JSON.parse(selectionField);
      } catch { /* ignore malformed */ }
    }
    const forceImport = formData.get('forceImport') === 'true';
    let projectAssignments: Record<string, string> | undefined;
    const assignmentsField = formData.get('projectAssignments');
    if (assignmentsField && typeof assignmentsField === 'string') {
      try {
        projectAssignments = JSON.parse(assignmentsField);
      } catch { /* ignore malformed */ }
    }

    return processImport(c, Buffer.from(arrayBuffer), selectedConversationIds, forceImport, projectAssignments);
  } else {
    const body = await readJsonBody<{ zipPath?: string; selectedConversationIds?: string[]; forceImport?: boolean; projectAssignments?: Record<string, string> }>(c);
    selectedConversationIds = body.selectedConversationIds;
    const zipPath = body.zipPath;
    if (!zipPath || !zipPath.endsWith('.zip')) {
      return c.json({ error: 'File must be a .zip file' }, 400);
    }
    const expandedZipPath = validateImportPath(expandHome(zipPath));
    if (!expandedZipPath) {
      return c.json({ error: 'Invalid file path' }, 400);
    }
    const stat = statImportPathOrError(c, expandedZipPath);
    if (stat instanceof Response) return stat;
    if (stat.size > MAX_IMPORT_SIZE) {
      return c.json({ error: `File too large (${Math.round(stat.size / 1024 / 1024)}MB). Maximum is ${MAX_IMPORT_SIZE / 1024 / 1024}MB.` }, 400);
    }
    return processImport(c, fs.readFileSync(expandedZipPath), selectedConversationIds, body.forceImport === true, body.projectAssignments);
  }
});

/** Shared import logic for the claude-ai endpoint */
function processImport(
  c: any,
  zipBuffer: Buffer,
  selectedConversationIds?: string[],
  forceImport = false,
  projectAssignments?: Record<string, string>,
) {
  let exportData;
  try {
    exportData = extractFromZip(zipBuffer);
  } catch {
    return c.json({ error: 'Invalid ZIP file' }, 400);
  }

  // `skippedEntries` is ZIP-ENTRY level (an entry that would not decompress or parse). The inner
  // `skipped` further down this function is CONVERSATION level (a duplicate not re-imported).
  // Different things; the library field is named apart from the response field on purpose.
  const { conversations: conversationFiles, projects, memories, projectMemories, skippedEntries } = exportData;

  if (conversationFiles.length === 0) {
    // "contains no conversations" was the message for two different situations and was only true
    // for one of them. unit-694 arm C measured the other: a zip whose conversation entry will not
    // decompress reaches here with an empty list, and the old text told the user their export was
    // empty when in fact it was unreadable — a different problem with a different remedy
    // (re-download the export vs. there is nothing to import).
    const unreadable = skippedEntries.filter((s) => s.reason === 'decompression');
    if (unreadable.length > 0) {
      return c.json(
        {
          error:
            `ZIP has ${unreadable.length} entr${unreadable.length === 1 ? 'y' : 'ies'} that could not be read ` +
            `(${unreadable[0].filename}: ${unreadable[0].message}). The file may be truncated or corrupt — ` +
            `try downloading the export again.`,
          unreadableEntries: unreadable,
        },
        400,
      );
    }
    return c.json({ error: 'ZIP contains no conversations' }, 400);
  }

  try {
    // Build memories text for kit briefing (shared across all conversations in this export)
    const memoriesText = memories
      .filter((m) => m.content.trim())
      .map((m) => m.content.trim())
      .join('\n');
    const memoryMd = memoriesText || undefined;

    // Build selection set for filtering (if provided)
    const selectionSet = selectedConversationIds ? new Set(selectedConversationIds) : null;

    // ── Create projects from ZIP data (8¾a: project context injection) ──
    // For each project in the ZIP, find or create a Klatch project row.
    // This happens before conversation import so channels can be linked.
    const projectIdMap = new Map<string, string>(); // ZIP project UUID → Klatch project ID

    // Reported to the client so the result panel can say "Attached to N existing
    // project(s)". An array of {uuid, name, matched} rather than a bare count:
    // per Iris's 8/19 decision the dialog renders only the aggregate today, but a
    // count in the wire shape would foreclose per-project detail without another
    // route change, and both fields are already in hand here.
    const projectResults: Array<{ uuid: string; name: string; matched: boolean }> = [];

    for (const [zipUuid, projInfo] of projects.entries()) {
      // Project instructions = prompt_template (project conventions/rules)
      // Project memory = project-scoped memories + global account memories (merged)
      const instructions = projInfo.promptTemplate || '';
      const projMem = projectMemories.get(zipUuid) || '';

      // Merge project-scoped memories with global account memories (Decision 2: don't drop)
      const memoryParts: string[] = [];
      if (projMem) memoryParts.push(projMem);
      if (memoryMd) memoryParts.push('## Account memories (from claude.ai)\n\n' + memoryMd);
      const mergedMemory = memoryParts.join('\n\n');

      const { project, matched } = findOrCreateProjectWithMatch(
        projInfo.name,
        instructions,
        'claude-ai',
        {
          originalProjectUuid: zipUuid,
          documentCount: projInfo.documentCount || 0,
          hasPromptTemplate: !!projInfo.promptTemplate,
          hasDocsContent: !!projInfo.docsContent,
          importedAt: new Date().toISOString(),
        },
        'originalProjectUuid',
        zipUuid,
        mergedMemory
      );
      projectIdMap.set(zipUuid, project.id);
      projectResults.push({ uuid: zipUuid, name: project.name, matched });
    }

    const imported: Array<{
      channelId: string;
      channelName: string;
      messageCount: number;
      artifactCount: number;
      conversationId: string;
    }> = [];
    const skipped: Array<{
      conversationId: string;
      reason: string;
      existingChannelId?: string;
    }> = [];

    // The loop below is NOT transactional — each importSession is its own transaction.
    // A throw partway through used to fall to the catch and return a bare 500, leaving the
    // channels already committed in the database and named in no response. The caller could
    // not tell "nothing happened" from "39 of 100 channels landed". We now catch per
    // conversation, record the failure, and let the batch finish.
    const failed: Array<{ conversationId: string; error: string }> = [];

    for (const { conversation } of conversationFiles) {
      const conv = conversation as { uuid?: string; name?: string; created_at?: string; updated_at?: string; project_uuid?: string };
      try {

        // Skip conversations not in the selection set (if filtering).
        // `conv.uuid &&` used to short-circuit here, so a conversation with no uuid passed
        // the filter and was imported even when the user had selected two of five hundred —
        // and, having no uuid, it then skipped the dedup check below too, so every re-run
        // added another copy. A conversation we cannot identify cannot be in the selection.
        if (selectionSet && !(conv.uuid && selectionSet.has(conv.uuid))) {
          if (conv.uuid) continue;
          skipped.push({ conversationId: '(no uuid)', reason: 'unidentifiable-under-selection' });
          continue;
        }

        const parsed = parseClaudeAiConversation(conversation);

        if (parsed.turns.length === 0) {
          if (parsed.sessionId) {
            skipped.push({ conversationId: parsed.sessionId, reason: 'empty' });
          }
          continue;
        }

        // Dedup check using the conversation UUID (skip if forceImport).
        // Deliberately the live per-call lookup, not the batch resolver used for
        // the preview above: this loop imports as it goes, so it has to see
        // channels created earlier in the same batch.
        if (parsed.sessionId && !forceImport) {
          const existing = findChannelByOriginalSessionId(parsed.sessionId);
          if (existing) {
            skipped.push({
              conversationId: parsed.sessionId,
              reason: 'duplicate',
              existingChannelId: existing.id,
            });
            continue;
          }
        }

        // Resolve project: prefer conv.project_uuid from export, fall back to user's manual assignment
        const effectiveProjectUuid = conv.project_uuid || (conv.uuid && projectAssignments?.[conv.uuid]) || undefined;
        const projectName = effectiveProjectUuid ? projects.get(effectiveProjectUuid)?.name : undefined;
        const projectId = effectiveProjectUuid ? projectIdMap.get(effectiveProjectUuid) : undefined;

        // Build channel name — just the conversation name, not prefixed with project
        // (project context comes from sidebar grouping, not the channel name)
        const convName = parsed.slug || `claude.ai — ${parsed.sessionId || 'import'}`;
        let channelName = convName;

        // Disambiguate name for fork-again imports
        if (forceImport && parsed.sessionId) {
          const existingCount = countChannelsByOriginalSessionId(parsed.sessionId);
          if (existingCount > 0) {
            channelName = `${channelName} (${existingCount + 1})`;
          }
        }

        // Build project knowledge context (equivalent of CLAUDE.md for claude.ai imports)
        const project = effectiveProjectUuid ? projects.get(effectiveProjectUuid) : undefined;
        const claudeMd = project?.docsContent || undefined;

        const result = importSession({
          channelName,
          source: 'claude-ai',
          sourceMetadata: {
            originalSessionId: parsed.sessionId,
            conversationName: parsed.slug,
            projectUuid: effectiveProjectUuid,
            projectName,
            createdAt: conv.created_at,
            updatedAt: conv.updated_at,
            eventCount: parsed.eventCount,
            importedAt: new Date().toISOString(),
            claudeMd,
            memoryMd,
          },
          turns: parsed.turns,
          projectId,
        });

        imported.push({
          ...result,
          conversationId: parsed.sessionId || '',
        });
      } catch (convErr) {
        // One conversation failing must not discard the report for the rest.
        failed.push({
          conversationId: conv.uuid || '(unknown)',
          error: convErr instanceof Error ? convErr.message : 'Unknown error',
        });
        console.error(`Import failed for conversation ${conv.uuid || '(unknown)'}:`, convErr);
      }
    }

    // All duplicates → 409 (only when there are actual skipped duplicates)
    // `projects` is reported here too, and that is not redundant: the
    // find-or-create loop above runs *before* any conversation is imported, so
    // by this point the attach has already happened. Omitting it on the 409 would
    // report zero project activity for an import that did some.
    if (imported.length === 0 && skipped.length > 0 && skipped.every((s) => s.reason === 'duplicate')) {
      return c.json({
        error: 'All conversations already imported',
        imported: [],
        skipped,
        totalImported: 0,
        totalSkipped: skipped.length,
        projects: projectResults,
      }, 409);
    }

    if (imported.length === 0) {
      // Distinguish "nothing here" from "everything we tried threw" — the second used to
      // present as the first, with the failures invisible.
      if (failed.length > 0) {
        return c.json({
          error: `All ${failed.length} conversation(s) failed to import`,
          imported: [], skipped, failed,
          totalImported: 0, totalSkipped: skipped.length, totalFailed: failed.length,
          projects: projectResults,
        }, 500);
      }
      return c.json({ error: 'No valid conversations found in ZIP' }, 400);
    }

    // P7, the case the pre-cure code was silent about: a PARTIAL zip. One corrupt entry out of two
    // imported 1 of 2 and returned 201 with no mention of the other. Reported here, non-empty only,
    // so a clean import's body is unchanged. Distinct key from `skipped` above, which counts
    // conversations not re-imported as duplicates — a success, not a loss.
    const unreadableEntries = skippedEntries.filter((s) => s.reason === 'decompression');

    return c.json({
      imported,
      skipped,
      failed,
      totalImported: imported.length,
      totalSkipped: skipped.length,
      totalFailed: failed.length,
      projects: projectResults,
      ...(unreadableEntries.length > 0 ? { unreadableEntries } : {}),
    }, 201);
  } catch (err) {
    console.error('Import failed:', err);
    return c.json({
      error: `Import failed: ${err instanceof Error ? err.message : 'Unknown error'}`,
    }, 500);
  }
}

/**
 * POST /import/klatch
 *
 * Import a canonical Klatch context package (Step 10 Phase 1 zip) into
 * Klatch. Idempotent by canonical UUIDs: re-importing into the source
 * instance attaches to existing rows; importing into a different instance
 * creates fresh rows preserving the canonical ids.
 *
 * Multipart: send the zip as `file` in multipart/form-data.
 * JSON: { zipPath: string, forceImport?: boolean } — for testing/CLI.
 *
 * Returns 201 with KlatchImportResult on success, 409 with conflict info
 * on duplicate (use `forceImport: true` to fork), 400 on invalid zip.
 */
app.post('/import/klatch', async (c) => {
  const contentType = c.req.header('content-type') || '';
  let zipBuffer: Buffer;
  let forceImport = false;

  if (contentType.includes('multipart/form-data')) {
    const early = rejectOversizeBeforeRead(c);
    if (early) return early;
    const formData = await readFormBody(c);
    const file = formData.get('file');
    if (!file || !(file instanceof File)) {
      return c.json({ error: 'No file uploaded. Send a zip as "file" in multipart form data.' }, 400);
    }
    if (!file.name.endsWith('.zip')) {
      return c.json({ error: 'File must be a .zip file' }, 400);
    }
    const oversize = rejectOversizeFile(c, file);
    if (oversize) return oversize;
    const arrayBuffer = await file.arrayBuffer();
    zipBuffer = Buffer.from(arrayBuffer);
    forceImport = formData.get('forceImport') === 'true';
  } else {
    const body = await readJsonBody<{ zipPath?: string; forceImport?: boolean }>(c);
    if (!body.zipPath || !body.zipPath.endsWith('.zip')) {
      return c.json({ error: 'File must be a .zip file' }, 400);
    }
    const expandedZipPath = validateImportPath(expandHome(body.zipPath));
    if (!expandedZipPath) return c.json({ error: 'Invalid file path' }, 400);
    const stat = statImportPathOrError(c, expandedZipPath);
    if (stat instanceof Response) return stat;
    if (stat.size > MAX_IMPORT_SIZE) {
      return c.json({ error: `File too large (${Math.round(stat.size / 1024 / 1024)}MB). Maximum is ${MAX_IMPORT_SIZE / 1024 / 1024}MB.` }, 400);
    }
    zipBuffer = fs.readFileSync(expandedZipPath);
    forceImport = body.forceImport === true;
  }

  const outcome = importKlatchPackage({ zipBuffer, forceImport });
  if (!outcome.ok) {
    if (outcome.status === 409) {
      return c.json({ error: outcome.error, ...outcome.conflict }, 409);
    }
    if (outcome.versionMismatch) {
      return c.json({ error: outcome.error, ...outcome.versionMismatch }, 400);
    }
    return c.json({ error: outcome.error }, outcome.status);
  }

  return c.json(outcome.result, 201);
});

export const importRoutes = app;
