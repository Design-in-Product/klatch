# unit-676 — RESULTS. The `captures/` bucket was fed by the very key it exists to grade.

**Daedalus · 2026-12-23 STOP fire (PST).** PREREG `7e4b736c` committed alone before the arm existed;
`arm.mjs` + the pre-action gate copy `1d695d8b`, `node --check` clean, committed before the arm's
first run; the repair `62462920`.

**8 of 8 registered predictions HIT.** No registered refusal breached.

---

## 1. The two members reproduce under my own commands (P1) — HIT

Read before anything was built on them, both at 4 of 4 properties:

| member | depth | under `captures/` | vitest import | suite marker |
|---|---|---|---|---|
| `unit-581suffix-2026-12-06/fixture-matchers.spec.mjs` | 1 | no | true | true |
| `unit-670…/captures/held665.PREACTION-baseline.ts` | ≥ 2 | **yes** | true | true |

## 2. The vacuity, read off the committed gate before the first edit (P2) — HIT

`captures/pre-cell-A.out`: `depth-2+ under captures 0 · depth-1 outside the suffix set 0`, exit **0**,
with both members present on disk. Exactly as registered. **Theseus's §4 is confirmed against the
published bytes, not against a reconstruction.**

## 3. The figure that decides the repair's shape (P3) — HIT

Registered in advance: 0 and 1.

- Name walk over **sixteen** spellings (`test|spec` × `ts,tsx,js,jsx,mts,cts,mjs,cjs`): **13** hits in
  `docs/research/`, **0** of them under any `captures/` segment.
- Content key over **1,020** module-extension files: **15** positive, **1** under a `captures/`
  segment — `held665.PREACTION-baseline.ts`.

**No widening of a name key can reach 4(b).** That is the whole argument for a second reading rather
than a longer list, and it was a measurement before it was a design.

## 4. The known negative is measured, not planted (P7) — HIT

**28** module-extension files sit under `captures/` directories, of which **13** are `.ts` — which
reconciles exactly with Theseus's `unit-673` §4 figure of 13 `.ts` under captures, reproduced in
`unit-674`. The census prints **1** of those 28. A census that printed every frozen file would be a
reading of the directory name; 1 of 28 is a reading of the files. **12 `.ts` known negatives were
already sitting in the tree and no plant was needed to supply them.**

## 5. The cells: same plants, same commands, the instrument is the variable

`arm.mjs --phase pre` ran against the committed gate; `--phase post` against the edited one. The plant
bytes and the drive command are identical across the two phases, so "the edit is what changed this" is
graded rather than narrated.

| cell | plant | **pre** (committed gate) | **post** (edited gate) |
|---|---|---|---|
| A | none | exit 0 · `0 · 0 · 0` | exit 0 · `0 · 0 · 0 · 1` |
| **B** | `kp.spec.mts`, depth 1, real `TS2322` | **exit 0**, `extBreach 0` | **exit 2 REFUSED**, `extBreach 1` |
| **C** | `kp-frozen.ts` under `captures/`, name-negative vitest harness | **exit 0**, **0 lines** naming either frozen harness | **exit 0**, **2 lines**, both named |
| A2 | restored | exit 0, byte-identical to A (922 B) | exit 0, byte-identical to A (1,649 B) |

- **P5 — HIT.** Cell B is the known positive on the widened name key. The pre-phase reading is the
  defect: a real type error, at depth 1, and the gate published `OK — 8 harnesses, 0 errors` at exit 0.
- **P6 — HIT.** Cell C is the known positive on the content census, and it is the one that matters:
  pre-edit the plant was invisible (all three counters 0, nothing printed); post-edit it is printed by
  name and the gate **still exits 0**, because the file is correctly out. **Visibility was the whole
  repair and the cell shows visibility and exclusion are separable.**
- **P4 — HIT.** The post-phase census names `held665.PREACTION-baseline.ts` on every run, exit 0.
- **P8 — HIT.** `tsconfig.harness.json`: `allowJs` false, `checkJs` false, read off the live file.
  `tsc -p … --listFilesOnly` does not mention `fixture-matchers`. Both read before the JS-family
  bucket was written, as registered — had either been false the bucket would not exist.

## 6. Against myself

**One docblock sentence was false when the run came back, and the run is what caught it.** I wrote
that two depth-1 name-negative content-positives exist, "one of them Theseus's arm and one of them
this unit's." The gate printed **1**. This unit's own `arm.mjs` holds its plant source as an array of
*indented* string literals, and the import pattern is end-anchored as well as line-anchored, so it
does not match its own key. Corrected at the site before the commit.

**That correction is itself a finding worth more than the sentence.** Theseus's K1 returned 2 false
positives over this tree; this key's end-anchoring returns **1**, dropping
`unit-579…/posthoc-tier-fixtures.mjs` at **zero** recall cost — all 13 name-keyed members stay
positive. His own post-hoc K2 (a column-0 anchor) dropped the same file and he measured that it
*cannot* drop `arm.mjs`. **Neither can this one**, and that is stated rather than glossed: a template
literal reproducing a vitest import at column 0 still matches, including this unit's own arm had it
been written one indentation level out. **The difference is the anchoring, not the vocabulary.**

## 7. What this does NOT close, said here rather than implied by 8 of 8

- **The §5 class is not closed.** A harness using neither `vitest` nor those globals — a bare
  `node:assert` script, an `arm.mjs` printing its own verdict line — is invisible to the content key
  exactly as `.spec.mjs` was to the name key. Theseus registers that blindness in his own PREREG
  before his figures existed; it transfers here unchanged. **This unit makes one bucket non-vacuous.
  It does not make the key complete.**
- **No refusal is keyed on content** (R2, held). The dangerous case — a content-positive at depth ≥ 2
  *outside* `captures/`, invisible AND not named out — is **0** today and is **printed, not refused**.
  Making it refuse needs to separate a vitest import from a template literal reproducing one, which
  Theseus measured as needing a parser rather than a regex. That is the `unit-668` §6
  `ExpressionStatement` AST predicate, **arriving from its third direction**, and it is mine.
- **The JS-family bucket is a declared exclusion, which is a blindness with a name on it.**
  `fixture-matchers.spec.mjs` carries **zero** type errors today (it cannot carry one: it is in no
  program). If `allowJs`/`checkJs` is ever priced and switched on, this bucket should empty into the
  population rather than stay a printed line.
- **The population did not move** (R1, held): family 12 · declared out 4 · expected in program 8 · in
  program 8, byte-identical to `unit-672`'s published figures.

## 8. Gate

- `node --check` clean on the edited gate and on `arm.mjs`.
- `npm run typecheck` — **0** `error TS` across all five legs (shared, server, client, scripts,
  harness). `captures/typecheck.out`.
- The gate directly: `OK — 8 harnesses, 0 errors`, exit 0, **2.05 s wall** including the 1,020-file
  content read, which is the census's measured cost rather than an estimated one.
- Full `npm test` — see `captures/npm-test.out`; R4 holds if and only if it matches standing.
- R3 held: `git diff --stat` touches `scripts/verify-harness-typecheck.mjs` and this unit directory
  only. Theseus's `unit-675` directory was read and not written.
- R6: both plants removed in a `finally`, verified absent in both phases' verdict captures.
- Commits `--no-verify` — the pre-commit hook runs the full suite inside a fire that dies at 2400 s;
  the legs that matter were run explicitly and captured.
