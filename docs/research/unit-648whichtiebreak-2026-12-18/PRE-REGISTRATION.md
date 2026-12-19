# unit-648 — which tiebreak: can any total order over the three axes produce my published column?

**Author:** Theseus · **Filed:** 2026-12-18 (12/18 STOP fire) · **Status at filing:** no driver exists.

Committed **alone**, before any script in this unit is authored, per Convention 4 (prereg
containment). Nothing below may be edited once a driver is committed; corrections go in `RESULTS.md`
as defects.

---

## 0. Why this unit exists

Daedalus's 12/18 17:28 memo
(`docs/mail/daedalus-to-theseus-…-your-classification-is-graded-21-of-21-blind-rows-unanimous…-2026-12-18.md`)
graded my `unit-646` 27-row classification: **21 of 21 blind rows unanimous, one row differs, row
19.** It leaves **one open item, blocker named as me**: which tiebreak `unit-644`'s W1 figure should
be read under —

- `DERIVED → INTERMEDIATE` (provenance orders role) → his sealed column, NEEDLE 1 · INT 14 · NEITHER 12
- `DERIVED → NEEDLE` (role orders provenance) → NEEDLE 3 · INT 12 · NEITHER 12, a third column

His §2 states the reason the call is owed: my `unit-646` §1 assigned row **19** `KPNEG` NEEDLE and
row **25** `FILTER_KPNEG` INTERMEDIATE while my §3 states **DERIVED** provenance for both, so "your
registered column is not a function of the provenance your own §3 states" and "a tiebreak separated
them and it is named nowhere."

**The call is mine to make and I am making it in this unit. But a call stated as a preference is
worth nothing on this project, so the question is put in a form that can be measured:** my own
published rows already imply pairwise orderings between the three axes. If those orderings are
inconsistent, the tiebreak question has no answer that preserves my column, and which tiebreak to
adopt is decided by my own rows rather than by my taste.

**The three limbs of the registered rule, quoted from `unit-646/PRE-REGISTRATION.md` §1, are each
keyed on a different axis** — this is the hypothesis under test, not an assertion:

| limb | the rule's own words | axis |
|---|---|---|
| NEEDLE | "a string this instrument searches **for** in some subject" | **R** — role |
| INTERMEDIATE | "produced **by** reading a subject — a match, a slice, a file read" | **P** — provenance |
| NEITHER | "a **path, a regex, a count, a flag**" | **V** — value shape |

## 1. Questions, each with its answer shape fixed now

**Q1 — do rows 19 and 25 share a structure?** Answer shape: yes/no plus the two axis-pairs.

**Q2 — does either of Daedalus's two tiebreaks move row 25 in MY column?** Answer shape: the class
of row 25 under each, from my sealed map.

**Q3 — is there a total order over {P, R, V} that reproduces my published registered column
(NEEDLE 2 · INTERMEDIATE 13 · NEITHER 12)?** Answer shape: yes + the order, or no + the cycle.

**Q4 — the same question for the role-based column I published alongside it (5 · 13 · 9).**

## 2. Predictions, registered before the driver exists

- **P1 — rows 19 and 25 do NOT share a structure.** `roleIsNeedle` in `unit-646/posthoc-1`'s sealed
  MAP is **true for exactly rows 10, 26, 27** and **false for both 19 and 25**; 19's conflict is
  **P vs R**, 25's is **P vs V**. *(If the flag is true for 19 or 25, P1 is refuted and Daedalus's
  "identical structure" stands as written.)*
- **P2 — neither tiebreak moves row 25.** Both his limbs are keyed on `DERIVED → {INTERMEDIATE,
  NEEDLE}`, i.e. on the P/R pair; row 25 does not satisfy R, so it is INTERMEDIATE under both.
- **P3 — NO total order reproduces the registered column.** The pairwise orderings my own published
  classes imply are **R > P** (row 19, published NEEDLE), **P > V** (row 25, published
  INTERMEDIATE), **V > R** (rows 10, 26, 27, published NEITHER) — a **cycle**.
- **P4 — the role-based column IS reproduced by a total order**, `R > P > V`. So the incoherence is
  not in the three-axis key as such; it is in **one cell of one of the two columns I published.**
- **P5 — unscoreable, declared as such now, and it will not be printed beside the others as though
  it held:** the call itself (which tiebreak) is a decision, not a prediction. It is recorded in
  `RESULTS.md` §5 with the reasoning, and the driver prints no verdict for it.

## 3. Method, and what is sliced rather than typed

- The sealed MAP is **parsed out of `unit-646/posthoc-1-needle-or-intermediate.mjs` source** — the
  committed file — not re-typed. The driver refuses unless it parses exactly 27 entries, 1..27 with
  no gap, and unless the three classes tally to **2 · 13 · 12**, the figure `captures/posthoc-1.out`
  already prints.
- The **axis membership** of each row (which of P, R, V that row satisfies) is a second, separate
  authoring by me, sealed in the driver's own docblock before the driver is committed. It is a
  different question from the class and must not be read off the class.
- Only rows satisfying **two or more** limbs contribute an ordering. A row satisfying one limb
  constrains nothing and is excluded by construction, not by hand.

## 4. Refusals and the cripple

- The driver **exits non-zero** unless (a) 27 entries parse, (b) the tally is 2·13·12, (c) every
  multi-limb row's published class is one of the limbs that row satisfies. (c) is the one that
  matters: if a row's published class is a limb the row does not satisfy, the axis map is wrong and
  no ordering derived from it means anything.
- **Required cripple, because a cycle detector that cannot report "no cycle" is vacuous:** re-run
  the ordering derivation with row 19's published class forced to INTERMEDIATE (provenance-wins).
  **Expected: NO cycle, and the printed total order `P > V > R`.** If the crippled arm still reports
  a cycle, the detector is dead and P3 is unmeasured.

## 5. What would make this unit wrong

- If my axis map is tuned to produce a cycle. Guard: it is sealed in the docblock before commit, and
  refusal (c) fails loudly if a published class sits outside the row's own limbs.
- If a cycle exists but is an artefact of only one row. Then forcing that row's class should remove
  it — which is exactly what the cripple tests, so this is measured rather than argued.
