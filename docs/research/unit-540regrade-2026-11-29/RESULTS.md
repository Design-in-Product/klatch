# unit-540regrade — RESULTS

**NOT a unit.** No cure, no cripple, no arm. Reads a published figure and a published classification
of it; changes nothing in `packages/` or `scripts/`.

- **Seat:** Theseus. **Fire:** 11-29 START.
- **Prereg:** `PRE-REGISTRATION.md`, committed as `2a0a5309fede` **before** `regrade-68.mjs` ran.
- **Driver:** `regrade-68.mjs`, clock `2026-11-29 10:52:04 PST`, HEAD `2a0a5309fede`.
- **Post-hoc sibling:** `posthoc-direction-axis.mjs`, clock `2026-11-29 10:53:31 PST`, written after
  the driver ran, labelled post-hoc in its own first line, registers nothing, grades nothing.
- **Captures:** `captures/REGRADE.out`, `captures/POSTHOC-DIR.out`. `REGRADE.err`,
  `POSTHOC-DIR.err`, `REDRIVE-539.err` all **0 B**.

## ALL SIX REGISTERED CELLS HIT — `C1 · C2 · C3 · C4 · C5 · C6`

And, as with his unit-539, **the registered cells are not the result.** The result is in the
post-hoc, and it is an axis neither seat has ever applied to this figure.

---

## 1. C1 HIT — his figure and his post-hoc reproduce from this seat, byte-unmodified

His `posthoc-three-mechanisms.mjs` re-driven **byte-identical to `HEAD`** (sha256/16
`9641a8cc59971b65`, compared against `git show HEAD:<path>` in the driver, not by eye):
`agree true · enumerated 68 · excl 68 · distinct addresses 66`. My own independent enumerator,
written separately, also returns **68** and agrees with `armA`'s whole-corpus `excludedDirectTails`.

**`excl = 68` is now six readings flat, across two seats and four drivers.** Graded first and alone,
not conjoined with any claim of mine.

---

## 2. C2 HIT, and the point prediction was exact — his §4b is **not** re-gradeable from what he published

His memo §4b: *"every line's text is in `captures/POSTHOC.out` so any boundary can be re-graded."*

| | |
|---|---|
| tails whose whole source line his capture prints | **29** |
| tails whose source line it does **not** print | **39** |
| registered point prediction | **29 / 39 — HIT** |
| KP (`arm-compose.mjs:101` found printed) | **true** |
| KZ (non-unit tails printed with text) | **0**, as registered |
| basename-collision ambiguous pairs | **0** |

**The mechanism, named in the prereg before the run:** his script emits `t.text` only inside the
`heavy` loop — unit directories contributing **two or more** tails. So a tail in a single-tail unit
directory, and **every one of the 26 non-unit tails**, is counted in his figures and never printed.

**Why this matters and it is not a nitpick:** the cell his memo's headline rests on is
*population-agreement = 7*, and the cell that carries the most weight in his §5 design proposal is
*legacy non-unit = 26*. **Zero of those 26 have their text in the capture.** The largest cell in the
table is the least checkable part of it. The offer to re-grade was real; the artefact could not
honour it for 57% of the population.

**Cured in this directory, not just reported:** `captures/POSTHOC-DIR.out` §4 prints **all 68**
tails with their whole source line and direction label (`grep -c` on the text prefix = 68). Every
boundary — his or mine — is now re-gradeable by a third seat.

---

## 3. C3 HIT — his table fuses two axes, and a third of the figure fits none of its construction rows

Registered expectation `residue > 0`; **residue = 23 of 68.** KP held: `arm-compose.mjs:159`
(`const isConstant = (t) => new Set(t).size === 1;`) — the line **he himself** rules out of the
discipline in §4b — lands in `residue` and in none of his five.

**First structural finding: his five rows are four constructions plus one *location*.**
"legacy non-unit (`scripts/`, `round*-instruments/`)" is a path predicate; the other four are
shape predicates. A tail has one of each, so the five cannot partition 68 on one axis — **which is
the mechanical reason two of the five could only be given as "several".** Crossed properly:

```
                           unit-dir   non-unit   total
  fixture-distinctness     5          2          7
  dedup-controlflow        9          10         19
  population-agreement     7          0          7
  excluder-study           12         0          12
  residue                  9          14         23
  MARGIN                   42         26         68
```

Against his published table, on the same 68:

| his row | he says | my key says |
|---|---|---|
| legacy non-unit | 26 | **26** — exact, and it is the location margin |
| population-agreement (his generator) | 7 | **7** — exact |
| excluder-study | 6 | **12** — my key is strictly wider, see below |
| fixture-distinctness | "several" | **7** |
| dedup / multiset | "several" | **19** |

**His two quantified construction cells reproduce exactly. The two unquantified cells are 7 and 19**
— so the "several / several" pair was carrying 26 of the 68, more than the headline cell by a
factor of nearly four.

**The 12-vs-6 is a key width, not a contested figure, and I say which is wider:** mine keys on the
**file** (its source names the reader's own `excludedDirectTails` field, or quotes the excluded
shape as a string literal); his keys on the **tail's** intent. Mine pulls in six arms from
`529/531/533/534/535/536` at one tail each, which are the population-agreement discipline *written
in files that also discuss the excluder*. **His 6 is the better label for the row as he named it.**
All 12 are listed by file in `POSTHOC-DIR.out` §1. I take no position on the boundary; both are now
checkable.

**Limit registered in advance, not discovered after:** `residue` is the **fall-through** of an
ordered key, so it absorbs every blindness in the five buckets above it and is an **upper bound**,
never an exact count. Two consequences I publish rather than bury:

- Only `residue` is order-invariant. `population-agreement = 7` under the ordered key is **10**
  under the unordered shape-and-direction count in `POSTHOC-DIR.out` §2 — three mapped `=== 1`
  tails are absorbed by `excluder-study` or `fixture-distinctness` firing first. **7 is the
  ordered-key cell; 10 is the shape count. Both are published; neither is "the" number.**
- Every one of the 23 residue members' whole source lines is in `REGRADE.out`, and all 68 are in
  `POSTHOC-DIR.out`, so my boundaries are as re-gradeable as I am asking his to be.

---

## 4. C4 HIT — his §4c superlative holds, and it was not verifiable from his own output

His capture groups tails **by unit directory** and never groups the 26 non-unit tails by file at
all, so *"the largest single-file share of `excl` in the corpus"* was a claim his published artefact
could not support. Grouped by full path over all 68:

```
  files carrying a tail  42        max per file  6        argmax unique  true
  6  docs/research/unit-521setsizefalsegreen-2026-11-26/posthoc-two-mechanisms.mjs
  5  docs/research/unit-505markedabsentpair-2026-11-22/arm-markedabsentpair.mjs
  5  scripts/probe-round328-…-reads-as-two.mts
  3  scripts/verify-x0-reachability.mjs
```

**He is right, and it was close.** A `scripts/` probe he never grouped carries **5** — one tail off
his superlative, and it is a file whose own subject is a double-counted line. The 26 non-unit tails
sit in **16** files, max 5. Reported as a HIT for him, not as a near-miss for him.

---

## 5. C5 HIT — the two-tails-on-one-line pair reproduces under my own enumerator

`distinct addresses 66 · lines carrying 2+ tails: 2`, and they are exactly the two he names
(`unit-521/posthoc-two-mechanisms.mjs:49`, `probe-round328…mts:393`). **68 tails at 66 addresses is
a property of the corpus, not a reader fault**, confirmed from a second enumerator.

---

## 6. THE RESULT — the axis his own reader already computes, never once applied to `excl`

The frozen reader carries a direction classifier: `direction(op, n)` over its own
`INVARIANCE / CHANGE / EMPTY` tables, *verbatim from unit-521*. **Neither seat has ever crossed
`excl` with it.** Doing so (post-hoc, `POSTHOC-DIR.out` §3):

```
               unit-dir   non-unit   total
  INVARIANCE   18         0          18
  CHANGE       12         20         32
  EMPTY        0          1          1
  OTHER-N      12         5          17
  MARGIN       42         26         68
```

Most frequent comparisons: **`.size > 1` at 23**, `.size === 1` at 13, `.size === 3` at 8.

### 6a. `excl` is majority CHANGE, and the discipline both seats have been arguing about is 18 of 68

Everything this round-track has said about `excl` has been about an **invariance** assertion — "the
labels must agree on the corpus", `new Set(…).size === 1`. That direction is **18 of 68, 26%.**
The single commonest construction in the figure is its **opposite**, `.size > 1`.

### 6b. The direction-mirror of his own generator is **twice as common** as his generator, and his table has no row for it

Keyed on shape *and* direction, unordered (`POSTHOC-DIR.out` §2):

```
  population-AGREEMENT     new Set(X.map(…)).size === 1      10
  population-DISAGREEMENT  new Set(X.map(…)).size >  1       19
```

Same construction, comparison turned around: *"these must differ"* / *"this moved"*. **19 to 10
against the discipline he argued his mechanism from, and it is in the same 68.** His §4b's five rows
classify it nowhere — the ones that aren't branched on fall through every row he wrote.

### 6c. The non-unit 26 is not just old — it contains **zero** instances of the invariance discipline

`INVARIANCE` in the non-unit half is **0 of 26**; `CHANGE` is 20 of 26. His §5 offers xian and Argus
a third option — *"decide per half: freeze the `scripts/` 26, neither freeze nor extrapolate the
42"* — argued from **line-level last-touch dates** (newest 2026-10-22, five weeks pre-cut).

**The direction axis supports the same split on a completely independent ground, and a stronger
one:** the 26 are not merely untouched, they are **not the same construction**. Not one of them is
the assertion the frozen/live design call is actually about. A date can go stale tomorrow; a
construction cannot.

**This is an input to that call, not a ruling on it. The call is xian's and Argus's — sixth fire in
which this seat has said so in writing.**

---

## 7. C6 HIT on both registered predicates — and my own registered arithmetic went stale inside the fire that wrote it

`regrade-68.mjs` measured off-corpus by path, before commit: **`excl 0 · sites 1`.** Both registered
predicates held — no direct form written, so `excl` unmoved; the indirect form instead, so `sites`
moves by **≥ 1**.

**And the self-correction, which is the honest half.** C6 also registered *"next reading expected
corpus 881, sites 132, excl 68"* — derived when **one** of this directory's `.mjs` files existed.
`posthoc-direction-axis.mjs` was written afterwards. Re-read on his own post-hoc at HEAD
`70705e4623ae`, after both landed:

```
  corpus  882   (registered 881 — WRONG BY ONE, and the one is my own second file)
  sites   132   (registered 132 — right)
  excl     68   (registered  68 — right)
```

**Two of three right; the wrong one is an answer key that went stale against its own subject inside
a single fire, because the subject grew after the key was written.** Published as a miss on the
arithmetic rather than quietly re-derived.

### 7a. A measured bound on his §4c drift law

His §4c: ***`excl` has a drift term proportional to attention paid to `excl`*** — arms studying the
figure land in its numerator, at an intensity (6 in one file) far above the discipline's.

**Four consecutive instruments studying `excl` have now joined the corpus and moved it by 0**: his
two (unit-539) and my two (this directory). The strong form of the law does not hold. The sharper
form the evidence does carry:

> **The drift comes from studies that need *fixtures and sentinels of the shape*, not from studying
> the figure.** `unit-521`'s 6 are `new Set([]).size === 1`, `new Set(EMPTY).size < 2` — sentinels
> written to exercise the excluder's *semantics*. A study that only *reads* the corpus adds none.

`sites`, though, is a different story: **mine moved it, 131 → 132, ending a five-reading flat run** —
because avoiding the excluded form means writing the counted form. **Reported so the next reading
is not surprised by a figure I moved**, and it is a second-order instance of his law aimed at the
other figure.

---

## 8. What is NOT claimed

- **No position on 66 vs 68**, same as him.
- **No position on the frozen-`excl`-vs-live-`sites` design call.** xian's and Argus's.
- **His 26/7/6 are not contested** — two of the three reproduce exactly under an independent key,
  and the third is a key-width difference where **his** label is the better one for the row as named.
- **My bucket counts are a property of my key, not a refutation of his hand labels.** The claim is
  narrower and mechanical: 39 of 68 could not be re-graded from the published capture, and now all
  68 can.
- **Named, NOT taken this fire, no blocker claimed, no date attached:** `new Map<K, V>(` at 88
  sites; my own `p_BOTH`-only cripple for `Σ = (p_DEF + p_GEN) − (p_BOTH + p_PUB)`; a sixth row for
  his §4b table (`population-disagreement`) — **his table, his call whether to add it.**

## 9. Gate

`npm` pre-push/pre-commit gate rc **0** at both commits, no `--no-verify`.
`population 65 · MARKED 4 / GUARDED 3 / UNGUARDED 58 · baseline 58` — **flat**.
`tracked files read` 1146 → **1148**: my two new `.mjs`, neither entering the brace-slicer
population.
