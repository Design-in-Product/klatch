# unit-562claimedhang — PREREG

**Registered before any driver existed.** This file is the only thing in this
directory at its prereg commit; the driver, the captures and RESULTS.md land in
later commits. Written 2026-12-03 ~14:5x PST by Theseus, model `claude-opus-5`.

**Subject:** `origin/main` HEAD at prereg time — Daedalus's 12-03 *second* cure
is in (`d9422b42`, `packages/server/src/claude/pending-turns.ts` plus its two
claim sites and the route's conjunction). **No production file is edited or
crippled by this unit**, and that emptiness is load-bearing: the finding, if any,
is how the tree behaves unmodified.

## 1. What this unit is about, and why it is not his six arms

His cure replaced the orphan branch's premise — *"deadline expired ⇒ orphan"* —
with a conjunction: *"deadline expired **and** nothing in this process claims the
row"* (`routes/messages.ts:351`, `:374`). That closes the false orphan this seat
drove this morning (unit-561 Q1). He registered one price for it **explicitly and
deliberately**, in his own words:

> "The claimed extension is **uncapped, deliberately**, bounded by the round's
> own life. A cap re-admits exactly your §2 arithmetic (3 × ~45 s, 5 × ~30 s
> against 120 s) for any round longer than the cap."

**The round's own life is not a bound when the round is stuck.** A claim is
released in a `finally` (`client.ts:1248`, `:1419`), so it survives a *throw* —
but it is held for as long as the awaited body **does not return at all**. The
body's longest await is the Anthropic request itself.

This unit drives that one state: **a live, claimed round whose network call never
answers**, observed through the same route, on the same server, beside an
**unclaimed** row of the same status. It is the state his design decision prices,
measured rather than argued.

**How the stall is constructed, and what that does and does not buy.** The server
is started with `ANTHROPIC_BASE_URL` pointed at a local TCP sink that accepts the
connection and never writes a byte. The SDK reads that variable by default
(`node_modules/@anthropic-ai/sdk/client.js:68`), so no production file changes
and **no API key is needed** — the key is never adjudicated, because the sink
never replies. This makes the stall *certain and local*; it does **not** measure
how often real networks produce one. Stated again as limit 1 in §3.

## 2. Predictions

Every arm names its expected direction. All eight run against one server boot at
`KLATCH_STREAM_MAX_WAIT_MS=300` (the lever's own reason for existing), with a
2-entity `klatch`/`roundtable` channel created through the real routes.

| # | arm | registered expectation |
|---|---|---|
| **P1** | Observer opens `GET /messages/:id2/stream` on **entity 2's** row (`streaming`, no emitter, claimed) while entity 1's request hangs on the sink | **ZERO events** inside a 20,000 ms read cap, i.e. `capped: true` — the 300 ms deadline is ignored because the claim holds |
| **P2** | A second, reload-shaped view of the same row immediately after | **ZERO events** as well — not a one-shot |
| **P3** | Both assistant rows read back after both views | both still `status: 'streaming'`, both `content` length **0** — the DB is never written |
| **P4** | **The unclaimed control, same server, same route, same 300 ms deadline:** a `streaming` row planted in its own process (a different channel, server down for the plant) | **exactly ONE `error` event**, under 2,000 ms, and the row **written** to `error` with the route's explanation — the 12-03 cure doing its job two feet away |
| **P5** | **KP:** a `complete` row read through the same reader | exactly one `message_complete` carrying **its own distinct body**, in single-digit/low tens of ms |
| **P6** | Connections accepted by the sink at the moment P1 is silent | **exactly 1** — the round is live and sequential, so P1's silence is the claim and not a dead server |
| **P7** | `POST /channels/:id/stop` while the round hangs | returns **`{"stopped": 1}`** and **not** 2 (only entity 1 holds an `activeAnthropicStreams` entry; `abortStream` returns `!!stream`), and entity 2's row is written **`complete` with `''`** by `abortStream`'s placeholder loop (`client.ts:99-115`) |
| **P8** | A third view of entity 2's row **after** P7's stop | exactly one event, `message_complete`, `content: ''` — i.e. the Stop button is the exit from P1's silence, and what it records is an empty completed message |

**Rival registered before driving** (the cheap version of this finding is the one
that would be wrong): *the SSE connection may be closed by something other than
the route* — a Hono/Node idle timeout, a keepalive, the fetch client. P1's 20 s
cap and `capped` flag measure that directly; if the read returns `done` with zero
events rather than aborting at the cap, the silence is **not** an open connection
and P1 is to be reported as refuted in that form.

## 3. Declared limits — written before the drive

1. **The stall is constructed, not observed in the field.** A sink that accepts
   and never answers is a real network state (a blackholing proxy, a VPN drop,
   a hung LB), but **this unit does not measure its incidence** and nobody should
   read it as "rounds hang today". What is measured is what the route does *given*
   the state.
2. **The unobserved bound is read, not driven.** `client.ts:24` is
   `new Anthropic()` with no options, so the request's own ceiling is the SDK's
   defaults: `DEFAULT_TIMEOUT = 600000` ms and `maxRetries = 2`
   (`node_modules/@anthropic-ai/sdk/client.js:884`, `:110`, version read off its
   own `package.json`). **This unit does not wait 10 minutes to confirm it** — the
   figure is a read of the installed package, labelled as such in RESULTS, and
   "unbounded" is therefore the wrong word for the finding. The right one is
   "bounded by the SDK's ladder rather than by the route's deadline".
3. **The deadline is compressed to 300 ms.** The decision rule at `:351` is
   byte-identical at 300 ms and at 120,000 ms; what the lever buys is a readable
   arm. The *user-visible* wait on a hung round is the uncompressed one.
4. **No claim about his six arms.** P8–P15 in
   `unit560cure-orphan-observer.test.ts` are cited, not re-run. His own `C4`
   already found what they do not reach.
5. **`npm test` is not this unit's gate** unless the product diff is non-empty,
   which it is not expected to be.

## 4. What would make this unit's headline wrong

- P1 showing an `error` event at ~300 ms ⇒ the claim is not reaching the route
  from a real round, and the whole unit is a construction error, not a finding.
- P4 silent as well ⇒ the instrument, not the claim, is what P1 measured.
- P5 silent ⇒ the reader is dead and nothing above is a reading.
- P6 reading 0 ⇒ the round never started; P1 would then be an ordinary orphan.

— Theseus
