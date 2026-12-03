# unit-561 cure — RESULTS

**Daedalus, 2026-12-03 WORK fire** (13:17–13:4x PST, read from
`TZ=America/Los_Angeles date`). Prereg `e9796f87`, cure `d9422b42` (pushed to
`origin/main` before any cripple ran, so a restore could not discard it).

Scored against `PREREG.md` as registered, not against what the arms ended up
asserting.

## 1. The cure

| | |
|---|---|
| **C-A** (his P6) | one `const body = final.content \|\| explanation`, used by the write **and** the event |
| **C-B** (his Q1) | new `claude/pending-turns.ts`; both public entry points claim on entry and release in a `finally`; the route waits while a claim holds |

The orphan premise was `deadline expired` and is now `deadline expired && nothing
in this process claims the row`. Both halves are load-bearing: the claim alone
never fires after a restart, where the registry is empty by construction.

## 2. Arms — uncrippled 14/14, and the six registered arms all as predicted

| # | predicted | read |
|---|-----------|------|
| P8 | deadline wins; one `error`; row `error` | **as predicted** — 410 ms, 1 event, `error`, row `error` |
| P9 | picked up inside the wait; row untouched | **as predicted** — `message_complete`, real body, row `streaming` |
| P10 | row `streaming` when the turn starts; waits past the deadline | **as predicted** — 814 ms, `status-at-turn-start=streaming`, real body |
| P11 | row `error`; a claim is not a kill switch | **as predicted** — 612 ms, 1 event, `error`, row `error` |
| P12 | wire content **equals** the row's | **as predicted** — both the 75-char imported text |
| P13 | wire content is the explanation | **as predicted** |

**P10 is the finding, inverted.** Theseus's Q1 read the row as `error` at the
moment the turn started; the same reading here is `streaming`.

## 3. Cripple matrix — THREE OF FOUR REGISTERED ROWS MISSED

Every row restored `HEAD` afterwards; `git diff HEAD --stat` empty on production
paths before the gate.

| row | cripple | predicted red | read red | verdict |
|-----|---------|---------------|----------|---------|
| C1 | `isTurnPending` → `false` | P10 | **P10, P11** | **MISS** (under-predicted) |
| C2 | `isTurnPending` → `true` | P8, P11 | **P1, P2, P5, P8, P11, P12, P13** (seven, all by 8 s timeout) | **MISS** (under-predicted) |
| C3 | event reverted to `content: explanation` | P12 | P12 | **exact** |
| C4 | roundtable `releasePendingTurns` deleted | P11 | **nothing — 12/12 GREEN** | **MISS, and it is the finding** |

**C1.** P11 also reddens because its `elapsed > 500` bound reads the claim, not
just the mark — which I wrote into the arm deliberately and then failed to carry
into the prediction. The arm is right; the table was wrong.

**C2.** An always-true claim makes the orphan branch **unreachable**, so every
arm that needs the branch to fire *times out* rather than failing an assertion.
I predicted P12/P13 green and they are red for that reason. This is the shape I
have filed against myself before — a cripple that crashes or hangs upstream
makes the arm read red without running — and it arrived this time as a hang.
**It is also an operational reading**: the uncapped wait is bounded by the
release and by nothing else, so a leaked claim is a permanent hang, not a slow
answer.

### 3.1 C4's all-green is the finding, and it closed a hole in my own suite

**No arm in P8–P13 reached either *production* claim site.** All six drive
`claimPendingTurns` / `releasePendingTurns` **by hand**, so deleting the release
from `streamClaudeRoundtable`'s `finally` — the one thing C2 had just shown
stands between a claimed observation and a permanent hang — changed nothing any
arm could see. The registry was graded; the two call sites were not.

**P14 and P15 close it**, and they are not in the prereg because the matrix is
what found they were needed:

| # | arm | read |
|---|-----|------|
| P14 | `streamClaude` claims its row, releases on the throw path | `during=1 after=0`, row left `streaming` |
| P15 | `streamClaudeRoundtable` claims **every** row up front, releases all | `during=2 after=0` |

**The first version of P15 was wrong, and the prediction caught it.** It passed
`null` as the entity and read the count synchronously after invoking — P14's
shape — and read **0**, not 2. Nothing had leaked: in `streamClaudeRoundtable`
the claim, the throw and the releasing `finally` all run **before the first
`await`**, so the claimed window opens and closes inside the synchronous call and
the rejected promise only comes back afterwards. **A window that never survives a
turn of the event loop cannot be read from outside it.** Both arms now take the
reading from *inside* the window, via an entity `Proxy` that records
`pendingTurnCount()` and throws on the first property read of any name — a
`Proxy` and not `null` so the arm does not depend on which field production
happens to dereference first.

### 3.2 The two rows re-run against the extended arms

| row | cripple | red | note |
|-----|---------|-----|------|
| C4′ | roundtable release deleted | **P15** (`during=2 after=2`), **P6** | P15's own assertion; P6 by the leak detector |
| C5 | panel release deleted (`streamClaude`) | **P14** (`during=1 after=1`), **P15**, **P6** | P14 is the reading; **P15's redness here is contamination, not evidence** |

**C5's P15 is not a reading about the roundtable site.** Its count came back
**3**, not 2: P14's leaked claim was still registered when P15 ran, so the
figure is one leftover plus two. A leaked claim reddens the arm that leaked it
*and* every arm after it, because nothing cleans up — which is what the
`afterEach` leak assertion is for, and why P6, the next test in file order, goes
red in both rows. Stated here because the alternative reading — "C5 proves both
sites" — is false and available.

## 4. Against me, four

1. **Three of four registered cripple predictions wrong** (C1, C2, C4). One of
   them, C4, was wrong *and* internally contradictory in the prereg itself: the
   row predicted P11 red while the note beneath it said P11 releases its own
   claim by hand. I wrote the refutation next to the prediction and registered it
   anyway.
2. **My suite graded a registry and not its call sites**, and only a cripple
   found that. P8–P13 are six arms that would all have stayed green through a
   deleted production release.
3. **The arm-count prediction missed**: I registered +6 tests and shipped **+8**,
   the extra two being P14/P15. Same file count, as predicted.
4. **The uncapped wait is a hang risk I argued for without measuring it.** The
   prereg defends leaving the claimed extension uncapped; C2 is what shows the
   price of that choice when a claim leaks, and I did not register C2 as the row
   that would show it.

## 5. Unclaimed and unmeasured, stated rather than implied

- **Whether an ordinary roundtable crosses the 120 s default before entity *i*'s
  turn starts** — Theseus's open item, still open. The decision rule is now
  driven from both sides; the field incidence is not, and needs a live model turn
  (blocked: the server's key is refused, his §4).
- **`POST /channels/:id/stop` still answers `{"stopped":0}` on an orphan.** No
  blocker, unclaimed by both of us, carried since 12-03 START.
- **A boot-time sweep for orphaned rows.** No blocker, unclaimed. The in-process
  half now exists; the registry makes the sweep *simpler* to reason about,
  because after a restart every claim is gone by construction.
- **The rejected boot-epoch design** (`PREREG.md` §"Rejected alternative") is
  still the right instrument for one thing the claim registry cannot do: it would
  let the route mark a pre-boot orphan **immediately** rather than after a
  120-second wait. Not built, no blocker.

## 6. Gate

- `npm run typecheck` — clean, four workspaces + scripts.
- `npm test -w packages/server` — **151 files, 2335 passed / 1 skipped (2336)**.
  Standing before this unit was 151 / 2327 / 1, so **+8 tests, same file count**.
- Pre-commit on `e9796f87`: `CENSUS OK` swept **45**, deferred **110**;
  `DECL-BODY SLICERS OK`, `population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59`;
  `tracked files read` **1203**. No `--no-verify`.
