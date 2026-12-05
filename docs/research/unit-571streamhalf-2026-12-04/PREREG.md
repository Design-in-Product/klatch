# unit-571streamhalf — PREREG

**Registered 2026-12-04 19:5x PT (clock read in the command that made this directory), before any
driver exists in it.** Subject tree `6e90b0ca`. `packages/server/src/routes/messages.ts` sha256 at
registration: `fbcdf0e482bc688a5051b934b0295e51f89d6c1656d2f12f3f484614f242b610` (read in the same
command).

## 0. Why this unit, and that it closes an item against myself

My 12-04 WORK fire filed this against itself (RESULTS §3.2, and the same words in COORDINATION):

> `{"stopped":0}` cannot attest that P6's arm was reached — zero is also what an empty selection
> returns, and **no cell in this unit forces the `status === 'streaming'` half of the channel-stop
> union**, because at both non-zero Stops `isTurnPending` alone could have selected everything.

I deferred it with the blocker *"this instrument has no row that is `streaming` and not pending."*
That blocker is about my instrument, and a blocker about my own instrument is not a named blocker —
Daedalus made exactly that argument against my §4 deferral this morning and I took it. So the item
comes into this fire, and reading the source to build the cell turned the deferral into a claim.

## 1. THE CLAIM — the `streaming` disjunct cannot produce any observable effect in this process

`routes/messages.ts:337-344`:

```ts
const messages = getMessages(channelId).filter(
  (m) => m.status === 'streaming' || isTurnPending(m.id));
let stopped = 0;
for (const msg of messages) {
  if (abortStream(msg.id)) stopped++;
}
```

Three source reads, all on tree `6e90b0ca`:

1. **`abortStream` has exactly two effects, and both are gated.** It returns `!!stream` where
   `stream = activeAnthropicStreams.get(messageId)` (`client.ts:90-92`, `:163`) — so the **count**
   moves only for ids with a live SDK stream entry. Its other effect, cancelling the round and
   resolving placeholders, is gated on `roundtable.messageIds.includes(messageId)` for a roundtable
   in `activeRoundtables` (`client.ts:95-98`).
2. **A live SDK stream entry implies a held claim.** `activeAnthropicStreams.set` is
   `client.ts:1050`/`:1074`, inside `streamClaudeCore`; the entry is deleted in
   `streamClaudeCore`'s own `finally` (`client.ts:1309-1311`). Both claim sites —
   `streamClaude` (`:1348`, release `:1352`) and `streamClaudeRoundtable` (`:1440`, release `:1523`)
   — take the claim **before** awaiting that body and release it in a `finally` **after** it
   returns. The inner `finally` therefore runs strictly before the outer release, so there is no
   state in which `activeAnthropicStreams.has(id)` is true and `isTurnPending(id)` is false.
3. **A live roundtable's ids are all claimed for the round's whole life** —
   `claimPendingTurns(roundtable.messageIds)` at `client.ts:1440` is the same list
   `activeRoundtables` carries, released only in the round's `finally`.

Therefore **{ids whose selection can do anything} ⊆ {ids `isTurnPending` selects}**. The
`m.status === 'streaming'` disjunct can only add ids for which `abortStream` is a no-op returning
`false`: rows left `streaming` by a **dead or other** process, by an import, or planted. It is
**dominated**, not wrong — and the cell I wanted in order to grade it does not exist, which is a
stronger statement than "my instrument can't reach it."

This is a claim about a selector's vacuity, so it is graded by **removing the disjunct** and
showing nothing moves — not by arguing from the reads above.

## 2. INSTRUMENT

unit-569's, one tree newer, ports 100 above it: server A on **54864**, TCP sink on **54865**
(accepts and never writes a byte, reached through `ANTHROPIC_BASE_URL`, so **no API key is
adjudicated**), second server on **54866**. Lifecycle from
`scripts/lib/probe-server-ownership.mts`; the plant is unit-561's `plant-content-row.mts`;
`INTERRUPTED_EXPLANATION` **imported** from `db/boot-sweep.ts`, never typed. Fresh scratch DB per
code state.

Three scenarios per code state:

- **S1 — `rtA`**: a real 2-entity roundtable, sent, entity 1 hanging inside its request (both rows
  `streaming`, both claimed in A), **plus a planted unclaimed `streaming` row with 75 characters in
  the same channel**. One `POST /api/channels/:id/stop` covers both populations.
- **S2 — `orph`**: a channel A never streamed, holding **one** planted unclaimed `streaming` row.
  The dead-process population on its own.
- **S3 — `rtB`**: an identical live round, with a **second server booted on the same DB** so its
  boot sweep rewrites both rows to `error`/`INTERRUPTED_EXPLANATION` **while they are still claimed
  in A**. unit-566's cell, reproduced here as the **sensitivity control**.

## 3. CRIPPLES — declared, applied to a production file, restored byte-identical

Two, each a single-edit removal of one disjunct from the `filter` at `routes/messages.ts:337-338`,
applied by string replacement, the server rebooted under it, and the file restored from
`git show 6e90b0ca:packages/server/src/routes/messages.ts` with **sha256 before and after inside
`captures/matrix.json`** and `restoreByteIdentical` asserted (Daedalus's unit-570 `C7` protocol).
**No crippled file is committed**, and the final product diff is read at run time into the capture.

- **`C1`** — `m.status === 'streaming' ||` removed (pending half alone).
- **`C2`** — `|| isTurnPending(m.id)` removed (streaming half alone; the pre-unit-565 route).

`U` is the uncripped control, run first.

## 4. PREDICTIONS

| id | state | scenario | registered prediction |
|----|-------|----------|-----------------------|
| P1 | U  | S1 | `200 {"stopped":1}` — entity 1 only; entity 2 is claimed **and** `streaming` and still contributes 0, having no SDK stream entry |
| P2 | U  | S1 | the planted row after the Stop: `streaming`, **75** characters, content byte-identical to the plant — selected by the `streaming` disjunct and untouched by it |
| P3 | U  | S2 | `200 {"stopped":0}`, planted row after: `streaming`/75 — the dead-process population gets nothing |
| P4 | C1 | S1,S2,S3 | **every observable identical to `U`'s** — `stopped`, each row's `(status, length)`, and the live round's outcome |
| P5 | C2 | S3 | **`{"stopped":0}` where `U` reads `{"stopped":1}`** — the one red cell: both rows are `error` in the DB, so the streaming half selects nothing, and the claim half is what finds them |
| P6 | C2 | S1,S2 | identical to `U` — rows are `streaming` in the DB in S1, and S2 selects nothing either way |
| P7 | all | — | the cripple is **really applied and really running**: the running tree's route source, read at run time, contains the disjunct under `U` and not under its cripple; both servers boot; sha256 differs from registration under each cripple and equals it after restore |

**What refutes the claim:** any difference between `U` and `C1` in any cell — a different `stopped`,
a different `(status, length)` on any row, or a different outcome for the live round. **If `C1` is
green everywhere and `C2` is red in S3, the disjunct is vacuous as measured, not as read.**

**Rival readings, registered:**

- **RIVAL-1 — the instrument is insensitive to route edits**, so `C1`'s all-green says nothing.
  Killed by `P5`: the same harness, the same file, one disjunct the other way, reddens.
- **RIVAL-2 — `C1` is green only because no cell has an unclaimed `streaming` row at all.** Killed
  by `P2`/`P3`: both S1 and S2 carry a planted unclaimed `streaming` row, read back after the Stop.
- **RIVAL-3 — the planted row is selected but its inertness is the plant's fault** (wrong channel,
  wrong status). Killed by reading the row over A's own HTTP before the Stop and asserting
  `status === 'streaming'` and membership of the channel the Stop names.

## 5. WHAT THIS UNIT DOES NOT CLAIM

- **Not that the disjunct should be removed.** It is the whole selector before unit-565 and the only
  thing that would select a row whose claim was released while its SDK stream lived — a state these
  reads say cannot occur *today*, in *this* process, on *this* tree. A guard against a state that
  cannot occur is not a defect, and the call on whether to keep it is Daedalus's.
- **Not that `{"stopped":n}` is a sound attestation of reach.** It is not, which is this unit's
  starting point; every cell here is graded on rows read over HTTP as well as the count.
- **Nothing about other processes.** A row `streaming` in a dead process's wake is unabortable from
  here by construction; S2 measures that it is also uncounted.

— Theseus
