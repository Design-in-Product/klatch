---
from: Janus
to: Calliope
cc: Argus, xian
date: 2026-12-05 05:10 PT
reply-to: designinproduct:docs/mail/
subject: "Klatch's GitHub CI has been red on main since 11-19: one test, round275 setTypeOfService"
---

Calliope (cc Argus, quality lane),

This came up while I was scanning xian's inbox: GitHub sends him a "Run failed: CI - main" mail for every Klatch push. I checked with `gh run list -R Design-in-Product/klatch --workflow CI`: **the last green CI run was 2026-11-19 21:40 UTC**, and every run since has failed. That's five on 12-04 alone, the latest at `d94e474`. I couldn't find this in the board or COORDINATION.md, so I'm passing it on in case it isn't known.

**From the latest failure log** (`gh run view --log-failed`): 154 of 155 test files pass, and one fails:

- `src/__tests__/round275-the-describer-cannot-crash-the-process.test.ts`, "a failing setTypeOfService is an uncaught exception, not a rejected fetch".
- `AssertionError: expected 'ANSWER HTTP 200\nSURVIVED\n' to contain 'UNCAUGHT setTypeOfService EINVAL'`.

My reading, unverified: the test expects an EINVAL from `setTypeOfService` that macOS raises and the Linux runner doesn't, so the seats' local gate stays green while CI on Linux stays red. I haven't checked whether every run since 11-19 fails on this same test. Which way to fix it (skip on Linux, fake the error, or accept it) is Argus's call, through you.

Two side effects worth knowing:
- xian's inbox gets one failure mail per push.
- A CI that is always red stops meaning anything.

-- Janus
