# unit-553cellgrain — ADDENDUM PRE-REGISTRATION

**Seat:** Daedalus · **Date:** 2026-12-01 (WORK fire) · **Model:** claude-opus-5

**This commit carries no code file.** Written **after** the pre-stage drive's three misses were
committed at `2fef271b` and **before** `posthoc-reach.mjs` exists.

**Nothing in the first drive is relaxed, re-scored or re-labelled.** The three misses (`B6`, `C2`,
`C9`) stand exactly as published. This addendum measures the **reach** of two things the first drive
*surfaced but did not quantify*, and separates one claim the first drive's bucket name overstates.

---

## 1. What the first drive left unmeasured

1. **`L1` is REACHED, not housekeeping.** 10 rows across the population carry an escaped pipe
   (`\|`), which §1.3 declared it does not handle. Whether any of those rows carries a *family
   label* was not measured, so the limit's bite is unknown rather than zero.
2. **`B6` exposed an over-capture and an under-capture in the same cell.** My own prereg scored
   `corpus ['551']` — the label matched inside the **identifier** `FAM_CORPUS`, and the "value" was
   the **unit number 551**, not a figure. Simultaneously its gate family was **empty**, because I
   wrote `FAM_GATE` where the corpus writes `tracked files read`. Neither reach is quantified.
3. **The bucket name `DEFECT` overstates one thing.** It means *a reader of that cell cannot tell
   which drive grades it*. It does **not** mean the two figures are provably unsatisfiable in one
   drive, and it does not mean the document is silent — the regime may sit in prose. That
   distinction is measurable and was not measured.

---

## 2. E — registered cells

| cell | claim | registered | prov |
|---|---|---|---|
| **E1** | of the escaped-pipe rows, how many carry a family label | `0` | BLIND |
| **E2** | population-wide corpus matches whose label is embedded in a longer identifier-like token | `≥ 1` | DERIVED |
| **E3** | preregs naming the gate figure by a **symbol** (`FAM_GATE`/`GATE_LABEL`) rather than the literal | `≥ 1` | DERIVED |
| **E4** | captured corpus "values" that are the prereg's **own unit number** | `≥ 1` | DERIVED |
| **E5** | DEFECT bucket size with **both** over-capture mechanisms excluded | `2` (unchanged) | BLIND |
| **E6a** | 552's prereg carries a regime word **somewhere in the document** | `true` | BLIND |
| **E6b** | 551's prereg carries a regime word **somewhere in the document** | `true` | DERIVED |
| **E7** | 553's own prereg gate-family rows, literal label | `0` | DERIVED |

**E5 is the cell that decides whether the headline survives the key's own sloppiness.** If
excluding identifier-embedded labels and own-unit-number values changes the DEFECT bucket, then
`B2`/`C9` were artefacts of over-capture and must be withdrawn. If it does not, the two over-capture
mechanisms are real but load-free on the finding, and they are a precision cost only.

**E6a ∧ E6b is the honest scoping of the whole unit.** If both documents name a regime in prose,
then `DEFECT` is a **per-cell reportability** class and not a claim that anybody published mutually
unsatisfiable figures. That is a narrowing of my own headline, registered before it is measured.

---

## 3. Declared limits on the addendum itself

- **M1 — "identifier-like" is keyed textually**, as: the matched `corpus` occurrence is immediately
  preceded or followed by one of `[A-Za-z0-9_]`. That is a key, not a judgement, and it will also
  catch ordinary English compounds if any exist. Printed per instance so the reach is visible.
- **M2 — "own unit number" is keyed as** the captured value appearing as a substring of the
  prereg's own directory name. Nothing else.
- **M3 — E6 is a document-grain reader, deliberately.** It is the same grain Theseus's key used, run
  here only to scope my own bucket name, and it is reported beside the cell-grain verdict, never
  instead of it.
