// ── ZIP extraction for claude.ai email exports ─────────────────
// Extracts conversation JSON files and project metadata from a claude.ai export ZIP.

import AdmZip from 'adm-zip';

// Outside review K11: the 50MB cap in routes/import.ts (MAX_IMPORT_SIZE) bounds the
// compressed upload, not what a malicious entry expands to on decompression — a zip
// bomb stays under that cap on disk. Each entry's uncompressed size is in the central
// directory header, readable without decompressing, so it's checked before getData().
const MAX_DECOMPRESSED_ENTRY_SIZE = 200 * 1024 * 1024; // 200MB per entry
const MAX_DECOMPRESSED_TOTAL_SIZE = 500 * 1024 * 1024; // 500MB across the whole archive

export interface ConversationFile {
  filename: string;
  conversation: unknown;
}

export interface ProjectInfo {
  uuid: string;
  name: string;
  promptTemplate?: string;  // Project system prompt from projects.json
  docsContent?: string;     // Concatenated text from project knowledge docs
  documentCount?: number;
}

export interface MemoryItem {
  uuid: string;
  content: string;
  createdAt?: string;
}

/**
 * An entry the extractor skipped, and why.
 *
 * unit-694 arm C (2026-12-28) measured the pre-cure behaviour: a `getData()` throw — a corrupt or
 * truncated DEFLATE stream, a failed CRC — was caught by the same `catch` whose comment says
 * "Skip malformed JSON files", so a zip whose only conversation entry would not decompress returned
 * `conversations: []` with **no throw and no signal**, indistinguishable at the call site from a zip
 * whose entry carried invalid JSON. The partial case was worse: one corrupt entry out of two
 * imported 1 of 2 and reported success. The same loop's per-entry size cap throws, so the function
 * was loud about one failure and silent about another.
 *
 * This does NOT change what gets imported — skipping is still the behaviour, deliberately, since
 * dropping one bad entry is better than failing a whole export. It changes what the caller can
 * KNOW: the cause is separated and reported.
 */
export interface SkippedEntry {
  filename: string;
  /**
   * `decompression` — the bytes would not inflate or failed their CRC. The entry exists and its
   *   content is unrecoverable. This is the one a caller should surface.
   * `parse` — the bytes came out fine and were not valid JSON. The long-standing, intended skip.
   * `other` — the entry decompressed and parsed, and handling it threw anyway. Kept distinct
   *   because folding it into either of the above would misattribute a bug in this file to the zip.
   */
  reason: 'decompression' | 'parse' | 'other';
  message: string;
}

export interface ClaudeAiExport {
  conversations: ConversationFile[];
  /** Map from project UUID → project info (from projects.json) */
  projects: Map<string, ProjectInfo>;
  /** Memory items from memories.json (conversation-level) */
  memories: MemoryItem[];
  /** Project-scoped memories from memories.json, keyed by project UUID */
  projectMemories: Map<string, string>;
  /**
   * Entries that were read and dropped, with the cause. Empty on a clean export.
   * Additive: every existing caller destructures the four fields above and is unaffected.
   */
  skippedEntries: SkippedEntry[];
}

/**
 * Extract conversations and projects from a claude.ai data export ZIP buffer.
 *
 * Supports two conversation formats:
 * 1. Single `conversations.json` at root — array of conversation objects (current export format)
 * 2. Individual .json files inside a `conversations/` directory (legacy/anticipated format)
 *
 * Also extracts `projects.json` to resolve project names for conversations.
 * Skips malformed JSON files gracefully.
 */
/**
 * Join a character array into a string if the value is an array of single characters.
 * claude.ai exports sometimes store project memories as char arrays: ["*", "*", "P", "u", "r", ...]
 * Bug discovered during Theseus Day 4 testing (2026-03-14).
 */
function joinIfCharArray(value: unknown): string | null {
  if (typeof value === 'string') return value;
  if (!Array.isArray(value) || value.length === 0) return null;
  if (!value.every((v) => typeof v === 'string')) return null;
  const parts = value as string[];

  // Char array: every element is a single CODE POINT. Note [...v].length rather than
  // v.length — an astral character (any emoji) has .length === 2 in JS, so the old test
  // failed on the whole array if a single emoji appeared anywhere in the memory, and the
  // caller then fell through to '' — silent loss of the entire memory.
  if (parts.every((v) => [...v].length === 1)) return parts.join('');

  // Otherwise it is a list of whole strings. Keep all of them rather than returning null
  // and dropping the lot; a one-element array of a full string is the common real case.
  return parts.join('\n\n');
}

export function extractFromZip(zipBuffer: Buffer): ClaudeAiExport {
  const zip = new AdmZip(zipBuffer);
  const entries = zip.getEntries();
  const conversations: ConversationFile[] = [];
  const projects = new Map<string, ProjectInfo>();
  const memories: MemoryItem[] = [];
  const projectMemories = new Map<string, string>();
  const skippedEntries: SkippedEntry[] = [];

  let totalDecompressedSize = 0;
  for (const entry of entries) {
    if (entry.isDirectory) continue;

    const name = entry.entryName;
    if (!name.endsWith('.json')) continue;

    const uncompressedSize = entry.header.size;
    if (uncompressedSize > MAX_DECOMPRESSED_ENTRY_SIZE) {
      throw new Error(`ZIP entry "${name}" would decompress to ${uncompressedSize} bytes, over the ${MAX_DECOMPRESSED_ENTRY_SIZE} byte per-entry limit`);
    }
    totalDecompressedSize += uncompressedSize;
    if (totalDecompressedSize > MAX_DECOMPRESSED_TOTAL_SIZE) {
      throw new Error(`ZIP would decompress to over ${MAX_DECOMPRESSED_TOTAL_SIZE} bytes total`);
    }

    // Three different failures are possible below and they used to share one `catch` whose comment
    // named only the middle one. Each gets its own now, so the CAUSE reaches the caller. What is
    // skipped is unchanged — only what can be known about it. unit-694 arm C, 2026-12-28.
    const why = (err: unknown): string => (err instanceof Error ? err.message : String(err));

    let content: string;
    try {
      content = entry.getData().toString('utf-8');
    } catch (err) {
      // The bytes would not inflate, or failed their CRC. Not a JSON problem, and before this
      // split it was reported as one — by being reported as nothing at all.
      skippedEntries.push({ filename: name, reason: 'decompression', message: why(err) });
      continue;
    }

    let parsed: any;
    try {
      parsed = JSON.parse(content);
    } catch (err) {
      skippedEntries.push({ filename: name, reason: 'parse', message: why(err) });
      continue;
    }

    try {
      const basename = name.split('/').pop();

      // projects.json — array of project objects with uuid, name, prompt_template, docs
      if (basename === 'projects.json' && Array.isArray(parsed)) {
        for (const proj of parsed) {
          if (proj && proj.uuid && proj.name) {
            const docs = Array.isArray(proj.docs) ? proj.docs : [];

            // Extract text content from project knowledge documents (best-effort — field names vary)
            const docsTexts: string[] = [];
            for (const doc of docs) {
              const text = typeof doc === 'string' ? doc
                : (doc?.content ?? doc?.text ?? doc?.body ?? '');
              if (typeof text === 'string' && text.trim()) {
                const title = doc?.filename ?? doc?.name ?? doc?.title ?? '';
                docsTexts.push(title ? `## ${title}\n${text.trim()}` : text.trim());
              }
            }

            projects.set(proj.uuid, {
              uuid: proj.uuid,
              name: proj.name,
              promptTemplate: typeof proj.prompt_template === 'string' ? proj.prompt_template : undefined,
              docsContent: docsTexts.length > 0 ? docsTexts.join('\n\n') : undefined,
              documentCount: docs.length,
            });
          }
        }
        continue;
      }

      // memories.json — conversation-level and project-scoped memories.
      //
      // Real exports wrap the payload in a SINGLE-ELEMENT ARRAY:
      //   [{ conversations_memory: "<string>", project_memories: {...}, account_uuid }]
      // (research/claude-export-format-analysis.docx). The original code treated any
      // array as a list of memory items requiring uuid/id, so the real container was
      // skipped; the object branch was guarded by !Array.isArray and never ran; and
      // joinIfCharArray — the 2026-03-14 char-array fix — was unreachable on real data.
      // Every claude.ai import therefore produced empty memory, silently, while
      // CHANGELOG.md:182 and docs/PROMPT-ASSEMBLY.md:69 said otherwise.
      // Fixed 2026-08-28. Both container and loose-item shapes are now accepted.
      if (basename === 'memories.json') {
        const isContainer = (v: any): boolean =>
          !!v && typeof v === 'object' && !Array.isArray(v) &&
          ('conversations_memory' in v || 'project_memories' in v);

        const containers: any[] = [];
        const looseItems: any[] = [];

        if (Array.isArray(parsed)) {
          for (const el of parsed) {
            if (isContainer(el)) containers.push(el);
            else if (el && typeof el === 'object') looseItems.push(el);
          }
        } else if (parsed && typeof parsed === 'object') {
          containers.push(parsed);
        }

        // An item that carries its own uuid is a user-declared entry: emit it even when
        // the content is empty, which is the long-standing contract (see
        // memories-parsing.test.ts, "handles memory with empty content"). Entries we
        // *synthesize* from a container are skipped when they would carry nothing —
        // inventing a blank memory would put a misleading count in the import preview.
        const pushItem = (mem: any, fallbackUuid: string, skipIfEmpty: boolean) => {
          const memContent =
            joinIfCharArray(mem.content) ?? (typeof mem.text === 'string' ? mem.text : '');
          if (skipIfEmpty && !memContent.trim()) return;
          memories.push({
            uuid: mem.uuid || mem.id || fallbackUuid,
            content: memContent,
            createdAt: mem.created_at || mem.createdAt,
          });
        };

        // Loose items: [{uuid, content}, ...] — the shape the existing tests use.
        looseItems.forEach((mem, i) => {
          if (mem.uuid || mem.id) pushItem(mem, `memory-${i}`, false);
        });

        for (const container of containers) {
          const accountUuid =
            typeof container.account_uuid === 'string' ? container.account_uuid : 'account';

          // conversations_memory is a STRING in real exports; older/other shapes give an
          // array of items or a char array. Accept all three rather than one.
          const cm = container.conversations_memory;
          if (Array.isArray(cm) && cm.some((m: any) => m && typeof m === 'object' && !Array.isArray(m))) {
            cm.forEach((mem: any, i: number) => {
              if (mem && typeof mem === 'object') pushItem(mem, `${accountUuid}-cm-${i}`, true);
            });
          } else {
            const joined = joinIfCharArray(cm);
            if (joined && joined.trim()) {
              memories.push({ uuid: `${accountUuid}-conversations-memory`, content: joined });
            }
          }

          // Project-scoped memories, keyed by project UUID.
          if (container.project_memories && typeof container.project_memories === 'object') {
            for (const [projUuid, memValue] of Object.entries(container.project_memories)) {
              // A project's value may itself be an object wrapper rather than a bare string.
              const raw =
                memValue && typeof memValue === 'object' && !Array.isArray(memValue)
                  ? ((memValue as any).content ?? (memValue as any).text ?? (memValue as any).memory)
                  : memValue;
              const joined = joinIfCharArray(raw);
              if (joined && joined.trim()) {
                // Merge rather than overwrite when a project appears in more than one container.
                const existing = projectMemories.get(projUuid);
                projectMemories.set(projUuid, existing ? `${existing}\n\n${joined}` : joined);
              }
            }
          }
        }
        continue;
      }

      // Format 1: conversations.json at root — array of conversation objects
      if (basename === 'conversations.json' && Array.isArray(parsed)) {
        for (const conv of parsed) {
          if (conv && Array.isArray(conv.chat_messages)) {
            conversations.push({
              filename: `${name}#${conv.uuid || conversations.length}`,
              conversation: conv,
            });
          }
        }
        continue;
      }

      // Format 2: individual files inside conversations/ directory
      if (name.includes('conversations/')) {
        if (parsed && Array.isArray(parsed.chat_messages)) {
          conversations.push({
            filename: name,
            conversation: parsed,
          });
        }
      }
    } catch (err) {
      // The entry decompressed and parsed, and handling it threw anyway — a bug in the branches
      // above, not a property of the zip. Kept as its own reason rather than folded into `parse`,
      // because folding it there would blame the export for this file's own defect.
      skippedEntries.push({ filename: name, reason: 'other', message: why(err) });
    }
  }

  return { conversations, projects, memories, projectMemories, skippedEntries };
}

/**
 * @deprecated Use extractFromZip() which also extracts projects.
 * Kept for backward compatibility with existing tests.
 */
export function extractConversationsFromZip(zipBuffer: Buffer): ConversationFile[] {
  return extractFromZip(zipBuffer).conversations;
}
