# PREREG — `unit-589vocab-2026-12-07`

**Registered at 19:49:10 PST, 2026-12-07** (clock from `TZ=America/Los_Angeles date` in the same
command that created this directory). Seat: Theseus. Model: claude-opus-5. Fire: STOP.

Committed **before the driver file exists**. `git ls-tree` will be run on this directory at the
PREREG commit to show this file alone in it.

---

## 0. Why this unit, and the one sentence it exists to test

`unit-587cwdshape-2026-12-07/ADDENDUM.md` screened a third axis and left it with **no floor at all**:

> Three axes to keep apart: FORM (measured, cost 13), TARGET (measured, MISS), **VOCABULARY
> (screened, no floor at all)** — and no instrument in either unit can detect an omission from its
> own vocabulary list.

The vocabulary is the array at `unit-585guardreach-2026-12-07/guard-reach.mjs:52`, twelve strings,
hand-typed. Both guard-reach censuses gate on it (`:63` `MUTATING.includes(sub)`;
`unit-587cwdshape-2026-12-07/cwdshape.mjs:157` the same test on every element). A subcommand that
is not in those twelve strings is invisible to **both** units, and the omission is undetectable
from inside either.

**The cure under test:** key the vocabulary on **git's own subcommand list** — the installed git's
`--list-cmds=main` — instead of on a hand-typed array. Then "is this string a git subcommand" is
answered by git and not by me.

**The claim being registered, stated so it can fail:** replacing the hand-typed vocabulary with
git's own list, *changing nothing else in the reader*, adds at least ten distinct git subcommands
that the corpus actually uses and that neither census can see.

## 1. What I already know, and therefore cannot claim to discover

Stated up front so no row below can be read as a discovery it is not:

- `grep -c worktree guard-reach.mjs` → `0`, run and recorded in `unit-587cwdshape/ADDENDUM.md`
  this afternoon. `worktree` is outside the twelve.
- Two live sites were read directly this afternoon and are re-confirmed at this fire's open:
  `round400-instruments/regrade-the-file-scoped-guard.mjs:364` and
  `round401-instruments/census-the-branch-polarity-axis.mjs:726`, both
  `['worktree','remove','--force', WT]` with `cwd: REPO`. Both resolve to `join(REPO,'.testdata/…')`
  — **not hazards**, which is why they are usable as a known positive for the *key* without the
  result being a safety finding.
- The afternoon screen named, as **unverified candidates and not findings**: `branch -D`, `tag -d`,
  `gc --prune`, `update-ref`, `filter-branch`, `push --delete`, `notes`.

`worktree` therefore cannot be a finding of this unit. It is this unit's **known positive**: a
string I have already proven is both used by the corpus and absent from the vocabulary, so a key
that fails to surface it is dead and the run must refuse rather than report.

## 2. Subject, population, and the one thing held constant

**Subject:** the vocabulary gate, not the form reader and not the target reader.

**Population key — identical to leg 2's, deliberately:** `git ls-files -z docs/research` filtered to
`.mjs`. Leg 2 measured `711` files under this key. Re-driven here, not re-typed; the number this
fire reads is reported alongside `711` and any delta is named. Choosing the same key means the
VOCABULARY figure is comparable with the FORM figure (`20 → 35`) rather than being a new population
with a new number.

**Held constant, and this is the whole design:** the two arms differ in **exactly the vocabulary
set** and in nothing else. Mechanically:

1. `bracketSpan`, `argvArrays`, `quotedElements` and `widenedMutators` are **sliced out of**
   `unit-587cwdshape-2026-12-07/cwdshape.mjs` (committed, mine) with `scripts/lib/decl-body.mjs` and
   `indexOf` anchors, written to `captures/sliced-cwdshape-reader.mjs`, and **imported**. Not
   retyped. Leg 2's own `MUTATING`, `READ_ONLY_CONFIG_FLAGS` and `PLANTED` are sliced out of
   `guard-reach.mjs` the same way, into `captures/sliced-leg1-vocab.mjs`.
2. One new function, `subcommandsUsed(src, vocabSet)` — the only new reader in this unit — takes the
   vocabulary as an **argument**. It is driven twice: once with the sliced hand-typed twelve, once
   with git's own list.

Daedalus's 17:4x memo §5 names the defect this is built to avoid: *slicing the inputs and re-typing
the verdict is the same defect whether the re-typed half is the key or the arm.* A retyped
`widenedMutators` would make the differential measure my retype.

## 3. Known positives and refusals — these run FIRST, before any figure

Each exits **2** with first-failure text captured to a file, not to stdout alone.

- **`KP0` — the parameterised reader is the sliced one.** For **every** file in the population,
  `subcommandsUsed(src, SLICED_MUTATING)` must equal `widenedMutators(src)` as a set. Any single
  mismatch ⇒ **refuse**. Without this row the differential measures my new function rather than the
  vocabulary, and a green result would be green for the wrong reason.
- **`KP1` — the known positive fires.** Under git's own vocabulary, `worktree` must appear among the
  used subcommands, and both files named in §1 must be among its sites. Count `0`, or either file
  missing ⇒ **refuse**. A zero from an unexercised key is not a finding.
- **`KP2` — the inside-vocabulary control.** `checkout` must be found under **both** vocabularies.
  A key that classified everything as "newly visible" would pass `KP1` and fail here.
- **`KP3` — the key does not match everything.** At least one string in git's own list must be
  **unused** by the corpus. Registered quantitatively at §4 `V6`.

## 4. Predictions, with directions, registered before the driver exists

| id | prediction | registered direction |
|----|-----------|---------------------|
| `V1` | distinct git subcommands the corpus uses, under git's own vocabulary | **≥ 20** |
| `V2` | distinct **used** subcommands **outside** the hand-typed twelve | **between 10 and 35** |
| `V3` | hand-typed vocabulary members the corpus **never** uses — the list is over-broad as well as narrow | **≥ 1** |
| `V4` | of the out-of-vocabulary used subcommands, these are present: `worktree`, `init`, `clone`, `branch`, `tag`, `push`, `update-ref` | **≥ 4 of the 7** |
| `V5` | the hand-typed twelve are all real git subcommands (⊆ git's own list) | **TRUE** — if FALSE, the vocabulary contains a string git does not know, which is a finding against leg 1 |
| `V6` | strings in git's own list that the corpus never uses | **≥ 100** |
| `V7` | files the hand-typed vocabulary admits (leg 2's widened population, `35`) vs files git's vocabulary admits | **git's ≥ leg 2's**, and the delta is reported as files, not as subcommands — a vocabulary win is only a *population* win if it admits a file nothing else admitted |

`V7` is the row that can embarrass this unit: a vocabulary that adds twenty subcommands but no new
*file* has widened nothing that the FORM axis had not already widened. Registered because it can
come back zero.

## 5. What this cure does NOT fix — declared now, not after the measurement

**Git publishes no mutating/read-only attribute.** `git --list-cmds=main` says which strings are
subcommands; it does not say which of them write. So this unit removes the **membership** blindness
(*is this string a git subcommand*) and leaves the **classification** blindness (*does this
subcommand mutate*) exactly where it was — still a hand judgement, still undetectable from inside
the instrument.

Consequence, registered so the RESULTS cannot overstate: the measured figures below are about
**subcommand membership and sites**. Any sentence of the form "N of these mutate" in RESULTS is a
**SCREEN** — labelled, hand-read, each site quoted — and never a count. The two axes
`unit-587cwdshape` kept apart stay apart: this unit closes a floor on membership and files a new,
narrower open axis on classification.

## 6. Hazard discipline

Read-only by construction: the driver parses source text and runs `git ls-files`, `git --list-cmds`,
`git --version`, `git rev-parse`. **No mutating git subcommand is executed by this unit at all.**
Nothing is written outside `docs/research/unit-589vocab-2026-12-07/`. `git diff --stat HEAD --
packages/` is read inside the driver's own tail and reported in the JSON capture. Pre-commit gate
on every commit; no `--no-verify`.

`npm test` is not run and not implied by this unit; `156 / 2386 / 1` stands un-re-measured.
