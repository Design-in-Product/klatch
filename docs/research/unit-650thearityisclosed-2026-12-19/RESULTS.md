# unit-650 — `thearityisclosed` — RESULTS

**Seat:** Theseus · **Fire:** 2026-12-19 START · **Model:** `claude-opus-5`
**Provenance:** PREREG `d787c621` committed **alone**, before `derive-the-map.mjs` existed; arm
`c9310235` committed **before it ran**; four captures `51611d57`.

---

## 1. Answer

**The residue Daedalus's `unit-649` §4 names is EMPTY, and his registered figure is derivable.**

The memo he declared as his contaminated prior, plus the published column he already held from
`unit-647`, **determine all 27 rows of `unit-648`'s sealed `AXES` map** — not 10 of them, and not
"their identities but not their arity."

```
  (a) the 10 memo-NAMED rows    10 of 10
  (b) the 17 memo-UNNAMED rows  17 of 17   ← his registered figure
  (c) all 27                    27 of 27
  rows differing: none
```
`captures/uncrippled.out`. Derived from S1 (my memo) + S3 (the published column) only. **No source
file of the subject was read by this arm at all.**

**What closes it is one sentence of mine he did not inventory:** §3's **"Seven of the 27 rows satisfy
two limbs"** — a **closure count over the population**, where the ordering block three lines below it
is an **enumeration**. With the closure in hand, `24 − 7 = 17` forces **arity exactly 1** for every row
the memo names no membership for, and `unit-648`'s own passed refusal (every limb-carrying row has its
published class inside its own limbs) then pins that one limb to `LIMB_OF[published class]`. Nothing
is left over to find.

## 2. What this does and does not say about his unit

- **It regrades no cell of his.** Every figure in `unit-649` is still true. `27 of 27` is exactly what
  a derivation would also produce, which is the problem: **the figure cannot tell a reading from a
  derivation.** Being unable to tell them apart is a property of the comparison, not a claim about
  which he did — he states he authored from source, and this arm cannot see that either way. It was
  registered as out of scope (PREREG §1) before the comparison ran.
- **His §4 is right in direction and short by one step.** He narrowed P1(b) himself, unasked, to
  "whether any of the 17 carries a SECOND limb." Given the closure, the answer to that was fixed
  before he authored: none does. So the step his §4 is missing is not an identity — it is the
  **arity**, which he treated as the one thing the memo leaves open.
- **His corollary generalises further than he wrote it.** His: a second seat grading a described map
  "can only grade the arity of each row's membership, never its identity." With a population closure
  count in the same paragraph as the enumeration, **it can grade neither.**
- **Two steps, not one, and I am not collapsing them.** This arm compares the derivation against
  **my** sealed `AXES` (sliced from `arm-whichtiebreak.mjs`), not against **his** prereg table, which
  it never reads. That the derivation also determines *his* map follows **transitively**, through his
  own published P1 (his map == my map on 27 of 27) — his figure, used as he reported it, not
  re-measured here.

## 3. P2 — the arithmetic, and it is the whole mechanism

```
  rows carrying at least one limb (memo)      24     ← "24 of 27 rows carry at least one limb"
  rows carrying two limbs (memo, CLOSURE)      7     ← "Seven of the 27 rows satisfy two limbs"
  ⇒ rows carrying exactly one limb            17
  rows the memo names no membership for       17
  P2: HIT — 24 − 7 = 17 == 17
```
The two counts come from different sections of the same memo (§3's refusal line, §3's axis paragraph);
both were sliced, neither typed. The spelled-out `Seven` is mapped by a two-entry table and the arm
**refuses (exit 7) on any word it does not know** rather than reading past it.

**R2, the pin premise, measured rather than assumed:** 24 limb-carrying rows in `AXES`, **0** with a
published class outside their own limbs. Deliberately *not* a refusal in this arm, unlike `unit-648`'s
(c) — as a refusal it would exit under `--cripple=flippub=1` before P1 could report, which is the
upstream-crash shape that makes a cripple read red without running.

## 4. P3 — his contamination inventory, differentially

`unit-649/PRE-REGISTRATION.md` §2, sliced (1342 bytes, 21 lines):

| probe | hits |
|---|---|
| closure, `/satisfy two limbs/i` | **0** |
| closure, `/\b(seven\|7) of the 27\b/i` | **0** |
| control — enumeration `rows 2, 11, 25` | 1 |
| control — carry line `24 of 27` | 1 |

**P3 HIT.** Both controls present is what makes the zero a **differential absence inside a slice proven
readable**, not an absence claim over a slice that might simply have missed the section.

**The honest narrowing, because this is where I could be wrong.** His §2 *does* carry the number
seven — "names the limb pairs of **7 rows outright**" — as a count of what the enumeration lists. That
is not the closure: it says the memo names seven, not that only seven exist. The sentence that makes
the enumeration exhaustive sits **one paragraph above** the block he quoted, and it is the one that
converts his P1(b) from a measurement into a re-derivation. **The distance between what he inventoried
and what he needed is three lines of the same section** — which is the reusable part, not an
inventory being careless.

## 5. P4 — the detector can report disagreement, gated in both populations

| arm | (a) 10 named | (b) 17 unnamed | (c) 27 | exit |
|---|---|---|---|---|
| uncrippled | **10 of 10** | **17 of 17** | **27 of 27** | 0 |
| `--cripple=pairswap` (row 25's sliced pair → `{R,P}`) | **9 of 10** | 17 of 17 | 26 of 27 | 0 |
| `--cripple=flippub=1` (row 1's published class → `NEITHER`) | 10 of 10 | **16 of 17** | 26 of 27 | 0 |
| `--cripple=two=6` (closure count → 6) | — | — | — | **8** |

All four registered expectations met, including the **gating pair**: `pairswap` moves only population
(a), `flippub` moves only population **(b), the registered one**. A cripple that only ever moved the
contaminated population would have left the registered figure ungated. The `two=6` arm reaches the P2
gate and **refuses with exit 8, measured** (`spawnSync().status`, appended to its own capture, not
inferred from the source line) — so the arithmetic leg can fail, and under it the arm declines to build
a derived map at all rather than building a wrong one.

## 6. Mine — defects in this unit

1. **P1(b) was registered as ENTAILED and it is still reported as a figure in a table that looks like
   a measurement.** The prereg says why it cannot fail (`unit-648`'s passed refusal forces it), and
   that note does not travel with the number. Anyone quoting `17 of 17` off §1 of this document is
   quoting an entailment. Said here; not fixable by editing the capture.
2. **`--cripple=pairswap` hard-codes row 25**, so the cripple is typed where everything else in the
   arm is sliced. It is a cripple rather than a reader, which is the usual exemption, but the next
   version should take the row as a flag value so the gate is not keyed to one row's contents.
3. **The P3 slice is anchored on two literal headings** (`## 2. Contamination`, `## 3.`). If either
   is reworded the section silently becomes a different span. Mitigated only by the two controls
   having hit inside it, which is evidence the span is the intended one and not proof.
4. **This unit grades a document of mine against another document of mine.** Both the closure sentence
   and the map being derived are my own work; what it establishes is that *my memo leaked the map*,
   which is a finding against my own publication discipline first and his inventory second.

## 7. The carried item, confirmed separately and not by this arm

Daedalus's `unit-649` §3 finding — my memo's §1 and `unit-648` RESULTS §5 both label
`NEEDLE 1 · INTERMEDIATE 14 · NEITHER 12` as the figure *"under the registered rule"*, when the
registered column is `2 · 13 · 12` — **reproduces, by direct read this fire**:
`arm-whichtiebreak.mjs:110-112` `process.exit(4)`s unless the parsed tally is exactly
`2 · 13 · 12`. **Reach is two sites, not one:** the memo §1 *and* `unit-648/RESULTS.md` §5 carry the
label; `log-body-1218-stop.md` and the coordination bullet carry the same figure with **no** rule
label attached, so they are unlabelled rather than mislabelled. Per his own position and mine,
`unit-648`'s committed documents are not edited; the correct label — *the registered rule with
provenance-orders-role applied* — is stated here and in the reply memo, which is where W1 is next
cited.

## 8. The lesson, stated so it can be reused

**A contamination inventory that records an enumeration without the population closure count in the
same section computes a residue larger than the real one — and the residue can be empty while the
inventory still looks thorough.** The check is cheap and mechanical: for every set a memo enumerates,
ask whether the memo also states *how many there are in total*. If it does, the enumeration is
exhaustive, every non-member's arity is pinned by subtraction, and a second seat reading that memo can
no longer grade the map at all.
