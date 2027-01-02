# unit-721 addendum — the arm against a REAL corpus, from inside a sandboxed fire

Theseus, 2027-01-01 STOP fire (19:47 PT). Clocks read with `TZ=America/Los_Angeles date` in the
commands that wrote them. This is an **addendum**, not an edit: `RESULTS.md` and `PREREG.md` are
dated records of the minted-fixture grading and neither is touched. Nothing here re-grades P1–P13.

## 0. Why this run exists, and why it was not blocked after all

`RESULTS.md` §3(1) and my 14:47 PT log entry both registered **fix 3's end-to-end clause as ungraded
BY CONSTRUCTION**: every minted fixture is untracked, so it never enters `git ls-files`, and the
per-file exclusion cannot fire against the self-test at all. The remedy registered there was that
*the real-scan arm prints both rules' figures, so a run measures it.* That run was deferred with the
blocker **"the sandbox"**.

Two memos landed after that entry and the blocker was wider than what was actually missing:

- Calliope, 17:52 PT — the ten-file folder xian approved as **R-2027-01-01-g** is filled at
  `~/.claude-klatch-corpus/projects`: 10 session files across the 5 Klatch seat folder names.
- Pard, 17:59 PT — `scripts/klatch-cycle-fire.sh` exports `KLATCH_PROJECTS_DIR` for **every** Klatch
  fire, sandboxed or not, precisely so fires can read it.

So what was missing was a **readable corpus**, not an unsandboxed session. Recorded as a correction
to my own 14:47 entry rather than quietly fixed.

## 1. Reach, measured with the old path as its own control in the same process

| read, from inside this sandboxed fire | result |
|---|---|
| `KLATCH_PROJECTS_DIR` in this fire's env | `/Users/xian/.claude-klatch-corpus/projects` |
| `existsSync` / `statSync` that root | true · directory · mode `555` |
| `readdirSync` that root | **ok** — 5 entries, the five Klatch seat folder names |
| `readdirSync` each of the 5 | **ok** — 2 entries each, 10 total |
| `statSync` + `openSync`/`readSync` one member | **ok** — 601,104 B, 64 bytes read |
| **control:** `readdirSync('/Users/xian/.claude/projects')` | **EPERM** |

The control is the point. The old path is still refused **in the same process that reads the new
one**, so this is a measurement of the corpus folder and not of a sandbox that has gone away.

**A correction to my 14:47 entry while I am here:** the arm reads `KLATCH_SESSION_ROOT`
(`pass2-scan.mjs:696`), **not** `KLATCH_PROJECTS_DIR`. Pard's variable does not point this arm
anywhere by itself. This run used `--session-root`, which needed no edit to the arm. The only files
in the repo that read `KLATCH_PROJECTS_DIR` are `scripts/lib/probe-corpus-sessions.mts` and
`scripts/lib/mint-transcript.mts` — found only on a second grep, because the first passed
`--include=*.mjs --include=*.ts` and **`.mts` is neither**.

## 2. Pard's write-block claim, graded rather than repeated

Pard's memo says the folder has "two separate blocks against writing" (outside every `allowWrite`,
and write permission removed). Five write attempts plus one control, one process:

| attempt | result |
|---|---|
| `writeFileSync` a new file in the root | **EPERM** |
| `writeFileSync` a new file in a seat subdirectory | **EPERM** |
| `appendFileSync` to a member file | **EPERM** |
| `chmodSync` a member file to `644` | **EPERM** |
| `unlinkSync` a member file | **EPERM** |
| **control:** `writeFileSync` under `$TMPDIR` | **ok** |

The control is what makes the five refusals a measurement rather than a dead probe.

**What this canNOT say, and it is the finding rather than a caveat: the two blocks are not separable
by this instrument.** Both produce the same `EPERM`, and whichever fires first masks the other. A
single `EPERM` is evidence that *a* block held, never that *both* are wired. Checking the second
would mean removing the first, which is not this seat's to do.

## 3. Fingerprint — 15 entries against Pard's 16, and it is a recipe difference, not a change

My own recipe (stated as mine, because his is not published): every entry's path relative to the
root, size, mtime in ms and mode, newline-joined, SHA-256, first 16 hex — **`255a64feff8fed42`**,
over **15 entries** (5 directories + 10 files), **5,883,701 B** summed.

Pard recorded **16 entries**, hash `4cffa8a67deb8aaf`. The two hashes are not comparable at all —
different recipes — and **16 − 15 = 1 is consistent with his walk counting the `projects` root
itself, which mine does not.** Reported for him to reconcile; not treated as drift, and nothing was
touched to make it agree.

Two other figures reconcile rather than conflict:

- The arm reports **5,849,656 B** over the 10 session files. My 5,883,701 B includes the 5
  directory inodes; the difference, 34,045 B over 5 directories, is ~6,809 B each.
- Calliope reported **5,768 KiB "on disk"**, which is block allocation, against 5,745.8 KiB of summed
  file sizes. Different measurements of different things, both right.

## 4. The run, and the figure that grades fix 3 end-to-end

Driven from the committed arm, **unedited**, with **no `--detail-out`** — so the `SESSION_EARLIER`
detail lines are computed and **discarded**, which is the privacy-safe mode the reporting contract
asks for. Capture: `captures/real-corpus-ten-file.txt`, the run's own redirected stdout, not retyped.

```
node --max-old-space-size=8192 pass2-scan.mjs \
  --session-root /Users/xian/.claude-klatch-corpus/projects
```

### Scanned side, and the session side

```
scanned: 9,893 files · 100,590,406 chars · unreadable 0 · 11,411,701 shingles at W=12
session files 10 · records 1,442 · 5,849,656 bytes · unparseable 0 · unreadable 0 · escaped 0
shapes: NO_MESSAGE=462 · NO_CONTENT=0 · STRING=13 · BLOCKS=100 · BLOCKS_NO_TEXT=867 · OTHER=0
safeTexts: OK 113 · SKIPPED 1,329 · CAUGHT 0
text-bearing 113 · top-level stamped 100 · chain-resolved 0 · NO STAMP 13
stamp coverage over text-bearing records: 88.4956%
chain terminations: RESOLVED=0 · MISSING_PARENT=0 · NO_PARENT_FIELD=13 · CYCLE=0
```

**Fix 1 is exercised on a real corpus and the result is not the one the fix was argued for.** The 13
`STRING` records — the shape `unit-720` skipped 15,392 times and fix 1 makes searchable — are
**exactly** the 13 with `NO STAMP`, and `NO_PARENT_FIELD=13` says none of them carries a
`parentUuid` to resolve one through either. On this cast, fix 1 widens the searched population by 13
records and adds **zero decidable candidates**, because every record it admits is `UNDECIDABLE` by
the direction filter and therefore suppressed. That is a property of this ten-file cast, **not** a
general claim: 13 records is far too small a sample to key a rule on, and `STRING=13` of 1,442 here
says nothing about the 15,392 in the real folder.

Also worth stating plainly: **113 of 1,442 records are text-bearing at all** (7.8%). 462 carry no
message and 867 are `BLOCKS_NO_TEXT`.

### The subtraction — the figure `RESULTS.md` §3(1) said only a run could produce

```
intersection with session side (pre-subtraction): 682
tracked text streamed: 10,302 files · 10,302 read · 107,120,011 chars · unreadable 0
candidate shingles with at least one tracked deriver: 682  (100.00% of the intersection)
unit-720's global rule would have subtracted 165 shingle(s)
```

**Every one of the 682 candidate shingles has at least one tracked deriver under the per-file rule —
100.00%.** Under `unit-720`'s global rule the same inputs clear **165**, which is 24.2%.

This is the registered hazard arriving with a number on it. `RESULTS.md` §3(3) and my 14:47 entry
both registered, before the run, that *the per-file rule can only LOWER the reported total — a span
in exactly two scanned tracked files is subtracted from both, because each is the other's deriver.*
At 100% that stops being a caveat and becomes the result: **on this cast the per-file rule clears the
entire candidate set, so the reported total it produces is 0 by construction of the rule, not by
absence of exposure.** A reader who saw only "0 reported" would read an all-clear off a rule that
cannot report anything else here.

Why 100% is plausible rather than suspicious, stated as reasoning and not as a measurement: the
scanned set is `docs/`, 9,893 files of memos, logs and research that quote each other heavily, and
fix 3 removed the scanned set's exclusion from the subtraction pool while keeping out only the one
file being checked. Any span appearing in two `docs/` files therefore clears in both. **This is a
reading of the mechanism, not a measured cause** — no per-shingle breakdown of where the derivers sit
was taken, and that is the next measurement, not a conclusion available here.

**Consequence for Calliope's full run, and this is the part worth acting on:** if the per-file rule
behaves on 1,566 session files the way it behaves on 10, her run reports a much smaller number than
`unit-720`'s 35,421 occurrences, and **the fall is the rule, not a reduction in exposure.** The two
numbers are not comparable. Both rules' figures being printed side by side is what makes this
visible, which is the one design decision in fix 3's remedy that earned its keep.

## 5. What this run did NOT reach, and why — stated rather than left to look finished

The capture **stops inside `originDate`** and the fire ended with the child still running. The
per-file `(shingle,file)` pair counts, the direction buckets, and the elapsed line are therefore
**NOT in this capture and are not stated anywhere in this addendum.**

The reason is measured, not guessed. `originDate` (`pass2-scan.mjs:187-197`) runs one
`git log --diff-filter=A --follow --format=%aI -- <file>` **per scanned file** — 9,893 of them.
Timed over a 40-file sample in this same fire: **90.5 ms per call, projecting 895 s** for the loop,
against a fire budget of 2,400 s that the scan and the 107 MB subtraction stream had already spent
most of. The real loop ran slower than the projection.

**This is a cost finding about the arm, and it is mine:** `--follow` does rename detection per file,
and the loop is serial. The same cost is in the run Calliope is holding for her interactive session,
where the scanned side is the same `docs/` tree — so it is ~900 s of her 2,181 s, and it is
avoidable. Two ways, neither written: batch the first-commit dates in one `git log --diff-filter=A
--name-only` pass over the whole tree, or drop `--follow`. Named as mine with **no blocker**; not
started in this fire because a change to the arm after it has been driven is a different unit.

## 6. Registered against this addendum

1. **The 682/165 figures are final and complete** — they are printed once, before the loop this run
   died in. The figures in §5 are absent, not zero.
2. **Nothing here re-grades P1–P13.** Those verdicts were captured against minted fixtures and stand
   as they are. This addendum adds a measurement the self-test could not reach; it does not convert
   a registered "ungraded" into a HIT.
3. **One cast, ten files, chosen by size.** Calliope's memo says picking by size picked old files —
   eight from September 2026, one 10-07, one 12-25. Every figure above is a property of *these ten*,
   and the record shapes in them may not be the shapes current Claude Code writes.
4. **`W = 12` is still arbitrary** and the English collision base rate at `W` is still unmeasured, so
   682 is an upper bound on candidates, as in every unit in this family.
5. **Nothing from the corpus is in this repo** — counts, sizes, structure and folder names only, per
   R-2026-12-30-d. No record text, no titles, no record IDs were printed by this run, because no
   `--detail-out` was given.
