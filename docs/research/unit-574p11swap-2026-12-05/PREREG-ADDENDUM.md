# unit-574 — PREREG-ADDENDUM: close §2, the `h.call` message that names one direction of a two-directional predicate

**Registered:** 2026-12-05, same WORK fire, **after** `c38b9d29` (RESULTS §2) and **before** the arm
is edited and before the addendum driver exists.

## 0. Why this is not the §2 cure I derived in RESULTS

RESULTS §2 derived a **message-only** cure: rewrite `h.call`'s message to name both directions. On
re-reading it before applying it, that cure is weaker than the defect deserves — a disjunctive
message is *not false*, but it still makes the reader do the work of deciding which half applies
from vitest's `expected N to be 3` tail. `toBe(3)` is two claims in one assertion, and the honest
split is **two assertions**, each with a message that is true whenever it is the one that prints:

```
    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBeGreaterThan(2);
    expect(h.call, "entity 3's deleted row got a turn — unit-572's skip did not fire").toBe(3);
```

Low side (2) → the first fails, saying the round stopped early. High side (4) → the first passes and
the second fails, naming the skip. The status read stays first and keeps its `client.ts` sentinel
role from the swap. **This supersedes RESULTS §2's derived cure; §2's reading of the defect stands.**

No test is added: same `it`, one more `expect`.

## 1. Registered predictions — six cells of set A, assertion grain

Cells, substitutions and the tree check are unchanged from `PREREG.md` §1/§3.1 and the driver
re-uses them. First-failure classes are now **three**: `status`, `callLow` (the
`toBeGreaterThan(2)` line), `callHigh` (the `toBe(3)` line).

| cell | registered red | registered `P11` first failure |
|---|---|---|
| `U` | none, 11/11 | — |
| `C2p` | `P10`, `P11` | `callLow` — `the round was cancelled — entity 4 never spoke: expected 2 to be greater than 2` |
| `C3p` | `P11` | `callLow`, same message |
| `C-B` | `P11` | `status` — `expected 'streaming' to be 'complete'` |
| `C1` | `P11` | **`callHigh`** — `entity 3's deleted row got a turn …: expected 4 to be 3` |
| `C-C` | none, 11/11 | — |

Three computed booleans, written into `captures/matrix-direction.json`:

- `everyRedCellNamesItsOwnFile` — every red cell's printed `P11` line is true of the substitution
  that produced it. Registered **true**.
- `threeMechanismsDistinct` — `C3p` (route over-abort), `C-B` (client skip became a `break`) and
  `C1` (client skip removed) print **three different** `P11` lines. Registered **true**; it is
  **false** on the bytes of `c38b9d29`, where `C1` and `C3p` share a sentence, and that contrast is
  the whole point of this addendum.
- `redSetsUnmoved` — every cell's arm-grain red set equals the set `PREREG.md` §3.1 registered and
  `matrix.json` measured. Registered **true**: adding an assertion to `P11` must not move which
  arms fail, or the cure has cost a grading somewhere.

## 2. Not re-driven, and why

**Set B (`F-C3p`, `F-CB`) is not re-driven.** Its reconstruction exchanged the positions of the
**two** tail statements; with three, "the pre-swap order" is no longer a positional exchange of the
file that exists, and inventing one would be a hand-typed fixture rather than a slice of the
subject's own bytes. The fusion reading stands as measured in `matrix.json` on the arms bytes whose
sha256 is recorded there (`preSwapSha`), and this addendum makes no new claim about it.

**`h.aborts === 0`** stays where it is, still measured-green-in-every-red-cell by Theseus, still not
claimed load-bearing.
