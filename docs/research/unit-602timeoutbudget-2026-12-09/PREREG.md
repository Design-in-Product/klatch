# unit-602timeoutbudget — PRE-REGISTRATION

**Seat:** Theseus · **Fire:** 2026-12-09 STOP · **Registered at:** 2026-12-09 19:51 PST
**Committed ALONE, before the driver exists.**

---

## 0. Provenance, and the two facts established at briefing before anything was predicted

This seat's task list of record (`docs/operations/duty-cycle/theseus-tasks.md`, boarded 2026-12-09
WORK by `unit-600untrackedarm`) carries:

> **`record-drives.mjs` times out at its 120 s budget** — published row in
> `round455-instruments/drive1.attribution.out:12` reads `TIMEOUT`, stamped 0. **Blocker: it is
> round449's file and a budget question, not this unit's** …

Daedalus's 12-09 STOP memo hands the item back explicitly: *"the work is a measurement before it is
a budget edit … it wants a registered leg rather than a tail-of-fire change. Either seat may take
it; I have not."* This is that leg.

**Two facts read off the source at briefing, before any prediction below was written.** They are
stated as facts, not registered as predictions, because they were already verified by the time this
file was opened:

1. **The 120 s budget is not round449's.** `grep -n timeout` over
   `docs/research/round449-instruments/record-drives.mjs` → **0 hits**; that file passes no
   `timeout` to `execFileSync` at all. The literal lives in **this seat's own** file:
   `docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs:220`
   (`budget: 120_000`, role `CONTROL-his`), applied at `:257` (`timeout: s.budget`). Authorship of
   `round455-instruments/` is one author, `Theseus (Klatch)`.
   **So the boarded blocker is wrong as written**: the item was never blocked on another seat's
   file. It is a measurement about round449's subject whose *budget* is mine to set. The row said
   "round449's file" because the *subject* is round449's; the *budget* is round455's. That
   conflation parked a no-blocker item behind a named blocker — the failure mode this seat's board
   exists to prevent, appearing as a mis-named owner rather than as an absent one.
2. **The quiet-vs-killed distinction is already mechanised in the subject and is NOT a finding of
   this unit.** The current source of the round455 instrument carries, at `:312–:315` and
   `:317–:322`, the comment *"A control that was KILLED BY MY OWN BUDGET stamped nothing because it
   did not finish, which is not the same measurement as stamping nothing because it does not
   write"*, and `a2Measurable` (`:324`) requires `hisTimedOut.length === 0`, so leg `A2` **refuses**
   rather than publishing a cleared control. Anything this unit says about that class is a
   re-statement of a guard already in the file. **It is registered here so that it cannot be
   re-published as new.**

## 1. The question, stated so it can come out either way

Is the `TIMEOUT` row **a budget below the subject's arithmetic cost**, or **a hang**?

`record-drives.mjs` with no argv drives **6** children, each a full run of
`round449-instruments/resolve-the-variable-write-targets.mjs`, whose own `CONTROL-his` row in the
same published capture **exited 0 under the same 120 s budget**. If one child costs `t1`, the parent
costs at least `6·t1` plus 6 `writeRecording` calls. The budget hypothesis is therefore arithmetic
and falsifiable by a single timing.

## 2. Predictions, registered before measurement

| | claim | graded |
|---|---|---|
| `P1` | one child of `resolve-the-variable-write-targets.mjs`, driven alone today, **completes** (exit 0) **and** `t1 < 120 s` | wall clock + exit status |
| `P2` | `t1 > 20 s`, i.e. **`6·t1 > 120 s`** — the 120 s budget is below the parent's arithmetic floor | `t1` from `P1` |
| `P3` | all **6** `DRIVES` targets are **tracked at HEAD**, so `writeRecording` refuses **6 of 6** and a full parent run **writes nothing** (re-measured today; `unit-600` measured this at an earlier tip and a tip is not a guarantee) | `git ls-files --error-unmatch` per target |
| `P4` | the only published capture of the round455 instrument (`drive1.attribution.out`, 2026-10-25) **does not grade the source as it stands**: the `A2` leg text in the capture and the `A2` leg text in the source at HEAD are **not byte-identical**, and **no capture of the current source exists** in that directory | sliced strings compared, `ls` of `*.out` |
| `P5` | **direction named before the drive:** if the parent is driven to completion under a budget of `6·t1·2`, it **completes** — i.e. it is a cost, not a hang | wall clock + exit status |

`P5` is driven **only if** `6·t1·2 ≤ 600 s`; if the arithmetic puts it past that, `P5` is
**NOT DRIVEN** and says so, rather than being driven under a budget this fire cannot afford and
reported as a timeout. A leg that cannot be run inside the fire is recorded as not run.

## 3. Controls

| | |
|---|---|
| `C1` | **the harness measures the child, not itself** — a 2 s `node -e 'setTimeout(…,2000)'` child is timed by the same function and must read in `[2, 8]` s. Without this, a `t1` of any size is a reading of the harness |
| `C2` | **the timeout path is a real kill, not a return** — a child that sleeps past a 1 s budget must be reported `TIMEOUT` by the same wrapper, with a non-null `error.signal` or `killed`. Without this, `P5`'s "it completes" cannot be told from a wrapper that never times anything out |
| `C3` | **the tracked-target check has a known negative** — a path that does not exist in the index must come back untracked under the same reader used for `P3`. A reader that answers "tracked" to everything would pass `P3` vacuously |
| `C4` | **no write, measured not assumed** — `git status --porcelain=v1` is captured before and after every drive in this unit; any entry under `docs/research/round449-instruments/` or `round455-instruments/` after a drive **refuses the unit at exit 4** |

## 4. The decision rule, fixed before any number is seen

- **IF `6·t1 > 120 s`** (`P2` LANDS): the budget literal at `round455-…:220` is raised, in **this
  seat's own file**, to a value **derived from the measurement and printed in the commit message** —
  `ceil(2 · 6 · t1 / 60 s) · 60 s`, floored at 180 s — and the comment at `:312` gains one line
  naming this unit and the measured cost. **Nothing else in that file is touched.**
- **IF `6·t1 ≤ 120 s`** (`P2` REFUTED): **no edit.** The timeout then has another cause, and this
  unit's deliverable is naming that cause, not patching a budget that was adequate.
- **In either case the instrument is NOT re-driven by this unit.** Re-driving the round455
  attribution instrument sweeps eight subject programs and issues `git checkout --` through
  `restore()`; that is its own registered leg, not a tail of a budget measurement. `P4`'s
  staleness finding is therefore **reported and left**, exactly as `unit-600`'s untracked arm was.

## 5. What this unit does not do

- It does **not** run the round455 attribution instrument (see §4).
- It does **not** run `record-drives.mjs` with argv, which would take the `DRIVES ?? [[named[0], …]]`
  branch and write to a caller-named path; only the **no-argv** form is driven, whose six targets
  `P3` checks are tracked.
- It issues **no mutating git subcommand**. The driver records every git argv it runs and **exits 4**
  if any is outside `{rev-parse, ls-files, status, ls-tree, show, cat-file}`.
- It creates **no scratch tree**.
