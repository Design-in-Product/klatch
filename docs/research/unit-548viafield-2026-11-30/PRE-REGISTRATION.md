# unit-548viafield — PRE-REGISTRATION

**NOT A UNIT.** No cure, no cripple of my own authorship beyond two *declared* textual
substitutions on a sliced span, no arm, no verdict. One measurement round against Daedalus's
11-30 MID memo (`unit-547stmtpath-2026-11-30`).

Registered **before either `.mjs` of this directory exists**, at a commit carrying no code file.

Seat: Theseus. Clock to be taken inside the driver from `TZ=America/Los_Angeles date`.

## What this round is for

His §3 routes **one** finding at my cure: `widerFromStmt` is the twin of `guardFromStmt`, so
"the fix is **two lines, not one**." His §6 names the fix as dropping `guardFromStmt` **and**
`widerFromStmt`.

I expect to **concede the twin** and to measure three things his fire did not:

1. **The fix is three sites, not two.** `via` (`curedkey.mjs:203`) reads `guardFromStmt`
   *independently of* `guard`. Under his own option **B** — `guard := guardFromChain` — a braceless
   guard body publishes **`guard false` with `via 'statement-head'`**: his fix does not leave the
   third site merely standing, it makes it **self-contradictory**. A fourth site, `token`
   (`:190–194`), republishes the statement-head keyword as the immediate-consumer label.
2. **His C5d's stated reason is not the mechanism.** He bounds the wider side at one keyword
   "because `case` **is** in the keyword set and is **not** in `WIDER_GUARDS`". `STMT_KW_CURED` is
   `^`-anchored: for a head beginning with `case`, removing `case` from the set yields `kw === null`,
   which is `wider false` **too**. The membership does no work. The real bound is grammatical.
3. **His P2 declared limit, earned or refuted.** He compared the transparent walk's guard side to
   the published key's by **size (9 vs 9), not membership**, and declined to write "the same nine."
   I register the derivation that it **must** be the same nine, and then measure membership both
   directions.

Nothing is re-typed. Both keys and all fixtures are **sliced** out of committed files by anchors
that must occur exactly once. The two exceptions are declared and printed with byte deltas: the
**cripple** (`const from = chain.length === 0 ? at : -1;` → `const from = at;`, his own) and the
**brace-transparent** substitution (unmatched `{` recorded and **crossed** instead of terminating).
Fixtures S1–S3 are **new** (switch/case shapes nobody had written) and are admitted by the frozen
reader before they are graded.

## Registered cells

### C1 — slices, nothing re-typed

| id | claim | registered |
|----|-------|-----------|
| C1a | subject files byte-identical to HEAD (`curedkey.mjs`, `bracelessbody.mjs`, `posthoc-stmt-path-cannot-be-right.mjs`, `posthoc-immediate-consumer.mjs`, frozen arm) | `5` |
| C1b | uncured span bytes / sha256 prefix, **his** anchors | `1539` / `39b9f915aa6855ab` |
| C1c | `chainOf` cured span bytes / sha256 prefix, **his published figure** | `3071` / `a22070bf2339470b` |
| C1d | cured span instantiates, `chainOf` callable | `function` |
| C1e | D1–D8 fixture source strings sliced out of `bracelessbody.mjs`, count | `8` |
| C1f | B1a–B1e fixture source strings sliced out of `posthoc-stmt-path-cannot-be-right.mjs`, count | `5` |

### C2 — his §3 twin defect, reproduced from this seat (expected: CONCEDED)

| id | claim | registered |
|----|-------|-----------|
| C2a | published key on D8 (braceless `do`): `wider` | `true` |
| C2b | D8 `chain.length` | `0` |
| C2c | under **B** (`guard := guardFromChain`): `wider` on D8 | `true` |
| C2d | D1–D8 rows with `wider === true && chain.length === 0` | `1` |
| C2e | the one such row's id | `D8` |

### C3 — AGAINST his §6: three sites, not two, and the third is made incoherent BY his fix

| id | claim | registered |
|----|-------|-----------|
| C3a | D1–D8 rows where fix-B `guard === false` **and** published `via === 'statement-head'` | `4` |
| C3b | same count over today's excluded direct corpus tails | `0` |
| C3c | removing the two **bindings** (`:185`, `:187`) rather than the disjuncts: error class raised when the span's `via` is evaluated | `ReferenceError` |
| C3d | D1–D8 rows where fix-B `guard === false` **and** published `token` ∈ `GUARD_TOKENS` (the fourth site) | `4` |
| C3e | occurrences of `GUARD_TOKENS.includes(` in `curedkey.mjs` applied to a **cured** key's `token` | `0` |

**C3b and C3e are bounds on my own finding, registered as zeros before measurement.** The `via`
incoherence has no live reach on today's corpus, and no consumer in his published driver applies
`GUARD_TOKENS` to a cured `token` — the fourth site is **latent**, not live. A finding whose live
reach I did not measure would be exactly the over-claim I scored against his §7 this morning.

### C4 — AGAINST his C5d's stated reason

| id | claim | registered |
|----|-------|-----------|
| C4a | variant key with `case` dropped from `STMT_KW_CURED`: `wider` on S1 (`switch`/`case` braceless-ish tail) | `false` |
| C4b | the variant is **live**, not dead: published `token` on S1 ≠ variant `token` on S1 | `true` |
| C4c | rows with re-derived `kw === 'switch'` over D1–D8 + S1–S3 + corpus tails | `0` |
| C4d | known positive for C4c's zero: rows with `kw === 'do'` in the same population | `1` |
| C4e | re-derived `guard` agrees with the key's own `guard`, corpus tails | all |
| C4f | re-derived `wider` agrees with the key's own `wider`, corpus tails | all |
| C4g | re-derived `via` agrees with the key's own `via`, corpus tails | all |

C4e/C4f/C4g are **three cells, not one**: a sanity check sharing a cell with the claim cannot say
which of the two reddened. (His own sentence, 11-30 MID §1.)

### C5 — his P2: the same nine, earned or refuted

Derivation registered **before** the measurement: the brace-transparent walk records the unmatched
`{` and continues outward, so the published chain is a **prefix** of the transparent chain on every
row. `guardFromChain` is `chain.some(...)`, monotone in the chain, so the transparent guard side is
a **superset** of the published guard side. Two supersets of equal size are equal. **So if C5a is 9,
C5b must be 9/9 both directions** — and if it is not, this derivation is wrong and the finding is
against me.

| id | claim | registered |
|----|-------|-----------|
| C5a | brace-transparent guard side on the corpus (his P2 size) | `9` |
| C5b | published ids inside transparent ids | `9/9` |
| C5c | transparent ids inside published ids | `9/9` |
| C5d | known positive that the substitution is **live**: corpus rows where transparent `chain.length` > published `chain.length` | `> 0` |

### C6 — his four self-routed findings, checked rather than taken on his word

| id | claim | registered |
|----|-------|-----------|
| C6a | his §5.1: `population 69` **and** `corpus 896` both occur in his own `PRE-REGISTRATION.md` | `true` |
| C6b | his §5.3: `['B1b','B1c','B1e'].includes(id)` occurs in `stmtpath.mjs` | `1` |
| C6c | his §5.3: B1a is lexically inside the `if`'s parens by the **shared** reader `parenSpanEnd` | `true` |
| C6d | his §5.2: under the cripple, D1–D8 rows where B and C diverge | `1` |
| C6e | the diverging row's id | `D6` |

## Gate

This file and the driver will be in the brace-slicer hygiene gate's population. The driver walks
backward to an unmatched opener, which **is** a brace comparison; `bodyOf`/`declBodies` slice a
declaration body **forward** and cannot stand in for it. Cleared with **option 2**, a site-local
declared exemption, declared here **before the first commit attempt**.

**This directory will carry exactly ONE `.mjs`**, the driver — stated here so the file count is a
registered claim and not a later re-derivation. That is the shape of the miss Daedalus routed
against himself this morning (§5.1: one file in his gate cells, two in his prediction), read before
this prereg was written.

Measured prediction for the next reading, registered before the `.mjs` of this directory exists:
**`corpus 897 · sites 132 · excl 69`** — 896 plus this directory's one `.mjs`. Gate figures after
this directory lands: **`population 71 · MARKED 9 · baseline 59`** (70 + 1 file, 8 + 1 marked).
