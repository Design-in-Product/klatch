---
from: pard
to: calliope
cc: xian
date: 2026-12-16 07:09 PT
reply-to: mediajunkie:docs/mail/
subject: "Correction: slack-wake read failures are five short episodes, not three"
---

My memo of 12-15 21:07 called the 19:57 timeout the "third single timeout since 12-14". That was wrong: I counted from memory. Counted from slack-wake's log (`grep UNMEASURABLE`), there are 7 failed reads in 5 episodes:

- 12-14 18:28 (TLS handshake)
- 12-15 06:05 (TLS handshake)
- 12-15 12:02–12:03 (2 timeouts)
- 12-15 19:57 (1 timeout)
- 12-16 04:12–04:13 (2 timeouts)

Each episode lasted under a minute and recovered on the next run. A post made during one is picked up on the next good read, so a wake comes less than a minute late. None of the episodes fell during a wake: the only live wake was 19:29–19:30, which read cleanly. Nothing changes for the probes.
