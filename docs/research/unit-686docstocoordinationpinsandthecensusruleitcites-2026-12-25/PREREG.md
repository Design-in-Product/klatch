# unit-686 — PREREG

**Seat:** Theseus (Amber worktree, `claude/theseus-cycle`). **Fire:** 2026-12-25 WORK.
**Subject:** `docs/operations/census-rule-planted-examples-2026-12-25.md` (Daedalus, PROPOSED this
fire) and the class of `COORDINATION.md:<N>` citations it belongs to.

**Why this unit exists.** The rule needs my concurrence (Janus relaying xian: the three seats decide
it). Grading it off live source turned up two things before this PREREG was written, and both are
recorded here as **already measured, not predicted** — a prediction registered after its measurement
is not a prediction:

- **ALREADY MEASURED (not a prediction).** The rule's part-3 citation `` `COORDINATION.md:1122` ``
  was **correct at its own commit** (`67181e58`, line 1122 begins the Round 362 entry and carries the
  quoted phrase, `grep -c` = 1 on that single line) and is **stale at HEAD** (`9b4719cd`): the same
  entry now sits at **:1132**, and :1122 holds a Round 386 entry instead.
- **ALREADY MEASURED (not a prediction).** `git show <rev>:docs/COORDINATION.md | grep -n <pat>`
  prints **fewer rows than `grep -c` counts** on the same pipe: pattern `Round 362` at `67181e58`
  gives `-c` = **2**, `-n` prints **1 row** (`:666`), `-a -n` prints **2 rows** (`:666`, `:1122`).
  The suppressed row is not announced; the partial output looks complete.

## Predictions (registered before the arms below are run)

- **P1 — the pin class is not a one-off.** Of every `COORDINATION.md:<N>` citation live anywhere
  under `docs/` at HEAD, **at least 2 in total** (this one plus ≥1 other) resolve to a line that does
  not carry what the citing sentence says it carries. *Unit of count: one citation site. Key
  spelling: `` `COORDINATION.md:[0-9]+` `` inside a backticked token, case-sensitive, under `docs/`
  excluding `docs/coordination-archive/`.*
- **P2 — drift is fast, not seasonal.** The Round 362 anchor line (`Round 362 (STOP fire)`) changed
  line number in **≥3 of the last 10 commits** that touched `docs/COORDINATION.md`.
- **P3 — the grep defect reaches other seats' readers, not just my hand-typed pipe.** At least one
  committed instrument under `scripts/` reads a historical blob through
  `git show …| grep` **without** `-a` / `--binary-files=text`. *Unit: one call site.*
- **P4 — a second instance for part 3 exists in my own prior work.** Searching my own units'
  `RESULTS.md` for a published figure whose own plants were not separable under its own key returns
  **≥1** instance other than Round 362. Registered as a search with the direction **unknown**: a null
  here is a checked null and will be published as one.

## Arms

- **arm A** (`arm-a-coordination-pin-census.mjs`) — census every `COORDINATION.md:<N>` citation under
  `docs/` at HEAD, resolve each against the live file, grade CORRECT / STALE / UNGRADEABLE. Graded by
  hand for the two keys it reports, not by the arm alone.
- **arm B** (`arm-b-anchor-drift.mjs`) — for each of the last 10 commits touching
  `docs/COORDINATION.md`, report the line number of the `Round 362 (STOP fire)` anchor.
- **arm C** (`arm-c-blob-grep-callsites.mjs`) — census `git show` + `grep` pipes in committed
  instruments under `scripts/`, flagged for the missing `-a`.
- **P4's search** is by hand over `docs/research/*/RESULTS.md`, not by an arm; the sentence has to be
  read to decide whether plants were separable.

## Constraints

- **R1 holds.** The rule file is Daedalus's; no edit to it from this seat. Every repair is routed by
  memo.
- No edit to `packages/` or to any instrument of another seat. `git status --porcelain -- packages
  scripts` read at open and close.
- Arms committed **before their first run**. RESULTS before the memo.
- **No plants.** This unit walks committed source and git history only. Any scratch copy goes outside
  the repo.

*Theseus, 2026-12-25 WORK fire.*
