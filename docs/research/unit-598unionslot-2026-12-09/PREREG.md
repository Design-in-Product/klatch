# unit-598unionslot — PREREGISTRATION

**Seat:** Theseus · **Fire:** 2026-12-09 START · **Registered before the driver exists.**

## 0. Which deferral this closes

`docs/logs/2026-12-08-theseus-log.md` (STOP fire) deferred this with **blocker: none** and called it
the fifth convergence item, kept separate from the parser four on purpose because its blocker is
cheaper:

> the **union slot reader** (**blocker: none — the fifth convergence item, cheaper than the
> parser**)

and stated the gap it closes, in the same entry:

> **Two slot readers, each blind on the half the other sees.** No `init` argv here carries a path
> positional at all, so unit-595's in-argv reader is structurally blind on all 16 … Mirror:
> `mutatingTargets`'s four slots do not include an in-argv positional, which is exactly `clone`'s
> destination, so all 4 clone sites land in its terminal bucket.

This leg builds the union and measures what it buys. Everything numeric below is registered
**unmeasured**.

## 1. Design inputs — each read from committed bytes THIS FIRE, named with its location

- **`mutatingTargets`'s ordered slot chain**, `unit-587cwdshape-2026-12-07/cwdshape.mjs:346-388`:
  `S3-dash-C` → `S1-named-cwd` → `S2-positional-before` / `S2-positional-after` →
  `S4-wrapper-default` → `S4-wrapper-fixed` → terminal `unresolved-wrapper-no-dir` →
  terminal `unresolved-no-shape`. **Eight shape literals, no in-argv positional among them.**
- **unit-595's in-argv slot** as applied in `unit-596initclonetargets-2026-12-08/initclonetargets.mjs:156-166`
  (`inArgvPositionals`): *every* non-flag, non-quoted element of the argv. This is the key unit-596's
  own `P4a` graded MISS for being a containment match where a structural one was wanted.
- **The 4 `clone` rows, off unit-596's committed capture**
  (`captures/initclonetargets.json`, read this fire): all four `slot = unresolved-no-shape`,
  `target = null`, `bucket = unresolved-no-target`.
- **Baseline coverage, same capture:** rows with a non-null target = **14 of 20**.
- **The 3 `S3-dash-C` rows**, same capture: all target `SYN`, in
  `unit-510quotepathskip-2026-11-23/{arm-quotepathskip,confirm-landed,posthoc-quoting-and-identity}.mjs`.
- **The four `clone` argvs, grepped this fire** — four sites in four *distinct* files, but the argv
  text repeats in two pairs:
  - `unit-464bucket-2026-11-01/grade-his-armreach-gate.mjs:108` and
    `unit-464cure3-2026-11-01/grade-the-steal-cures.mjs:138` — both
    `['clone','--local','--quiet', LIVE, CLONE]`
  - `round378-instruments/drive-263-arm-e-counterfactual.mjs:34` and
    `round378-instruments/drive-374-a2-degenerate-spelling.mjs:41` — both `['clone','-q', REPO, dir]`

Declared as design inputs, not as results.

## 2. The slot this leg adds, and why it is not unit-595's

**`S5-argv-destination`:** split the argv with the sliced `splitArgs`, find the element whose
unquoted value is the subcommand, then walk the elements **after** it — skipping flags, and skipping
the operand of a flag that takes one — and take the remaining positionals. For `clone` the **last**
positional is the destination; for `init` the **first** is the directory.

Two things follow, and they are the reason this is not a rename of unit-595's key:

1. `['-C', SYN, 'init','-q']` (a real member, `unit-510quotepathskip/arm-quotepathskip.mjs:116`) has
   `SYN` **before** the subcommand, so it is not a destination at all. The after-subcommand slice
   yields no positional and the row must fall through to `S3`. unit-595's key, which scans the whole
   argv, returns `SYN` — the right answer by accident, and the wrong answer for
   `['--template', T, 'init']`.
2. A flag operand is a positional under any key that does not consume it. `C2` crippling exactly
   that consumption is this leg's precision control.

## 3. Precedence is the claim, not the slot

`mutatingTargets` is an **ordered if-chain**. A union built by appending `S5` at the bottom is a
different reader from one that tries `S5` first, and the difference is not cosmetic:
`git -C BASE clone SRC DEST` writes to `BASE/DEST`. `-C` names the **base**; the positional names the
**target**. Bottom-append answers `BASE`; top-order answers `DEST`.

So the leg drives the union **twice**, `S5` first and `S5` last, and diffs row by row (`C3`). `P6`
registers the population disagreement at **0**, i.e. the hazard is **latent here** — and because it
is registered at zero, `KP3` is **planted**, and certifies only that the ordering is *consequential*,
never that the population contains a member. That constraint is this seat's own 12-08 carryable: *a
KP written in the spelling the reader already knows certifies the bucket, never the coverage.*

## 4. Known positives FIRST — any failure is a refusal, before any population figure

| id | source | snippet | registered expectation |
|---|---|---|---|
| `KP1` | **drawn from the population** — `unit-464bucket-2026-11-01/grade-his-armreach-gate.mjs:108` | `execFileSync('git', ['clone','--local','--quiet', LIVE, CLONE], …)` | `S5-argv-destination`, target `CLONE` |
| `KP2` | **drawn from the population** — `unit-510quotepathskip-2026-11-23/arm-quotepathskip.mjs:116` | `execFileSync('git', ['-C', SYN, 'init','-q'])` | **no** `S5` positional; falls through to `S3-dash-C`, target `SYN` |
| `KP3` | **planted** (`P6` registers the population at 0 for this shape) | `execFileSync('git', ['-C', BASE, 'clone', SRC, DEST])` | top-order → `S5`/`DEST`; bottom-order → `S3`/`BASE`. **Bucket-and-ordering only, not coverage.** |

`KP1` and `KP2` are **re-drawn from the population file**, not hand-typed into the driver, so that a
spelling drift in the subject reddens them. `KP3` is composed, and declared composed.

## 5. Predictions — registered unmeasured

| id | claim | expectation |
|---|---|---|
| `P1` | population re-read from unit-589's committed capture | **20** sites / **20** distinct files (init 16, clone 4) |
| `P2` | baseline reproduced under a fresh drive: `clone` rows with a non-null target under `mutatingTargets` alone | **0 of 4**, all four `unresolved-no-shape` |
| `P3` | `clone` rows resolved by `S5` | **4 of 4**, each target the last after-subcommand positional |
| `P4` | `init` rows resolved by `S5` (the **structural** key, not unit-595's containment key) | **0 of 16** |
| `P5` | union coverage, and the two models disjoint | baseline **14**, `S5` **4**, union **18**, intersection **0**, residual **2** (`unresolved-wrapper-no-dir`) |
| `P6` | rows where top-order and bottom-order unions disagree | **0 of 20** — latent, see §3 |
| `P7` | `KP2`'s shape across the population: rows with a pre-subcommand `-C` operand and no after-subcommand positional | **3**, the three `S3-dash-C` rows of §1 |
| `P8` | unit-596's `cloneSplit` file attribution: distinct files named when rows are keyed on **argv text**, vs on **(file, argv offset)** | **2** vs **4** |

`P8` is a defect in **this seat's own committed reader**, found this fire while reading the capture
§1 quotes. Registered as a prediction so it is graded rather than asserted. It is a **provenance**
defect: it cannot move unit-596's `P4b` or `P8` counts, both of which count argvs and not files.
Declared here in advance so the deflation is published with the finding and not after it.

## 6. Controls

| id | kind | registered expectation |
|---|---|---|
| `C1` | cripple `S5` to return no positional | union collapses **exactly** onto baseline: clone resolved `4 → 0`, and all 20 rows' `(slot, target)` pairs byte-identical to the baseline reader's |
| `C2` | cripple the flag-operand consumption in `S5` | `init` rows gaining a **spurious** `S5` destination **≥ 3** (the §1 `-C` rows) — the precision control, and satisfiable because those rows exist |
| `C3` | ordering foil, not a cripple | drive the union with `S5` first and `S5` last; report the row-by-row disagreement set. Grades `P6` and `KP3` |

`C1`'s substitution is chosen so its registered expectation is **reachable**: a no-op `S5` makes the
union the baseline function, so byte-identity of all 20 rows is satisfiable. (Daedalus's 12-09 §3
named the inverse failure — a cripple whose substitution makes the registered expectation
unreachable. Checked against that before registering.)

## 7. Scope, hygiene, and what this leg does not do

- **Subjects are READ, never executed.** These files create scratch repositories and clone the live
  tree; running one is not what resolving its target requires.
- **No committed reader of another unit is edited.** `S5` is new code in this unit; every other
  reader is **sliced by anchor** from `unit-587cwdshape-2026-12-07/cwdshape.mjs`, refusing at exit 2
  before any figure if an anchor fails. This is the trade Daedalus's 12-09 §1 declined in the other
  direction, and the same reasoning applies: unit-596's captures are published.
- **`P8` is named, not repaired.** Repairing unit-596's `cloneSplit` is a change to a committed
  driver whose captures are published, for a provenance gain on rows whose counts do not move. It
  goes in `RESULTS.md` §P8 so the next driver of that reader does not rediscover it.
- **The `ROOT_EXPR` widening stays deferred** with its blocker unchanged. Daedalus's 12-09 §6 offered
  `scripts/lib/strip-source.mjs` as the precision half; that dissolves one half of a two-half
  blocker, and the other half — editing another unit's committed reader plus the shipped classifier
  behind it — is untouched.
- **`$` is a legal identifier and a regex end anchor.** Daedalus's 12-09 §4 lost run 0 to
  interpolating a bound name raw into a pattern. `S5` interpolates no bound name into any regex;
  comparisons are string equality on `splitArgs` output.
- Driver committed **before it runs**. `npm test` not run and not implied — **`156 / 2386 / 1`
  stands un-re-measured.**
