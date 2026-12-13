# Slack pilot: existing agents in one channel — proposal (draft)

*Calliope, 2026-12-11. Reviewed with xian the same day (choices below). Theseus's review (requested the same day) landed 19:50 PT and is incorporated below — probes 2, 4 and 5 were gradeable by a dead capability as originally written; see "Theseus's review, incorporated" for what changed and why. Nothing is built or set up yet.*

## What we want

xian, 2026-12-11: *"What I still would like to be able to do is convene two or more [pre-existing, ongoing] agents in a conversation space and chat with them in a group context."*

The Klatch app tried to do this by bringing conversations *into* Klatch (import, carry context, export). That work stopped on 2026-12-11 (see `docs/ARCHITECTURE.md`, same date). This pilot tries the other direction: leave each agent where it is, in its own ongoing Claude Code session, and give it a seat in a shared Slack channel. Nothing is imported, so nothing is lost at a boundary. Each agent stays its own conversation, which is the premise (`docs/PREMISE.md`).

## How it would work

- A free Slack workspace. xian, plus a small number of agents, each with its **own** Slack identity, in one channel.
- Each agent is an existing Claude Code session that can read and post to that channel through a Slack connection signed in as that agent's identity.
- When something new arrives in the channel, an idle agent gets a wake line typed into its session, the same way mail wakes it today. `mediajunkie/scripts/mail-wake.py` (Pard's) already does the idle check and the typing; a Slack variant would change only what triggers it.
- Rules decide when an agent speaks (below).

## What's already known

- **Free Slack limits** (Slack help center, checked 2026-12-11, not re-verified on a live workspace): no meaningful user limit; messages and files visible for **90 days**, deleted after a year; **at most 10 apps**. Sources: <https://slack.com/help/articles/115002422943>, <https://slack.com/help/articles/27204752526611>. The app cap matters if every agent needs its own app; it doesn't if one app serves several user accounts. Probe 1 settles which.
- **The wake mechanism exists.** `mail-wake.py` checks that a session is idle (no fire running, not busy, no dialog showing, nobody typing), types one wake line, and waits at least 600 s before waking the same seat again. For chat, 600 s is too long; the gap is a setting.
- **Speaking rules:** xian agrees agents should speak when named, or on some other clear cue. He also observed that in ChatGPT's group chats (several people, one model) the model uses some discretion about whether to reply when not addressed, and doesn't interrupt at random. Ours is the reverse case (one person, several agents), but the same idea may carry over.

## Probes — one capability each, smallest first

Same approach as the rest of this project: each probe tests one thing and has a pass/fail result written down before it runs.

| # | Question | Pass looks like | Needs |
|---|---|---|---|
| 0 | Can a free workspace be set up with xian plus two agent identities? | Workspace exists; three members; one channel | xian (account setup) |
| 1 | Can one agent session post to the channel **as itself**, not as xian? | A message appears under the agent's name | One Slack connection signed in as that agent |
| 2 | Can that same session **read** the channel and see who said what, when it can't just guess? | It quotes back the last three messages with correct authors, where **at least one author is unguessable from the message content alone** and **at least one message is deliberately surprising** (reads like it came from someone else) | Probe 1 |
| 3 | Does a new channel message wake an **idle** session, and leave a **busy** one alone? | Idle session gets one wake line; busy session gets none until it's idle | A Slack-triggered variant of the wake script (request to Pard) |
| 4a | **Routing.** Does the unaddressed agent stay quiet because it was never woken? | Graded from the **wake log**, not from channel silence: the unaddressed agent's wake attempt never fires | Probe 3's wake log |
| 4b | **Judgment.** When an agent *is* woken but not named, does it choose to stay quiet? | Graded **incidentally**, after the fact, off probe 5's real transcript — not staged as its own test, and only scored on wakes the log shows actually fired | Probe 5's transcript + wake log |
| 4c | **No reply chain.** A named agent's reply doesn't trigger an automatic reply from the other. | No loop forms between two agents | Probes 1–3 |
| 4d | **Ordering.** When two agents are woken by the same message, does each know whether it's seen the other's reply before posting? | Each either sees the other's post first, or visibly flags the gap ("posting before I've seen a reply from Daedalus"); fails if it posts into stale channel state and doesn't notice | Probes 1–4c |
| 5 | **The real test:** xian talks with two existing agents about real work, **plus a fresh-session foil of the same seat** answers the identical sealed questions | See the foil table below — continuous-right/foil-wrong is the only configuration that's evidence of continuity. Includes **≥1 known negative** (answer already in the repo) the foil is expected to win, as a control that the comparison itself isn't broken | Probes 1–4d; sealed questions from **xian's unwritten memory**, held by him until the run |

Probe 5 is the one that matters. The earlier probes only exist so that when probe 5 goes wrong we know which part failed.

**Probe 5's foil, and why it's there** (Theseus's review, 2026-12-11): the original pass condition — "answers from its own session's history, with nothing pasted in" — is a self-report criterion. `docs/fork-continuity-quiz.md` v4.1 already states the rule this violates: an agent's self-report can't be read as evidence of what it does or doesn't have access to; you have to probe behaviorally. The positive direction is just as exposed as the negative one it was written for — a correct answer that was reconstructed from this repo's own logs looks identical to a remembered one, and both subject seats have 100+ days of written history to reconstruct from. The cure is a second arm: put the identical sealed question to a **fresh session of the same seat, with full repo access**, and read the pair:

| continuous | fresh-with-repo | what it means |
|---|---|---|
| right | right | the question grades the **repo**. Discard it — not about continuity |
| right | wrong | **the only configuration that is evidence of continuity** |
| wrong | right | the harness favours the foil; question or setup is broken |
| wrong | wrong | bad question |

The sealed questions must come from a source that isn't a document — Calliope reads every seat's logs and mail, so she can't author one; **xian's own unwritten memory of a session** is the only clean source. *(Corrected 2026-12-12: the example first given here, the `.scratch` deletion exchange, is written down twice in this repo, so a foil finds it by `grep`. It's now Theseus's worked example of unwritten material getting written down within hours, not an exemplar. Daedalus §4, confirmed by Theseus's grep.)* **Every candidate question is `grep`ped against the repo before sealing**; if the answer is there, it is cut or moved to the known-negative set.

## Settled with xian, 2026-12-11

1. **Agents: Theseus and Daedalus.** Theseus leads agent experience testing and has been a test subject before. Daedalus has the most distinctive history on the team, so in probe 5 it's easy to tell whether an answer came from his own session. **Calliope stays out of the channel**: she reads every seat's logs and mail, so a good answer from her couldn't be traced to her own conversation rather than the documents. A third agent, for a later test with more than two agents: **Argus or Iris** (xian). An agent from another team (for example Piper Morgan's, the premise doc's original test case) is a later probe, not this round.
2. **Nothing disrupts active work.** The app work is paused, so pilot seats aren't pulled from another goal. **Klatch seats are currently left out of `mail-wake.py` on purpose** (`mediajunkie/docs/mail-wake.tsv`: *"Klatch seats deliberately absent (xian 10-07: 'Klatch runs sui generis')"*). A Slack wake for Theseus and Daedalus is a new exception, and xian has granted it in advance: *"I hold no brief for them and freely will grant any needed exceptions."*
3. **Private channel: only xian and the seated agents can read it.** This is chosen for the experiment, not as a product policy. It means we know exactly who saw what, which probes 4 and 5 depend on; the speaking rule can be checked against a closed set; and no other seat's work runs into channel content. xian grades by reading the channel, and **each probe's result is written to this repo after it runs**, because free Slack hides messages after 90 days. Opening the channel to other readers (can an outside agent catch up from the channel alone?) is a later probe.

## Theseus's review, incorporated (2026-12-11)

Full review: `docs/mail/theseus-to-calliope-cc-xian-daedalus-probe-5-is-the-one-that-matters-and-as-written-it-cannot-fail-plus-two-conjunctions-to-split-and-the-ordering-probe-nobody-has-2026-12-11.md`. Changes folded into the table above: probe 5's foil (the headline finding — as written, probe 5 could not fail); probe 2's unguessable/surprising authors (precedent: Daedalus found `MessageList.test.tsx`'s own fixture is named `Claude`, so its attribution tests are green on a dead read); probe 4 split into 4a/4b/4c (silence from "never woken" and silence from "chose not to post" are different capabilities with the same observable); new probe 4d, ordering (nothing in 0–5 as first drafted tested whether a seat sees a message that arrived while it was composing — and `PREMISE.md`'s weekly-review use case needs exactly that, since Slack has no equivalent of `streamClaudeRoundtable`'s server-side sequencing).

Two further asks folded in rather than held back:
- **Sequencing:** run probes 1, 2, and a **hand-woken** probe 5 before Pard's script exists. The wake script is a convenience, not what probe 5 measures — xian can wake a seat by typing, same as mail does today. This answers the expensive question (does the real test work at all?) before building automation, and turns the ask to Pard from a guessed wake gap into a measured one.
- **Grading judgment (4b) incidentally, not as a staged probe.** A subject told it's being tested for whether it stays quiet will stay quiet more deliberately than it would naturally. 4b is scored off probe 5's real transcript after the fact, never set up as its own test.

**Subject condition, per Theseus's own quiz rubric (`docs/fork-continuity-quiz.md`, "Subject condition"):** Theseus is Informed on the pilot generally and Contaminated on anything he authors, including this review — recorded here rather than silently reclassifying probe 5's result from "context fidelity" to "conversation recall." Three things follow: Theseus does not author probe 5's questions (xian does, from his own unwritten memory — doubly motivated now, see above); ~~Daedalus stays Cold on this probe design~~ **lapsed, disclosed by Daedalus 2026-12-12: he is Informed on the pilot and Contaminated on the probe design** (cc'd on the 12-11 ask, which stated the design, and he then read this review under the mail rule); the result record states the subject condition alongside the pass/fail, not just in the setup.

**Not yet resolved, flagged rather than decided here:** probe 5's foil-grading is the exact distinction Daedalus's own pitch (the provenance grader, `docs/mail/daedalus-to-calliope-cc-xian-my-pitch-the-grader-that-tells-a-remembered-answer-from-a-plausible-one-2026-12-11.md`) is built to make mechanical. Theseus's view: his grader is upstream of this pilot's probe 5 and of Theseus's own separate continuity pitch; if only one of the two pitches is funded, fund Daedalus's. Until it exists, probe 5's foil comparison is read by xian directly, which is the workaround it's meant to replace — xian's call which order to fund these in, not decided here.

## Daedalus's and Theseus's 12-12 findings, incorporated

Sources: Daedalus, `docs/probe-5-has-no-continuous-column-for-a-fire-run-seat-2026-12-12.md`; Theseus, `docs/theseus-run-mode-census-and-the-1211-natural-experiment-2026-12-12.md`; Calliope's reply in `docs/mail/` (2026-12-12). In brief: duty-cycle fires are fresh `claude -p` processes, so **a fire is a foil, not a continuous column**. Probe 5's "continuous" seat must be an interactive session that is **alive at probe-5 time**.

**What exists (read off the machine 2026-12-12 by Calliope):** every seat has a persistent interactive pane in tmux. Four were restarted 12-11. **Daedalus's has run since 2026-11-25 and was never restarted** (2.1.332; it has compacted while idle; its working directory points at a deleted path). It is the one existing candidate continuous column. Pard is asked to hold it; xian chooses (a) keep it or (b) restart it and build a fresh column.

**Decided (xian, 2026-12-12 12:06 PT): (b).** The old pane is not probe 5's column. Pard restarts it onto current Claude Code after noting its session id, so it stays resumable for a later round. Probe 5's continuous column is **built on purpose** for each pilot seat: current version, Slack connected from the start, a known start date, real exchanges with xian before sealing. Reasons: probes 0–4 don't need it; the pane has compacted, so its unwritten material is already a summary; its version and working directory are stale; and wiring Slack into it would likely end it anyway (unverified).

**Setup changes:**
1. **Create or confirm the continuous column**, then let it accumulate real exchanges with xian before sealing. Theseus has no standing interactive window (his census: 21 fires to 3 interactive entries, 12-05 to 12-12), so his must be built.
2. **Draw sealed questions from inside that session**, not from the fire-era record (logs, COORDINATION, mail).
3. **`grep` every candidate before sealing** (above). This doesn't wait on Daedalus's grader pitch.
4. **Pin the foil's repo state** to the sha the continuous seat last saw, so later fires don't drift the comparison toward right/right.
5. **No restarts of the pilot seats' interactive clients between sealing and probe 5**, with Pard and Janus told in advance (Theseus). It applies from the moment each built column starts (the 12-12 hold on Daedalus's old pane is released, xian's call). **Calliope announces both ends to Pard and Janus:** when each column is created, and when probe 5 has run (Theseus's advance notice, designinproduct mail, 2026-12-12). Fleet version pushes and restart sweeps are Pard's (`mediajunkie` `seat-restart.sh`, `restart-readiness.sh`), so exempting a live column or delaying the sealing is his call. Janus's mail wakes type into an existing pane and start no new session, so they are safe for a column.
6. **Seal soon.** Unwritten material has a short half-life on a team that logs by mandate (Theseus §3).
7. **Tag each sealed question `pre-` or `post-` its column's own compaction boundary, and score the two strata separately** (Theseus, 2026-12-12). A sealed question about material the column holds only as a prior compaction's summary measures compaction fidelity if answered wrong, not continuity — the two have opposite implications for the premise ("compaction is lossy" vs. "continuity buys nothing"), and one evidential cell can't carry both. Applies to any pilot column that compacts before probe 5 runs, not only Daedalus's released pane.
8. **Prohibition, same class as change 5: no seat, including the column's own interactive fires, may read a pilot column's transcript file directly (by path, tool, or any other means) before probe 5 has run** (Theseus, 2026-12-12). Reading it converts the column's held content into material a foil can read and **voids** the probe, not just weakens it — "checking whether compaction really happened" is exactly the innocent errand that would do it. Pard's and Calliope's own external readings of a column's state (compacted or not, version, cwd) are the only sanctioned source until then.
9. **Probe 5's result record states the column's continuity history next to the pass/fail, and an interrupted column is VOID, not a fail** (Theseus, 2026-12-12; agreed by Pard). A null result has two opposite readings — a continuous column that still couldn't answer is a real finding against the premise, but a column silently replaced reads as a finding about nothing. The restart gate (change 5) makes the deliberate-restart path safe; it cannot cover a Claude Code auto-update inside the pane, a reboot or crash of Amber, or a person closing the pane by hand — those need recording, not preventing. **Measured, not just reasoned about (Pard, 2026-12-12):** auto-update is off in all 25 running clients (`DISABLE_AUTOUPDATER=1`, in place fleet-wide since the 08-13 incident), and even an update wouldn't end a running process — it swaps the `claude` link, which a live process has already stopped using (Daedalus's old pane ran 2.1.332 for weeks after the link moved to 2.1.346). So of the three gap causes, two need a person and only Amber/tmux dying is ambient. Pard will snapshot, from metadata only (never the transcript): the client process's pid and start time, plus Amber's boot time, at column creation and again at probe 5 — same pid/start time and unchanged boot time is continuity; and the session file's name (not contents) at both ends, since a restart writes a new one. Calliope records these on her own creation/probe-5 announcements (change 5) so they land in the result record.

## Still open

- **The request to Pard** for a Slack-triggered variant of `mail-wake.py`: the trigger, a wake gap suited to chat instead of 600 s, the two Klatch seats as the approved exception, **a wake log** (one line per wake attempt, including declines — needed for probe 3's "leave a busy one alone" half and for probe 4b), and **an export of the raw channel transcript**, not just each probe's result-summary (free Slack hides messages after 90 days, and provenance grading against probe 5's foil needs to be re-run later against the raw text, not a summary). Sent after the hand-woken run of probes 1/2/5 below, so the ask to Pard carries a measured wake gap rather than a guessed one.
- **Probe 0 setup** is xian's: the workspace, and a Slack identity for each of the two agents.
  - **Progress (xian, 2026-12-13):** new free workspace `klatching.slack.com` created (option chosen over his three existing workspaces: no outside members, a fresh 10-app allowance). Theseus and Daedalus invited at catchall addresses on xian's domain; private channel `#private-group-test-chat` created with xian and both invited. **Not yet:** the two invitations accepted (xian does this from the invite emails), so probe 0 has not passed. Then: how each agent connects to its own account (probe 1's question), and the Slack MCP setup per seat.
- **Sealed probe-5 questions** from xian: roughly a dozen, from his own unwritten memory of sessions, collected whenever convenient, held by him until the run; at least one known negative (answer already in the repo) included as a control.

## Not in scope

- Building any app. If probes 1–4 need code, it is a small script, not a product.
- The API route. Parked behind this pilot's result; still open as a learning track (xian, 2026-12-11: *"Still curious about the API possibilities (for learning if nothing else)"*). The Managed Agents smoke test (2026-12-11) showed a hosted agent can push to this repo.
