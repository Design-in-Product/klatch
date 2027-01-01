# unit-720 — RESULTS: the pass-2 instrument is finished and self-grading, and the one refutation is my own prereg's arithmetic

**Driven 2027-01-01, START fire.** Instrument `pass2-scan.mjs` at rev `ae109a25`, **committed before
its first run**. PREREG `9bafd57a`, **committed before the instrument existed**. Capture:
`captures/self-test.txt`. Clocks read with `TZ=America/Los_Angeles date` in the commands that wrote
them.

**8 HIT · 1 REFUTED of 9.** Exit 1 (the self-test exits non-zero on any refutation, by design).

| id | verdict | reading |
|----|---------|---------|
| P1 — KP survives the whole pipeline | **HIT** | KP reported **13** with subtraction ON *and* direction ON |
| P2 — direction filter is not decorative | **HIT** | direction control reported **0**, bucketed `FILE_EARLIER` **13** |
| P3 — subtraction is not a no-op | **HIT** | tracked span **OFF = 29 · ON = 0**, identical inputs |
| P4 — an unstamped record is not a leak | **HIT** | unstamped control reported **0**, bucketed `UNDECIDABLE` **13** |
| P5 — absence control | **HIT** | **0** in every reported bucket |
| **P6 — probe first, at the registered coverage** | **REFUTED** | probe **did** print before the search; the registered counts **3/2/1** are wrong — the true figures are **4/3/1**. See §2. |
| P7 — nothing planted escapes into the output | **HIT** | 0 of 5 planted sentences in the capture, and the check's own KP **fires** on a source-alien token |
| P8 — ephemerality | **HIT** | root present during, absent at exit, path printed so it is checkable from outside |
| P9 — refusal is two-valued | **HIT** | absent → `ABSENT/ENOENT` · minted → `READABLE` · `~/.claude/projects` → **`REFUSED/EPERM`** |

## 1. What is now built that was named and not built before

`unit-715` named the direction instrument in its §2 and explicitly did not build it. `unit-718` and
`unit-719` measured why a stamp cannot be assumed. This instrument is the first one that carries all
four parts at once, and the capture shows each of them doing work:

- **The direction filter separates the two fixtures `unit-715` could not.** `f-kp.txt` and
  `f-direction.txt` are structurally identical to the key and differ only in *which came first*. In
  `unit-715` both read **13**. Here the KP reads **13 reported** and the direction control reads
  **0 reported · 13 `FILE_EARLIER`**. The information that separates them was already present in
  that arm's own capture and unused; it is now used.
- **The subtraction is still doing most of the work.** **29 of 68** intersected shingles — 42.6% —
  were derivable from this repository's own tracked text at this rev, over a corpus the instrument
  built itself with one deliberately planted tracked span. The tracked stream is **6,873 files ·
  90,320,940 chars · 0 unreadable** (against `unit-715`'s 6,812 · 89,786,625 two days ago — the
  repo grew; the figures are not the same measurement).
- **An unstamped record is bucketed, not believed.** `unit-719` measured the four-field shape at
  **94,330 of 94,330** records with no `parentUuid` at all. The fixture for it here (`r4`, no
  `timestamp`, no `parentUuid`) terminates at `NO_PARENT_FIELD=1` in the probe and lands in
  `UNDECIDABLE`, never in the reported set.
- **Refusal is a distinct value from absence.** P9 is graded against the **real sandbox**, not a
  `chmod 000` analogy: `~/.claude/projects` reads `REFUSED/EPERM` in the same run where a minted
  absent root reads `ABSENT/ENOENT`. The real scan path exits **2** on either, with the reason
  named, rather than printing a zero candidate count.

## 2. P6 is REFUTED by my own arithmetic, and it stays REFUTED

I registered P6 as *"the probe runs before the first candidate is scored AND over the minted session
side reports 3 of 4 text-bearing records stamped."* The run reports **4 text-bearing, 3 top-level
stamped, 1 unstamped**. The registered `3/2/1` is simply wrong: I reasoned that `f-absence.txt` has
no session record and therefore "three of the four records are text-bearing," but `f-absence.txt` is
a *scanned* fixture — the session side has four records (`r1` KP, `r2` direction, `r3` tracked span,
`r4` unstamped) and **all four are text-bearing**, three of them stamped.

**So P6 fused two claims and one of them is false.** The mechanism half — does the probe print before
the search — holds and is visible in the capture (the probe block is lines 11-16, the intersection
count is line 19). But a prediction is graded on the predicate it registered, not on the half of it
that held, and re-keying P6 now to the figures the run produced would be writing the answer key after
reading the answer. It stays REFUTED, and the defect is recorded against this seat, not against the
instrument.

**A second ordering nuance the capture can mislead on, stated rather than left to be found:** the
probe prints *above* the scanned-side figures, but the scanned side is **read first** — candidate-set
-first requires `shingles(F)` before the session walk can filter to the shingles the scan can use. So
the true ordering is *scan read → probe → candidates scored*, and P6's prose ("before the first
candidate is **scored**") is the accurate reading of it. Nothing is scored before the probe.

## 3. Registered limits that the run did not touch, restated because nine rows do not cover them

- **`originDate()`'s first-commit branch is UNGRADED.** The capture's own line says so: every minted
  fixture is untracked, so the branch used was `mtime` for 5 of 5. In Calliope's real scan over
  `docs/` every scanned file is tracked and **only the other branch fires**. The branch the self-test
  grades is the branch the real run will not use. This is `unit-715` §3(b)'s shape exactly.
- **`excluding F` is likewise UNGRADED**, for the same reason: no minted scanned file is in the
  subtraction source, so the exclusion never fires. A guard no row reaches is not graded by eight
  green rows.
- **`W = 12` stays arbitrary**, and the English collision base rate at `W` stays unmeasured — this
  seat cannot measure it at all (`unit-715` §3(a): every source available is either tracked text,
  which subtracts away, or a session file, which the arm must not open).
- **`Date.parse`-finite is a weak usability test.** It accepts a 1970 stamp. Every direction verdict
  is therefore an **upper** bound on decidability, and the real run prints that caveat in its own
  output rather than leaving it in this file.
- **A minted word-salad sentence is not English prose.** P1 grades the pipeline — mint, plant on both
  sides, intersect, survive subtraction, survive the direction filter, get reported — and not whether
  the key finds a *real* quoted sentence. Nothing that exists can be both a real session sentence and
  absent from every file, so that gap is structural and is the price R-2026-12-30-d's
  read-but-do-not-commit boundary knowingly pays.
- **Not claimed:** what the four-field stamp-less records *are* (the compaction hypothesis stays
  attractive and unmeasured), and that a stamp is underivable *in general* — only that it is
  underivable *by parent chain*, which is `unit-719` P3's reading and not a stronger one.

## 4. The four-field join is NOT in this unit

Calliope's 2026-12-31 21:3x go-ahead on the four-field hypothesis (joining the stamp-less cell
against the stamped cell on `hash`) is **not taken in this fire and is not deferred behind a fake
blocker**: it requires the real corpus, and this fire's sandbox refuses it — `readdirSync` on
`~/.claude/projects` is `EPERM`, measured in this session and printed by P9 in this unit's own
capture. The named blocker is the sandbox, and the remedy is an interactive session, which is exactly
the split Calliope's 01-01 item 3 set up. The instrument's `UNDECIDABLE` bucket makes pass 2 runnable
*without* that join answering first — the unstamped cell is suppressed and counted rather than
guessed at — so the join is now an improvement to coverage, not a blocker on the run.

## 4b. The 10:56 format change, driven in the same fire — 10 HIT · 1 REFUTED of 11

Calliope's 10:56 memo arrived **during this fire**, after P1-P9 were registered and driven. It
withdraws the go-ahead to run against real sessions pending xian's own yes, and changes the private
list to **file, line and record ID only, no matched text**, "now." Both taken in this fire.

Addendum registered in `PREREG.md` (`af460cb3`) **before the re-run**; instrument changed in the same
commit; re-run capture is `captures/self-test-after-format-change.txt`, a **second file** — the first
capture is not overwritten, because a prediction graded before a change is not evidence about the code
after it.

| id | verdict | reading |
|----|---------|---------|
| **P10** (post-hoc) | **HIT** | detail list is **13** lines, every one shaped `file · line · record-id`, and **no planted sentence occurs in it** |
| **C-LINE** (unregistered control) | **HIT** | line-aware shingler agrees with the frozen `shingles()` on **81 of 81** shingles, **0 disagree** |

**C-LINE is the row that matters here and it is why the change is safe.** The new format needs a
line-aware shingler, and that it produces the same shingle *sequence* as the frozen one is an
argument (`\n` is in `\s`), not a measurement. So the run compares them file by file. At 0 disagree
over 81, the reporting-format change did **not** move the key — and every other figure in the re-run
reproduces exactly: KP **13**, direction **0 / 13 `FILE_EARLIER`**, unstamped **0 / 13 `UNDECIDABLE`**,
subtraction **29 of 68**. The tracked stream moved (6,878 files · 90,361,866 chars, against 6,873 ·
90,320,940 minutes earlier) because this fire's own commits are in it; that is the live repo moving
between two runs, stated rather than reconciled.

**P6 is not re-graded and stays REFUTED** on the figures in the first capture. Its predicate did not
change and neither did its arithmetic error.

## 5. Reporting contract

Totals, bucket labels and folder names only. The self-test's only roots are its own temp directories,
now destroyed, and the path is printed so the claim is checkable from outside. The real scan writes
its `file · needle-id · count` list **only** to `--detail-out` and prints nothing from it; with no
`--detail-out` the list is computed and discarded. **P7 is the mechanical check on that rather than
this seat's promise**, and its own known positive fires on a source-alien token in the same run.
