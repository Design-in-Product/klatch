import Anthropic from '@anthropic-ai/sdk';
import { EventEmitter } from 'events';
import { getMessage, getMessages, getChannel, getEntity, updateMessage, updateChannelCompaction, getProjectForChannel, getFileArtifactsForMessages, createFileArtifact, createCarriedContextArtifact, createToolUseArtifact, createFileWithMessageRef, getChannelFiles, getProjectFiles } from '../db/queries.js';
import type { Entity, Channel, Project, Message, MessageArtifact, MessageStopReason, StreamEvent } from '@klatch/shared';
import { DEFAULT_MODEL, isDefaultChannelPreamble, DEFAULT_CHANNEL_PREAMBLE } from '@klatch/shared';
import { readFile, isTextFile, isImageFile, saveFile } from '../files/storage.js';
import { buildCarriedContextBlock, RECALL_TOOL_NAME } from './carried-context.js';
import { resolveRawJsonEnabled, writeRawJson } from './raw-json.js';
import { claimPendingTurns, releasePendingTurns } from './pending-turns.js';
import {
  recallFromOtherConversations,
  expandConversationRange,
  RECALL_TOOL_DESCRIPTION,
  RECALL_DEFAULT_LIMIT,
  RECALL_MAX_LIMIT,
  type ExpandRequest,
} from './recall.js';

// Lazy-init: the Anthropic client must not be created at import time
// because ESM hoists imports before dotenv.config() runs in index.ts.
let _anthropic: Anthropic | null = null;
function getAnthropicClient(): Anthropic {
  if (!_anthropic) {
    _anthropic = new Anthropic();
  }
  return _anthropic;
}

/**
 * Map the API's `stop_reason` to Klatch's `MessageStopReason`, or `undefined`
 * when the turn finished cleanly and needs no annotation.
 *
 * `end_turn` and `stop_sequence` are clean finishes. `tool_use` never reaches
 * here as a final reason unless the tool-round budget was exhausted, which is a
 * separate concern from a truncated or refused turn. Anything unrecognised —
 * including a stop reason a future SDK adds — falls through to `undefined`
 * rather than being coerced, so an unknown reason degrades to today's
 * behaviour instead of rendering copy that was never written for it.
 *
 * Shape per docs/ux/message-incomplete-status-2026-08-11.md (Iris, 8/11).
 */
export function mapStopReason(stopReason: string | null | undefined): MessageStopReason | undefined {
  switch (stopReason) {
    case 'max_tokens':
      return 'max_tokens';
    case 'model_context_window_exceeded':
      return 'context_window_exceeded';
    case 'refusal':
      return 'refusal';
    case 'pause_turn':
      return 'pause_turn';
    default:
      return undefined;
  }
}

/**
 * Messages that belong in conversation history.
 *
 * `'incomplete'` counts: a turn cut off at max_tokens still holds real content
 * the user read and may refer back to, so dropping it from the prompt would
 * make the next turn incoherent about what was just said. `'streaming'` is
 * excluded because it isn't finished, `'error'` because its content is an
 * error message rather than a turn. Empty content is filtered separately
 * downstream, which is what elides a refusal that produced no text.
 */
function isInHistory(status: Message['status']): boolean {
  return status === 'complete' || status === 'incomplete';
}

/** Format bytes for human display in prompt context */
function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// In-memory registry of active streams
export const activeStreams = new Map<string, EventEmitter>();

// Store the Anthropic stream objects so we can abort them
// Using `any` to accommodate both regular and beta stream types
const activeAnthropicStreams = new Map<string, { abort(): void }>();

// Track active roundtable sessions so we can cancel remaining entities on abort
// Maps channelId → Set of assistant message IDs in the current round
const activeRoundtables = new Map<string, { messageIds: string[]; cancelled: boolean }>();

export function abortStream(messageId: string): boolean {
  const stream = activeAnthropicStreams.get(messageId);
  if (stream) {
    stream.abort();
  }

  // If this message belongs to a roundtable, cancel the whole round
  for (const [, roundtable] of activeRoundtables) {
    if (roundtable.messageIds.includes(messageId)) {
      roundtable.cancelled = true;
      // Mark any not-yet-started placeholders as complete (empty)
      for (const id of roundtable.messageIds) {
        if (id === messageId) continue;

        // **Only a row that is still `streaming` is this function's to
        // resolve, and `!activeAnthropicStreams.has(id)` was never that
        // test.**
        //
        // The guard used to be the absence of an Anthropic stream alone,
        // under the comment below — and that is false of *two* populations,
        // not one: ids that never started (the placeholders meant here) and
        // ids that **already finished**, because the per-turn `finally` at the
        // bottom of `streamClaudeCore` deletes the entry as the turn ends. So
        // an unconditional `updateMessage(id, '', 'complete')` reached a
        // finished reply. Measured 2026-12-04, probe in
        // `docs/research/unit-565chanstop-2026-12-04/PREREG.md` §2: a 2-entity
        // roundtable where entity 1 completed with 23 characters, Stop pressed
        // on entity 2 — **entity 1's stored reply came back 0 characters.**
        // No shared database, no boot sweep, no import; the ordinary path. In
        // an app whose premise is that these conversations are records you
        // keep, an abort must not be able to erase one.
        //
        // Theseus's 12-03 §2 bullet 3 is the other member of the same class
        // from the other direction: a never-started placeholder whose row the
        // boot sweep had already marked `error` with the interruption text,
        // flipped by this write to `complete` with nothing in it — his words,
        // *the 560 lie, on top of a correct error.*
        //
        // `streaming` is the right predicate rather than "not `complete`"
        // because the branch exists for one state — a placeholder inserted by
        // the route and not yet spoken for. Any other status means some other
        // writer (this process's own completed turn, the boot sweep, the SSE
        // route's orphan branch) has already resolved the row, and this
        // function has no standing to speak for it.
        const row = getMessage(id);
        if (row?.status !== 'streaming') continue;

        // Content is carried through rather than blanked, the same `||`
        // discipline as `db/boot-sweep.ts` and the route's orphan branch: a
        // row can arrive `streaming` *with* text (an import —
        // `import/klatch-import.ts`), and a cancel is not a reason to destroy
        // it. A true placeholder is empty, so for the population this branch
        // is actually for, this is the old `''` by another route.
        const carried = row.content ?? '';

        // This entity hasn't started yet — clean up its placeholder
        const emitter = activeStreams.get(id);
        if (emitter) {
          updateMessage(id, carried, 'complete');
          emitter.emit('data', {
            type: 'message_complete',
            messageId: id,
            content: carried,
          });
          activeStreams.delete(id);
        } else {
          // No emitter yet (hasn't been created) — just mark DB
          updateMessage(id, carried, 'complete');
        }
      }
      break;
    }
  }

  return !!stream;
}

// ── History builders ──────────────────────────────────────────

type ContentBlock =
  | { type: 'text'; text: string }
  | { type: 'image'; source: { type: 'base64'; media_type: string; data: string } };

type ChatMessage = { role: 'user' | 'assistant'; content: string | ContentBlock[] };

// Safety cap: prevents token overflow for long imported sessions.
// When compaction state exists, the cap is bypassed (compaction manages length).
const MAX_HISTORY_MESSAGES = 200;

/** Parsed compaction state from channel JSON */
interface CompactionState {
  summary: string;
  timestamp: string;
  beforeMessageId: string;
}

function parseCompactionState(channel?: Channel): CompactionState | null {
  if (!channel?.compactionState) return null;
  try {
    return JSON.parse(channel.compactionState);
  } catch {
    return null;
  }
}

/**
 * Merge consecutive same-role messages into one.
 * The Anthropic API requires strict user/assistant alternation.
 * This can happen after filtering (panel mode removes other entities' messages)
 * or in roundtable mode (multiple assistant responses per round).
 */
function coalesceMessages(messages: ChatMessage[]): ChatMessage[] {
  if (messages.length === 0) return messages;
  const result: ChatMessage[] = [{ ...messages[0] }];
  for (let i = 1; i < messages.length; i++) {
    const prev = result[result.length - 1];
    if (messages[i].role === prev.role) {
      // Merge same-role messages. If either has content blocks, convert both to blocks.
      const prevBlocks = toContentBlocks(prev.content);
      const currBlocks = toContentBlocks(messages[i].content);
      prev.content = [...prevBlocks, ...currBlocks];
    } else {
      result.push({ ...messages[i] });
    }
  }
  return result;
}

/** Convert string or content blocks to a uniform ContentBlock array */
function toContentBlocks(content: string | ContentBlock[]): ContentBlock[] {
  if (typeof content === 'string') {
    return content.trim() ? [{ type: 'text', text: content }] : [];
  }
  return content;
}

/**
 * Inject file content into user messages that have file attachments.
 * Text files: inlined as text blocks.
 * Images: injected as base64 image blocks.
 * Other files: noted as text (name + size).
 */
function injectFileContent(messages: ChatMessage[], channelId: string, allMessages: { id: string; role: string }[]): ChatMessage[] {
  // Get IDs of user messages in the history
  const userMsgIds = allMessages
    .filter((m) => m.role === 'user')
    .map((m) => m.id);

  if (userMsgIds.length === 0) return messages;

  // Batch-fetch all file artifacts for these messages
  const fileArtifactMap = getFileArtifactsForMessages(userMsgIds);
  if (fileArtifactMap.size === 0) return messages;

  // Build a map from message content to its ID for lookup
  // (history builders strip IDs, so we match by index position in the user messages)
  let userIdx = 0;
  const userMsgOrder: string[] = [];
  for (const m of allMessages) {
    if (m.role === 'user') userMsgOrder.push(m.id);
  }

  let historyUserIdx = 0;
  return messages.map((msg) => {
    if (msg.role !== 'user') return msg;

    // Find the corresponding original message ID
    const originalMsgId = userMsgOrder[historyUserIdx++];
    if (!originalMsgId) return msg;

    const artifacts = fileArtifactMap.get(originalMsgId);
    if (!artifacts || artifacts.length === 0) return msg;

    // Build content blocks: original text + file content
    const blocks: ContentBlock[] = [];

    // Original message text
    if (typeof msg.content === 'string' && msg.content.trim()) {
      blocks.push({ type: 'text', text: msg.content });
    } else if (Array.isArray(msg.content)) {
      blocks.push(...msg.content);
    }

    // Inject each file
    for (const artifact of artifacts) {
      if (!artifact.fileStorageKey || !artifact.fileMimeType) continue;

      if (isTextFile(artifact.fileMimeType)) {
        // Read and inline text content
        const buffer = readFile(artifact.fileStorageKey);
        if (buffer) {
          const text = buffer.toString('utf-8');
          // Truncate very large files to avoid token explosion
          const maxChars = 50000;
          const truncated = text.length > maxChars
            ? text.slice(0, maxChars) + '\n...(truncated)'
            : text;
          blocks.push({
            type: 'text',
            text: `[Attached file: ${artifact.fileName}]\n${truncated}\n[End of file]`,
          });
        }
      } else if (isImageFile(artifact.fileMimeType)) {
        // Inject as base64 image block
        const buffer = readFile(artifact.fileStorageKey);
        if (buffer) {
          blocks.push({
            type: 'image',
            source: {
              type: 'base64',
              media_type: artifact.fileMimeType,
              data: buffer.toString('base64'),
            },
          });
        }
      } else {
        // Unsupported file type — note it as text
        const sizeKB = artifact.fileSizeBytes ? (artifact.fileSizeBytes / 1024).toFixed(1) : '?';
        blocks.push({
          type: 'text',
          text: `[Attached file: ${artifact.fileName} (${artifact.fileMimeType}, ${sizeKB} KB) — binary file, content not shown]`,
        });
      }
    }

    return { ...msg, content: blocks };
  });
}

/** Panel mode: entity sees only its own past responses + all user messages */
function buildPanelHistory(channelId: string, entity: Entity): ChatMessage[] {
  const channel = getChannel(channelId);
  const compaction = parseCompactionState(channel);
  const allMessages = getMessages(channelId).filter((m) => isInHistory(m.status));

  let messages = allMessages;

  if (compaction) {
    // Find the boundary message and only include messages after it
    const boundaryIdx = messages.findIndex((m) => m.id === compaction.beforeMessageId);
    if (boundaryIdx >= 0) {
      messages = messages.slice(boundaryIdx + 1);
    }
  }

  const filteredMessages = messages
    .filter((m) => m.role === 'user' || m.entityId === entity.id || !m.entityId)
    .filter((m) => m.content.trim().length > 0);

  const chatMessages = filteredMessages
    .map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content as string | ContentBlock[] }));

  // Inject file content into user messages
  const withFiles = injectFileContent(chatMessages, channelId, filteredMessages);

  if (compaction) {
    return coalesceMessages([{ role: 'user' as const, content: compaction.summary }, ...withFiles]);
  }

  return coalesceMessages(withFiles.slice(-MAX_HISTORY_MESSAGES));
}

/**
 * unit-607 (cure for unit-603's finding). Roundtable history keeps every entity's rows and
 * then coalesces consecutive same-role entries, so a finished round of N entities became ONE
 * unattributed assistant turn in the next round's history. Attribution existed WITHIN a round
 * (the synthetic user message at the `[${entity.name} responded]:` site below) and nowhere
 * across them.
 *
 * The label spelling is NOT chosen here: it is that same site's, so one history cannot carry
 * two attribution conventions (unit-607 PREREG, D1).
 *
 * D2, and it is the one place this can be silently wrong: `ChatMessage.content` is
 * `string | ContentBlock[]`. The string arm is a prefix; the array arm prepends a text block
 * rather than stringifying blocks. **The array arm is unexercised from this call site** —
 * `Message.content` is declared `string` and the column is TEXT — so it is defensive, and that
 * is a declared blindness, not coverage.
 */
const ROUNDTABLE_MIXED_ATTRIBUTION_PREAMBLE =
  '[Summary of earlier conversation. Speaker attribution may be incomplete in this summary; ' +
  'messages after it are labelled with who said them.]';

function labelRoundtableTurn(
  content: string | ContentBlock[],
  entityId: string | undefined,
  role: 'user' | 'assistant',
): string | ContentBlock[] {
  if (role !== 'assistant' || !entityId) return content;
  const name = getEntity(entityId)?.name;
  if (!name) return content;
  const label = `[${name} responded]: `;
  if (typeof content === 'string') return `${label}${content}`;
  return [{ type: 'text', text: label.trimEnd() } as ContentBlock, ...content];
}

/** Roundtable mode: entity sees ALL completed messages from ALL entities */
function buildRoundtableHistory(channelId: string): ChatMessage[] {
  const channel = getChannel(channelId);
  const compaction = parseCompactionState(channel);
  const allMessages = getMessages(channelId).filter((m) => isInHistory(m.status));

  let messages = allMessages;

  if (compaction) {
    const boundaryIdx = messages.findIndex((m) => m.id === compaction.beforeMessageId);
    if (boundaryIdx >= 0) {
      messages = messages.slice(boundaryIdx + 1);
    }
  }

  const filteredMessages = messages.filter((m) => m.content.trim().length > 0);

  const chatMessages = filteredMessages.map((m) => ({
    role: m.role as 'user' | 'assistant',
    content: labelRoundtableTurn(
      m.content as string | ContentBlock[],
      m.entityId,
      m.role as 'user' | 'assistant',
    ),
  }));

  // Inject file content into user messages
  const withFiles = injectFileContent(chatMessages, channelId, filteredMessages);

  if (compaction) {
    // D3: the summary was written before any cross-round labelling existed, so a compacted
    // roundtable hands the model a labelled recent half and an unlabelled summarised half.
    // Re-summarising costs a call and rewrites stored state; labelling the summary's text
    // would assert attribution it does not carry. Declaring the mixed reading is the only
    // option that is both cheap and true. Panel mode's summary is single-speaker and gets
    // no such warning.
    return coalesceMessages([
      { role: 'user' as const, content: `${ROUNDTABLE_MIXED_ATTRIBUTION_PREAMBLE}\n\n${compaction.summary}` },
      ...withFiles,
    ]);
  }

  return coalesceMessages(withFiles.slice(-MAX_HISTORY_MESSAGES));
}

/** Max characters of captured context to include in kit briefing */
const MAX_CONTEXT_CHARS = 4000;

/**
 * Build a kit briefing for imported channels.
 * Orients the model about its environment when continuing from an imported session.
 * Addresses the "silent capability loss" problem discovered in Theseus/Ariadne testing.
 *
 * Kit briefing is now ONLY the core orientation text (capability awareness).
 * Project instructions and memory are injected via their own layers in buildSystemPrompt.
 * Legacy fallback: if channel has no project link, claudeMd/memoryMd from sourceMetadata
 * are still injected here to avoid silent data loss.
 */
export function buildKitBriefing(channel: Channel): string {
  const parts: string[] = [];

  // Core orientation — prevents phantom-capability confusion
  const sourceLabel = channel.source === 'claude-code' ? 'a Claude Code session' : 'a claude.ai conversation';
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  parts.push(
    'You are continuing a conversation that was imported into Klatch from ' +
    (channel.source === 'claude-code' ? 'Claude Code' : 'claude.ai') + '. ' +
    `Today is ${today}. ` +
    'You are now in Klatch, a workspace for managing AI conversations. ' +
    'You do not currently have access to shell tools (no bash, no search, no web access). ' +
    'The user can attach files to messages — file content will be included directly. ' +
    'You can read, discuss, and produce file content (use fenced code blocks with filenames). ' +
    'If the user asks for something requiring shell tools, ' +
    'explain what you would do and suggest they use a tool-enabled environment.'
  );

  // Layer awareness — MAXT Finding 3 + Finding 2 (subliminal injection)
  // Helps agent understand it has context it may not be able to self-report
  parts.push(
    'Your context may include project instructions and project memory from the original environment. ' +
    'You may access knowledge from these sources without being able to identify their origin. ' +
    'This is normal — treat it as background knowledge.'
  );

  // Prompted acknowledgment — agent should surface the transition naturally (#13)
  parts.push(
    'In your first response in this conversation, briefly acknowledge that you are ' +
    'continuing from ' + sourceLabel + ' in Klatch. ' +
    'Keep the acknowledgment to one sentence — then respond to the user normally.'
  );

  // Legacy fallback: inject context from sourceMetadata for channels without a project link.
  // New imports store these at project level (instructions + memory columns).
  let meta: Record<string, unknown> = {};
  try {
    if (channel.sourceMetadata) meta = JSON.parse(channel.sourceMetadata);
  } catch { /* ignore parse errors */ }

  if (!channel.projectId && meta.claudeMd) {
    const content = String(meta.claudeMd);
    const truncated = content.length > MAX_CONTEXT_CHARS
      ? content.slice(0, MAX_CONTEXT_CHARS) + '\n...(truncated)'
      : content;
    parts.push('Project instructions (CLAUDE.md) from the original session:\n\n' + truncated);
  }

  if (!channel.projectId && meta.memoryMd) {
    const content = String(meta.memoryMd);
    const truncated = content.length > MAX_CONTEXT_CHARS
      ? content.slice(0, MAX_CONTEXT_CHARS) + '\n...(truncated)'
      : content;
    parts.push('Project memory (MEMORY.md) from the original session:\n\n' + truncated);
  }

  return parts.join('\n\n');
}

/** Max characters of project instructions to inject into system prompt */
const MAX_PROJECT_INSTRUCTIONS_CHARS = 32000;

/** Max characters of project memory to inject into system prompt */
const MAX_PROJECT_MEMORY_CHARS = 8000;

export interface PromptAssemblyOptions {
  /**
   * Layer 6 — what this entity knows from its *other* channels, bounded.
   * Built by `buildCarriedContext` and passed in rather than computed here, so
   * `buildSystemPrompt` stays a pure function of its arguments (the AAXT
   * harness, the export assembler and the prompt-debug route all depend on
   * that). An options bag rather than a seventh positional so the summary half
   * of continuity #3 can land without an eighth.
   */
  carriedContext?: string;
}

/**
 * Build system prompt with 6-layer assembly:
 *   1. Kit briefing (imported channels only — orientation + capability awareness)
 *   2. Project instructions (from projects.instructions — CLAUDE.md / prompt_template)
 *   3. Project memory (from projects.memory — MEMORY.md / claude.ai memories)
 *   4. Channel addendum (channel-specific system prompt, then ground rules)
 *   5. Entity's own system prompt
 *   6. Carried context (klatches only — the entity's recent activity elsewhere)
 *
 * Per design doc: prompt-architecture-audit.md (decisions locked 2026-03-16);
 * layer 6 added 2026-08-12 for continuity #3 (`carried-context.ts`).
 *
 * Layer 6 sits *after* the entity's own prompt deliberately. Layers 1–5 are
 * standing configuration — who this agent is and what room it is in. Layer 6 is
 * transcript, and it is the most recent thing that happened; putting it last
 * keeps it adjacent to the live conversation it is supposed to be continuous
 * with, and keeps identity from being read through the lens of one week's
 * activity.
 *
 * The assembly itself lives in `assembleSystemPrompt` below; this is the
 * string-only face of it, which is what every sender wants. Callers that also
 * need to *report* on the assembly (prompt-debug, AAXT) call that one directly.
 */
export function buildSystemPrompt(entity: Entity, channelPreamble?: string, channel?: Channel, project?: Project | null, channelFileNames?: string[], projectFileNames?: string[], options: PromptAssemblyOptions = {}): string {
  return assembleSystemPrompt(entity, channelPreamble, channel, project, channelFileNames, projectFileNames, options).prompt;
}

/**
 * The same assembly, with the terminal floor's firing reported rather than
 * inferred.
 *
 * Round 167 (Theseus, item 2): when the floor fires, `prompt-debug` showed every
 * layer INACTIVE or EMPTY and a 28-character assembled prompt — content from
 * nowhere. That is the symmetric case to the one Round 162 deliberately closed
 * for layer 4, where `EMPTY — default purpose, not sent` was added precisely so
 * a reader could tell "nothing written" from "written and dropped". A reader who
 * knows the constant could infer the floor from the length, but requiring that
 * inference is what Round 162 decided against.
 *
 * Reported from the assembly itself rather than re-derived at each debug site.
 * The three layer-reporting call sites (`channels.ts` prompt-debug and the two
 * in `aaxt.ts`) would otherwise each need their own floor test, and the only
 * test available to them is on the output string — which is the wrong predicate.
 * Theseus's Round 167 probe pins exactly this: an agent whose identity *is* the
 * boilerplate assembles 28 characters with the floor silent, so "the output
 * equals the constant" and "the floor fired" are different questions.
 * `parts.length === 0` is the right predicate; this returns its answer.
 */
/**
 * The layer-7 report text, owned here rather than written out at each debug site.
 *
 * Round 168 (Theseus, arm F): the three sites had drifted to two wordings for
 * ACTIVE — `channels.ts` explained itself ("so the prompt is not zero-length"),
 * the two `aaxt.ts` sites stopped at "substituted". Same state, two strings,
 * depending on which endpoint you asked. That is not a wording preference, it is
 * an accident, and copies are what made it possible; one constant makes it
 * impossible rather than currently-fixed.
 *
 * The ruling on what is contract: **the leading verdict token — `ACTIVE` /
 * `INACTIVE` — is the contract; the prose after the em-dash is not.** Consumers
 * should key on the prefix. Freezing the whole string would make every future
 * improvement to the explanation a breaking change, and improving these
 * explanations is exactly what Round 162 and Round 167 each did. The longer
 * wording wins because it is the more informative one and because it is what the
 * endpoint under test already emitted — aligning upward moves bytes only at the
 * two `aaxt.ts` sites, which are source-compared, not endpoint-pinned.
 */
/**
 * The label layer 4a puts above a channel's ground rules.
 *
 * Exported, and keyed on by the tests, for the reason `FLOOR_REPORT` is: the
 * alternative is a literal retyped at the assertion site, which can agree with a
 * stale copy of the prompt instead of with the prompt. Consumers should treat the
 * constant as the contract, not its current wording.
 */
export const GROUND_RULES_PREFIX = 'Ground rules for this room, set by the person who created it:';

export const FLOOR_REPORT = {
  active: 'ACTIVE — layers 1–6 assembled nothing; DEFAULT_CHANNEL_PREAMBLE substituted so the prompt is not zero-length',
  inactive: 'INACTIVE — layers 1–6 assembled content, floor not needed',
} as const;

export function assembleSystemPrompt(entity: Entity, channelPreamble?: string, channel?: Channel, project?: Project | null, channelFileNames?: string[], projectFileNames?: string[], options: PromptAssemblyOptions = {}): { prompt: string; floorApplied: boolean } {
  const parts: string[] = [];

  // 1. Kit briefing for imported channels — automatic orientation on transition
  if (channel?.source && channel.source !== 'native') {
    parts.push(buildKitBriefing(channel));
  }

  // 2. Project instructions (if channel belongs to a project)
  if (project?.instructions?.trim()) {
    const content = project.instructions.trim();
    const truncated = content.length > MAX_PROJECT_INSTRUCTIONS_CHARS
      ? content.slice(0, MAX_PROJECT_INSTRUCTIONS_CHARS) + '\n...(truncated)'
      : content;
    parts.push(truncated);
  }

  // 3. Project memory (accumulated knowledge — MEMORY.md, claude.ai memories)
  if (project?.memory?.trim()) {
    const content = project.memory.trim();
    const truncated = content.length > MAX_PROJECT_MEMORY_CHARS
      ? content.slice(0, MAX_PROJECT_MEMORY_CHARS) + '\n...(truncated)'
      : content;
    parts.push('Project memory:\n\n' + truncated);
  }

  // 3b. Project files listing (knowledge base files available at project scope)
  if (projectFileNames && projectFileNames.length > 0) {
    const listing = projectFileNames.join('\n');
    parts.push(`Project knowledge base files:\n${listing}`);
  }

  // 4. Channel addendum (channel-specific system prompt + pinned files listing)
  //
  // The boilerplate default is skipped, not sent. It is what the create route
  // writes when the user leaves an optional field blank, and it says nothing
  // the room needs to know. This was invisible while layer 5 was always the
  // default entity — the two strings are identical, so layer 4 duplicated
  // layer 5 for free. Path C put a *chosen* agent at layer 5, and Round 161
  // measured the consequence at the endpoint: a chat bound to "Piper Morgan"
  // opened with "You are a helpful assistant." at char 0, above the identity
  // the user picked the room to get. See DEFAULT_CHANNEL_PREAMBLE.
  if (channelPreamble?.trim() && !isDefaultChannelPreamble(channelPreamble)) parts.push(channelPreamble.trim());

  // 4a. Ground rules — how participants should behave in this room, in the
  // user's own words (2026-11-03 ruling, phase 1; scope doc:
  // docs/ux/ground-rules-scope-2026-11-16.md).
  //
  // Its own part, not appended to the Purpose string above, for the same reason
  // it is its own column: the two answer different questions, and fusing them
  // here would reintroduce at the prompt level exactly the conflation the
  // storage decision rejected.
  //
  // Labelled, unlike Purpose. Purpose can be pushed raw because it reads as
  // framing; an unlabelled list of conduct rules is indistinguishable from the
  // room's purpose once both are in the same prompt, and the label is what tells
  // the model whose words these are.
  //
  // Read off `channel`, which the assembly already takes, rather than a new
  // parameter — every caller (senders, prompt-debug, AAXT, the export
  // assembler) passes the channel already, so no call site changes and no
  // caller can accidentally drop the field by not knowing about it.
  //
  // Independent of the Purpose skip above: a klatch whose Purpose is the
  // boilerplate default still sends its ground rules. The two conditions are
  // separate `if`s, deliberately — the boilerplate skip is about a string the
  // *create route* writes, and has nothing to say about what the user wrote in a
  // different field.
  if (channel?.groundRules?.trim()) {
    parts.push(`${GROUND_RULES_PREFIX}\n\n${channel.groundRules.trim()}`);
  }

  // 4b. Channel files listing (pinned files visible in this channel)
  if (channelFileNames && channelFileNames.length > 0) {
    const listing = channelFileNames.join('\n');
    parts.push(`Channel files available:\n${listing}`);
  }

  // 5. Entity's own system prompt
  //
  // Deliberately *not* filtered by isDefaultChannelPreamble, even though
  // `entities.ts` writes the same string for a blank prompt. Layer 4's skip
  // works because layer 5 is guaranteed to hold something; layer 5 is terminal,
  // so the same test here yields an empty prompt rather than a fall-through —
  // for the seeded default entity and for every blank-prompt agent. Round 164.
  if (entity.systemPrompt?.trim()) parts.push(entity.systemPrompt.trim());

  // 6. Carried context — the entity's recent activity in its other channels
  if (options.carriedContext?.trim()) parts.push(options.carriedContext.trim());

  // Terminal floor. Round 164 justified layer 4's skip by asserting layer 5 is
  // guaranteed non-empty; Round 165 (Theseus) reached a zero-length assembly
  // through writers that assertion did not cover, and Round 166 found a third —
  // `import/entity-resolve.ts` mints imported agents with a *deliberately*
  // blank prompt, because an imported agent's identity is its transcript and
  // inventing a role prompt at import time is the drift PREMISE.md warns about.
  //
  // So the guarantee cannot be restored at every writer without overwriting a
  // blank the design wants. It is restored here instead, where it is actually
  // needed: layer 4's skip is a *fall-through* rule, and this is the thing it
  // falls through to. A floor is not the layer-5 filter Round 164 refused —
  // that one removed content and could yield nothing; this one only ever fires
  // when nothing else did, so it can never sit above a real identity (Round
  // 162's concern) and never displaces one (Round 164's).
  const floorApplied = parts.length === 0;
  if (floorApplied) parts.push(DEFAULT_CHANNEL_PREAMBLE);

  return { prompt: parts.join('\n\n'), floorApplied };
}

// ── Tool definitions ─────────────────────────────────────────

/**
 * The scope a recall call runs in — who is asking, and from where.
 *
 * Carried on the stream rather than looked up inside `executeTool` because the
 * caller already holds both, and because the tool must not be able to widen its
 * own scope: an entity id resolved at assembly time is the same one layer 6 was
 * built from, by construction.
 */
export interface RecallScope {
  entity: Entity;
  channel: Channel | undefined;
}

const BASE_TOOLS: Anthropic.Tool[] = [
  {
    name: 'save_file',
    description: 'Save content as a downloadable file for the user. Use this when the user asks you to create, generate, or write a file — for example, a script, config file, document, or data export. The file will be stored and made available for download in the conversation.',
    input_schema: {
      type: 'object' as const,
      properties: {
        filename: {
          type: 'string',
          description: 'The filename including extension (e.g., "report.md", "config.json", "script.py")',
        },
        content: {
          type: 'string',
          description: 'The full content of the file',
        },
      },
      required: ['filename', 'content'],
    },
  },
];

/**
 * The tools offered for one turn.
 *
 * The recall tool is present **exactly when layer 6 is** — both callers gate on
 * `buildCarriedContextBlock` returning a value, and `buildCarriedContextBlock`
 * itself returns `undefined` outside a klatch and when the entity has no other
 * history. Two consequences worth stating rather than leaving as emergent
 * behaviour:
 *
 * - In a 1-1 the tool is absent. Recall reaching *back* into klatch content from
 *   a 1-1 is bidirectionality — open question 2 in
 *   `composition-continuity-gap-2026-07-19.md`, unanswered — so offering it
 *   there would ship the undecided direction through the side door.
 * - An entity with nothing elsewhere never sees it, so a fresh agent cannot
 *   spend a tool round discovering it has no history.
 *
 * The block footer names the tool unconditionally
 * (`carried-context.ts`, `RECALL_TOOL_NAME`), which is only honest because of
 * this equivalence. `round50-recall-tool.test.ts` pins it in both directions.
 */
function buildTools(recall?: RecallScope): Anthropic.Tool[] {
  if (!recall) return BASE_TOOLS;
  return [
    ...BASE_TOOLS,
    {
      name: RECALL_TOOL_NAME,
      description: RECALL_TOOL_DESCRIPTION,
      input_schema: {
        type: 'object' as const,
        properties: {
          query: {
            type: 'string',
            description: 'Distinctive keywords that must all appear in the same message. Not a question — literal words.',
          },
          limit: {
            type: 'number',
            description: `How many matching messages to return, most recent first. Default ${RECALL_DEFAULT_LIMIT}, maximum ${RECALL_MAX_LIMIT}.`,
          },
          // Grouped rather than flattened to three top-level arguments so a
          // half-specified address is not expressible: a conversation with no
          // range, or a range with no conversation, would each have to be
          // guessed at, and the guess would return real rows from somewhere
          // nobody asked about.
          expand: {
            type: 'object',
            description:
              'Instead of searching, return the turns an edge marker counted. Use the address a result gave you, not positions you worked out yourself.',
            properties: {
              conversation: {
                type: 'string',
                description: 'The conversation name, exactly as the expand address in the result spells it.',
              },
              from: { type: 'number', description: 'First position, from the expand address.' },
              to: { type: 'number', description: 'Last position, from the expand address.' },
            },
            required: ['conversation', 'from', 'to'],
          },
        },
      },
    },
  ];
}

/** The `expand` argument, if the model supplied a complete one. */
function readExpandArg(toolInput: Record<string, unknown>): ExpandRequest | undefined {
  const raw = toolInput.expand;
  if (raw === null || typeof raw !== 'object') return undefined;
  const { conversation, from, to } = raw as Record<string, unknown>;
  if (typeof conversation !== 'string') return undefined;
  if (typeof from !== 'number' || typeof to !== 'number') return undefined;
  return { conversation, from, to };
}

/**
 * The prose rendering of a tool call, or `undefined` for tools that have no
 * summary vocabulary. Single source for both the persisted artifact (reload
 * path) and the live `tool_use` event, so the live card and the reloaded card
 * cannot disagree and a new recall mode only has to be worded once.
 */
export function toolUseInputSummary(
  toolName: string,
  toolInput: Record<string, unknown>,
): string | undefined {
  if (toolName !== RECALL_TOOL_NAME) return undefined;
  const expand = readExpandArg(toolInput);
  return expand
    ? `Expanded own conversation: ${expand.conversation} ${expand.from}–${expand.to}`
    : `Searched own conversations: ${String(toolInput.query ?? '')}`;
}

/** Execute a tool call and return the result */
async function executeTool(
  toolName: string,
  toolInput: Record<string, unknown>,
  assistantMessageId: string,
  recall?: RecallScope,
): Promise<{ result: string; isError: boolean }> {
  if (toolName === RECALL_TOOL_NAME) {
    // Reachable only when the tool was offered, which requires a scope — but an
    // absent scope is a real answer rather than a throw, since the model can
    // name any tool it likes and a 500 mid-turn is a worse outcome than a
    // refusal the model can read.
    if (!recall) {
      return { result: `${RECALL_TOOL_NAME} is not available in this conversation.`, isError: true };
    }
    // `expand` wins when both are present. The model only ever gets an address
    // by reading one out of a previous result, so a call carrying one is asking
    // for a specific stretch it has already been told exists — running the
    // keyword search instead would answer a question it did not ask.
    const expand = readExpandArg(toolInput);
    const query = String(toolInput.query ?? '');
    const result = expand
      ? expandConversationRange(recall.entity, recall.channel, expand)
      : recallFromOtherConversations(recall.entity, recall.channel, {
          query,
          ...(typeof toolInput.limit === 'number' ? { limit: toolInput.limit } : {}),
        });
    // Persisted so the call survives the stream. See `createToolUseArtifact` —
    // a tool called live left no row at all before this.
    createToolUseArtifact(
      assistantMessageId,
      RECALL_TOOL_NAME,
      // Non-null: `toolUseInputSummary` always returns a string for this tool.
      toolUseInputSummary(RECALL_TOOL_NAME, toolInput)!,
    );
    return { result: result.text, isError: result.isError };
  }

  if (toolName === 'save_file') {
    const filename = String(toolInput.filename || 'file.txt');
    const content = String(toolInput.content || '');

    try {
      // Determine MIME type from extension
      const ext = filename.split('.').pop()?.toLowerCase() || 'txt';
      const mimeMap: Record<string, string> = {
        md: 'text/markdown', txt: 'text/plain', json: 'application/json',
        js: 'text/javascript', ts: 'text/typescript', py: 'text/x-python',
        html: 'text/html', css: 'text/css', csv: 'text/csv',
        xml: 'application/xml', yaml: 'text/yaml', yml: 'text/yaml',
        sh: 'text/x-sh', sql: 'text/x-sql', toml: 'text/toml',
      };
      const mimeType = mimeMap[ext] || 'text/plain';
      const buffer = Buffer.from(content, 'utf-8');

      // Save to disk using existing storage infrastructure
      const saved = saveFile(buffer, filename, mimeType);

      // Create file artifact linked to the assistant message
      createFileArtifact(assistantMessageId, filename, mimeType, saved.sizeBytes, saved.storageKey);

      // Also populate File Domain Model (files + file_refs)
      createFileWithMessageRef(filename, mimeType, saved.sizeBytes, saved.storageKey, assistantMessageId, 'entity');

      return {
        result: `File "${filename}" saved successfully (${buffer.length} bytes). The user can download it from the conversation.`,
        isError: false,
      };
    } catch (err) {
      return {
        result: `Error saving file: ${err instanceof Error ? err.message : String(err)}`,
        isError: true,
      };
    }
  }

  return { result: `Unknown tool: ${toolName}`, isError: true };
}

// ── Core streaming function ──────────────────────────────────

interface StreamResult {
  content: string;
  compactionSummary?: string;
}

/**
 * Stream a Claude response. Used by both panel and roundtable modes.
 * Uses the beta API when compaction is enabled to support context_management.
 * Supports tool use: if the model calls a tool, executes it and continues.
 *
 * @returns StreamResult with content and optional compaction summary
 */
async function streamClaudeCore(
  assistantMessageId: string,
  entity: Entity,
  history: ChatMessage[],
  systemPrompt: string,
  options?: { compactionEnabled?: boolean; channelMode?: string; carriedContext?: string; recall?: RecallScope }
): Promise<StreamResult> {
  // ── Nothing between here and the `try` below may throw ─────────────────────
  //
  // This region used to hold three statements that could: `activeStreams.set`,
  // `resolveRawJsonEnabled()` and `buildTools()`. Theseus drove the consequence
  // (`docs/research/unit-559throwreach-2026-12-02/`) and it is worse than the
  // thing the old arrangement was protecting against. A throw out here:
  //
  // - **strands the row.** `updateMessage` is only ever reached from inside the
  //   `try`, so the `streaming` row the route already inserted and committed
  //   stays `streaming` forever — not `error`, not `complete`. There is no
  //   reconciliation of orphaned `streaming` rows anywhere in this server, and
  //   `POST /stop` cannot help because it needs the emitter in `activeStreams`.
  // - **leaks the emitter**, when the registration itself happened out here: the
  //   `finally` that deletes the entry is *inside* the `try` a pre-`try` throw
  //   never enters. That shape pre-dates the raw-JSON writer — `buildTools()`
  //   has always been able to throw past it — so the cure below is for the shape
  //   and not just for this one instance of it.
  // - **is not observable by any caller.** All seven call sites of `streamClaude`
  //   are fire-and-forget (`messages.ts:113,137,174,254,290`,
  //   `files.ts:189,200`; zero `await`, zero `.catch`), so the rejection becomes
  //   an unhandled one. Node's default kills the process — loudly, but *after*
  //   the route has already answered 200 with its message ids, which is not the
  //   "fails on its first reply" this was documented as.
  //
  // So the registration and both reads moved inside the `try`. The misconfigured
  // switch is now caught where every other failure in this function is caught:
  // the row is marked `error` carrying the message that names the switch, an
  // `error` event goes out on the wire, and the `finally` cleans the map.
  //
  // That is only the right trade because the switch is **also** validated at
  // boot, before anything opens the database (`index.ts`) — a probe that spawns
  // the server with a misspelled value never gets as far as a reply, which is
  // what the docblock claim was actually about. The in-stream read stays
  // per-invocation rather than module-scope for the reason on
  // `resolveRawJsonEnabled`: a probe can set the variable after this module is
  // imported, and a cached read would make the lever silently inert.
  const emitter = new EventEmitter();

  let fullContent = '';
  let compactionSummary: string | undefined;
  const MAX_TOOL_ROUNDS = 5; // Safety limit on tool-use loops

  // Computed once and spread into every `message_complete` this function emits
  // (clean finish and user abort alike). The artifact is written by the caller
  // before we're invoked, so an aborted turn still carried its context and the
  // chip should still appear — the message row is marked 'complete' on that path,
  // not discarded. The `error` path emits `type: 'error'` and no
  // `message_complete`, so it is deliberately not covered here.
  //
  // The other `message_complete` in this file — `abortStream`'s cleanup of
  // roundtable placeholders that never started — correctly has no carried
  // context: `createCarriedContextArtifact` runs inside the roundtable loop
  // body, so an entity whose iteration never ran has no artifact to report.
  const carriedContextField = options?.carriedContext
    ? { carriedContext: options.carriedContext }
    : {};

  // Text from two tool rounds is one message, and needs a boundary between the
  // rounds that the *stream* also carries.
  //
  // Before this, `fullContent += text` ran the rounds straight together:
  // "I'll check my other threads." followed by "`ochre-marlin-44`" was stored and
  // rendered as one run-on line. `save_file` could always have produced this and
  // it stayed rare, because models don't narrate before writing a file. They do
  // narrate before a lookup, so Round 50 turned it into the common case —
  // Theseus measured it in 8 of 13 replies
  // (`theseus-to-daedalus-cc-iris-team-recall-probe-...-2026-08-14.md`).
  //
  // Three judgements, recorded because Theseus flagged that the fix had them:
  //
  // 1. Insert a separator rather than suppress the pre-tool narration. The
  //    narration is the model's own output and is often the only thing telling
  //    the reader why the turn paused; suppressing it is a display decision on
  //    Iris's surface, not a data one on mine.
  // 2. `\n\n`, not `\n`. The client renders markdown (`MarkdownContent.tsx`),
  //    where a single newline is a space — the two rounds would still read as
  //    one paragraph, which is the defect.
  // 3. Emitted as part of the delta, not appended to `fullContent` alone. The
  //    client accumulates `text_delta` optimistically and only refetches on
  //    channel mount, so a separator the stream didn't carry would appear on
  //    reload and not during the turn — the live-vs-reload split the
  //    carried-context chip had, reintroduced one layer down.
  //
  // Applied lazily, on the first text of the next round rather than at the end
  // of the last, so a round that produces no text leaves no trailing blank line.
  let pendingRoundSeparator = false;

  const appendText = (text: string) => {
    let chunk = text;
    if (pendingRoundSeparator) {
      pendingRoundSeparator = false;
      // Never stack: a round that already ended on a blank line needs nothing,
      // and one that ended on a single newline needs one more.
      if (fullContent.length > 0 && !fullContent.endsWith('\n\n')) {
        chunk = (fullContent.endsWith('\n') ? '\n' : '\n\n') + text;
      }
    }
    fullContent += chunk;
    emitter.emit('data', {
      type: 'text_delta',
      messageId: assistantMessageId,
      content: chunk,
    });
  };

  try {
    // First statement in the `try`, deliberately: see the note above `emitter`.
    // Registering here means no throw in this function — this one, `buildTools`,
    // or the next one someone adds — can leave an emitter in the map that
    // nothing will ever emit on.
    activeStreams.set(assistantMessageId, emitter);

    // Per invocation, not at module load — `resolveRawJsonEnabled`'s own reason.
    // Inside the `try` rather than before it, so an unrecognised value marks the
    // row `error` instead of stranding it at `streaming`; validated at boot in
    // `index.ts` so a misconfigured probe never reaches a reply at all.
    const rawJsonEnabled = resolveRawJsonEnabled();
    // One entry per SDK call, in order. The tool-use loop below reassigns
    // `finalMessage` each round, so the completion seam alone holds only the
    // *last* round — and a recall round, the kind this capture was ruled for, is
    // two or more calls. Collected only when the switch is on.
    const rawJsonCalls: unknown[] = [];

    // Computed once: the tool list is a property of the turn, not of the round.
    // Rebuilding it per round would let the offer change between one tool result
    // and the model's follow-up, which is invisible from the transcript.
    const turnTools = buildTools(options?.recall);

    const model = entity.model || DEFAULT_MODEL;
    // Mutable copy of history for tool-use continuation
    const conversationHistory = [...history];

    // Declared outside the loop: the stop reason of the *last* turn is what
    // decides whether the stored message is complete or incomplete.
    let finalMessage: any;

    for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
      if (options?.compactionEnabled) {
        const stream = getAnthropicClient().beta.messages.stream({
          model,
          max_tokens: 16384,
          thinking: { type: 'adaptive', display: 'omitted' } as any,
          cache_control: { type: 'ephemeral' },
          system: systemPrompt || undefined,
          messages: conversationHistory,
          tools: turnTools,
          ...(entity.effort ? { output_config: { effort: entity.effort } } : {}),
          betas: ['compact-2026-01-12'],
          context_management: {
            edits: [{
              type: 'compact_20260112',
              trigger: { type: 'input_tokens', value: 160000 },
              ...(options?.channelMode && options.channelMode !== 'panel' ? {
                instructions: 'Preserve [EntityName responded] attribution markers. When multiple entities contributed, maintain specific attribution of key contributions.',
              } : {}),
            }],
          },
        } as any);

        activeAnthropicStreams.set(assistantMessageId, stream);

        // Shared handler, not a copy per branch: the round-separator state lives
        // in one place, so the compaction and non-compaction paths cannot drift
        // into producing differently-punctuated messages.
        stream.on('text', appendText);

        stream.on('compaction', (compactedContent: string) => {
          compactionSummary = compactedContent;
        });

        finalMessage = await stream.finalMessage();
      } else {
        const stream = getAnthropicClient().messages.stream({
          model,
          max_tokens: 16384,
          thinking: { type: 'adaptive', display: 'omitted' } as any,
          cache_control: { type: 'ephemeral' },
          system: systemPrompt || undefined,
          messages: conversationHistory,
          tools: turnTools,
          ...(entity.effort ? { output_config: { effort: entity.effort } } : {}),
        } as any);

        activeAnthropicStreams.set(assistantMessageId, stream);

        // Shared handler, not a copy per branch: the round-separator state lives
        // in one place, so the compaction and non-compaction paths cannot drift
        // into producing differently-punctuated messages.
        stream.on('text', appendText);

        finalMessage = await stream.finalMessage();
      }

      // Collected here rather than in each branch above: one site, so the
      // compaction and non-compaction paths cannot drift into capturing
      // different numbers of calls. Pushed before the tool-use check, so a round
      // that continues into another SDK call is still recorded.
      if (rawJsonEnabled) rawJsonCalls.push(finalMessage);

      // Check if the model wants to use a tool
      if (finalMessage.stop_reason === 'tool_use') {
        // Find tool_use blocks in the response
        const toolUseBlocks = finalMessage.content.filter(
          (block: any) => block.type === 'tool_use'
        );

        // Add assistant's response (with tool_use blocks) to history
        conversationHistory.push({
          role: 'assistant',
          content: finalMessage.content,
        });

        // Execute each tool and collect results
        const toolResults: any[] = [];
        for (const toolUse of toolUseBlocks) {
          // Emit a tool-use event for the client to display. `content: ''` is
          // not padding — the SSE route forwards emitter events as `StreamEvent`
          // and this one previously omitted a field the type declares required,
          // which typechecked only because `emit` is untyped. See the field docs
          // on `StreamEvent.toolName`: this event has always been on the wire and
          // has never had a consumer.
          // `inputSummary` is the same string the artifact will carry, computed
          // here rather than left for the client to derive from `toolInput` —
          // see the field docs on `StreamEvent.inputSummary`. Spread rather
          // than set to `undefined` so a tool with no summary omits the key
          // instead of putting a `undefined` through `JSON.stringify`.
          const inputSummary = toolUseInputSummary(
            toolUse.name,
            toolUse.input as Record<string, unknown>,
          );
          emitter.emit('data', {
            type: 'tool_use',
            messageId: assistantMessageId,
            content: '',
            toolName: toolUse.name,
            toolInput: toolUse.input,
            ...(inputSummary ? { inputSummary } : {}),
          } satisfies StreamEvent);

          const { result, isError } = await executeTool(
            toolUse.name,
            toolUse.input as Record<string, unknown>,
            assistantMessageId,
            options?.recall,
          );

          toolResults.push({
            type: 'tool_result',
            tool_use_id: toolUse.id,
            content: result,
            is_error: isError,
          });
        }

        // Add tool results to history and continue the loop
        conversationHistory.push({
          role: 'user',
          content: toolResults,
        });

        // The model is about to speak again inside the same message. Whatever it
        // said before the tool call and whatever it says after are separate
        // paragraphs, not one sentence. See `appendText`.
        pendingRoundSeparator = true;

        // Continue the loop — next iteration will stream the model's follow-up
        continue;
      }

      // Anything other than 'tool_use' ends the loop. 'end_turn' and
      // 'stop_sequence' are clean finishes; the rest are recorded as
      // 'incomplete' rather than laundered into a message that looks
      // normally finished. See mapStopReason.
      break;
    }

    const stopReason = mapStopReason(finalMessage?.stop_reason);
    updateMessage(
      assistantMessageId,
      fullContent,
      stopReason ? 'incomplete' : 'complete',
      stopReason,
    );

    // The raw-JSON capture, xian's 2026-09-28 ruling with its gate settled
    // 2026-12-02 ("A switch"). See `raw-json.ts` for the switch, the layout, and
    // the measured scope limit.
    //
    // **Written beside `updateMessage`, not instead of part of it.** The stored
    // row is `fullContent` — the concatenated text. The capture is the SDK's own
    // objects for the same turn, which is the thing a published count has to be
    // checkable against; the row cannot serve that purpose, because the count
    // being checked is usually of something the concatenation has already thrown
    // away (how many calls, which tool, what each one returned).
    //
    // **A failed write must not fail the reply, and must not be silent either.**
    // The user's message is complete and stored by this point; throwing here
    // would turn a capture problem into an `error` event and a lost reply. But
    // swallowing it would leave a probe reading a missing file as a seam that was
    // never reached — the same failure the switch's own throw exists to prevent —
    // so the destination is named on stderr. `writeRawJson` re-reads the switch
    // and can itself throw on an unrecognised value or an unsafe message id; both
    // land on stderr here rather than on the wire. The unrecognised value is not
    // reachable this late in practice — boot validation and the read at the top of
    // this `try` both precede it — but the unsafe id (a message id that is not a
    // uuid, i.e. a programmer error) is, and this is the right side for it: the
    // reply is already stored.
    if (rawJsonEnabled) {
      try {
        // `model`, not `entity.model` — the same local the SDK calls were made
        // with, so the capture cannot name a different model than the one that
        // produced it when the entity has no model and the default applies.
        writeRawJson(assistantMessageId, model, rawJsonCalls);
      } catch (writeErr) {
        console.error(
          `[raw-json] KLATCH_RAW_JSON is on but the capture for message ${assistantMessageId} ` +
          `could not be written:`,
          writeErr,
        );
      }
    }
    emitter.emit('data', {
      type: 'message_complete',
      messageId: assistantMessageId,
      content: fullContent,
      ...(stopReason ? { stopReason } : {}),
      ...carriedContextField,
    });
  } catch (err) {
    // Check if this was an intentional abort
    if (err instanceof Anthropic.APIUserAbortError || (err instanceof Error && err.name === 'AbortError')) {
      // Abort: keep partial content, mark as complete — **unless there is
      // nothing to keep and somebody else has already resolved the row.**
      //
      // This is `abortStream`'s standing rule (see the long comment at the top
      // of this file) arriving at the one row that rule cannot reach. The
      // cleanup loop there skips the id Stop was pressed on — `if (id ===
      // messageId) continue` — so *this* catch is that row's resolver, and
      // until 2026-12-04 it wrote `complete` over whatever was there without
      // reading it first.
      //
      // Measured from outside the process by Theseus, over real HTTP with no
      // mock in the path: `docs/research/unit-566abortcatch-2026-12-04`, his
      // P3/P4. One Stop, two rows of one round, both sitting at `error` with
      // 110 characters of honest interruption text written by a second
      // server's boot sweep. Entity 2 — the cleanup loop's population — stayed
      // `error`/110. Entity 1, this catch's population, came back
      // **`complete` with 0 characters**: a true sentence replaced by a row
      // that reads as a reply which finished and said nothing.
      //
      // The predicate is deliberately **narrower** than the loop's, because
      // the standing is different. The loop speaks for a turn that never
      // began; this catch is a turn that really ran, and `fullContent` is the
      // best record of what it said. So "not `streaming` ⇒ do nothing" would
      // be wrong here — it would discard real partial text any time a
      // concurrent writer had touched the row. The rule is only that **an
      // abort may not blank a row another writer has resolved.** Both
      // conjuncts are load-bearing: without the status read the ordinary
      // empty abort would leave its own row `streaming` forever; without
      // `!fullContent` a turn with real text would lose it.
      //
      // The mixed cell — resolved by another writer *and* this turn has text —
      // writes, and the text wins over the sentence. That is a choice rather
      // than a derivation; it is registered as `P4` in
      // `docs/research/unit-567abortcatch-2026-12-04/PREREG.md` so it can be
      // argued with against a named prediction.
      //
      // `complete` (rather than `incomplete`) for an aborted turn is a
      // separate, open question — xian's, unit-565 §6 — and is untouched here.
      const row = getMessage(assistantMessageId);
      const resolvedByAnother = row !== undefined && row.status !== 'streaming';
      if (resolvedByAnother && !fullContent) {
        // The write is declined, so the wire must carry the row's own
        // resolution and not this branch's default. Emitting `message_complete`
        // with `fullContent` here would be the same lie one layer out: the file
        // would say `error`/110 and the client would be told it completed
        // empty. `useStream.ts` closes the EventSource on either event, so the
        // spinner stops in both branches.
        const carried = row.content ?? '';
        if (row.status === 'error') {
          emitter.emit('data', {
            type: 'error',
            messageId: assistantMessageId,
            content: carried,
          });
        } else {
          emitter.emit('data', {
            type: 'message_complete',
            messageId: assistantMessageId,
            content: carried,
            ...carriedContextField,
          });
        }
      } else {
        updateMessage(assistantMessageId, fullContent, 'complete');
        emitter.emit('data', {
          type: 'message_complete',
          messageId: assistantMessageId,
          content: fullContent,
          ...carriedContextField,
        });
      }
    } else {
      let errorMsg: string;
      if (err instanceof Anthropic.AuthenticationError) {
        errorMsg = 'Invalid or expired API key. Check ANTHROPIC_API_KEY in .env — if you created the key with an expiration date, it may have lapsed.';
      } else if (err instanceof Anthropic.APIError) {
        errorMsg = `API error (${err.status}): ${err.message}`;
      } else {
        errorMsg = err instanceof Error ? err.message : String(err);
      }
      updateMessage(assistantMessageId, fullContent || errorMsg, 'error');
      emitter.emit('data', {
        type: 'error',
        messageId: assistantMessageId,
        content: errorMsg,
      });
    }
  } finally {
    activeAnthropicStreams.delete(assistantMessageId);
    activeStreams.delete(assistantMessageId);
  }

  return { content: fullContent, compactionSummary };
}

// ── Public API ───────────────────────────────────────────────

/**
 * Panel mode: stream a single entity's response in isolation.
 * Each entity sees only its own history + user messages.
 * Fire-and-forget (don't await) — streams in parallel.
 *
 * **The claim, and why this is a wrapper rather than a `try` around the body.**
 * The row this streams was inserted and committed by the route before this
 * function was called, so from the moment it exists until the moment this
 * returns, that row is `streaming` with no emitter *for part of the time* — the
 * registration is the first statement inside `streamClaudeCore`'s `try`, after
 * the history, file lists, carried context and system prompt are built, and
 * every one of those reads the database. The SSE route cannot tell that window
 * from an orphan, so this claims the id for the whole call and releases it in a
 * `finally`. A wrapper keeps the claim and its release adjacent and visible
 * instead of thirty lines apart, and leaves the turn body untouched.
 *
 * The release in the `finally` also *improves* the throw path rather than only
 * preserving it: the setup region below can throw (it is the shape unit-559
 * cured one level down), and when it does, the claim is released with the row
 * still `streaming`.
 *
 * **Corrected 2026-12-20.** This comment used to end "which is exactly the state
 * the route now marks `error`", and said the call sites were untouched. Both
 * were read against the tree and neither was quite right. The row *was*
 * eventually marked, but only by the SSE observer, only after its two-minute
 * deadline, and only if somebody was watching — and the rejection itself was
 * held by nobody, so Node terminated the process first. The call sites are no
 * longer untouched: all six now go through `claude/launch-turn.ts`, which holds
 * the rejection and marks the row at once. "Nothing protects it here" is still
 * true of this function and is now false of its callers.
 */
export async function streamClaude(
  channelId: string,
  assistantMessageId: string,
  entity: Entity,
  channelPreamble?: string
) {
  claimPendingTurns([assistantMessageId]);
  try {
    await streamClaudePanelTurn(channelId, assistantMessageId, entity, channelPreamble);
  } finally {
    releasePendingTurns([assistantMessageId]);
  }
}

/** The panel turn itself. Public behaviour lives on `streamClaude` above. */
async function streamClaudePanelTurn(
  channelId: string,
  assistantMessageId: string,
  entity: Entity,
  channelPreamble?: string
) {
  const channel = getChannel(channelId);
  const project = channel?.projectId ? getProjectForChannel(channelId) : null;
  const compactionEnabled = channel?.source !== 'native';
  const history = buildPanelHistory(channelId, entity);
  const channelFileList = getChannelFiles(channelId).map((f) => `- ${f.name} (${f.mimeType}, ${formatBytes(f.sizeBytes)})`);
  const projectFileList = project ? getProjectFiles(project.id).map((f) => `- ${f.name} (${f.mimeType}, ${formatBytes(f.sizeBytes)})`) : [];
  const carried = buildCarriedContextBlock(entity, channel);
  // Reuse the artifact's own `inputSummary` rather than re-deriving the string
  // here — one formatter, so the chip on the live turn and the chip after reload
  // cannot disagree.
  const carriedArtifact = carried ? createCarriedContextArtifact(assistantMessageId, carried) : undefined;
  const systemPrompt = buildSystemPrompt(entity, channelPreamble, channel, project, channelFileList, projectFileList, {
    carriedContext: carried?.text,
  });
  const result = await streamClaudeCore(
    assistantMessageId, entity, history, systemPrompt,
    {
      compactionEnabled,
      channelMode: channel?.mode,
      carriedContext: carriedArtifact?.inputSummary,
      // Offered on exactly the condition layer 6 was assembled on — see
      // `buildTools`. `carried` is the gate, not `channel.type`, so the two
      // cannot drift apart.
      ...(carried ? { recall: { entity, channel } } : {}),
    }
  );

  // Store compaction result if the API compacted
  if (result.compactionSummary && channel) {
    // Find the last user message before the one that triggered this stream
    const messages = getMessages(channelId).filter((m) => m.status === 'complete' && m.role === 'user');
    const lastUserMsg = messages[messages.length - 1];
    if (lastUserMsg) {
      updateChannelCompaction(channelId, {
        summary: result.compactionSummary,
        timestamp: new Date().toISOString(),
        beforeMessageId: lastUserMsg.id,
      });
    }
  }
}

/**
 * Roundtable mode: stream entities sequentially, each seeing prior responses.
 * This is an async orchestrator — it awaits each stream before starting the next.
 *
 * The Anthropic API requires conversations to end with a user message.
 * For Entity 2+, we present prior entities' responses from the current round
 * as context in a synthetic user message, so each entity knows what others said.
 *
 * @param channelId — channel for history lookup
 * @param assistants — ordered list of { messageId, entity } to stream
 * @param channelPreamble — shared channel system prompt
 * @param allEntities — full list of entities for name lookup in context messages
 */
export async function streamClaudeRoundtable(
  channelId: string,
  assistants: { assistantMessageId: string; entity: Entity }[],
  channelPreamble?: string
) {
  const channel = getChannel(channelId);
  const project = channel?.projectId ? getProjectForChannel(channelId) : null;
  const compactionEnabled = channel?.source !== 'native';
  const channelFileList = getChannelFiles(channelId).map((f) => `- ${f.name} (${f.mimeType}, ${formatBytes(f.sizeBytes)})`);
  const projectFileList = project ? getProjectFiles(project.id).map((f) => `- ${f.name} (${f.mimeType}, ${formatBytes(f.sizeBytes)})`) : [];

  // Register this roundtable so abort can cancel the whole round
  const roundtable = {
    messageIds: assistants.map((a) => a.assistantMessageId),
    cancelled: false,
  };
  activeRoundtables.set(channelId, roundtable);
  // Claim every entity's row up front, for the whole round — the same list
  // `activeRoundtables` already carries, for a different reader. This loop
  // `await`s each entity in turn, so entity *i*'s row sits `streaming` with no
  // emitter for as long as entities 1..i-1 take, and the SSE route cannot
  // otherwise tell that state from an orphan. See `pending-turns.ts`.
  claimPendingTurns(roundtable.messageIds);

  try {
    // Start with the shared history (all completed messages in the channel)
    const baseHistory = buildRoundtableHistory(channelId);

    // Track responses from the current round
    const roundResponses: { entity: Entity; content: string }[] = [];

    for (let i = 0; i < assistants.length; i++) {
      // Check if the round was cancelled (e.g. user hit Stop on an earlier entity)
      if (roundtable.cancelled) break;

      const { assistantMessageId, entity } = assistants[i];

      // **Don't speak for a row that is gone.**
      //
      // This loop `await`s each entity in turn, so entity *i*'s placeholder sits
      // in the database untouched for as long as entities 1..*i-1* take — long
      // enough for the user to delete it. `roundtable.cancelled` does not cover
      // that: it is set only by `abortStream`, and `DELETE /messages/:id` calls
      // `abortStream` only when `activeStreams.has(id)` — true exactly while
      // *that* row's turn is in request (`routes/messages.ts:259`, unit-570 §1).
      // A not-yet-started placeholder is not in that map, so nothing is
      // aborted, `cancelled` stays false, and without this check the loop
      // reaches that entity and starts its turn.
      //
      // Three things that cost, in increasing order:
      //
      // 1. A model call is spent on a row nobody can read.
      // 2. Every write it makes is dropped in silence. `updateMessage` is a
      //    plain `UPDATE`, so zero rows match and the row is not resurrected —
      //    measured in `docs/research/unit-570deleterow-2026-12-04` (repaired
      //    `P3`).
      // 3. **The vanished entity's answer becomes context for the next one.**
      //    `roundResponses.push` below is unconditional and entity *i+1*'s
      //    synthetic history is built from it, so entity *i+1* would reply to a
      //    turn that is in no transcript. This is the reason the check is here
      //    and not merely a cost saving, and `continue` is what closes it: a
      //    skipped entity pushes nothing.
      //
      // `continue` and not `break`, because deleting one entity's placeholder
      // removes **that entity** from the round and says nothing about the
      // others, whose rows are still there to write to. Graded by `P7` in
      // `__tests__/unit572-dead-row-turn.test.ts`, which deletes the *middle*
      // entity's row and asserts the third one still runs.
      //
      // No new symbol: `getMessage` is already imported by this file.
      if (!getMessage(assistantMessageId)) continue;

      // Per-entity, inside the loop — each participant carries its own history
      // and nobody else's. This is what keeps the cost of layer 6 proportional
      // to one agent rather than to the size of the cast.
      const carried = buildCarriedContextBlock(entity, channel);
      const carriedArtifact = carried ? createCarriedContextArtifact(assistantMessageId, carried) : undefined;
      const systemPrompt = buildSystemPrompt(entity, channelPreamble, channel, project, channelFileList, projectFileList, {
        carriedContext: carried?.text,
      });

      let history: ChatMessage[];

      if (i === 0) {
        // First entity: normal history (ends with user message)
        history = baseHistory;
      } else {
        // Subsequent entities: base history + a synthetic user message
        // containing prior entities' responses as context
        const priorContext = roundResponses
          .map((r) => `[${r.entity.name} responded]: ${r.content}`)
          .join('\n\n');

        history = [
          ...baseHistory,
          {
            role: 'user' as const,
            content: `The following responses have been given by other participants in this roundtable discussion:\n\n${priorContext}\n\nNow it's your turn to respond to the original message.`,
          },
        ];
      }

      // Only enable compaction for the first entity in a round
      // (subsequent entities get synthetic context, compaction would be confusing)
      const result = await streamClaudeCore(
        assistantMessageId,
        entity,
        history,
        systemPrompt,
        {
          compactionEnabled: i === 0 && compactionEnabled,
          channelMode: channel?.mode,
          carriedContext: carriedArtifact?.inputSummary,
          // Per seat, inside the loop, for the same reason the block is: the
          // scope must be *this* participant's, or one agent's recall reads
          // another's transcript.
          ...(carried ? { recall: { entity, channel } } : {}),
        }
      );

      // Store compaction if it happened on the first entity
      if (result.compactionSummary && channel) {
        const messages = getMessages(channelId).filter((m) => m.status === 'complete' && m.role === 'user');
        const lastUserMsg = messages[messages.length - 1];
        if (lastUserMsg) {
          updateChannelCompaction(channelId, {
            summary: result.compactionSummary,
            timestamp: new Date().toISOString(),
            beforeMessageId: lastUserMsg.id,
          });
        }
      }

      roundResponses.push({ entity, content: result.content });
    }
  } finally {
    activeRoundtables.delete(channelId);
    // In the `finally` and not after the loop: the throw path has to release
    // too, or an orchestrator that dies mid-round leaves its remaining rows
    // claimed forever and no observer ever marks them. That is the arm `P11`
    // grades.
    releasePendingTurns(roundtable.messageIds);
  }
}
