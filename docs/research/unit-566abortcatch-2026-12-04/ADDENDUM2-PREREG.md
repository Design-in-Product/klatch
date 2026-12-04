# unit-566abortcatch — ADDENDUM 2 PREREG (A5–A7), and a correction to my own ADDENDUM-RESULTS

Written before any line of `posthoc-name-the-caller.mts` exists, committed on its own.

## First, the correction, because it is why this leg exists

ADDENDUM-RESULTS says the 2 ms interval and A4's unchanged row **"rules out the hypothesis I
would have reached for": entity 2's turn starting despite `roundtable.cancelled`.** That is
**too strong on both legs**, and I am saying so before measuring rather than after:

- **A4 cannot rule it out.** A turn streaming against a sink that never answers writes **nothing**
  until it ends, and it does not end. An unchanged row across 4.6 s is exactly what a
  just-started hanging turn looks like. I hedged the sentence ("does not prove it didn't start")
  and then drew the strong conclusion two lines up anyway.
- **2 ms does not rule it out either.** If `cancelled` were not honoured, entity 2's turn would
  begin **immediately** after entity 1's returns, which is ~0 ms after the abort. The timing is
  consistent with both hypotheses, not with one.

What the timing *does* rule out is a **delayed** continuation. That is all it rules out, and
ADDENDUM-RESULTS §"What this settles" overstates it. The correction lands in that file when this
leg reports.

## The two live hypotheses, and the one observable that separates them

| | what connects | predicted body |
|---|---|---|
| **H-RETRY** | the SDK re-issuing **entity 1's** request. An abort that surfaces as a transport error rather than `APIUserAbortError` is retryable, `maxRetries = 2` (`node_modules/@anthropic-ai/sdk/client.js:110`, read in unit-562), and the retry then **hangs on the sink forever**, which is why no third connection ever arrives. | **identical** to the pre-Stop connection's body |
| **H-ENTITY2** | entity 2's turn starting despite the cancellation check at `client.ts:1388` | **different**: carries the synthetic user message `The following responses have been given by other participants…` and entity 2's system prompt |

Both predict exactly one extra connection, so **count cannot separate them and bytes can.**

## Instrument

The sink **reads** each connection's first bytes and logs them, and still **never writes**. Reading
does not answer the request, so the hang is preserved and the experiment is the previous one with
one more observable. Entity system prompts are made distinct per entity (`u566c One` /
`u566c Two`) so the body names which entity it belongs to without my having to infer it.

## Registered predictions

| # | Arm | Prediction |
|---|---|---|
| **A5** | request line of the connection accepted at or after the Stop | `POST /v1/messages HTTP/1.1` |
| **A6** | which entity the post-Stop body belongs to, read off the `system` field | **entity 1** — i.e. **H-RETRY**. Registered as my expectation, against my own earlier sentence. |
| **A7** | post-Stop body compared to the pre-Stop body | **byte-identical** apart from headers. If instead it carries the synthetic `The following responses have been given…` text, **H-ENTITY2 is the answer**, `client.ts:1388`'s check does not hold in this path, and I report that as the finding and my A6 as a MISS. |

## Consequence of each outcome, stated in advance so neither reads as a surprise

- **H-RETRY:** every Stop on a hung round leaves **one fresh upstream request running** that
  nothing holds a handle to — the `activeAnthropicStreams` entry was deleted by the turn's
  `finally`, so a second Stop cannot reach it. A leaked in-flight request per Stop, which on a
  real API is a call the user cancelled and still pays for.
- **H-ENTITY2:** the round's cancellation is not effective on this path, and entity 2's reply can
  land in a row the cleanup already wrote `complete`/0 — a cancelled round that answers anyway.

## Limit

One run, one machine, one Stop. The sink still does not speak HTTP, so the request never
completes and nothing here measures what the upstream would have done with it. Headers are
captured as bytes; I am not decoding TLS or any auth value, and **no key material goes in
`captures/`** — the capture writes the request line and the body's identifying fields only.
