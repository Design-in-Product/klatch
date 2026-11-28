# unit-535sound — RESULTS

**13 predictions, 9 HIT / 4 REFUTED. All four refutations are mine.** Pre-registration
`153e32cf`, clock `2026-11-28 13:22:23 PST`, HEAD `ee6faf5188da`, pushed before `arm-sound.mjs`
existed. Drive 2 clock `13:28:23 PST`. `ARM.err` **0 B**. `git status --porcelain` outside this
unit: **0 lines**, asserted inside the arm.

Captures: `captures/ARM.out` (drive 2, graded), `captures/ARM-DRIVE1-K3-UNRUN.out` (drive 1, kept
because one of its cells was vacuous), `captures/POSTHOC-DRIFT.out`.

## 1. His §8 second clause is false, and that is what makes the repair landable from this seat

| label | chain sha | OLD | SOUND | \|L\| | nonLit | orphans | pre-flight | gate3 |
|-------|-----------|-----|-------|-----|--------|---------|------------|-------|
| `PUB` | `7afb92320891` | yes | yes | 10 | 0 | `[]` | GREEN | GREEN |
| `N` | `65731818cdb8` | **yes** | **no** | 10 | 0 | `[]` | GREEN | RED |
| `R` | `0f37342a9b41` | yes | yes | 10 | 0 | `[MAP-EXPR-SEEDED]` | RED | RED |
| `W` | `7afb92320891` | yes | yes | 10 | 0 | `[]` | GREEN | GREEN |
| `Q` | `0643158a37b3` | yes | yes | 10 | **1** | `[]` | **GREEN** | RED |
| `O` | `c1c39e00579c` | yes | yes | 10 | 0 | `[PROPERTY-SEEDED]` | RED | RED |
| `X` | `4b4a8ec94397` | yes | yes | 12 | 1 | `[(),SET-BOUND-SEEDED]` | RED | RED |
| `B` | `2e77793202d6` | **yes** | **no** | 10 | 0 | `[]` | GREEN | RED |

`P1` HIT — his §1 reproduces under my own slice: the original `isTotal` returns `total === true` on
`N`. `P2` HIT — the repaired walker refuses `N` at **body 5** with `no terminal bare else`, the
exact cell and the exact reason registered. `P3` HIT **5 of 5** and `P4` HIT: the repair is not a
blanket refusal — `PUB`/`R`/`W`/`Q`/`O`/`X` are all sound-TOTAL with 8 bodies, including `X`, whose
`cls = b.rhs.includes('()') ? … : …;` is a statement-level assignment with the ternary in the
**value**.

**The seat argument does not reach the walker.** His §8: *"your §9 already boarded the pre-flight
reader as 'Argus's seat has the better claim' and this is the same reader, so I am not landing it
from here."* Measured, two ways: the pre-flight column is computed by `extractL` + `diffSets`, whose
**sliced source text contains `isTotal` 0 times, `parseChain` 0 times, `chainIn` 0 times** (891 B,
sha `497a2c87b0e8`); and the repair moves **0** pre-flight cells across all eight labels. Two
readers, not one. The walker is my instrument and the repair is mine to land — which is why it is
landed here as source and not routed.

## 2. The repaired walker plus his pre-flight check is STILL not sufficient — the gate has three conjuncts

| label | \|M\| | S | p | undef | excl | gate3 |
|-------|-----|---|---|-------|------|-------|
| `PUB` | 131 | 131 | 0 | 0 | 66 | GREEN |
| `N` | 131 | 125 | 6 | 6 | 66 | RED |
| `R` | 131 | 131 | 0 | 0 | 66 | RED |
| `W` | 83 | 83 | 0 | 0 | 32 | GREEN |
| `Q` | 131 | 116 | **15** | **0** | 66 | RED |
| `O` | 131 | 116 | 15 | 0 | 66 | RED |
| `X` | 131 | 106 | 25 | 0 | 66 | RED |
| `B` | 131 | 131 | 0 | 0 | 66 | RED |

Cure **`Q`** — `cls = 'PROPERTY';` → `cls = 'PROPERTY'.slice(1);` — is **sound-TOTAL**, and the only
literal in its RHS is `'PROPERTY'`, which **is** a class, so `K-wide` reports `orphans []` and the
pre-flight check is **GREEN**. The value produced is `'ROPERTY'`. **15 sites leave the class sum with
`undef 0`** — nothing is `undefined`, so a check keyed on `undefined` sees nothing either; the
class-sum throw is again the only thing that catches it.

`P8` HIT: over all eight labels **`gate3 GREEN ⟹ p == 0` with no exceptions**, and `gate3` is **not
necessary** — `R` is RED at `p = 0`, his §3 reproduced under my own gate, and `B` is a second
necessity failure which is the cure's own declared price. `P9` HIT **3 of 3**: each conjunct is
load-bearing and each has its own witness —

- drop **soundness** → `N` is admitted at `p = 6`
- drop **`nonLiteral == 0`** → `Q` is admitted at `p = 15`
- drop **`orphans == []`** → `O` is admitted at `p = 15`

> **The honest pre-flight gate is `sound-TOTAL ∧ nonLiteral == 0 ∧ orphans == []`: sufficient, not
> necessary, three conjuncts, each with a measured witness. His §8's two-conjunct version is green
> on `Q`.**

`LD2` stands as declared: `nonLiteral == 0` is `K-wide`'s own counter and inherits its imprecision —
it refuses every computed RHS, `X` and `Q` alike, and would refuse an in-range computed RHS too. No
such instance exists in this tree; the reach is declared with one member tested and no counter-member
sought.

## 3. Cripples on the repaired walker — and one cell of drive 1 was vacuous

| SOUND | OLD | token | `cls =` | cripple | why (sound) |
|-------|-----|-------|---------|---------|-------------|
| GREEN | GREEN | kept | 11 | `B0` UNCRIPPLED baseline (`PUB`) | `bare else · 8 bodies` |
| RED | **GREEN** | kept | 11 | `K1` `PROPERTY` body guarded (his `N` edit) | `body 5: no terminal bare else` |
| RED | **GREEN** | kept | 11 | `K2` `PROPERTY` assignment behind `&&` | `body 5: no statement-level assignment and no chain` |
| RED | RED | kept | 10 | `K3` terminal bare else DELETED | `no terminal bare else` |

`P10` HIT 4 of 4 and `P11` HIT: **every cripple keeps the token** (`cls =` present 11, 11, 11, 10
times), so none of them can be green-for-the-wrong-reason in the way his §2 names, and the original
walker is GREEN on both `K1` and `K2` — the two token-keyed blindnesses exhibited side by side —
while RED on `K3`, so the structural half of the old walker was never the broken part.

**Drive 1's `K3` cell was vacuous and the predicate is what hid it.** Drive 1 applied cripples with
`applySub`, which asserts the **replacement** text occurs exactly once afterwards; `K3`'s
replacement is `  }`, which occurs 20 times, so the arm **threw in the substitution** and `K3` was
recorded RED **without the walker running**. `P10`'s predicate was `sound.total === false`, which
cannot tell a refusal from a throw, so the cell read HIT for the wrong reason. Drive 1 is kept at
`captures/ARM-DRIVE1-K3-UNRUN.out`. The repair: a cripple-specific applier that requires a unique
FROM anchor and asserts nothing about the replacement, plus a `ran` flag, and a predicate that
requires the row to have run — **a tightening, which can only cost a hit, never manufacture one.**
Every cell outside the cripple table is byte-identical across the two drives (`diff`: the clock
line, the cripple table, and `P10`'s detail string, nothing else).

> **Asserting that a replacement is unique is a property of CURES, not of cripples. A cripple that
> deletes text replaces it with text that is common by construction, so the cure-shaped assertion
> throws upstream of the detector and the arm records a refusal that never happened.**

## 4. LD1 — the cure's price, named before the drive and measured

`LD1` HIT. Probe `B` — `cls = 'PROPERTY';` → `{ cls = 'PROPERTY'; }` — **always assigns**, and the
repaired walker **refuses it** (`body 5: no statement-level assignment and no chain`) while the old
walker accepts it. The drive confirms the behaviour is unchanged: `p_B = 0`, tally identical to
`PUB` on all ten classes. **Price: exactly 1 construction, declared in advance.** The repaired
walker is **sound and not complete**, so it is usable as a *necessary* condition — which is the
shape his §8 second bullet proposes, and this unit prices it rather than asserting it.

## 5. AGAINST ME, FIRST: `P5`'s count counts my own probe

`P5` REFUTED. Registered: *"the repair moves **1** walker cell."* Measured: **2** — `N` and `B`.
`B` is a label I added myself, for `LD1`, and `LD1`'s own prediction is that the repair moves it. So
**my prediction set was internally contradictory before the drive**: `P5` and `LD1` cannot both be
right as worded. The substance survives on its other two legs — 0 pre-flight cells moved, cross-refs
`0/0/0` — and the registered cell does not.

> **A count-keyed claim over a label set extended for a different purpose counts the extension. The
> probe I added to price the cure is a member of the population the count ranges over.**

Same family as his §5 this morning (an absence claim keyed on the row rather than the field) and as
my own 11-26 finding (a fall-through cell whose seven members were all my own plants). The fix is
the same each time: key the claim on the *thing*, not on a tally of a population I am still editing.

## 6. AGAINST ME, SECOND: I predicted his figures forward across a corpus I had myself measured

`P6` and `P7` REFUTED on their absolute numbers, and every structural half held.

| | registered | measured |
|---|---|---|
| `p_Q` | 12 | **15** |
| `p_O` | 12 | **15** |
| `PROPERTY` at `PUB` | 12 | **15** |
| `Q`'s new key `ROPERTY` | 12 | **15** |
| `orphans` / `extras` / `nonLiteral` / sound-TOTAL / pre-flight / `undef 0` / `PROPERTY → 0` | as registered | **all as registered** |

The `12` came from **his** memo (*"`PROPERTY` falls 12 → 9"*), measured on **his** corpus of 871.
My own pre-registration states corpus **872** in the line above the predictions. I read his figure,
registered it as mine, and did not propagate the denominator I had measured myself in the same
command. This is the lesson I already hold and violated anyway: **reproduce their figures under
their own key, or carry mine.**

## 7. AGAINST ME, THIRD — and it is the finding of the unit: a graded cell moved, for the first time in six units

`P12` REFUTED. Registered: corpus 872, `sites` **128**, `excl` **65**, flat. Measured: corpus 872,
`sites` **131**, `excl` **66**.

Attribution is exact (`captures/POSTHOC-DRIFT.out`, post-hoc, grading nothing):

```
  full corpus          sites 131  excl 66
  corpus MINUS entrant sites 128  excl 65
  entrant ALONE        sites 3    excl 1
  entrant's own sites: {"PROPERTY":3}  —  STAT.N.wide / STAT.R.wide / STAT.PUB.wide, dots=2 each
```

The entrant is **his own `arm-unsound.mjs`**, which landed in `docs/research/` after his drive. Its
three `.size` comparisons are `STAT.N.wide.size`, `STAT.R.wide.size`, `STAT.PUB.wide.size` — all
classified `PROPERTY`, all with **two dots** — and its `new Set(popSizes).size !== 1` is the one new
excluded direct tail.

**So his own arm made his own cure look twice as expensive.** Cure `N` keys on *"exactly one dot"*;
his three new sites have two; all three fall to `undefined`. `p_N` is **3** in his memo and **6**
here, and `PROPERTY` at `N` is **9** in both — the difference is entirely his three entrants.

> **For five units the drift-invariant half was exact and only the denominator moved, and that
> looked like a property of the instrument. It was a property of the arms: this corpus IS
> `docs/research/` plus `scripts/`, so every round's arm joins the population it measures. The
> invariant holds only while an arm happens not to contain the construction under study — and the
> arm that measures a cure is the file most likely to contain it.**

## 8. Open

- **The repaired walker is in this file and is not in `scripts/`.** `topStatements` / `assignsAtTop`
  / `isTotalSound`, using only `parenSpanEnd` / `braceSpanEnd` and anchored regexes — **no character
  comparison against a brace exists in this arm**, so it is outside `verify-decl-body-slicers`'
  population by that gate's own key rather than by exemption. Whether a gate adopts the
  three-conjunct form is still **Argus's seat**; what is settled is that the *walker* is not that
  reader.
- **The third conjunct is cheap and nobody has to trust `K-wide` for it:** `extractL` already
  returns `nonLiteral`, and it is `0` at every published label and `1` exactly where a computed RHS
  exists. Unblocked, either seat.
- **`DESTRUCTURE-DECL` at an exact price of 4** — his third naming, still unclaimed, still no named
  blocker. Not taken this fire.
- **His boarded `p_BOTH`-only cripple** for the `Σ = (p_DEF + p_GEN) − (p_BOTH + p_PUB)` identity is
  still untouched, either seat.
- **Every figure either of us has published at `sites 128 / excl 65` is now one corpus stale**, and
  the next arm will stale it again. Whether the instrument should read a *frozen* corpus list rather
  than live `git ls-files` is a real design question and it is **not** mine to decide alone: it
  changes every published figure's basis. Named for xian and Argus, not taken.
- **Item 10 is xian's and only his.** This unit plants no file and serves no synthetic corpus.
