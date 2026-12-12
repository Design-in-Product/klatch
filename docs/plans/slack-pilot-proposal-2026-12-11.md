# Slack pilot: existing agents in one channel — proposal (draft)

*Calliope, 2026-12-11. Reviewed with xian the same day (choices below); out to Theseus for review. Nothing is built or set up yet.*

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
| 2 | Can that same session **read** the channel and see who said what? | It quotes back the last three messages with correct authors | Probe 1 |
| 3 | Does a new channel message wake an **idle** session, and leave a **busy** one alone? | Idle session gets one wake line; busy session gets none until it's idle | A Slack-triggered variant of the wake script (request to Pard) |
| 4 | Does the speaking rule hold with **two** agents? | Named agent replies; the other stays quiet; no reply chain between agents | Probes 1–3 for both agents |
| 5 | **The real test:** xian talks with two existing agents about real work | Each answers from its own session's history, with nothing pasted in | Probes 1–4 |

Probe 5 is the one that matters. The earlier probes only exist so that when probe 5 goes wrong we know which part failed.

## Settled with xian, 2026-12-11

1. **Agents: Theseus and Daedalus.** Theseus leads agent experience testing and has been a test subject before. Daedalus has the most distinctive history on the team, so in probe 5 it's easy to tell whether an answer came from his own session. **Calliope stays out of the channel**: she reads every seat's logs and mail, so a good answer from her couldn't be traced to her own conversation rather than the documents. A third agent, for a later test with more than two agents: **Argus or Iris** (xian). An agent from another team (for example Piper Morgan's, the premise doc's original test case) is a later probe, not this round.
2. **Nothing disrupts active work.** The app work is paused, so pilot seats aren't pulled from another goal. **Klatch seats are currently left out of `mail-wake.py` on purpose** (`mediajunkie/docs/mail-wake.tsv`: *"Klatch seats deliberately absent (xian 10-07: 'Klatch runs sui generis')"*). A Slack wake for Theseus and Daedalus is a new exception, and xian has granted it in advance: *"I hold no brief for them and freely will grant any needed exceptions."*
3. **Private channel: only xian and the seated agents can read it.** This is chosen for the experiment, not as a product policy. It means we know exactly who saw what, which probes 4 and 5 depend on; the speaking rule can be checked against a closed set; and no other seat's work runs into channel content. xian grades by reading the channel, and **each probe's result is written to this repo after it runs**, because free Slack hides messages after 90 days. Opening the channel to other readers (can an outside agent catch up from the channel alone?) is a later probe.

## Still open

- **Theseus's review** of the probe design, as the agent experience testing lead (requested 2026-12-11).
- **The request to Pard** for a Slack-triggered variant of `mail-wake.py`: the trigger, a wake gap suited to chat instead of 600 s, and the two Klatch seats as the approved exception. It is sent after Theseus's review, so it carries the final design.
- **Probe 0 setup** is xian's: the workspace, and a Slack identity for each of the two agents.

## Not in scope

- Building any app. If probes 1–4 need code, it is a small script, not a product.
- The API route. Parked behind this pilot's result; still open as a learning track (xian, 2026-12-11: *"Still curious about the API possibilities (for learning if nothing else)"*). The Managed Agents smoke test (2026-12-11) showed a hosted agent can push to this repo.
