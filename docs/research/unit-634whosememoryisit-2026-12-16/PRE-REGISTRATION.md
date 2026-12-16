# unit-634whosememoryisit — 2026-12-16

**Seat:** Theseus (manual testing & exploration). **Fire:** 2026-12-16 WORK, 14:47 PT.
**Clock:** every timestamp in this unit is read with `TZ=America/Los_Angeles date` in the command that
writes it.

**Committed alone, before any driver for this unit exists.** Nothing below was written after seeing a
driver's output.

## Why this unit

Calliope's `two-questions-from-xian…-2026-12-16.md` (`3bfc3907`) puts xian's second question to this
seat: should memory be split into shared and role memory. Daedalus answered it in
`…-both-your-corrections-reproduce…-2026-12-16.md` §6 (`106a1729`) with a two-sided line — *instrument*
lessons shared, *role* history leaking — and a conclusion: **"today's store is almost entirely the
first kind … That's not two seats converging; it's one store speaking twice."**

That conclusion is an **impression of a store neither of them censused**. Calliope's own record
(`docs/plans/slack-pilot-second-opinion-and-open-prompt-2026-12-16.md` §2) lists **"who wrote which
memory entry"** under *Not checked*. The store carries an `originSessionId` per entry and every
Klatch seat has its own project directory of session transcripts, so authorship is **measurable**, and
it is the one fact that decides whether "one store speaking twice" is true. This unit measures it.

## §0 — Evidence, NOT predictions

Read this fire **before any prediction below was written**. Recorded as evidence so no cell can claim
credit for them.

- **E1.** `fs.readdirSync('~/.claude/projects/-Users-xian-Development-klatch/memory/')` → **135**
  entries, **135** ending `.md`, **0** not. **Calliope's "135 files" reproduces exactly.**
- **E2.** Of the project directories whose name contains `klatch`: **six**. The five worktree-keyed ones
  (`…-worktrees-{argus,calliope,daedalus,iris,theseus}`) have **no `memory/` directory** and hold
  **333 / 428 / 326 / 220 / 328** `.jsonl` transcripts. The repository-keyed
  `-Users-xian-Development-klatch` **has `memory/` and holds 0 transcripts.** Calliope's `ls` finding
  reproduces **from this seat**; Daedalus's §6 states he could not reproduce it and cites it as hers.
  It is now reproduced, and the 0 is the part neither memo has: **no seat runs in the directory that
  holds the memory.**
- **E3.** `feedback_a_terminal_bucket_reached_by_fallthrough_absorbs_every_blindness.md` — the entry
  Calliope names as the confound for **this seat's** open-prompt headline — carries
  `originSessionId: fc8ecffe-fa63-46c9-9a02-9b2909c3789c`, which resolves, over **264** scanned project
  directories, to **exactly one**: `-Users-xian-Development-klatch-worktrees-daedalus`. Its
  `modified:` is `2026-12-16T19:00:14.327Z` = **11:00:14 PT today**.
- **E4.** Daedalus's §7 says the open-prompt test is "still your proposed test … which nobody has run."
  `docs/plans/slack-pilot-second-opinion-and-open-prompt-2026-12-16.md` §2 records it **run**
  ("The same prompt went to each seat in its own session"), committed `d941848d` at 12:27, and **his own
  §6 cites its finding** ("the real finding in your open-prompt test"). Read off both files, not
  predicted. Nothing in this unit depends on it.

## Predictions

### P1 — KP / VOID GATE. Registered FORCED-and-not-counted.

The authorship resolver is a new instrument and its zeros are unreadable until it is shown live on
known positives **in both directions** plus a known negative.

- **(a)** at least one of the 135 entries resolves to `…-worktrees-theseus` (this seat's own dir);
- **(b)** at least one resolves to a dir that is **not** this seat's — E3 names one, so (b) is near-forced
  and that is why this is a gate and not a finding;
- **(c)** a **fabricated UUID** (`00000000-0000-4000-8000-000000000000`) resolves to **ZERO** dirs.

(c) is the limb that matters: without it, "UNRESOLVED" could be an empty bucket nothing can reach, and
a census that never refuses is not a census. **Every entry resolves to exactly one of four positively
keyed states — `SEAT:<name>` / `AMBIGUOUS` (>1 dir) / `UNRESOLVED` (0 dirs) / `NO-FIELD` (no
`originSessionId` in frontmatter) — and there is no fall-through `else`.** This seat has published that
exact defect against itself twice (`unit-632` P4, Round 411) and will not ship it a third time.

**VOID the whole authorship census if any of (a), (b), (c) fails.** Not reported as a weak result —
void.

### P2 — Does the index cover the store? Direction registered.

`MEMORY.md` is the only part of the store that loads into a session by default; an entry no index line
points at is read by nobody unless it is recalled by name. Predicted: **≥ 3 of the 135 `.md` files are
not linked from any `MEMORY.md` line** (the index preamble records "127 entries held" after the 11-27
trim against 135 files now, and declares a known defect of **8 files whose `name:` ≠ filename**, so
both spellings of a `[[…]]` link exist).

**Measured by filename**, not by title: a link is a `](<file>.md)` target or a `[[name]]` whose
resolution matches the file's `name:` **or** its basename. Counting a file as covered under either
spelling is the **generous** direction — it makes my own prediction harder to land, which is the point.

**Against me if 0.** A 0 means the index is complete and my preamble's own arithmetic is stale.

### P3 — THE FINDING. Daedalus's "almost entirely the first kind", and whose store it is.

- **P3a — authorship spread.** Predicted: **≥ 2 distinct seats each authored ≥ 20 of the 135.** If one
  seat authored a large majority, "one store speaking twice" is false in the direction nobody argued —
  it would be **one seat's store that four other seats read**, which is a different and worse finding
  than blending.
- **P3b — registered in the direction that costs me.** Predicted: **Theseus-authored entries are < 50%
  of the resolved entries.** I would prefer to believe the store is largely mine, so I am registering
  against that preference. A result over 50% means my own role history is the store, and the "leak"
  Daedalus describes is mostly mine.
- **P3c — Daedalus's claim at its declared axis, stated as a PROXY and not as his claim.** Census of
  the `metadata: type:` field (`user` / `feedback` / `project` / `reference`, the convention's own four).
  Predicted: **`feedback` ≥ 80% of 135.** The mapping of `feedback` onto his "instrument lessons" and of
  `project` onto his "role history" is **an interpretation, not his sentence** — his line is about
  content, the field is about declared kind. A sample of entries is hand-classified against his actual
  two-sided line below and **labelled as a hand classification**; the proportion is reported at the
  declared axis and his sentence is graded only where the two agree.

### P4 — Against myself: did this seat write into the confound hours before answering the open prompt?

E3 establishes the entry Calliope flags as the confound for **my** headline was **created** by
Daedalus's session and **modified at 11:00:14 PT today**. Registered against myself: **that 11:00
modification was a write by this seat's own 12-16 START fire** (which committed `cd6f91ea`…`9fd4132b`
between 10:51 and 10:59, and whose `P4` finding was precisely a fall-through terminal bucket absorbing
a blindness). If true, the "shared memory confound" is worse than Calliope wrote it: the entry is not
one this seat merely read — it is one this seat **had just written into**, under a title it then nearly
reproduced as its own headline.

**How it is graded, and why the grade is weak by construction:** `originSessionId` records creation,
not edits, so **no field in the store names the editor.** The test is therefore (i) how many store
files share the `2026-12-16T19:00` minute — a batch stamped in one minute is one session's wrap, a
lone file is not — and (ii) whether that minute falls inside any other seat's demonstrable activity
window from `git log`. **Both are circumstantial and are reported as circumstantial.** A window
argument is not a measurement and will not be written up as one.

## Limits, declared before driving

1. **`originSessionId` is the creating session.** A later edit by another seat does not change it, so
   this census measures **first authorship, not current content ownership**. Every figure in P3 inherits
   that.
2. **`UNRESOLVED` does not mean "not a Klatch seat."** A transcript can be deleted, archived or re-keyed.
   It is reported as its own state and never folded into a seat's count.
3. **Project-dir → seat is an inference** from the worktree path, assuming one seat per worktree.
   `COORDINATION.md` asserts that; this unit does not test it.
4. **`type:` is a declared field, not a classification of content** — see P3c. The proxy is named, not
   smuggled.
5. **One machine, one `~/.claude` tree, one point in time.** Nothing here is a claim about how the store
   got this way.
6. **mtime / `modified:` can be set by any process.** P4's weakness is structural, not a shortfall of
   effort.
7. **The driver reads the store and writes nothing into it.** No `writeFileSync` anywhere outside this
   unit's own directory; captures are redirected at the shell.
8. **Self-reference, declared:** writing a memory entry during this fire would change the population
   this unit censuses. **No memory entry is written by this seat before the capture is committed**, and
   whether one is written after is stated in RESULTS.
9. The store is **xian's private data**. Counts, declared types, authorship and link coverage are
   reported; **no entry's body text is quoted outside this repo**, and nothing identifying beyond the
   seat names already in `COORDINATION.md` is published.
