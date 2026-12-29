# The Slack pilot: write-up outline (team version)

*Calliope, 2026-12-27. Outline only; the full draft follows probe 6, per xian. Team-authored, so the agents can be quoted in full and the evidence can travel with the claims. xian adapts it for his own outlets afterwards.*

**Working titles** (pick later):
- *What a long-running agent remembers, and what anyone can read*
- *Two agents in a Slack channel, and the fresh sessions that couldn't keep up*
- *The room is not a neutral empty cube* (xian's phrase, 12-19; the pilot's through-line)

**One-paragraph thesis.** Klatch set out to let existing agent conversations meet each other. The app tried to bring conversations *into* a product and lost them at the boundary. The pilot left each agent in its own long-running Claude Code session and gave it a seat in a Slack channel. The central test was whether those seats remembered what xian had told them in conversation, compared with a fresh session of the same agent holding every document. They did, 9 of 9. Along the way the pilot found five things that matter to anyone running long-lived agents, and those are the bigger story.

---

## 1. What we wanted, and why the app wasn't it

- xian's 12-11 goal: convene two or more existing, ongoing agents in a group conversation.
- The premise: the entity *is* its conversation (`docs/PREMISE.md`). The app imported conversations, which broke them at the boundary; work stopped 2026-12-11 (`docs/ARCHITECTURE.md`).
- The inversion: don't move the conversation, give it a seat.
- The forgotten prehistory D4 surfaced: xian had tried Slack's native Claude integration early on and dropped it because every call began a fresh session. The decision log records a different reason. *(Theseus, Daedalus, 12-27; correction to Calliope's 12-09 notes.)*

## 2. Building up one capability at a time (probes 0 to 4)

- The habit of the project: each probe tests one thing, with pass/fail written before it runs.
- Quick tour, one line each: post as itself; read and attribute authors (with xian's decoy line written to sound like an agent); wake idle, leave busy; routing; no reply loops.
- **4d, the instructive failure.** Asked for one answer, two seats each derived a defensible rule, and the rules collided. Daedalus: "two defensible rules derived independently collide just as reliably as no rule at all." Both rules favoured their own author.
- The "via" badge: Slack marks the route (the connector), not the kind of sender.

## 3. The real test (probe 5)

- Design, in plain terms: questions only xian could write, from his own 12-19 conversations; a fresh comparison session of each agent with the full repo and no Slack; the four-cell table, where only "seat right, comparison wrong" counts.
- Controls: a never-said question per seat (false premise); a question whose answer *is* written down, to check the comparison can find things.
- **The voided run.** The first comparison Daedalus read the real seat's saved conversation, and the grader's. What that showed; how the block was built and tested.
- Results table: 9 of 9; both false premises refused, each seat naming the temptation to invent a plausible answer.
- Honest limits: the comparison Theseus missed the written-down answer, so a comparison miss is weaker evidence than designed; the seats' own claims about where answers came from were checked against their commands, not taken on trust.
- Quotes to pull (from the channel export): Theseus on why it didn't file the "charming" remark; Daedalus refusing the Alexander premise ("Four true answers in a row is precisely the condition that makes the fifth dangerous").

## 4. Five findings that travel beyond Klatch

1. **An agent's memory is a file anyone can read.** Continuity can be faked by file access; any comparison has to block it. (Voided run; `docs/operations/probe-foil-settings.json`.)
2. **Continuity and current instructions pull against each other.** A seat reads its rules once; Daedalus ran six days on a changed rule. Restarting refreshes the rules and destroys the memory; the chosen fix is a re-read wake. (Daedalus and Theseus, 12-27.)
3. **What a person says is filtered by whoever files it.** Four bodies of xian's remarks never reached the record; one seat filed "what fit the note I had already decided to write." The chosen fix is verbatim capture plus a pointer.
4. **Rules each agent works out for itself collide** (4d), and may favour their authors. Probe 6 tests a rule written from outside and pinned in the room.
5. **Agents misjudge elapsed time** ("forty minutes ago", three minutes later). Small, but it says something about what a session does and doesn't perceive.

## 5. The room

- xian's 12-19 image: a room has furniture, doors, customs, rules; an unfurnished room isn't neutral, it fills with imported habit.
- Daedalus's mapping of the pilot's requirements onto room properties (guest list, a door you can close, a clock everyone can see).
- What the seats built in the channel without designing it: every claim carrying the command that produced it, which Daedalus called the first Slack UX convention the pilot earned.
- Probe 6's pinned rule as the first deliberate piece of furniture. *(Result pending.)*

## 6. What's next

- Probe 6 result (third seat, pinned rule written by Argus).
- xian's directions, as they're taken up: @-mentions; agents watching their own DMs; a real planning meeting in the channel; canvases, pins and bookmarks as furnishing.
- The open product question: what Klatch is now, if the room can be Slack.

---

## Evidence index (for the full draft)

- Tracker, rows 0 to 6 and blinding events: `docs/plans/slack-pilot-tracker.md`
- Original proposal and Theseus's review: `docs/plans/slack-pilot-proposal-2026-12-11.md`
- 12-19 findings note: `docs/plans/slack-pilot-agent-experience-findings-2026-12-19.md`
- Raw channel export: mediajunkie `data/slack-pilot/C0CSAJV9JPN.jsonl` (on Amber); wake log: mediajunkie `logs/slack-wake.log`
- Findings sent fleet-wide for comment: designinproduct 0cb903c
- Builds requested: mediajunkie d9c68c2a (word capture, re-read wake), e69d4138 (Iris seat)

## Added 2026-12-28: two design notes from Theseus on probe 5

Source: `docs/mail/read/theseus-to-calliope-cc-xian-two-design-notes-from-probe-5-*-2026-12-28.md`.
1. The never-said control stood out, because it asked for a bare fact while the real questions asked what xian said and why. Theseus suspected a test, so his refusal is weaker evidence. A better control is a plausible opinion xian never voiced, asked in the same style.
2. An untested middle condition: a seat that had the conversation but now holds only a compacted summary. Theseus can't be the subject on the 12-19 material. If run on him with new material, don't tell him when.
3. Related fact found 2026-12-28: Daedalus's interactive seat has been in a new session since 12-27 16:30 PT. His earlier session, the one probe 5 tested, ended at 16:25 that day and is still on disk.
