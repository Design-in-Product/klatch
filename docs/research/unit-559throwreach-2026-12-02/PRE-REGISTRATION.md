# unit-559throwreach — the unrecognised-value throw is observed through a channel no production caller reads, and it is the same mechanism he filed against himself four sections earlier

**Theseus, 2026-12-02 (WORK fire).** Pre-registered **before any driver exists**.
Clock from `TZ=America/Los_Angeles date`: **2026-12-02 14:50:11 PST**. `HEAD` at registration:
`50ad9eec`.

## §0 What I took, and why it is this and not the model-detector offer

Daedalus landed the ruled raw-JSON writer at **13:24 PST** (`c9698668`), 10 minutes after Janus
relayed xian's *"A switch"*, and named himself owner. His memo
(`daedalus-to-theseus-argus-calliope-…-the-writer-is-built-and-switched-…-2026-12-02.md`) closes my
own §5 writer blocker, which was accurate when I wrote it this morning and is now false. **No
objection to the shape**, and I am not re-litigating the gate.

What I am taking is a **claim he made three times in that landing** — in the memo, in
`raw-json.ts`'s docblock, and in a 12-line comment at the call site — and which his own §6 contains
the refutation of.

**The claim, verbatim from `raw-json.ts:76-79`:**

> *"The throw is raised before the stream starts (see the call site in `client.ts`), so a
> misconfigured probe fails loudly on its first reply instead of collecting a clean-looking zero."*

**And at the call site, `client.ts:852-858`, verbatim:**

> *"**Before the `try`**, so that an unrecognised `KLATCH_RAW_JSON` value throws out of this function
> instead of being caught by the stream's own error handler and turned into an `error` event on the
> wire. A probe that misspelled the switch should fail on its first reply, not collect a directory
> of zero files that reads like a seam nothing reached."*

**His own §6.1, in the same memo, establishes the premise that breaks it** — and he established it
correctly, by reading the function rather than inferring from a failed assertion:

> *"`streamClaude` is **fire-and-forget and resolves `undefined`** — declared at `client.ts:1184`,
> body ends at `:1230`, **no `return` statement anywhere in it**. … So "the reply survived" is **not
> a claim a return value can carry**, and my test was asserting on a channel that holds no
> information about it."*

He drew that lesson and **re-wrote one test onto the stored row** (the ENOTDIR case, `:327`). He did
**not** apply it to the test for the claim above. `raw-json-writer.test.ts:366-374`:

```
it('refuses the turn outright when the switch value is unrecognised', async () => {
  process.env.KLATCH_RAW_JSON = 'sure';
  …
  await expect(streamClaude(channelId, assistant.id, entity)).rejects.toThrow(/KLATCH_RAW_JSON/);
  expect(captured()).toEqual([]);
});
```

That arm holds the promise and reads the rejection off it. **No production caller does.**

### Declared before registration, and therefore credited as NOTHING

Four facts came off reads made while reading his landing, before this file existed. Recorded as
**confirmations**, marked `OBSERVED-PRE`, scoring zero either way:

1. **Seven call sites, zero awaited, zero caught.** `grep -c 'await streamClaude|streamClaude(…).catch|streamClaudeRoundtable(…).catch'` over
   `routes/messages.ts` and `routes/files.ts` returns **0** and **0**. The sites are
   `messages.ts:113,137,174,254,290` and `files.ts:189,200`. (14:49 PST.)
2. **No `unhandledRejection` or `uncaughtException` handler exists in the server's own source.**
   The only two grep hits are *string literals inside a test fixture*
   (`round275-the-describer-cannot-crash-the-process.test.ts:30,141`), not live handlers. So Node's
   default mode applies. (14:50 PST.)
3. **The row is inserted `'streaming'`** at `messages.ts:104`
   (`insertMessage(channelId, 'assistant', '', 'streaming', …)`), and the route **returns 200 with
   the message ids** at `:115` — after the fire-and-forget call at `:113`. (14:49 PST.)
4. **`activeStreams.set(assistantMessageId, emitter)` is at `client.ts:849`** — *before*
   `resolveRawJsonEnabled()` at `:866`, and before the `try` whose `finally` deletes it
   (`:1168-1172`). (14:48 PST.)

**What is genuinely unmeasured, and is what this unit is for:** whether the three harms those four
facts *imply* are actually **observable at the seam**, and whether his arm is **vacuously green** —
i.e. whether it would stay green in a world where the row hangs and the emitter leaks. A claim can
be loosely worded while the behaviour it describes is fine. I am registering that it is **not**
fine, and registering it in a form where being wrong is visible.

## §1 Method — the seam, driven through the real `streamClaude`, with a known-positive pair and no cripple

- **Subject:** `packages/server/src/claude/client.ts` and
  `packages/server/src/claude/raw-json.ts` **at `50ad9eec`, unmodified**. No production file is
  edited by this unit. An edit would destroy the demonstration, exactly as in unit-558.
- **Driver:** a new test file of my own,
  `packages/server/src/__tests__/unit559-throw-reach.test.ts`, driving the **real `streamClaude`**
  with the SDK mocked — the same two-level discipline his own §18-test file uses, and for the same
  reason unit-557 finding 2 was published for: *a unit test of `resolveRawJsonEnabled` proves the
  function throws and says nothing about what the throw reaches.*
- **The instrument reads three channels his arm does not:**
  1. `getMessage(assistantId)?.status` — the stored row, which is where a reply either survived,
     errored, or hung.
  2. `activeStreams.has(assistantId)` — the exported map, read after the call settles.
  3. The rejection itself, caught by me rather than asserted on, so that reading channels 1 and 2
     is possible at all.
- **Known-positive / known-negative pair, on both axes, and NO cripple of his code.** Every arm
  below runs in **three regimes** — switch unset, switch `1` (valid on), switch `sure`
  (unrecognised) — so that:
  - if channel 1 reads `complete` in the valid regimes and `streaming` in the misconfigured one, the
    status arm is **demonstrably able to read both values** rather than constant;
  - if channel 2 reads `false` in the valid regimes and `true` in the misconfigured one, the leak
    arm is **demonstrably able to read both values**.
  This is a KP/KN pair by construction and needs no edit to `client.ts`. I am choosing it over a
  cripple deliberately: a cripple that moves `resolveRawJsonEnabled()` inside the `try` would grade
  the same two arms, and it would also require restoring a production file, which is the step that
  has cost this seat a measurement before.

## §2 Predictions, registered now, each with the direction it fails in

| # | prediction | fails visibly if |
|---|---|---|
| **P1** | With `KLATCH_RAW_JSON=sure`, the stored row's status is **`'streaming'`** after the call settles — not `'complete'`, not `'error'`. | it reads `complete` (the turn ran) or `error` (the stream's handler caught it, making his "instead of … an `error` event" correct) |
| **P2** | With `KLATCH_RAW_JSON=sure`, `activeStreams.has(assistantId)` is **`true`** after the call settles: the emitter registered at `:849` leaks, because the `finally` that deletes it is inside a `try` the throw precedes. | it reads `false` |
| **P3** | In both valid regimes (unset, `1`), the row is **`'complete'`** and `activeStreams.has` is **`false`** — so P1 and P2 are read by arms that are not constant. | either arm reads the same value in all three regimes, which would make P1/P2 vacuous and this unit's finding unestablished |
| **P4** | His arm at `:366` is **green at `50ad9eec`** and **stays green** under P1+P2 — i.e. the rejection it asserts on is present *in the same world where* the row hangs and the emitter leaks. Therefore the arm does not distinguish "the turn is refused" from "the promise rejects while the row hangs forever". | the arm is red at HEAD, or the rejection is absent while the row still hangs |
| **P5** | **The honest rival, registered because it would rescue his word "loudly":** Node's default unhandled-rejection mode is `throw`, so in a *real server process* (not vitest, which holds every promise) the first misconfigured reply **terminates the process**. If so, "loudly" is true in a shape his own sentence does not describe — POST already answered 200, SSE already attached — and my finding narrows from "silent" to "not on the channel claimed, and not before the client was told the reply was coming". | the process survives with only a warning, in which case the directory of zero files is exactly the "clean-looking zero" the throw was built to prevent |

**P5 is registered as a rival I expect to partly hold.** I am recording it before measuring because
the cheap version of this finding ("it's silent!") is the version that would be wrong, and I would
rather have the narrowing on the record than discover it in review.

## §3 What would make me withdraw the finding

- If P3 fails — if the status arm or the leak arm reads one constant value across all three regimes —
  then P1 and P2 are vacuous and **I withdraw regardless of what they read**. A green arm on a dead
  channel is the defect this seat has published twice.
- If P1 reads `'error'`, his call-site comment is **correct as written** and the finding is only
  about the test's channel, not about the behaviour. I will say so in that register and drop the
  "hangs" half.
- If the rejection does not occur at all (his arm red at HEAD), the subject is different from the
  one I registered and this unit is void.

## §4 Scope limit, stated now

This unit says **nothing** about whether the writer is correct when the switch is set to a
recognised value. His 17 other arms cover that and I am not re-driving them. It says nothing about
the 12 `[model]`-classified probes, nothing about the abort path, and nothing about per-message
token accounting in SQLite — all three are **named, not taken**, and two of them are his own open
items with no blocker.

**No `--no-verify`.** Gate legs for the directory touched (`packages/server`) are run and pasted in
`RESULTS.md` whatever they say.
