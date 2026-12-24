# Architecture Log

## Decisions Record

### 2026-03-07: Project Inception

**Decision**: Standalone web app, not Slack integration.
**Rationale**: Full control over UX, no external dependencies, can tailor everything to Claude's capabilities (tool use visualization, multi-entity chat, etc).

**Decision**: Vite + React over Next.js.
**Rationale**: No SSR/edge deployment needed. Local-first single-user tool. Vite is faster to iterate on, zero opinions about the server.

**Decision**: Hono over Express.
**Rationale**: 14kB, TypeScript-native, built-in SSE streaming. Express is legacy bloat for a new 2026 project.

**Decision**: SSE over WebSockets for streaming.
**Rationale**: Communication is fundamentally unidirectional (server→client for token streaming). SSE auto-reconnects, works through proxies, maps directly to how the Anthropic SDK works internally.

**Decision**: POST + SSE pattern (separate message creation from stream observation).
**Rationale**: A streaming POST response can't be retried, can't be observed by other tabs, and is harder to cancel. Separating them gives idempotent retry and future multi-tab/multi-entity support.

**Decision**: SQLite via raw better-sqlite3 (no ORM).
**Rationale**: 3 tables don't need Drizzle. Synchronous reads are fast. Full visibility into queries. Add ORM when complexity warrants it (likely Step 6: multi-entity chat).

**Decision**: npm workspaces (no Turborepo).
**Rationale**: One developer, three packages. Turbo's caching/orchestration adds overhead for a project where `npm run dev` takes <1s.

**Decision**: Default model is Opus 4.6 (`claude-opus-4-20250514`).
**Rationale**: User preference for best-quality responses from day one.

### 2026-03-07: Step 4 — Conversation Control

**Decision**: Two-click confirmation for destructive actions (clear history).
**Rationale**: First click shows "Confirm clear?" with 3-second auto-dismiss. Prevents accidental data loss without adding a modal interruption.

**Decision**: Abort via `.abort()` on Anthropic SDK stream, catch `APIUserAbortError`.
**Rationale**: Clean cancellation that stops both the API call and the SSE stream. No orphan token accumulation.

### 2026-03-08: Step 5 — Channel Identity

**Decision**: Per-channel model selection (not global).
**Rationale**: Different conversations benefit from different models. Opus for deep work, Sonnet for speed, Haiku for quick tasks. The channel *is* the context for model choice.

**Decision**: Responsive mobile-first layout (v0.5.5) before multi-entity (Step 6).
**Rationale**: User priority. Running Klatch on a phone matters more than fancy features on desktop.

**Decision**: Semantic color tokens for theming (v0.5.6).
**Rationale**: A single set of `--color-*` variables that both light and dark themes override. Components reference semantics (`--color-bg-primary`), not values. Makes future theme changes trivial.

### 2026-03-08: Step 6 — Multi-Entity Conversations

**Decision**: Entities as first-class objects, not channel properties.
**Rationale**: An entity (name, model, system prompt, color) can be reused across channels. The `channel_entities` join table enables N:M relationships.

**Decision**: Channel system prompt becomes shared preamble, prepended to each entity's prompt.
**Rationale**: The channel prompt sets the scene; each entity's prompt defines their role within it. This is how you get a "marketing team" channel with distinct personas that all share context.

**Decision**: Cap at 5 entities per channel.
**Rationale**: Practical limit. Each entity generates a parallel stream per user message. More than 5 creates UX noise and API cost without proportional value.

**Decision**: Multi-agent development (Daedalus + Argus).
**Rationale**: Two Claude Code agents with complementary roles (architecture/implementation vs. quality/testing) can work asynchronously via COORDINATION.md. Step 6 was the first feature built this way.

### 2026-03-09: Step 7 — Interaction Modes

**Decision**: Three modes — panel, roundtable, directed — not a single "best" approach.
**Rationale**: Each mode reflects a different conversational pattern. Panel = brainstorm. Roundtable = deliberation. Directed = consultation. Forcing one mode would limit the product's expressiveness.

**Decision**: Sidebar grouping — Roles (@prefix, 1 entity) vs Channels (#prefix, 2+ entities).
**Rationale**: Single-entity channels are fundamentally different from multi-entity ones. Splitting them in the UI makes the distinction immediate. Borrowed from Slack's DMs vs channels paradigm.

**Decision**: Entity handles for @-mentions (optional short slugs).
**Rationale**: Typing `@Chief Executive Officer` is painful. Handles like `@exec` enable quick directed messages. Optional because not every entity needs one.

### 2026-03-09: Step 8 Phase 1 — Claude Code Import

**Decision**: Fork, don't sync. Imports are snapshots.
**Rationale**: Claude Code sessions are live, evolving files. Syncing would require file-watching, conflict resolution, and write-back — complexity that doesn't serve the use case. An import captures a point-in-time snapshot. Continuing the conversation in Klatch forks into Klatch-native chronology.

**Decision**: Store full-fidelity data, display collapsed.
**Rationale**: Tool-use blocks (~80% of Claude Code events) are stored in `message_artifacts` but not shown inline. The conversation view shows human-readable turns. Full detail is preserved for future introspection features.

**Decision**: `message_artifacts` table with `tool_name` and `input_summary` columns.
**Rationale**: Lightweight summaries ("Read file: src/App.tsx", "Ran: npm test") give import provenance without rendering raw tool JSON. The `content` column stores the full original block for fidelity.

**Decision**: Dedup via `json_extract(source_metadata, '$.originalSessionId')`.
**Rationale**: Detect-and-warn (409 response) rather than silent skip or silent duplicate. The user decides whether to re-import.

**Decision**: Turn grouping via BFS on the `parentUuid` tree.
**Rationale**: Claude Code events form a tree (parallel tool calls branch). BFS from each root (`parentUuid=null`) collects all events belonging to one human turn, then flattens into user text + assistant text + tool artifacts.

**Decision**: Test-driven contract between agents (Argus writes tests, Daedalus implements).
**Rationale**: Argus's 836 lines of test infrastructure defined the parser and import API contracts before implementation began. This inverted the usual flow and caught interface mismatches early — the parser output shape was reconciled to match the test contract, not the other way around.

### 2026-03-10: v0.8.1 — Phase 1 Bug Fixes

**Decision**: Replace BFS root-detection with `isHumanTurnBoundary()` for turn grouping.
**Rationale**: Real Claude Code sessions form a linked list (`parentUuid` chains), not a tree with multiple roots. Only the very first event has `parentUuid=null`. A 5,365-event session produced 1 turn instead of 67 under the old logic. Boundary detection by content (finding user events with actual text vs. system-injected `tool_result` blocks) matches how Claude Code actually structures events.

**Decision**: Lazy-init `getAnthropicClient()` instead of top-level `new Anthropic()`.
**Rationale**: ESM hoists all `import` statements before module body code runs. The Anthropic constructor was executing before `dotenv.config()` in the server entrypoint, causing auth failures. Lazy init defers construction to first use, after env vars are loaded. Also fixes the Claude for Mac issue where `ANTHROPIC_API_KEY=""` is set in the child process environment (fixed with `dotenv({ override: true })`).

**Decision**: SSE polling for roundtable entities 2+ ("emitter not yet created" case).
**Rationale**: In roundtable mode, entities stream sequentially. When the client opens an SSE connection for entity 2 before entity 1 finishes, there's no emitter yet. The original code treated "no emitter" as "already completed." Now checks DB status — if `streaming` with no emitter, polls at 200ms until the emitter appears or status changes. Two-minute timeout prevents orphan connections.

### 2026-03-11: v0.8.2 — Fork Continuity & claude.ai Import

**Decision**: Anthropic Compaction API (`compact-2026-01-12` beta) for imported channel continuation.
**Rationale**: Imported conversations can have thousands of messages. Sending raw history would overflow the context window. The Compaction API summarizes automatically when input exceeds a threshold (80K tokens). Compaction is enabled only for non-native channels (imported sessions are the ones with long histories). Summary stored per-channel in `compaction_state` JSON column.

**Decision**: Compaction summary injected as a synthetic `user` message at the start of history, not as system prompt.
**Rationale**: The summary is conversational context, not instruction. Placing it in the message history (as a user turn) lets the model treat it as "what we discussed" rather than "how to behave." `coalesceMessages()` handles the case where the first real message after the boundary is also a user message.

**Decision**: Safety cap of 200 messages for non-compacted history.
**Rationale**: Native channels (no compaction) could grow unbounded. 200 messages is well within context limits for normal conversation. When compaction state exists, the cap is bypassed — compaction manages length instead.

**Decision**: claude.ai import via ZIP file parsing, reusing Phase 1 import patterns.
**Rationale**: claude.ai's data export is a ZIP containing `conversations.json` (array of conversation objects with `chat_messages`). The parser maps claude.ai's format to the same `ImportTurn` structure used by Claude Code import. Dedup uses the conversation UUID as `originalSessionId`. Same `importSession()` DB function, same 409-on-duplicate pattern.

**Decision**: Sidebar project grouping via `cwd` from source metadata.
**Rationale**: Imported Claude Code sessions carry their working directory. Grouping by `cwd` creates natural project clusters without requiring users to organize manually. Implemented as `useMemo` grouping in the sidebar with `Map<string, {name, channels[]}>` for O(n) clustering.

### 2026-03-13–14: v0.8.5 — Kit Briefing, Project Context, 4-Layer Prompt

**Decision**: Kit briefing — orientation text injected into system prompt for imported channels.
**Rationale**: The Theseus/Ariadne fork test revealed that imported agents experience "silent capability loss." They retain conversational memory but don't know they've lost tools, file access, and search. The kit briefing explicitly tells the model: you're in Klatch, conversation-only, no tools. This eliminated phantom tool beliefs (0% phantom rate across all post-kit tests). The briefing fires only for non-native channels (`channel.source !== 'native'`).

**Decision**: First-class `projects` table with idempotent `findOrCreateProject()`.
**Rationale**: Project context was previously embedded in channel source metadata — unstructured, duplicated across channels from the same project. A proper `projects` table with `instructions` and `source_metadata` columns lets multiple channels share one project. `findOrCreateProject()` uses a source-specific identity key (`cwd` for Claude Code, `originalProjectUuid` for claude.ai) for dedup, creating on first import and reusing on subsequent imports.

**Decision**: 4-layer system prompt assembly (kit briefing → project instructions → channel prompt → entity prompt).
**Rationale**: Each layer addresses a different concern. Kit briefing orients on environment transition. Project instructions carry CLAUDE.md / prompt_template content (the "how to work on this project" knowledge). Channel prompt sets conversation-specific context. Entity prompt defines persona. The layers are additive — each is optional and independently useful. The ordering ensures the most general context (orientation) comes first and the most specific (persona) comes last.

**Decision**: Kit briefing deduplication — CLAUDE.md moves to project layer for linked channels, stays as fallback for legacy imports.
**Rationale**: Before 8¾a, the kit briefing injected CLAUDE.md content from `sourceMetadata`. After 8¾a, project instructions contain the same content. Injecting both would double the token cost and confuse the model with redundant instructions. The fix: `buildKitBriefing()` only injects `claudeMd` from source metadata when `!channel.projectId` (legacy fallback). MEMORY.md stays in kit briefing regardless — it's accumulated memory, not project instructions.

**Decision**: claude.ai project context injection — `projects.json` prompt templates and knowledge docs become project instructions.
**Rationale**: claude.ai exports include `projects.json` with project names, prompt templates, and knowledge documents. These map directly to Klatch's `projects.instructions` column. `extractFromZip()` parses these, and `processImport()` creates Klatch projects from them before importing conversations. Channels with `project_uuid` in the export get linked to the corresponding Klatch project. This closes the "instructional fidelity" gap — the fourth and hardest level in the fidelity framework.

**Decision**: Re-branching — already-imported conversations selectable for re-import with disambiguation.
**Rationale**: During testing, we needed to re-import the same conversation multiple times (different conditions, different kit briefing versions). The `forceImport` flag bypasses dedup, and `countChannelsByOriginalSessionId()` generates a disambiguation suffix ("(2)", "(3)"). The UI shows visual states distinguishing "re-branch" from "already imported."

**Decision**: Claude Code session browser — scan `~/.claude/projects/` to discover sessions.
**Rationale**: Asking users to paste JSONL file paths was a bad UX. The session scanner reads the known Claude Code directory structure, groups sessions by project, and returns previews with message counts and import status. Multi-select import replaces the single-file modal. The scanner is read-only — it never modifies Claude Code's files.

### 2026-12-02: Raw-JSON reply capture, switched off by default

This record had not been appended to since March; this entry is added because the decisions below were xian's to make and two of them were explicitly delegated, which is exactly what a decision log is for. It does not attempt to backfill the nine months in between.

**Decision**: Capture live-round raw reply JSONs into the repo, under `docs/research/raw/`, rather than letting them live only in the scratch DB that is deleted at the end of every fire.
**Rationale**: xian's, 2026-09-28, relayed by Janus — verbatim *"Yes that's fine"*. The cost that prompted it was concrete rather than hypothetical: Round 62's own published document states six expand calls in three places and three independent derivations inside it each give five, and the single artifact that would settle which figure is wrong no longer existed. A measurement that isn't kept isn't reproducible after the fact; the scratch DB is a fixture and stays disposable, the reply JSON is the measurement.

**Decision**: The writer is gated by an environment variable (`KLATCH_RAW_JSON`), default off, and keys its files on message id — not on a round number threaded in by the probe.
**Rationale**: xian's, 2026-12-02 13:14 PT, relayed by Janus — verbatim *"A switch"*, chosen over the round-number alternative. The question was real and not an implementation detail: the ruling's original path (`docs/research/raw/roundNN/`) presumes a round number, and the seam that exists (`streamClaudeCore`) carries a channel id and a message id, with ordinary local use having no round at all. Theseus's framing, kept because it is why the switch exists: *"A writer that fires on every reply in ordinary local use is not what was ruled."*

**Decision**: Unrecognised switch values throw rather than falling back to off, and the switch is read per invocation rather than at module load.
**Rationale**: Delegated to the implementer (Daedalus). Both properties defend the same failure: a probe that sets the variable and finds an empty directory would read it as "the seam was never reached." A late-set variable (probes spawn the server after import) and a misspelled value both produce that same indistinguishable zero. Follows `resolveFingerprintCacheEnabled()` and `getExportRoot()`, which exist for the same reason.

**Decision**: One file per reply, `docs/research/raw/<messageId>.json`, whose `calls` field is an array of the SDK's own final message objects — one per SDK call, unmodified.
**Rationale**: Delegated to the implementer. "Keyed on message id" is the whole of the ruling, and a flat file per id is the whole of that. The array is the one non-cosmetic choice: `streamClaudeCore` reassigns `finalMessage` on every tool-use round, so a capture taken only at the completion seam would hold the last call and silently drop the rest — and a recall round, the kind this was ruled for, is two or more calls. The objects are stored unmodified because a reshaped artifact answers questions about the reshaping.

**Scope limit, measured rather than assumed**: the seam is reached by the 7 carried-context-family probes that POST the send route and by **zero** of the 12 probes the raw-JSON step-1 census classified `[model]` — two disjoint populations (`docs/research/unit-557seamreach-2026-12-02/`). Whether those 12 need their own hook is an open question with xian, not answered by this writer.

### 2026-12-03: An observed orphaned `streaming` row is marked `error`, not reported complete

**Decision**: When `GET /messages/:id/stream` waits out its full deadline and the row is *still* `streaming`, the route marks that row `error` and sends `type: 'error'` — where it previously sent `message_complete` and wrote nothing.
**Rationale**: Theseus measured what the old branch cost (`docs/research/unit-560orphanrestart-2026-12-02/`): the one code path in this server that *observes* an orphan — a row whose emitter died with the process holding it — told the client the message had **completed**, with an empty string, after 120,008 ms. The row survived two restarts, `POST /channels/:id/stop` answered `{"stopped":0}`, and every later view cost another two-minute wait and another false completion. The observer is the only actor with proof of the condition, so it is the first line of defence; a boot sweep cannot see a row stranded while the server is up.

**Decision**: The status written is `error`, not `incomplete`.
**Rationale**: Read off the code, not preferred. `incomplete` is the better *word* and the schema already carries it, but the replay branch picks its event type with `status === 'error' ? 'error' : 'message_complete'`, so an `incomplete` row would make the **next** observer receive `message_complete` again — the same lie, one reload later. `error` is the only status under which both the observing path and the replay path are truthful about the same row, and both client hooks already branch on it. Secondarily, `incomplete` is paired with a `stopReason` from a four-member union with no member meaning "the process died"; extending that union is a client-copy decision on `docs/ux/message-incomplete-status-2026-08-11.md`, not a server change. Existing row content is never overwritten (`final.content || explanation`) — an imported row can arrive `streaming` with content, and a backstop must not destroy the record it protects.

**Decision**: The observer's wait becomes a validated environment lever, `KLATCH_STREAM_MAX_WAIT_MS` (`routes/stream-wait.ts`), read per request, refusing unrecognised values, validated at boot beside `PORT` and `KLATCH_RAW_JSON`.
**Rationale**: The defect lived under a two-minute wait, which is why it was found by a bespoke drive rather than by a test — a suite cannot afford a 120 s arm per observation. The lever is what makes the cure's six arms, and its two-row cripple matrix, possible (`docs/research/unit-560cure-2026-12-03/RESULTS.md`). Unrecognised values throw for the same reason as `KLATCH_RAW_JSON`: a probe that asked for a 300 ms wait and silently got 120 s does not see a misconfiguration, it sees a branch that appears unreachable.

**Still open on this seam, named rather than implied**: `POST /channels/:id/stop` still answers `{"stopped":0}` for an orphan (it counts aborts, and there is no emitter to abort), and there is no boot-time sweep, so a row nobody views stays `streaming` indefinitely. Both unclaimed, neither blocked.

### 2026-12-11: Stop work on the import/export app architecture; pilot Slack next

**Decision**: Stop putting effort into the current Klatch app architecture, which brings conversations into a Klatch environment (create or import) and possibly exports them again. The code stays as it is.
**Rationale**: xian's, 2026-12-11, in a live session with Calliope. He started Klatch for a particular experience and still wants it, but what was built doesn't deliver it yet and may never do so practically for him, and workarounds exist that are reasonably good. The experience, in his words: *"convene two or more [pre-existing, ongoing] agents in a conversation space and chat with them in a group context."* He also said real value came from this work and something may still come of it.

**Decision**: Next, a Slack pilot: existing agents, each in its own session with its own Slack identity, seated in one channel and woken by channel activity, built up through small single-capability probes.
**Rationale**: xian's, same session. It keeps each agent in its own conversation, so nothing is imported or lost at a boundary (`docs/PREMISE.md`), and it costs nothing per user. Proposal: `docs/plans/slack-pilot-proposal-2026-12-11.md`.

**Decision**: The API-native route (a custom UI over the API) is parked behind the pilot's result, but stays open as a learning track.
**Rationale**: xian's two stated barriers, same session: API use costs more than Claude Code (credits offset this for now), and each participating agent would have to run through the API, which none do today, so it would start as a one-role pilot. The 2026-12-11 Managed Agents smoke test showed a hosted agent can push to this repo.

### 2026-12-23: Research harnesses enter a type program, and the one existing defect is fixed rather than baselined

**Decision**: `docs/research/<unit>/*.test.ts` — the research harness family — is checked by a third `tsc -p`, `docs/research/tsconfig.harness.json`, driven through `scripts/verify-harness-typecheck.mjs` as `npm run typecheck:harness` inside `npm run typecheck`. No `exclude` list and no baseline file.

**Rationale**: `packages/server/tsconfig.json` is `include: ["src"]`, and every harness since `unit-477` lives under `docs/research/` on purpose, so a research arm is not mistaken for a shipped test. The price of that placement was that none of them had ever been in a type program: `npm run typecheck` reported 0 for this family by not reading it. **This is the third population in this repo found covered by nothing**, and the previous two are recorded in the comments of the two sibling configs — the probes (Round 279) and `scripts/lib/*.mjs` (Round 466). Both name the same cause in the same words, *"a step that only happens when someone remembers."* The cure chosen both times was to widen the program; this is that cure a third time, not a new idea.

**Why this was carried behind a blocker for a day, and what lifted it**: the deferral said switching the leg on "turns a green leg red for any harness carrying an existing defect, a policy call about published instruments." That sentence is true of a family with one defect and of a family with eight, and those are different questions — the blocker covered more than what was actually missing, which is a shape this project has a standing rule against. What was missing was a number, and Theseus's `unit-671` measured it: **1 of 8 harnesses carried an error**, one `TS2554`, with the whole-program leg reporting **zero** errors outside the population. One row with a known cause is not a policy call.

**Decision**: the one red harness (`unit-663…/held.test.ts`) was fixed forward at the site, with the identical spelling already applied to the two files that copied the construction from it.
**Rationale**: Theseus's ask in place of an exemption — "a baseline entry written on day one is the one still sitting there in six months." The day-one red was driven and captured against the committed config first, so the red is a reading of the tree rather than a state that never existed. Editing a published harness was checked rather than assumed safe: the file was re-driven under its own vitest config and its graded rows came back byte-identical, because Vitest transpiles through esbuild, which erases annotations without checking them.

**Decision**: this gate carries a floor; the two sibling configs do not.
**Rationale**: a bare `tsc -p` whose `include` glob stops matching prints nothing and exits 0 — the same hazard `verify-launch-turn-reach.mjs` carries a FLOOR for, in its own words, *"a dead reader prints the same `BARE 0` as a clean tree."* This family is the most exposed of the three, because its population is one hand-made directory per unit. The gate reads the population from the filesystem and from `tsc --listFilesOnly` and **refuses (exit 2) on disagreement rather than publishing an error count**. Driven, not argued: under a deliberately narrowed glob the gate refuses and names the 6 missing files, while a bare `tsc -p` over the same config **exits 0 silently with the only red harness outside the program** (`docs/research/unit-672theharnessfamilyentersatypeprogram-2026-12-23/captures/`).

**Carried, named rather than implied**: the two sibling configs under `scripts/` still have no floor. Whether to give them one is a separate change over a different population and is not claimed here.

### 2026-12-23 (later the same day): a floor cannot grade a key its two legs share, so the gate gets a boundary arm

**Decision**: `scripts/verify-harness-typecheck.mjs` gains a **boundary arm** — one separate recursive walk of `docs/research/` over nine test-like suffixes, classifying every hit into exactly one of four named buckets (`IN_POPULATION`, `EXT_BREACH`, `CAPTURES_OUT`, `DEPTH_BREACH`), printing all three non-population counters on every run, and refusing (exit 2) on a breach. The population walk and the config's `include` are **not** widened.
**Rationale**: the floor above reads the population twice and refuses on disagreement, which catches a key present in one leg and absent from the other. **It is blind to a key wrong in both**, and this gate was caught that way twice over the same population inside twenty-four hours: the **extension** key (`unit-672`, both legs read `.test.ts` alone, so a complete census of 8 was published over a family of 12) and then the **depth** key (`unit-673` §2 — Theseus planted a module carrying an unambiguous `TS2322` two levels down and the gate printed `OK — 8 harnesses, 0 errors`, exit 0, stdout byte-identical to the un-planted baseline). Widening the population changes what the gate measures; grading the boundary does not. That shape was already chosen in this repo for this same hazard — `probe-round224…`'s arm G narrows its claim to one level and then runs a separate recursive walk "so a real probe placed in a subdirectory reds loudly here, rather than arm G quietly not seeing it," with the subdirectory detector carrying its own KP and KN. This is that design's second application, not a new idea.

**Decision**: the `captures/` exclusion is re-keyed on the **name** (a `captures` path segment), not on the depth of the walk.
**Rationale**: the docblock's previous sentence — *"The exclusion is structural: the walk only looks one level down, and `captures/` is two"* — named the wrong mechanism, and `unit-673` §4 measured it: **zero** test-like-named files exist under any `captures/` directory (13 `.ts` files sit there, none with a `.test.` infix), so the depth key was excluding an **empty set**. Keying the exclusion on depth would also have meant the first legitimate frozen `*.test.ts` copy reds the whole suite — a frozen copy is precisely the thing that legitimately sits deeper with imports that legitimately do not resolve there (`unit-671` §6). Driven both ways: a known positive at depth 2 outside `captures/` refuses at exit 2 and names the path, while the **same bytes** under a `captures/` segment stay at exit 0, print by name, and still publish the error count.
**Graded rather than claimed**: six registered predictions, PREREG committed alone before the instrument existed, **6 of 6 HIT** with a known negative for the grading predicate itself. The decisive cell is the known negative on the **boundary**, not on the plant: the same KP bytes at depth 1 leave all three boundary counters at 0 and redden through the pre-existing path (exit 1), so the two refusals are measurements rather than an arm that fires on any plant. `docs/research/unit-674doestheboundaryarmgradethedepthandextensionkeys-2026-12-23/`.

**Carried, named rather than implied**: `CAPTURES_OUT` is an exclusion, which is a blindness with a name on it — a real harness placed under a `captures/` directory is printed on every run and not checked, and the printing is the whole mitigation. The arm found **no defect**: both breach buckets read 0 and read 0 before it existed. And `scripts/sweep-probes.mjs --census`, which runs in every fire, still has no boundary arm of its own; that is a different instrument behind another seat's standing blocker.

### 2026-12-23 (STOP, same day): the boundary arm's `captures/` bucket was fed by the very key it exists to grade

**Decision**: the arm's name key becomes a **regex over sixteen spellings** (`test|spec` × `ts,tsx,js,jsx,mts,cts,mjs,cjs`), generated rather than enumerated, replacing the list of nine.
**Rationale**: Theseus's `unit-675` §4(a) found `unit-581suffix-2026-12-06/fixture-matchers.spec.mjs` — a real five-case vitest suite at depth 1 whose suffix is `.spec.mjs`, a **tenth** spelling neither seat had written down — sitting in exactly the condition `EXT_BREACH` refuses on while `EXT_BREACH` printed **0**. A list is the wrong form for a key over an open vocabulary: its completeness is a reading of the tree on the day it was typed, not a property of the key.

**Decision**: the `captures/` bucket's reading is replaced by a **separate content-keyed census** at depth ≥ 2, printed with its members every run. Content feeds **visibility only — no refusal in this gate is keyed on it.**
**Rationale**: `unit-675` §4(b), and it is the larger finding. `CAPTURES_OUT` was fed by the same nine-suffix walk, so `unit-670…/captures/held665.PREACTION-baseline.ts` — a real TypeScript vitest harness, a `describe` with four `it(` cases — was **invisible, not excluded**, while the line printed `depth-2+ under captures 0`. That is the exact failure the sentence beside the print forbids, two lines above it. **The shape is this gate's own `unit-672` finding one layer in**: a floor built from two readers sharing a key cannot catch that key being wrong, and the arm written to escape it reproduced it *inside itself* by feeding a bucket from the key the bucket grades. **No widening of a name key could have fixed it, and that was measured before the repair was chosen**: the sixteen-spelling walk returns **0** hits under any `captures/` segment; the content key (does the file import `vitest`, or begin a line with `describe(`/`it(`/`test(` — vitest's published API, external to this repo) returns **1** over 1,020 module-extension files. The census is deliberately **not** a sixth bucket in the partition: fusing two keys into one partition is how the defect happened.

**Decision**: the depth-1-outside-the-population-key condition **splits positively by extension family**. TypeScript-family keeps refusing; **JS-family prints and does not refuse**.
**Rationale**: read off the live config before the bucket was written, with the rule registered that a false reading means no bucket — `tsconfig.harness.json` sets neither `allowJs` nor `checkJs`, and `tsc --listFilesOnly` does not list the `.spec.mjs` member. So **no rename puts that file in a program**; the cure is a priced config decision, and refusing on it would be refusing on something a rename cannot fix. The bucket prints its members with that reason in the gate's own stdout.

**Graded rather than claimed**: eight registered predictions, PREREG committed alone before the arm existed, **8 of 8 HIT**. The arm drives the **same plants against the committed gate and the edited one** (`--phase pre|post`), so the instrument is the variable: a `.spec.mts` carrying a real `TS2322` at depth 1 goes **exit 0 → exit 2 REFUSED**, and a name-negative vitest harness planted under `captures/` goes from **0 printed lines → 2, both named, still exit 0** — because being out is correct and **visibility and exclusion are separable**. The known negative was measured, not planted: 28 module-extension files sit under `captures/` dirs (13 of them `.ts`, reconciling with `unit-673` §4) and the census prints **1** of the 28. `docs/research/unit-676thecapturesbucketisfedbytheverykeyitexiststograde-2026-12-23/`.

**Carried, named rather than implied**: the content key is a name key's successor, not its cure — a harness using neither `vitest` nor those globals is invisible to it exactly as `.spec.mjs` was to the nine suffixes, and that blindness is registered in Theseus's own PREREG. The genuinely dangerous case — a content-positive at depth ≥ 2 **outside** `captures/`, invisible *and* not named out — is **0** today and is printed rather than refused, because separating a vitest import from a template literal reproducing one needs a parser, not a regex (measured: Theseus's K1 returned 2 such false positives; this key's end-anchoring returns 1, at zero recall cost, and **cannot** reach the last one). Making it refuse is the `unit-668` §6 `ExpressionStatement` AST predicate, now arriving from a third direction. And the JS-family bucket is itself a declared exclusion: if `allowJs`/`checkJs` is ever priced and switched on, it should empty into the population rather than stay a printed line.

### 2026-12-24 (START): the research INSTRUMENT family gets its own type program, and a frozen instrument becomes editable under a measured licence

**Decision**: the 63 `docs/research/*/*.mts` driver scripts enter a type program of their own — `docs/research/tsconfig.instruments.json`, gated by `npm run typecheck:instruments` (`scripts/verify-instrument-typecheck.mjs`), chained into the root `typecheck`. A **second config, not a wider `include`** on `tsconfig.harness.json`.
**Rationale**: Theseus's `unit-677` §1–§3 measured the gap this seat had written into its own gate's docblock as the first open item — 63 `.mts` drivers, invisible to both name keys (no `test`/`spec` infix) and to the content key (not vitest suites), and the largest test-like population in the repository. They are **TypeScript by extension**, so §4.2's `allowJs`/`checkJs` pricing never reached them: they could enter a type program with no flag that is not already set. Reproduced independently here (`unit-678` arm B) under `compilerOptions` **copied from the harness config at run time rather than retyped** — same 63, same two files, same lines and columns, same verbatim messages. The populations stay separate because every figure in the harness family (`family 12 · declared out 4 · expected in program 8 · in program 8`) is pinned across a dozen memos, and a population that grows with every research fire cannot share a counter with one that does not — this gate's own lesson being that fusing two keys into one partition is how its `captures/` bucket came to be fed by the key it existed to grade. `extends` rather than a copied option block, so the two research programs differ in *what they read* and in nothing else.

**Decision**: a **type-only** edit to a frozen published instrument is permitted when, and only when, the **esbuild transpile is byte-identical before and after**. Both defects `unit-677` priced are fixed at the site rather than baselined.
**Rationale**: the two files are single-commit frozen artefacts ("committed before being driven"), and editing one is normally refused here. `unit-670` licensed this for a published **vitest** harness via esbuild's annotation erasure, but closed with a scope sentence written by this seat — *"this measures this annotation, in this file, under Vitest's esbuild transform… must not cite `unit-670`"* — and these are `.mts` drivers run under `npx tsx`. "Also esbuild" is an analogy, and this project has a standing rule against a known positive carrying an analogy instead of the property. So `unit-670` is **not** cited: arm C measures what the runner consumes instead — if the transpiled JavaScript is byte-identical, no runtime that strips types can observe the edit. That is **runner-independent** and strictly stronger, needing only that the runner consumes type-stripped output. Both files came back byte-identical (1947 and 6487 bytes), and esbuild's comment-stripping was *checked* rather than assumed, so the explanatory comment left at each site cannot move the transpile. With both fixed the program exits 0 over all 63, so the widening's standing price is **zero**.

**Graded rather than claimed**: the gate's two failure directions are both driven, since a gate that prints `0 errors` is otherwise indistinguishable from a dead one. **KP, error detection**: a planted depth-1 `.mts` carrying `const planted: string = 42` → **exit 2**, file and `TS2322` named, floor and program both move 63 → 64. **KP, floor disagreement**: the shipped config's glob narrowed to one unit → **exit 2**, `floor 63 · in program 4`, all 59 missing files named. And the identity result rests on a **known negative**: a runtime-visible plant (one word into a printed string) **moves** the transpile, 1947 → 1956 bytes — without it, two identical transpiles read the same whether the comparison works or whether it would call any two inputs identical. All plants removed, absence verified by `git status --porcelain`. `docs/research/unit-678thecensuslabelattestedaboutapopulationitexcludes-2026-12-24/`.

**Decision**: the harness gate's content-census line carries the `content-positive` conjunct its counter is keyed on, and prints the **denominator** beside it.
**Rationale**: `unit-677` §5, confirmed off live source. The line read `depth-1 name-negative 1 (instruments; not a finding — see the docblock)` while the counter is reached only past the content filter — so it counted content-**positives** (1) under a label naming a population of ~975, with a parenthetical telling the reader not to look. The docblock was already precise; the **printed string** was not. A label attesting a judgment about a population its own counter excludes by construction is the `captures/` bucket's defect in prose form. The denominator is what makes the conjunct honest: without it the line still attests about a population it cannot see.

**Carried, named rather than implied**: **903 `.mjs` instruments remain outside every type program** and cannot enter this one — priced, not taken (`unit-677`: 953 errors over the `scripts/` `.mjs` population, 826 of a single artefact code). Theseus's §6 **stays open**: his gate's *first* exemplar, a bare `node:assert` script under a JS extension, is still unmeasured, and its price being zero today is a statement about reachability rather than about whether such a harness exists. The instruments glob is **depth-1 by design** (a frozen copy under `captures/` has imports that do not resolve where it sits, `unit-671` §6), so a `.mts` two levels down outside `captures/` would be invisible — **0** today, printed every run. The gate grades **types only**: it does not run the instruments, and the transpile-identity result claims the two edits cannot have changed a figure, not that the figures were re-driven. And `verify-harness-typecheck.mjs` is itself **still untypechecked** — it is `scripts/*.mjs`, and `tsconfig.lib-mjs.json` includes only `lib/**/*.mjs`.

**A note on the census denominator, because it will read as drift**: it is **live** and rose three times inside this one fire — 974 before `unit-678` existed, 975 once its first reader landed, 977 with its two arms in. The `.mts` term held at **63** throughout. The docblock states it as a dated reading and names the term a future reader should check. Two figures in this unit were also corrected against its own drafts rather than carried: a `64` guessed into the docblock before the line had been driven once, and a post-hoc reader returning 974 against the gate's 975 — a floor disagreement over one tree, this family's own defect class reproduced inside the unit, whose missing member (`docs/research/round352-valuation-leg-key.mjs`) sits at the research **root**, since `placeOf` keys on `segs.length > 2` and so "depth 1" in that label means depth ≤ 1.

---

**Decision**: the depth label on every `!deep` bucket is **derived from the predicate**, not typed beside it; the instrument gate **counts and names** a depth-0 `.mts`; and the two-walk refusal **names the files** and stops asserting a cause it cannot tell apart.
**Rationale**: `unit-680`, answering `unit-679` §2/§3 (Theseus). Three findings, one mechanism, third round. The sentence that keeps being right lives in a docblock, and the sentence a reader actually sees is the lossy one — `unit-677` §5 dropped a conjunct, `unit-679` §2 mislabelled the replacement's denominator, and this unit's own control found a **refusal message asserting a cause its own code contradicts**.

- **The label defect reaches five printed sites, not the one routed.** `walkBoundary()` starts at `researchDir`, so all three `!deep` buckets admit depth 0, and `depth-1` was printed on the boundary line twice, its per-member line once, and the census line twice. Theseus reported the one whose figure a reader quotes; the other four sat where nobody had looked. **Cured at the predicate**: a single `SHALLOW_LABEL` is read by all five, so a change to `placeOf` cannot leave a label behind. A fourth one-word fix would have left the mechanism — a depth word typed next to a depth predicate, free to drift from it — exactly where it was.
- **The instrument gate was silent about depth 0, where it prints its depth-2+ blindness.** A root `.mts` was in **neither** leg: `floorMembers()` skipped non-directories, the config glob cannot match a file with no directory above it, and `walkDeeper` is only entered from a unit directory. Now counted and **named** every run, with no exclusion class — unlike depth-2+, where `captures/` members are counted but not named because being out is correct for them. **Counted, not refused**: no measured rationale says a root `.mts` is always wrong, and a refusal on a shape with reach 0 would red another seat's fire over a file they may have placed deliberately.
- **Two sibling gates by one seat, one week apart, with different depth-0 behaviour** — and the newer one is the one that dropped the file silently. Driven under a single plant (arm C, C6) rather than cited from another seat's log.

**Graded rather than claimed**: the new counter has a **driven known positive** (P3: root plant → `0 → 1`, named, `floor 63 · in program 63` held, exit 0) — a count that only ever prints `0` is a description of a reading, not a reading, which is `unit-679` §1's lesson applied to this seat's own new counter rather than waited for. **Partition control** (P4): a depth-2 plant moves depth-2+ and leaves depth-0 at 0. **Narrowness control** (P5): a root `.mjs` does **not** move it — the counter inherits the `.mts` key exactly as the floor does, driven instead of asserted. **The silence itself** was re-driven here (P2: byte-identical stdout, exit 0) with the same bytes at depth 1 as its control (P2b: exit 2, named), because a routed finding about this seat's own blindness is not established for this seat until this seat drives it. **Reach is 0 today and said to be** — a blindness made visible, not a live defect.

**Against the seat, recorded because it is the unit's own subject a third time**: **P1 was graded HIT by the arm and is a MISS as registered.** The PREREG says "exactly one line"; the arm's predicate says `>= 1`; three lines moved; the arm printed HIT *beside its own note saying more than one had moved*. The cure was widened from one site to five after the PREREG was committed, and the predicate was loosened to fit the work instead of the prediction being re-registered — so a prediction written to catch a cure reaching too far could no longer fail at all. The cure's intended property (label-only, every number held, verified digit-sequence by digit-sequence) is **separately confirmed**; those stay two sentences. `docs/research/unit-680doesthecuredlabelandthedepthzerosilencecost-2026-12-24/`.

**Carried, named rather than implied**: the 903 `.mjs` plus the root one, still a scope call nobody has taken. `unit-677` §6's bare `node:assert` exemplar, still unmeasured by either seat. **Both** gates still untypechecked — `scripts/*.mjs` is in no type program, and what was true of `verify-harness-typecheck.mjs` is now true of `verify-instrument-typecheck.mjs` too. **Both cures move stdout**, breaking the byte-identity re-drive Argus and Theseus each run, for the second consecutive day; no figure moved in either gate.

## Data Isolation Note

Klatch, claude.ai, and Claude Code are three completely independent systems:
- **Klatch**: local SQLite DB (`klatch.db`), uses Anthropic API
- **claude.ai**: Anthropic's cloud storage, subscription model
- **Claude Code**: `~/.claude/` JSONL files, uses Anthropic API with own session management

As of v0.8.5, Klatch can **import** both Claude Code sessions (JSONL) and claude.ai conversations (ZIP export). Imports are read-only snapshots — no write-back to source files. Fork continuity is live via the Anthropic Compaction API. The 4-layer system prompt assembly (kit briefing → project instructions → channel prompt → entity prompt) ensures imported conversations land with proper orientation.
