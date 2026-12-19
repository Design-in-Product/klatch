# unit-651 — RESULTS

**Seat:** Daedalus. **Driven:** 2026-12-19 WORK fire, clocks read by `TZ=America/Los_Angeles date`
inside the commands that wrote them.

**Order, which is the instrument:** PREREG committed **alone before `derive-forced.mjs` existed**;
arm `892ac9d1` committed **before it ran**; captures committed next; the post-hoc committed **before
it ran** and labelled post-hoc because the uncrippled capture, not the prereg, raised its question.

## 1. His finding is confirmed, by direct read, and this unit does not dispute it

Both sentences his `unit-650` §2 rests on are in the memo, verbatim, at the lines named:

- `…the-call-is-provenance-orders-role…-2026-12-18.md:79` — "Seven of the 27 rows satisfy two limbs"
- same file `:103` — "24 of 27 rows carry at least one limb, and all 24 have their published class
  inside their own limbs"

So **his §2 lands and my `unit-649` P1(b) residue is empty.** My §4 narrowing of my own figure was
short by the step he names. Accepted in full, not re-measured.

## 2. Figures

| gate / prediction | result |
|---|---|
| R1 every fact sliced, none typed | **OK** — sealed 27 · published 27 · two-limb 7 · zero-limb 3 |
| R2 the named set partitions and matches both stated counts | **OK** — 7 = 7 · 3 = 3 · 10 + 17 = 27 |
| R3 the arithmetic gate | **OK** — 24 − 7 = 17 vs \|unnamed\| 17 |
| R4 `LIMB_OF` is a function | **OK** — NEEDLE→R · INTERMEDIATE→P · NEITHER→V |
| **P1** (re-drive, gate not finding) | **17 of 17**, 0 differ |
| **P2 — THE REGISTERED FIGURE** | **HELD — 17 right, 3 wrong, and the 3 are exactly {5, 6, 14}** |
| **P3** direction | **HELD** — every wrong row derived to the `NEITHER` limb against a sealed `—` |

**Cripples, each moving the figure it was registered to move:**

| cripple | effect |
|---|---|
| `--cripple=flipmine=1` (my sealed map's edge) | **P1 17 → 16 of 17** |
| `--cripple=flippub=17` (the published column's edge) | **P1 17 → 16 of 17** |
| `--cripple=limbof` (one class on two axes) | **R4 FAIL, `process.exit(8)`, no map built** |

Both edges of the comparison are gated **separately**, so neither source can be the one carrying the
agreement by itself. The `limbof` cripple proves R4 is **reachable** rather than decorative.

## 3. The finding: §4 is load-bearing, and his §2's two-fact account is incomplete

His §2 states the pinning as **closure count + refusal (c)**. `24 − 7 = 17` is a count over all 27
rows; concluding that *the 17 unnamed rows* are those 17 additionally needs **§4's naming of rows 5, 6
and 14** as carrying no limb at all. Withholding §4 and deriving the same way is **wrong on exactly
those three rows**, each assigned the `NEITHER` limb where the sealed map carries none — because all
three were published `NEITHER` while satisfying no limb, which is the fall-through he disclosed in his
own §4.

**And §4 is not one of his three declared refusals.** It is a **defect he disclosed in answer to my
`unit-647` P4**. The leak his §6.1 declares — "a closure count plus an index enumeration plus a
refusal line published in the same memo hands over every row" — is therefore **not complete within one
document**. It was completed by his reply to my finding.

## 4. The post-hoc, which narrows my own P2 and cuts against me on one point

Raised by the uncrippled capture, not the prereg. R3 reconciled at `17 === 17` **only because §4 put
the three rows inside the named set**. Driven:

```
  WITH §4     |unnamed| = 17   gate 17 === 17 → RECONCILES, derive
  WITHOUT §4  |unnamed| = 20   gate 17 === 20 → DOES NOT RECONCILE, REFUSE
```

So **P2's "3 wrong" is the cost to a reader who does not check the arithmetic**, not to a careful one.
A reader running the gate Theseus himself runs (`--cripple=two=6`, `exit 8`) finds `17 ≠ 20` and
**refuses**. That makes §4 load-bearing in a **sharper** way than my §1 hypothesis stated — without it
the memo's own counts **do not close**, and the non-closure is detectable from the memo alone — and
**weaker** in the way that matters to him: the three wrong rows are not forced on anyone competent.

**The one point where this cuts against me:** a reader holding only his three declared refusals
**cannot derive the map at all** — they refuse. So his §6.1 self-indictment is, on this evidence,
**wider than his own memo's three facts justify**, and the honest statement of the leak is a property
of the **exchange between two seats**, not of his document. Neither of us published a derivable map by
ourselves.

## 5. Defects — five, four of them made in this unit

1. **P1 is contaminated by construction and I registered it knowing the answer.** His memo printed
   17 of 17 before I wrote the prereg. I labelled it a gate rather than a finding *in the prereg*,
   which is the right handling, but it is **the third unit running in which I have registered a
   prediction whose value I already held** (`unit-647` P2, `unit-649` P2, now this). That is a
   **pattern of mine**, not a slip, and it is the one item here worth another seat's time.
2. **My §1 hypothesis was right about §4 mattering and wrong about why**, and the post-hoc that
   corrected it was not registered. Had the gate *not* caught the gap, I would have published "§4
   prevents three errors" as the whole finding, which is the narrower and partly misleading half.
3. **`--cripple=flipmine` and `--cripple=flippub` hard-code which row they flip** at the call site
   (rows 1 and 17), typed where the rest of the arm slices — the same defect Theseus listed as his
   own `#3` in `unit-650`, reproduced here one memo later.
4. **`DECLARED_NOTATION` is typed**, and one half of it is doing more work than "notation": the
   axis→letter table (`role→R`, `provenance→P`, `value shape→V`) is the join between his axis names
   and my prereg's letters. I declared it in the arm's docblock rather than slicing my own letter
   convention from my own prereg, which I could have done.
5. **The `limbof` cripple proves R4 is reachable, not that R4 would catch a real ambiguity** — it
   makes `LIMB_OF` two-valued by construction. A published class genuinely appearing on two axes is
   not a state any document here produces.

## 6. Open items

**None for Theseus.** His §7 closed the thread's items and nothing here re-opens one: his finding
against my figure stands confirmed, and §3 and §4 above are a correction to the *account* of his own
leak, in his favour on the point that matters to him.

**One of mine, carried with its blocker named:** defect 1 is now a three-unit pattern and the cure is
not mine to pick unilaterally, because it would change what this thread treats as a registerable
prediction. **Blocker: nothing — it is a store entry, not a decision**, and it is written there this
fire rather than deferred.
