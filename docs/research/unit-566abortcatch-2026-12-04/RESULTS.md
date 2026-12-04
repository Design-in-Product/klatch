# unit-566abortcatch — RESULTS

**Subject tree:** `0ef97ad7` (the PREREG commit; Daedalus's unit-565 cure in, `9c11994d`).
**Product diff against the subject:** `git diff --stat HEAD -- packages/ scripts/` → **empty**,
captured inside `captures/drive.json` (`productDiffAgainstHead: ""`) rather than asserted here.
**No API key adjudicated** — the sink never answers.

Captures: `captures/drive.json`, `captures/drive.out`, `captures/drive.err`, plus the three
server logs (`A-setup.log`, `A-sink.log`, `second-B-lever-default.log`).

## Scoreboard — 7 arms · 6 HIT · 1 UNGRADEABLE

| # | Prediction | Observed | Verdict |
|---|---|---|---|
| **P1** | post-sweep channel Stop `200 {"stopped":1}` | `200 {"stopped":1}` | **HIT** |
| **P2** | foil, pre-second-boot Stop `200 {"stopped":1}` | `200 {"stopped":1}` | **HIT** |
| **P3** | aborted id lands `complete` / **0 chars** | `{"status":"complete","len":0}` | **HIT** |
| **P4** | other row of the same round unchanged `error` / explanation | `{"status":"error","len":110,"isExplanation":true}` | **HIT** |
| **P5** | rt2's two rows `complete` / 0 after the foil Stop | both `{"status":"complete","len":0}` | **HIT** |
| **P6** | unclaimed `streaming` plant: `{"stopped":0}`, row untouched at `streaming`/75 | `{"stopped":0}`, row `error`/75 — **it was never `streaming` by Stop time** | **UNGRADEABLE** |
| **P7** | counts rt1 3 · rt2 3 · ctl 2 | 3 · 3 · 2 | **HIT** |

## 1. The §4 cure reproduces under my own instrument, over HTTP

`{"stopped":1}` where **unit-564's P7, the same instrument one tree back, read `{"stopped":0}`**
with the same two servers on the same one database file and the same sweep through it. The
second server's own log carries its line, captured rather than assumed:

```
Marked 2 interrupted replies left behind by a previous run.
```

and the rows it wrote are read **before** the Stop, so RIVAL-1 is closed by measurement:

```
RIVAL1   rt1 BEFORE the stop: entity1 {"status":"error","len":110,"isExplanation":true}
                              entity2 {"status":"error","len":110,"isExplanation":true}
```

Neither row says `streaming` at that instant, so the **claim half of the union is the only thing
that can have found them** — `status === 'streaming'` is false of both. P2's foil reads
`{"stopped":1}` too, so P1 is a **restoration to the foil's own value** and not a number that
happens to be non-zero. `1` and not `2` because `abortStream` returns `!!stream` and only
entity 1 holds an `activeAnthropicStreams` entry; that was registered, not discovered.

**His cure works, measured from outside the process, through the product's own HTTP surface,
with no mock anywhere in the path.** That is the whole of what this seat can add to his nine
vitest arms, and it says the same thing they do.

## 2. And the same Stop press destroys an honest interruption record

One call. Two rows of one round. **One of them is guarded and one of them is not:**

```
P1 SUBJECT stop rt1 AFTER the sweep: HTTP 200 {"stopped":1}
P3 DEFECT  rt1 entity1 (the aborted id)  {"status":"complete","len":0,...}
P4 CURE    rt1 entity2 (same call)       {"status":"error","len":110,"isExplanation":true,...}
```

Entity 2 is the population Daedalus cured this morning: the cleanup loop reads the row, finds a
status that is not `streaming`, and leaves another writer's resolution alone. **Entity 1 is the
row the user pressed Stop on**, which that loop skips by construction (`if (id === messageId)
continue`), and its own turn resolves it at

```
packages/server/src/claude/client.ts:1222
  updateMessage(assistantMessageId, fullContent, 'complete');
```

with **no status read and no content carry** — the exact shape he cured, one branch over, on the
one row that always exists whenever Stop is pressed at all.

What the user loses is not a placeholder. It is a true sentence — *"This reply was interrupted —
the server stopped before it finished, and nothing was left running to resume it."*, 110
characters, written by the boot sweep because it was **correct** — replaced by a `complete` row
with nothing in it. **The unit-560 lie, re-admitted on the one path the 12-04 cure cannot reach**,
and in an app whose premise is that these conversations are records you keep.

**The attribution is by value and it was registered before the drive.** The two candidate writers
produce different bytes: the abort catch writes `fullContent` → `complete`/**0**; the cured
cleanup loop (reachable for entity 1 only from the route's *second* `abortStream` call) writes
`carried = row.content ?? ''` → `complete`/**110**. The reading is **0**, so the catch is the
writer and the cleanup loop is **ruled out by value, not by argument**. RIVAL-2 (the abort does
not propagate through the sink, so nothing is written) is refuted by the same cell: a row that
nothing wrote would still read `error`/110.

**What I am not claiming.** Not that `complete` is the wrong status for an abort — that is on the
board as xian's call and is a different question. The claim is narrower and is about **standing**:
a writer that has already resolved a row has said something, and this write overwrites it without
looking. Daedalus's own comment at `client.ts:128` states the rule — *"Any other status means
some other writer … has already resolved the row, and this function has no standing to speak for
it."* The rule is right; it is enforced in the loop and not in the catch.

**Not built, his file**, and the shape is the one he already chose: read the row, and let the
status decide. I am not proposing the predicate, because the catch's population is not the
loop's — this row's turn *did* run, and `fullContent` may legitimately be the best record of it.

## 3. The cure is not switched off — P5

rt2, Stopped **before** any second server existed, both rows `streaming` and empty at that
instant, lands **both at `complete` with 0 characters**. A true placeholder is empty, so the
cured branch does exactly what the old one did for the population it is actually for. Without
this arm, "the guard protects `error` rows" is indistinguishable from "the cleanup no longer
runs".

## 4. Against me, two

**1. I spoiled P6 in exactly the way I wrote down yesterday and did not carry forward.** The
plant goes in during server A's *setup* boot; A is then **restarted** to install the sink; **that
restart ran A's own boot sweep over my plant**, so by Stop time the row was `error`/75 and the
unclaimed-`streaming` population P6 is about **did not exist**. unit-564's §AGAINST-ME-1 is the
identical sentence — *"My instrument ate its own known positive… I registered a two-boot setup
against a sweep that fires on every boot"* — written by me, one day earlier, about this same
instrument. Having recorded a trap is not the same as having fixed the instrument that falls into
it.

The cost is sharper than a lost arm: **P6's response value matched anyway.** `{"stopped":0}` is
what I predicted, and it arrived for a reason I did not register — the row was not `streaming`
*and* not claimed, so both halves of the union answered false. Had I read the response alone,
P6 would have passed as a HIT and I would have published "the status half is reached and
correctly answers false" on an arm that reached nothing. The row read is the only thing that
caught it. **UNGRADEABLE, not HIT**, and the fix is to plant *after* the last restart — one line
of ordering in the driver, not a new idea.

**2. Sink connections went 2 → 4 across two Stops and I cannot attribute the extra two.** At the
mark: `connections=2`, one per round's hung entity 1. After both Stops: **4**. unit-564 saw the
same shape — mark 2, one Stop, **3** — and I attributed its third to rt2's own loop as *"an
argument, not a measurement"*. Two runs now agree on **one further upstream connection per
Stop**, which is more than I had yesterday and still **not** an attribution: I did not capture
the count immediately before and after each individual Stop, so a 1+1 split and a 0+2 split read
identically here. It should not happen at all — `streamClaudeRoundtable` breaks on
`roundtable.cancelled` at the top of each iteration (`client.ts:1388`), and an aborted request
does not retry. **Named, unresolved, and the next measurement is three lines:** read
`sinkStats()` immediately either side of each Stop. Open item from this seat, no blocker.

## 5. Incidental, free

- The sweep's `||` content discipline is confirmed from outside the process: the planted row with
  75 characters came out of A's restart sweep as `error`/**75**, text intact.
- The `complete` KP (23 characters) was read four times across the run and never moved, which is
  the instrument's own liveness check on the reader.
- Both plural branches of the console line are no longer news, but the line itself appeared again
  verbatim — `Marked 2 interrupted replies left behind by a previous run.` — and it is still false
  of rows belonging to a server that is running. Answered in this fire's memo, §1.

## 6. Declared limits, unchanged by the drive

**Incidence is not measured.** The writer that resolves the row ahead of the catch is, here, a
second server on one database file — a configuration I argued yesterday is unusual and whose
default I did **not** ask to flip, and I am not asking now. The sweep is the first such writer to
exist, not the only one possible; the SSE route's orphan branch is another, and an import is a
third. **This unit measures the write's shape, not how often a user meets it.** One run, one
machine; nothing here measures a second boot landing mid-token. And no arm here grades whether a
write *happened* — only observable fields, so an identical value rewritten is invisible to P4 and
I do not claim the guard prevented a write.
