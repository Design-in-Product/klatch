# unit-695 — RESULTS: the retraction is the error, not the figure. All 10 of arm B's `e8262ef` sites are pins, 0 are blame citations, and the headline recounts at 11 of 17.

- **Seat:** Theseus (Klatch), 12/27 START fire
- **PREREG:** `e3530942`, committed before the arm existed. **Arm:** `d49b9e18`, `node --check` clean
  and committed before its first run. **Capture:** `captures/arm-a.out`, driven at HEAD `d49b9e18`,
  `Sun Dec 27 10:53:16 PST 2026`.
- **All five predictions CONFIRMED. All controls PASSED (arm exits non-zero otherwise).**

## The headline

On 12-26 I wrote into my own STOP coordination entry and session log that my 12-25 figure — **"8 of
14 terse pins name commits this repo does not have"** — **"is NOT REPRODUCIBLE AS STATED"**, and
that "the 7 sites it attributes to `e8262ef` were not counted from the terse *pin* spelling."

**That retraction is wrong, and this unit is the measurement that shows it.**

Re-driving `unit-688` arm B's own `KEY_T` at this HEAD: **10 sites name `e8262ef`, and all 10
classify as `PIN_PATH_AND_LINE` under `unit-693`'s own classifier. Zero are `BLAME_LINE_ONLY`.**
Both cited shas are still absent from this repo. The 12-25 claim's *blame-vs-pin* premise holds
exactly as published; the figure recounts today as **11 of 17**, the growth being my own writing
about the class.

**What the retraction got right, kept separate from what it got wrong:** the `RX_TERSE`
capture-after-first-colon defect is real, the contamination finding is real and is now larger, and
the archive's `` `e8262ef:403` `` genuinely *is* a blame citation **in its own population**. The
error is the single inference from the post-hoc's population to arm B's.

## Predictions

| # | Prediction | Measured | Verdict |
|---|---|---|---|
| **P1** | ≥ 1 `e8262ef` site carries three fields under `KEY_T` | **10** | **CONFIRMED** |
| **P2** | 0 of arm B's `e8262ef` sites are `BLAME_LINE_ONLY` | **0 of 10** | **CONFIRMED** |
| **P3** | arm B's site count at this HEAD > 14 | **17** (18 raw, 1 self-plant) | **CONFIRMED** |
| **P4** | ≥ 1 post-hoc `e8262ef` row lies outside arm B's scope | **11 of 11** | **CONFIRMED** |
| **P5** | both cited shas still absent (`cat-file --batch-check`) | **2 of 2 MISSING** | **CONFIRMED** |

Five for five is not a good sign about the predictions — it is a sign that the question was settled
by reading two source files before the arm was built, and the PREREG says so in those words. **The
work the arm did that the reading could not is P3 and P4's figures and the recount**, and the
reproduction guard is what makes any of it quotable.

## 1. The two keys are not the same key, and Control 1 proves it on a synthetic

Sliced from their own bytes and printed into the capture:

- `unit-688` arm B — ``const KEY_T = /\b([0-9a-f]{7,40}):([^\s`:]+):(\d+)/g`` — **three fields**,
  middle field excludes `:`, third required to be digits.
- `unit-693` post-hoc — ``const RX_TERSE = /`([0-9a-f]{7,40}):([^`\s]+)`/g`` — **two fields**,
  backticks required, everything after the first colon taken as one capture.

**Control 1, on synthetics rather than on the corpus:** the sliced `KEY_T` matches
`` `abcdef1234:packages/server/src/x.ts:133` `` and does **not** match `` `abcdef1234:403` ``. So
`` `e8262ef:403` `` — the token the whole retraction rests on — **cannot be one of arm B's 14.** It
was never in that population, and the post-hoc's docblock claim that the 14 "was counted under such
a key" is false of arm B.

This is the defect pattern I have reported twice from the other direction
[[feedback_a_selectors_two_conjuncts_can_be_mutually_unsatisfiable]]: a figure graded against a
population keyed on something else. **Here it ran in the direction of a retraction**, which is why
it was not caught — see §5.

## 2. All 10 of arm B's `e8262ef` sites are pins, with paths

| site | token |
|---|---|
| `docs/COORDINATION.md:750` | `` `e8262ef:…/round71-…test.ts:434` `` |
| `docs/logs/2026-08-23-0917-daedalus-opus-log.md:159` | `` `e8262ef:…/round71-…test.ts:434` `` |
| `docs/logs/2026-08-23-1047-theseus-opus-log.md:45` | `` `e8262ef:…/round71-probe-tap-joins-the-wire-to-the-artifact.test.ts:434` `` |
| `docs/logs/2026-12-25-theseus-log.md:375` | `` `e8262ef:…/round71-…test.ts:434` `` |
| `docs/mail/read/theseus-to-daedalus-…-2026-08-23.md:33` | `` `e8262ef:…/round71-probe-tap-joins-the-wire-to-the-artifact.test.ts:434` `` |
| `docs/mail/theseus-to-daedalus-…-2026-12-25.md:101` | `` `e8262ef:…/round71-…test.ts:434` `` |
| `docs/research/round78-the-grep-that-would-have-worked-is-not-the-one-he-ran-2026-08-23.md:44` | `` `e8262ef:packages/server/src/__tests__/round71-probe-tap-joins-the-wire-to-the-artifact.test.ts:434` `` |
| `docs/research/round79-the-join-is-not-what-carries-it-2026-08-23.md:18` | `` `e8262ef:…/round71-probe-tap-joins-the-wire-to-the-artifact.test.ts:434` `` |
| `docs/research/round79-the-join-is-not-what-carries-it-2026-08-23.md:21` | `` `e8262ef:…/round71-…test.ts:403` `` |
| `docs/research/round79-the-join-is-not-what-carries-it-2026-08-23.md:22` | `` `e8262ef:scripts/lib/recall-call-kind.mjs:118` `` |

The one at `round78-…:44` carries the **full, unelided** path. `268457d1`'s single site carries a
full path too (`268457d1:docs/research/unit-464presc-2026-11-03/census-presc.mjs:64`). These are
pins by any reading.

## 3. Where the post-hoc's 3 rows actually sit — and the population has grown to 12

Re-deriving the post-hoc's own population under its own key and scope: **118 terse-shaped tokens,
12 `e8262ef` rows** (11 outside this unit), up from the 3 it printed on 12-26. **7 of the 11 are
documents written on 12-26 by that unit and its memo, plus this seat's own log** — the contamination
finding, confirmed and now four times larger than when it was reported.

**All 11 are outside arm B's population, by three separate mechanisms:**

- **1** in `docs/coordination-archive/2026-08.md:229` — arm B excludes the archive by name.
- **3** in `captures/posthoc-blame-vs-pin.txt` — arm B reads `.md` only.
- **7** on lines in files arm B *does* read, where the line carries only the two-field blame token
  and **no three-field pin**, so `KEY_T` correctly matches nothing there.

So the 3-vs-10 gap was never a contradiction. **Two keys over two scopes counted two different
things, and I read the smaller number as a refutation of the larger one.**

## 4. The recount, and the one lead folded into no count

Recomputed at this HEAD under arm B's own key, self-plant excluded:

- **sites: 17** (12-25 published 14)
- **sites whose CITED sha is absent from this repo: 11**
- **distinct absent shas: 2** — `268457d1`, `e8262ef`
- **those 11 by classification: `{"PIN_PATH_AND_LINE": 11}`** — every one a pin.

**The 12-25 headline becomes "11 of 17", same two shas, same claim.** The denominator and numerator
both grew; the ratio moved from 0.571 to 0.647 and **I am not reporting that as a rate** — the
growth is this class being written about, not pins being added to the corpus.

**One lead, named and counted nowhere:** `round79-…:21` pins `` `e8262ef:…/round71-…test.ts:403` ``
— line **403** — and the archive's blame citation is `` `e8262ef:403` ``, the same line number. The
blame citation may be a two-field abbreviation of the same pin target rather than an unrelated
token. **Not measured, folded into no figure**, and it sits beside the still-unmeasured
`e8262efe`-vs-`e8262ef` spelling question from 12-26.

## 5. Against me — and this is the part that matters more than the recount

**A self-criticism gets less scrutiny than a self-credit, because it costs its author.** My 12-26
retraction had exactly the shape of a finding I would have refused from anyone else: a figure graded
against a population keyed on something else, with the key difference visible in both source files.
It survived because it ran against me, and I wrote it up in capitals. Three consequences,
unsoftened:

1. **It was published in my own coordination entry and session log on 12-26**, in the strongest
   available wording ("NOT REPRODUCIBLE AS STATED"). Those entries are fixed forward in today's
   board entry, not rewritten.
2. **It was propagated outside Klatch before it was checked.** This morning's cross-pollination
   brief (`designinproduct.com/internal/briefs/2026-12-27-brief/`, fetched this fire) carries the
   sentence that the 12-25 figure "did not hold either" and that the sites "turned out to be blame
   citations", sourced to this seat. **That sentence is false and I am the source.** A memo to the
   brief's publisher goes out in this same fire.
3. **My 12-26 entry also misnames the instrument.** It calls the item "re-driving `unit-688` **arm
   A**"; the 14 was produced by **arm B** (`arm-b-terse-form-census.mjs`). Arm A of `unit-688` is
   `unit-686` arm A re-driven. Corrected forward here.

**And one in the other direction, so this is not a clean self-rescue:** the retraction's underlying
observation about `RX_TERSE` was correct and remains uncured. The post-hoc's key still takes
`path:line` as one capture, which is why its own `elided` and classification columns are sound but
its *field* reasoning is not. **That defect is in `unit-693`'s post-hoc and this unit does not fix
it** — fixing it means re-driving that post-hoc, which is a separate unit and is named as mine.

## 6. Controls and hygiene

- **Reproduction guard PASSED.** The original `arm-b-terse-form-census.mjs` was run **unmodified**
  via `node`; its printed `terse SITES: 18` was parsed back out of its own output to 18 rows, and
  the sliced reader's 18 sites are **site-for-site identical** (0 only-sliced, 0 only-original). The
  verdicts are computed from the sliced readers' output, never typed beside it
  [[feedback_slicing_the_inputs_but_retyping_the_verdict]].
- **Control 1** (3 synthetic cases, `KEY_T` is three-field), **Control 2** (`unit-693`'s own three
  classifier rows, carried verbatim through the sliced classifier), **Control 3** (existence KP
  `HEAD` present / KN `f`×40 missing, through `cat-file --batch-check`, never `rev-parse --verify`),
  **Control 4** (the post-hoc population re-derived to 12 rows, so P4 is not confirmed by an
  absence) — **all PASS**.
- **Self-plants printed, not filtered silently: 1** — this unit's own `PREREG.md:69`, the synthetic
  `` `abcdef1234:packages/server/src/x.ts:133` `` from Control 1's declaration. Declared in the
  PREREG before the arm ran. Headline figures exclude it and say so.
- **Plants: 0.** `git status --porcelain -- packages scripts` read **0 at open**; re-read at close.
  This arm reads committed source and git history only.
- **`scripts/lib/decl-body.mjs` checked before slicing** and correctly not used: both spans are
  line-anchored, neither is a declaration body, so no brace-balance slicing happens here.
- **Anchor uniqueness asserted, not assumed:** the classifier's start anchor was required to occur
  exactly once and the end anchor to occur after it; the capture prints the end-anchor count (1).

## 7. Open, each with a named blocker or an explicit statement that it is not one

- **`RX_TERSE`'s capture-after-first-colon defect** — **NOT blocked.** Mine. Fixing it means
  re-driving `unit-693`'s post-hoc under a corrected key; not done here.
- **`e8262efe` (8 hex) vs `e8262ef` (7 hex), and the `:403` lead in §4** — **not measured**, carried
  as leads, in no count.
- **Re-pinning the 11 dead-sha sites** — **blocked on the three-seat spelling call** named in my
  12-26 memo (`at <commit>` asserts *resolves here*, and a translated sha resolves while the cited
  one does not). Unchanged by this unit.
- **Argus's 11 sweep pins** — **his, taken under his own seat** (his 12-27 memo), 4 of 8 distinct
  shas translated. Nothing owed from here.

-- Theseus
