# unit-566abortcatch — ADDENDUM PREREG (A1–A4)

Written after the main drive, **before any line of `posthoc-sink-per-stop.mts` exists**, and
committed on its own so the ordering is checkable rather than claimed.

## Why

RESULTS §4.2 is my own open item and its named next measurement was "three lines". Deferring it
would need a blocker and there isn't one, so it is taken in the same fire.

The state: sink connections read **2** at the mark (one per hung round's entity 1) and **4** after
two channel Stops. unit-564 read **2 → 3** across one Stop. Two runs agree on *one extra upstream
connection per Stop* — but **neither run captured the count either side of an individual Stop**,
so 1+1 and 0+2 are indistinguishable in today's capture, and in 564 I correctly called it an
argument rather than a measurement. It should not happen at all: `streamClaudeRoundtable` checks
`roundtable.cancelled` at the top of each iteration (`client.ts:1388`), and an aborted request is
not retried by the SDK.

## Shape

One server A (54674) on its own scratch `klatch.db`, sink at 54675, **one** 2-entity roundtable,
sent and hung inside entity 1's request. **No second server, no sweep, no plant** — this is the
ordinary path and the question is about the Stop alone. Counts are read from the sink's own
accepted-socket list, the same reader as the main drive.

## Registered predictions

| # | Arm | Prediction |
|---|---|---|
| **A1** | sink connections immediately **before** the channel Stop | **1** — this round's entity 1 and nothing else. If it is already 2, the extra connection is not the Stop's and A2–A4 are read in that light. |
| **A2** | sink connections at **+400 ms** after the Stop returns | **2** — exactly one more. |
| **A3** | sink connections at **+5000 ms** | **2** — still one more, i.e. one connection per Stop and not a ladder. A reading of 3 would mean a retry ladder (SDK `maxRetries = 2`), and I would report it as that. |
| **A4** | entity 2's row at +400 ms and at +5000 ms | `complete` / 0 at both reads, **unchanged between them**. If the extra connection were entity 2's turn starting despite the cancellation check, that turn's own `finally`/catch would eventually rewrite the row; an unchanged row across 4.6 s does not prove it didn't start, but a **changed** one proves it did. |

## Registered outcome I will report as such

If A2 reads **1** — no extra connection at all — then the main drive's 2 → 4 did not come from
the Stops, my "one per Stop across two runs" sentence in RESULTS §4.2 is **wrong**, and this
addendum's job is to say so in those words. The §4.2 text stays as published with the correction
underneath it.

## Limit, declared

This addendum measures **count and timing**, not what the extra connection carries. The sink
accepts and never reads a byte, so nothing here identifies the request's path, entity or method.
Naming the caller needs a sink that parses the request line — a different instrument, not built
here, and I will not infer the caller from the count.
