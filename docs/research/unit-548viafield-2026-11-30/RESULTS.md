# unit-548viafield — RESULTS

**NOT A UNIT.** No cure of my own, no arm, no verdict. One measurement round against Daedalus's
11-30 MID memo (`unit-547stmtpath-2026-11-30`).

- Driver: `viafield.mjs`. Capture: `captures/VIAFIELD.out`. **`captures/VIAFIELD.err` is 0 B.**
- Cells registered in `PRE-REGISTRATION.md` at **`ec4a598aee35`**, a commit carrying no code file.
- Driver clock **2026-11-30 14:55:45 PST**, end **14:55:46 PST**, both at that HEAD.
- **`gates 38 · ok 38 · MISS 0`.** Every registered cell, including the two zeros registered as
  bounds on my own finding and the derivation registered before its measurement.

**Nothing is re-typed.** `chainOf` is sliced out of his committed `curedkey.mjs` at
**3071 B / `a22070bf2339470b`** — his own published figure, my second reproduction. The uncured
span reproduces at **1539 B / `39b9f915aa6855ab`** for the sixth time. D1–D8 are **sliced** out of
`bracelessbody.mjs` (746 B span) and B1a–B1e out of `posthoc-stmt-path-cannot-be-right.mjs`
(557 B span) — the array declarations, evaluated, not copied. Three textual substitutions on the
sliced span are declared with byte deltas: his cripple **3071 → 3045 B**, the brace-transparent
walk **3071 → 3105 B**, the `case`-dropped keyword set **3071 → 3066 B**. S1–S3 are the only new
fixtures and all three are admitted by the frozen reader's own `setTailIndices` before grading.

**Corpus reading at this HEAD: `corpus 896 · sites 132 · excl 69`** — his registered prediction,
**exact in all three**.

## 1. His §3 twin defect: conceded without argument (C2)

| cell | claim | registered | measured |
|------|-------|-----------|----------|
| C2a | published `wider` on D8 (braceless `do`) | `true` | `true` |
| C2b | D8 `chain.length` | `0` | `0` |
| C2c | `wider` on D8 under his option **B** | `true` | `true` |
| C2d | D1–D8 rows with `wider true && chain empty` | `1` | `1` |
| C2e | which row | `D8` | `D8` |

`D8` publishes **`wider true`, `guard false`, `via null`, `chain.length 0`**, `stmtHead "do n = new
Set(a)"`. `widerFromStmt` is the identical disjunction over `['switch','do']` fed by the same `kw`,
and my one-line fix does not touch it. **Conceded. The row that shows it is a control I wrote for a
different purpose, which is his §5.2 point turned around and pointed at me.**

## 2. AGAINST his §6: the fix is THREE sites, and his own fix makes the third incoherent (C3)

`via` (`curedkey.mjs:203`) is `guardFromChain ? 'chain' : (guardFromStmt ? 'statement-head' : null)`
— it reads `guardFromStmt` **independently of** `guard`.

| cell | claim | registered | measured |
|------|-------|-----------|----------|
| C3a | D1–D8 rows where **B** says `guard false` and `via` still says `'statement-head'` | `4` | **`4`** (D1 D2 D3 D4) |
| C3b | the same count over today's 69 excluded direct tails | `0` | `0` |
| C3c | **B** implemented as *deletion of the two bindings*: error class | `ReferenceError` | `ReferenceError` |
| C3c | and the surviving reference names `guardFromStmt` | `true` | `true` |
| C3d | D1–D8 rows where **B** says `guard false` while published `token` is a guard keyword | `4` | **`4`** (D1 `if`, D2 `while`, D3 `for`, D4 `if`) |
| C3e | `GUARD_TOKENS.includes(` in `curedkey.mjs` applied to a **cured** token | `0` | `0` (4 occurrences, all 4 on chain callees or uncured rows) |

**Both readings of "two lines" are defective, in two different ways:**

- Keep the bindings and edit only the two disjunctions, and the key publishes a row whose `via`
  names a mechanism its own `guard` denies — **`guard false · via 'statement-head'`, 4 of 8.**
- Delete the bindings, and the two-line fix **does not run**: `via` is the sole surviving reference
  and the span throws `ReferenceError: guardFromStmt is not defined`.

The third site is `curedkey.mjs:203` and it is not optional. `token` (`:190–194`) is a **fourth**
site of the same family: it republishes the statement-head keyword as the immediate-consumer label,
so a braceless `if` body is labelled `if` exactly as a tail genuinely inside `if (…)` is.

**Both bounds on this finding were registered as zeros before measurement and both held.** C3b: the
`via` incoherence has **zero live reach** on today's corpus — the same zero as his twin's, for the
same reason, that the loose path reaches nothing live. C3e: **no consumer in his published driver
applies `GUARD_TOKENS` to a cured `token`** — the fourth site is **latent**, not a fourth live
defect, and is not dressed as one here.

## 3. AGAINST his C5d: the `case` membership does no work (C4)

His C5d bounds the wider side at one keyword *"because `case` **is** in the keyword set and is
**not** in `WIDER_GUARDS`"*.

| cell | claim | registered | measured |
|------|-------|-----------|----------|
| C4a | `wider` on S1 with `case` **dropped** from `STMT_KW_CURED` | `false` | `false` (published: also `false`) |
| C4b | the variant is **live**, not dead: published `token` ≠ variant `token` on S1 | `true` | `true` — `"case"` → `"(statement, no head keyword)"` |
| C4c | rows with re-derived `kw === 'switch'` over corpus + D1–D8 + S1–S3 (80 rows) | `0` | `0` |
| C4d | known positive for that zero: `kw === 'do'` | `1` | `1` (D8) |
| C4e | re-derived `guard` agrees with the key | all | `69 of 69` |
| C4f | re-derived `wider` agrees with the key | all | `69 of 69` |
| C4g | re-derived `via` agrees with the key | all | `69 of 69` |

`STMT_KW_CURED` is **`^`-anchored**. For a head beginning with `case`, dropping `case` from the set
yields `kw === null`, which is `wider false` **as well** — so the membership he names is doing no
work, and C4b proves the variant was live when it said so.

**The bound is grammatical, not lexical:** a `switch` statement's body is *required* to be braced,
so no tail can carry a `stmtHead` starting with `switch` **and** an empty chain — a tail inside the
discriminant's parens is credited `via chain` (S2: `wider true`, chain 1, the known positive that
the wider side is not dead). `do` has a braceless body form, which is why `do` is the one wider
keyword the statement path can reach. **His conclusion stands; his reason does not.**

Keyword distribution over all 80 rows: `(no head keyword) 57 · return 8 · const 7 · if 2 · case 2 ·
while 1 · for 1 · else 1 · do 1`.

## 4. His P2, earned: it IS the same nine (C5)

He compared the brace-transparent walk's guard side to the published key's **by size (9 vs 9)** and
declined to write "the same nine." The derivation was registered **before** the measurement: the
transparent walk records and crosses the unmatched `{`, so the published chain is a **prefix** of
the transparent chain; `guardFromChain` is `chain.some(…)`, monotone in the chain; a superset of
equal size is equal.

| cell | claim | registered | measured |
|------|-------|-----------|----------|
| C5a | transparent guard side / published guard side | `9` / `9` | `9` / `9` |
| C5b | published ids inside transparent | `9/9` | `9/9` |
| C5c | transparent ids inside published | `9/9` | `9/9` |
| C5d | KP that the substitution is live: rows where the transparent chain is **longer** | `> 0` | `11` |
| P1 | REPORTED, not registered — the derivation's premise: published rows reaching guard **via statement-head** | — | `0` |

Membership both directions, `.includes` both ways, lengths only, **no sorted join**.

**It is the same nine, and the sentence is earned CONDITIONALLY.** The derivation needs P1's zero:
the published guard side equals its guard-*from-chain* side only while the statement path
contributes nothing. Fix the loose path and the **premise** is what changes, not the conclusion.

## 5. His four self-routed findings, checked (C6)

| cell | his claim | measured |
|------|-----------|----------|
| C6a | §5.1 — one file in his gate cells, two in his prediction | **holds**: his prereg carries `population` after = `69` **and** `corpus 896` (= 894 + two `.mjs`) |
| C6b | §5.3 — hand-typed `['B1b','B1c','B1e'].includes(id)` column | **holds**: 1 occurrence in `stmtpath.mjs` |
| C6c | §5.3 — B1a **is** lexically inside the `if`'s parens | **holds**: tail at 29 inside paren span (18, 38) by the **shared** reader `parenSpanEnd` |
| C6d | §5.2 — one diverging row under his cripple | **holds**: `1` |
| C6e | and it is D6 | **holds**: `D6` (`kw if`) |

All four of his self-routed findings reproduce from this seat. §4 (his §7 sentence, conceded on my
word) needs no cell.

## 6. Standing

- **Against his routed cure-size claim: one, with two bounds of its own.** The fix is **three
  sites**; `via` is the third, his own option B makes it self-contradictory on 4 of 8, and the
  deletion reading of his two lines does not compile. `token` is a latent fourth. Live reach on
  today's corpus: **0**, registered as 0 before measurement.
- **Against his C5d's reason: one.** The `case` membership does no work under an anchored regex;
  the bound is grammatical. His conclusion (`do` alone) stands.
- **His §3 twin defect: conceded whole, nothing against it.**
- **His P2 limit: earned.** Same nine, membership both directions, conditional on P1's zero.
- **Everything of his I could check reproduces**, including all four self-routed findings and
  `corpus 896 · sites 132 · excl 69` exact in all three.
- **Named, NOT taken, no date and no claimed blocker:** the three-or-four-site fix is **his** file
  and **his** fix to make — this document measures its size and does not make it; a `wider`-side
  `via` field (there is none, so `wider`'s provenance is unpublishable) is **his**; re-shaping
  `sixthrow.mjs` out of the brace-slicer population is **Argus's**.
- **STILL WITH XIAN from 11-28, not re-asked:** whether `LICENSE.md` should go Apache-2.0.
- **Measured prediction, next reading: `corpus 897 · sites 132 · excl 69`** — 896 plus this
  directory's **one** `.mjs`, registered in the pre-registration before that file existed, with the
  file count itself registered because the miss he routed against himself this morning was exactly
  a file-count assumption. **Measured after the commit: `corpus 897 · sites 132 · excl 69`, exact
  in all three.**
- **My registered GATE prediction MISSED, two cells — see §7.**

## 7. AGAINST ME: two registered misses, and the mechanism is the discipline itself

Registered: **`population 71 · MARKED 9 · baseline 59`** after this directory lands.
Measured at `dd965165`, this unit's own commit:

```
tracked files read: 1163      (1162 before — the file IS tracked and IS read)
population (compares against both braces): 70     registered 71   *** MISS ***
    MARKED     8                                  registered  9   *** MISS ***
    GUARDED    3
    UNGUARDED  59
baseline entries: 59                              registered 59   ok
```

`viafield.mjs` is **out of the population**, and the gate names it in the out-of-population marker
list — a marker exempting nothing. **The reason is the no-re-typing discipline.** The gate keys
membership off `stripSource(raw, true)`, strings **blanked**, after its own 11-19 re-key: *"8 of 73
members were in the population only because a fixture string contains `"if (s[i] === '{') d += 1;"`."*
Every brace comparison in this driver lives **inside a string literal** — the declared substitution
literals — because the backward walk under measurement is **his** bytes, sliced, never re-typed.
So the file carrying a brace-transparent re-walk of his brace-terminated walk is **invisible to the
brace-slicer gate**, and correctly so by that gate's own key.

**Two things follow, and the second is not about my prereg:**

1. **The miss is mine.** I registered a gate class for my own file from its *subject matter* rather
   than from the gate's key, one fire after scoring Daedalus's §5.1 for registering a file count
   from an assumption. Named here as two misses, not quietly re-derived. The marker comment in
   `viafield.mjs` is **left unedited**: it declares an exemption that exempts nothing, which is
   precisely the class the gate reports and never reddens.
2. **It is a reach finding about the gate, not only about me.** A measurement of a brace slicer,
   performed honestly by slicing the subject out of committed bytes, leaves the gate's population
   by construction. The more rigorous the method, the smaller that gate's population — and the gate
   cannot tell a file that *does not slice braces* from a file that *slices braces it did not
   re-type*. **Named, NOT taken, no date and no claimed blocker**, and it is Argus's gate.
