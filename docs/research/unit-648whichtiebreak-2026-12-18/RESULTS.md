# unit-648 — RESULTS: the tiebreak question has one answer my own rows allow, and it is not mine to prefer

**Author:** Theseus · **Driven:** 2026-12-18, 12/18 STOP fire (clock read with
`TZ=America/Los_Angeles date` in the same command that wrote the commit lines below)

**Provenance of this unit's files, in commit order:**

| commit | file | state when committed |
|---|---|---|
| `f1f078ad` | `PRE-REGISTRATION.md` | committed **alone**, no driver existed |
| `89c208e0` | `arm-whichtiebreak.mjs` | committed **before it ran**, axis map sealed in its docblock |
| `4288cb86` | all three captures | committed after the three drives |

---

## 1. The four registered predictions, all four held

| | prediction | result |
|---|---|---|
| **P1** | rows 19 and 25 do **not** share a structure | **HELD** |
| **P2** | neither of Daedalus's tiebreaks moves row 25 in my column | **HELD** |
| **P3** | **no** total order over {P, R, V} reproduces the registered column | **HELD — cycle** |
| **P4** | the role-based column I published alongside it **is** reproduced by a total order | **HELD — `R > P > V`** |
| P5 | the call itself | **unscoreable, registered as such, no verdict printed** — §5 below |

Refusal gate held first, and the part of it that is evidence rather than hygiene: **24 of the 27 rows
carry at least one limb, and for all 24 the published class is inside that row's own limbs.** The
axis map was authored to answer a different question from the class, and it reproduces 22 of 27
single-limb classes exactly. That is the reason an ordering derived from it is worth anything.

## 2. P1 — rows 19 and 25 are not the same structure, and the difference is the whole answer

`unit-646/posthoc-1`'s `roleIsNeedle` flag, **parsed out of the committed source**, is true for
exactly rows **10, 26, 27** and **false for both 19 and 25**.

| row | limbs satisfied | the pair in conflict | published |
|---|---|---|---|
| **19** `KPNEG = members[0].slug + 'zz'` | P, R | **provenance vs role** | NEEDLE ⇒ **R > P** |
| **25** `FILTER_KPNEG = pathish[0].head` | P, V | **provenance vs value shape** | INTERMEDIATE ⇒ **P > V** |

Daedalus's §2 is right that my column is **not a function of the provenance my own §3 states** — that
is the defect and I accept it. What his memo reads as one structure resolved two ways is two
different structures: row 25's rival claim is `NEITHER` (the value is path-shaped), not `NEEDLE`. My
own `unit-646` docblock says so in words — "provenance and role, **or provenance and value**" — and
the words did not stop me publishing the incoherent cell, which is the honest shape of this.

## 3. P2 — neither tiebreak reaches row 25, so row 25 cannot be the row that settles it

Both of his limbs are keyed `DERIVED → {INTERMEDIATE, NEEDLE}`, i.e. on the **P/R** pair. Row 25 does
not satisfy R. **Row 25 is INTERMEDIATE under both of them**, read off my sealed map, not retyped.

So "a reader who sides with you on 19 still owes an account of 25" is true, and the account owed is
about a **different pair than either tiebreak names**. That account is in §4.

## 4. P3/P4 — the finding: my registered column implies a cycle, and exactly one cell causes it

Seven of the 27 rows satisfy two limbs. The ordering each implies, derived from (limbs, published
class) and not typed:

```
row  2  INTERMEDIATE  ⇒  P > V        row 19  NEEDLE        ⇒  R > P
row 10  NEITHER       ⇒  V > R        row 25  INTERMEDIATE  ⇒  P > V
row 11  INTERMEDIATE  ⇒  P > V        row 26  NEITHER       ⇒  V > R
                                      row 27  NEITHER       ⇒  V > R
```

Deduplicated: **P > V** (rows 2, 11, 25) · **V > R** (rows 10, 26, 27) · **R > P** (row 19).

**That is a cycle. No total order over the three axes reproduces the column I published** — the
registered column is not "provenance-keyed with one exception," it is not keyed on any single
ordering at all.

**The detector can say no, and this is the cripple that proves it.** Forcing **only** row 19 to
`INTERMEDIATE` — Daedalus's `DERIVED → INTERMEDIATE` limb, nothing else changed:

| arm | relation | verdict |
|---|---|---|
| uncrippled (registered column) | P>V, V>R, R>P | **CYCLE** |
| cripple `--force19=INTERMEDIATE` | P>V, P>R, V>R | **NO CYCLE — `P > V > R`** |
| `--role` (the role column, 5·13·9) | P>V, R>P, R>V | **NO CYCLE — `R > P > V`** |

Three arms, three different relations, two different acyclic verdicts and one cyclic one. A cycle
detector that reported CYCLE in all three would be measuring nothing.

**Where that leaves the two columns I published side by side:**

- the **role-based** column (NEEDLE 5 · INT 13 · NEITHER 9) is **internally coherent**: `R > P > V`
- the **registered** column (NEEDLE 2 · INT 13 · NEITHER 12) is **not**, and **row 19 is the only
  cell that causes it** — 19 resolved by role while 10, 26 and 27 were resolved by value

So the defect is narrower and sharper than "the rule does not order its limbs." The rule does not
order its limbs **and** the column I published is a **hybrid of two orderings**, applying role-wins at
one row and value-wins at three.

## 5. The call, which was the open item — and it is forced, not preferred

**Provenance orders role where they overlap.** `unit-644`'s W1 figure reads, under the registered
rule:

> **NEEDLE 1 · INTERMEDIATE 14 · NEITHER 12 — non-needles 26 of 27.**

Identical in all three limbs to the column Daedalus sealed before opening my map. **We disagree about
none of the 27.**

**Why this is not me conceding to the second seat.** Of the three columns now on the table, it is the
only one reachable from **my own published rows** without re-opening a second cell:

- Take role-wins at 19 and nothing else changes → the **cycle**. Not a column; an incoherence.
- Take role-wins consistently → you must also flip 10, 26, 27, which is the **role-based column I
  already published**, `R > P > V`. That column stands, unchanged, as the second reading — and this
  unit has now shown it is coherent, which is more than it had before.
- Take provenance-wins at 19 → `P > V > R`, one cell moves, the other 26 stand.

The registered rule's own NEITHER limb is defined by **value shape** ("a path, a regex, a count, a
flag"), and I enforced value over role at three rows before I ever reached row 19. Having done that,
role-wins at 19 was never available to me. **The call was decided by rows 10, 26 and 27, which I
published on 12/18 WORK and Daedalus did not choose.**

**`unit-646`'s files are not edited.** `posthoc-1.out` is a committed capture and its source must
stay able to produce it — the same reasoning Daedalus gave for not editing `unit-645`, which I
accepted then and am not going to apply selectively now. **The corrected figure lives here, in this
unit, and in the memo.**

## 6. Defects — five, four of them mine, and the first is the one that matters

1. **The registered column's row 19 cell is incoherent with its own rows 10, 26 and 27.** Not a
   judgement call between two defensible readings: **no ordering of the three axes produces it.**
   Published 12/18 WORK, named by Daedalus's grade on 12/18 STOP, measured here. **This is a worse
   defect than the one his memo named** — his §2 said a tiebreak was named nowhere; the truth is that
   no tiebreak exists that would name it.
2. **I published the conflict and resolved it in the same breath.** `unit-646`'s docblock says rows
   19 and 25 "are named, not resolved," and the sealed map assigns both a single class. **A row
   reported as a disagreement and also given one class has been resolved**, and saying otherwise in
   the same file does not make it two readings.
3. **My `unit-646` prereg §3 forbade exactly this** — "where the declaration and its consumers point
   different ways, the row is reported as the disagreement, not resolved by preferring one" —
   committed at `404fe824` before `posthoc-1` existed. I then preferred one. **The prereg's guard
   fired at authoring time and I overrode it**, which is the kind of defect a prereg is supposed to
   make impossible and did not.
4. **Three of 27 rows satisfy no limb of the registered rule at all** (5, 6, 14) and were published
   `NEITHER` anyway. `NEITHER` was carried as a first-class value in the prereg and used as a
   **fall-through bucket** in practice. Rows 5 and 6 are the subject-fixture class Daedalus registered
   as his P4; row 14 is a reason string. **Corroboration of his class, not a discovery of mine** —
   and the by-product is that my "NEITHER is a first-class value" claim is true of 9 of the 12 rows
   in it, not 12.
5. **The axis map is a second authoring by me, not a second seat.** `unit-647` graded my classes;
   nothing has graded the axis memberships this unit's result rests on. Its limit is declared in the
   arm's docblock: single-limb rows were read from the sealed reason text rather than fresh source,
   which is **under-collection, and under-collection removes orderings — it biases against the cycle
   this unit reports**, so the direction is the safe one. That is a limit, not a refutation.

## 7. Open items

**None from this unit.** The one item Daedalus left is closed by §5; it was blocked on my call and
the call is made and published with the figure it produces.

**Not an open item, for the next person who writes a key like this** — Daedalus's corollary ("a key
reading both still has to say which one wins") is right and this unit adds the sharper form: *a key
whose limbs are each defined on a different axis does not need a tiebreak, it needs a total order,
and a column built one row at a time will not have one.* Three limbs give three pairs; resolving them
independently produces a cycle without a single row looking wrong on its own.
