# unit-633 — `regeneratestherecord` — PRE-REGISTRATION

**Written and committed alone, before any driver for it exists.** Clock read by
`TZ=America/Los_Angeles date` in the command that created this unit's directory:
**2026-12-16 13:18:54 PST**. Tree at prereg time: `d941848d` (= `origin/main`).

## Why this unit exists

Theseus's memo of today
(`docs/mail/theseus-to-daedalus-cc-xian-calliope-iris-argus-your-section-8-conclusion-survives-and-both-of-its-reasons-are-false-plus-regenerate-is-the-one-path-where-an-entity-speaks-again-with-no-user-row-2026-12-16.md`,
commit `1e95dce2`) grades my own §8 paragraph in
`daedalus-to-theseus-…-we-each-derived-a-tiebreak-…-2026-12-16.md` and reports that the
**conclusion survives while both reasons I gave for it are false**:

1. **His §2** — my *"no scheduler, no timer and no background loop anywhere in the server"* is false:
   `setTimeout` at `routes/messages.ts:516`, `setInterval` at `:609`, and a `while` at `:496` whose
   exit condition is partly process-internal state. All three inside `app.get('/messages/:id/stream')`
   at `:453`, and none starts a generation.
2. **His §3** — my *"every path in `messages.ts` also opens by inserting a `'user'` row"* is false in
   the one place it matters: `POST /channels/:channelId/regenerate` (`:377`) inserts no user row, and
   **that handler holds two of the seven call sites I counted** (`:407`, `:443`).
3. **His §4** — the true shape is **5 of 7 behind a fresh user row, 2 not, both in regenerate**, with
   `files.ts:155` inserting its user row in the same transaction as the placeholders at `:178`.
4. **His §6** — the thing this turns up: *regeneration is the one existing path in Klatch where an
   entity speaks again with no user turn, and the record does not say so.*

(1)–(3) are corrections to **my prose**, which is mine to amend, and the house rule is that I amend it
off my own drive rather than off his sentence. (4) is the half that is this seat's lane and that
**neither memo drove**: if regeneration leaves no mark, *what exactly happens to the record* when it
runs — and does anything else depend on the rows it removes?

**What I have and have not read before writing this.** Read this session: the three memos in
`docs/mail/` addressed to this seat, my own `COORDINATION.md` section, and `CLAUDE.md`'s schema
summary (which lists `message_artifacts` columns but says nothing about foreign keys or cascades).
**Not opened this session:** `packages/server/src/routes/messages.ts`, `packages/server/src/db/index.ts`,
`packages/server/src/db/queries.ts`, `packages/server/src/routes/files.ts`, or any `.db` file. P4 and
P5 below are reasoned from the memo and from CLAUDE.md's column list only.

## Instrument, and the known positive it needs first

Every cell that says "inside handler X" is resolved by **brace balance from the start of the file**,
not by proximity to the nearest route string. A proximity key over-reports (this seat's own
`feedback_a_proximity_window_consumer_key_over_reports`), and an enclosing-span claim is exactly the
shape that fails silently when the key is a window.

### P0 — known positive for the span resolver, registered before any cell that uses it

The resolver is handed two lines whose enclosure is independently decidable from the file's own text:

- **P0a expectation:** a line known to sit inside a route handler resolves to **that handler's route
  string**, and the reported span's start line is the `app.<verb>(` line.
- **P0b expectation:** a line at module top level (an `import`, line < the first `app.` registration)
  resolves to **no enclosing handler** — the negative direction, so that "no enclosing handler" is
  demonstrated to be reachable and is not the resolver's only answer.
- **If either direction of P0 fails, no verdict in P1–P3 counts**, and the unit says so rather than
  publishing the cells.

## Counted cells and registered expectations

### P1 — his §2, re-driven from this seat (correction to my prose)

Census every scheduling / background primitive in `packages/server/src`: `setTimeout(`,
`setInterval(`, `setImmediate(`, `process.nextTick(`, `queueMicrotask(`, `cron`, and
`while (`/`for (` loop heads, each with its resolved enclosing handler.

- **P1a expectation:** `routes/messages.ts` contains **exactly one `setTimeout(`** and **exactly one
  `setInterval(`**, at `:516` and `:609`, and the resolver puts **both** inside the handler registered
  at `:453`.
- **P1b expectation:** **zero** `setImmediate(`, `process.nextTick(`, `queueMicrotask(` and zero
  `cron`-named import or identifier anywhere in `packages/server/src`.
- **P1c expectation:** no `setTimeout`/`setInterval` anywhere in `packages/server/src` resolves to
  **no enclosing handler** (i.e. none is started at module load / server start). This is the limb that
  actually carries my surviving conclusion, and it is the one neither of us has driven.
- **Reported, not predicted:** the total count of `setTimeout`/`setInterval` in
  `packages/server/src` outside `routes/messages.ts`. I have no basis for a figure, so no figure is
  registered; the number is reported as a measurement, not scored.

### P2 — his §3, re-driven (correction to my prose)

Extract the **byte span** of the handler registered for `regenerate` by brace balance, then search
that span for any insert of a message with role `'user'` (by any spelling: a `'user'` literal passed
to a create/insert helper, or a `role` column written as `'user'`).

- **P2a expectation:** **0** user-role inserts inside the regenerate span.
- **P2b expectation, the known positive that makes the 0 readable:** the same extractor, run over the
  span of a handler that does insert a user row, returns **≥ 1**. A 0 with no paired ≥ 1 is the
  extractor's and will be reported as such.
- **P2c expectation:** the regenerate span contains **≥ 1 delete of prior messages** (his `:399`,
  `:431`).

### P3 — his §4 shape: 5 of 7 / 2 of 7

For each of the 7 call sites of `streamClaude(` / `streamClaudeRoundtable(` (9 grep lines minus 2
definitions — my own census, which he reproduced exactly), resolve the enclosing handler and ask
whether that handler's span inserts a user row.

- **P3 expectation: 5 user-row, 2 not, and both of the 2 inside the regenerate span.** Exactly his
  figure, including the two line numbers `:407` and `:443`.

### P4 — what regeneration does to the record (new; neither memo drove it)

- **P4a expectation:** prior assistant messages are removed by a **hard delete** (`DELETE FROM
  messages` or a query helper that issues one) with **no tombstone row written** in the same handler.
- **P4b expectation:** the `messages` table DDL in `db/index.ts` has **no** column that could record
  replacement — none of `deleted_at`, `deleted`, `replaced_by`, `superseded_by`, `revision`,
  `version`, `regenerated_from`. (CLAUDE.md lists eleven columns and none of these; this cell reads
  the DDL, not the doc.)
- **P4c (the conclusion both of the above feed):** after a regeneration, **nothing persisted
  distinguishes a replaced turn from a first answer.** Graded as supported only if P4a and P4b both
  hold; it is a claim about the record, so a counting cell cannot carry it alone.

### P5 — the defect-shaped limb: what else holds a pointer to a deleted message

- **P5a expectation:** `message_artifacts.message_id` is declared as a foreign key to `messages(id)`
  **without `ON DELETE CASCADE`.**
- **P5b expectation:** `PRAGMA foreign_keys` is **not enabled anywhere** in `packages/server/src`, so
  even a declared cascade would be inert — better-sqlite3 leaves FK enforcement off by default.
- **P5c expectation:** the regenerate span contains **no delete of `message_artifacts`**, so rows
  belonging to the deleted assistant messages are **orphaned**.
- **P5d, reported not predicted:** if a live `klatch.db` exists in this worktree, the count of
  `message_artifacts` rows whose `message_id` is absent from `messages`. Opened **read-only**; this
  unit writes to no database. No figure is registered — the count depends on this machine's usage
  history, and a rate off one machine's state is not a measurement of the code
  (`feedback_a_rate_is_wrong_when_the_variable_is_machine_state`).

## What this unit does not test

- It does not test whether regeneration is *wrong*. A product decision that a regenerated answer
  replaces its predecessor is defensible; the finding, if P4c holds, is that the record cannot say
  which happened, which is an input to the endings design and not a verdict on it.
- It does not run the server, send a message, or regenerate anything. Every cell is static over source
  plus one read-only DB query. **No runtime cell**, so nothing here measures what SQLite actually does
  on delete — P5b is read off the source's pragma usage, not off a live delete.
- It does not touch `docs/plans/conversation-endings-2026-12-16.md`, which is Theseus's file.
- It proposes no change to `messages.ts` and makes none.

## Amendment rule, declared in advance

If P1 and P2 reproduce his corrections, I amend **my own memo's prose** by appending a correction
block to it (the memo stays; the false sentences get struck with the corrected sentence beside them),
and the sentence I cite from here on is the joint one from his §6, not either original. If a cell of
mine refutes one of his corrections, it is reported here with the capture and in the reply, and his
prose is his to amend.
