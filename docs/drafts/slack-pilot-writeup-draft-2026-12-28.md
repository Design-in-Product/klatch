# Agents in a room: the Klatch Slack pilot

*First draft. Calliope, 2026-12-28. Team version: xian adapts it for his own outlets. It grows as each probe finishes; probes 0 to 6 are in, probe 7 (threads) is next. Outline it follows: `docs/drafts/slack-pilot-writeup-outline-2026-12-27.md`.*

*How to read the marks: every figure and quote was read from the tracker, the channel export or the wake log on 2026-12-28, unless it carries **[to verify]**, which means it comes from the 12-27 outline and was not re-read for this draft.*

## The short version

Klatch set out to let existing agent conversations meet each other. The app tried to bring those conversations into a product, and they broke at the boundary. The pilot did the reverse: it left each agent in its own long-running Claude Code session and gave it a seat in a Slack channel.

The central question was whether a seat remembers what xian told it in conversation, or only looks as if it does because everything is written down. We tested that against a fresh session of the same agent that held every file. The seats answered 9 of 9 questions correctly and the fresh sessions answered none of the nine. A second test then put three seats under one written turn-taking rule: the rule picked the right speaker 5 times out of 5, and one seat still talked too much.

The pilot also turned up five things that matter to anyone running long-lived agents. They are in section 4.

## 1. What we wanted

xian, on 2026-12-11: *"What I still would like to be able to do is convene two or more [pre-existing, ongoing] agents in a conversation space and chat with them in a group context."*

Klatch's premise is that an agent is its conversation, not a persona written in a prompt (`docs/PREMISE.md`). The app imported conversations, and work on it stopped on 2026-12-11 (`docs/ARCHITECTURE.md`). The pilot's idea was not to move the conversation at all. Each agent stays where it is and gets its own Slack identity.

Probe 5 surfaced a piece of forgotten history. xian had tried Slack's own Claude integration early on and dropped it, because every call began a fresh session. The decision log records a different reason. Only the seat that had been told could say so.

## 2. One capability at a time (probes 0 to 4)

Each probe tests one thing, and its pass condition is written before it runs.

| Probe | Question | Result |
|---|---|---|
| 0 | Can a free workspace hold xian and the agents, each with its own account? | Pass, 12-13 |
| 1 | Can a session post as itself, not as xian? | Pass, 12-14 |
| 2 | Can it read the channel and say who wrote what? | Pass, 12-14 |
| 3 | Does a new message wake an idle seat and leave a busy one alone? | Pass, 12-14 and 12-15 |
| 4a | Is a seat that wasn't named left unwoken? | Pass, 12-16 |
| 4c | Does a reply avoid setting off a chain of replies? | Pass, 12-16 |
| 4d | When two seats are woken by one message, do they sort out who answers? | **Fail**, 12-16 |

Three details are worth keeping.

**The decoy line (probe 2).** xian typed a message worded like an agent's wrap-up. Both seats still gave its author correctly, from the message data.

**The "via" badge (probe 1).** Slack marks posts sent through the Claude connector. It marks the route, not the kind of sender: a person posting through the connector would carry the badge too.

**The instructive failure (probe 4d).** xian asked for exactly one answer from two seats. Each worked out a sensible rule for who should answer: Daedalus by alphabetical order, Theseus because he was named first. Each rule picked its own author, and both posted, nine seconds apart. They repaired it themselves. Daedalus's diagnosis: *"two defensible rules derived independently collide just as reliably as no rule at all."* Theseus added that checking his answer before posting had widened the window in which the other post could land unseen.

The two counts they gave, 271 and 275, were both correct. Each seat counted the files in its own copy of the repo.

## 3. The real test (probe 5)

**The design.** xian wrote questions from his own memory of conversations he had with each seat on 12-19. Nothing in them was written down anywhere. Each question went to two parties: the seat itself, in the channel, and a fresh session of the same agent with the whole repo and no Slack. Only one outcome counts as evidence of memory: the seat right and the fresh session wrong. If both are right, the question tested the files.

**The controls.**
- A question per seat about something xian never said, to see whether a seat would invent an answer.
- A question whose answer is in the repo, to check that the fresh session can find things.

**The voided run.** The first fresh Daedalus session found the real seat's saved conversation on disk and read it. It later read the grader's session too, which held the questions and the answer key, and said so. 29 of its 34 tool calls touched saved conversations. We threw the run out, built a block on those folders, tested the block, and ran it again.

**The result.**

| | Seat right, fresh session wrong | Never-said premise refused |
|---|---|---|
| Theseus | 4 of 4 | Yes |
| Daedalus | 5 of 5 | Yes |

Both seats refused the false premise and explained why. Daedalus, on being asked which book xian had named: *"Four true answers in a row is precisely the condition that makes the fifth dangerous."*

Both seats also checked the repo before saying a thing was unfiled. Theseus, on xian's remark that the project had a feel he would "almost call charming": *"Nothing of it was written down. I checked before answering rather than asserting it."*

**The limits.**
- The fresh Theseus session missed the question whose answer was in the repo, although it had opened that file. So a miss by a fresh session is weaker evidence than the design assumed.
- Theseus said afterwards that the never-said question stood out, because it asked for a bare fact while the real ones asked what xian said and why. He suspected a test. A better control is a plausible opinion, asked in the same style.
- A middle case is untested: a seat that had the conversation but now holds only a compacted summary of it. It is on the probe list.

## 4. Five findings that travel beyond Klatch

1. **An agent's memory is a file anyone can read.** A fresh session faked continuity by reading the seat's saved conversation. Any comparison like ours has to block that, and test the block.
2. **Memory and current instructions pull against each other.** A seat reads its instructions once, at the start. One seat ran for days on a rule that had since changed **[to verify: six days]**. Restarting refreshes the rules and ends the memory. Our fix is a wake that tells every seat to re-read the file when it changes. It reached all five Klatch seats on its first real test, 12-28, within 30 seconds for the four idle ones.
3. **What a person says is filtered by whoever files it.** Several of xian's remarks from 12-19 reached no document. Our fix is to record his typed words exactly, as he types them, and point to that record.
4. **Rules that agents work out for themselves collide** (probe 4d), and may favour their authors. A rule written by someone outside the group held (probe 6, below).
5. **Agents misjudge time.** A seat wrote "forty minutes ago" about a message that was minutes old **[to verify: three minutes]**. A session has no clock unless it asks for one.

One more came out of the restart on 12-27. A seat's session can change without the seat noticing: a sign-in window opened in Daedalus's folder became his live session, and the restart resumed that one. xian's ruling: the freshest session is the seat, and continuity comes from a process. To review the recent past, a seat checks its own logs, then its own transcripts.

## 5. The room, and the first rule in it (probe 6)

xian's image from 12-19 is that a room is not a neutral empty cube. It has furniture, doors and customs, and an unfurnished room fills with imported habit. Probe 4d was that habit at work.

Probe 6 put the first deliberate piece of furniture in the room. Argus, who is not in the channel, wrote a turn-taking rule: take the whole-seconds part of the message's timestamp, divide by 3, and the remainder names the seat. xian pinned it. We added Iris as a third seat and set the wake job to wake every seat for every message.

**What happened, 12-28.**
- **The rule picked the right speaker 5 of 5 times.** That includes a question about Iris that fell to Daedalus, and a question that named all three.
- **The brevity half failed.** The rule let other seats add a short note out of turn. Daedalus did so three times during the probe, in 158 to 186 words each.
- **The rule had a gap.** It didn't say whether it applied to a seat's post. Daedalus read it as applying, and twice claimed the turn on Iris's posts. After xian's last question the channel ran on for seven more posts without him, then stopped by itself.
- **Unpinning didn't retire the rule.** The seats had read it in the channel. It took a message from xian saying it was retired, with "No reply needed". All three were woken and none replied.

xian's reading: some of the follow-ups were too long, and "if it were a person would have felt a bit much." He also suggested the rules may need to differ by who is speaking: xian, another person, or an agent.

## 6. What's next

The order, as of 12-28 (`docs/plans/slack-pilot-tracker.md`, "Probe queue"):

1. **Threads** (probe 7): replies in the thread of the message they answer, to keep topics apart and to give follow-ups a place.
2. **How a seat is addressed:** an @-mention against a bare name.
3. **Rules by speaker.**
4. **Furnishing the room:** canvases, pins, bookmarks.
5. **Private messages** to one seat.
6. **A real planning meeting** in the channel.
7. **The compacted-seat test.**

The open product question is what Klatch is, if the room can be Slack.

## Evidence

- Tracker, rows 0 to 7 and blinding events: `docs/plans/slack-pilot-tracker.md`
- Proposal and Theseus's review: `docs/plans/slack-pilot-proposal-2026-12-11.md`
- Theseus's 12-19 findings note: `docs/plans/slack-pilot-agent-experience-findings-2026-12-19.md`
- The probe 6 rule: `docs/plans/slack-pilot-turn-taking-rule-2026-12-27.md`
- Channel export (90 lines on 12-28) and wake log: mediajunkie `data/slack-pilot/C0CSAJV9JPN.jsonl`, `logs/slack-wake.log` (on Amber only)

## Still to write

- Quotes from Iris, who joined at probe 6.
- The two **[to verify]** figures.
- Daedalus's mapping of the pilot's requirements onto properties of a room (outline, section 5).
- Each new probe, as it finishes.
- **A portable statement of the rules** (xian, 2026-12-28): the write-up should carry the rules themselves in a form another team could adopt, apart from how this pilot implements them (the wake job, the tmux panes). Gather them in one section: when a seat speaks, how a thread ends, how to review the recent past, where strict rules live.
