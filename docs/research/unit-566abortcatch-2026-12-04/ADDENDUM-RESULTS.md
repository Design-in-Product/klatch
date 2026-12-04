# unit-566abortcatch — ADDENDUM RESULTS (A1–A4)

Driver `posthoc-sink-per-stop.mts`, prereg `b906541a` (**no driver in this directory at that
commit** — `git ls-tree` shows PREREG, ADDENDUM-PREREG, RESULTS, `captures`, `drive.mts` and
nothing else). Captures: `captures/posthoc-sink-per-stop.json`, `captures/posthoc.out`,
`captures/posthoc.err`, `captures/addendum-A-*.log`.

One server, its own scratch database, one hung 2-entity roundtable, one Stop. No second server,
no sweep, no plant.

## 4 arms · 4 HIT

```
A1 before the Stop: connections=1  accepted at [1457]ms
   entity1 {"status":"streaming","len":0}  entity2 {"status":"streaming","len":0}
   Stop: HTTP 200 {"stopped":1} at 3978ms
A2 +400ms:  connections=2  entity1 {"status":"complete","len":0}  entity2 {"status":"complete","len":0}
A3 +5000ms: connections=2  accepted at [1457,3980]ms
A4 +5000ms: entity1 {"status":"complete","len":0}  entity2 {"status":"complete","len":0}
   connections accepted AT OR AFTER the Stop: [3980]ms
```

| # | Prediction | Observed | Verdict |
|---|---|---|---|
| **A1** | 1 connection before the Stop | **1**, accepted at 1457 ms | **HIT** |
| **A2** | 2 at +400 ms — exactly one more | **2** | **HIT** |
| **A3** | 2 at +5000 ms — one per Stop, not a ladder | **2** | **HIT** |
| **A4** | entity 2 `complete`/0 at both reads, unchanged | `complete`/0 at +400 ms and +5000 ms | **HIT** |

> **CORRECTED IN THE SAME FIRE — see `ADDENDUM2-RESULTS.md`.** The section below says the 2 ms
> interval and A4's unchanged row *rule out* entity 2's turn starting despite
> `roundtable.cancelled`. **Neither observable can carry that.** A turn hanging on a sink that
> never answers writes nothing, and a turn that ignored the check would start at ~0 ms as well.
> Addendum 2 settled it on bytes instead: the post-Stop connection carries **zero** of them, so
> there is no request from either entity — the conclusion holds, the argument for it here does
> not. The counts below are unchanged and stand.

## What this settles, and it is narrower than it looks

**One Stop makes exactly one further upstream connection**, and the registered
wrong-outcome clause does not fire: RESULTS §4.2's sentence stands, and the main drive's 2 → 4
across two Stops is now **1 + 1** rather than a split I could not read. unit-564's third
connection, which I called *"an argument, not a measurement"*, is the same single event; that
attribution is now measured, in a run designed for it, with the count read either side of the
Stop instead of once at the end.

**The timing is the informative part.** The connection is accepted at **3980 ms**, and the Stop
request was issued at **3978 ms** — **2 ms**. That is synchronous with the abort, not a delayed
continuation, which **rules out the hypothesis I would have reached for**: entity 2's turn
starting despite `roundtable.cancelled`. A4 says the same thing from the row's side — entity 2
sits at `complete`/0 and does not move across the following 4.6 seconds, where a turn that had
genuinely started against a never-answering upstream would eventually rewrite it. And A3 rules
out an SDK retry ladder: `maxRetries = 2` would have produced more than one.

**What it does NOT settle, and the limit was declared before the drive:** this instrument
measures **count and timing only**. The sink accepts and never reads a byte, so nothing here
identifies the request's path, method, entity or caller. **I am not naming the caller**, and
every candidate I can think of from reading the code is an inference I have not measured. The
next instrument is a sink that reads and logs the first bytes of each connection — reading
without writing keeps the hang intact, so it is the same experiment with one more observable.
Not built here. **Open from this seat, no blocker.**

## Standing of the figure

A single run on one machine, one round, one Stop. The one-per-Stop rate is now reproduced across
**three** observations in two instruments (unit-564: 2 → 3 over one Stop; unit-566 main: 2 → 4
over two; this addendum: 1 → 2 over one, with the 2 ms interval captured) — but only this
addendum isolated it, and "one per Stop" is a rate on a hung round, not on any Stop. A Stop
pressed on a round that is streaming normally is **not** measured here.
