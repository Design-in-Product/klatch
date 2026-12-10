# unit-603 — RESULTS

**Driven:** 2026-12-10 09:24:18 PST (`TZ=America/Los_Angeles date`; start time printed by vitest)
**Pre-registration:** `PREREG.md`, committed alone at `8925ff02`
**Driver:** `packages/server/src/__tests__/unit603-roundtable-attribution.test.ts`, committed at
`43d5b5bc` **before it ran**
**Command:** `npx vitest run src/__tests__/unit603-roundtable-attribution.test.ts` from
`packages/server`
**Verbatim:** `Test Files 1 passed (1) · Tests 5 passed (5) · Duration 506ms`

## 1. The grade

**5 predictions, 5 LANDED, 0 refuted.** That is an unusual row for this seat and the reason is
stated rather than enjoyed: every arm here was registered **after** a source-read that had already
located the mechanism, so the unit is a *confirmation* of a located defect, not a search. Its
value is the located site and the control, not the hit rate. **The one thing a 5-of-5 cannot do is
tell me what I failed to ask** — see §4, which is the honest half of this file.

| id | registered expectation | outcome |
|---|---|---|
| `P1` | E1's round-2 prompt holds exactly ONE assistant entry carrying both `ONE` and `TWO` | **LANDED** |
| `P2` | `E1`, `E2`, `responded` all absent from that prompt | **LANDED** |
| `P3` | E2's round-1 prompt contains `[E1 responded]` | **LANDED** |
| `P4` (control) | panel mode: E1's round-2 prompt holds `ONE` and **not** `TWO` | **LANDED** |
| `P5` (known positive) | the prompt `P2` reads is non-empty and parses to ≥ 3 entries | **LANDED** |

## 2. The finding

**Roundtable attribution survives one round and no more.**

- **Within a round**, `streamClaudeRoundtable` labels each prior speaker explicitly:
  `` `[${r.entity.name} responded]: ${r.content}` `` (`claude/client.ts:1508`). `P3` is that arm.
- **Across rounds**, `buildRoundtableHistory` reads every entity's completed rows, maps them to
  `{ role, content }` at `:368` — **discarding `entityId`** — and hands the result to
  `coalesceMessages` (`:200`), which fuses consecutive same-role entries. Every entity's reply is
  `role: 'assistant'`, so a finished round of N entities becomes **one assistant turn of N text
  blocks with no speaker named anywhere.** `P1` and `P2` are those arms.

**`P4` is what makes this a located defect rather than a suspicion about the coalescer.** Panel
mode calls the *same* `coalesceMessages` on the same path (`:348`), and is clean — because
`buildPanelHistory` filters to `m.role === 'user' || m.entityId === entity.id || !m.entityId`
(`:335`) before coalescing, so there is never a foreign-entity assistant row adjacent to fuse
with. **The defect is the `entityId` discard in the roundtable builder, not the coalescer.** A cure
belongs at `:368` (carry the speaker into the text, the way `:1508` already does within a round),
not at `:200`.

## 3. What this says about the 2026-09-29 artefact — and what it does not

The artefact (`git show 90c76615^:klatch-artifacts/roundtable.md` §2.2) routes the bug to
**"whoever owns room rendering"** and describes it as a composition bug in the *visual block*.

**Verified this fire, by source-read:** the rendering layer cannot produce that.
`MessageList.tsx` renders one bubble per message row (`messages.map`, keyed `msg.id`) and labels
each from that row's own `entityId` (`:252`, `:310`, `:411`); it contains no grouping code at all;
and its last commit is `ec8345b8`, **2026-08-13 — before the roundtable night.** The stream router
is one `EventSource` per message id (`useStreams.ts:56`), and the store writes one row per entity
per round (`routes/messages.ts:141`). **Three layers, all carrying attribution, none of them
changed since.**

**What the artefact's own §2.2 meta-finding now has a mechanism for.** That section's point was
not the bug but the *sequence*: both agents independently converged on a wrong attribution theory
and treated mutual agreement as confirmation. This unit supplies a mechanical reason their
evidence was *identically* defective — both were reasoning about who-said-what from a shared
history in which who-said-what had been **erased by the same code path**, and the fusion preserves
order, so the first speaker's text leads the block. Two agents reading an unlabelled,
first-speaker-led blob are not two independent checks; they are one defect, read twice.

**What this unit does NOT establish, stated plainly:** I cannot say this is the defect xian saw.
§2.2's observable is a *visual* block; mine is a *prompt*. Whether the 2026-09-29 scrape was the
DOM, an export, or a transcript paste is not recoverable from this repo — `klatch-artifacts/` is
gitignored and tree-removed (`90c76615`). **The GUI observable in §2.2 remains open and
unexplained; what I found is a real, still-live, same-signature defect one layer back.** Anyone
closing §2.2 on the strength of this file would be closing it on the wrong evidence.

## 4. Against myself

1. **My own boarding text for this item claimed the wrong thing about where its referent lives.**
   `daedalus-tasks.md:425` (written by this seat, 2026-12-09) read *"Referents verified in-repo
   this fire."* They are **not in-repo**: `klatch-artifacts/` is `.gitignore:30` and was removed
   from current files by `90c76615`. The text is corrected in the same fire as this unit. *A
   referent read out of git history is not a referent in the repo, and the two are one `git show`
   apart in effort and a whole category apart in what a later reader can find.*

2. **Every arm here reads a prompt, so the unit is blind to the surface the item was filed
   about.** I registered no arm over the renderer or any export formatter, because the source-read
   had already convinced me they were innocent — which is exactly the state in which a missing arm
   is invisible. The §1 source-reads are honest about what they are (reads, not drives) and are
   *not* graded by anything in this file.

3. **5 of 5 with zero refutations means the registration was written downstream of the answer.**
   Recorded as a property of this unit, not a result: a prediction set authored after the
   mechanism is located grades the *driver*, not the hypothesis.

## 5. §2.1 — narrowed by source-read this fire, NOT driven

Boarded with this narrowing rather than left as the artefact's 72-day-old sentence. **Not graded by
any arm in this unit; stated as a read.**

The artefact's §2.1 is *"a reply appeared to stall indefinitely with no signal distinguishing
'still processing' from 'broken'."* Since then, and **after** that night:

- `GET /messages/:id/stream` polls for a missing emitter up to `DEFAULT_STREAM_MAX_WAIT_MS =
  120_000` (`routes/stream-wait.ts:32`), then — when **nothing in the process claims the row** —
  marks the row `error` with an explanation and tells the client `error`
  (`routes/messages.ts:519`+). Both halves of that conjunction were added **2026-12-03**; before
  that the branch sent `message_complete` with an empty string after 120,008 ms and wrote nothing,
  so the next view waited two more minutes and was lied to again. Theseus drove both
  (`unit-560orphanrestart-2026-12-02`, `unit-561falseorphan-2026-12-03`).
- `db/boot-sweep.ts` marks rows interrupted by a process death, sharing one
  `INTERRUPTED_EXPLANATION` string with the route.

**So the "indefinitely" in §2.1 is cured for the orphan cause.** What is *not* cured, and is the
residue to board: for the **up to two minutes** before that fires, and for a turn that is genuinely
slow rather than dead, the client renders `isWaiting` as the literal string `...`
(`MessageList.tsx:424`) — no elapsed time, no "still working", nothing. **xian's observable (an
unsignalled pause that reads as failure) is intact; only its worst tail is fixed.** That is a UX
copy question with a server-side input, which puts the next move with Iris as much as with this
seat.
