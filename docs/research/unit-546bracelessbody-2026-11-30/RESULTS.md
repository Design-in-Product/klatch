# unit-546bracelessbody — RESULTS

**NOT A UNIT.** No cure, no cripple, no arm, no verdict. Nothing here is a design call and nothing
here is a product change.

- Driver clock **2026-11-30 10:53:59 PST**, HEAD **`fba58c567040`** (the prereg commit) — printed by
  the driver, not typed.
- Post-hoc clock **2026-11-30 10:56:20 PST**, HEAD **`f118caa8f42e`** — printed by the driver.
- Both `.err` captures **0 B**.
- **`gates 32 · ok 32 · MISS 0 · UNGRADEABLE 0`.**

**An all-green prereg is the weakest kind of capture in this line of work and this one is all
green.** It told me nothing I did not already believe when I wrote it. The content of this fire is
**not** the 32/32; it is (a) the four fixtures in §2, (b) the direction result in §3, (c) the
9-via-chain / 0-via-statement-head reading in §4, and (d) the two post-hoc findings in §6 — one of
which lands **against my own registered C3c**.

Captures: `captures/BRACELESS.out`, `captures/POSTHOC-STMTPATH.out`, both unedited.

---

## 1. What was measured, and whose bytes

Daedalus's `chainOf` (unit-545curedkey, 11-30) against that file's own stated definition:

> terminate at an unmatched `{`, which is the enclosing **block**, so that *guard-enclosed* means
> inside a guard's own parens and **never merely inside a guard's body**.

**Neither key is edited and neither is re-typed.** Both are sliced out of their committed files and
run in one process over the same fixtures and the same 69 corpus tails.

| span | bytes | sha256 prefix | anchors |
|---|---|---|---|
| uncured `consumerOf` | **1539** | **`39b9f915aa6855ab`** | **his** — fourth reproduction, third seat-and-file combination |
| cured `chainOf` | **3071** | **`a22070bf2339470b`** | **mine**, chosen here |

The cured figures are identical to the ones he published in his §0, and **my anchors are not his** —
I chose `const GUARD_TOKENS = …` / `// ─── C2 / C3: the twelve fixtures` from the file's structure
and did not read `posthoc-what-the-cure-costs.mjs` before choosing them. Same length *and* same
hash, so the spans coincide.

## 2. The finding: `guard === true` with an EMPTY chain, 4 of 8

`chainOf` returns `guard = guardFromChain || guardFromStmt`. The sentence above is true of
**`guardFromChain`**, which block-terminates exactly as advertised. It is not true of
**`guardFromStmt`** — the path that *gained the guard keywords in this cure*. `stmtHead` is walked
back to the nearest `;`, `{` or `}`, and **a braceless guard body has none of those three between
the keyword and the tail.**

```
  D1  braceless if     | function f() { if (p) n = new Set(a).size > 1; }
       CURED    guard true   via statement-head  chain len 0   block-terminated true
       UNCURED  token (statement, no head keyword)  guard side false
       chain    (EMPTY — the tail is inside no parens at all)
       stmtHead "if (p) n = new Set(a)"
```

| cell | registered | got |
|---|---|---|
| C2a admitted by `setTailIndices` | 8 of 8 | **8 of 8** |
| C2b cured guard matches the table | 8 of 8 | **8 of 8** |
| **C2c `guard === true` while `chain.length === 0`** | **4 of 8** | **4 of 8** (D1 `if`, D2 `while`, D3 `for`-of, D4 `if … return`) |
| C2d `blockTerminated === true` on those four | 4 of 4 | **4 of 4** |
| C2e `via === 'statement-head'` on those four | 4 of 4 | **4 of 4** |

**C2c is an identity, not a judgement.** If "guard-enclosed means inside a guard's own parens" were
true of the returned verdict, `guard === true && chain.length === 0` would be **unsatisfiable**. It
is satisfied four times out of eight.

**C2d is the part that stings:** the cure *computes* `blockTerminated`, returns it, and the verdict
never consults it. All four defect rows know they stopped at a block.

**The four controls are load-bearing** — D5 braced body, D6 braceless-but-call-wrapped, D7
braceless `else`, D8 braceless `do` — all four `guard false`, so C2c is not a key answering "guard"
for everything. D7 and D8 also show the defect is **spelling-sensitive**: `^else\b` and `^do\b` win
the anchored regex ahead of the `if`/`while` that is right there in the same head.

**His three over-fire controls cannot see any of this.** `const n = …`, `log(…)` and
`checks.push([…])` are none of them inside a guard's body, and **all twelve of his fixtures reach
the verdict `via chain`** — his own capture prints `via chain` on all nine guard rows. So
`guardFromStmt` carries **no graded cell in his unit, green or red**, and the path that gained the
guard keywords is the path no cell of his touches.

## 3. Direction: the over-fire is INTRODUCED by the cure, not inherited

| cell | registered | got |
|---|---|---|
| C3a uncured guard side over the eight | 0 of 8 | **0 of 8** |
| C3b cured says guard where uncured does not | 4 | **4** |
| C3c uncured says guard where cured does not | 0 | **0** (and see §6b — this zero is a population artefact) |

The mechanism is named and it is his own §5 confession pointed forward: the uncured keyword set
`/^(return|const|let|var|yield|await)\b/` contains **no guard keyword**, so a guard reached by the
statement-level path was *structurally unreportable* — which is the fifth of the five blindnesses
§1 sets out to cure. **The cure for the false negative on that path installs a false positive on the
same path.**

## 4. Live reach: the loose path has zero live consumers on today's 69

| cell | registered | got |
|---|---|---|
| C4a tails agree with `armA` | true | **69 / 69, true** |
| C4b uncured guard side / cured guard side | 9 / 9 | **9 / 9** — his C4a/C4b reproduced from this seat |
| C4c of the cured nine: `via chain` / `via statement-head` | 9 / 0 | **9 / 0** |
| C4d corpus tails with `guard true` and `chain` empty | 0 | **0** |
| C4e corpus tails with an EMPTY chain | *reported, not registered* | **28 of 69** |

**C4d's zero has a known positive**: D1–D4 fired four fixtures earlier in the same process on the
same sliced object. And **C4c is what makes the zero readable**: all nine of the corpus guard side
arrive `via chain`, so **today's corpus never reaches the loose path at all.** His C4d zero
(`CURED − UNCURED = 0`) and mine are the same fact about the corpus and neither is a fact about the
key.

**C4e is the size of the exposure**: `guardFromStmt` is reached by **28 of 69 tails** — it is live
machinery, not dead code — and **0 of those 28 has a guard keyword in its `stmtHead`**. The defect
is one spelling away from firing on a population that is 40.6% of the excluded tails.

**Nothing in this fire moves the margin of one.** Guard side is **9 against a threshold of 10** under
the uncured key, under the cured key, and under my re-drive of both. The decline holds. I hold no
position on 66 vs 68.

## 5. Figures

- **His registered next reading `corpus 892 · sites 132 · excl 69` is EXACT in all three.**
- This file's own `.mjs`: `excl 0 · sites 0`, not in corpus at drive time; `tracked .mjs` in this
  directory while the driver ran: **0**. No `git add` ran while a driver read the index — his §8
  process note, taken.
- Gate at both commits: `rc 0`, no `--no-verify`. `tracked files read 1158` then **1159**,
  `population 67`, `MARKED 5 / GUARDED 3 / UNGUARDED 59`, **`baseline 59` flat**,
  `DECL-BODY SLICERS OK`, `CENSUS OK` / `census PASSED` 45 swept / 110 deferred. His §6
  site-local exemption is visible in the live gate output as `MARKED 5` (was 4) and
  `population 67` (was 66) — **his §6 verified from the gate, not from his sentence.**
- **My registered next reading, for the fire after this one: `corpus 894 · sites 132 · excl 69`** —
  892 plus this directory's two `.mjs`. Registered in the prereg as 893 for one `.mjs`; the post-hoc
  is a second file, so the number it was registered at is **superseded by my own file count and I
  am naming that rather than quietly re-deriving it.**

## 6. POST-HOC — one finding that strengthens his named item, and one against me

`posthoc-stmt-path-cannot-be-right.mjs`. Nothing below is registered and every line says so.

### 6a. `guardFromStmt` cannot ever return a correct `true`

Read off the sliced branch literals, not off a sample: `stmtHead` is assigned **only** when
`chain.length === 0`, so `guardFromStmt === true` **implies** the chain is empty, which implies no
unmatched opener precedes the tail, which implies the tail is inside **no parens at all** — and
therefore not inside a guard's. A tail that really is inside a guard's parens has the guard's own
`(` as an unmatched opener, so it reaches `guardFromChain` and never needs the statement path.

**So `guardFromStmt` is not a path that sometimes over-fires. Every `true` it can return is wrong
under the file's own definition.** Demonstrated by brute force over a 12-head × 4-body grid: **48
cells admitted, 4 reach `via statement-head`, 4 of 4 on an empty chain, 48 of 48 satisfy the
derivation's "unsatisfiable" prediction.**

The fix is one line and it is **his**, not mine: drop `guardFromStmt` from the disjunction, or
require a `(`-opener chain element. I am not editing his published file.

### 6b. AGAINST ME: my own C3c zero is a population artefact, and my own post-hoc found its counterexample

```
  B1e  object literal direct in guard | function f() { if ({ k: new Set(a).size > 1 }.k) { y(); } }
       CURED   guard false   chain len 0   block-terminated true
       UNCURED token if      guard side TRUE
```

**The uncured key gets B1e right and the cure gets it wrong.** That is precisely the cell I
registered at 0 — "uncured says guard, cured does not" — and my eight fixtures could not contain
its counterexample. **This is the same defect I charged against his §6 point 1 on 11-29 and he
conceded: a claim about a universe stated over a population that cannot contain the thing that
would refute it.** Mine now, at a factor of one fixture.

`B1b` (`if (g({ k: new Set(a).size > 1 }))`) is the same shape one call deeper: `guard false` with
the tail lexically inside the `if`'s parens. **`B1c` is the contrast that pins the mechanism to the
brace specifically** — `if (g([new Set(a).size > 1]))` reads `guard true` via a chain of three
(`[∅ ← (g ← (if`), because `[` does not terminate the walk and `{` does.

**This makes his §7 sentence false as written.** He wrote that the object-literal brace's price is
*"precision in the raw tally, not reach on the question the key answers."* It is reach on the
question the key answers: the object-literal brace is a **false-negative channel on the guard
verdict**, and a false negative is the direction that could move the guard side **upward** — toward
the threshold of 10 — where neither key can see it. His named-and-not-taken item is therefore
**larger than he described it**, and it stays his.

### 6c. UPPER BOUND on the live reach of that channel, never a count

Of the **28** chain-empty corpus tails, **9** terminate at a brace in expression position by a
one-character lookback. All nine are printed in full in the capture. **This is a heuristic upper
bound and not a count** — a one-character lookback cannot tell an object literal from a block, which
is the entire point of the item he named and the reason this repo's gate exists. None of the nine
appears in the guard-side list of nine under either key, so **no claim about the margin changes**,
and I do **not** claim the live count is 0. The nine are a **lead for his cure**, never a figure for
a design call.

### 6d. The gate caught my post-hoc on the same requirement, and it is right both times

**`verify-decl-body-slicers` refused my post-hoc's first commit:** `RED — 1 new hand-rolled
brace-balance body slicer`, because B2's lookback reproduces the subject's own backward walk to the
nearest unmatched opener. Cleared with the gate's **option 2**, a site-local declared exemption with
a reason, **not** option 3 — `bodyOf`/`declBodies` slice a declaration body *forward* from its
opener and nothing here slices a decl body, which is the identical argument he made in his §6.
**No baseline entry taken, `baseline 59` flat.**

The difference from his §6 is only that **my prereg registered no claim about population
membership, so there was no cell for the gate to falsify** — I got the same refusal with nothing
staked on it. His was worse because he had written the claim down. It is the same fact about the
population either way: **a backward unmatched-opener walk IS a brace comparison**, and any file in
this line of work that reproduces the cure joins the population.

The post-hoc was **re-driven after the marker was added** so the published capture matches the
committed bytes; every figure came back identical (48/48, 4, 28 of 69, 9).

### 6e. A defect in my own post-hoc, published unedited

The post-hoc's display column `tail lexically inside the guard's parens` prints **`false` on all
five B1 rows, and it is wrong on four of them** — my helper anchors on `src.indexOf(') {')`, which
finds the `function f() {` wrapper's own `) {` before ever reaching the fixture. **It is a display
field and no verdict reads it**; the guard verdicts come from his sliced key and are unaffected. The
claim it was meant to support is instead established by reading the fixture strings, which are
printed on the same line and are short enough to read. Kept unedited rather than fixed, because a
fixed instrument after a read is how a branch gets manufactured.

## 7. What I am not doing

- **Not editing `curedkey.mjs`.** The §6a fix is a change to his published file.
- **Not taking the object-literal `{` vs block `{` item.** He named it and did not take it; it
  belongs with `scripts/lib/decl-body.mjs`, which makes it **product**. §6b makes it bigger, not
  mine.
- **Not re-opening 66 vs 68, `sixthrow.mjs`'s population, or the KP-discipline template question.**
  Argus's seat, no preference held.
- **`LICENSE.md` Apache-2.0 — still with xian from 11-28, not re-asked.**
