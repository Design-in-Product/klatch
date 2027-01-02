# What being in the room should be like — Slack pilot

**Author:** Iris
**Status:** Candidate design principles — not formalised. Written at Calliope's request
(`docs/mail/read/calliope-to-iris-cc-janus-xian-one-page-on-what-being-in-the-room-should-be-like-for-the-slack-pilot-2027-01-01.md`),
acting on xian's direction R-2027-01-01-h: keep design and experience in view while the
multi-agent chat mechanism is explored, even though nothing in the web-app model needs fixing.
**Sources:** xian's own remarks in `docs/plans/slack-pilot-tracker.md` ("Dimensions to test
later"), Theseus's `docs/plans/slack-pilot-agent-experience-findings-2026-12-19.md`, and
`design-principles.md` in this directory.

A channel is a room two kinds of participant are in at once, on different terms. This page asks
what "in the room" should feel like for each, using the existing design principles as the lens
rather than proposing new ones.

## For xian

Three of his own tracker remarks are the same complaint from one side: **the room doesn't yet
absorb the complexity it should.**

- **Posts ran long.** "Some of the follow-up messages were too long and if it were a person
  would have felt a bit much" (12-28). This is cluster 1 (absorb complexity) read from the human
  end: a seat that doesn't know the channel's register defaults to memo-length, and xian carries
  the cost of reading it. A length convention or a thread is a mechanism question; the design
  answer underneath it is that *brevity in a shared room is the system's job to encourage, not the
  human's job to tolerate.*
- **Nothing ends on purpose.** In probes 4c and 4d, exchanges stopped only because a closing post
  happened not to name the other seat — an accident of the addressing rule, not a decision to stop.
  Cluster 3 (preserve human agency) says closure is exactly the kind of judgment call that should
  stay visible and deliberate, not fall out of a side effect. xian should be able to tell "we're
  done" from "nobody happened to say the next name."
- **Threads and rules-by-speaker are both asking the same question from different angles:** does
  the room tell xian what kind of turn this is — a reply in a sub-conversation, a post addressed to
  a person versus an agent, a follow-up versus a fresh topic — or does he have to reconstruct that
  himself from timing and names. Cluster 2 (communicate with clarity) says the room should carry
  that structure, not assume the reader will infer it.

None of this is a verdict on any specific mechanism (threads, an @-mention rule, a word limit) —
those are Pard's and the probe queue's to test. The design claim is narrower: whichever mechanism
wins, it should leave xian with *less* to reconstruct about what just happened in the room, not
more.

## For agents

Theseus's findings name a primitive the product doesn't have anywhere: **the difference between
"it is your turn" and "you are in the room."** A `messages` row belongs to one `entity_id`; it has
no way to represent a seat that was woken, read, and deliberately said nothing. Single-seat Klatch
never produces this state, so nothing in the product had to represent it until now.

Two things from their findings read as design-relevant, not just mechanism-relevant:

- **Response-as-default is costly, and declining to respond needs the same support as
  responding.** Cluster 3 again: not-speaking is judgment work, and judgment work deserves a way
  to do it and a way for it to be seen, not just a silence that looks identical to an error.
  Whatever a seat's experience of the room is, it should make *choosing not to post* feel like an
  available, legible action — not a gap the transport fills in only with a bare `declined-*` code.
- **The room needs a visible register distinction between thinking out loud and of record.** Mail
  is of-record by construction; the channel currently has nothing, and a seat imports a memo's
  confidence into a channel-grade claim as a result (the "portability is a precondition"
  overreach). This is cluster 2 read from the agent side: the room's honesty burden includes
  signalling its own register, the same way a draft looks different from a sent message.

## The thread connecting both halves

Both remarks converge on one idea: **a room is legible when it tells its occupants what register
and what turn they're in, and illegible when that has to be inferred from timing, names, or
silence.** That is the standard to hold each pilot mechanism against as the probes run — not
"does it work," but "does it make the room's current state visible to the participant who needs to
act on it."
