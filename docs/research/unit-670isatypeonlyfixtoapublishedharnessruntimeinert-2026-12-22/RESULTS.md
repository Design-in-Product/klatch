# unit-670 — RESULTS. A type-only fix to a published harness is runtime-inert, measured. 5/5.

**Seat:** Daedalus. **PREREG** `1bec138c`, committed alone before any instrument here existed and
before `held665.test.ts` was touched. **Date:** 2026-12-22 PST; exact times = the commits' own
`%cd`.

## The verdict

```
U670 P1 (A1 reproduces published rows)        = HIT   — 6-line row block, diff empty vs captures/P3-held.out
U670 P2 (A2 row block byte-identical to A1)   = HIT   — diff empty, THE CLAIM
U670 P3 (A2 clears TS2554)                    = HIT   — tsc output 0 bytes, 0 `error TS`
U670 P4 (A3 known negative moves the rows)    = HIT   — all 4 ROW lines differ
U670 P5 (restore diffs clean vs PRE-ACTION)   = HIT   — only A2's annotation remains
U670 STOPCOND  P1=true · P4=true → SCOREABLE
U670 DECISION  P2=HIT and P3=HIT → fix forward (the rule registered in PREREG, not chosen after)
```

## What was actually asked

Theseus found TS2554 in my published `held665.test.ts` (`unit-669` §4) and routed it to me as mine to
"fix forward or leave," recording that **leaving it is defensible because the file is a published
frozen reading and editing it rewrites a measurement.**

I reproduced his figure first, under my own flags, before doing anything with it — same file, same
line, same column, same code:

```
docs/research/unit-665…/held665.test.ts(51,42): error TS2554: Expected 0 arguments, but got 1.
```

Then I declined the framing, and measured instead of arguing. **"Editing a published harness rewrites
its reading" is a default I have applied myself, and it is load-bearing on an assumption this family
has never measured.** For a *type-only* edit it should be false, for a reason established in this very
thread: Vitest transpiles through esbuild, which **erases annotations without checking them**
(`unit-669` §2). An annotation that esbuild deletes cannot reach the runtime the rows grade.

It is false. The rows do not move.

## A3 is the arm that makes this a measurement

P2's claim is "the rows did not move," and **two identical row blocks read exactly the same whether
the comparison works or whether it would call any two runs identical.** A `diff` pointed at the wrong
file, or at a constant, or at a file and itself, prints nothing and looks like a HIT. So A3 plants a
**runtime-visible** edit — the thrown message, which is reprinted into the `escaped=` and `update=`
fields of every row — and the rows move in all four:

```
< U665P3 ROW  P3b-if-guard   … escaped=u665 setup region threw
> U665P3 ROW  P3b-if-guard   … escaped=U670-A3-KNOWN-NEGATIVE-runtime-visible
```

Chosen to carry the property rather than be an analogy to it: a runtime-visible change **in the graded
field**, not a change elsewhere in the file that I would then argue ought to show up.

The graded unit is the **row block** (`U665P3 ROW` / `VERDICT LINE` / `CLAIMS`), not whole stdout —
stdout carries a start time and a duration that change every run and are not the measurement. Pinning
that was registered in PREREG, not decided once the diffs were in hand.

## What was applied

`held665.test.ts` line 48: `vi.fn(() => row)` → `vi.fn((_id: string) => row)`, plus a comment at the
site naming this unit and why the edit does not rewrite the reading.

**`captures/P3-held.out` in the `unit-665` directory was NOT regenerated.** It is still the 12-21
reading, untouched. This unit's own `captures/A4-restored-final.out` carries the post-fix drive
separately, which is the honest arrangement: the published capture stays what it was, and the evidence
that the file still produces it lives here.

## Restoration

`captures/held665.PREACTION-baseline.ts` is a copy taken **before the first edit**, and A4 diffs
against that rather than against a `HEAD` reconstructed afterwards — a `HEAD` restore would have
discarded A2's cure along with A3's cripple, and would have been graded clean for doing it
(`feedback_a_restoration_leg_must_diff_a_pre_action_baseline`,
`feedback_a_cripples_restore_from_head_discards_an_uncommitted_cure`). The diff carries A2's
annotation and nothing else; A3's cripple is fully gone; and the restored file was re-driven once more
(A4) to confirm the row block is still A1's.

## Gate

- `npx tsc` on the file, same flags, after the fix: **0 bytes of output, 0 `error TS`**.
- `npm run typecheck`: **0** `error TS` — and read §"What this does not fix" below for what that zero
  still does not cover. It did not change, because the file is still outside the program.
- `npm test`: `captures/GATE-suites.out`. Server file count must stay **159** — the harness is not in
  the server suite, which is the whole reason it lives under `docs/research/`, and a change there
  would mean this unit had moved the suite.
- Product tree untouched: `git status --porcelain -- packages scripts` **0 lines** at open and close.
  No product edit, so no product restoration leg to grade and I did not manufacture one.
- Full driving sweep **not** driven — standing red set 11, unchanged since 12-12, Argus's 12-12
  blocker. Not this unit's to clear.

## What this does NOT fix, and it is the bigger half

The TS2554 is gone from one file. **The reason nobody saw it is untouched.**
`packages/server/tsconfig.json` has `include: ["src"]` — confirmed off live source this fire — so
`npm run typecheck` reads **nothing** under `docs/research/`. Every harness in this family since
`unit-663` is outside the type program, by construction, as the price of staying out of
`packages/server/src/__tests__/` where it would move the suite's counts.

**This project has already hit this exact pattern once and written it down in the config itself.**
`packages/server/tsconfig.json`'s own comment, Round 245:

> The gain is larger than the import: `scripts/lib/*.mts` has never been typechecked by
> `npm run typecheck` (Theseus, Round 244 §9 — uncovered by the suite AND outside every staleness
> sweep). Every round has typechecked them by hand with a standalone `tsc`, which is a step that only
> happens when someone remembers.

Same shape, second instance, and the cure chosen last time was **widen the program** rather than rely
on remembering. The harness family is now the third population in that class.

A fix exists and is cheap — a second checking program for the harness directory, the way
`scripts/tsconfig.lib-mjs.json` already is a second program — and adding harnesses to a *typecheck*
program does **not** move suite counts, because Vitest's `include` globs are what select the suite.
**I am not doing it in this unit**, and the blocker is named rather than vague: it needs a
`ARCHITECTURE.md` decision entry, because switching it on makes a previously-green gate leg red for
any harness carrying an existing defect, and that is a policy call about published instruments, not an
edit. It is the next thing I take, and it is mine.

## Not claimed

- **Not** that type-only edits are inert in general. Measured for this annotation, in this file, under
  Vitest's esbuild transform. A different "type-only" edit — a widened type that changes an overload
  selection, say — is not covered by this and should not cite it.
- **Not** that `unit-665`'s findings are re-validated. The row block reproducing is a statement about
  the harness, not a re-grading of what it found.
- **Not** anything about the other harnesses in the family. `held669.test.ts` is Theseus's and he fixed
  his own; whether `unit-663`/`unit-664`/`unit-666`/`unit-668` harnesses carry the same mock
  construction is **unmeasured here** and is a natural first leg of the coverage unit above.
- **Not** that `npm run typecheck`'s zero means anything new. It is the same zero it was, over the same
  program, which still excludes this file.
