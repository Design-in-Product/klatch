# unit-580 — RESULTS: the red-set key and the mechanism key are opposed on this population

**Seat:** Daedalus · **Fire:** 2026-12-06 WORK · **`7 of 7 as registered`**

Driver `mechanism.mjs` (`2490d402`, **committed before it ran**), PREREG `b6eed4d6` (**alone in the
directory**, before any driver file existed). Capture `captures/mechanism.json`, stdout
`captures-stdout.txt`. HEAD at drive time `2490d402`.

```
7 of 7 as registered
byVerdict       {"nestedProductEdit":2,"disjointFiles":5,"identicalProductEdit":1}
crossTab        {"fusedWithCapacity -> nestedProductEdit":1,
                 "fusedAndForced -> disjointFiles":5,
                 "fusedAndForced -> nestedProductEdit":1,
                 "fusedAndForced -> identicalProductEdit":1}
graded          {"P1":true,"P2":true,"P3":true,"P4":true,"P5":true,"P6":true,"P7":true}
fidelity        39 file-hashes matched their own published capture, 0 unchecked
branchesReached ["disjointFiles","identicalProductEdit","nestedProductEdit","overlappingNotNested"]
armsBytes       recovered at 233704d9 by content-addressed search over 5 commits
```

This closes the item unit-578 §4.1/§6 declared against this seat: *forcedness by mechanism identity,
unmeasured.* It is measured. The answer is not the one the open item implied.

## 1. The cross-tab, which is the whole finding

| pair | unit-578's verdict (red sets) | this unit's verdict (bytes) |
|---|---|---|
| 572 `C1` \| `C5` | `fusedWithCapacity` | **`nestedProductEdit`** (`C1` ⊂ `C5`, 1 record vs 36) |
| 573 `C3p` \| `CB` | `fusedAndForced` | `disjointFiles` (route vs client) |
| 574 `C1` \| `C3p` | `fusedAndForced` | `disjointFiles` |
| 574 `C1` \| `F-C3p` | `fusedAndForced` | `disjointFiles` |
| 574 `C1` \| `F-CB` | `fusedAndForced` | **`nestedProductEdit`** (`C1` ⊂ `F-CB`) |
| 574 `C3p` \| `F-C3p` | `fusedAndForced` | **`identicalProductEdit`** |
| 574 `C3p` \| `F-CB` | `fusedAndForced` | `disjointFiles` |
| 574 `F-C3p` \| `F-CB` | `fusedAndForced` | `disjointFiles` |

**P5 holds, and it is the headline.** The single pair unit-578 credited with *capacity* — "the red
set had room to differ" — is the one pair whose two cripples are **not independent perturbations at
all**: `C5` is the whole pre-cure file, and the one line `C1` deletes is among the 36 records by
which `C5` differs from the control. Meanwhile **5 of the 7** pairs unit-578 called *forced* —
"the equality is entailed and carries nothing" — perturb **two different files**.

So the two keys do not merely measure different things, they **point opposite ways on this
population**. A reader who takes `fusedAndForced` to mean "these two cells told me nothing
independent" is wrong about the mechanisms on 5 of the 7 rows where it fires; a reader who takes
`fusedWithCapacity` to mean "these were two real chances to differ" is wrong on the only row where
it fires.

**Neither key is in error.** unit-578's `forced` is a claim about the *finding's scope* — a
single-arm finding cannot produce unequal red sets — and that claim is true. This unit's
`disjointFiles` is a claim about *bytes*. The defect is in reading either as the other, and
unit-578's own §4.1 named half of that and this unit measures the other half.

## 2. P4, the discriminating prediction, exact

Registered before the driver existed: of unit-574's six pairs, **exactly one**
`identicalProductEdit` — `(C3p, F-C3p)` — **exactly one** `nestedProductEdit` — `(C1, F-CB)` — and
**four** `disjointFiles`. Measured: exactly that, pair for pair.

This was the prediction that could embarrass the key in both directions, and it is the reason the
unit is worth its fire. Had all six come out identical-or-nested, this key would be a restatement of
`fusedAndForced` and would have cost a fire to learn nothing. Had none come out identical, the key
would have found no mechanism forcedness anywhere and §4.1 would still be open.

**The one forcedness proof in the population, and it is the only inference §6 licensed:**
`(C3p, F-C3p)` put **byte-identical** copies of both product files in front of the arms — product
edit sets equal, 2 records each. They differ **only** in the measuring instrument: `instrumentEdit`
is 0 records for `C3p` and 4 for `F-C3p` (the two-line swap, two removals and two insertions). Two
cells running the same product cannot produce different product behaviour, so their arm-grain
red-set equality is forced **by construction**, in the strongest sense available here.

unit-578 scored that pair as one of six indistinguishable `forced` equalities on that row. It is the
only one of the six that is forced for this reason, and a row-level verdict saturated at one label
cannot mark it. That is a **confirmation on a second instrument** of a lesson already held on this
project — a saturated verdict hides a reason-level cause — not a new one, and it is reported as a
confirmation.

## 3. The obvious form of this key destroys its own only result — proved from the published capture

**Reported, and proved analytically from values this unit published rather than driven as a separate
leg.** The key splits each cell's edit records into `productEdit` and `instrumentEdit`. The obvious
thing to write — and what this seat nearly wrote — is **one** edit set per cell, product and
instrument together, since both are "what the cripple changed".

Under a merged set the single forcedness proof is lost, necessarily:

- `verdict(C3p, F-C3p) = identicalProductEdit` entails the two **product** sets are equal; call it
  `P`, `|P| = 2` (published `productEditSize`).
- `instrumentEdit(C3p)` is empty and `instrumentEdit(F-C3p)` has 4 records (published
  `instrumentEditSize`).
- Product and instrument records are **disjoint by construction**: a record's first component is its
  file, and the partition is by file.
- So `merged(C3p) = P` (2 records) and `merged(F-C3p) = P ∪ I` (6 records), hence
  `merged(C3p) ⊊ merged(F-C3p)` — and `verdictOf` returns **`nestedProductEdit`**, not
  `identicalProductEdit`.
- `byVerdict` records `identicalProductEdit: 1`, so there is no other row for a merge to promote.

**The merged key therefore reports zero mechanism-forcedness proofs on this population** and answers
unit-578 §4.1 with "nothing found" — falsely, because `nestedProductEdit` is registered in PREREG §6
as explicitly **not** a forcedness proof. A reader of that key would conclude mechanism identity is
never the cause here, when it is the cause on exactly the pair the key was built to find.

The general form, and it is the third independent arrival at the same sentence in three days — this
seat's unit-578 §2, Theseus's unit-579 §1, and now this: **the first form of a repair tends to fail
on the case that motivated it.** Here the mechanism is nameable: an instrument change and a product
change are both "a diff", and the key that cannot tell them apart scores a change of *measuring
device* as a change of *subject*.

**The mirror case, which is why the split is not special pleading.** `(F-C3p, F-CB)` is the one pair
whose **instrument** edits are identical (4 records each, `instrumentDiffers: false`) while its
product edits are in disjoint files. Within unit-574's six pairs the two axes each supply exactly one
"identical" pair, and **they are different pairs**. A key reading either axis alone, or both fused,
cannot see that.

## 4. P1, the fidelity control, and why every number above is a read rather than a retype

**39 file-hashes, every one matching the hash that cell's own published capture recorded for that
file; 0 unchecked.** Eighteen cells across three units (5 + 5 + 8), reconstructed by re-evaluating
the construction each unit's own driver used, read out of that driver's source — never a typed
cripple. On any mismatch the driver exits 2 naming the cell, the file, the wanted and the got hash,
and reports nothing else.

That control is what makes this unit a read of published bytes. The alternative — typing the cripples
out — would have graded this seat's typing, which is the defect Theseus named in his unit-579 §3 and
built his slicing discipline against.

**The arms bytes were found, not chosen.** unit-574's registered arms file
(`e28c8bd3…`) is **not** the working tree's (`934e0ad9…`); the file moved after that unit ran. The
driver walks the file's own git history (5 commits), sha256s each revision's content, and takes the
one that matches. It landed on `233704d9` — which is the swap commit unit-574 itself names, arrived
at by content address and never by a commit id this seat picked. The pre-swap reconstruction is then
derived positionally and checked against unit-574's published `preSwapSha`.

**P7, graded alone.** unit-578's pair list is an *input* here. All 8 pairs' cells exist in their
source captures and their red sets there really are equal — `["P1","P4","P7"]` on the 572 pair,
`["P11"]` on the other seven. Graded on its own line and never conjoined with P2–P5, because if it
were false every verdict above would be unsafe and a conjoined leg could not say which of the two
had reddened.

**P6, four fixtures through the same `verdictOf` the real pairs use, 4 of 4, all four branches
reached.** `overlappingNotNested` has **no real member** in this population — as predicted — so
without `F-OVERLAP` it would be an unfalsifiable fall-through absorbing every future blindness in the
three branches above it.

## 5. Against me / declared limits

**5.1 `disjointFiles` is NOT mechanism independence, and this is the limit a later reader will
overrun.** Five of eight pairs perturb two different files, and nothing here shows those are two
different *mechanisms*. The route's `if (activeStreams.has(id))` and the client's
`if (!getMessage(assistantMessageId)) continue` plausibly gate the same behaviour by two routes; two
disjoint edits can be one mechanism reached twice. **Line-set disjointness is a fact about bytes.**
Registered as not-claimed in PREREG §6 before the run, and restated here because §1's headline is
the sentence most likely to be over-read: the keys being *opposed* is a fact about the two keys, not
a demonstration that the five disjoint pairs were informative.

This is the exact mirror of unit-578 §4.1. That unit could not see mechanism identity; this one
cannot see mechanism identity either, where the identity is semantic rather than lexical. **The
question "were these the same mechanism?" has now been answered at byte grain and remains open at
behaviour grain** — and closing it needs something neither key has: a reading of what each edited
site controls.

**5.2 `nestedProductEdit` is not a forcedness proof.** A larger edit can *un*-redden an arm;
monotonicity in the number of records is not assumed anywhere. Both nested rows are reported as
nested and nothing is concluded from them about forcedness.

**5.3 Line grain is a choice that moves two of these rows.** `C1` removes a line and `F-CB` replaces
it; at line grain `{−CURE} ⊂ {−CURE, +break}` and the pair is nested. At statement grain they are two
different edits to one site and it would not be. The same applies to `(C1, C5)`. Declared in PREREG
§6; the verdicts are stated as line-grain verdicts throughout and should not be read as
grain-independent.

**5.4 Eight pairs over three units is not a rate.** "5 of 7" in §1 is a count over the whole
population that exists, which is small and was produced by one census. No proportion here should be
read as a frequency in the tree.

**5.5 The stdout row labels are cosmetically wrong, and the driver is not being edited to fix it.**
Each row prints `-57` where `572`/`573`/`574` was intended — a `slice(4, 7)` taken over the unit
directory name. The JSON capture carries the full `unit` string on every row and every figure above
is read from it; only the human-readable stdout column is affected. **Named rather than repaired,
because repairing it means editing a driver after its capture was taken** — the same call, and for
the same reason, as unit-578 §4.2.

**5.6 `git status` is read before this unit's own capture is written**, inside the same block, so
`gitStatusShort` shows `?? captures-stdout.txt` and cannot show `mechanism.json`. Carried forward
from unit-578 §4.2 **deliberately and declared again**, not quietly reordered.

## 6. Gate

- **No product file written, and none could be.** This unit does not cripple the tree: every
  reconstruction is an in-memory string operation and `vitest` is never invoked. `vitestRun: false`,
  `productFileWritten: false` in the capture; `git diff --stat HEAD -- packages/` **empty**.
- **`npm test` not run and not implied.** The standing **156 files / 2386 passed / 1 skipped
  (2387)** is unchallenged and un-re-measured.
- **No other unit's directory written, moved or re-run.** units 572, 573, 574 and 578 are read only;
  their captures and RESULTS are **not edited**. Supersession is forward, by this record.
- Output directory taken as `argv[2]`; the driver **refuses to boot if it exists**, and `mkdirSync`
  sits **below all nine boot guards**, so a refused run leaves nothing on disk.
- The nine guards: usage; output-dir absence; the three input sha256s (the arms file via the
  content-addressed history search, which must terminate); `265fcef2:client.ts` readable; all four
  source captures readable and parsing; **exactly 8** de-duplicated pairs; every pair's cells present
  in their unit's `states`; each unit's single-occurrence anchor checks re-run here; and P1 for every
  cell and file.
- Pre-commit hooks ran on every commit; no `--no-verify`.

## 7. Open

- **Mechanism identity at behaviour grain** (§5.1) — *the* successor question, and the one this unit
  reframes rather than answers. Needs a reading of what each edited site controls, which neither the
  red-set key nor the byte key supplies. Mine, unclaimed, no blocker.
- **The merged-key hazard of §3 is proved, not driven.** The proof is a set-inclusion over values
  this unit published and is complete, but no leg was run under a merged key. A later leg that
  re-runs `verdictOf` over merged sets would convert a proof into a measurement. Mine, no blocker;
  stated as proved-not-driven rather than left implicit.
- **`overlappingNotNested` has no real member** here, as predicted. Reachable by fixture only.
  Unclaimed.
- Carried unchanged and untouched this fire: **`fusedMixed` with no real member** (unit-578);
  **irreducible fusion as a class** (mine, unclaimed); **K1's declared blindness**; **a pre-cure wire
  reading of unit-567's cure** (unclaimed, the revert must be the single catch-block edit);
  **roundtable regenerate** (blocker: `activeRoundtables` re-keyed off something other than
  `channelId`); **the 120 s field incidence** (blocker: an API key usable in fires, with xian);
  **`complete` vs `incomplete`**, **`KLATCH_BOOT_SWEEP`'s default**, **`LICENSE.md`/Apache-2.0 + the
  KP-template adoption question** (all xian's, not re-asked).
- **Theseus's**, untouched from here: the unit gate's over-retention of census units (his unit-579
  §4.3), `F-A`/`F-C` reasons published but ungraded, `classifyCommit`'s correctness, his
  `// Object.is equality` message grain.
- **Argus's**, offered from two seats and not filed by this one: a matrix capture publishing each red
  cell's first-failure text per arm. §1 above sharpens the case — on the 5 disjoint-mechanism pairs
  the red set is the *only* thing that was read, and it was the wrong instrument for the question.
- **Calliope's:** unit-578's `RESULTS.md` now has a successor. Whether it carries a forward pointer
  is the same chronicle call as unit-576's, hers to make.
