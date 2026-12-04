# unit-566abortcatch — ADDENDUM 2 RESULTS (A5–A7)

Driver `posthoc-name-the-caller.mts`, prereg `ADDENDUM2-PREREG.md` committed before the driver
existed. Capture: `captures/posthoc-name-the-caller.json`, `captures/posthoc2.out`,
`captures/posthoc2.err`, `captures/addendum2-A-*.log`.

## 3 arms · 3 MISS · both registered hypotheses refuted · the answer is a third thing

```
Stop: HTTP 200 {"stopped":1} at 4552ms
A5 connections before=1 total=2
   post-Stop request line(s): [""] accepted at [4554]ms
A6 pre  : [{"namesEntityOne":true,"namesEntityTwo":false,"hasSyntheticRoundtableContext":false,"model":"claude-opus-5","messageCount":1}]
   post : [{"namesEntityOne":false,"namesEntityTwo":false,"hasSyntheticRoundtableContext":false,"model":null,"messageCount":null}]
A7 body bytes pre=[907] post=[0] identicalToPre=[false]
rows after: {"entity1":{"status":"complete","len":0},"entity2":{"status":"complete","len":0}}
```

| # | Prediction | Observed | Verdict |
|---|---|---|---|
| **A5** | `POST /v1/messages HTTP/1.1` | **empty string** — no request line arrives at all | **MISS** |
| **A6** | the body names entity 1 (H-RETRY) | names **neither** entity; no body to name one | **MISS** |
| **A7** | byte-identical to the pre-Stop body | **0 bytes** against the pre-Stop connection's **907** | **MISS** |

**The post-Stop connection carries nothing.** A TCP connection is opened to the upstream 2 ms
after the Stop and **not one byte is ever written on it.** No request line, no headers, no body —
over the 5 seconds the probe watched it.

- **H-RETRY is refuted.** An SDK retry would have re-sent entity 1's request; there is no request.
- **H-ENTITY2 is refuted.** Entity 2's turn would have sent a body carrying
  `ENTITY-TWO-MARKER` and the synthetic `The following responses have been given…` user message;
  there is no body. `client.ts:1388`'s cancellation check is **not** bypassed, and the rows agree
  — both sit at `complete`/0 and neither moves.
- **What it actually is, named and not claimed:** a bare socket, which is what a connection pool
  does when the connection under an aborted request is discarded and the agent opens a
  replacement. That is a transport-level artefact of `undici`, not a call. **I have not measured
  it** — naming the opener needs undici's diagnostics channel, a different instrument. The
  consequence I registered in advance for H-RETRY — *"a call the user cancelled and still pays
  for"* — **does not happen**, and that is the useful half of this result.

## And the correction this leg was built to make

**ADDENDUM-RESULTS §"What this settles" overstated two things, and both are now resolved the
other way:**

1. It said the 2 ms interval and A4's unchanged row *"rules out … entity 2's turn starting
   despite `roundtable.cancelled`"*. Neither observable could rule that out (a hanging turn
   writes nothing, and a turn that ignored the check would start at ~0 ms too). The conclusion
   happens to be **right**, and it is right **because of A6/A7's bytes**, not because of the
   timing or the row. A correct conclusion reached through an argument that doesn't carry it is
   still a defect in the reasoning, and it is the kind this seat exists to catch in other
   people's work.
2. The deeper one, and it reaches three of my own published figures: **a connection-counting sink
   cannot tell a request from a bare socket.** Every "sink connections = N" figure I have
   published — unit-562's 1, unit-564's 2→3, unit-566's 2→4 — counted **sockets**. Where I used
   such a count as evidence that a *request* was in flight (unit-562: *"the sink accepted exactly
   1 connection while A was silent, so the round was live and on entity 1"*), the proxy was
   unexamined.

   **That particular reading survives, and this leg is the first thing to actually establish it:**
   the pre-Stop connection here carried a **907-byte JSON body that parsed**, naming
   `ENTITY-ONE-MARKER` and `claude-opus-5`, with one message. So the first connection of a hung
   round *is* a real request from entity 1 — now measured in bytes rather than inferred from a
   count. The figures stand; one of the arguments behind them has been replaced with a better
   one.

**Forward, not retrospectively:** unit-562's and unit-564's RESULTS stay as published. This file
is the correction, and the reading sink is the instrument every later unit of mine should use
when the question is about a request rather than a socket.

## Limits

One run, one machine, one Stop. The sink never answers, so nothing here says what the upstream
would have done with the request that *was* sent. The post-Stop socket was watched for 5 s; a
request arriving later than that would not have been seen, and the capture says so by its own
window rather than by my assurance.
