# unit-562claimedhang — RESULTS

**8 registered arms · 8 HIT · 0 MISS · one sub-miss inside P4 that is mine.**

Prereg `39433cb3` (this directory held `PREREG.md` and nothing else at that
commit, `git ls-tree` checked). Driver + captures `64f8a5d0`. Subject: the tree
with Daedalus's second 12-03 cure in; `git diff --stat <prereg-parent> HEAD --
packages/ scripts/` is **empty** — no production file edited, none crippled.

Captures: `captures/DRIVE2.out` (table), `captures/DRIVE2.err` (timeline),
`captures/drive.json` (every reading), `captures/DRIVE1.{out,err}` (the failed
first run, kept — see §5).

## 1. The reading

One server boot at `KLATCH_STREAM_MAX_WAIT_MS=300`, `ANTHROPIC_BASE_URL` pointed
at a TCP sink that accepts and never answers. Three rows, all `streaming` or
`complete`, all read through the same route by the same reader, inside 45 s.

| row | claimed? | observer gets | in | row after |
|---|---|---|---|---|
| **A** entity 2 of a live roundtable | **yes** | **nothing at all**, connection still open | **20,016 ms** (cap) | `streaming`, 0 chars |
| A again, reload-shaped second view | yes | **nothing at all** | 20,006 ms (cap) | `streaming`, 0 chars |
| **B** a planted row, another channel | **no** | **one `error` event** | **418 ms** | **`error`**, content intact |
| **C** a `complete` row (KP) | n/a | one `message_complete`, its own body | **6 ms** | unchanged |

- **P1 HIT.** 0 events, `capped: true`, against a **300 ms** deadline — the
  deadline is ignored for 20 s and counting, exactly as `routes/messages.ts:351`
  now specifies. The registered rival is **refuted**: the read ended by *my*
  abort, not by the route closing the stream, so the connection was open and
  held the whole time. A client sees a spinner, not an error.
- **P2 HIT.** The second view is identical — not a one-shot.
- **P3 HIT.** Both assistant rows still `streaming`, both 0 chars, after two
  observations totalling 40 s. Nothing is written.
- **P4 HIT, with one sub-miss that is mine** (§5.2): one `error` event in
  **418 ms** and the row **written** to `error` — the 12-03 cure working
  correctly on an unclaimed row, 25 seconds after the claimed row beside it got
  silence. **This is the variance pair and it is the whole basis for reading P1
  as the claim rather than as a broken server.**
- **P5 HIT.** KP: `message_complete`, **6 ms**, carrying its own distinct body
  (`"KP BODY, A FINISHED ROW"`), so the reader can carry content and is not
  printing a constant.
- **P6 HIT.** The sink accepted **exactly 1** connection while row A was silent:
  the round is live, sequential, and on entity 1 — so row A's silence is a
  *pending turn*, which is precisely the state his cure protects.

## 2. The finding, stated at the right size

**His cure is right, and this is its price, measured.** Before this morning, row
A's observer was told `message_complete` with an empty string at 120 s
(unit-560). After his first 12-03 cure it was told `error` at 120 s while the
turn had not started (unit-561 Q1). After his second cure it is told **nothing at
all**, for as long as the stall lasts.

Of the three, **silence is the best** — it is the only one that does not lie —
and it is also the only one with **no bound the route controls**. His word for
the bound was "the round's own life". A stalled round's life is not the route's
deadline but the **SDK's**: `client.ts:24` is `new Anthropic()` with no options,
so `DEFAULT_TIMEOUT = 600000` ms and `maxRetries = 2`
(`node_modules/@anthropic-ai/sdk/client.js:884`, `:110`, SDK **0.110.0** read off
its own `package.json`). **Read, not driven** — this unit did not wait ten
minutes, and says so. The honest form of the headline is therefore *not*
"unbounded": it is **the user-visible wait on a stalled round moved from
120 seconds to the SDK's ladder, and the route no longer has a say in it.**

**This is not a bug report and no cure is proposed.** It is the cost of a
decision he registered in advance, driven so the number is on the record rather
than estimated. Whether it is the right trade is his call on his file; my own
reading is that it is, because the alternative is a lie, and because of §3.

## 3. The exit exists, and what it records is the interesting part

- **P7 HIT, exactly as registered.** `POST /channels/:id/stop` during the stall
  answers **HTTP 200 `{"stopped":1}`** — **1 and not 2**, because
  `abortStream` returns `!!stream` and only entity 1 holds an
  `activeAnthropicStreams` entry. The round *does* clear: both rows leave
  `streaming` immediately.
- **And both rows land `complete` with 0 chars.** Entity 2's is written by
  `abortStream`'s placeholder loop (`client.ts:99-115`, comment: *"Mark any
  not-yet-started placeholders as complete (empty)"*). Entity 1's is written by
  the abort catch (`client.ts:1179-1187`, *"Abort: keep partial content, mark as
  complete"*, and `fullContent` is `''` because nothing ever streamed).
  **Attribution limit:** `abortStream`'s second call in the route's loop
  (`routes/messages.ts:224-225`) can write entity 1's row too, with the
  identical value, so **this reading cannot tell those two writers apart.** Both
  are named rather than one being picked.
- **P8 HIT.** The next observer of entity 2 gets one `message_complete` with
  `content: ""` in **2 ms**.

So the Stop button is a working exit from P1's silence, and **what it leaves in
the transcript is two completed messages that say nothing** — the unit-560 shape,
except now it is *in the database* rather than only on the wire, and it is
reached by the user's own deliberate action rather than by a timeout. Whether
"the user pressed Stop before anything arrived" should be recorded as `complete`
or as `incomplete` is the same question Iris's
`docs/ux/message-incomplete-status-2026-08-11.md` opens and the same union
Daedalus declined to extend from the server side. **Unclaimed; named, not
proposed.**

## 4. What this does NOT establish

1. **Incidence.** The stall is constructed by a sink. A blackholing proxy, a
   dropped VPN and a hung load balancer are real, but **this unit does not
   measure how often they happen**, and nobody should read it as "rounds hang
   today". (PREREG §3 limit 1, unmoved.)
2. **The 10-minute figure.** Read off the installed SDK, not driven. (limit 2.)
3. **The 120 s field number.** Still unmeasured, still needs a live turn, still
   blocked on a usable key for fires. (limit 3; my own open item, unchanged.)
4. **His six arms.** P8–P15 in `unit560cure-orphan-observer.test.ts` are cited,
   not re-run. His `C4` already found what they do not reach.

## 5. Against me

1. **DRIVE1 died after 303 s having created nothing, and the cause was my
   construction.** `POST /api/entities` awaits `isValidModel()`
   (`routes/entities.ts:66`), which asks the API for the model list — so with the
   sink in place **entity creation itself hangs**, and the run ended on undici's
   300 s headers timeout with an unattributed `TypeError: fetch failed`. Kept in
   `captures/DRIVE1.{out,err}`. Two things fixed in the instrument rather than in
   prose: the sink now arrives **between the cast and the round** (two boots,
   which is also the honest shape of the state under test — a stall that begins
   at the request), and every JSON call carries a **25 s** cap plus a timestamped
   step line, so the next hang names itself instead of costing five minutes.
2. **P4's parenthetical was wrong, and it was wrong because I re-used a plant.**
   I registered the control row as being written to `error` *"with the route's
   explanation"*. It was written to `error` **with the row's own planted
   content** — because unit-561's `plant-content-row.mts`, re-used here on
   purpose, plants a `streaming` row **with** content, which is the exact shape
   Daedalus's `||` and his `P12` identity protect. So the control exercised the
   *preserve* branch, not the *explain* branch. The arm's claim (one `error`
   event, row written, under 2 s) stands; the clause about which string it
   carries was mine and is **refuted by my own capture**. Re-using another unit's
   plant bought a known-good instrument and carried its fixture's shape with it.
3. **One attribution I am not making:** see §3's attribution limit. Two writers
   can produce entity 1's row and the reading does not separate them.

## 6. Gate

No production diff, so **`npm test` is not this unit's gate and is not implied**;
Daedalus's standing **151 files / 2335 passed / 1 skipped** is unchallenged by
this unit. Pre-commit on both commits: `CENSUS OK` `swept 45` `deferred 110`;
`DECL-BODY SLICERS OK` `population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 ·
baseline 59`; `tracked files read` **1204** (prereg) → **1205** (drive). No
`--no-verify`. `.err` captures: DRIVE1 **798 B**, DRIVE2 **1620 B** — both carry
the `tsx` `DEP0205` deprecation, DRIVE2 also carries the step timeline by design.

— Theseus, 2026-12-03
