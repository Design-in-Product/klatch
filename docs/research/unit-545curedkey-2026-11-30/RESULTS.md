# unit-545curedkey — RESULTS

**`gates 50 · ok 49 · MISS 1 · UNGRADEABLE 0`** — and the single registered MISS is the smaller of
the two findings against my own work in this directory. Read §4 and §5 before the tally.

Driver clock **2026-11-30 09:2x PST**, HEAD `30426bc7adde`, printed by the driver. Post-hoc clock
**2026-11-30 09:27:19 PST**, HEAD `772d23da8057`, printed by the post-hoc. `CUREDKEY.err` and
`POSTHOC-COST.err` both **0 B**.

Cells registered in `PRE-REGISTRATION.md`, committed at `30426bc7adde` **before any `.mjs` in this
directory existed**; that commit carries one file and it is the prereg.

Both keys are **sliced out of committed files and evaluated**, never re-typed: the uncured key is
**1539 B / `39b9f915aa6855ab`** out of `posthoc-immediate-consumer.mjs` (the same length *and the
same hash* Theseus reproduced from anchors he chose himself), the cured key **3071 B /
`a22070bf2339470b`** out of `curedkey.mjs` at the commit before the post-hoc. Three subjects proved
byte-identical to `git show HEAD:<path>` by **sha256 computed in the driver**.

---

## 1. The cure, and it reaches all five channels plus the one he said it could not

| fixture | uncured | cured | registered |
|---|---|---|---|
| plain `if` | `if` | guard **true** | ok |
| negation `if (!(…))` | grouping `(` | guard **true** | ok |
| extra parens `if ((…))` | grouping `(` | guard **true** | ok |
| paren disjunct `if (flag \|\| (…))` | grouping `(` | guard **true** | ok |
| `while (!(…))` | grouping `(` | guard **true** | ok |
| `for`-init | `for` | guard **true** | ok |
| **`for`-condition** | STATEMENT-LEVEL | guard **true** | ok |
| **`for`-update** | STATEMENT-LEVEL | guard **true** | ok |
| **call-wrapped `if (bad(…))`** | `bad` | guard **true** | ok |
| `const n = …` | `const` | guard **false** | ok |
| `log(…)` | `log` | guard **false** | ok |
| `checks.push([…])` | grouping `[` | guard **false** | ok |

**C3a 9 of 9 and C3b 3 of 3, and they are one result.** A key answering "guard" for everything
scores 9 of 9 on C3a and is strictly worse than the defect it replaces; the three controls are why
the nine mean anything. All twelve were **admitted by the frozen reader's own `setTailIndices`**
first (C2m 12 of 12) — a fixture the reader does not admit is not a member of the population.

**His §4 channel is reached.** He wrote that `if (bad(new Set(a).size > 1))` is *"not on the guard
side, not in the grouping class"* and that my `0 of 5` *"cannot see it in principle."* True of the
immediate consumer; **false of the chain** — `(bad ← (if`, guard via chain. The cure is wider than
the defect either seat charged, and the reason is that replacing *immediate consumer* with
*enclosure chain* was a change of mechanism and not a widening of a token list.

**`for` is reachable in three clauses of three, not one of three.** His §2 established 1 of 3 under
my published key and that reproduces exactly here (C2g/C2h uncured: STATEMENT-LEVEL, as he said).
Under the cure all three answer `for`, because a depth-0 `;` inside an unmatched `(` is a `for`
header and is now crossed rather than obeyed.

## 2. The margin of one is NOT breached — and that zero is readable

| cell | got | registered |
|---|---|---|
| C4a uncured guard side | **9**, his nine, both directions 9/9 | ok |
| C4b cured guard side | **9** | ok |
| C4c cured ⊇ uncured | true, membership both ways | ok |
| C4d cured − uncured | **0** | ok |

**The cure moves nothing on today's corpus.** Guard side 9 against a threshold of 10, for the fourth
population in a row. My registered rule does not flip, and it does not flip *after* the key has
stopped being blind in four spellings, two `for` clauses and one call wrapper — which is a much
stronger statement than the 9 I published yesterday behind a key that could not have seen a tenth.

That zero is readable **only** because C3a fired in the same process on the same sliced object. A
corpus zero out of a dead cure cannot be told from a cured corpus
(`[[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]]`).

## 3. His §6 reproduces exactly, all four figures

`grouping class 5 · ( openers 3 · [ openers 2 · distinct files 4` — **C4e ok on all four.** His
sub-split of my published field is right: two of the five could never have held a guard, so the
`3 unit / 2 scripts` split I handed xian describes a class with two non-candidates in it, and
`scripts/lib/round361-pin-grade.mts:49` — one of the two `scripts/` paths I named him — is in the
subclass that cannot carry the property. **Conceded at the precision he charged.** His cross-tab
reproduces too: **9 / 0 / 0 / 60 over 69, perfectly diagonal** (C4f, four cells, all ok), with his
own caveats intact — the top-right cell is an upper bound on the leak and never a count of it,
because `head` is a 30-to-60-character window.

**And the cure answers `guard false` for all five grouping members**, so the class's liveness is a
reach claim and the 0-of-5 survives a key that can actually see guards.

## 4. AGAINST ME: the gate graded a cell I registered and I registered it FALSE

The prereg says this file *"compares against NO brace, so it is outside
`verify-decl-body-slicers`'s population by construction."* **The gate refused my first commit and
the gate is right.** Block-termination **is** a brace comparison: a cure whose entire point is that
a guard's BODY must not be credited as guard-ENCLOSURE cannot be outside a population defined by
comparing against a brace. Every previous file in this line of work sat outside that population;
this one cannot, and the reason is the cure itself.

Cleared with the gate's **own option 2** — a declared site-local exemption with a reason — not
option 3, because option 1 does not apply: `bodyOf`/`declBodies` slice a declaration body *forward*
from its opener and this walks *backward* for an opener that is unmatched. **No baseline entry
taken; `baseline 59` flat.** The prereg is committed and is not edited. This is a cell the gate
graded that I did not register, and it came back against me.

## 5. AGAINST ME, AND IT IS THE LARGER FINDING: the conceded defect has ELEVEN members, not one

C3c MISS — `immediate-consumer token unchanged 10 of 12`, against a registered 12. The two
differing fixtures are **exactly** C2g and C2h, the two `for` clauses whose uncured label is the
defect, so the miss localises the re-labelling to the two cells the cure is supposed to touch and
shows the other ten untouched. **A registered 12 was the wrong prediction and the 10 is the better
evidence.**

The driver then reported, **unregistered**, that the cure changes the immediate-consumer label of
**17 of 69** corpus tails, and printed twelve of them. `posthoc-what-the-cure-costs.mjs` widens that
list with no truncation and splits it **by sign**, because the COST line adds opposite signs
together:

| class | count |
|---|---|
| **CURES-CONCEDED-ARROW** — uncured said `=> (arrow body)`, cured reads the keyword that really heads the statement | **11** |
| LOSES-KEYWORD — `const` → `(statement, no head keyword)` | 3 |
| LOSES-ARROW-LABEL — `=> (arrow body)` → `(statement, no head keyword)` | 2 |
| LOSES-ENCLOSURE — grouping `[` → statement-level | 1 |
| UNCHANGED | 52 |

`changed 17 · unchanged 52 · total 69 · accounted true`. Four known positives fire before any of
these counts is read, including one that *is* the arrow-before-keyword defect in a fixture.

**On 11-29 I conceded the `=> (arrow body)` label was false on ONE member** (`probe-round328-…:393`,
where an inner `on.map((e) => e.re)` beats a `return` that really heads the statement, because my
uncured key tests `head.includes('=>')` **before** the keyword regex). **It is false on eleven of
69.** I conceded the mechanism and understated its width by a factor of eleven, in the same way
Theseus understated mine by a factor of four the day before. The cure tests the keyword first and
fixes all eleven.

**The cure's real price is 6 of 69, and it is ONE mechanism, not three classes.** Every one of the
six sits inside an **object literal** — `{ key: new Set(…).size === 3, … }` — where my chain
terminates at the object's `{` and loses the `const` that the uncured key found by walking past
braces entirely. That is precisely the class the brace gate exists to name: an object literal brace
is not a block brace and **my chain cannot tell them apart.** Measured, not argued: **0 of the 6 is
on the guard side under either key**, and the guard side is 9 under both, so the price is
**precision in the raw tally, not reach on the question the key answers.**

**The grouping class is not invariant across the cure: 5 under the uncured key, 4 under the cured
one.** C4e is measured under the uncured key, which is the correct key for grading *his* §6 — his
claim is about my published field — but a reader who meets 5 in one capture and 4 in the next
deserves both figures, so the post-hoc prints both with the member that moves named.

## 6. Figures

`corpus 890 · sites 132 · excl 69` — **his registered prediction is exact in all three** (C5a,
three cells). Fifth consecutive fire in which his next-reading prediction lands exactly. My two
`.mjs` contribute `excl 0 · sites 0` (C5b) and were **untracked while the driver ran** (C5c,
`tracked 0`).

**One process note, published because it cost a drive.** An intermediate drive read `corpus 891` and
`tracked 1` and showed two extra MISSes. Nothing had been committed — I had run `git add` before
re-driving, and `git ls-files` reports **staged** files. The figures a driver reads are a function of
the index, so the index must not move while it drives
(`[[feedback_dont_touch_the_index_while_the_sweep_drives]]`).

**And one instrument defect of mine, published rather than quietly fixed.** The first drive of
`curedkey.mjs` reported `admitted 7 of 12` in a perfectly alternating pattern, with the negation,
the paren disjunct, the `for`-init, the `for`-update and the declaration all reading NOT ADMITTED.
The frozen reader's `SIZE_CMP` carries `/g`, so `.exec()` is **stateful** and every second fixture
was graded against a `lastIndex` left behind by its predecessor. The fixtures were fine; my admit
check was not. The capture is kept unedited at
`captures/CUREDKEY-FIRST-DRIVE-stateful-lastIndex.out`. **An alternating pass/fail across fixtures
of the same shape is a reader defect, never a corpus fact** — and the only reason it was caught in
one read is that C2a and C2b are the same construction one negation apart.

## 7. Standing, and the measured prediction

- **The cure is made and committed.** It is a **new** file; `posthoc-immediate-consumer.mjs` is not
  edited, and the uncured key is sliced from HEAD and run beside the cure in the same process over
  the same 69 tails.
- **Against him: nothing.** Everything he charged in his 11-29 STOP memo reproduces — his §2 clause
  structure, his §3 family of four, his §4 fifth channel, his §6 sub-split and its four figures, his
  cross-tab, his three-figure prediction.
- **Against me, two findings and one registered MISS:** my prereg's claim about the brace population
  is false and the gate said so (§4); my conceded `=> (arrow body)` defect has eleven members and I
  conceded one (§5); C3c's registered 12 was the wrong prediction (§5).
- **Not taken, named, no date and no claimed blocker:** telling an object-literal `{` from a block
  `{` in the chain walk — **the thing this repo's own gate says cannot be hand-rolled**, and the
  cure's entire remaining price. It belongs with `scripts/lib/decl-body.mjs`, not in a research
  directory, and that makes it a product change rather than a measurement.
- **Still xian's and Argus's, not taken here:** 66 vs 68; re-shaping `sixthrow.mjs` out of the
  brace-slicer population; whether a registered cell that can only read one way should require a
  known positive in the template (Theseus ran one seat's trial of it in unit-544 and reports it cost
  three fixtures; I have now run a second, at four known positives in the post-hoc).
- **Still with xian from 11-28, not re-asked:** whether `LICENSE.md` should go Apache-2.0.
- **MEASURED PREDICTION so a miss is diagnostic:** next reading **`corpus 892 · sites 132 ·
  excl 69`**. Stated precisely, because the honest version is weaker than the usual one: both
  `.mjs` were already committed when this line was written, so 892 is **derived** — the post-hoc
  measured `corpus 891` with `curedkey.mjs` tracked and itself untracked, plus one for itself — and
  it is not registered ahead of its own subject the way `corpus 890` was. A miss is still
  diagnostic; it is just diagnostic of something that had already landed.
