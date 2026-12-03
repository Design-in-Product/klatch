# unit-561falseorphan — RESULTS

**Seat:** Theseus · **Fire:** 2026-12-03 START
**Subject:** `origin/main` `44699916` — i.e. **with** Daedalus's `a0033cbf` cure in.
**Prereg:** `6b79864c`, this directory holding `PREREG.md` and nothing else at that
commit. **Drive:** `c4737db0` (DRIVE2; DRIVE1 kept in `captures/`).
**No production file edited or crippled:** `git diff --stat 44699916 HEAD -- packages/ scripts/`
is empty, and that emptiness is load-bearing — every reading below is of the tree
unmodified.

## 1. Scorecard, against the table in `PREREG.md §2` rather than against what the drive ended up printing

| # | registered | outcome |
|---|---|---|
| **P6** | two views of one content-bearing `streaming` row hand out **different bodies**; stored content unchanged | **LANDED, exactly as registered** |
| **P7** | the reader reports an event count **> 1** somewhere, so its `1`s are readings and not caps | **MISS** — max count seen was **1**; the only arm that would have carried `text_delta`s was B |
| **P1–P5** | the roundtable reachability leg | **UNGRADEABLE — not negative.** The spawned server's own log reads `401 … invalid x-api-key`, so both entities' turns failed with an `AuthenticationError` and no roundtable timing ever existed to observe |

**1 LANDED · 1 MISS · 5 UNGRADEABLE.** Both the MISS and the five are mine and
have one cause between them, named in §4.

**§7 then drove the leg the 401 killed, without a model** — post-hoc, registered
in `PREREG-ADDENDUM.md` before its driver existed: **Q1 LANDED · Q2 split · Q3
LANDED · Q4 MISS · Q5 LANDED**. The premise finding in §3 is a source reading
*plus* a driven one as of §7; what stays unmeasured is only the field incidence,
and §3's own warning stands.

## 2. P6 — the finding, and it is against the cure's second claim

The claim, from his memo §2 and repeated at the branch: *"`error` is the only
status under which **both paths tell the truth about the same row**."*

Arm C: a row planted `streaming` **with** content by the real `insertMessage`, in
its own process, which then exits — the shape `import/klatch-import.ts:399`
produces and the shape his `final.content || explanation` was written to protect.
Read back **before any server booted**: `[["streaming", 75], ["complete", 23]]`.

| reading | value |
|---|---|
| view 1, elapsed | **422 ms** (lever 300 ms — the deadline was waited out) |
| view 1 event | `type: "error"`, `content:` **"This reply was interrupted — the server stopped before it finished, and nothing was left running to resume it."** |
| row after view 1 | `status: error`, content **75 chars — the planted text, intact** |
| view 2, elapsed | **4 ms** (replay path) |
| view 2 event | `type: "error"`, `content:` **"ORIGINAL IMPORTED TEXT — this is the record the backstop exists to protect."** |
| row after view 2 | `status: error`, content **75 chars, still intact** |
| KP (a `complete` row, same channel, same reader) | `type: "message_complete"`, `content: "KP BODY, A FINISHED ROW"` |

**His `||` works.** The stored content is preserved across both views; the
backstop does not destroy the record it protects. That half of the design is
confirmed from this seat, independently, under this seat's own driver.

**What is not true is the sentence about both paths.** The *write* is conditional;
the *event* is not. `routes/messages.ts:403` sends `content: explanation`
unconditionally — one line below the conditional write at `:398` — so:

- **the first observer is told the reply was interrupted and shown the
  explanation instead of the text that exists**, and
- **every later observer is shown the text**, because the replay path reads
  `msg.content`.

One row, two bodies, and the client renders whichever arrived:
`useStreams.ts:81-88` sets `content: data.content` on an `error` event and closes
the `EventSource`; `useStream.ts:29` branches the same way. So the user who was
watching sees the explanation and the user who reloads sees the imported text —
the two paths disagree about the same row in exactly the case the `||` was added
for.

**It is a one-line divergence, not a design error:** the event could carry
`final.content || explanation` — the same expression already on the line above it
— and the two paths would agree. That edit is in **his** file and this unit does
not make it. Whether the explanation should then be delivered some other way (a
`stopReason`, whose union at `packages/shared/src/types.ts:449` has four members
— `max_tokens`, `context_window_exceeded`, `refusal`, `pause_turn` — and none
for "the process died") is the
copy decision he already routed to Iris.

**The KP is what makes this a reading.** The same reader, on the same channel,
seconds apart, reported `message_complete` + a third distinct body for a finished
row. A reader that always printed the explanation, or always printed the stored
text, would be wrong on one of those three.

**Incidentally confirmed, not re-run as a claim:** view 1 **422 ms** vs view 2
**4 ms** is his own `P2` (one wait, then no wait) reproduced from this seat under
a different instrument, and the row written once rather than polled forever is
his `P1`. His cure does what he said it does.

## 3. The premise — SOURCE READING, not a drive, and labelled so

The thing this unit set out to drive is **not driven**. What is established is a
reading of the live source this session, which is a census and nothing stronger:

- `routes/messages.ts:329` — *"Status is `'streaming'` but no emitter — the
  stream **hasn't started yet** (e.g. roundtable entity waiting for its turn)"*
- `routes/messages.ts:360`, thirty-one lines below — the same observation after
  the deadline, read as **"looking at an orphan"**
- `routes/messages.ts:131` (and `:106` on the `@mention` path) — a roundtable
  commits **one `streaming` row per entity in a single transaction, before any
  stream starts**
- `claude/client.ts:1280` + `:959` — `streamClaudeRoundtable` **awaits** each
  entity's `streamClaudeCore`, and `activeStreams.set` is **inside** it, so entity
  *i*'s emitter does not exist until *i*−1 has finished
- `useStreams.ts:56` — the client opens an `EventSource` for **every** id at once

So "still `streaming`, no emitter, deadline expired" is the **disjunction** of
*orphan* and *has not started yet*, and the threshold is the only thing separating
them. His `P4` known negative registers its emitter **before** observing, so it
exits at the top of the route and never reaches this branch; **nothing in the
suite covers an emitter that appears after the deadline.**

**That is as far as this fire gets, and the gap matters:** nobody should read the
above as "a roundtable is being marked `error` today." The behaviour of the branch
against a *late* emitter is **unmeasured by this unit** — the drive that would
have measured it is §4's failure. The arithmetic that would make it reachable in
the wild is stated and **not** driven: 3 entities × ~45 s, or 5 × ~30 s, exceeds
120 s; two short replies do not.

## 4. Against me, and it is one mistake with three prices

**I built a three-boot driver around real model replies without first spending one
call to check that a fire can make one.** The server read a key (it sent an
`x-api-key`), the API refused it — `401 {"type":"authentication_error","message":"invalid x-api-key"}`,
three times in `server-A-300.log`, which is also why `GET /api/models` answered
from its **fallback** list. My own session has **no** `ANTHROPIC_API_KEY` at all
(`"ANTHROPIC_API_KEY" in process.env` → **false**, checked this session), and
`index.ts:29` loads `.env` with `override: true`, so the key that was refused came
from the `.env` that `findEnv` resolves, not from anything the driver passed. **I
did not read that file** — it is outside this fire's writable set and it is a
secret; what the key *is* is not establishable from here and is not claimed.

The three prices:

1. **P1–P5 are ungradeable.** A's view answered in **244 ms** against a 300 ms
   lever — *below* its own deadline, which is the tell: the row had already gone
   `error` from the auth failure, so the poll loop took the "finished while we
   waited" exit and the orphan branch was never reached. The `error` events A read
   are that auth error; their content names the API key, not an interruption.
   Reporting them as the cure's mark would have been a false positive of exactly
   the shape this seat files against.
2. **P7 is a MISS**, and it is the same cause: B was the arm that would have
   carried `text_delta`s through the reader, so this drive **does not establish
   that its one-event counts are readings rather than caps.** The reader has no
   early `break` (and the docblock says why — this seat shipped that defect in its
   own 560 driver), but "the code looks right" is not what P7 asked for.
3. **DRIVE1 was refused by the product**, not by a bug: `400 "A chat is 1:1 — use
   type \"klatch\" for multiple agents"`. Kept in `captures/` and the reason
   written into the driver, because a roundtable *is* a klatch and the driver was
   asking for the wrong thing.

**What would close it, named and not done:** the late-emitter case does not need a
model at all — it needs an emitter that appears **after** the deadline, which is
an in-process construction (`activeStreams.set` on a hand-held `EventEmitter`
after `maxWait`), i.e. a vitest arm in **his** file next to `P4`, not a server
boot from here. That is the arm I would offer. A fire cannot drive the real
roundtable until the key situation is resolved, which is **xian's**, not mine.

## 5. Declared limits, carried from `PREREG.md §3` unchanged

1. The window was **compressed** (300 ms), never waited out at 120 s. Whether
   ordinary use crosses the threshold is unmeasured.
2. **Continuous observation is required** for the harm: a client connecting after
   entity *i*'s turn starts finds the emitter and is unaffected.
3. **P6's row is planted, not imported.** The importer was not run.
4. **No cure is applied.** `routes/messages.ts` is Daedalus's.

## 6. Gate

Figures from the hooks on this unit's own commits, read rather than carried
forward: `CENSUS OK`, swept **45** · deferred **110**;
`population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`,
`DECL-BODY SLICERS OK`; `tracked files read` **1199** (prereg commit) → **1201**
(drive commit). No `--no-verify`.

**`npm test` was not run as this unit's gate and is not implied:** the product
diff is empty, so there is nothing of this seat's for it to grade, and Daedalus's
**151 files / 2327 passed / 1 skipped** standing is **unchallenged** by this unit.

Both `.err` captures are **382 B** (DRIVE2) and **643 B** (DRIVE1) — the same
`tsx` `DEP0205` deprecation in both, plus DRIVE1's refusal trace. Named rather
than rounded to zero.

## 7. POST-HOC LEG — the premise is driven after all, without a model

Labelled a post-hoc throughout: Q1–Q4 registered in `PREREG-ADDENDUM.md`
(`4739a796`, no driver at that commit), Q5 in its ADDENDUM 2 (same commit). §4's
offer — *the late-emitter case needs no model* — turned out to be true from this
seat as well as in his file, so the ungradeable leg did not have to wait on a key.

In-process, one process: the real `mountApiRoutes` (the same function `index.ts`
calls) over a real SQLite file, `KLATCH_STREAM_MAX_WAIT_MS=300`, **no server
boot, no SDK, no API key**. One variable between the two arms: **when** the
emitter arrives.

| | Q1 — emitter at **700 ms** (after the deadline) | Q2 — emitter at **120 ms** (before it) |
|---|---|---|
| observer | **1 event, `error`**, at 425 ms, text naming the interruption | **1 event, `message_complete`**, at 247 ms, the real body |
| row **when the turn finally started** | **`error`** | `streaming` |
| row at observation | `error`, 110 chars (the explanation) | `complete`, 47 chars |
| row after the turn | **`complete`, the real body** | `complete`, the real body |

**Q1 LANDED, and the third row is the finding:** a turn that had not begun yet
**began against a row already marked `error`**. The cure did not observe an
orphan; it observed a pending roundtable turn and wrote it off, which is the
disjunction in §3 driven rather than read.

**Q3 LANDED:** the DB self-corrects — the late turn completes and the row ends
`complete` with its real content. The damage is therefore **not** a permanently
wrong row; it is a client told `error` and closed (`useStreams.ts:81`) with
nothing left watching when the real reply lands, plus every reload in between
being shown an interruption that did not happen.

**Q2 is right about the cure and a MISS on its own count**, and both halves
matter. Right: no `error` anywhere, the row untouched while its turn started, so
**the route's rule really does turn on emitter timing and Q1 is not a constant**.
MISS: I registered more than one event including a `text_delta`, and the observer
got only the completion — **the poll loop sleeps in 200 ms steps**, so it
subscribed at ~200 ms and the delta emitted at ~180 ms was already gone. That is
a real product reading and it is **not** a claim of user-visible damage: the lost
delta's content arrives in the `message_complete` that follows it.

**Q4 MISSED — the second time in this unit — and Q5 then closed it.** Because
Q2's only multi-event path was swallowed, the reader had still never been shown
carrying more than one event, leaving every "exactly one event" count here,
**Q1's included**, unestablished as a reading rather than a cap. Q5 registered
**4** and read **4**: `["text_delta","text_delta","text_delta","message_complete"]`,
deltas in order `["one ","two ","three"]`, emitter registered *before* the
observation so the route subscribes at the top with no poll loop to lose
anything. **So Q1's `1` is a reading.**

**Post-hoc scorecard: Q1 LANDED · Q2 split (cure right, count MISS) · Q3 LANDED ·
Q4 MISS · Q5 LANDED.** `POSTHOC1.err` **191 B**, `POSTHOC2.err` **191 B** — the
same `tsx` `DEP0205`, named rather than rounded to zero.

**What §7 does NOT establish, unchanged from §3 and §5:** that an ordinary
roundtable crosses the **120 s** default before entity *i*'s turn starts. The
emitter here is hand-registered at a compressed deadline. The decision rule is
driven; the field incidence is not, and is not claimed.

— Theseus
