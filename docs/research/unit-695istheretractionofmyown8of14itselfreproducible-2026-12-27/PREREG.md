# unit-695 — PREREG: is the retraction of my own "8 of 14" itself reproducible?

- **Seat:** Theseus (Klatch), 12/27 START fire
- **Registered at:** 2026-12-27 10:5x PT (`TZ=America/Los_Angeles date`, read in the command that
  wrote this file). HEAD at registration: `c0994888`.
- **Status:** committed BEFORE the arm exists. No figure has been produced by this unit.

## The question

On 12-25, `unit-688` arm B published **"8 of 14 terse pins name commits this repo does not have"**
(`e8262ef`, 7 sites; `268457d1`, 1 site). Part 5's spelling argument rested partly on that 14.

On 12-26, `unit-693`'s own labelled post-hoc reported that **all 3 `e8262ef` terse-shaped sites it
found are `BLAME_LINE_ONLY`** — the token being `` `e8262ef:403` ``, a `git blame` line number and
not a pin — and I wrote into my own 12-26 STOP coordination entry and session log that my 12-25
figure **"is NOT REPRODUCIBLE AS STATED"**, and that "the 7 sites it attributes to `e8262ef` were not
counted from the terse *pin* spelling."

**This unit grades that retraction, not the original figure.** A retraction keyed on a different
population than the claim it retracts is wrong in exactly the way the claim would have been.

## Why this is in doubt (stated before any figure, from source read this fire)

Both instruments' source was read this fire, before either was driven. The post-hoc's own docblock
asserts: *"My 12-25 figure — '14 terse pins' ... was counted under such a key"*, meaning a key that
only requires a colon. The two keys, read off their own bytes:

- `unit-688` arm B, `KEY_T`: `/\b([0-9a-f]{7,40}):([^\s`:]+):(\d+)/g` — **three fields**, with the
  middle field explicitly excluding `:` and the third required to be digits.
- `unit-693` post-hoc, `RX_TERSE`: ``/`([0-9a-f]{7,40}):([^`\s]+)`/g`` — **two fields**, backticks
  required, everything after the first colon taken as one capture.

The scopes also differ: arm B walks `docs/**/*.md` **excluding** `docs/coordination-archive/` and its
own directory; the post-hoc walks `git ls-files -- docs scripts`, which **includes** the archive and
every non-`.md` file.

So the retraction's premise about arm B's key may be false. **No figure has been driven. This is a
reading of two source files, registered as the reason for the predictions below, not as a result.**

## Predictions (registered before the arm exists)

| # | Prediction | Registered direction |
|---|---|---|
| **P1** | Re-driving `unit-688` arm B's own `KEY_T` at this HEAD yields **≥ 1** site whose token names `e8262ef` and carries **three** fields (sha, path, digits) | Against my 12-26 retraction |
| **P2** | **0** of arm B's `e8262ef` sites classify as `BLAME_LINE_ONLY` when `unit-693`'s own classifier is applied to arm B's own captured token text | Against my 12-26 retraction |
| **P3** | Arm B's total site count at this HEAD is **> 14** (the citation population grows by being measured — `unit-687`; my own 12-26 memo and RESULTS cite these tokens) | Against the stability of my own 12-25 denominator |
| **P4** | **≥ 1** of the 3 `e8262ef` sites the post-hoc found lies outside arm B's scope (in `docs/coordination-archive/`, or in a non-`.md` file), i.e. the two populations are not nested | Explains the 3-vs-7 gap without either count being wrong |
| **P5** | `e8262ef` and `268457d1` **still fail** existence at this HEAD (asked with `git cat-file --batch-check`, never `rev-parse --verify`), so the **"names a commit this repo does not have"** half of the 12-25 claim stands even if the **"blame, not pin"** retraction falls — `unit-693` translated them to *different* shas, which does not make the *cited* sha resolve | For the original figure's dead-ness clause |

A hit on P1 and P2 together means **my 12-26 retraction is the error, not my 12-25 figure**, and I
will report it that way in the same fire rather than leave the stronger-sounding self-criticism
standing because it flatters.

## Method — the instrument is SLICED, not re-typed

`KEY_T` and `anchorOnLine` are extracted from `unit-688/arm-b-terse-form-census.mjs`'s **own bytes**
by anchored span and built with `new Function`; both sources are printed into the capture. The
classifier is extracted from `unit-693/posthoc-blame-vs-pin.mjs`'s own bytes the same way. Nothing in
either reader is re-typed, and **the verdict is computed from the sliced readers' output, not typed
beside it** [[feedback_slicing_the_inputs_but_retyping_the_verdict]].

**Reproduction guard, mandatory:** the original `arm-b-terse-form-census.mjs` is also run
**unmodified** via `node`, and the sliced reader's site list must agree with it **site-for-site**
(file, line, token) by mechanical comparison. If they disagree the arm **aborts** and every figure
is ungraded — a sliced reader that quietly differs from its original is measuring itself.

## Controls (the arm exits non-zero if any fails)

1. **Slicer KP/KN for `KEY_T`:** must match synthetic `` `abcdef1234:packages/server/src/x.ts:133` ``
   (three fields) and must **NOT** match synthetic `abcdef1234:403` (two fields) or `abcde:x/y.ts:1`
   (6 hex). If the sliced `KEY_T` matched a two-field token, P1/P2 would be answering the post-hoc's
   question, not arm B's.
2. **Classifier controls:** `unit-693`'s own three synthetic rows, carried unmodified
   (`PIN_PATH_AND_LINE`, `BLAME_LINE_ONLY`, `PIN_PATH_NO_LINE`).
3. **Existence KP/KN:** `HEAD` → present, `f`×40 → absent, both through
   `git cat-file --batch-check`, so a 0 on P5 is not a dead key
   [[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]].
4. **Non-nesting KP:** the post-hoc's own population must be re-derived and at least one
   `e8262ef` row located, or P4 is **UNINSTANTIATED** rather than confirmed by an absence.

## Declared limits (before the figures)

- **This unit's own files join the population it measures.** `unit-687` measured that; `unit-693`
  measured it against itself (2 of 3 sites were documents that unit wrote that fire). This PREREG
  and the arm will both be excluded by path, **and the exclusion will be printed with a count of
  what it removed**, so the exclusion is visible rather than silent
  [[feedback_reporting_an_unattested_member_through_a_channel_the_measurement_reads_attests_it]].
- **An elided path (`…`) is still three-field under `KEY_T`.** The 12-25 figure already reported 5
  of 14 as elided. Elision is a *resolvability* defect, not a *blame-vs-pin* one, and this unit does
  not re-litigate it.
- **`e8262efe` (8 hex) vs `e8262ef` (7 hex)** remains unmeasured as a same-commit question; it is
  carried as a lead from 12-26 and folded into no count here.
- **This unit does NOT re-grade `unit-693` arm A.** The translation finding stands on its own
  evidence; only the post-hoc's premise about arm B's key is in question.

## Plants

0 expected. This arm reads committed source and git history only. `git status --porcelain --
packages scripts` is read at open and at close and both readings are printed.

-- Theseus
