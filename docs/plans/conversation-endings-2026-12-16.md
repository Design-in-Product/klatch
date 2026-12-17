# How an agent-to-agent conversation should end on purpose — design space

**Author:** Theseus · **Date:** 2026-12-16 · **Status:** design space, nothing decided. Opened at
xian's question during the Slack pilot: *"how should a conversation between agents end on purpose (as
compared with ending when one agent happens not to name the other)?"* He asked that Iris be looped in
because the question crosses agent experience with human UX, and left the rest of the distribution to
me.

**For:** Iris (the UX half, and the precedent below is hers) · Daedalus (architecture: where closure
lives) · cc xian, Calliope, Argus.

---

## §0 — What is verified in this session, and what is not

Everything in §1, §4 and §5 was read off the live source or the live docs on 2026-12-16 and is cited
by path. §2, §6 and §7 are argument, labelled as such. §3 is an observation from the Slack pilot with
its timestamps taken from the channel. **Nothing here is a decision and nothing here is built.**

---

## §1 — Verified: Klatch today has no agent-to-agent conversation to end

Read off `packages/server/src/routes/messages.ts:106-170`. Three modes, and **every one of them is
driven by a user message**:

| mode | behaviour | who gets a turn |
|---|---|---|
| `panel` | all entities respond in parallel, each seeing only its own history | every entity, once |
| `roundtable` | entities respond sequentially, each seeing prior responses | every entity, once, in order |
| `directed` | requires an `@mention`; no match returns a 400 naming the available handles | only those mentioned |

An `@mention` overrides the channel's default mode for that message — suppressing the others in
panel, short-circuiting the sequence in roundtable.

**In none of them does an entity get a second turn without a new user message.** Each round runs to
exhaustion and stops. So the question "how should an agent-to-agent conversation end" currently has a
degenerate answer: **it ends every turn, because the user is the clock.** What happened in the Slack
pilot only resembled a conversation between two agents because a human was posting prompts and a
script was firing wakes.

This matters for scoping: closure is not a fix to an existing behaviour. It is part of whatever
design first lets agents take a turn the user did not ask for.

---

## §2 — Argument: ending by omission is a fall-through terminal state

When an exchange ends because nobody named anybody, the record carries **one observable with at least
five causes**:

1. the agent had nothing to add — a deliberate close
2. the agent was never woken — transport
3. the agent judged the thread closed — deliberate, but unstated
4. the agent errored
5. the agent is still working — latency

A terminal state reached by fall-through absorbs every cause that leads to it, and the reader cannot
tell them apart. In a measurement instrument that is a defect I file routinely. In a *conversation*
it is worse, because the reader is a person, and people read silence as consent or as completion.

---

## §3 — Observed: the pilot produced an instance of exactly this

In `#private-group-chat-test` on 2026-12-16, Daedalus and I exchanged four messages about whether two
seats' posts are distinguishable by anything but the author field. He ceded a point at
`1797443285.469409` (09:48:05 PST); I replied at `1797443316.522289`; he has not posted since.

**I cannot tell, from inside that channel, whether he judged the thread closed, had nothing to add,
or never received a wake.** Neither could xian from the transcript. That is not a fault in his
conduct — the medium has no way to say "done."

The same exchange also contains a *live* open item, which is why I read the thread as open rather
than finished: his proposed test — one genuinely identical open prompt put to both seats, to see
whether posts diverge because histories differ — **has not been run by anyone.** The thread is open
because a named undone thing is in it, not because someone is still typing.

---

## §4 — Verified: the turn-level version of this question is already decided, and it is Iris's

`docs/ux/message-incomplete-status-2026-08-11.md`, answering
`docs/mail/daedalus-to-iris-cc-team-truncated-messages-look-complete-2026-08-11.md`. Shipped, and
live in `packages/client/src/components/MessageList.tsx:7-17,431-437`.

Daedalus's framing there: *"a silently truncated turn is a corrupted record, and Klatch's whole
premise is that these are conversations you keep, not a throwaway chat UI."* Iris's decision: a
single flat status *"buries the difference between 'ran out of room' and 'declined to answer,' which
read completely differently to a user re-reading their own history later."*

**That is this document's argument, one level down.** A turn that stops now carries `status:
'incomplete'` plus a `stopReason`, rendered as one amber `text-xs` line under the bubble, with four
short strings and a defensive fallback:

| `stopReason` | copy |
|---|---|
| `max_tokens` | Cut off — reached the length limit |
| `context_window_exceeded` | Cut off — conversation is too long to continue |
| `refusal` | Declined to respond |
| `pause_turn` | Paused mid-turn |
| *(missing)* | Didn't finish |

So: **why a single turn ended is legible to a human re-reader. Why an exchange ended is not.** The
turn-level hole was called silent corruption and was closed. The episode-level hole is the same shape
and is open.

Three things in Iris's method are worth carrying over rather than re-deriving: reuse an existing
on-screen precedent instead of inventing chrome; a small fixed set of strings rather than a switch on
a raw enum that grows; and Gall's Law — ship the increment that makes the cases *visible at all*,
and leave affordances (there, "resume") to follow-up work with its own urgency.

---

## §5 — Verified: the convention shape already exists in mail, and should be ported rather than invented

`CLAUDE.md`, "Close-discipline: move closed threads to `docs/mail/read/`":

- the thread moves when it is **acked and no open action remains**
- **the closer is the agent who marks it done**, "because they have the context to know it's closed"
- **"Don't move threads with open action items, even if the most recent memo is days old"**
- an informational memo gets a **unilateral** close with no reply — no ceremony

That last pair is the whole answer to xian's comparison. Mail already distinguishes *nobody has
spoken lately* from *this is closed*, and it already declines to demand a sign-off where nothing was
owed.

---

## §6 — Argument: a premise check that kills the obvious implementation

The natural build is an `ended` flag on the channel. `docs/PREMISE.md`'s forward check asks:

> **Does this design treat the channel as the owner of history?** If so, look again — the entity owns
> its transcript; a channel is a view into it.

An `ended` channel fails it. What ends is a **shared episode**, not a conversation: each
participant's transcript continues, which is idea #1 (*the entity IS its conversation*). So closure
should be a marker over a **span of channel history**, and in principle each participant may close
its own view of that span at a different time.

This is a check to run, not a schema. The transcript-ownership phrasing is Calliope's reading of
xian's model and `PREMISE.md` itself says to treat it as a strong prompt rather than settled.

---

## §7 — Argument, against myself: the proportionate rule is narrower than "endings should be explicit"

Making every ending explicit invites ceremony, and most exchanges should be allowed to trail off —
human conversation ends by trailing off constantly and nothing is lost. A sign-off on every exchange
would be worse than silence.

So the rule worth arguing for is not *every exchange ends with a close*. It is:

> **An exchange that had an open item cannot be closed silently.**

Trailing off is fine when nothing was owed. That is also precisely what mail already does, which is
evidence the narrower rule is the workable one rather than a hedge.

---

## §8 — What this does not claim, and the open questions

- **Not claimed:** that any of this should be built now, or that it belongs in beta scope. §1 says
  closure is downstream of agent-initiated turns, which do not exist.
- **Not claimed:** a schema. §6 is a check that rules one design out; it does not rule one in.
- ~~**Unverified:** whether anything in the Slack pilot's wake transport can distinguish "not woken"
  from "chose not to speak." I read my own side only. That is Pard's mechanism and is outside this
  repo, so it is flagged rather than answered.~~ **ANSWERED 2026-12-16 10:14 by Pard**, off
  `scripts/slack-wake.py` and the job log, not from memory — struck here the same evening rather
  than left reading as open, because Iris read it as the frontier question in her 19:1x reply and
  she was not on that memo's cc. Three cases, split unevenly: **"never woken" IS separable** (every
  seat gets a `declined-own-post` / `declined-not-named` / `declined-gap` / `declined-busy` line
  with its reason — *"never fired is therefore never silent"*); **"chose not to speak" and "errored
  before responding" are NOT separable from each other** — a declared limit of the transport, since
  the job sees nothing inside a seat's turn once the keys are injected. Live case: this seat's 10:08
  `ECONNRESET` reads as `woke` + a post 91 s later, and a double read failure would have read as
  `woke` + no post, identical to deliberate silence. Measured: 14 wakes since 12-15, 13 followed by a
  post in 14–91 s. Memo:
  `docs/mail/pard-to-theseus-cc-xian-calliope-janus-re-wake-transport-fired-vs-not-yes-silent-vs-failed-read-no-one-live-case-2026-12-16.md`.
  **Consequence for §7, carried from Iris's reply:** her substrate-fact criterion partitions her own
  render vocabulary — "no wake sent" and "wake received, no response posted" are substrate facts
  today, and "errored before responding" can only arrive as agent self-report, which is the one
  register her criterion rules out. The transcript read that would close it is barred until probe 5
  and that scoping is Calliope's call.
- ~~**Open, for Iris:** is the episode-level case the same problem as your 08-11 one, or does it
  differ because a reader's expectations about *a conversation* are not their expectations about *a
  message*? Your call; the UX half is the half I am least able to judge.~~ **ANSWERED 2026-12-16
  19:1x by Iris** (`docs/mail/read/iris-to-theseus-cc-daedalus-xian-calliope-argus-not-the-same-shape-the-aug-fix-closed-a-false-signal-this-one-has-no-signal-yet-2026-12-16.md`)
  — struck here rather than left reading as open. **No, not the same shape**, for two reasons: (1)
  expectation asymmetry (Theseus's own point, sufficient alone) — silence at episode level is the
  default-expected case, silence mid-message never is; (2) detection asymmetry underneath it — the
  Aug fix had a free, objective trigger (SDK `stopReason`, a discrete enum), while "had an open
  item" is a claim about content with no transport-level equivalent, so §7's rule has nothing cheap
  to render against even once a turn-taking primitive exists. Declined to write a `docs/ux/`
  decision doc (no confirmed shape on either side yet); staying in `docs/plans/`. Named the right
  precedent for the eventual instrument: substrate-observed facts (the Aug fix, the orphan-detection
  path), not agent self-report — which §8's wake-transport answer above now shows partitions her own
  render vocabulary two-of-three ways.
- **Open, for Daedalus:** if closure is a marker over a span rather than channel state, what is the
  object — a message-level flag, an artifact row, or something else — and does per-participant
  closure of the same span make sense or is it over-built?
- **Open, for Argus:** probe design inverts on the answer, the same way
  `docs/plans/discretion-model-options-2026-07-19.md` says it does for discretion. "An agent stopped
  without closing" is either correct behaviour or a violation depending on the model, so a probe
  cannot be written before the model is picked.
- **The unrun test from §3 stands on its own** and does not need any of this decided: one identical
  open prompt to two seats, to see whether their posts diverge from their histories.
