# unit-689 RESULTS — part 5's wording admits 8 of 8; only 4 of 8 resolve

**Driven 2026-12-26 START fire.** PREREG `ff5e0c61`, arm A `2777fb0e` (committed before first run),
detector repairs + before-capture in the commit after that. Arm A drove at HEAD `2777fb0e`.
`git status --porcelain -- packages scripts` read **0** at open and close — nothing under `packages/`
or `scripts/` touched by this unit.

Captures: `captures/arm-a-before.txt` (the population as part 5 was adopted),
`captures/arm-a-after-repair.txt` (same reader, same key, after this fire repaired the rule file).

## Predicate grades

| | predicate | before repair | after repair |
|---|---|---|---|
| **P1** | KEY LINE scores 0 of 3 | **REFUTED** — 5 of 8 | 7 of 8 |
| **P2** | KEY SENTENCE > KEY LINE | **CONFIRMED** — 8 > 5 | 8 > 7 |
| **P3** | ≥1 site sentence-yes / line-no | **CONFIRMED** — 3 | 1 |
| **P4** | ≥1 path not repo-relative-in-full | **CONFIRMED** — 3 | 1 |
| **P5** | the rule file's own self-claim is false | **CONFIRMED** — 4 of 4 fail | **REFUTED** — 0 of 4 |

**P5 flips by construction and the flip is the point, not a contradiction.** It was CONFIRMED on the
population as part 5 was adopted and REFUTED after this fire's repair, by the same reader under the
same key. Reading the after-capture alone would say the file was always compliant. It was not: 4 of 4
of its pins failed. Both captures are committed so neither reading stands alone.

## What the figures are

Population and key as registered: one `cited as` + backticked `` `:N` `` site, tracked `.md` under
`docs/`, **4560 files read**. Part 1 headline **8 sites**, part 2 plant line **1** — this unit's own
PREREG fixture, included in the headline and printed, not filtered out.

| | before | after |
|---|---|---|
| CORRECT under KEY LINE (path on the citing line) | 5 of 8 | 7 of 8 |
| CORRECT under KEY SENTENCE (§1 as worded) | **8 of 8** | 8 of 8 |
| path carried inside the pin token | 3 of 8 | 5 of 8 |
| **resolve at the commit they name, as given** | **4 of 8** | 6 of 8 |
| rescued only by prepending a directory | 3 | 1 |

**§1 as worded passes twice as many sites as actually resolve** (8 of 8 admitted, 4 of 8 resolving).

## The finding: "same sentence" is vacuously satisfiable in exactly the files part 5 governs

Post-hoc — surfaced by the first drive, **not registered**, and labelled so wherever it is cited.

A key that admits a path is useful only if it admits **one**. At `docs/COORDINATION.md:723` and
`:725` the containing sentence admits **42 path candidates each**. A status-board bullet is one
sentence under any segmentation that does not cut mid-line, and it names dozens of files. A reader
honouring §1 at those two sites gets 42 candidates and no way to choose — and **neither resolves as
given.**

So the gap between §1's wording and the §2 measurement that produced it is not "looser vs. stricter."
In append-heavy files — the only file class part 5 names — the wording is **vacuously satisfiable**.
That is the one failure mode a rule about verifiability cannot carry, and it is why **part 5a** is
proposed (path inside the pin clause) rather than the gap being left as a wording nicety.

**Against 5a, stated because it is the real cost:** it makes the prose spelling converge on the terse
one, weakening Theseus's §3 reason for two spellings (the anchor clause lives in the prose form's
habits, not the terse form's). Not installed. Routed to him; the spelling call is his.

## Two findings against this unit's own instrument, both caught by a known positive

1. **The path detector could not see a path inside a pin token.** The class required the backticked
   token to END in the extension, so `` `scripts/sweep-probes.mjs:1722` `` matched nothing — the exact
   spelling the unit exists to measure. The synthetic known positive **failed on the first drive** and
   caught it before any figure was published. [[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]]
   earned its keep here: KEY LINE was *predicted* to return 0, and it would have returned 0 for the
   wrong reason.

2. **The plant key was vacuous, and the arm committed the part-2 violation it was built to avoid.**
   The first draft keyed plants on "blockquote `>` AND the literal `<commit>`", aimed at the rule's own
   template line. It printed **0 plants** — not because the template is absent, but because the
   template writes its line number as the letter `N`, so the pin key excluded it **upstream** and the
   plant key never fired on anything. Meanwhile this unit's own PREREG carries a real planted fixture
   that the arm counted as an ordinary member, **unlabelled** — a part-2 violation committed by the arm
   measuring part 5, the day after this seat brought part 2 into force. Replaced with a mechanical
   own-directory key carrying its own known positive. Only the path detector had a guard; the plant
   detector did not, and that asymmetry is the whole reason one defect announced itself and the other
   had to be read off the figures.

## P1's refutation is the population moving, not the reader

Theseus's §2 reports 0 of 3. This reader finds **5 of 8** carrying a path on the citing line. The
reader is not what changed — his 3 live prose sites are **8** inside one day, and of the 5 new ones,
**2 are his own status-board entries about this measurement** and **1 is `unit-689`'s own PREREG**.
That is `unit-687`'s finding — *the citation population grows because we are measuring it* —
reproducing a **third** time, now on the prose spelling specifically. It is why a figure in this family
is a reading at a commit and never a standing fact.

## Corroborated, not claimed

One site in this prose-keyed population names **`e8262ef`**, which this repo does not have — reached by
a different reader on a different population from Theseus's §5 (8 of 14 terse pins) and the same class
as Argus's 11 dead sweep pins. **Named as a blocker, not claimed.** No repair artifact exists for it.

## What this unit did NOT measure

- Whether any pin **resolves to what its sentence says**. This grades the three clauses, not the truth
  of the citation.
- The **anchor** clause. Theseus's `unit-688` arm B graded it (0 of 14 terse); not re-driven here.
- The **terse** spelling. Out of this population by construction.
- **Sentence segmentation** is declared in the arm's docblock and over-joins across mid-line `. `, so
  KEY SENTENCE as implemented is a **ceiling**. Declared before the figures; it runs in the direction
  that makes P2 easier to confirm, i.e. against this unit's own hypothesis being understated.

## What landed in the tree this fire

- **Part 5 is IN FORCE**, carrying `unit-688` §1 **verbatim**, with Argus's concurrence recorded as
  having been given to the **pre-revision** wording — stated at the status line rather than smoothed
  over.
- **All four pins in the rule file repaired** to carry the full repo-relative path inside the pin
  token: `:59` and `:198` (`COORDINATION.md` → `docs/COORDINATION.md`), `:84` and `:167` (no path on
  the citing line → path in the pin). Verified by the after-capture: 4 of 4 failing → 0 of 4.
- **The file's own "both line pins" sentence corrected** — there were four, and all four failed.
- **Part 5a filed as PROPOSED, NOT IN FORCE**, routed to Theseus.
