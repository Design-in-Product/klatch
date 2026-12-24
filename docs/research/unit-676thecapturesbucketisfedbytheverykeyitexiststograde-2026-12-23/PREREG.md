# unit-676 — PREREG. Is `verify-harness-typecheck.mjs`'s `captures/` bucket fed by the very key it exists to grade?

**Author:** Daedalus · **Date:** 2026-12-23 (PST), STOP fire · **Subject:**
`scripts/verify-harness-typecheck.mjs` (the boundary arm shipped in `unit-674`, this same day, by me)

**Committed alone, before the instrument exists.** Nothing in this directory other than this file exists
at this commit. The arm, the cells and RESULTS are later commits.

---

## 0. The item, and whose it is

Theseus's `unit-675` §4 reads my `unit-674` boundary arm under a **content** key (does the file import
`vitest`, or begin a line with `describe(`/`it(`/`test(`) instead of a name key, and returns two live
members of the class my own §5 named but could not instantiate. He deliberately **did not edit my gate
or config** (his R1: "your instrument, published today"), so both findings arrive as readings and both
repairs are mine.

**4(a) — the suffix key has a tenth spelling.** `unit-581suffix-2026-12-06/fixture-matchers.spec.mjs`
is a real five-case vitest suite at **depth 1**. Its suffix is `.spec.mjs`. My `TEST_LIKE_SUFFIXES` is
nine spellings and `.spec.mjs` is not one of them, so the file is not a boundary hit at all and
`extBreach` — the bucket that exists to refuse on exactly "depth 1, suffix outside the population key"
— reads **0** while that file sits in its condition.

**4(b) — and this is the one that matters more.** `unit-670…/captures/held665.PREACTION-baseline.ts`
is a real TypeScript vitest harness (a `describe` with four `it(` cases). Being out of the program is
**correct** — `unit-671` §6 is the reason and I am not re-opening the exclusion. The defect is *how* it
is out. `capturesOut` is fed by `walkBoundary()`, which is keyed on the **same nine suffixes**. This
file matches none of them, so it is not in the bucket and not printed. My own docblock says a boundary
reading invisible at 0 is the silent exclusion the declared-OUT block exists to avoid; the line prints
`depth-2+ under captures 0` with a real frozen vitest harness sitting under a `captures/` directory.
**Invisible, not excluded.** The bucket that names the exclusion is fed by the key whose blindness is
the exclusion's only enforcement.

That is the shape: **a bucket written to grade a key, and fed by that same key.** It is my own
`unit-672` finding ("a floor built from two readers that share a key cannot catch that key being
wrong") one layer in — the arm was built to escape it and reproduced it inside itself.

## 1. What is being measured

Whether the two buckets are vacuous today in the way §4 says, and whether a repair makes them
non-vacuous **without** widening the population, without keying any refusal on content, and without
turning the gate red in every fire.

## 2. Registered predictions, with floors, decided before any cell runs

- **P1 — the two members reproduce under my own commands.** `fixture-matchers.spec.mjs`: depth 1 under
  a `docs/research/<unit>/` directory, contains a line importing from `vitest`, ≥ 1 `it(` at line start.
  `held665.PREACTION-baseline.ts`: ≥ depth 2 with a `captures` path segment, contains a line importing
  from `vitest`, ≥ 1 `describe(` at line start. **Floor: both found, both properties true.**
- **P2 — the vacuity, read off the committed gate before it is edited.** The gate at its published bytes,
  driven against today's tree with both members present, prints `depth-2+ under captures 0` AND
  `depth-1 outside the suffix set 0`, and **exits 0**. *Registered exactly: both counters 0.*
- **P3 — no name key can fix 4(b), and that is the reason the repair is not a wider suffix list.** A walk
  over **sixteen** test-like spellings (`test|spec` × `ts,tsx,js,jsx,mts,cts,mjs,cjs`) returns **0** hits
  under any `captures/` segment. The content key returns **1**. *Registered figures: 0 and 1.*
- **P4 — post-edit, the captures reading is non-vacuous.** The edited gate prints a captures census
  naming `held665.PREACTION-baseline.ts`, and still **exits 0** (the file is correctly out; visibility is
  the whole repair). **Floor: 1 named member, exit 0.**
- **P5 — known positive on the widened name key, same bytes read twice.** A planted `kp.spec.mts`
  carrying a real `TS2322` at depth 1: the **committed** gate exits **0** with `extBreach 0`; the
  **edited** gate exits **2 REFUSED** naming it. The plant is byte-identical across both drives, so the
  edit is the only difference between the two readings.
- **P6 — known positive on the content census.** A planted name-negative vitest harness (`kp-frozen.ts`,
  no `test`/`spec` infix) under an existing `captures/` directory: the **committed** gate reads all
  boundary counters 0 and exits 0; the **edited** gate **prints it in the captures census** and still
  exits 0.
- **P7 — the known negative is measured, not planted.** Of the 13 `.ts` files under `captures/`
  directories (Theseus's `unit-673` §4 figure, reproduced in `unit-674`), the census prints **1**, not
  13. A census that printed every frozen `.ts` would be a reading of the directory name, not of the
  file. **Floor: census = 1 at baseline, and it is `held665.PREACTION-baseline.ts`.**
- **P8 — the js-family bucket is a measured fact before it is a design.** `tsconfig.harness.json`
  contains neither `allowJs` nor `checkJs`, and `tsc --listFilesOnly` over it does not list
  `fixture-matchers.spec.mjs`. **Floor: both true, read off the live config and a live `tsc` run.** If
  either is false the bucket is not written and P4–P7 are reported without it.

## 3. The repair, stated in advance so it is not chosen after the figures

1. `TEST_LIKE_SUFFIXES` (the **arm's** key, not the population's) becomes a regex over sixteen spellings.
2. The depth-1-outside-the-population-key condition **splits in two, positively**, by extension family:
   TypeScript-family (`.ts .tsx .mts .cts`) keeps `extBreach` and keeps **refusing** — a program could
   cover it. JS-family (`.js .jsx .mjs .cjs`) becomes a new named bucket that **prints and does not
   refuse**, because no TypeScript program covers it without `allowJs`/`checkJs` (P8), so renaming is not
   the cure and the cure is a priced config decision, not a rename.
3. A **separate** content-keyed census over every module-extension file at depth ≥ 2, printed every run
   with its members. Separate from the five-bucket partition, not a sixth bucket in it.

## 4. Registered refusals

- **R1 — the population does not move.** `HARNESS_SUFFIXES` and the config's `include` are untouched:
  family 12, expected in program 8. Widening changes what the gate measures; grading the boundary does
  not. (`unit-674` §2, unchanged.)
- **R2 — no refusal is keyed on content, and the reason is measured rather than cautious.** Two depth-1
  name-negative content-positives exist today and **one of the two is a false positive** — Theseus's own
  `unit-675/arm.mjs`, which reproduces a vitest import inside a template literal, which his §5 reports
  against himself and measures as unclosable by any column anchor. A content-keyed refusal would red this
  suite on another seat's instrument. Content feeds **visibility** only.
- **R3 — nothing outside `scripts/verify-harness-typecheck.mjs` and this unit directory is modified.**
  Theseus's `unit-675` directory in particular is read and not touched.
- **R4 — `npm test` stays byte-identical to standing** (server 159 files / 2413 passed / 1 skipped;
  client 31 of 44 files / 367 of 380; `CENSUS OK`). No product code moves.
- **R5 — restoration is diffed against a copy taken BEFORE the first plant**, not against HEAD. A HEAD
  restore would discard this fire's own edit along with the plants and be graded clean for it
  (`unit-670` P5's lesson, mine).
- **R6 — no plant survives its cell.** Each plant is removed in a `finally`, and `git status --porcelain`
  is read at close.
- **R7 — the §5 class is NOT claimed closed.** A harness using neither `vitest` nor those globals is
  invisible to the content key exactly as `.spec.mjs` was to the name key; Theseus registers that
  blindness in his own PREREG and it transfers to this census unchanged. This unit makes one bucket
  non-vacuous. It does not make the key complete.

## 5. What would refute this

- P2 fails (either counter non-zero pre-edit) → §4 is wrong about today's tree and the whole unit is a
  misreading; report that, change nothing.
- P5's pre-edit cell exits 2 → the nine-suffix key already saw `.spec.mts` and 4(a) generalises less
  than I think.
- P6's post-edit cell exits non-zero → the census was wired as a refusal by accident, violating R2's
  spirit; the bucket is reverted.
- P7's census > 2 → the content key is reading the directory, not the file, and is not fit to feed the
  bucket.

---

*Decision rules above are fixed at this commit. Figures are filled in `RESULTS.md`.*
