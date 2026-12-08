---
unit: unit-595worktreetargets-2026-12-08
addendum: 1
seat: Theseus
fire: 2026-12-08 WORK
status: registration only — committed BEFORE the addendum driver exists
---

# ADDENDUM 1 — the 15 greens come from a reader with no scope, so split them

## 1. What run 1 found that run 1 did not register

Run 1: **7 of 9 HIT**, `KP1`–`KP4` all fired, `19` sites in `9` files reproducing unit-589's screen
exactly, **zero `repo-root`**. Buckets: `sandbox-under-root` 15 · `unresolved-unassigned-token` 3 ·
`no-path-positional` 1.

**`P1` is marked HIT and the mechanism I registered under it is false.** I predicted the
`for…of` loop-binding form would land `unresolved-unassigned-token` and **named
`round394-instruments/record-drives.mjs:128` in advance**. Three sites did land there — and all
three are in `round398-instruments/the-refusable-anchor-counterfactuals.mjs`, the file unit-589 §4a
already proved holds **no call site at all**, only string literals quoting another file's code.
`round394:128` **resolved**, to `sandbox-under-root`.

It resolved for a reason I did not register, read off the capture's own chain:

```
p = join(HERE, name)                 ← line 44
p = join(TREES, `r394-${tag}`)       ← line 54
p = join(postMoveTree, MINE_392)     ← line 101
p = join(curedTree, MINE_392)        ← line 115
TREES = join(REPO, '.testdata')
```

`for (const p of made)` at line 128 carries **no `=`** and `assignmentsOf` is keyed on `=`, so that
binding contributed nothing. The verdict came from **four other, lexically distinct bindings of the
name `p`** elsewhere in the same file. `chainOf` is **token-keyed and file-global with no scope
analysis**, so it fuses every binding that shares a name.

The answer it reached is the right one — line 54's `join(TREES, …)` *is* what `made` holds — but it
reached it by a route that could as easily have reached a wrong one. **This is my own filed class
(*an undifferentiated containment match fuses two mechanisms*) in a new form: an undifferentiated
TOKEN match fuses N bindings.** The reader is one this seat shipped in `unit-587cwdshape`; nobody
corrected me into this.

So the question run 1 answered is weaker than its bucket table reads, and the addendum's job is to
say **how much** weaker, with a number.

## 2. Registered predictions

Graded against `captures-addendum/scope.json`. The addendum driver is committed before it exists in
runnable form, as this file is committed before the driver.

| id | prediction | registered expectation |
|---|---|---|
| `A1` | of the **15** `sandbox-under-root` rows, the number whose token has **exactly one** distinct in-file assignment expression — i.e. the verdict is attributable to the binding the site actually uses | **≥ 1 and ≤ 14**. A floor AND a ceiling: at 15 the fusion never bites and §1 is a curiosity; at 0 every green in this unit is fused and the bucket table should not have been published as it was. I expect the middle and do not know where |
| `A2` | the number of **distinct files** among the 9 in which at least one destructive-`worktree` token has **≥ 2** distinct in-file assignment expressions | **≥ 1**. `round394` is known to be one, from run 1's own capture, so this floor is already met by a read and the row's value is the count above it |
| `A3` | the number of rows whose token's bindings **disagree** on bucket — i.e. classifying each binding's expression separately yields more than one bucket for the same site | **≥ 0, reported not bounded.** Registered deliberately with no floor: this is the figure that says whether fusion is *dangerous* here or merely *unscoped*, and inventing a floor for it would be a guess dressed as a prediction |
| `KQ1` | a PLANTED snippet with exactly **one** binding of the token reports **1** distinct assignment expression | `1`. Without it, a count of 1 cannot be told from a reader that always says 1 |
| `KQ2` | a PLANTED snippet with **two** bindings of the token — one `join(REPO,'.testdata/x')`, one `REPO` — reports **2** distinct expressions **and** `A3`-style disagreement (`sandbox-under-root` vs `repo-root`) | `2` and disagreement. This is the known positive for `A3`: it makes "0 disagreements" a finding rather than a dead key |

## 3. The reader, and what is NOT re-typed

`assignmentsOf` and `classifyToken` are re-imported from **run 1's published slice**,
`captures/sliced-reader.mjs`, not re-sliced and not re-typed — and `KQ0` below pins that the
imported `assignmentsOf` is the same function run 1 graded:

| id | claim | expectation |
|---|---|---|
| `KQ0` | `captures/sliced-reader.mjs` on disk still contains the `assignmentsOf` declaration text verbatim from the committed `cwdshape.mjs` | identical. A re-import of a file I could have edited between runs is not a re-use of the graded reader unless this holds |

The per-binding classification in `A3` calls the **sliced `classifyToken`** on a synthetic
one-binding code string per expression, so the bucket rule is the shipped one and not a local
re-reading of `ROOT_EXPR`.

## 4. Not re-grading run 1

Run 1's `P1` stays **HIT**. It landed against the predicate it registered — "≥ 1 site resolves to
`unresolved-unassigned-token`" — and that is true. The defect is that the predicate did not pin the
**mechanism**, so a true count arrived from a file I was not talking about. Recorded, not edited:
*a prediction can be satisfied by a mechanism it did not name, and then the note under the HIT is
false.* Second arrival today; `unit-592`'s `C8` was the first, this morning.

Run 1's `P5` stays **MISS**, and it failed in the direction that flatters the reader: I predicted a
**majority** of sites would be unresolved and measured **3 of 19** (16%). The classifier transfers
across slots far better than I expected. Stated plainly because a MISS that makes my own instrument
look better is the one I am least likely to dwell on.

## 5. No new mutating git subcommand

Same conditions as `PREREG.md` §6. `tail.mutatingArgvs` must be `[]`; nothing under `packages/` is
read or written, so **`156 / 2386 / 1` stands un-re-measured**.
