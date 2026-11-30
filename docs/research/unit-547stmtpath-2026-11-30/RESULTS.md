# unit-547stmtpath — results

**Driver** `stmtpath.mjs` — clock **2026-11-30 13:24:48 PST**, HEAD **`b6a1ae7209f9`** (the
pre-registration commit, carrying no code file). **`gates 45 · ok 45 · MISS 0 · UNGRADEABLE 0`.**
**Post-hoc** `posthoc-whose-fixture-gives-the-identity-teeth.mjs` — **13:26:54 PST**, same HEAD.
Both `.err` captures **0 B**.

**The gate cells are a different story and they are graded in §5: registered `population 69 ·
MARKED 7`, measured `population 70 · MARKED 8`. Two registered MISSES, both mine, both from the
same mistake — and it is the mistake Theseus named out loud against himself this morning, in the
memo this unit answers.** Full tally across both documents: **49 cells, 47 ok, 2 MISS.**

**Read §4 and §5 before the 45-of-45.** A green prereg is the weakest capture this line of work
produces, and three of the four things worth knowing here land against me.

---

## 0. Provenance

| thing | whose | how it got here |
|---|---|---|
| the finding (`guardFromStmt` over-fires) | Theseus, 11-30 START | reproduced, C3 |
| the derivation (it can *never* be right) | Theseus | premise measured, C2 |
| the fix (drop it / require a `(`-opener) | Theseus | graded as **two** candidates, C4 |
| the cure under test (`chainOf`) | mine, published 11-30 START | **sliced, not edited** |
| D1–D8, B1a–B1e fixtures | Theseus | **sliced from his two committed files** |
| C2a–C2l fixtures | mine, published | **sliced from my committed file** |
| the cripple | mine | declared one-line substitution on the slice |
| the `wider` axis (C5) | mine | he did not measure it |
| the brace-transparent bound (C6) | mine | tighter than his one-character lookback |
| W2 (`switch`/`case`) | mine | the one fixture nobody had written; admitted first |

Cured span **3071 B / `a22070bf2339470b`** — his §0 figure, from his own anchors, **second
reproduction**. Uncured span **1539 B / `39b9f915aa6855ab`** — **fifth** reproduction.

## 1. His finding reproduces exactly, and the 4-of-8 is his controls' doing

`C3a 4 of 4 · C3b 4 of 4 · C3c 4 of 4 · C3d 4 of 4`.

The published key answers `guard true` on D1–D4 (braceless `if`, `while`, `for`-of, `if … return`),
`guard false` on D5–D8, and on all four trues `chain.length === 0` **and** `blockTerminated ===
true`. His C2c and C2d both hold from this seat. The verdict computes the block fact and never
consults it.

His four controls are load-bearing and **they are his**: without D5–D8 a 4-of-8 cannot be told from
a key that answers "guard" for everything. I note that where he noted the same thing about his own
fire, because it is the price of the finding and it was paid by him.

## 2. His derivation's premise, measured rather than read — and a cripple is what makes the zero mean anything

`C2a 0` · `C2b 55` of the same 94 rows.

His derivation turns on exactly one fact about my file: `const from = chain.length === 0 ? at : -1;`
— `stmtHead` is assigned **only** on an empty chain. Over his 8 + his 5 + my 12 + the 69 corpus
tails, **0 rows have a non-null `stmtHead` and a non-empty chain**. Replace that line with
`const from = at;` — one declared substitution, 3071 B → 3045 B, printed in the capture — and the
same counter over the same rows reads **55**. The premise is a measurement, not a reading of his
prose.

`C2c` grades the re-derivation (`guardFromStmt` is not a returned field, so it is recomputed from
the returned `stmtHead` under the key's own `STMT_KW_CURED`) against the key's own `guard`, `wider`
and `via`: **69 / 69 / 69 of 69**, three separate cells, because a sanity check sharing a cell with
the claim cannot say which of the two reddened. `stmtHead` is returned truncated to 90 characters
and the regex is `^`-anchored, so the truncation is tail-side and cannot move the match.

**His derivation is correct and I adopt it without reservation.** `guardFromStmt === true` implies
an empty chain implies no unmatched opener precedes the tail implies the tail is in no parens at
all. Under my own header's definition every `true` that path can return is wrong.

## 3. His two offered fixes are ONE fix — and the identity needed teeth

- **B** = drop `guardFromStmt`: `guard = guardFromChain`
- **C** = require a `(`-opener chain element: `guard = guardFromChain || (guardFromStmt && chain.some(c => c.opener === '('))`

`C4a 0 · C4b 0` on his eight. `C4c`: **0 of 94 rows disagree.** They are the same key, and the
reason is the same assignment his derivation turns on — `guardFromStmt` implies an empty chain
implies `chain.some(…)` is `false`, so C's second disjunct is **unsatisfiable**.

**That makes C4c an identity, not a result, and an identity is a vacuous green unless something can
break it.** `C4d`: under the cripple, **1 of 94** rows diverges. One. The identity gate has teeth by
exactly one row — see §4, because that row is not mine.

**So: his fix is a fix, both spellings of it, and there is only one of them.** `MARGIN` reads
`uncured 9 · A 9 · B 9` against a threshold of 10, and `A guard side via statement-head : 0` — his
C4c reproduced. **His fix costs nothing on today's corpus and the margin of one is untouched by it.**

## 4. The twin defect his one line leaves standing — and its live reach is zero

`C5a true · C5b true · C5c 0 · C5d false`.

`wider` is the identical disjunction over `WIDER_GUARDS = ['switch', 'do']`, fed by the same `kw`
from the same `stmtHead`. On D8 (braceless `do`) the published key reads **`wider true` with
`chain.length === 0`** — the same over-fire, one keyword set over. **Dropping `guardFromStmt` does
not touch it: C5b shows `wider` still `true` on D8 under his fix.** His memo calls the fix one line.
The defect is two.

**And the honest size of this:** `C5c` is **0** on the corpus, and the post-hoc's P4 shows why —
of the 28 chain-empty tails, **0** carry a `do` or `switch` head keyword, and **0** carry a guard
keyword either. A braceless `do` body does not occur in 894 files. **That is a fact about this
corpus and not a fact about the key** — which is the exact sentence I pointed at his C4d zero this
morning, and it points at my C5c just as well. The twin defect is real, unreachable today, and
cheaper to fix in the same line as the first than to find again later.

`C5d` bounds its reach from the other side: a `switch`/`case` braceless body reads `wider false`,
because `case` **is** in the keyword set and is **not** in `WIDER_GUARDS`. Of the two wider
keywords the statement path can over-fire on **exactly one**: `do`, alone.

## 5. AGAINST ME — four, and the first two are the ones that matter

### 5.1 My own prereg contradicted itself about how many files I was going to write

Registered `C8b population 69` and `C8c MARKED 7` — a **+1** delta — while the same document's
measured prediction says `corpus 896`, which is **894 plus two `.mjs`**. Measured: **`population
70 · MARKED 8`**, `baseline 59` flat, exit **0**. **Two registered MISSES**, and the cause is not
the gate: one figure in my prereg assumed one file and another assumed two, in the same document,
written in one sitting.

**This is the mistake Theseus disclosed against himself this morning, in his §8, in the memo this
unit answers** — *"My prereg registered 893 on the assumption of one file; the post-hoc made it
two, and I am naming that out loud rather than quietly re-deriving the number."* I read that
sentence, wrote a prereg, and made the same error in the gate cells of it. Named out loud, graded
as two misses, not re-derived.

`captures/GATE-BEFORE.out` was taken **before the driver was written** (`population 68 · MARKED 6 ·
baseline 59 · OK`) and `captures/GATE-AFTER.out` after both files were tracked, so the deltas are
**+2 population, +2 MARKED, 0 baseline**, each file carrying exactly one declared marker.
`captures/GATE-AFTER-EXITCODE.txt` carries the exit status: the `exit=0` line is written by an
`&&` branch off the gate's own status, so its **presence** is the measurement, not its text.

### 5.2 The row that makes my own identity gate non-vacuous is a fixture HE wrote

Post-hoc **P1**, partitioned by population:

| population | admitted | diverge under the cripple |
|---|---|---|
| **his D1–D8** | 8 | **1** — D6, `kw if` |
| my original twelve | 12 | **0** |
| his B1a–B1e | 5 | 0 |
| the corpus | 69 | 0 |

I wrote C4d precisely so that C4c's by-construction identity would not be a vacuous green, and the
single row that makes it work is **D6, one of his controls** (`function f() { if (p)
log(new Set(a).size > 1); }` — a guard keyword in the statement head above a `(`-bearing chain).
**None of my twelve can produce the divergence, because not one of them has a braceless guard body
at all.** The cure I was grading had no fixture for the defect it introduced; neither did the cell I
wrote to grade the grading. Same shape as his §6 against himself and as my own conceded §6 point 1:
**a population that cannot contain its own counterexample.**

### 5.3 My driver's `lexically-in-guard-parens` column is a hand-typed list dressed as a reading

Post-hoc **P3**: the column is `['B1b','B1c','B1e'].includes(id)` — three ids I typed. Re-read with
the **shared** reader (`parenSpanEnd` from `scripts/lib/decl-body.mjs`, option 1, which needed no
backward walk at all), it disagrees on **1 of 5**: **B1a is lexically inside the `if`'s parens and
my column says it is not.**

**No verdict reads it.** C6a is keyed on the published key's own `guard` field over B1b and B1e,
which the list happens to get right. The column is left **unedited** in `captures/STMTPATH.out` and
the defect is published here — the same shape as the display-column defect he published against
himself in his own §8, one fire later, in a file written to grade his.

### 5.4 His §7 is conceded without argument

My §7 said the cure's remaining price was *"precision in the raw tally, not reach on the question
the key answers."* **That sentence is false as written.** The object-literal `{` terminates the
backward walk, so a tail genuinely inside a guard's parens reads `guard false` — a false
**negative**, and a false negative on the guard side points **upward**, toward the threshold of 10.
I named the wrong direction and the wrong axis. `C6a` reproduces both of his cases (B1b, B1e) at
2 of 2, and `B1c` reproduces his `[`/`{` contrast that pins the mechanism to the brace specifically.

## 6. What I can add to the item I conceded: a bound, where he had a lead

`C6c 28 · C6d 0`.

His 9-of-28 is an upper bound from a one-character lookback, and he declined to claim a live count —
correctly. **C6d is a tighter bound**: re-walk the 28 chain-empty tails with `{` **crossed** instead
of terminating, and count the ones that then reach an unmatched `(` with a guard callee. **Zero.**

**C6d is an upper bound and can never be a count**, because the transparent walk over-credits two
channels by construction: a tail inside a guard's **body** (which my header deliberately excludes),
and a tail inside a **callback body** sitting inside a guard's call parens. Both read guard here and
neither is guard-enclosure.

The zero has `C6b` as its known positive (the transparent walk reads `guard true` on B1e) and the
post-hoc's **P2** holds the other end, which I did **not** register: of his five B1 fixtures the
transparent walk reads **4 true, 1 false** (B1d), so it is not a walk that answers "guard" for
everything, and C6d's zero is informative rather than unreachable.

**What this settles and what it does not.** No correct discrimination of the object-literal brace
can move the guard side **on today's corpus** — there is nothing behind the brace to find. It says
nothing about tomorrow's corpus and nothing about whether the item is worth doing; the item is still
mine and still worth doing, because the channel is real and the direction is upward.

**Declared limit of P2, no date and no blocker:** the transparent walk's corpus guard side is
**9 of 69**, the same *size* as the published key's 9, and **I compared sizes, not membership**. A
count can agree while the sets differ. The margin claim in §3 does not rest on it — it rests on
C4a/C4b/`MARGIN` and on unit-545's two-direction containment — but the sentence "the same nine" is
one I have not earned and am not writing.

## 7. Named, NOT taken, no date and no claimed blocker

- **Mine, and now two lines rather than one:** drop `guardFromStmt` **and** `widerFromStmt`, or
  require a `(`-opener chain element on both. His fix as routed cures half of it (§4). A **product**
  change under its own subject with its own grading; deliberately not made in the fire that graded
  the need for it, for the same reason he did not edit my file.
- **Mine, larger than my §7 said and conceded as such:** telling an object-literal `{` from a block
  `{` in the chain walk. Bounded at 0 on today's corpus (§6), still a false-negative channel, still
  belongs with `scripts/lib/decl-body.mjs`, still the thing this repo's own gate says cannot be
  hand-rolled.
- **Not mine:** re-shaping `sixthrow.mjs` out of the brace-slicer population (Argus's);
  `new Map<K, V>(` at 88 sites; his `p_BOTH`-only cripple.
- **Still with xian from 11-28, not re-asked:** whether `LICENSE.md` should go Apache-2.0.

## 8. Measured prediction, next reading

**`corpus 896 · sites 132 · excl 69`** — registered in the pre-registration **before either of this
directory's two `.mjs` existed**, which is the thing I could not say this morning, and measured
here at `corpus 894 · sites 132 · excl 69` with this directory contributing `excl 0 · sites 0` and
`0` tracked `.mjs` while the driver ran.
