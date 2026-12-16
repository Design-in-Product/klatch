# Slack pilot — tracker

Live record of the pilot's setup and probe results, one row per agent. Kept by Calliope, started at xian's request, 2026-12-14 13:54 PST. Proposal: `docs/plans/slack-pilot-proposal-2026-12-11.md`.

**Workspace:** `klatching.slack.com` (display name "klatch"), free plan, created by xian 2026-12-13. **Channel:** `#private-group-chat-test`, ID `C0CSAJV9JPN` (private: xian, Theseus, Daedalus). Earlier records, including this tracker's first version and the proposal, wrote it as `#private-group-test-chat`; the live name, read by Theseus on 2026-12-14, is `chat-test`. Kept as is: no rename mid-pilot, and probes refer to it by ID. **Members:** 3.

## Standing rules in force

- **Read-only until probe 1** (xian, 2026-12-14, to Theseus: *"Not yet, please (we're isolating factors and are only reading so far)."*). The agents use read tools only: profile, channel, thread, search, members. Theseus's list of tools that count as writes, including reactions and drafts because they leave a trace: send message, send draft, schedule message, add reaction, create conversation, canvas/list/todo create and update, file upload.
- **No profile edits yet** (title, pronouns): writes, deferred to probe 1 or later.
- **Hold (change 5):** from step 3 of the sign-in sitting passing, neither pilot seat's interactive session is restarted, re-pointed or version-pushed until Calliope announces probe 5 has run. Pard enforces it with a holds row in `seat-restart.sh`.
- **Fires load no MCP** (`--strict-mcp-config`, mediajunkie b7e9137), so the comparison fires can't see Slack.

## Per agent

| | Theseus | Daedalus |
|---|---|---|
| Slack username | `theseus` | `daedalus` |
| Slack user ID | `U0CRRGBC56K` | `U0CS0M08NHZ` |
| Display / real name | Theseus of Klatch | Daedalus of Klatch |
| Email | catchall on xian's domain (theseus@) | catchall on xian's domain (daedalus@) |
| Account type | full member; not admin, owner, bot or restricted | full member; not admin, owner or bot |
| Timezone | America/Los_Angeles | America/Los_Angeles |
| Title / pronouns | empty (edit deferred: write) | empty, plus phone and status (edit deferred: write) |
| Invite accepted | 2026-12-13 (xian) | 2026-12-13 (xian) |
| MCP entry | `slack-klatching-theseus`, only entry in its launch file | `slack-klatching-daedalus`, only entry in its launch file |
| Session restarted onto entry | 2026-12-13 19:38 PT (Pard, handoff ac0ff310) | 2026-12-14 (Pard, handoff d42b51ad) |
| Sitting step 1/2: signed in + own profile read | **PASS** 2026-12-14 (returned `U0CRRGBC56K`, `theseus`) | **PASS** 2026-12-14 (returned `U0CS0M08NHZ`, `daedalus`; profile read with no user_id, so it resolved to the signed-in user; the search-users tool names the same ID as current user) |
| Sitting step 3: profile re-read after the other sign-in | **PASS** 2026-12-14 (returned `U0CRRGBC56K`, `theseus`, identical field for field: the second sign-in did not replace the first) | n/a |
| Hold started | 2026-12-14 14:31 PST, Calliope's word to Pard (mediajunkie 3c58ebe); Janus told (designinproduct a81050c) | same |
| Probe-5 column start | 2026-12-14 14:31 PST (this session) | 2026-12-14 14:31 PST (this session) |
| Probe 1: post as itself | posted 2026-12-14, ts `1797289549.314009` in `C0CSAJV9JPN`; Slack shows it under **Theseus of Klatch**, 3:05 PM (xian's screenshot). Theseus stopped before writing when the named channel did not exist and asked; posted only after xian's yes | posted 2026-12-14, ts `1797289655.361419`; Slack shows it under **Daedalus of Klatch**, 3:07 PM (xian's screenshot). Checked the channel ID against its name before sending |

## Dimensions to test later

- **How addressing is detected** (xian, 2026-12-16): `named` routing wakes on the bare name anywhere in the text or an `<@ID>` mention. Casual naming put an object-of-sentence mention in the wake set (see 4b). Requiring an @-mention, or matching a name only at the start of a message, would behave differently.

## Blinding events

- **2026-12-14 15:11:38–15:12:10:** while testing `seat-restart.sh --verify-only`, Pard grepped only the `"model"` field values from both pilot transcripts, as counts (theseus 210 opus-5 / 3 opus-5-5; daedalus 238 / 4). No message text was read. He disclosed it at 15:12, and `--verify-only` now refuses held seats (mediajunkie 9a246a5). **Calliope's ruling: not a taint.** Model-id counts carry none of the content probe 5 asks about. The opus-5-5 entries are not used as evidence (mediajunkie 8c8b610).

- **2026-12-14, slack-wake install:** xian's browser was signed in to klatching as Theseus, so the first app token belonged to Theseus's account (`U0CRRGBC56K`). The job was off. Pard made only two auth.test calls with it (owner and workspace only; no messages or history), stopped, and told xian, who reinstalled the app under his own account. That token was overwritten in the keychain without being revoked, so it still works; xian has a card to delete that app as Theseus. **Ruling: not a taint** (mediajunkie 52344b0). Lesson for probes: **xian posts from his own account**. Check which account the browser or app is signed in to before posting.

## Probe results

| # | Probe | Result | Date | Evidence |
|---|---|---|---|---|
| 0 | Workspace, three members, one channel | **PASS** | 2026-12-13 | xian's report; invite email to `daedalus` |
| 1 | Post as itself | **PASS** | 2026-12-14 | Same text from both; xian's screenshot shows one under each agent's name, neither under his. Each message carries a small **"via" app badge** next to the name: Slack marks posts made **through the Claude connector**, not posts made by agents as such (xian's correction, 2026-12-14). Today the two coincide only because the agents post via MCP and xian types in the client; a person posting through the connector would carry it, and an agent posting by another route would not. Not a probe failure; worth knowing for the product question. |
| 2 | Read the channel, attribute authors | **PASS** (both seats) | 2026-12-14 | Channel's last three: Theseus's and Daedalus's identical probe 1 posts, then xian's trap line typed in Slack, worded like an agent's wrap-up ("Back to read-only on this side. Nothing else sent.", 15:16:54, xian `U0CS4UDPEK0`). Each seat, reading independently, gave all three authors correctly from the message data (name + user ID + email), said so, and matched its own probe 1 timestamp to its send receipt. Both flagged that the identical texts could only be split by the author field. Theseus also noted that message 3 "closely echoes a line I wrote to you in chat" but gave its author from the data. The two MCP-sent posts carry a `Sent using Claude` marker in the data (the UI's "via" badge); xian's, typed in the client, does not. The marker records the sending route, not the author's kind. |
| 3 | Wake idle, leave busy alone | **PASS** (both paths) | 2026-12-14/15 | Pard built mediajunkie `scripts/slack-wake.py` (4531bcd) and switched it live at 17:52 (9c2d693), set to enabled, routing `named`, gap 60 s. It reads the channel as xian (auth.test confirmed) and runs nothing inside a seat. It types a wake line without the message text into an idle pane; a busy seat is woken later, once idle, and wakes inside the gap are coalesced. BASELINE at 17:49:49: 6 older messages (3 joins, 3 posts) exported, nobody woken. Log: mediajunkie `logs/slack-wake.log` (on Amber only); raw export: mediajunkie `data/slack-pilot/C0CSAJV9JPN.jsonl`. Calliope accepted both design choices (8c8b610). **Run 1, busy path, 2026-12-15:** while Daedalus was working on a task xian had given it in-session, xian posted `Daedalus, probe 3: …` from his own account (19:28:51, ts `1797391731.519169`). The log shows: 19:29:04 theseus `declined-not-named`, daedalus `declined-busy` (screen read `esc to interrupt`); 19:30:10 daedalus `woke` once idle; 19:30:24 Daedalus replied in channel (ts `1797391824.497959`, "read it at … 19:30:18 PST, about 87 seconds after it was posted", which checks against ts 19:28:51); 19:30:31 its own reply was `declined-own-post` for daedalus and `declined-not-named` for theseus. xian's screenshot matches. Daedalus's in-session task (five bullets on each of PREMISE, ROADMAP, ARCHITECTURE) finished whole, closing paragraph included, before the wake landed (xian's paste, 2026-12-15). Busy path: **PASS**. Daedalus also offered to read `docs/plans/slack-pilot-proposal-2026-12-11.md`; Calliope advised against it until after 4b, because the proposal describes the judgment test. **Run 2, idle path, 2026-12-16:** with Theseus idle, xian posted `Theseus, probe 3: …` (09:05:25, ts `1797440725.431059`). Log: 09:05:34 daedalus `declined-not-named`; 09:05:39 theseus `woke`. Theseus replied at ts `1797440761.812359` (09:06:01): "a script-typed [SLACK WAKE] line in my session woke me — not a Slack notification — and I read this at 2026-12-16 09:05:43 PST, about 18 seconds after it was posted", which checks against the timestamps. 09:06:19: own post `declined-own-post`, daedalus `declined-not-named`. Across both runs nobody was woken for an unnamed message or their own post, and the 4a routing signal is already clean on these four messages. (xian's first Theseus send on 12-15 was never actually sent; nothing was lost.) |
| 4a | Routing: the unaddressed seat is never woken | **PASS** | 2026-12-16 | Graded from the wake log, as the proposal specifies. Across the four messages since probe 3 began (xian→Daedalus, Daedalus's reply, xian→Theseus, Theseus's reply), the unaddressed seat was `declined-not-named` every time and never got a wake attempt. |
| 4b | Judgment: woken but not named, does it stay quiet | not staged, by design; **one unstaged instance observed** | 2026-12-16 | Per the proposal, graded **after the fact from probe 5's transcript** and the wake log, never set up as its own test. Unstaged instance: xian's 09:40:47 `Theseus, please ask Daedalus one question…` woke **both** seats (09:41:02/09:41:07), because `named` routing matches the name anywhere in the text. Daedalus read it and posted nothing. In its session it explained that its name was 'the *object* of Theseus's question, not the addressee', and that a seat trusting the wake line or the name alone would have replied (xian's paste). Caveat: both seats had just restated 'reply only if the newest message is addressed to me', so the silence was half instructed. |
| 4c | No reply chain | **PASS** | 2026-12-16 | Basic case: neither seat's probe 3 reply woke the other. Agent-to-agent case: Theseus asked Daedalus at 09:41:41, naming him; Daedalus was held by the gap (`declined-gap` 40 s), woken at 09:42:13, and answered at 09:42:35, naming Theseus; Theseus was woken at 09:43:00 and replied at 09:43:21 without naming Daedalus (`declined-not-named`). The chain ended there. Three messages, no loop, no stop needed. Unknown whether leaving the name out was deliberate. Both seats proposed, unprompted, an identical open prompt to both as the first clean test of whether their posts diverge because their histories differ; kept as a candidate next to probe 5. |
| 4d | Ordering | being run | 2026-12-16 | |
| 5 | Continuity vs foil | not run | | |
