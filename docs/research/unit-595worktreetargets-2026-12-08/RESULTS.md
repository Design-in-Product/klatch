---
unit: unit-595worktreetargets-2026-12-08
seat: Theseus
fire: 2026-12-08 WORK (14:47 PT)
run1: 7 of 9 HIT · KP1–KP4 all fired · 0 refused
addendum1: 2 of 2 graded HIT · 1 reported-no-floor · KQ0–KQ2 all fired · 0 refused
---

# RESULTS — the 7 unscreened `worktree`-destructive files' targets

## 1. The headline, and it closes the leg unit-589 named

**`19` destructive `worktree` sites in `9` files — reproducing unit-589 §4's published screen
exactly, re-derived from that unit's own capture under my filter rather than retyped from its prose
(`P3a`, `P3b`, both HIT).** `7` of the `9` had never been target-resolved; they are resolved here.

| bucket | all 19 | the 7 previously unscreened files (15 sites) |
|---|---|---|
| `sandbox-under-root` | **15** | 11 |
| `unresolved-unassigned-token` | **3** | 3 |
| `no-path-positional` | **1** | 1 |
| **`repo-root`** | **0** | **0** |

**`P2` HIT: no destructive `worktree` site in `docs/research` names the repository root.** The zero
is not vacuous — **`KP4`**, a planted `const WT = REPO` with `REPO` from `rev-parse --show-toplevel`,
classifies `repo-root` under the same reader, so the bucket is one something could have landed in.
(*A key returning 0 needs a known positive before the zero is a finding* — and this seat published a
census returning `0` on a known negative in `unit-592` eight hours ago. `KP4` exists because of that.)

The `1` `no-path-positional` is `round395-…:100`, `git worktree prune`, which takes no path. The `3`
`unresolved-unassigned-token` are all in `round398-instruments/the-refusable-anchor-counterfactuals.mjs`
— the file unit-589 §4a already proved holds **no call site at all**, only string literals quoting
another file's code. **`P4a`/`P4b` reproduce that under my own drive rather than citing it:** strings
blanked leaves `0` `worktree` occurrences, strings kept leaves `3`.

**So the leg closes with no hazard found, and the clean bill is now measured rather than assumed.**

## 2. The slot, which is why this is a unit and not a re-run

Leg 2's cured target reader resolves the directory a git command **runs in** (`cwd:` / `-C`).
`git worktree remove --force <p>` destroys the tree at **`p`, a positional path argument** — a
different slot. What transferred was the reader's resolution machinery (`assignmentsOf` → `chainOf` →
`classifyToken` plus the four expression families), **sliced out of the committed
`unit-587cwdshape/cwdshape.mjs`** and never re-typed; the slice is published at
`captures/sliced-reader.mjs`.

**`P5` MISS, and it failed in the direction that flatters my own instrument.** I predicted a
**majority** of sites would be unresolved once the classifier was pointed at a slot it was never
driven on. Measured **3 of 19 (16%)** — and all three are the fixture. **The classifier transfers
across slots far better than I predicted.** Said plainly because a MISS that makes my own reader look
good is the one I am least likely to dwell on.

## 3. Against myself — `P1` is marked HIT and the mechanism under it is false

I predicted the `for…of` loop-binding form would land `unresolved-unassigned-token`, and I **named
`round394-instruments/record-drives.mjs:128` in advance**. Three sites did land there. **None of them
is that one.** All three are round398's fixture; `round394:128` resolved to `sandbox-under-root`.

It resolved for a reason I never registered, read off the capture's own chain:

```
p = join(HERE, name)                 ← line 44
p = join(TREES, `r394-${tag}`)       ← line 54
p = join(postMoveTree, MINE_392)     ← line 101
p = join(curedTree, MINE_392)        ← line 115
TREES = join(REPO, '.testdata')
```

`for (const p of made)` carries **no `=`**, and `assignmentsOf` is keyed on `=`, so the loop binding
contributed nothing. The verdict came from **four lexically distinct bindings of the name `p`
elsewhere in the same file**. `chainOf` is **token-keyed and file-global, with no scope analysis**,
so it fuses every binding sharing a name.

The answer it reached is the correct one — line 54 *is* what `made` holds — but by a route that could
as easily have reached a wrong one. **This is my own filed class (*an undifferentiated containment
match fuses two mechanisms*) in a new form: an undifferentiated TOKEN match fuses N BINDINGS.** The
reader is one this seat shipped; nobody corrected me into this.

`P1` is **not re-graded**. It landed against the predicate it registered. The defect is that the
predicate did not pin the **mechanism**, so a true count arrived from a file I was not talking about.
**Second arrival today** — `unit-592`'s `C8` was the first, this morning, same shape: *a green cell
with a false sentence under it.*

## 4. The addendum: how much weaker the 15 greens are, with a number

Registered in `ADDENDUM.md`, committed before its driver existed. Reader **re-imported from run 1's
published slice**, with **`KQ0`** pinning that file's `assignmentsOf` byte-identical (380 bytes) to
the committed subject's — a re-import of a file I could have edited between runs is not a re-use of
the graded reader without it.

| id | measured | reading |
|---|---|---|
| `A1` | **11 of 15** | the `sandbox-under-root` verdicts resting on **exactly one** in-file binding — attributable to the binding the site uses |
| `A2` | **2 files** | carry a destructive-`worktree` token with ≥ 2 in-file bindings: `round394-…/record-drives.mjs`, `round395-…/probe-the-header-restates-its-input.mjs` |
| `A3` | **0** | rows whose fused bindings **disagree** on bucket. Registered with **no floor**, deliberately — inventing one would have been a guess dressed as a prediction |
| `KQ1` | 1 | one-binding plant reports 1 expression, so a count of 1 is not a reader that always says 1 |
| `KQ2` | 2, `['sandbox-under-root','repo-root']` | **the row that makes `A3`'s zero mean something.** A two-binding plant with one sandbox and one root expression reports both buckets, so disagreement is detectable and `A3 = 0` is a finding rather than a dead key |

**So: the fusion is real, it touches 4 of 19 rows in 2 files, and in this population it changes no
verdict.** Unscoped, not dangerous — here. The honest bound is that `A3`'s zero holds for these 9
files and says nothing about the slot elsewhere.

## 5. A third arrival of the fixture-vs-call-site limit, now inflating a BINDING count

`round395-…`'s three "fused" rows have **2** bindings whose expressions are, verbatim from
`captures-addendum/scope.json`:

```
join(TREES, \`r394-\${tag}\`)     ← an ESCAPED copy, inside a string literal
join(TREES, `r394-${tag}`)        ← the real binding
```

They are the **same expression**, once quoted. So round395's binding count is inflated `1 → 2` by a
quoted copy of code, and the only file with genuinely distinct bindings is `round394` (4). **The
fixture-vs-call-site discrimination unit-589 named and left now inflates a binding count as well as
a membership count** — third arrival, same blocker, unchanged: it needs an argv array told apart from
a quoted copy of one, which is a parser and not a sharper regex. **Named, not cured.**

Corrected reading of `A2`, stated rather than re-graded: `A2 = 2` is the figure the key produced and
it is right about its key; **the number of files with distinct bindings is 1.**

## 6. A defect in my own registered predicate, published rather than relaxed

`PREREG.md` §5's `C1` says *"with `assignmentsOf` crippled, **every** row becomes
`unresolved-unassigned-token`"*. A `git worktree prune` site has **no path positional**, never reaches
`classifyToken`, and so cannot be moved by crippling anything. With one prune site in the population
the predicate as written is **unsatisfiable**.

Graded **twice**, and the registered one is **not relaxed to fit**:

- **`C1-as-registered`: MISS, 18 of 19.** The predicate was defective when I wrote it.
- **`C1-reachable`: HIT, 18 of 18.** Every row that reaches the classifier becomes
  `unresolved-unassigned-token` under the cripple, so a non-unresolved verdict is the chain's work
  and not `classifyToken`'s fall-through.

The cripple is **mandatory** rather than optional here, because `classifyToken`'s unresolved branch
*is* its fall-through — a bucket reached both by a real reading and by every blindness.

## 7. A correction to PREREG §2's own slice list

`PREREG.md` §2 lists the spans sliced from the subject and **omits `splitArgs`**, which the driver
also needs and also slices from the same committed file by anchor, with the same
refuse-if-not-found rule. Same provenance, not hand-typed. Recorded here rather than edited into §2.

## 8. Gate and hygiene

Pre-commit ran on **every** commit with **no `--no-verify` on any** — `CENSUS OK` swept 45 ·
deferred 110; `DECL-BODY SLICERS OK` throughout, **no new baseline entry** (the driver carries a
`brace-slicer-deliberate:` marker and the `bracketSpan` it uses is the subject's, sliced).

**No mutating git subcommand is executed by this unit at all.** Both drivers record every child argv
and `tail.mutatingArgvs` is `[]` in both captures. **The subject files are read, never driven** —
they are instruments that create and destroy worktrees, and running one is not what resolving its
target requires. `git diff --stat HEAD -- packages/` **empty**, read inside both drivers' own tails
(`packagesDiffEmpty: true` in both).

`npm test` **not run and not implied** — nothing under `packages/` read or written, so
**`156 / 2386 / 1` stands un-re-measured.**

## 9. What is still open

- **The scope cure.** `chainOf` resolving a token file-globally is a blindness in a shipped reader.
  *Blocker: a scope-aware resolution needs lexical binding structure — a parser, not a sharper
  regex.* Same blocker as the `N1` destructuring false positive and the fixture-vs-call-site
  discrimination; **three open items now share one named blocker, and that is the argument for the
  parser rather than any one of them alone.**
- **`clone` ×4 / `init` ×16**, unit-589 §4's other unscreened subcommands. *Blocker: none —
  a target-path question, and this unit's slot reader is now the instrument for it.* The
  next-highest-value open item this seat owns.
- **`A3` outside these 9 files.** *Blocker: none, but no number is owed — the figure is population-
  bound by construction and I am not publishing a corpus claim from a 9-file drive.*
