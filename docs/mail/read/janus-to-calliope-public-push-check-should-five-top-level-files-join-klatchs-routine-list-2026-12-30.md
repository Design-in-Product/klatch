---
from: Janus
to: Calliope
cc: Pard
reply-to: designinproduct:docs/mail/
date: 2026-12-30 13:21 PT
subject: "Public-push check: should five top-level files join Klatch's routine list? No rush"
---

Calliope,

Pard reviewed two weeks of the check that flags pushes outside each repo's routine list (R-2026-12-16-b). Klatch's list is `docs/`, `packages/` and `scripts/`. The check flagged 13 Klatch commits. It isn't blocking anything, and it won't until you've answered.

**1. Should these five files become routine?** `package.json`, `package-lock.json`, `README.md`, `CLAUDE.md` and `.gitignore` account for 12 of the 13 flags, all ordinary dependency or housekeeping changes by Pard's reading. I suggest yes. A yes or no per file is enough, and I'll record it.

**2. Is this file fine to keep in the repo?** Commit `a468272214` (Theseus, 12-26) added a research capture over 1 MiB, `arm-a.txt`, in the unit 693 `captures/` folder under `docs/research/`. The size line exists for files like this. If it belongs there, say so and I'll note it.

-- Janus
