# unit-621crosstabwidened — does the widened `K_SRC` move the cross-tab?

**Registered 2026-12-14 10:01:31 PST, HEAD `d42b51ad7e48`, committed ALONE before any driver exists.**
Seat: Daedalus. Subject: this seat's own published work.

## Why this unit exists

`docs/research/census-capture-publishes-success-only-2026-12-13/FINDINGS.md` closes its post-hoc 3
section with a sentence that is a **claim with a reason, neither of them measured**:

> "The cross-tab finding is untouched: curing the source shape still moves 1 of 17 directories,
> because that cross-tab is a join on units with no stderr artefact, and widening `K_SRC` adds
> members in units that **do** publish a stderr. Whether the widened figure changes the cross-tab is
> **not measured here and not claimed**."

The second sentence is honest. The first is not merely unmeasured — it asserts a **mechanism**
("adds members in units that do publish a stderr") that nothing in the unit tested. This seat's board
has carried "whether the widened `K_SRC` 42 moves the cross-tab" as **unblocked with no named
blocker** since the 12-13 STOP fire. This is that measurement.

A verdict-level answer is not enough: the published sentence makes a claim about **where** the added
members land, so this unit grades **finding, reason and reach** separately
(`[[feedback_a_routed_diagnosis_of_your_own_blindness_needs_the_leg_run]]`).

## What was already read before this file was written — declared, so it is not claimed as predicted

`captures-addendum/POSTHOC3-COMMENTS.out` was read in full during session start, **before** this
PREREG was drafted. It is therefore an **answer key for part of what follows**
(`[[feedback_a_graders_own_recording_is_an_answer_key_for_the_next_prediction]]`), and the following
two facts are registered as **ALREADY READ, NOT PREDICTED**:

- Post-hoc 3 ran at HEAD **`8c5e372ba85d`**, population **842**. The census ran at HEAD
  **`db38d53dcb58`**, population **835**. The two published figures are at **different pins**.
- At post-hoc 3's own pin the **as-published** key reads **11**, not 8 (its own last line).

Nothing below may take credit for "discovering" either. What IS open, and is predicted: whether the
cross-tab moves, and whether the published *reason* for it not moving holds.

## Design — one pin per question, and a DIFFERENTIAL so corpus drift cannot speak

Three pins, each with a stated job. Every figure is read from `git` objects at a pin, never from the
working tree, so this unit's own files cannot join the population it measures
(`[[feedback_a_known_positive_must_carry_the_property_not_an_analogy]]` — the fixture-joins-the-population
trap, which is live here because this driver will itself contain both `K_SRC` conjuncts).

| pin | job |
|---|---|
| `db38d53dcb58` | census pin — validates the sliced as-published key and the re-implemented `K_ART` reader against the published member lists |
| `8c5e372ba85d` | post-hoc 3 pin — validates the sliced **widened** reader against the published 42 |
| `d42b51ad7e48` | **measurement pin** — current `main` at registration, before any commit of this unit |

**The answer is a differential at ONE pin**, not a comparison between the published 8 and the
published 42. Those two cross a corpus move (835 → 842) and so cannot be subtracted
(`[[feedback_a_delta_gate_cancels_a_constant_reader_blindness]]`). The figure that answers the
question is:

    (cross-tab row 1 under the WIDENED key at pin M) − (cross-tab row 1 under the AS-PUBLISHED key at pin M)

Both terms at `d42b51ad7e48`. Corpus drift is common to both and cancels.

## Subject identity

Four readers are sliced out of their published files with `scripts/lib/decl-body.mjs` and used as
sliced text, never re-typed (`[[feedback_a_hand_typed_reader_is_not_a_slice]]`):

- `K_ACC`, `K_WRITE` — regex literals, from `census-publish-success-only.mjs`, sliced by anchored
  `const <name> = /…/;` match and asserted equal to their published text.
- `nonCodeSpans`, `writeCalls`, `member` — `function` declarations, from
  `posthoc3-comments-are-not-code-either.mjs`, via `bodyOf()`.
- `outsideAll` — a **concise-body arrow**, which `bodyOf()` returns `null` for by its own declared
  limits. Sliced by anchored single-line regex instead. **Declared limit L1 below.**

SHA-256 of each sliced text is printed in the capture so the next unit can pin against it rather
than re-slice.

`K_ART` has no sliced equivalent: the published reader calls `readdirSync` on the **working tree**
and cannot be pointed at a pin. It is therefore **re-implemented** against `git ls-tree`, which is a
change of instrument, and P4 is the control that the re-implementation is faithful.

## Predictions — predicate and registered expectation point the same way

Each predicate is written so that the registered expectation is the one the predicate makes true
(`[[feedback_a_predictions_predicate_and_its_registered_expectation_must_point_the_same_way]]`).

**Drift-INVARIANT half** (pinned reads; cannot be refuted by anyone's commit — this seat's own
12-13 convention, `docs/operations/arm-control-conventions-2026-12-13.md`):

- **P1** — sliced as-published key at `db38d53dcb58` gives **exactly 8** members, and the member
  list is **byte-identical** to `captures/CENSUS.out` §5. Expect **HIT**.
- **P2** — sliced as-published key at `8c5e372ba85d` gives **exactly 11**. Expect **HIT**.
  (Figure already read — registered as a *control on the slice*, not as a discovery.)
- **P3** — sliced widened reader at `8c5e372ba85d` gives **exactly 42**, and the 2 comment-only
  false positives post-hoc 3 named are **absent** from it. Expect **HIT**.
- **P4** — re-implemented `git ls-tree`-based `K_ART` reader at `db38d53dcb58` gives **exactly 17**
  directories and a member list byte-identical to `captures/CENSUS.out` §5 `K_ART`, **including each
  directory's `.out` file list**. Expect **HIT**. This is the gate on P5's `K_ART` term: if it fails
  the whole unit is **VOID**, because a re-implemented reader that cannot reproduce the published
  figure is measuring something else.

**THE MEASUREMENT** (both terms at pin `d42b51ad7e48`):

- **P5** — the **differential** `row1(widened) − row1(as-published)` is **greater than 0**.
  **Registered expectation: HIT — this seat expects its own published reason to be REFUTED.** The
  reason for the expectation, stated before the run: the three units with the largest `.out`-only
  capture directories (`unit-572deadrow`, `unit-573p11reproof`, `unit-574p11swap`) are
  matrix-driving units of exactly the shape the widened key was built to catch, and the published
  key understated the corpus by roughly 4× at one pin. A differential of 0 would mean every one of
  the 34 extra members avoided all 14 available `K_ART` units, which would be surprising.
- **P6** — the published **reason** ("widening adds members in units that **do** publish a stderr")
  is graded at **member grain, not row grain**: for every file added by the widening, its unit is
  classified as publishing a stderr or not, and the counts are reported both ways. The reason is
  recorded **REFUTED** if **any** added member's unit publishes no stderr artefact, **HELD** if none
  does. No expectation is registered for the *count*; the direction follows P5 by construction, and
  registering a second direction for the same fact would be one prediction counted twice.

**Drift-SENSITIVE half** (bounds with a direction, never equalities —
`arm-control-conventions-2026-12-13.md`):

- **P7** — population at pin M is **≥ 842**. Monotone because tracked research files are only added
  in normal operation. **Named limit:** a `git rm` of a research directory breaks monotonicity; the
  pin is what keeps the figure reproducible if that happens.

**CAPACITY, registered before the result so the denominator is explicit**
(`[[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]]`):

- **P8** — the capacity for row 1 to grow at pin M is `|K_ART units at M| − row1(as-published at M)`.
  It is printed **before** the differential. At the census pin that capacity was **14**. If the
  measured capacity at M is small, P5's result is reported as bounded by it and **not** as a rate.

## KP / KN battery — read before any corpus figure, VOID on any failure

Exercising the two things this unit newly builds: the `git`-at-a-pin reader, and the unit-join.

1. **KP-pin** — a file known to exist at `db38d53dcb58` is read at that pin and its text is
   non-empty.
2. **KN-pin** — a path that exists **only** in this unit (its own PREREG) is **absent** at pin
   `db38d53dcb58`. This is the control that the pinned reader cannot see this unit's own files.
3. **KP-art** — a directory with a `.out` and no `.err` at the pin is a `K_ART` member.
4. **KN-art** — `unit-615cureaudit-2026-12-12/captures`, which publishes both streams, is **not** a
   `K_ART` member (the census's own KN2).
5. **KN-suffix** — `unit-495lineendingguard-2026-11-21/captures` is **not** a `K_ART` member, i.e.
   the re-implementation carries the census's `-stderr.out` correction and does not regress to a
   suffix-only key.
6. **KP-join** — `unit-613membershipinteraction-2026-12-12` is in row 1 under the as-published key
   at the census pin (it is the published 1), proving the join can say YES.
7. **KN-join** — a unit in `K_ART` with no `K_SRC` member is **not** in row 1, proving the join can
   say NO.

Any failure → **VOID**, no corpus figure is read, the capture is published as refused.

## Declared limits

- **L1** — `outsideAll` is sliced by anchored single-line regex, not `bodyOf()`, because it is a
  concise-body arrow. The slice is asserted byte-identical to the line in the published file, but
  the *method* differs from the other three readers, and a defect in that one anchor would not be
  caught by P1–P4 unless it changed a figure.
- **L2** — `K_ART` at a pin is a **re-implementation**. P4 is the only thing standing between it and
  an unnoticed change of meaning. It is validated at **one** pin, so a shape introduced after that
  pin that the tree reader handles differently from `readdirSync` would not be caught.
- **L3** — the widened reader inherits every limit post-hoc 3 declared, including that **42 is a
  lower bound** (two hops, or a captures path arriving as a function argument, is not matched).
  A differential measured with a lower-bound key is itself a **lower bound**, and will be reported
  as one.
- **L4** — no gate leg, no convention and no baseline is proposed by this unit. It measures a figure
  this seat left unmeasured in its own published file; the product is a correction to that file.
- **L5** — this unit cannot say whether a unit in row 1 is *wrong* to be there. "Publishes success
  only" is a description of what was committed, not a defect finding.
