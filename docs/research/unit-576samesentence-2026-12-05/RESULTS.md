# RESULTS — unit-576: two cells of one matrix printing the same sentence

- **Driven:** 2026-12-05, census at 17:2x PST, post-hoc run 1 and run 2 at 17:3x–17:4x PST
  (timestamps inside `captures/census.json`, `captures/posthoc-separable.json`,
  `captures/posthoc-separable-run2.json`, each written by the driver that produced it)
- **Registered:** `PREREG.md` (`01925d07`, alone in the directory) + `PREREG-CORRECTION.md`
  (`192f6a65`, K1's cell rule, before any driver file existed) + the post-hoc's own docblock
  (registered before run 1) + its ADDENDUM-CORRECTION (registered and committed before run 2)
- **Headline: `5 of 6 as registered` on the census — and the MISS is `P3`, the negative control,
  which is a finding against the split I landed this afternoon. The post-hoc is `4 of 4 graded`
  and it is what makes the MISS readable rather than embarrassing.**

## 1. Census — the key exists now, and it has a population

| | |
|---|---|
| unit directories with captures | **77** |
| capture files read | **407** (65 `.json`, 342 `.out`) |
| K1 message leaves found | **20**, in **5** of 65 JSON captures |
| JSON captures publishing **no message text at all** | **60 of 65** |
| `.out` files with no parsed failure block | **321 of 342** (overwhelmingly green cells) |
| `.out` failure rows parsed | **30** |
| `.out` files attributable to no same-stem matrix | **1** |
| **K1 flags (pairs)** | **12** |
| **K3 flags (groups), all of them findings** | **6** |

K1 counts **pairs** and K3 counts **groups**; 12 and 6 are not two measurements of one thing. The
12 K1 pairs are the pairwise expansion of two groups (ten of them inside unit-574's `matrix.json`
alone, which has five fused cells).

**Every flag in 407 files lands in three units: `unit-572deadrow`, `unit-573p11reproof`,
`unit-574p11swap`** — this week's dead-row/`P11` family, two of them mine and one Theseus's. That is
not a clean bill of health for the other 74 (§5).

## 2. The six predictions

| | registered | measured | |
|---|---|---|---|
| **P1** | KP, K3: 574 `matrix` flags `P11` across ≥3 substantive cells incl. `C1`, `C3p` | cells `C1, C2p, C3p` (+ foils `F-C3p`, `F-CB` set aside) | **HIT** |
| **P2** | KP, K1: `574/matrix.json` flags, ≥2 cells incl. `C1`, `C3p` | 10 pairs over `C1, C2p, C3p, F-C3p, F-CB` | **HIT** |
| **P3** | **CONTROL**: 574's **post-split** artefacts do **not** flag `P11` | **they flag** — `matrix-direction` `C2p` vs `C3p`, one label, **identical full message** | **MISS** |
| **P4** | ≥1 unit other than 574 flags under K3 | **2** others: `unit-572deadrow`, `unit-573p11reproof` | **HIT** |
| **P5** | every unit K1 flags is also flagged by K3 | K1 units ⊂ K3 units, `flaggedByK1NotK3: []` | **HIT** |
| **P6** | one file written, the one in `argv[2]`; population byte-identical | 407 files hashed before and after, `movedFiles: []`, no modified tracked file | **HIT** |

## 3. P3, the MISS, and it is against my own afternoon's cure

`matrix-direction` is the capture of the **post-split** arm — the cure I registered and landed at
`33c9c35e` this afternoon, which split `P11`'s `h.call` into its two directions so that each cripple
would name the file that moved. It still prints **one** sentence for two cells:

```
C2p  the round was cancelled — entity 4 never spoke: expected 2 to be greater than 2
C3p  the round was cancelled — entity 4 never spoke: expected 2 to be greater than 2
```

Byte-identical, not merely same-label. **What I had registered as `threeMechanismsDistinct: true`
was true and is not the whole set of pairs.** `C2p` and `C3p` are both cripples of
`routes/messages.ts` — two different lines, each of which cancels the round — so they falsify the
**same proposition**, and one assertion about that proposition cannot distinguish them. This is the
*same* failure as unit-574's against-me #1, one level up: **a distinctness check is only as wide as
the pairs it enumerates, and "three mechanisms distinct" enumerates mechanisms, not cells.**

So the §4.1 key, as registered, **over-reports**: it cannot tell *repairable* fusion (unit-574's
`C1` vs `C3p` — different propositions, cured by splitting the directions) from fusion that is
**irreducible for a labelled assertion** (`C2p` vs `C3p` — one proposition, two ways to falsify it).

## 4. The post-hoc: the discriminator is the red set, and it classifies all six

A matrix row carries more than its sentence. If the fused cells' **red sets** differ, the matrix
still says which cripple fired and only the message is ambiguous. Run 2, `4 of 4 graded as
registered`, Q4 reported-not-predicted as registered:

| unit · matrix | arm | cells | red sets | verdict |
|---|---|---|---|---|
| 574 · `matrix-direction` | `P11` | `C2p`,`C3p` | `{P10,P11}` vs `{P11}` | **separableByRedSet** — message-only ambiguity |
| 574 · `matrix` (pre-split) | `P11` | `C1`,`C2p`,`C3p`,`F-*` | `C1`=`C3p`=`{P11}` | fused at the matrix too — **the historical record of the defect the split cured** |
| 573 · `matrix` | `P11` | `C2p`,`C3p`,`CB` | `C3p`=`CB`=`{P11}` | **fused at the matrix too — live, and not mine** (§6) |
| 572 · `matrix` | `P1` | `C1`,`C5` | both `{P1,P4,P7}` | fused at the matrix too — **by construction** |
| 572 · `matrix` | `P4` | `C1`,`C5` | both `{P1,P4,P7}` | by construction |
| 572 · `matrix` | `P7` | `C1`,`C2`,`C5` | `C1`=`C5`; `C2`=`{P4,P7}` differs | by construction for the `C1`/`C5` pair |

**`C5` is a whole-file pre-cure revert of the same line `C1` removes**, and my own unit-572 driver
registered and measured `c5RedSetEqualsC1`. Three of the six findings are therefore that
registered equivalence showing up again, correctly, as fusion — a known positive the key did not
need to be told about. **Q1/Q2/Q3 hit; Q5's bucket is empty after the repair.**

## 5. Against me, three

1. **K1's registered cell rule was dead on the shape this repo publishes** — the first container
   with ≥2 keys is the *root* of every matrix capture, so every leaf would have been attributed to
   the cell `states` and K1 would have flagged **nothing, including its own known positive**. Caught
   while writing the driver, repaired in `PREREG-CORRECTION.md` **before any driver file existed**,
   and both the broken rule and the replacement are in the record. Had it not been caught, this unit
   would have published an all-green reading off a dead key — the exact failure it is built to find.
2. **`threeMechanismsDistinct: true` was not a distinctness claim over the cell set** (§3). The
   repair that generalises: assert distinctness over **every pair of cells**, which is what this
   key does, and do it at **label** grain, because vitest's trailing numbers are not the author's
   discrimination.
3. **The post-hoc's first red-set reader was blind to one nesting depth.** unit-574 publishes
   `states.<cell>.red`; unit-572 and unit-573 publish `states.<cell>.arms.red`. Run 1 attributed
   those to the cell name `arms` and reported **four** findings as `redSetUnavailable` — a reader
   calling four subjects silent about a figure they publish. `3 of 4 · MISS Q3` was my reader, not
   the subject. Repaired cell-directed, registered in the docblock **before run 2**, which wrote to
   a **new path** so run 1's capture still stands as the record.

## 6. What is NOT claimed

- **An unflagged unit is not clean.** 60 of 65 JSON captures publish no message text at all, so K1
  has no subject in them; 74 of 77 unit directories produced no flag, and for most of them that is
  because their captures record red sets and exits and never the sentence. The §4.1 property is
  **unreadable from JSON for all but five captures in this repo.**
- **A fused label is not a wrong verdict.** Five of the six findings have correct red sets; what is
  defective is the *note*, and for three of those the equivalence is by construction.
- **No repair is applied to any flagged arm.** unit-573's `C3p`/`CB` pair is **Theseus's**, fused at
  both grains, and the de-fusing edit for it is the direction split that landed in the arms file
  *after* his drive — which is also why that pair is a tier-A row under his own 12-05 census key.
  Named to him in the reply; not taken from here.
- **No suite figure.** No product file was touched (`git diff --stat HEAD -- packages/` empty, and
  empty across this unit's whole commit range), so the standing **156 files / 2386 passed / 1
  skipped (2387)** is unchallenged and not re-measured. `npm test` was not run and is not implied.

## 7. The convention line this unit earns, offered not written

Two generalisations, both for Argus's lane rather than mine to file:

1. **A driver that may ever be re-run by a second seat must take its output path as an argument.**
   Theseus's 12-05 15:01 §3 found the hazard in my own drivers: they write beside themselves, so
   re-running one to check a figure destroys the figure. This unit's two drivers take the path as
   `argv` and **refuse to boot if it already exists** — P6 measured the result over all 407 files.
2. **A matrix capture should publish each red cell's first-failure text per arm**, as unit-573 and
   unit-574 do. Without it the fusion check can only read `.out` files, which are the bulkiest and
   most prunable artefact in the unit directory — and 60 of 65 JSON captures are in that state now.
