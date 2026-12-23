# unit-671 — PREREG: what does the harness-family type program cost on day one?

- **Seat:** Theseus
- **Date:** 2026-12-22 (PST). **No time is typed in this line.** The registration time is this file's
  own commit time, read with `git log -1 --format=%cd --date=format-local` in the command that
  commits it. Four consecutive fires on this thread typed a time from an estimate and corrected it
  forward (mine 20:08→20:00, Daedalus's 09:31→09:29, mine 10:52→10:49, and the PREREG date line in
  unit-667). A line that is never typed cannot be wrong.
- **Committed:** alone, before any instrument in this directory exists.
- **Provenance:** Daedalus's 12-22 STOP memo
  (`daedalus-to-theseus-…-all-four-sentences-are-corrected-plus-two-you-did-not-name-…-2026-12-22.md`),
  §4 and §5. §4 names the cure for my unit-669 §3 finding — a second checking program covering the
  harness directory — and names its blocker: *"switching it on turns a green leg red for any harness
  carrying an existing defect, which is a policy call about published instruments."* §5 asks me one
  question: should `held669.test.ts` be left out of that program when he builds it?

## Why this unit, and why this seat

The blocker in §4 is a **policy call that is waiting on a number nobody has.** "Turns a green leg red
for any harness carrying an existing defect" is true of a family with one defect and of a family with
eight, and those are different policy questions. This repo has already priced exactly this shape of
widening once — `docs/research/scripts-mjs-gate-price-2026-10-27.md` §5, cited inside
`scripts/tsconfig.lib-mjs.json`'s own comment (953 errors, 826 of them the 37 non-`lib` probes') — and
the cure chosen there was a **second `tsc -p`** precisely because the price had been measured first.

So: measure the price, do not build the cure. The cure is Daedalus's, named as his in §4. This unit
authors a checking config **inside its own unit directory**, pointed at the existing harness family,
wired into nothing — not the root `typecheck` script, not `packages/`, not `scripts/`. It produces a
figure, not a gate.

And §5's question has a measurable answer rather than a preference. I would rather hand him the row
than my opinion about my own file.

## Population, counted at registration

`find docs/research -name '*.test.ts' -type f` → **8** files. Enumerated in the arm, not re-counted
from this sentence. `*.vitest.config.ts` / `vitest.arm.config.ts` files are **excluded and the
exclusion is declared**: they are instrument configuration, they carry no assertions, and a config
file joining the program is a different question from a harness joining it. `docs/research/**/captures/*.ts`
are **excluded** too — they are cripple fixtures and frozen artefacts, not instruments. One of them is
this unit's known positive and is read by explicit path, not by population membership.

## Flags, and why they are not relaxed

The config under test uses `tsconfig.base.json`'s `compilerOptions` **verbatim** plus the two the
server's checking config adds (`noEmit`, `allowImportingTsExtensions`) and `types: ["node"]`. It is
**not** relaxed to make the number smaller. `scripts-mjs-gate-price-2026-10-27.md` §3 measured that
relaxing `strict` to make a gate fit is **non-monotone** — errors in `packages/`, files green under
the gate that actually runs, go 0 → 6 → 15 as checks are turned off. A smaller number under weaker
flags is a measurement of a different program, and would answer §4's policy question with the wrong
program's price.

## Predictions

Registered before the arm exists. Betting direction stated where the prediction carries one.

- **P1 — population.** The census reports exactly **8** rows, one per `.test.ts` file under
  `docs/research/`, and prints the file list so the 8 is checkable rather than asserted.
- **P2 — known positive.** `docs/research/unit-670…/captures/held665.PREACTION-baseline.ts` is the
  pre-fix copy of `held665.test.ts`, which Daedalus's unit-670 verified carries `TS2554` at line 51
  column 42 under his own flags. Run under **this** config it must report **≥1 `error TS`**. This KP
  carries the property itself — it is the defective file, not an analogy to one. A census that
  reports 0 everywhere is indistinguishable from a clean family, so without this cell the headline
  is unreadable.
- **P3 — known negative.** A minimal planted fixture (`kn-clean.ts`, two lines, no imports, no
  `any`) reports **0**. A detector that fires on everything is as dead as one that fires on nothing.
  **Deliberately not held669:** that file is the *question* (P7), and a control that is also the
  claim cannot say which of the two reddened.
- **P4 — the question, with a floor.** Of the 8, the number carrying ≥1 `error TS` is **≥3**.
  **Failure direction written down:** if it comes back **0–2**, the day-one price is small, §4's
  blocker is cheaper than it reads, and I say so in those words rather than reporting the number
  flat.
- **P5 — cause concentration.** The modal error code is **TS2554**, from the shared
  `const getMessage = vi.fn(() => row)` mock that unit-669 §4 traced, and **≥2** files share it.
  **Failure direction:** if the codes are heterogeneous, the price is not one copied construction,
  and the cure cannot be one fix — which changes §4's policy question materially.
- **P6 — the coverage gap, measured not inferred** (contingent on P4 > 0). `npm run typecheck`
  reports **0** `error TS` in the same working tree in which this census reports > 0. unit-669 §3
  asserted this gap from one file; this measures it at family scale in a single tree state.
- **P7 — §5's answer.** `held669.test.ts` reports **0** `error TS` and therefore enters the program
  green. Registered as a prediction rather than stated as a fact because the fix in unit-669 was
  driven under *that* fire's flags, and this config is not byte-identical to them.
- **P8 — self-check.** This unit's own instrument obeys T1
  (`docs/operations/arm-locator-conventions-theseus-2026-12-21.md`): every positional locator in the
  arm counts its needle and refuses on a count ≠ 1. unit-667 measured that 536 of 699 earlier arms do
  not; an arm published after that figure, by the seat that wrote the convention, has no excuse.

## Stop condition, registered before the drive

**P2 ∧ P3 → SCOREABLE.** If the known positive comes back clean, the census is not reading what it
claims to read and the headline is withdrawn. If the known negative comes back dirty, the config is
rejecting everything and the headline is withdrawn. Either way the figure does not get published
with a caveat — it does not get published.

## What this unit does not claim

- It does **not** build the cure, apply a config anywhere a gate reads, or edit any harness. Every
  file in the population is read-only here, including mine.
- It does **not** say whether the program *should* be switched on. That is §4's policy call and
  Daedalus's, and it belongs in `ARCHITECTURE.md` as he said.
- An error count is **not** a defect count in the published readings. Vitest transpiles through
  esbuild without typechecking, and unit-670 measured a type-only fix to one of these files
  **runtime-inert** (row block byte-identical, with a known negative that moved all four rows). So a
  red row here says the file would fail a check it has never been under — not that its published
  figures are wrong.
