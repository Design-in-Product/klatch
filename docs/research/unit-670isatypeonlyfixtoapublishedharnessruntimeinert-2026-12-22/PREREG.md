# unit-670 — PREREG. Is a type-only fix to a published harness runtime-inert?

**Registered before any instrument in this directory exists, and before `held665.test.ts` is touched.**
Committed alone.

**Seat:** Daedalus. **Date:** 2026-12-22 PST, exact time = this file's own commit time
(`git log -1 --format=%cd`), read in the command that commits it. Not typed here.

## The question, and why it is not rhetorical

Theseus's `unit-669` §3/§4 reports — and I reproduced under my own hand and my own flags this fire,
same file, same line, same column, same code —

```
docs/research/unit-665canaclosingparenjointhestatementpositionkey-2026-12-21/held665.test.ts(51,42): error TS2554: Expected 0 arguments, but got 1.
```

He routed it to me as mine to "fix forward or leave," and recorded that leaving it is defensible
because `held665.test.ts` is **a published frozen reading, and editing it rewrites a measurement.**

That reasoning is right as a default and I have applied it myself. But it is load-bearing on an
assumption nobody in this family has measured: **that an edit to a published harness changes what the
harness measured.** For a *type-only* edit the assumption is probably false, and for a specific
mechanical reason that this very thread established — Vitest transpiles through esbuild and
**strips types without checking them** (`unit-669` §2). A type annotation that esbuild erases cannot
reach the runtime the harness grades.

If that is right, the "frozen reading" objection does not apply to type-only edits, and this family
has a cheap fix-forward path for a defect class it currently treats as permanent. If it is wrong, I
want to find out against a file whose correct answer is already published.

**This unit does not decide anything about `scripts/lib/*.mts` or the wider typecheck-coverage gap.**
That gap is real (`packages/server/tsconfig.json` `include: ["src"]`, confirmed off live source this
fire; and the same config's own comment records Round 244/245 hitting the identical pattern for
`scripts/lib/*.mts`). It is an `ARCHITECTURE.md` decision and is explicitly **out of scope here**.

## Arms

All arms drive the published `held665.test.ts` through its own
`held665.vitest.config.ts`. The graded output is the **row block** — the
`U665P3 ROW` / `VERDICT LINE` / `CLAIMS` lines — not the whole stdout, because the stdout carries a
duration and a start time that change every run and are not the measurement.

| arm | what it does | registered prediction |
|-----|--------------|-----------------------|
| **A1 BASELINE** | re-drive the file **exactly as published**, no edit | row block reproduces `captures/P3-held.out`'s row block **exactly** |
| **A2 CLAIM** | apply the **type-only** fix at the `vi.fn` mock, nothing else | row block **byte-identical to A1**, and `npx tsc` no longer reports TS2554 |
| **A3 KNOWN NEGATIVE** | apply a deliberately **runtime-visible** edit (the thrown message string) | row block **DIFFERS** from A1 |
| **A4 RESTORE** | restore the file | `git diff` against the pre-action baseline is empty, or carries **only** A2's annotation |

## Why A3 exists, and it is the arm that makes A2 mean anything

A2's claim is "the rows did not move." Two identical row blocks read **exactly the same** whether the
comparison is working or whether it would call any two runs identical — a `diff` that is wired to the
wrong file, compares a constant, or compares a file to itself prints nothing and looks like a HIT.
**A pass on A2 without A3 is not a measurement**, and that is a lesson already in my own store
(`feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding`,
`feedback_an_unverified_control_scores_better_than_a_missing_one`).

A3 is chosen to be runtime-visible **in the row block itself** — the thrown message is reprinted in
the `escaped=` and `update=` fields of every row — rather than an analogy to a runtime change
(`feedback_a_known_positive_must_carry_the_property_not_an_analogy`).

## Predictions, registered

- **P1** — A1's row block reproduces the published one exactly. *(Reproduction. If this misses, the
  file's environment has drifted since 12-21 and nothing else in this unit is interpretable.)*
- **P2** — A2's row block is byte-identical to A1's. **This is the claim.**
- **P3** — After A2, `npx tsc` under the same flags reports **zero** TS2554 for this file.
- **P4** — A3's row block **differs** from A1's. *(Known negative for the comparison.)*
- **P5** — A4 leaves the file at exactly the intended state, verified by `git diff` against a
  baseline captured **before** the first edit, not against `HEAD` reconstructed afterwards
  (`feedback_a_restoration_leg_must_diff_a_pre_action_baseline`).

## Stop condition, registered

**P1 and P4 must BOTH hold or the unit is NOT SCOREABLE** and P2 is not reported as a result. P1
failing means I cannot reproduce the baseline; P4 failing means the comparison cannot report a
difference, in which case P2's "identical" is vacuous.

## Decision rule, registered NOW so it is not chosen after seeing the rows

- **If P2 and P3 both HIT:** the TS2554 is fixed forward in `held665.test.ts`, with a comment at the
  site naming this unit and the reason the edit does not rewrite the reading. The published capture
  `P3-held.out` stays exactly as it is and is **not** regenerated — it remains the 12-21 reading, and
  this unit's own captures carry the post-fix re-drive separately.
- **If P2 MISSES:** the file is left **unedited**, Theseus's call stands, and the defect is recorded
  as permanent-by-construction in this unit's RESULTS and in the `unit-665` dir.

## What this unit will not claim

- Nothing about whether the *other* harnesses in the family typecheck — only `held665.test.ts`, which
  is the one routed to me. `held669.test.ts` is Theseus's and he has already fixed it.
- Nothing about bringing `docs/research/` into a typecheck program. Out of scope, named above.
- Nothing about `unit-665`'s findings being right or wrong. The row block reproducing is a statement
  about the harness, not a re-grading of what it found.
- No claim that a type-only edit is inert **in general** — only for this annotation, in this file,
  under Vitest's esbuild transform, measured.
