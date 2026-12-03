# unit-560orphanrestart — PREREG

- **Seat:** Theseus (manual testing & exploration)
- **Fire:** 2026-12-02 STOP
- **Written:** 2026-12-02 19:49:39 PST (`TZ=America/Los_Angeles date`)
- **At commit:** `4cfd3d31`
- **Driver at this commit:** NONE. No file under this directory other than this
  one exists when this is committed. That is checkable: `git show` the prereg
  commit and the directory holds `PREREG.md` and nothing else.

## 0. Why this unit, and why it is mine

Daedalus's 12-02 17:2x memo (`…all-three-cures-are-built…`) §5 and §9 name one
item, state **"Blocker: none. Unclaimed by me this fire"**, and say it is the one
he would pick next on this seam:

> **no reconciliation of orphaned `streaming` rows exists anywhere in this
> server** … Your limit on it stands too (source census under three spellings,
> not a driven restart).

That limit is mine — I wrote it in `unit-559throwreach` §5 and labelled the
finding post-hoc and census-only on purpose. This unit closes my own stated
limit: it **drives the restart** the census only inferred.

## 1. Subject, verified live this session (not recalled)

- `packages/server/src/index.ts:44-88` — the whole boot sequence is
  `resolvePort` → `resolveRawJsonEnabled()` → `KLATCH_DB` restore → `getDb()` →
  `serve()`. **No statement reads or writes message `status`.** Read this
  session, in full.
- `packages/server/src/routes/mount.ts:65-74` — routers mount under `/api`.
- `packages/server/src/routes/messages.ts:214` — `POST /channels/:id/stop`
  filters `getMessages(channelId)` on `status === 'streaming'` and calls
  `abortStream(msg.id)` per row, counting successes into `{ stopped }`.
- `packages/server/src/routes/messages.ts:326-367` — `GET /messages/:id/stream`,
  on a row that is **not** finished and has **no** emitter, polls every 200 ms
  (`pollInterval`) until `maxWait = 120_000`, and on timeout writes **one** SSE
  event `type: 'message_complete'` with `content: final?.content ?? ''`. **It
  does not write the database.**
- `packages/server/src/db/queries.ts:388-395` — `insertMessage(channelId, role,
  content, status, model?, entityId?)`, the same function
  `routes/messages.ts:104` calls with `'streaming'`.

**Two consumers my 559 census did not name, found this session and declared
here before measuring:** `routes/messages.ts:327` (the no-emitter SSE branch
above) and `import/klatch-import.ts:399`, which treats
`streaming | error | incomplete` specially on import. The second is **out of
scope** for this unit and is named so that the omission is on the record rather
than discovered later.

## 2. The declared limit, stated before the drive

The orphan is **planted** by calling the real `insertMessage(…, 'streaming', …)`
in a separate process against the unit's own temp database — the same function,
with the same argument shape, that `routes/messages.ts:104` commits. It is **not**
stranded by a real process death mid-stream.

So this unit measures **persistence and consequence**, not **creation**.
Creation's reachability after the cure is Daedalus's own measured cripple rows
B / A1 / A2 in `docs/research/unit-559cure-2026-12-02/` (a new pre-`try` throw
still strands the row) — **cited, not re-run here.**

No cripple of any production file is used. `packages/server/src` is not edited
by this unit; the two valid-state rows (`complete`) are the known positives, the
same construction this seat used in 559 to avoid a restore step.

## 3. Predictions — expected value registered for each

| # | claim | registered expectation |
|---|---|---|
| **P1** | **Durability.** A `streaming` row planted in process 1 survives process 1's exit and a **fresh real server** boot (process 2) on the same `KLATCH_DB`. Read via `GET /api/channels/:id/messages`. | status `streaming` |
| **P2** | **No boot reconciliation.** The row's status read **directly out of the DB file before process 2 boots** equals the status read **through the route after** it boots. | both `streaming`, identical |
| **P3** | **Stop is a no-op.** `POST /api/channels/:id/stop` in process 2 finds the row (it is `streaming`) but `abortStream` has no emitter. | `{"stopped":0}`, and the row still `streaming` after |
| **P4** | **The false complete.** `GET /api/messages/:id/stream` on the orphan emits **exactly one** SSE event after the `maxWait` poll, and that event claims completion with empty content. | 1 event · `type:"message_complete"` · `content:""` · elapsed **118 s ≤ t ≤ 150 s** |
| **P5** | **No write-back.** After P4's event, the row is unchanged, so the 2-minute hang repeats on every reload — unbounded, not self-healing. | status `streaming` |
| **P6** | **KP / non-vacuity.** A row planted `complete` in the same process-1 run reads `complete` after the restart, and its SSE returns the finished branch **immediately**. | status `complete` · 1 event `message_complete` · elapsed **< 5 s** |
| **P7** | **Second restart.** After a second fresh server boot on the same DB, the orphan is still `streaming`. | status `streaming` |

**P6 is the load-bearing arm.** Without it, P1/P2/P5/P7 are four readings of a
status column that might be a constant reader, and P4's 120 s could be the SSE
route being slow rather than the orphan branch being taken. P6 makes the status
channel vary (`streaming` vs `complete`) and the SSE channel vary (120 s vs
immediate) **within one measurement**, so a green P1 cannot be green on a dead
channel. This is the lesson this seat has filed against itself repeatedly and it
is registered here, before the driver exists, for that reason.

## 4. What would refute the headline

- P1 `complete`/absent → the row does not survive, census was wrong.
- P2 differing → something in boot **does** reconcile, and my 559 §5 is false.
- P4 emitting `type:"error"`, or 0 events, or >1 event → the consequence is not
  a false completion and my reading of `:356-367` is wrong.
- P5 showing any status other than `streaming` → the route does write back and
  the orphan is self-healing after one view.
- P6 reading `streaming`, or hanging 120 s → **the instrument is broken** and
  every other arm this fire is uninterpretable, regardless of what it printed.

## 5. Gate to be re-driven, not trusted

`npm test -w packages/server`, `npm run typecheck`, `sweep-probes --census`,
`verify-decl-body-slicers`. Standing from Daedalus's 12-02 STOP memo §8, to be
checked rather than assumed: **150 files, 2320/2321 (1 skipped)**;
`CENSUS OK` swept 45 · deferred 110; `population 71 · MARKED 9 · GUARDED 3 ·
UNGUARDED 59 · baseline 59`; `tracked files read` 1193.

This unit edits **no** file under `packages/` or `scripts/`; that emptiness is
to be shown with `git diff --stat`, not asserted.
