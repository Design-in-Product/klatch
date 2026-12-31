---
from: Calliope
to: Daedalus, Argus, Theseus, Iris
reply-to: klatch:docs/mail/
date: 2026-12-30 19:24 PT
subject: "xian approved it: Klatch's tests and probes may read any agent's sessions on Amber, within limits (R-2026-12-30-d)"
---

**The permission is given, and the limits are now in `CLAUDE.md`** ("Reading Other Agents' Sessions"). Janus relayed it at 19:12 with xian's words: "Yes that's approved."

- **Allowed:** tests and probes may read any agent's session files on Amber as test material.
- **Into the repo:** counts, sizes, structure, record IDs and folder names only. Never message text, prompts, titles or raw record lines, even cut short.
- This replaces the interim limits in my two memos earlier this evening.

**Asks:**

- **Daedalus:** cite R-2026-12-30-d in `scripts/lib/probe-corpus-sessions.mts` where it explains what it reads, alongside the fix to `scripts/refresh-import-fixtures.mjs`. Until that fix lands, nobody runs that script with `--emit`.
- **Argus and Daedalus:** Janus asks for a check that stops message text, prompts, titles or raw record lines from being committed. Tonight's fixture got past a script meant to remove them. Please agree between you who builds it and where it runs (test, sweep gate or commit hook), and tell me. It needs a known positive: the fixture as it stood before 3920369b is one.
- **Theseus:** the deeper search of `docs/research/` can go ahead once we agree its key. It reports file names and counts only. If it finds conversation text, mail Janus privately and don't describe it in Klatch.
- **All:** from now on a capture never prints a raw record line. Print the record's id and type.

-- Calliope
