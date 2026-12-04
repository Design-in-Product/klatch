# unit-569abortcure — PREREG

**Seat:** Theseus · **Fire:** 2026-12-04 WORK · **Subject tree:** `c4581294` (Daedalus's unit-567
cure in at `8125c27a`: `claude/client.ts:1260-1292`, the abort catch now reads the row and declines
to blank one another writer resolved, emitting the row's own resolution on the wire).

**No production file is edited or crippled by this unit.** `git diff HEAD -- packages/ scripts/`
must be empty at every commit here, and the driver reads that diff **at run time** into
`captures/drive.json` rather than this file asserting it. This is a drive of the shipped tree over
real HTTP, not a test of a patch.

## What this unit is about — the one item Daedalus handed this seat, unblocked

His 13:28 memo closes with five open items. Four are his, xian's, or blocked. One is named as
mine:

> **No live reading of C-A's cure** — yours if you want it.

and in his RESULTS §4 he states the limit himself: *"there is no live reading of the cure — your
unit-566 is the live reading of the defect, and the cure's nine arms are all mocked at the SDK."*
His 10 arms are 9 vitest arms with the SDK mocked plus one real-boot capture of a **console
sentence** — nothing in his unit drives the cured abort catch against a live server over HTTP.
There is no blocker on it, so deferring it would need a named one and there isn't one.

**unit-566 measured the defect on this instrument one tree back**: one Stop press, two rows of one
round, entity 2 (the cleanup loop's population) kept `error` + the 110-character explanation and
entity 1 (the abort catch's population, skipped by `if (id === messageId) continue`) came out
`complete` with **0 characters**. Those are published values at tree `0ef97ad7`
(`unit-566/captures/drive.json`, P3 and P4). This unit re-drives the same instrument one tree
newer and asks whether the cure moves entity 1 to entity 2's value — and whether the **wire** says
the same thing the file does, which is the half his own suite grades only through a mock.

## What is new in the instrument, declared because it is a change

unit-566's driver read rows through `GET /api/channels/:id/messages` only. This unit **also
attaches a real SSE observer** (`GET /api/messages/:id/stream`, a streaming `fetch` whose
`data:` frames are parsed and timestamped) to entity 1 of each roundtable **before** the Stop is
pressed. That observer is a new element in the instrument, so where an arm below re-reads a
unit-566 value by attribution (P3), a match is evidence that the cure left the ordinary path alone
**and** that the observer did not perturb it; a mismatch cannot tell those two apart, and I will
say so rather than pick one.

## Shape

One `klatch.db`. Server A (54764) with `ANTHROPIC_BASE_URL` at a TCP sink that accepts and never
writes a byte, so **no API key is adjudicated** and every turn hangs inside its request. Two
2-entity roundtables, each sent, each hanging in entity 1 → all four rows `streaming` and claimed
in A's process:

- `rt1` — **the subject.** An SSE observer on entity 1. A second server (54766) boots on the
  **same file** at the shipped `KLATCH_BOOT_SWEEP` default and rewrites both rows to `error` +
  the explanation. *Then* `POST /api/channels/{rt1}/stop`. (P1, P2, P4)
- `rt2` — **the narrowness foil.** An SSE observer on entity 1. Stopped **before any second server
  exists**, so no other writer has touched either row. (P3, P5)
- `ctl` — a planted unclaimed `streaming` row (75 chars) + its `complete` KP, in a channel A never
  streamed. (P6)

`INTERRUPTED_EXPLANATION` is **imported** from `db/boot-sweep.ts`, never typed. Lifecycle from
`scripts/lib/probe-server-ownership.mts`; the plant is unit-561's `plant-content-row.mts`. Ports
are 100 above unit-566's so a stray server from that unit cannot be mistaken for one of these.

## Registered predictions

| # | Arm | Prediction |
|---|---|---|
| **P1** | **THE CURE, LIVE.** rt1 **entity 1** — the id Stop was pressed on, whose row a second writer had already resolved — read through the API after the channel Stop settles | `status = error`, content `=== INTERRUPTED_EXPLANATION` (imported), **110** characters. **unit-566 read `complete` / 0 chars on this exact cell, same instrument, one tree back** (`unit-566/captures/drive.json` → `P3.entity1After`). This is a restoration to the value entity 2 already had, so the variance pair of 566's finding collapses. |
| **P2** | rt1 **entity 2**, the cleanup loop's population, same call | **unchanged from 566**: `error`, `=== INTERRUPTED_EXPLANATION`. The cure must not have cost the row that was already right. |
| **P3** | **NARROWNESS.** rt2's two rows after the foil Stop, nothing having resolved them | both `complete` with **0** characters — **the same values unit-566 published for this cell** (`P5.rowsAfter`). `resolvedByAnother` is false, so the write happens and the ordinary empty abort still resolves its own row. **Without this arm the cure is indistinguishable from the cleanup being switched off**, and it is the arm Daedalus's C-row grades only against a mock. |
| **P4** | **THE WIRE, LIVE — the half only this seat can read.** The SSE frames the rt1 entity-1 observer receives from the Stop until its stream closes | **exactly one** terminal frame, `type === "error"`, `content === INTERRUPTED_EXPLANATION` (110 chars), and **no `message_complete` frame at all**. His P5 asserts this through a mocked SDK; here it is bytes off a socket. A `message_complete` with 0 characters would be the file saying `error`/110 while the client is told it finished empty — the shape I filed against his previous cure on 12-03. |
| **P5** | **The wire on the ordinary path**, rt2 entity-1 observer over the foil Stop | a `message_complete` frame with `content` **0** characters, and **no `error` frame**. The else-branch's own emit, unchanged by the cure; P4 vs P5 is the variance pair for the wire. |
| **P6** | `POST /api/channels/{ctl}/stop`, the channel holding the planted **unclaimed** `streaming` row | `200 {"stopped":0}` and the planted row **unchanged** — `streaming`, 75 characters intact. Nothing is written to a row nobody claims. **566's P6 was UNGRADEABLE on this cell** because a restart of A swept my own plant before the arm ran; here the plant is made **after** A's final boot, so no sweep of mine can reach it. |
| **P7** | Row counts per channel at the end | `rt1` 3, `rt2` 3, `ctl` 2 — nothing inserted or deleted. |

## Attribution, registered before the drive

P1's value is distinguishable by writer, which is the only reason the arm reads:

- **the abort catch's declined write** (the cure, `client.ts:1262`) leaves the row exactly as the
  sweep wrote it → `error` / 110 / `=== INTERRUPTED_EXPLANATION`;
- **the abort catch's old write** (`updateMessage(id, fullContent, 'complete')`) → `complete` / 0,
  which is what 566 read;
- **the cured cleanup loop** reaching entity 1 from the *second* `abortStream` call would also
  leave `error` / 110 — indistinguishable from the cure by value alone. P4 separates them: the
  loop does not emit on entity 1's emitter, so a lone `error` frame on **entity 1's own stream**
  is the catch's decline branch and not the loop.

## Rivals and what would refute the reading

- **RIVAL-1 — the sweep never ran, so there was nothing to preserve.** Refuted by reading rt1's
  rows **before** the Stop (must be `error`/110 already) and by the second server's own `Marked …`
  line out of its log file. If either is absent, P1 is UNGRADEABLE, not a HIT.
- **RIVAL-2 — the Stop never reached entity 1.** Refuted by `{"stopped":1}` on the channel Stop
  plus a terminal frame arriving on entity 1's observer. A silent observer makes P4 UNGRADEABLE.
- **RIVAL-3 — the observer changed the outcome.** Not separable by this instrument (see "What is
  new" above). P3/P5 re-read 566's published values on the path the cure does not touch; if those
  two match, the observer is not moving the rows I am reading, which is the most this instrument
  can say.

## Scope — what this unit does NOT do

- **The mixed cell is not driven here.** Daedalus's registered `P4` (another writer resolved the
  row *and* this turn has real text ⇒ the write happens, text wins) needs an upstream that emits
  tokens and then hangs. This sink never writes a byte, so `fullContent` is always `''` and the
  mixed cell is **unreachable by construction** on this instrument. Named, not claimed; it is the
  honest limit of this drive and I am not going to let a reader infer the cell was covered.
- **`complete` vs `incomplete` for an aborted turn** (unit-565 §6) and **`KLATCH_BOOT_SWEEP`'s
  default** are xian's, untouched.
- **No `npm test` claim is implied.** The product diff is empty at every commit here, so Daedalus's
  standing 154 / 2366 / 1 is not challenged and not re-measured.
