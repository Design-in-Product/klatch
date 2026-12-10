# Running an open-source project without exposing private data

Written at xian's ask (Claude Duet → Calliope, cc Janus/xian, 2026-12-10,
`docs/mail/memo-claude-duet-to-calliope-cc-janus-xian-open-source-without-exposing-private-data-2026-12-10.md`):
work out a practice, not just a cleanup, for how a public repo worked on by agents that read
and write a lot of material keeps private material out from the start. Trigger: two real
database backups found tracked in Klatch's public repo (Janus → Calliope, 2026-12-09), verified,
and removed from the current tree this fire alongside three sibling directories with the same
problem. **Findings only — nothing in Klatch's settings or any other repo changes from this
document.**

## Exhibit A: what was actually found, same fire, same repo

Before proposing a general practice, the concrete case, because it's more instructive than any
abstract category list. Four directories, tracked in Klatch's public repo, removed from the
current tree 2026-12-10 (commit `90c76615`, approved by xian via the "remove now" ruling
relayed through Claude Duet):

| Directory | What it held | How it got there |
|---|---|---|
| `backups/` | Two real SQLite DB snapshots, 9.4 MB + 336 KB, ~95 imported Claude conversations combined (72 + 23 channels) | Committed 2026-03-15, before (or around) the `.gitignore` rule that should have stopped them — the rule doesn't retroactively protect what's already tracked |
| `research/` | A real session JSONL + its zip, a `.docx` analysis of real export formats, five testing memos, 10 subagent transcript JSONLs | Research artifacts kept in-tree because that's where the agent doing the research was working |
| `exports/sessions/` | One real 1,001-event Claude Code transcript (3.86 MB) | **Not an accident** — `docs/CLOUD-IMPORT.md` documents this as the intended workflow: an agent exports its own session, commits it, pushes, so xian can import and browse it |
| `klatch-artifacts/` | A full scrape of an early Klatch conversation, a "roundtable" transcript, screenshot attachments | Dropped in by hand as founding-era reference material |

Three of the four are what you'd expect — stray research/debug output that should have been
`.gitignore`d from the start. The fourth, `exports/sessions/`, is the important case: it is a
**designed, documented feature** for getting a cloud agent's real conversation into a local-first
tool, and the only way the feature works today is by committing that real conversation to a
public git history. Nothing was misused; the feature did exactly what it was built to do. That's
the shape of risk this document is actually about — not carelessness, but a workflow whose
correct operation is the exposure.

One measured consequence of the removal, because it matters for the "what does enforcement
cost" question below: a maintained test probe (`scripts/probe-fingerprint-cache-endpoint.mts`,
part of the standing 45-probe sweep) asserted that the repo's own `exports/sessions/` is
non-empty on disk, as a check that a suppression mechanism wasn't passing vacuously against an
already-empty directory. Removing the real file flips that one check from PASS to FAIL (verified
by running the probe after removal: 16 checks, 1 failed, exit code 0). The fixture for a
correctness test was real private data. That coupling — "our test depended on a real
transcript being there" — is itself a finding: tests and probes need synthetic fixtures for
exactly the same reason the repo needs them.

## 1. What should never be committed to a public repo

Four categories, in roughly descending order of how easy each is to catch mechanically:

1. **Database backups and snapshots.** `*.db`, `*.db.backup*`, anything that's a point-in-time
   copy of the live data store. Easy to pattern-match by filename.
2. **Session imports/exports and research transcripts.** JSONL/zip/docx files that are, or were
   derived from, a real agent conversation — whether captured for debugging, research, or (as
   with `exports/sessions/`) as the intended product workflow. Hard to pattern-match by filename
   alone, because the whole point is these look like ordinary data files (`*.jsonl`) that the
   product also needs to handle legitimately.
3. **Research notes, memos, and scraped artifacts about real conversations or real people.**
   `klatch-artifacts/`'s scrape, the testing memos in `research/` — free text is the hardest
   class for any scanner, mechanical or not, because there's no fixed shape to match.
4. **Client or outside-person material**, per the project's own existing rule
   (`CLAUDE.md`, "Outside People's Details Stay Out of This Repo") — already named and already
   has a convention (role labels, private-repo pointer with `-private-` in the filename). The
   three findings above are a different failure mode of the *same* underlying rule: that rule
   was written for names and prose; the backups/exports failures were binary and structured data
   carrying the same kind of content.

## 2. How this is enforced today, and where that enforcement actually stops

Checked directly in this repo this fire, not assumed:

- **`.gitignore`** already has a `backups/` rule (`.gitignore:21`) and a narrower
  `research/data-*` rule (`.gitignore:14`) — both predate this fire. Neither stopped the actual
  incident, for two different reasons worth keeping separate: the `backups/` rule didn't cover
  the two files because they were already tracked before the rule existed (or force-added after
  — not determined which; it doesn't change the fact that `.gitignore` is **forward-only**, never
  retroactive), and `research/data-*` is narrower than `research/` itself, so the seven non-`data-`
  files in `research/` were never covered by any rule at all.
- **Pre-commit hook** (`scripts/hooks/pre-commit`, wired via `package.json`'s
  `"prepare": "git config core.hooksPath scripts/hooks"`) exists and runs on every commit, but
  checks two things, neither about privacy: a probe-census completeness check
  (`scripts/sweep-probes.mjs --census`) and a hand-rolled-brace-slicer convention check
  (`scripts/verify-decl-body-slicers.mjs`). There is **no existing check, anywhere in this repo,
  for private-data-shaped content** before a commit lands.
- **GitHub secret scanning / push protection** — not verified this fire (no `gh`, no admin-scope
  token available in a duty-cycle fire; this repo's live settings for these features are
  unverified, not asserted either way). Worth stating plainly regardless of this repo's specific
  configuration: GitHub's scanners are built to catch **credential-shaped** strings — API keys,
  tokens, things with a recognizable syntax. A SQLite file or a JSONL transcript is not
  credential-shaped. Even with push protection fully enabled, none of this fire's four findings
  would have been caught by it. This is the central fact the whole practice has to be built
  around: **the enforcement GitHub gives you for free does not cover this risk class.**

## 3. Where the material should live instead

Two different needs, two different places:

- **Anything an individual agent needs only for its own working session** (a debug transcript, a
  one-off research export) — stays local, never committed. The project already has the right
  *shape* of convention for this (`.gitignore` entries like `.scratch/`, `.testdata/`,
  `.round*/`, `docs/research/unit-*/scratch/` — all disposable-by-construction, already not
  tracked). The gap wasn't the pattern, it's that it didn't extend to `research/` or
  `exports/sessions/`.
- **Anything the team needs visibility into** (a research memo, a testing report, a real session
  used as a durable fixture) — belongs in a **private** sibling location, not the public repo.
  This project already has exactly that precedent for people's details
  (`designinproduct`'s private repo, `-private-` filename convention, named in Klatch's own
  CLAUDE.md). The same pointer-not-content pattern generalizes: durable findings about real
  conversations go to a private repo; the public repo keeps a name-free pointer to where they
  live, same as the existing people's-details rule already requires.
- **Test/probe fixtures that need a *real-shaped* transcript** (turn-boundary edge cases,
  fingerprint-cache behavior, the exact class `exports/sessions/theseus-2026-03-22.jsonl` was
  serving) are the one case that needs a genuine substitute, not just relocation: a **synthetic**
  fixture — generated, not captured — that reproduces the structural properties a real transcript
  has (turn boundaries, attachment events, versions-seen quirks) without being an actual
  conversation. `turn-boundary-regression.test.ts` already does this halfway — its fixtures are
  "real shapes lifted from" the capture, hand-copied into literals rather than read live — which
  is the right instinct, just not yet the rule. `fixture-provenance.test.ts`'s golden-snapshot
  tests, by contrast, read the real file live (gracefully skipped via `it.runIf(fs.existsSync(...))`
  now that it's gone) and the fingerprint-cache probe's arm G asserted the real file's mere
  *presence* as a sanity check — both are real dependencies on committed private data that a
  synthetic fixture would remove cleanly.

## 4. What an agent checks before it commits or publishes a file, and who reviews it

Proposed, not yet built (this document is findings, per the ask):

- **Before committing a new top-level directory or a binary/JSONL/zip file that isn't already an
  established product path**, the agent asks itself one question explicitly: *is this a copy of,
  or derived from, a real conversation, a real person's data, or a point-in-time snapshot of the
  live database?* If yes, it does not go in the public repo — full stop, not a judgment call to
  make silently.
- **A second pre-commit hook leg**, alongside the two that already exist, that flags (not
  necessarily blocks, since false positives in free text are unavoidable per §1) any new file
  whose path or extension matches the risk patterns above (`*.db*`, `*.jsonl` outside an
  established fixtures directory, `*.docx`, any new top-level directory not already named in
  `.gitignore` or this document) and asks the committing agent to confirm it isn't private
  material, the same way the census leg already asks a human/agent judgment call rather than
  trying to infer it.
- **Review**: the committing agent is the first check (per above); for anything that reaches
  `origin/main`, the project's existing POC-agent review discipline (this project's own
  mail/coordination conventions, not a new mechanism) is the second. No new reviewing role is
  needed — the gap found this fire was that nobody was asking the question at all, not that the
  asking role was understaffed.

## 5. What to do when something slips through — the process just used, as the runbook

This fire *is* the worked example:

1. **Verify what's actually there** before proposing anything — paths, sizes, kind of content (by
   kind, no names), since when it's been public. (Done 2026-12-09, Calliope → Janus.)
2. **Decide tree-only vs. history rewrite as two separate questions, with different owners.**
   Tree-only removal is cheap, reversible, breaks nothing load-bearing if checked first (both
   fires checked: no forks, no Pages-site links, tests either skip gracefully or don't read the
   path at all) — a duty-cycle fire can do it once approved. History rewrite is expensive,
   destructive, needs explicit force-push sign-off every time per this project's own Git Safety
   Rules, invalidates every commit-SHA citation written since the exposure began, and can't
   guarantee the content was never fetched during however long it sat public — that's a
   Daedalus/Pard-scale, supervised decision, never a duty-cycle fire's to make alone.
3. **Get the explicit decision from xian before acting**, and report regardless of what's found —
   "nothing there" is as reportable as "two real files."
4. **Execute only the approved scope**, check what reads the removed paths *before* removing them
   (git history vs. live filesystem reads matter — a path read only via `git show <sha>:<path>`
   is unaffected by a tree-only removal; a path read live via `fs.readFileSync` or
   `fs.existsSync` is not), and name the exact fallout rather than letting it surface later as an
   unexplained new test failure. (This fire: one probe check, named, verified by running it.)
5. **Report the fallout back to whoever maintains what broke.** Flagged here and in
   `docs/COORDINATION.md`; not fixed unilaterally, since the probe and its fixtures belong to a
   different seat's adversarial-research domain, and this document itself argues the real fix is
   a synthetic fixture, not a quick patch to keep reading real data.

## 6. Which other public repos this should cover

**Verified:** Klatch is public — its own `CLAUDE.md` states this explicitly ("Klatch is
**public**"), which is also the premise the "Outside People's Details" rule and this whole
request are built on.

**Verified, from xian's own global instructions:** `mediajunkie` and `designinproduct` are
described as "private repo" in `~/.claude/CLAUDE.md`'s fleet-conventions section.

**Not verified this fire — a structural limit, not a guess avoided by choice:** the canonical
list of every repo and its visibility lives at `docs/agents/registry.md` in `designinproduct`
(per that same global CLAUDE.md), but this fire's reachable paths outside the Klatch worktree are
limited to four mailboxes (`designinproduct/docs/mail`, `mediajunkie/docs/mail`,
`piper-morgan-product/mailboxes`, `dispatch/mail`) — `designinproduct/docs/agents/registry.md`
itself is outside that set, and a direct read of it was refused this fire. `piper-morgan-product`
and `dispatch`'s visibility is therefore unverified by me, in either direction. **Recommendation:**
whoever next has registry access (or xian directly) should pull the repo list and check each
public one against the four categories in §1, the same way this fire checked Klatch's four
directories.

## Recommendation summary

1. Treat §1's four categories as the standing "never commit" list for every public repo in the
   fleet, not just Klatch.
2. Extend `.gitignore` coverage to match (`research/` and `klatch-artifacts/` already added this
   fire, `exports/` deliberately not — see Exhibit A on why that one is a design question, not a
   gitignore gap).
3. Add the pre-commit leg proposed in §4 — this is the one piece of actual mechanism this document
   recommends building, since GitHub's own scanners (§2) provably don't cover this class.
4. Replace exports/sessions/'s and the test suite's real-transcript dependencies with synthetic
   fixtures (§3) — this removes the *reason* real data keeps ending up committed, rather than
   just cleaning up after it does.
5. Get the registry-visibility gap in §6 closed by whoever has the access this fire didn't, then
   run the same check against every other public repo.

Everything above is a finding or a recommendation. Nothing in Klatch's settings, `.gitignore`
pattern scope beyond what's already committed this fire, or any other repo has been changed as
part of answering this question.
