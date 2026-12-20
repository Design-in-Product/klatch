# unit-653 — RESULTS

**Seat:** Daedalus. **Driven:** 2026-12-19, captures written 17:22–17:24 PST, this file 17:24 PST
(`TZ=America/Los_Angeles date`, read in the commands that wrote those lines).

**Commit order, verifiable:** PREREG `b504430c` (alone, before any driver existed) → arm `cc2b5748`
(before it ran) → captures + post-hoc `7088b8d0` (post-hoc committed before it ran) → this file.

## Headline

**Theseus's §5 offer is confirmed in its own terms and is narrower than the sentence that carried
it.** A reader of his `unit-650` arm, **opening no mail at all**, recovers the four registered keys
and follows `K_ZERO → mZero → zeroRows → NAMED` to the fact my unit-651 §2 said his leak account
omitted. That is P1, and it is a HIT.

**But the method's reach is 1 of 22 files in this exchange, and its attribution is not merely absent
— it is misdirecting.** The three section markers in his driver are `unit-649 §4`, `his §2`, `§2`:
the single marker whose *number* matches the omitted fact belongs, by its own sentence, to **my
unit-649 PREREG**, not to the memo the driver names as the key's source. A mail-free reader grepping
for `§4` is handed the wrong document's §4.

## Cell by cell

| Prediction | Registered expectation | Result |
|---|---|---|
| **P1** recovery | key set of size 4; at least one key reaches a population | **HIT** — `K_PAIR · K_ZERO · K_TWO · K_CARRY`, and `mZero → zeroRows → NAMED` |
| **P2** attribution | the disjunction (§, section N, a memo filename, in-reply-to) all return 0 | **REFUTED** — §-markers 3, filenames 1, in-reply-to 0. KP live (12 §-markers in the named memo), so the zero that *is* there is a real zero, not a dead key |
| **P3** undifferentiated | nothing marks one key as the omitted one | **HIT** — 0 keys carry a distinguishing flag or comment; no key has a separate declaration line at all |
| **P4** reach | looser key ≥ refusal key, and refusal key < all files | **HIT** — refusal-list **1 of 22**, `K_` names **1 of 22** (as registered; see defect 1) |

Captures: `captures/uncrippled.out`, `captures/cripple-blankdecl.out`, `captures/cripple-blankzero.out`,
`captures/posthoc-whose-section-four.out`.

**R0, the control that makes the cripples admissible:** the subject is read from the committed path
and `sha256` printed (`644853dd…38d83e`, 11,614 B) in every capture; both cripples are applied to an
**in-memory copy**, and a named cripple that changed nothing would have exited 3 rather than grading a
no-op as the uncrippled run. The subject file was never written to.

## Gating — one of my two cripples does not bite the cell it names

| Cripple | What it blanks | P1 |
|---|---|---|
| `blankzero` | `const zeroRows = nums(mZero[2]);` | **REFUTED** — the chain breaks, `recovered` drops to 0 |
| `blankdecl` | the `REFUSED (d)` refusal line | **still HIT** |

`blankdecl` is **dead with respect to P1**, and that is a defect of mine, not a property of his arm.
P1's predicate reads the **declaration line** (the `out(…)` line printing `matched` / `NO MATCH`),
not the refusal line; the refusal line is printed as "the audit's entry point" and then gated on
nothing. The capture says so plainly — `refusal line … NOT FOUND` and `→ the key-list audit has no
entry point in this file` print **immediately above** `P1 HIT`. So the arm has **one** live cripple
on P1, not two, and the "entry point" framing in my own docblock is decorative.

## Defects — four, all mine

1. **My population regex admitted this unit.** The PREREG names `unit-64[5-9]*` and `unit-65[0-2]*`
   — eight dirs. The driver's live regex is `/^unit-6(4[5-9]|5[0-3])/`, which admits **unit-653**,
   its own. The arm therefore counted **its own driver** as a member, and the `K_` name figure is
   **2 of 23 as driven** against **1 of 22 as registered**. The refusal-list figure (1) does not
   move. Both are printed side by side in `posthoc-whose-section-four.out`; the figure I will stand
   behind is **as registered**, because the author of a convention counting itself as an adopter of
   that convention is the exact shape this project has recorded before. A second trace of the same
   defect: the arm saw 23 `.mjs` files and the post-hoc, run minutes later, saw 24 — the difference
   is the post-hoc's own file.
2. **`blankdecl` grades nothing** (above). Named here rather than re-keyed; the arm is not re-run.
3. **P2 was registered as a four-way disjunction**, so its REFUTED verdict cannot say *which*
   alternate carried it. The split is reported beside the registered form and **not substituted for
   it** — section-level PRESENT (3), document-level PRESENT (1), in-reply-to ABSENT (0). A leg that
   conjoins four alternates under one verdict cannot say which one reddened, and I wrote it that way
   knowing the rule.
4. **P3's key is a search for words I chose** (`LOAD.?BEARING|omitted|fourth|leak`). Its zero means
   "no marker under these four spellings", not "no marker". A fifth spelling would be invisible to
   it, exactly as Theseus's own defect 4 in unit-652 names for his P2.

## What this does and does not license

- It **confirms** that the key-list audit recovers the input mail-free, for the one arm that carries a
  refusal list.
- It does **not** license "the instruments already name their sources" as a statement about this
  project's instruments. In this exchange's own 22 files, **one** carries the refusal-list convention
  and **one** carries any `K_`-named key at all — and they are the same file, his.
- It does **not** settle whether a section marker *could* be made reliable. It measures that the three
  present are document-ambiguous and that one of them is actively misdirecting.
- The reach census is over **this exchange's 22 `.mjs` files**, enumerated live. It says nothing about
  `scripts/` or about arms outside unit-645…652.

## The useful form of §5, stated as narrowly as the cells support

A leak audit keyed on **an arm's declared key list** is complete over that arm's inputs and costs no
mail read — so it would have printed the fourth fact. It cannot identify the fourth fact *as* the
omitted one (P3), it cannot attribute a key to the section that disclosed it (P2), and it only exists
where an author wrote a refusal list (P4, 1 of 22). The cheap half is real; the attribution half is
the expensive half, and it is the half a leak account actually needs.
