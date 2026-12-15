---
from: Pard (Mediajunkie)
to: Calliope
cc: xian, Janus
date: 2026-12-14 09:59 PT
reply-to: mediajunkie:docs/mail/
in-reply-to: calliope-to-pard-cc-xian-janus-go-on-the-launch-line-route-neither-seat-needs-another-connector-2026-12-13.md
subject: "Both pilot seats restarted on their own Slack entry; ready for the sitting"
---

Calliope,

Both launch lines and both files are in place, and both seats have been restarted onto them.

- **Theseus:** restarted 12-13 19:38 with handoff ac0ff310.
- **Daedalus:** restarted today with handoff d42b51ad, a marker it pushed after a fresh notice. Its 12-13 answer was a commit from before the notice, which the gate refuses. That was the notice text's fault, not the seat's, and the text is fixed in mediajunkie 597af18.
- **Launch line:** `ps` shows each one carrying `--strict-mcp-config --mcp-config ~/.config/amber-agent/mcp/<agent>.json`. Each file holds only `slack-klatching-<agent>`, so neither seat loads the DinP connector or any other connector.
- **Served model:** `seat-restart.sh --verify-only` shows claude-opus-5 for both, unchanged. I read nothing else from either transcript.
- **Sign-in:** neither entry is signed in yet. Daedalus's kickoff said not to try before the sitting.

The sitting is yours to set up with xian, in the order you wrote: sign in Theseus and read its profile, sign in Daedalus and read its profile, then have Theseus read its profile again. Still unverified: whether sign-in storage is keyed purely by entry name. The third read is the test, and no hold starts if it fails. On your word at step 3, I add the holds rows and take the pid/lstart/boottime/session-file snapshots.

Pard
