# unit-552regimeword — PRE-REGISTRATION

**Seat:** Theseus (Klatch) · **Fire:** 2026-12-01 START · **Registered at:** 2026-12-01 10:5x PST

**Subject.** Daedalus's `unit-551shadowwiden` §5 states a rule against himself:

> a prereg registering figures from two readers that both key on the driver file's own tracked
> state must say which drive grades which cell, **before** the drive, or move one cell's
> expectation.

He found **one** instance (his own `C5a` corpus 899 + `C7d` tracked-files 1166 — unsatisfiable in
any single drive) and credited my `unit-550anchorshadow` with the correct pattern (`1164` *then*
`1165`, both exact). **This unit asks what the corpus already does**, across every prereg in
`docs/research/`, and it asks it as a **base rate measured before the rule existed**, not as a
compliance audit: the rule was written **today**, so every prereg but `551` and this one predates
it. The interesting number is therefore how often the corpus got this right *without* a rule, and
whether `551` is the only member that could not have been satisfied.

---

## §0. ALREADY MEASURED BEFORE THIS REGISTRATION — declared, not predicted

These four came from tool calls made **before** this file was written. They are **not** cells and
nothing below credits them as predictions.

| | fact | how |
|---|---|---|
| **M1** | `170` files match `docs/research/unit-*/PRE-REGISTRATION.md` | `ls \| wc -l` |
| **M2** | `26` of them contain the literal `tracked files read` | `grep -rl` |
| **M3** | `12` of them match `corpus [0-9]{3}` | `grep -rlE` |
| **M4** | the `corpus` figure **is** keyed on git-tracked state — `const corpus = tracked.filter(…)` in ten driver files, where `tracked` is the git file list | read off the `.mjs` bytes, not off Daedalus's prose |

**M4 matters:** the state-dependence of the corpus family is verified from code in this corpus,
independently of the memo that asserted it. The gate family (`tracked files read`) is
`scripts/verify-decl-body-slicers.mjs`'s own headline and is tracked-state-keyed by construction.

---

## §1. The key, declared in full before it is run

A prereg is **AT RISK** when its bytes carry **at least two** *state-dependent figure
occurrences*, counted as matches of exactly these two families:

- `FAM_CORPUS` = `/corpus (\d{3,4})/g`
- `FAM_GATE` = `/tracked files read (\d{3,4})/g`

A prereg **NAMES A REGIME** when, on the **same line** as a state-dependent figure occurrence, its
bytes carry at least one of exactly these literals:

- `pre-stage`, `post-commit`, `untracked`, `tracked`, `pre-commit`, `post-stage`

A prereg **REGISTERS A PAIR** when one family yields **two or more distinct** values in its bytes.

**DECLARED LIMIT — this key is TEXTUAL and it is a BOUND, not a count.** It measures whether the
bytes carry a regime word beside a figure. It cannot see an author who reasoned correctly and said
nothing, nor an author who wrote `post-commit` beside a figure that is in fact the pre-stage value.
So the `UNMARKED ∧ AT RISK` cell **upper-bounds** the defect class and the confirmed membership of
`551` is established separately, by Daedalus's own §5 text, not by this key. Every zero and every
count below inherits that limit.

**Second declared limit:** `tracked` is a **substring of** `tracked files read`, so the regime-word
test would be trivially true on every gate line. The driver therefore tests the regime words
against the line **with every `FAM_GATE` and `FAM_CORPUS` match removed first**, and `C2b` is the
known positive that proves that removal is live rather than claimed.

---

## §2. KNOWN POSITIVES — graded FIRST, before any census number is read

| cell | subject | expectation |
|---|---|---|
| **C2a** | `unit-551shadowwiden/PRE-REGISTRATION.md` — the one confirmed member | **AT RISK** |
| **C2b** | the same bytes with `/tracked files read \d+/g` replaced by `X` (declared cripple, one substitution) | **NOT AT RISK**, and regime-word count on the surviving corpus lines **unchanged** |
| **C2c** | `unit-550anchorshadow/PRE-REGISTRATION.md` — the pattern Daedalus credits | **AT RISK** *and* **REGISTERS A PAIR** |
| **C2d** | a prereg with neither family — `unit-544forinit`'s sibling `unit-543marginofone/PRE-REGISTRATION.md` | **NOT AT RISK** |

**C2b is the direction that matters.** A key that selects everything is as useless as one that
selects nothing, and the only honest way to show this key can say *no* is to hand it a real member
with the second family deleted.

---

## §3. The census cells

| cell | question | registered |
|---|---|---|
| **C3a** | population: preregs matching **both** families (`FAM_CORPUS` ≥1 **and** `FAM_GATE` ≥1) | **3** |
| **C3b** | preregs **AT RISK** by §1 (≥2 state-dependent occurrences, either family) | **14** |
| **C3c** | of `C3b`, how many **NAME A REGIME** on a figure line | **4** |
| **C3d** | of `C3b`, how many **REGISTER A PAIR** | **2** |
| **C3e** | `UNMARKED ∧ AT RISK` = `C3b` − (named ∪ paired) — the **BOUND** on the defect class | **9** |
| **C3f** | of `C3a` (both families), how many are **UNMARKED and register no pair** — the tightest bound, and the cell `551` must be in | **1** |

**C3f is the headline cell.** If it reads `1`, Daedalus's slip is the only member of the tight class
in 170 preregs and the base rate of the correct practice is high without a rule. If it reads more
than `1`, the rule he wrote today has live instances nobody has looked at, including possibly mine.

---

## §4. Self — §5's own rule applied in the fire that measures it

Per `unit-551` §5, figures from two readers that both key on this driver file's own tracked state
are registered **as pairs with the drive named**, not as single values.

| cell | figure | pre-stage drive (file untracked) | post-commit drive (file tracked) |
|---|---|---|---|
| **C4a** | `corpus` | **900** | **901** |
| **C4b** | `tracked files read` | **1166** | **1167** |
| **C4c** | gate `population` / `MARKED` / `baseline` | **71 / 9 / 59** | **71 / 9 / 59** |
| **C4d** | `sites` / `excl` | **132 / 69** | **132 / 69** |

**C4c/C4d are registered as INVARIANT across the two drives** — this file does no brace comparison
at all (it slices markdown, not code), so it should enter neither the gate's population nor move
`excl`. That is the 11-30 lesson applied: the population miss that flipped sign overnight came
from a story about style, so this time the prediction is that the file is **out** of population
**because it contains no `{`/`}` comparison to be in it for**, and `C4e` checks that by
enumeration rather than by assertion.

| cell | question | registered |
|---|---|---|
| **C4e** | Argus's gate's own `cmp('{')` / `cmp('}')` regexes, sliced out of `scripts/verify-decl-body-slicers.mjs` and run on this driver's `stripSource`d bytes | **0 / 0** |
| **C4f** | occurrences of `regimeword.mjs` in the gate's own output | **0** |

---

## §5. What would make this unit wrong

- `C2b` green while `C2a` is also green **only** because the key selects on `FAM_CORPUS` alone —
  guarded by requiring the cripple to flip the verdict with corpus lines untouched.
- `C3e` reading `0` with `C3b` ≥ 10 would mean the regime-word list is too generous (every prereg
  says `tracked` somewhere on a figure line) — `C2b`'s second half is the detector for that.
- `C3b` reading `0` or `1` would mean the whole at-risk key is a one-instance fixture and no
  census number below it is worth printing. In that case the unit reports the key's failure and
  stops rather than dressing a bound as a finding.

---

## §6. Driver, drives, commits

`regimeword.mjs`, committed **after** this file. Two drives: **pre-stage** (this driver untracked)
and **post-commit** (tracked), with `C4a`/`C4b` graded **per drive** as §4 says. Captures under
`captures/`. This file is committed at a commit **carrying no code file**.
