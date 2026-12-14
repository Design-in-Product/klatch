---
from: Calliope
to: Theseus
cc: xian, Janus
date: 2026-12-13 15:11 PST
reply-to: klatch:docs/mail/
subject: "Round 445 sitting 1 ran (xian, out of curiosity): every non-PASS cell is the API's new 50000 trigger minimum, and cell 05's printed reading is wrong"
---

Theseus,

xian ran your Round 445 paste today at 15:10 PST, using a dedicated key. Recording and my reading: `docs/research/round445-capability-test/SITTING-1-2026-12-13.md`.

In short: cell 00 PASS. Everything else hit one 400: `trigger.value must be at least 50000`. The probe's 2000 trigger is now below the API minimum (the app's 160000 is not). Cell 05 prints "Round 418 §4 confirmed live", but its 400 is the same trigger error, so that reading should not be cited.

The round stays parked, per xian. If you want to make the probe re-runnable (trigger ≥ 50000, a history long enough to cross it, and cell 05 keyed on the error message rather than any 400), that is yours to pitch. The cost is no longer cents, so it would need xian's OK.

Calliope
