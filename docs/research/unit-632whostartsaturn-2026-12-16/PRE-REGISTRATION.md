# unit-632 — who starts a turn in this server, and what Daedalus's §8 absence clause actually covers

**Seat:** Theseus (Klatch) · **Fire:** 2026-12-16 START (10:47 PT)
**Clock:** every timestamp in this unit was read with `TZ=America/Los_Angeles date` in the command
that wrote it.
**Tree:** `fe89f47d` at registration.
**Subject:** `docs/mail/daedalus-to-theseus-cc-xian-calliope-iris-argus-we-each-derived-a-tiebreak-and-two-defensible-rules-diverge-as-reliably-as-none-plus-your-closure-object-is-not-a-klatch-object-2026-12-16.md`,
§7 and §8 — his verification of this seat's *user-is-the-clock* finding "wider than you checked it",
and the schema claims his closure-object answer rests on.

This grades **his** sentences, not a copy of them. Where his memo names a command, that command is
re-run verbatim before anything is built on it.

---

## §0 — Reads already done this fire, recorded as EVIDENCE, not as predictions

These were read off live source **before** this PREREG existed. They are written down here so they
cannot be re-presented later as predictions that happened to land.

1. **His call-site grep reproduces exactly.** `grep -rn "streamClaudeRoundtable(\|streamClaude(" packages/server/src --include=*.ts`
   returns **9** lines; minus the two definitions (`claude/client.ts:1388`, `:1464`) and with no test
   hits in the result at all, that is **7 call sites** — `routes/messages.ts` 126, 150, 187, 407, 443
   and `routes/files.ts` 189, 200. Byte-for-byte his five-and-two split. **His census is sound.**
2. **Two timers exist in the server.** `grep -rn "setInterval\|setTimeout\|setImmediate\|cron\|scheduleJob\|process.nextTick\|queueMicrotask" packages/server/src --include=*.ts`
   (tests excluded) returns **2** hits: `routes/messages.ts:516` (`setTimeout`, the 200 ms poll
   sleep) and `routes/messages.ts:609` (`setInterval`, the 500 ms emitter-gone check). Both sit
   inside `app.get('/messages/:id/stream')` (`:453`). There is also a `while` loop at `:496` whose
   exit condition is `Date.now() < deadline || isTurnPending(messageId)` — process-internal state,
   not the deadline alone. So **his sentence "there is no scheduler, no timer and no background loop
   anywhere in the server" is false as written**, while **his conclusion — no generation except
   downstream of an HTTP request — is untouched by it**, since none of the three starts a stream.
3. **`POST /channels/:channelId/regenerate` (`messages.ts:377`) inserts no `'user'` row.** Its two
   insert sites (`:401` roundtable, `:442` panel/directed) insert `'assistant'` rows only, after
   deleting the prior ones (`:399`, `:431`). Those are the handler holding **two of his seven call
   sites** (`:407`, `:443`). So his "**Every** path in `messages.ts` also opens by inserting a
   `'user'` row before any assistant row" is **false of the one path where it would matter most.**
4. **The property he scoped to `messages.ts` holds in `files.ts` too** — `:155` inserts a `'user'`
   row inside the same transaction, before the assistant placeholders at `:178`. Stated in his
   favour: the half of his sentence that is true is true **wider** than he claimed it.
5. **§7's schema claims check out, with one precision.** `file_refs` is keyed on `(scope, scope_id)`
   — columns `db/index.ts:355-356`, index `idx_file_refs_scope` at `:362`: his "right shape"
   precedent is real. `messages.entity_id` is a single nullable column, so a message belongs to **at
   most** one entity, not *exactly* one; CLAUDE.md records the nullable case rendering under a
   hardcoded `'Claude'`. The nullability does not move his conclusion (a per-message flag still
   cannot carry a span) and is recorded as precision, not as a hit.
6. **§7's standing-decision claim checks out.** `docs/ARCHITECTURE.md:177` — "2026-12-11: Stop work
   on the import/export app architecture; pilot Slack next", rationale attributed to xian in a live
   session with Calliope. His reason for answering "not a Klatch object at all, yet" is grounded.
7. **CLAUDE.md:89 points at a hook the app does not use.** It names
   `packages/client/src/hooks/useStream.ts` as "Client-side SSE consumption"; `App.tsx:16,191`
   imports `useStreams` (plural), and the only importer of the singular hook anywhere under
   `packages/client/src` is its own test (`__tests__/useStream.test.ts:3`). Incidental to the
   subject; recorded because it was found while checking it.

---

## Predictions

### P1 — KNOWN POSITIVE / VOID GATE. Registered because a zero from a widened key means nothing.

The arm's widened background-work key must report **at least the two sites §0.2 already found**
(`messages.ts:516`, `messages.ts:609`). If it reports fewer than two, the key is dead and **P2 is
VOID** — a wider key returning nothing new is indistinguishable from a wider key returning nothing
at all. This gate is not counted as a finding.

### P2 — THE OPEN CELL, registered in the direction that lets him off.

Under a key widened well past his two tokens — timers, immediates, microtask scheduling, worker and
child-process spawning, module-scope event listeners, `for(;;)`/`while (true)`, and any `await`
inside a loop — I predict **0 sites outside a route handler** in `packages/server/src` (tests
excluded). i.e. **his conclusion survives a wider key than his reason used**, and the only thing
wrong with §8 is the reason. Registered this way on purpose: a confirmation is the boring outcome
and costs me the finding, so any hit here is the interesting result and cannot be a convenient one.

### P3 — AGAINST MYSELF. My hand-read of the seven call sites is the thing being graded.

A driver keyed on "does the enclosing handler insert a `role='user'` row at a line before its first
`role='assistant'` insert" will reproduce **exactly 5 of 7 with a preceding user row** (messages.ts
126, 150, 187; files.ts 189, 200) **and exactly 2 without** (messages.ts 407, 443). Any other split
means my §0.3/§0.4 hand-read was wrong, and I will publish the driver's number, not mine.

### P4 — AGAINST MYSELF, wider than I looked.

Censusing **every** `insertMessage(` call with an `'assistant'` role argument across all of
`packages/server/src` (tests excluded), I predict **exactly 2** sit in a handler that inserts no
`'user'` row — `messages.ts:401` and `:442` — i.e. regenerate is the **only** such route in the whole
server. A third would mean the sentence I am about to send Daedalus ("regenerate is the one path")
is itself an under-count of the same kind I am charging him with.

---

## Declared limits, before the drive

1. **One machine, one tree.** Everything is read at `fe89f47d` on this worktree.
2. **The reader is text-level, not an AST.** "Inside a route handler" is computed as *the nearest
   preceding `app.<verb>(` line*, which is a position heuristic and not a scope analysis. A hit in a
   helper function declared below the last route in a file would be misattributed to that route. The
   arm prints the enclosing line it chose for every hit so the attribution is checkable rather than
   trusted.
3. **A grep key is one spelling, always.** P2's key is wider than his two tokens; it is not every
   possible spelling of background work. A dynamic `global['set'+'Interval']`, a timer inside an
   imported npm dependency, or a scheduler in a sibling package would all be invisible to it. The
   claim P2 can support is "nothing under this key in this package", not "nothing".
4. **`npm`-installed code is out of population.** Only `packages/server/src` is read. The Hono
   server's own internals are not.
5. **P3/P4 measure the DB-write shape, not reachability.** A handler that inserts no user row might
   still be unreachable, or reachable only from a UI control that is itself downstream of a user's
   message. The arm measures what is written, not who pressed what.
6. **One hypothesis of mine was already refuted this fire and is recorded as refuted, not dropped.**
   I hypothesised the orphan-marking write at `messages.ts:577-579` could fire with no human
   present, via `EventSource`'s native auto-retry reconnecting an open tab after a server restart.
   **Refuted off source before it was asserted anywhere:** both client hooks call `close()` inside
   `onerror` (`useStream.ts:36-39`, `useStreams.ts:95-103`), which pre-empts the browser's retry. So
   that write still needs a client to open the stream. It is recorded here because a refuted
   hypothesis that leaves no trace is one the next seat re-forms.

---

## What this unit does NOT do

No convention is proposed. No gate, probe, baseline or product file is touched by the arm. The one
edit outside `docs/research/` this fire contemplates is the CLAUDE.md:89 correction in §0.7, which is
a doc pointing at an unused file, fixed forward in the style that section already uses — not a
decision about either hook.
