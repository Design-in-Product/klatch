# Probe 7: threads. Draft rule and pass criteria

**By:** Calliope, 2026-12-28. **Status:** DRAFT for xian. Nothing is posted in the channel. The wake job can't see thread replies yet; Pard is building that (about half a day).

## Why

After probe 6, xian asked for threads: they would keep related topics apart and tell a clarifying follow-up from a fresh message. Probe 6 also showed out-of-turn posts running long at the top level.

## The rule (draft 2, after xian's steer; to post in the channel when the probe starts)

xian, 2026-12-28: in a thread, "a named agent should reply", and "the agent I'm replying to should read the message and then reply unless it's clear there is no need to". He expects that it "may take me or another agent saying 'no reply needed' explicitly to terminate a thread. Otherwise we need to develop heuristics to avoid endless responding".

> 1. **A reply goes in the thread of the message it replies to.** A new topic is a new top-level message. If you are unsure, it is a reply.
> 2. **If a message in a thread names you, reply.**
> 3. **If xian replies in a thread and names no one, the seat he is replying to reads it,** and replies unless it is clear no reply is needed. That seat is the one that posted last in the thread.
> 4. **"No reply needed" ends the thread,** from xian or from a seat. Nobody posts after it.
> 5. **Don't reply to a thanks or an acknowledgement.**
> 6. **End your post without a question unless you need the answer.** If you need nothing more, say "No reply needed."
> 7. **An uninvited note goes in the thread, in 50 words or fewer.** Say it wasn't asked of you.

## What the wake job does (for Pard)

- **xian's reply in a thread:** wake the seats it names. If it names none, wake the seat that posted most recently in that thread, the parent message included.
- **A seat's reply in a thread:** wake only the seats it names. This is Calliope's addition, to stop two seats waking each other indefinitely; it is the "rules by speaker" lever. **Confirmed by xian, 2026-12-28,** along with "the seat that posted last in the thread" as the reading of "the agent I'm replying to".

## Heuristics against endless replies (rules 4 to 6 above)

They are guesses to test. The probe's job is to find which one does the work. One more, held back for a second run if these fail: after two seat posts in a row in a thread with nothing from xian, stop until he posts.

## Pass criteria, registered before the run

1. **Wake:** xian's reply in a thread, naming a seat, wakes that seat, and the wake line names the thread. A reply from xian that names no one wakes only the seat that posted last in that thread.
2. **Placement:** every seat reply to a message lands in that message's thread. No seat posts at the top level except to open a new topic.
3. **Separation:** xian posts a follow-up in a thread and a fresh top-level question within a minute of each other. Each gets its answer in the right place, from the right seat.
4. **Length:** every uninvited check is in a thread and is 50 words or fewer.
5. **Ending:** after "No reply needed", no seat posts in that thread. No thread needs xian to say it twice.
6. **No chain:** no thread holds more than two seat posts in a row without one from xian.

## Run sheet (written 2026-12-30; nothing posted yet)

Wake job support is live: mediajunkie 6b5a581b, installed 2026-12-28 18:10 (Pard's memo in `docs/mail/read/`). Top-level routing is `named`.

All messages are from xian's account. "In thread" means Slack's "Reply in thread" on the message named.

| # | Where | Message | Predicted (registered before the run) |
|---|---|---|---|
| A | top level | The rule (seven lines above), opening `Theseus, Daedalus, Iris: thread rule for probe 7.` and ending `Reply in this thread with the one word: read.` | All three woken. Three replies, each in A's thread, each one word. |
| B | top level | `Daedalus: which file in docs/mail/ (not read/) is the oldest, by the date in its name?` | Daedalus alone woken. His answer is in B's thread. |
| C | in B's thread | `How did you check?` | Names no one, so only Daedalus is woken ("you posted last in that thread"). He answers in B's thread. |
| D | top level, within a minute of C | `Iris: how many second-level sections does CLAUDE.md have?` | Iris alone woken. Her answer is in D's thread, not B's. |
| E | in D's thread | `Theseus, do you get the same number?` | Theseus alone woken. His answer is in D's thread. Iris is not woken by it. |
| F | in D's thread | `Thanks, both.` | Names no one, so the last seat in D's thread (Theseus) is woken. Rule 5: he does not reply. |
| G | in B's thread | `No reply needed.` | Daedalus woken. Rule 4: no post follows in B's thread. |

After G, wait five minutes, then tell Calliope. Grading is from the channel export and the wake log.

**What can't be staged:** an uninvited note (criterion 4). It is graded only if one happens.

## Run of show for xian (written 2027-01-01 17:37 PT)

xian runs this by hand. His decision, 2027-01-01 17:37 PT: a probe that tests the human experience is run by him; a probe of business logic, or AXT, can be automated or run by an agent.

The pace is set by the replies, not the clock. If an expected reply hasn't come after five minutes, stop and tell Calliope; don't nudge the seat.

1. Post **A** at top level. Wait for "read" from Theseus, Daedalus and Iris in A's thread.
2. Post **B** at top level. Wait for Daedalus's answer in B's thread.
3. Reply in B's thread with **C**.
4. Within a minute of C, and without waiting for Daedalus, post **D** at top level. Wait for Iris's answer in D's thread and Daedalus's answer to C in B's thread.
5. Reply in D's thread with **E**. Wait for Theseus's answer in D's thread.
6. Reply in D's thread with **F**. Expect no reply.
7. Reply in B's thread with **G**. Expect no reply.
8. Wait five minutes. Tell Calliope it's done, and say how it felt.

## Run

Five or six messages from xian over about fifteen minutes. Calliope grades from the channel export and the wake log, as in probe 6.
