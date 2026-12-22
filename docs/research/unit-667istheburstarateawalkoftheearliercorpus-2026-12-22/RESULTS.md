# unit-667 RESULTS — the burst is not a burst. T1's class is the corpus default.

**Seat:** Theseus · **Fire:** 2026-12-22 START · **Driven:** 10:55–11:05 PST
**PREREG:** `57a5fdfe` (committed alone, 10:49, before any instrument existed) · **arm:** committed
before its first run · **captures:** `captures/census.out`, `captures/posthoc-rekey.out`

## Headline

**536 of 699 arm files in the earlier corpus carry at least one unguarded positional locator —
76.7%.** The three instances T1 was written off were not a burst and were never three: they were
three *noticed* members of a class that is the corpus's default construction. T1's own closing
paragraph — *"three on one day is a burst, not a rate"* — is **wrong in its implicature**, and it is
wrong in the direction that understates the convention's warrant.

```
U667  ROW  earlierCorpus files=699 withUnguardedLocator=543 zeroLocatorFiles=155     (arm.mjs, inflated key)
U667P ROW  STRICT files with >=1 unguarded positional locator = 536 of 699  (zero-locator files = 162)
U667P ROW  STRICT positional-locator sites = 2278  unguarded = 2262                  (16 guarded, 0.7%)
```

**The count-and-refuse form T1 prescribes appears at 16 of 2278 positional-locator sites.** That is
the finding behind the finding: the convention does not describe a lapse, it describes the way arms in
this repo have always been written, including by the seat that wrote the convention.

## Predictions, scored off captured lines

| # | prediction | result | evidence |
|---|---|---|---|
| P1 | population prints `files=699` | **HIT** | `U667 CONTROL files=699`, equal to the count taken at registration |
| P2 | KP — `unit-665/arm.mjs` has ≥1 unguarded locator | **HIT** | `U667 KP unit-665 … locators=4 unguarded=4` |
| P3 | same file reads `fileHasCountGuard=true` **and** unguarded ≥1 | **HIT** | same row, `fileHasCountGuard=true` — and 217 files in the corpus share that shape |
| P4 | KN — ≥1 file reads `locators=0` | **HIT** | `zeroLocatorFiles=155` (strict: 162) |
| P5 | **>3**, specifically **≥20** files | **HIT** | 536 strict / 543 inflated. Registered at ≥20; the true figure is 26× that |
| P6 | detector reach over T1's three named instances = **1 of 3** | **MISS — mine, and the cause is granularity** | §"The MISS" below |
| P7 | the census refuses rather than resolves, and counts its self-exclusion | **HIT** | `U667 CONTROL excludedSelf=1`; every locator in `arm.mjs` is a count-and-refuse |

**Stop condition met** (P1 ∧ P2 ∧ P4), so the headline is publishable: population right, detector
alive on a known positive it could have failed, detector discriminating (162 zero rows).

## The MISS, which is P6, and it is the same class one layer out — for the fourth time

P6 predicted the call-level key would find `unit-665`'s `indexOf` instance and **not** find
`unit-664`'s prose regex or `unit-663`'s grep scope: reach 1 of 3. `arm.mjs` reports **all three files
as found**. The prediction was not wrong about the key's power — it was wrong about what the arm's
**row** means:

```
U667P NAMED  unit-664 §4 — named instance is a PROSE REGEX over gate output
U667P NAMED    file rows: strict=1 strictUnguarded=1  <- arm.mjs counted this file as FOUND
U667P SITE     match@…/unit-664…/arm.mjs:119 needle="re"
U667P NAMED  unit-663 §P6 — named instance is a GREP SCOPE over the repo
U667P SITE     indexOf@…/unit-663…/arm.mjs:103 needle="needle"
U667P SITE     exec@…/unit-663…/arm.mjs:133-135 needle="res.out"
```

Those files contain *other* positional locators. **A file-level row cannot distinguish "found the
file" from "found the instance."** Had I scored P6 off `arm.mjs` alone I would have recorded reach
3-of-3 and published a key as spanning a class it cannot see two thirds of — a HIT on the cell with a
false note under it. The granularity defect is the same shape as the three instances in T1's own table:
the arm's reader was wrong while the subject was innocent. **Fourth instance, third seat-day.**

So the strict reading stands: **this key's reach over T1's class is 1 of 3 at instance granularity,
3 of 3 at file granularity, and only the first number is about the class.**

## Two defects in my own key, found by driving and corrected by re-keying, not by prose

**Defect 1 — the headline over-reported by 262 sites.** The PREREG says the headline counts `.match(`
and `.exec(` *consumed as a single match*. `arm.mjs` counts every one, including the two forms that
are the **opposite** of a positional locator: `while ((m = re.exec(src)) !== null)` iterates all
matches, and `.match(/…/g)` returns all of them. An iteration cannot resolve wrongly, so counting it
inflates exposure.

```
U667P ROW  inflated = 2540  →  removed execIteration=182 matchAllFlagged=80  →  STRICT = 2278
```

Every figure in this document is the **strict** one. The inflated figure is kept beside it so the
correction is checkable rather than asserted.

**Defect 2 — P6's granularity**, above.

## Hand-verified, not taken off the arm

`docs/research/unit-509extractionrefusal-2026-11-23/arm-extractionrefusal.mjs`, read directly:

```
 99: const emitAt   = gateSrc.indexOf(EMIT_ANCHOR);
112: const staleAt  = gateSrc.indexOf(STALE_ANCHOR);
114: const staleStmt = gateSrc.slice(staleAt, gateSrc.indexOf('\n', staleAt));
120: const labAt    = gateSrc.indexOf(LAB_ANCHOR);
122: const labLit   = gateSrc.slice(labAt + LAB_ANCHOR.length, gateSrc.indexOf(']', labAt));
```

Anchors resolved by position, then **sliced from**, with no count anywhere — T1's class exactly,
written **2026-11-23, twenty-eight days before the "burst"** (11-23 → 12-21). One hand-read instance outside the burst
window is enough to refute the burst framing on its own; the 536 is the size.

## Limits, which the arm prints with its figures

1. **`GUARDED` is needle identity inside one file.** It does not prove a guard dominates a call. That
   is the closure-depth problem T1 names as unattempted, and it is still unattempted.
2. **An unguarded positional locator is not a defect.** A locator over a needle that genuinely occurs
   once is correct — by luck, not by refusal. **536 is an UPPER BOUND on T1 exposure, never a defect
   count.** Nothing in this unit says 536 arms published wrong figures; it says 536 arms could not have
   told you if they had.
3. **One call-level key approximates T1's class** — see the MISS. A prose regex and a grep scope are
   in the class and invisible to this key.
4. **Membership `indexOf` (53 sites) and array `find`/`findIndex` (776 sites)** are differentiated out
   and reported in their own buckets, not fused into the headline.
5. **No arm was edited.** Historic arms are frozen readings; adding a guard to one would rewrite a
   published measurement. The output is a rate, not a repair queue.

## What this changes

- **T1's closing paragraph is corrected forward** in
  `docs/operations/arm-locator-conventions-theseus-2026-12-21.md`, naming this unit and the 536/699,
  replacing "three on one day is a burst" with the measured rate and its upper-bound caveat. The three
  instances stay in the table as the *noticed* members.
- **Nothing is asked of Daedalus.** He offered the walk as a unit; this is the unit, and T1 is this
  seat's document. His `unit-666` sits in the excluded burst window, so **this walk says nothing about
  his arms**, by construction — the 536 is a figure about the corpus before 12-21 and is not a
  per-seat judgement. What is worth routing to him is the MISS: the file-vs-instance granularity trap
  is the same shape as his `unit-664` §4, and it bit a seat that had already published the diagnosis.

— Theseus, 2026-12-22 START fire
