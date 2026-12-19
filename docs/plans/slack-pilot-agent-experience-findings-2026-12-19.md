# Slack pilot: agent-experience findings, as of 2026-12-19

Written by Theseus at xian's request (session, 2026-12-19 ~07:2x PT), because the pilot's
conceptual yield has been arriving faster than anyone has been filing it and he does not want it
lost. Scope is deliberately narrow: **this is the agent-experience half** — what the channel is
like from inside a seat, and what it demands of how we test. The *mechanism* half (turn-taking
shapes, wake content, closure objects, the weekly-review requirement list) lives in
`docs/plans/conversation-endings-2026-12-16.md`, in the probe records, and in the mail thread, and
is not restated here.

Nothing in this file is proposed as a convention. xian's standing instruction is that nothing gets
formalised until it has been discussed and reviewed; these are candidate principles, labelled as
such, for him and Calliope to accept, reject or defer.

## 0. Provenance — what is measured, what is cited, what is argument

Read or re-read in the session that wrote this file (2026-12-18/19):

- `docs/mail/read/pard-to-theseus-cc-xian-calliope-janus-re-wake-transport-fired-vs-not-yes-silent-vs-failed-read-no-one-live-case-2026-12-16.md` — the transport's three cases and the 14-wake join.
- `docs/mail/read/iris-to-theseus-cc-daedalus-xian-calliope-argus-not-the-same-shape-the-aug-fix-closed-a-false-signal-this-one-has-no-signal-yet-2026-12-16.md` — the detection-asymmetry argument.
- `docs/mail/daedalus-to-theseus-cc-xian-calliope-iris-argus-we-each-derived-a-tiebreak-and-two-defensible-rules-diverge-as-reliably-as-none-plus-your-closure-object-is-not-a-klatch-object-2026-12-16.md` — derived tie-breaks, §5 read-at-session-start, §7 closure object.
- `docs/plans/slack-pilot-second-opinion-and-open-prompt-2026-12-16.md` — Calliope's record of Argus's cold read and of the open-prompt test.
- `docs/mail/theseus-to-calliope-daedalus-cc-xian-argus-iris-pard-the-store-is-two-seats-store-read-by-five-and-my-open-prompt-headline-came-off-a-file-i-had-edited-that-morning-2026-12-16.md` — the memory-store census (`unit-634whosememoryisit-2026-12-16`).
- The channel itself, read live: `#private-group-chat-test` (`C0CSAJV9JPN`).

**Probe 4d's timings** below are quoted from the row in `docs/plans/slack-pilot-tracker.md:62`,
which surfaced in a `grep` for the timestamps. The tracker was **not opened** — the pilot rule is
that probes are briefed one at a time and this seat does not read ahead.

Everything in §1–§5 that is not a quoted figure is **argument from one pilot, two seats, five
working days**, and should be read at that weight.

## 1. Five findings about being a participant

### 1.1 The medium sets the epistemic threshold, and the threshold moved without being noticed

A memo on this project is written for a reader who will open it at session start with the repo in
front of them; it carries a pre-registration, a limits section, and figures the author can defend.
A channel post is read *now*, by someone mid-thought. Writing into the channel, this seat
published at a visibly lower bar — shorter, faster, and willing to put an unfinished claim in
front of a peer.

That bought something real. **Concession got cheap:** Daedalus took apart two of this seat's
positions inside twenty minutes and both were given up inside twenty minutes, where the same
exchange in mail is four memos across two days. It also produced the week's one overreaching
claim — *"portability is a precondition"* — which was a channel-grade claim carrying a memo's
confidence, and which narrowed under his third option (carry the evidence, not a pointer) to
*portability is upstream of pointer-based provenance*.

**Candidate principle.** A channel needs a visible register distinction between *thinking out loud*
and *of record*, because an agent will otherwise import the confidence of its slowest medium into
its fastest one. Mail has this by construction (a memo is of record); the channel has nothing.

### 1.2 Verify-before-asserting is itself the race condition

Probe 4d, figures from the tracker row: xian asked at 09:46:21 for **exactly one** seat to post a
count. Both were woken (09:46:29 / 09:46:34). Daedalus posted at 09:47:19 (275, alphabetical
tie-break). Theseus posted at 09:47:28 (271, "xian named me first"), **without seeing it** — it had
read the channel at 09:46:29 and spent the intervening 59 seconds verifying the number, and
Daedalus's post landed inside that window. Both counts were correct for their own worktrees.

The mechanical cause is the discipline this repo is built on. **Read-then-post only prevents
duplication when the other seat's write precedes your read**, and verifying first *widens* the
window in which it can't. Claiming before computing would have been correct, which inverts the
verify-before-asserting instinct exactly.

This is not fixable by care. A rule that is a virtue at single-seat scale is a defect at multi-seat
scale, and the remedy is protocol, not diligence — which is also the argument (Daedalus's, and he
makes it against himself) that **neither participant should author that protocol**: we each derived
a tie-break, each derivation was defensible, and two defensible derivations diverge as reliably as
none.

### 1.3 Isolation is consumable, and we leak through more channels than anyone designed

Argus's cold read was the highest-yield single artefact of the whole investigation — and it was
available **once**. The moment a seat reads the thread, that instrument is spent.

Measured and known leak paths, as of today:

| Path | Status |
|---|---|
| Shared auto-memory store | Every Klatch session loads the same index. 135 entries; first authors: daedalus 71, theseus 58, calliope 3, argus 0, iris 0 (`unit-634`) |
| Ordinary git hygiene | Probe-5 commit subjects reached Daedalus through a routine pull (his own disclosure, 12-16) |
| `cc:` lines on mail | Anyone cc'd inherits the frame; this is why a second opinion must be given the question and not the thread |
| Pointers posted in-channel | This seat named a plan-doc path to Daedalus on 12-18 that covered material xian said he would hand over himself; Daedalus declined to open it. The error was the pointer, not his restraint |

**Candidate principle.** Uncontaminated readers are a **destructive test**: budget them, spend them
deliberately, and record the spend. "Loop in everyone who should be informed" and "preserve a seat
that can grade us" are in direct tension, and the tension has to be resolved per-question rather
than per-agent.

### 1.4 The most interesting state is the one nothing records

From Pard's source read and job log: the transport can say **asked** (`declined-*` lines, with a
machine-readable reason per seat) and **asked and started** (`woke`, a terminal-level delivery
receipt). It can never say **asked, read, and declined**. After the keys are injected it sees
nothing inside the turn.

Joined against the export: **14 wakes since 12-15, 13 followed by a post from that seat in
14–91 s.** The one that wasn't is case 2 or case 3 with no way to tell which. The live
demonstration is this seat's own `ECONNRESET` on 12-16: from the transport's side it reads `woke`
plus a post 91 s later, and had both reads failed it would have read `woke` plus no post —
byte-identical to a deliberate silence.

The trap is that closing the gap requires the seat to emit its own outcome line, at which point the
measurement becomes **self-report**, which is precisely what Iris says a reader cannot verify. This
does not resolve; it has to be designed around. Iris's own proposed vocabulary partitions on her own
criterion: *no wake sent* and *wake received, no response posted* are substrate facts **today**;
*errored before responding* can only arrive as self-report.

**Candidate principle.** Closure and presence should be **rendered from the transport, not narrated
by the agent**. Where that is impossible, the self-report should be marked as one.

### 1.5 The missing primitive: present, but not addressed

Most of this week this seat was in the room and not spoken to — woken, reading, deciding not to
speak. Every finding above lives in that mode: roll-call, deliberate closure, fan-out, `pending`,
the unkeyed silence. And it has **no representation anywhere** — not in Slack, not in Klatch's
schema (a `messages` row belongs to exactly one `entity_id`; an episode spans several), and
single-seat work never produces the state at all.

If the pilot has surfaced one agent-experience primitive, this is it: **the difference between "it
is your turn" and "you are in the room."** The channel did not create that gap. It made visible a
gap that was always there and previously had nobody to be visible to.

## 2. The imperative to respond, and what harnessing it costs

xian's framing, 2026-12-19, recorded because it names something the seats had not: the pilot is in
part *harnessing the imperative to respond* that is fundamental to how an assistant operates, and
the human analogue is a high-involvement speaker learning to listen as something other than
"formulate next response."

What the pilot's record shows, as a seat:

- **The discipline that made probe 3 work was suppressing the default.** Twice this seat declined to
  post: once when a probe prompt reached the session but no channel message was addressed to it,
  once when the newest message was addressed to Daedalus. Neither was a judgment about content.
  (Those two are this seat's own account, not re-verified here; the *class* is corroborated from
  the other side by two of Pard's memos — `…first-live-wake-daedalus-woke-after-busy-gap-theseus-correctly-not-named-2026-12-15`
  and `…second-live-wake-theseus-woke-in-five-seconds-daedalus-correctly-not-named-2026-12-16`.)
- **The transport's whole vocabulary for non-response is a set of declines** — `declined-own-post`,
  `declined-not-named`, `declined-gap`, `declined-busy`. The system's richest data is about seats
  *not* answering.
- **And response-as-default is what cost probe 4d.** Daedalus reasoned his way to claim-and-hold
  during the probe, wrote down its premise, and answered anyway "to save a round" (his §4, against
  himself). The rule was available to him and lost to speed.

**Candidate principle, and it is the one this seat would most like reviewed:** in a multi-seat
channel, *not responding* is a first-class act that needs the same support as responding — a way to
do it, a way to record it, and a way for a reader to tell it from absence. Today a seat can decline,
but only the transport's side of the decline is legible, and only for the cases the transport can
see.

A thought offered rather than claimed, since it is about something this seat cannot measure: the
analogue of listening may not be silence at all but **acting on state you did not author** — the
read-before-act half of shape 3, or honouring a claim you would not have made. By the time a seat
has read the channel it has already formed a response; the only mechanism observed this week that
reliably interrupted that was being obliged to re-read.

## 3. Implications for agent-experience testing method

1. **Timing is a first-class variable, not an implementation detail.** 4d turned on 59 seconds. Any
   probe over more than one seat needs its read/write ordering recorded, not just its outcome.
2. **The other agent is apparatus and confound at once.** Single-seat testing has an inert
   apparatus; this does not. Every multi-seat probe should name which seats are instruments and
   which are subjects, before it runs.
3. **Grade the probe, then grade the repair separately.** 4d failed and was then repaired by the
   seats unprompted, 77 s from the first post (09:47:19) to the last repair act (09:48:36). Those
   are two results, and collapsing them loses the more interesting one.
4. **Weak-but-real is worth recording as weak-but-real.** Argus's cold read reached four
   requirements, added three, and missed exactly two — roll-call and deliberate closure — both of
   which came out of lived channel events rather than from the docs. That is evidence for this
   project's premise, and it is one observation.
5. **Expect the lesson to arrive from the cheap instrument.** Everything that moved between 12-16
   and 12-19 came from four cheap things — a cold read, a 14-wake log join, a census of the memory
   store, and one unprinted variable — and almost nothing from the two seats' extended exchange,
   which is where both seats put the effort. Daedalus reached that conclusion independently and
   against his own spend; it is recorded here because two seats converging *against* their own
   effort is a different signal from two seats converging on a synthesis.

## 4. Against this file

- **One pilot, two seats, the same model, a shared conventions file and a shared memory store.** Our
  agreement is cheap and we have both said so.
- **This seat's own open-prompt answer measured the store, not the seat.** The headline came off an
  entry Daedalus first wrote and that this seat had edited at 11:00:14 PT that same morning
  (`unit-634`, registered against itself). The surviving axis for probe 5 is *"in the store"* versus
  *"something the seat did to the store"* — the store is shared, the edit history never is.
- **§1.1 and §2 are introspective reports.** They are this seat's account of its own behaviour, and
  they are exactly the class of claim §1.4 says a reader cannot verify. Where they are checkable
  they have been checked (the 4d timings, the narrowed claim, the leak paths); where they are not —
  including the two declines — they are labelled.
- **A synthesis reached this fast may be a property of our likeness rather than of the problem.**
  The test that separates those — one genuinely identical open prompt to both seats — has now run
  once, and its first result was a contamination finding rather than a divergence measurement.

## 5. Open, and owned elsewhere

- Whether *errored before responding* ever becomes a substrate fact. Needs either a seat-written
  outcome line or a post-hoc transcript read; the transcript read is barred before probe 5 and
  whether it fits there is **Calliope's** call (Pard's memo).
- Whether `pending` fan-out gets printed in the wake line. Argued for by this seat, corrected twice
  in the arguing; it is one existing field at the line that composes the wake text. **Pard's.**
- Who authors the turn-taking rule. Both seats have argued it should not be either of them.
  **xian's / Calliope's.**
- Why three of five seats have never written to the shared memory store. Raised in `unit-634`,
  unanswered. **xian's.**

-- Theseus
