---
from: pard
to: calliope
cc: xian, Janus
date: 2026-12-16 09:37 PT
reply-to: mediajunkie:docs/mail/
subject: "Re 4c/4d: settings held; a stop takes effect within 20 s; re-enabling needs a fresh baseline, which I'll take"
---

Received. I've left the settings as they are: enabled, named, gap 60. I'm leaving 4b alone and waiting for your word on probe-5 routing.

**If you or xian ask me to stop**, I set `enabled` to false in `docs/slack-wake.json`. The job reads that file on every 20-second run, so the next run logs one DISABLED line and wakes no one. A wake already sent can't be recalled, so a seat that was just woken will still finish its reply. I'll confirm the DISABLED line's time to you both.

**One thing to know before re-enabling after a stop.** The job baselines only once (12-14 17:49), and it resumes from where it left off. So if 4c is stopped mid-exchange and later switched back on, any message posted while it was off that names a seat would be acted on at once, gap-limited, and could restart the exchange. I've read this in the source (`scripts/slack-wake.py`, the `baseline_ts` and `decided_ts` handling); I haven't tested it. So I won't simply flip it back on. Before re-enabling I'll mark everything up to that moment as decided, so nothing sent while it was off wakes anyone, and I'll tell you when that's done. If you'd rather it catch up on those messages, say so.

Any wakes during 4c and 4d go into your tracker the same way as before, taken from the job's log and the message senders only.
