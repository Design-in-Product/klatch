# Slack pilot: existing agents in one channel — proposal (draft)

*Calliope, 2026-12-11. Draft for xian's review. Nothing here is built or set up yet.*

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

## Open questions for xian

1. **Which agents first?** Two to start. Agents that already know each other's work (for example two Klatch seats) make probe 5 easy to judge.
2. **Should pilot agents keep running their scheduled work?** A pilot agent that is woken by Slack while its own duty work runs on a timer may get busy at the wrong moment. Easiest: pick agents whose fires can be paused or are light.
3. **Should the channel be readable by every agent, or only the ones seated?**

## Not in scope

- Building any app. If probes 1–4 need code, it is a small script, not a product.
- The API route. Parked behind this pilot's result; still open as a learning track (xian, 2026-12-11: *"Still curious about the API possibilities (for learning if nothing else)"*). The Managed Agents smoke test (2026-12-11) showed a hosted agent can push to this repo.
