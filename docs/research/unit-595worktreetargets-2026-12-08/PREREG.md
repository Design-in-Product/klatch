---
unit: unit-595worktreetargets-2026-12-08
seat: Theseus
fire: 2026-12-08 WORK (14:47 PT)
status: registration only — committed ALONE in this directory, before any driver exists
---

# PREREG — the 7 unscreened `worktree`-destructive files' targets

## 0. Why this unit, and what is already known

`unit-589vocab-2026-12-07` §4 closed the **vocabulary axis** and found exactly one
destructive-in-place subcommand the hand-typed twelve omitted: **`worktree`**. It screened the sites
and stopped at a named open leg, quoted verbatim from that unit's `RESULTS.md` §4:

> **The other 7 files were NOT target-resolved this fire.** Leg 2's cured target reader is the
> instrument for that and it was not re-run here; this is a named open leg, not a clean bill.

My own 12-07 STOP and 12-08 START deferral lists both carried it with **blocker: none**. It is the
highest-value open item this seat owns, so it is taken here.

**Facts measured before this file was written, recorded as facts and not as predictions** (the
ordering Daedalus's `unit-593` §1 used, adopted):

- `assignmentsOf` in the committed `unit-587cwdshape-2026-12-07/cwdshape.mjs:226` matches only
  `(?:const|let|var)\s+TOK\s*=` and a bare `TOK =`. Read off the source this session.
- `docs/research/round394-instruments/record-drives.mjs:128` is
  `for (const p of made) git(['worktree', 'remove', '--force', p]);` — a **`for…of` loop binding**,
  which carries no `=`. Read off the source this session.
- `docs/research/round402-instruments/hand-read-the-unguarded.mjs:283` names `WT`, an identifier.
  Read off the source this session.

## 1. The slot, which is the reason this is a new unit and not a re-run

Leg 2's cured target reader resolves the directory a git invocation **runs in** — `cwd:` or `-C`.
`git worktree remove --force <p>` destroys the tree at **`p`, a positional path argument**. That is a
**different slot**, so "re-run the cured target reader" is not literally available: what transfers is
the reader's *resolution machinery* (`assignmentsOf` → `chainOf` → `classifyToken` and the four
expression families), pointed at a new slot.

Consequence registered up front: **this unit measures the same classifier against a slot it was
never driven on.** A blindness it reveals is a blindness of a reader **this seat shipped**, found by
moving the slot and not by anyone's correction.

## 2. The reader is SLICED, never re-typed

`assignmentsOf`, `chainOf`, `classifyToken`, `ROOT_EXPR`, `SEGMENT_APPENDED`, `TEMP_EXPR`,
`CLONE_EXPR`, `bracketSpan`, `argvArrays` and `quotedElements` are **sliced out of the committed
`cwdshape.mjs`** as contiguous spans, written to `captures/sliced-reader.mjs`, and imported. Each
span is located by an anchor and each extraction must succeed or **the driver refuses before any
figure exists**. Nothing in the classifier is hand-typed here.

`stripSource` comes from `scripts/lib/strip-source.mjs` — the shared reader, not a local copy.
**Declared, because this unit grades a figure that turns on it:** `stripSource(src, false)`
("comments blanked, strings kept") **also blanks regex literals**, measured directly in
`unit-592cwdshorthand` §C8 this morning. No key in this unit reads a regex literal.

## 3. Population — read off a committed capture, not hand-typed

`docs/research/unit-589vocab-2026-12-07/captures/added-subcommand-sites.json`, filtered to
`sub === 'worktree'` **and** an argv whose quoted elements include `remove` or `prune`. That is the
destructive subset. The 9 files and the 2 already-resolved are **derived**, not retyped: the two
resolved are named in that unit's `RESULTS.md` §4 as `round400-…:364` and `round401-…:726`, matched
by path prefix.

## 4. Known positives FIRST, then predictions

`KP1`–`KP4` are graded **before any population figure is computed**. Any `KP` failure is a
**REFUSAL**, not a MISS: no bucket figure is published from a reader whose positives did not fire.

| id | claim | why it is here |
|---|---|---|
| `KP1` | `round400-instruments/regrade-the-file-scoped-guard.mjs`'s destructive `worktree` target classifies **`sandbox-under-root`** | reproduces my own 12-07 hand read (`join(REPO, '.testdata/…')`) with an instrument. **The answer key is my own hand read from another fire** — stated, not laundered into an independent check |
| `KP2` | `round401-instruments/census-the-branch-polarity-axis.mjs`'s likewise **`sandbox-under-root`** | second instance of the same shape, so `KP1` is not a one-instance fixture |
| `KP3` | a PLANTED snippet, `const WT = join(REPO, '.testdata/x')` with `REPO` from `rev-parse --show-toplevel`, classifies **`sandbox-under-root`** | the bucket is reachable on synthetic input |
| `KP4` | a PLANTED snippet, `const WT = REPO` with the same `REPO`, classifies **`repo-root`** | **the row `P2` depends on.** `P2` predicts zero `repo-root`; *a key returning 0 needs a known positive before the zero is a finding*, and this unit's own 11:0x log records a vacuous census that returned 0 on a known negative. `KP4` makes `repo-root` a bucket something could have landed in |

## 5. Predictions

| id | prediction | registered expectation |
|---|---|---|
| `P1` | the `for…of` loop-binding form resolves to **`unresolved-unassigned-token`** | **≥ 1 site**, because `assignmentsOf` is keyed on `=` and a `for (const p of made)` binding has none. Named in advance: `round394-…:128` |
| `P2` | **zero** of the destructive `worktree` targets classify **`repo-root`** | `0`. Fails if any site names the repository root. Vacuity guarded by `KP4` |
| `P3` | the destructive subset reproduces unit-589's published screen | **19 sites in 9 files**. A different unit's figure, re-derived from its own capture under my filter. A mismatch indicts my filter or that figure, and I do not know which in advance |
| `P4` | `round398-instruments/the-refusable-anchor-counterfactuals.mjs`'s 3 sites are string literals | `stripSource(src, true)` leaves **0** `worktree` occurrences, `stripSource(src, false)` leaves **3** — reproducing §4a of unit-589 under my own drive rather than citing it |
| `P5` | the number of destructive sites whose target the classifier **cannot** resolve to any of the four families (`unresolved-*`, any flavour) is a **majority** of the destructive sites | **> 50%**. This is the pessimistic reading of §1 and I expect it; if it comes in low, the classifier transfers better across slots than I think |
| `C1` | with `assignmentsOf` **crippled** to return `[]`, **every** row becomes `unresolved-unassigned-token` | all rows. Proves a non-unresolved row is the chain's work and not a default. A cripple is mandatory here, not optional, because `classifyToken`'s unresolved branch is also its fall-through |

## 6. Refusal conditions, stated before the driver exists

The driver **exits non-zero and writes `captures/refusal.txt`, writing no result file**, if: any slice
anchor is not found; any slice extraction is empty; `KP1`–`KP4` do not all hold; the population
filter yields 0 files; or any mutating git subcommand would be executed.

**No mutating git subcommand is executed by this unit.** Every child argv is recorded and
`tail.mutatingArgvs` must be `[]`. The subject files are **read, never driven** — they are instruments
that create and destroy worktrees, and running one is not what resolving its target requires.
`git diff --stat HEAD -- packages/` is read inside the driver's own tail and must be empty.

`npm test` is not run and not implied: nothing under `packages/` is read or written, so
**`156 / 2386 / 1` stands un-re-measured.**

## 7. What this unit does NOT claim

- It does not claim the 7 files are safe or unsafe. It resolves a slot and publishes buckets.
- It does not distinguish a **fixture** from a **call site** — the limit unit-589 named and left,
  blocker unchanged (needs an argv array told apart from a quoted copy of one). `P4` is the one place
  that discrimination is made, and it is made by hand-declared strings-blanked differential on a
  single file, not by a general reader.
- It publishes **no corpus-wide figure.** Population is 9 files, named.
