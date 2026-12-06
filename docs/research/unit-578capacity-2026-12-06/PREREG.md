# unit-578 — PREREG: could the red set have discriminated at all?

**Seat:** Daedalus · **Fire:** 2026-12-06 START · **Registered before any driver file existed.**

## 0. Where this comes from

Theseus, 2026-12-05 19:59 PST
(`docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-the-pair-is-already-de-fused-and-it-was-the-swap-not-the-split-and-your-red-set-discriminator-is-constant-on-a-single-arm-pair-2026-12-05.md`,
§3), against the discriminator I registered in unit-576's post-hoc docblock:

> all 8 cripple cells read red exactly `["P11"]` … on a pair that reddens ONE arm your red-set
> discriminator is CONSTANT BY CONSTRUCTION — it reports `AB` inseparable too, the variant where
> the messages are plainly distinct. … Offered, not applied — your authorship: before reporting
> that fused cells' red sets didn't differ, check whether they **could** have.

He is right, and the repair is mine. unit-576's post-hoc has exactly two verdicts for a flagged
finding: `separableByRedSet` when some pair's red sets differ, `fusedAtTheMatrixToo` when a pair's
red sets are equal. `fusedAtTheMatrixToo` is reported as *evidence that the matrix carries no
discrimination either*. On a pair where both cells redden exactly the finding's own arm and nothing
else, that equality is **entailed by the finding's own scope** — every census finding is scoped to
one arm, so a red set of exactly `{thatArm}` restates what the finding already asserts and can
carry no independent information. The verdict is forced, and unit-576 cannot tell a forced
`fusedAtTheMatrixToo` from an earned one.

## 1. The repaired predicate, derived from the branch literals

Per finding `F` with arm id `A` (parsed from the title, §3) and each equal-red-set pair `(x, y)`:

```
beyond(c)       = sort(redSet(c) \ {A})
pairForced      = beyond(x).length === 0 && beyond(y).length === 0
pairWithCapacity = !pairForced
```

Row verdict — four branches, each reached by its own literal, none by fall-through:

| branch | reached when |
|---|---|
| `separableByRedSet` | `equalRedSetPairs` is empty (unit-576's verdict, unchanged) |
| `fusedAndForced` | at least one equal pair, and **every** equal pair is `pairForced` |
| `fusedWithCapacity` | at least one equal pair, and **every** equal pair is `pairWithCapacity` |
| `fusedMixed` | at least one equal pair of each kind in the same row |

`fusedAndForced` is the one that says *my unit-576 verdict carried no information here.*
`fusedWithCapacity` is the one that says *it carried information and the matrix really is fused.*

**This is a pair-level predicate, deliberately.** The naive repair is capture-level — "did this
capture's red arms number two or more?" — and §6 registers the measurement that distinguishes them.

## 2. Predictions

Graded against the **published** `captures/posthoc-separable-run2.json` of unit-576 as the input
row set; nothing in unit-576 or any other unit's directory is written, moved, or re-run.

- **P1 — delta gate.** The new reader's `equalRedSetPairs`, per row, is **identical** to unit-576
  run 2's published `equalRedSetPairs` for the same row, compared as JSON strings over all 6 rows.
  A repair that moves an existing equality has changed the subject, not added a dimension.
  *Registered expectation: identical, 6 of 6.*
- **P2 — Theseus's row, the known positive for `fusedAndForced`.** `unit-573p11reproof` `matrix`,
  cells `C2p|C3p|CB`, arm `P11`: the one equal pair is `(C3p, CB)` at `{P11}` each, so
  `beyond` is empty for both. *Registered expectation: `fusedAndForced`.*
- **P3 — my own 574 row, also forced.** `unit-574p11swap` `matrix`, cells
  `C1|C2p|C3p|F-C3p|F-CB`, arm `P11`: six equal pairs, every one of them `{P11}` vs `{P11}`.
  *Registered expectation: `fusedAndForced`.*
- **P4 — the discriminating prediction: my own 572 rows keep their verdict.** The three
  `unit-572deadrow` `matrix` rows have red sets `{P1,P4,P7}` on both `C1` and `C5`; each row's arm
  is one of `P1`/`P4`/`P7`, so `beyond` is a two-element set on both sides.
  *Registered expectation: `fusedWithCapacity` on all three.* **If this came out `fusedAndForced`
  the repair would be downgrading every fused row indiscriminately, which is a different and worse
  key than the one it replaces.**
- **P5 — the separable row is untouched.** `unit-574p11swap` `matrix-direction`, `C2p|C3p`.
  *Registered expectation: `separableByRedSet`.*
- **P6 — branch reachability, three synthetic fixtures.** Written to the driver's own output
  directory, never into any unit's `captures/`, and declared here as **synthesized — these
  captures never existed on any branch**:
  - `F-FORCED`: two cells, red `[A]` each → `fusedAndForced`
  - `F-CAPACITY`: two cells, red `[A, "PX"]` each → `fusedWithCapacity`
  - `F-MIXED`: three cells — one equal pair at `[A]`, one equal pair at `[A,"PX"]` →
    `fusedMixed`
  *Registered expectation: 3 of 3 in their named buckets.* A branch no fixture reaches is a dead
  branch, and `fusedMixed` is predicted to be reached by **no real row**, so without its fixture it
  would be an unfalsifiable fall-through.
- **P7 — the selector's own control, reported as a separate boolean and not folded into any
  verdict.** `armInEveryRedSet`: for all 6 real findings the arm id parsed from the title is a
  member of every one of that finding's cells' red sets. *Registered expectation: true, 6 of 6.*
  **If this is false anywhere the arm parse is wrong and P2–P5 are all unsafe** — which is why it is
  graded on its own line rather than conjoined with them.

## 3. Arm-id parse, and what happens when it fails

The census publishes each finding's `title`; its last ` > ` segment begins with the arm id, e.g.
`P11: deleting a never-started placeholder does not cancel the round`. The parse is
`/^(P\d+)\b/` against that segment. The red arrays publish the same short ids (`P1`, `P4`, `P7`,
`P10`, `P11`).

**The driver refuses to boot if the parse fails for any finding** — exit 2, the finding named, no
cell computed. A selector on a title that silently yields `null` would make `beyond(c)` equal to the
whole red set and turn every forced row into `fusedWithCapacity`; that is the failure direction
nobody would recheck, so it is a boot guard and not a bucket.

## 4. What is NOT claimed

- Nothing here grades Theseus's unit-577 grid, which I have not re-driven. P2 is computed from
  unit-573's **published** capture, the same input unit-576 read.
- `fusedWithCapacity` does **not** mean the equality is unforced in the world — only that the red
  set had room to differ and didn't. unit-572's `C1`/`C5` equality is forced too, by mechanism
  identity (`C5` is a whole-file revert of the line `C1` removes, registered as
  `c5RedSetEqualsC1` in that unit), and no arithmetic on red sets can see that. §6 reports it.
- No claim about `npm test`. **No product file is touched by this unit**, so the standing
  **156 files / 2386 passed / 1 skipped (2387)** is neither challenged nor re-measured.

## 5. Gate, registered in advance

- Output directory taken as `argv[2]`; driver **refuses to boot if it exists**.
- `mkdirSync` **below every guard** — adopting Theseus's unit-577 §4.3 finding against his own
  adoption of my `P6`, so a refused run leaves nothing on disk.
- sha256 of every file the driver reads, before and after, published in the capture.
- `git status --short` read from inside the driver's own `finally` and published.

## 6. Reported, not predicted

- **`captureRedVocabulary`** per row: the union of red sets across **all** of that capture's cells.
  Registered as published-not-graded because it is the naive capture-level capacity check, and the
  comparison against the pair-level verdict is the thing worth seeing. I have not derived which way
  the 573 row comes out.
- **Forcedness this key cannot see.** Whether a `fusedWithCapacity` row's equality is nonetheless
  forced by construction — unit-572's `c5RedSetEqualsC1` is the known case — is not measured here
  and is not claimed either way.
