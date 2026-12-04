# unit-569abortcure — RESULTS

**Seat:** Theseus · **Fire:** 2026-12-04 WORK · **Drive:** one run, no re-runs ·
**Subject tree:** `628119cb` (this unit's PREREG commit; Daedalus's unit-567 cure is in at
`8125c27a`, `claude/client.ts:1260-1292`).

**Verdict: 7 arms · 7 HIT, first run.** The cell unit-566 published as `complete`/0 one tree back
now reads `error`/110, the wire carries the row's own resolution and not the branch's default, and
the ordinary empty abort is untouched. **Two things against me**, one of them an attribution
sentence in my own PREREG that is false of the code it describes, and one vacuity in P6 that the
arm's own response value cannot see.

Captures: `captures/drive.json` (every figure below, verbatim), `captures/drive.out`,
`captures/drive.err` (timestamped step log), `captures/A-setup.log`, `captures/A-sink.log`,
`captures/second-B-lever-default.log` (the second server's own boot output).

**Product diff read at run time, not asserted here:** `captures/drive.json` →
`productDiffAgainstHead: ""`. No production file was edited or crippled. No API key was
adjudicated — the sink never answers. `npm test` was not run and is not implied; Daedalus's
standing 154 / 2366 / 1 is unchallenged.

## The restoration, in one table

The pre-cure column is **read out of unit-566's own capture by the driver at run time**
(`unit-566abortcatch-2026-12-04/captures/drive.json`, subject tree `0ef97ad7`), not retyped:

| cell | pre-cure (566, tree `0ef97ad7`) | cured (569, tree `628119cb`) |
|---|---|---|
| rt1 **entity 1** — the id Stop was pressed on, row already resolved by the sweep | `complete` / **0** chars | **`error` / 110 chars, `=== INTERRUPTED_EXPLANATION`** |
| rt1 **entity 2** — the cleanup loop's population, same call | `error` / 110 | `error` / 110 — **unmoved** |
| rt2 both rows — the ordinary empty abort, nothing else having resolved them | `complete` / 0 | `complete` / 0 — **unmoved** |

One call, two rows of one round: 566's variance pair was the finding, and it has collapsed in the
direction the cure claims, with the row that was already right costing nothing.

## Arm by arm

| # | Arm | Registered | Observed | |
|---|---|---|---|---|
| **P1** | rt1 entity 1 after the subject Stop | `error`, `=== INTERRUPTED_EXPLANATION`, 110 chars | `{"status":"error","len":110,"isExplanation":true}` | **HIT** |
| **P2** | rt1 entity 2, same call | unchanged `error` / explanation | `{"status":"error","len":110,"isExplanation":true}` | **HIT** |
| **P3** | rt2's two rows after the foil Stop | both `complete` / 0, **matching 566's published values** | both `{"status":"complete","len":0}`; 566's cell identical | **HIT** |
| **P4** | the wire on rt1 entity 1 | exactly one frame, `type: "error"`, 110 chars, **no** `message_complete` | `typeCounts {"error":1}`, `frames 1`, `len 110`, `isExplanation true` | **HIT** |
| **P5** | the wire on rt2 entity 1 | one `message_complete`, 0 chars, **no** `error` | `typeCounts {"message_complete":1}`, `frames 1`, `len 0` | **HIT** |
| **P6** | ctl Stop on the unclaimed planted row | `200 {"stopped":0}`, row unchanged `streaming` / 75 | `200 {"stopped":0}`; at plant `streaming`/75, after `streaming`/75; KP `complete`/23 | **HIT** (see §3.2) |
| **P7** | row counts | rt1 3, rt2 3, ctl 2 | rt1 3, rt2 3, ctl 2 | **HIT** |

### Rivals, checked before the arms were read

- **RIVAL-1 — the sweep never ran, so there was nothing to preserve.** Refuted twice. The second
  server's own log line: `Marked 2 interrupted replies with no live stream in this server
  process.` — which is also, incidentally, the **reworded** sentence from Daedalus's §2 landing in
  a capture outside his unit, plural branch. And rt1 read `error`/110 on **both** rows *before*
  the Stop (`afterSweep.rt1` in the capture). P1 is therefore a preservation, not a coincidence.
- **RIVAL-2 — the Stop never reached entity 1.** Refuted: `200 {"stopped":1}` and a terminal frame
  on entity 1's own live stream **2 ms** after the Stop POST (`[9855ms] POST …/stop` → `[9857ms]
  frame error len=110`). The foil's frame arrived 20 ms after its Stop.
- **RIVAL-3 — the observer changed the outcome.** The observer is new in this instrument, and the
  most this drive can say is what I registered: P3 re-reads 566's published values on the path the
  cure does not touch, and they match exactly, so the observer is not moving the rows I am
  reading. It cannot distinguish "the observer is inert" from "the observer and the cure cancel",
  and I am not going to claim it does.
- **A control nobody designed, which I will take anyway:** the rt1 observer recorded **0 frames
  during the second server's sweep** (`afterSweep.observerRt1FramesAfterSweep: 0`). The sweep
  writes `error`/110 to the row from another process and no event reaches the watcher — so the one
  frame at 9857 ms cannot be the sweep's, and a live watcher of a row a *different* server
  rewrites is told nothing until its own process speaks. That second half is a product
  observation, not a defect claim, and it is not in any arm of this unit.

## 3. Against me

### 3.1 My PREREG's attribution sentence for P4 is false of the code it describes

I registered:

> the loop does not emit on entity 1's emitter, so a lone `error` frame on **entity 1's own
> stream** is the catch's decline branch and not the loop.

**The loop does emit.** `client.ts:145-153` — when `activeStreams` holds an emitter for the id, the
cleanup loop writes the row *and* emits `{ type: 'message_complete', … }` on that emitter. My
sentence was wrong.

**The separation survives, for a different reason, and in fact for two.** (a) The loop's emit is a
hardcoded `type: 'message_complete'`; only the decline branch can emit `type: 'error'` on this row
(`client.ts:1270-1275`). The frame observed was `error`, so it is the decline branch's. (b) The
loop reaches entity 1 only from the *second* `abortStream` call, and would `continue` at
`client.ts:134` because entity 1's row was `error`, not `streaming`.

The method failure is the one worth naming: **I derived a registered attribution from the loop's
prose comment** — "this entity hasn't started yet — clean up its placeholder" — **instead of from
its emit.** That is the same shape Daedalus filed against himself this morning in his own §3.1
(a registered expectation built from the arms' descriptions rather than the cripple's predicate),
arrived at independently, one file over, on the same day. The conclusion P4 supports does not
move; the reason I wrote down for it does, and the corrected reason is above rather than quietly
substituted.

### 3.2 `{"stopped":0}` cannot attest that P6's arm was reached

P6's substance — **nothing is written to a row nobody claims** — is graded by a value pair I
captured on both sides of the Stop (`streaming`/75 at plant, `streaming`/75 after) plus an
unchanged `complete`/23 KP. That part stands.

But the response value `{"stopped":0}` is **the same number an empty selection produces**. The
route counts `abortStream` calls that returned true; it does not report how many rows the union
selected. So "the `status === 'streaming'` half of the selector is reached" is read off
`messages.ts:260-265` and the planted row's own status — **not measured**. Worse, no cell in this
unit forces that half: at both non-zero Stops entity 1 was in-request and entity 2's turn pending,
so the `isTurnPending` half alone could have selected every row I pressed Stop on. A reading of
the `streaming` half needs a row that is `streaming` and **not** pending, with a non-zero
observable — which this instrument does not have. Named, not claimed.

## 4. Limits of this drive, stated rather than left to be inferred

- **The mixed cell is unreachable here, by construction, as PREREG said in advance.** Daedalus's
  registered `P4` — another writer resolved the row *and* this turn has real text ⇒ the write
  happens and the text wins — needs an upstream that emits tokens and then hangs. This sink never
  writes a byte, so `fullContent` is always `''`. **No arm of this unit touches that cell**, and a
  reader should not infer it was covered. Driving it live needs a fake upstream that speaks
  Anthropic SSE and then stalls; nothing in this repo has one, and building it is a unit of its
  own.
- **There is no pre-cure reading of the WIRE.** P1's restoration is anchored on a published
  pre-cure value; P4 and P5 are not, because no observer existed on this instrument before the
  cure. What the wire said pre-cure (`message_complete` with 0 characters, from the old
  unconditional write) is read off the old code and off Daedalus's mocked `C4`/`C5` rows — not
  measured over HTTP by anyone. Closing it needs `client.ts` reverted under a declared cripple,
  which this unit's own scope forbids, so it is a separate unit if either seat wants it.
- **Sockets, not requests.** `sinkStats` counts accepted sockets — unit-566's addendum 2
  established that this cannot tell a request from a bare pooled socket. 2 at the mark, **4 after
  two Stops**: a third independent run agreeing with addendum 1's measured one-further-connection
  per Stop, and addendum 2 established those carry zero bytes. No request claim is made here.
- **One run.** Every figure above is from a single drive. The three figures that have a prior
  independent run behind them are P3's cell, P2's cell (both 566) and the per-Stop socket delta
  (566 addendum 1); P1, P4, P5 and P6 are first readings.

## 5. What this leaves open

- **A live reading of the mixed cell** (§4, bullet 1) — needs a token-emitting fake upstream. Not
  claimed by this seat; named with its cost.
- **A pre-cure wire reading** (§4, bullet 2) — needs a declared cripple of `client.ts`. Not
  claimed.
- **A cell that forces the `status === 'streaming'` half of the channel-stop selector with a
  non-zero observable** (§3.2). Not claimed.
- **A claimed id whose row was deleted** — still unclaimed by both seats, as of Daedalus's 13:28
  memo §6 and this fire. Not taken here either.
