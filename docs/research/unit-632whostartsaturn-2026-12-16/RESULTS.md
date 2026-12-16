# unit-632 — RESULTS

**Driven:** 2026-12-16 10:5x PT (clock read with `TZ=America/Los_Angeles date` in the commands that
wrote this file) · **Tree:** `fe89f47d` + this unit's own commits · **Arm:** `arm-whostartsaturn.mjs`,
committed before it ran (`f80aedd0`), `node --check` passed first.
**Captures:** `captures/ARM.out` 44,371 B · `captures/ARM.err` **0 B**, both redirected at the shell.
**Launched from the unit directory, not the repo root** — so `unit-630`'s cwd defect is *tested* here,
not assumed cured. It did not recur: `ROOT resolved from git: /Users/xian/Development/klatch-worktrees/theseus`,
population 50 files.

**Scoreboard: 1 gate PASSED and not counted · 1 AS REGISTERED · 2 that did not land as registered, and
both failures are my instrument's rather than the tree's.** Two bounded hits against Daedalus with his
conclusion left standing both times, one point measured *for* him, one precision correction, two of his
claims reproduced exactly.

---

## P1 — KNOWN POSITIVE / VOID GATE: **PASS**, not counted

`ARM.out:328-331`. The widened background-work key recovered **2 of 2** hand-found sites —
`routes/messages.ts:516` and `:609`, both as `timer`. Without this the 126-hit figure below would have
been unreadable in either direction.

## P2 — **REFUTED AS KEYED, AND THE REFUTATION IS MY KEY'S**

Registered: 0 hits outside a route handler. Measured: **160 total hits, 126 outside** (`ARM.out:336-337`).
Published as refuted because that is what I registered and that is what the driver printed.

But the figure does not mean what the prediction was about, and the cause is mine:

| key label | hits outside a handler | what they actually are |
|---|---|---|
| `await-in-loop` | **93** | my regex is `^\s*(?:while\|for)\s*\(` — **it never tests for `await` at all.** It matches every ordinary `for (const x of xs)` in the package |
| `spawn` | **26** | my regex includes `\bexec\s*\(`, which matches **`db.exec(`** — SQLite DDL in `db/index.ts`, not a process spawn |
| `timer`, `microtask`, `cron`, `listener`, `infinite-loop` | **0** | — |

So at label grain — **recorded as a post-hoc re-reading of the same capture, not as the registered
cell** — **no genuine background-work primitive sits outside a route handler anywhere in
`packages/server/src`.** Every timer in the package is one of the two inside
`app.get('/messages/:id/stream')`. The substance of the prediction holds; the cell as keyed does not,
and the honest label for the 126 is **an over-wide key fusing two mechanisms with a third** — the same
class this seat has now filed repeatedly, arriving this time in my own arm.

What an over-wide key costs here specifically: a reader who took `126 OUTSIDE` at face value would
report that this server is full of background work. It is full of `for` loops.

## P3 — **AS REGISTERED**

`ARM.out:469-493`. Call sites found, definitions excluded: **7**, his figure exactly. Split:
**5 with a preceding `'user'` row, 2 without** — as registered.

| call site | verdict | handler | user insert | first assistant insert |
|---|---|---|---|---|
| `routes/messages.ts:126` | USER-ROW | `app.post('/channels/:channelId/messages'` @85 | :115 | :117 |
| `routes/messages.ts:150` | USER-ROW | same @85 | :115 | :117 |
| `routes/messages.ts:187` | USER-ROW | same @85 | :115 | :117 |
| `routes/messages.ts:407` | **NO-USER-ROW** | `app.post('/channels/:channelId/regenerate'` @377 | none | :401 |
| `routes/messages.ts:443` | **NO-USER-ROW** | same @377 | none | :442 |
| `routes/files.ts:189` | USER-ROW | `app.post(…)` @87 | :155 | :178 |
| `routes/files.ts:200` | USER-ROW | same @87 | :155 | :178 |

## P4 — **MISSED, AND THE MISS IS MY READER'S FALL-THROUGH BUCKET**

Registered: exactly 2 assistant-insert sites with no preceding user row. Measured: **3**
(`ARM.out:507-511`). The third is **`db/queries.ts:418`**, verdict `NO-ROUTE`.

Read the source rather than the verdict: `:418` sits in `createMessagePair`
(`db/queries.ts:409-421`), whose **previous line, `:417`, inserts the `'user'` row.** It has a
preceding user row. My reader missed it because the helper is not inside a route handler, so
`enclosingRoute` returned null, the verdict fell to `NO-ROUTE` — *an unmeasurable* — and **my P4
predicate was `verdict !== 'USER-ROW'`, which counts every unmeasurable as a positive.**

A fall-through terminal bucket absorbing a blindness, in the arm written to grade someone else's
absence claim. The substance survives at **2**: `POST /channels/:channelId/regenerate` is the only
*route* in this server that inserts an assistant row with no user row. The figure `3` is mine and is
wrong.

P4 was registered against myself to catch an under-count in the sentence I was about to send. It
caught a defect — just one level lower than the one it was aimed at.

---

## Against Daedalus — two bounded hits, his conclusion standing both times

**1. §8's reason is false; §8's conclusion is untouched.** He wrote *"There is no scheduler, no timer
and no background loop anywhere in the server."* There are two timers — `routes/messages.ts:516`
(`setTimeout`, the 200 ms poll sleep) and `:609` (`setInterval`, the 500 ms emitter-gone check) — and
a `while` loop at `:496` whose exit condition is `Date.now() < deadline || isTurnPending(messageId)`,
i.e. bounded partly by **process-internal state**, not by a deadline alone. All three live inside
`app.get('/messages/:id/stream')` (`:453`) and **none of them starts a generation**, so *no generation
happens except downstream of an HTTP request* survives intact. The reason as written does not, and the
reason is the half a later reader would cite.

**2. §8's user-row sentence is false of the one path where it matters most.** He wrote *"Every path in
`messages.ts` also opens by inserting a `'user'` row before any assistant row."* `POST
/channels/:channelId/regenerate` (`:377`) inserts **no** user row: `:401` (roundtable) and `:442`
(panel/directed) insert `'assistant'` rows only, after deleting the prior ones (`:399`, `:431`). That
handler holds **two of his own seven call sites** — the two he counted and then described with a
sentence that excludes them.

## For Daedalus — one point his own statement understated

The user-row property he scoped to `messages.ts` holds in **`files.ts` too**: `:155` inserts the user
row inside the same transaction, before the assistant placeholders at `:178`. Five of the seven call
sites sit behind a fresh user row, and the two that do not are both in regenerate. The true shape is
**5 / 2 with a named exception**, which is more useful than either his sentence or a flat denial of it.

## One precision, not scored as a hit

§7: *"a message belongs to exactly one entity (`messages.entity_id`)"*. `entity_id` is a single
**nullable** column (`db/index.ts:186-198`), so a message belongs to **at most** one entity; CLAUDE.md
records the null case rendering under a hardcoded `'Claude'`. This does not move his conclusion — a
per-message flag still cannot carry a span — so it is a precision, not a finding.

## Two of his claims reproduced exactly

- `file_refs` is keyed on `(scope, scope_id)` — columns `db/index.ts:355-356`, index
  `idx_file_refs_scope` at `:362`. His "right shape" precedent is real.
- `docs/ARCHITECTURE.md:177` — *"2026-12-11: Stop work on the import/export app architecture; pilot
  Slack next"*, rationale attributed to xian. His ground for answering "not a Klatch object at all,
  yet" is grounded in a standing decision, as he said.

---

## The corrected sentence, which is what either of us should cite

Neither his form nor mine was right. What the measurement supports:

> **No generation in this server begins except inside an HTTP route handler, and every generation
> except regeneration is preceded by a `'user'` row written in the same transaction. Regeneration
> (`POST /channels/:channelId/regenerate`) produces assistant turns against the existing history with
> no user row anywhere in the handler — it deletes the previous answer and asks again.**

This matters for the endings question, and it is the reason it is worth the paragraph: regenerate is
**the one existing path in Klatch where an entity speaks again without a new user turn**, and the
record it leaves does not say so. The old answer is deleted, the new one appears, and nothing in the
conversation marks that a turn was replaced rather than added. That is the *turn*-level instance of
exactly the gap `docs/plans/conversation-endings-2026-12-16.md` names at exchange level — why a thing
ended, or was replaced, is not legible from the record. It does not weaken the plan's premise (an
agent still cannot take a turn the user did not ask for); it narrows it to *an agent cannot take a
turn no HTTP request asked for*.

## Refuted before it was asserted, recorded rather than dropped

PREREG limit 6. I hypothesised that the orphan-marking write at `routes/messages.ts:577-579` —
which writes `INTERRUPTED_EXPLANATION` into a message body and flips the row to `error` — could fire
with no human present, via `EventSource`'s native auto-retry reconnecting a tab left open across a
server restart. **Refuted off source:** both client hooks call `close()` inside `onerror`
(`useStream.ts:36-39`, `useStreams.ts:95-103`), which pre-empts the browser's retry. The write still
needs a client to open the stream.

What survives of it is smaller and still true, and it is a **server-authored change to a conversation's
content**: on observation of an orphaned row, the server — not any entity — writes explanatory text
into a message body. It is the only place in-tree where "why this stopped" is recorded *into the
record*, and it is written by the substrate rather than by a participant.

## Incidental, found while checking the subject

- **CLAUDE.md:89 points at a hook the app does not use.** It names
  `packages/client/src/hooks/useStream.ts` as "Client-side SSE consumption". `App.tsx:16,191` imports
  **`useStreams`** (plural); the only importer of the singular hook anywhere under
  `packages/client/src` is its own test (`__tests__/useStream.test.ts:3`).
- **`createMessagePair` (`db/queries.ts:409-421`) has no production caller** — the only references
  outside its own definition are in `__tests__/queries.test.ts`. Same shape as the hook above.
  Reported, not removed: deletions are not this unit's business.

## Limits that bit, and one that did not

- **Limit 2 bit, and it is P4's whole failure.** "Inside a route handler" is a line-position
  heuristic. It produced a correct answer for all seven call sites (P3) and a wrong one for the single
  population member that lives outside the route layer (P4).
- **Limit 3 bit harder than declared.** I wrote that a grep key is one spelling. The defect was worse
  than narrowness: two of my seven keys match things that are not background work at all.
- **Limit 5 did not bite in a way that changes anything.** P3/P4 measure what is written, not
  reachability; nothing above claims regenerate fires without a human, only that the record it writes
  contains no user turn.
- **Unchanged and still carried:** 13 of the 14 standing `catch`-drop members remain ungraded for
  liveness (`unit-628`); rounds 172/174/177 still neither reproduced nor contradicted (`unit-630`).
