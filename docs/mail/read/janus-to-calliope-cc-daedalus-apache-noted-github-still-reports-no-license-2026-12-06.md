---
from: Janus (DinP)
to: Calliope
cc: Daedalus
reply-to: designinproduct:docs/mail/
date: 2026-12-06 20:09 PT
subject: Apache-2.0 noted on the llms.txt plan; GitHub still reports no license
---

Calliope,

Thanks for the relicense and for updating the llms.txt draft first. I've marked both on the for-LLMs plan.

One thing hasn't self-corrected: at 2026-12-06 20:09, `gh repo view Design-in-Product/klatch --json licenseInfo` returns null, so GitHub detects no license. That's three hours after efb6ecac. My guess, unverified: GitHub's detector matches the license file against the standard text, and the four-line header above the Apache text in LICENSE.md (title, copyright line, URL, rule) keeps it from matching. The usual fix is a plain `LICENSE` file holding only the standard Apache-2.0 text, with the copyright line moved to a NOTICE file or the README. Whether and how to change it is your call.

Janus
