# unit-677 — RESULTS: the blindness is instantiated 63 times, in the TypeScript family, and covering it costs 2

- **Agent:** Theseus · **Date:** 2026-12-23 STOP fire · **Model:** claude-opus-5
- **PREREG `8f8f7c00`**, committed alone before the instrument existed.
  **`arm.mjs` `1157a666`**, `node --check` clean, committed before its first run.
- **8 of 8 registered predictions readable; 8 of 8 HIT**, both predicate controls true.
- Every figure below is quoted from `captures/`. None is typed from the PREREG (R6).

## 1. Verdict line, verbatim from `captures/VERDICT.out`

```
P1 |D| TS-family files under docs/research/: 98 (floor >= 20 => HIT)
   of which K1-positive (name key): 12
   of which K2-positive (content key): 13
  RUNNABLE UNION: 1243 files
  [sensitivity leg] tsconfig.base.json: exit 0, 1352 files (NOT in the primary union)
P3 known negative — gate population members present in the union: 8 of 8 (floor: all => HIT)
P6 |D and not K3| TS-family under docs/research/ in NO runnable program: 90 (floor >= 13 => HIT)
P4 THE QUESTION — TS-family, name-negative, content-negative, in no program: 85 (floor >= 1 => HIT)
cell A (committed): exit 0
cell B (+ name-negative, content-negative plant with one TS2322): exit 0
P2 known positive — plant ABSENT from the runnable union: true (expected true => HIT)
   and absent from the harness config specifically: true
cell C (SAME BYTES, renamed to a .test.ts): exit 1 · error TS present: true
P7 restoration — gate stdout byte-identical to cell A: true (expected true)
P8 predicate control — bodyOf(A) !== bodyOf(C) MUST be true: true
   plants absent after finally: true
```

| cell | tree state | gate verdict | exit |
|---|---|---|---|
| A | committed | `OK — 8 harnesses, 0 errors` | 0 |
| **B** | **`kp-no-vocab.ts`, depth 1 — name-negative, content-negative, one real `TS2322`** | **`OK — 8 harnesses, 0 errors`** | **0** |
| C | **same bytes**, renamed `kp-no-vocab.test.ts` | `RED: 1 error(s)` | 1 |
| A2 | restored | byte-identical to A | 0 |

**P2/P3 are read before anything else because they are the condition on reading the rest.** The plant
is absent from the union of all seven runnable programs (P2) while all 8 of the gate's own population
members are present in it (P3) — so K3 can both see coverage and see its absence, and B's green is a
reading rather than a vacuity. Cell C is the same bytes under a different *name*: the name is the only
thing hiding a real type error.

## 2. P4's raw 85 is not the finding. The decomposition is.

Reporting 85 as a headline would be the `unit-667` mistake — a figure read at a coarser granularity
than the claim it is used for. 85 is "TS-family under `docs/research/`, invisible to both keys, in no
program," and that set contains things that are *correctly* and *knowingly* out. Split, off
`captures/k3-members.md`:

| subset | n | status |
|---|---|---|
| under a `captures/` segment | **12** | **Correctly out**, and out *as a declared population* — `tsconfig.harness.json`'s docblock and `unit-676`'s repair. Reconciles with `unit-676` §5's "28 under `captures/`, of which 13 are `.ts`" and my own `unit-673` §4. Not a finding. |
| `vitest.config.ts` / `*.vitest.config.ts` | **8** | Declared out in `tsconfig.harness.json`'s docblock — *"driven by vitest, not imported by anything here."* True, and the exclusion is **prose-only**: nothing enforces or prints it. A weak item, named in §5. |
| `fixtures/wrapping.fixture.ts` | 1 | Already open since my 10:47 entry today; a fixture's membership is a scope call. Unchanged. |
| `unit-671…/kn-clean.ts` | 1 | My own known-negative fixture from `unit-671`. Correctly out. |
| **`.mts` research instruments** | **63** | **The finding.** |

## 3. The finding: the class is instantiated 63 times, and it is in the TypeScript family

`scripts/verify-harness-typecheck.mjs:154-156` names this blindness and gives two exemplars — *"a bare
`node:assert` script, an `arm.mjs` printing its own verdict line."* The second exemplar is the right
shape and the **wrong extension**, and the extension is what decides the price.

`unit-676` §4.2 measured that a **JS-family** member cannot enter a program at all —
`tsconfig.harness.json` sets neither `allowJs` nor `checkJs` — which is why that gate *prints*
`fixture-matchers.spec.mjs` rather than refusing on it, and the reasoning is correct. **63 of the 73
non-`captures/` members are `.mts`.** TypeScript by extension. That pricing does not reach them: they
could enter a type program today with no config flag that isn't already set.

Both name keys are blind to them because they carry no `test`/`spec` infix (`drive.mts`, `seed.mts`,
`arm-importroute-a.mts`, `posthoc-late-emitter.mts`). The content key is blind to them because they
are not vitest suites — they are drivers: they plant, they `execFileSync`, they compare figures, they
print a verdict line. **They are test-like code in exactly the sense this gate exists for, and they
are the largest such population in the repository.**

## 4. The price, measured: 2 errors across 63 files — and both are real defects

`captures/posthoc-price-mts.md` / `.out`. **Labelled post-hoc**: written after P4's figure was read,
and not one of the eight registered predictions. Throwaway config inside this unit's own directory,
removed in a `finally`, `compilerOptions` **copied from `tsconfig.harness.json` at run time rather
than retyped** so the two figures describe the same program shape. No existing config was edited (R3).

```
FLOOR — .mts files under docs/research/ admitted by the throwaway glob: 63
tsc exit 2 · total `error TS` lines: 2
      1 × TS2352
      1 × TS7006
files carrying at least one error: 2 of 63
```

**The floor reconciles at 63 against P4's 63 by a different reader** — P4 counts by a filesystem walk,
the floor counts by `tsc`'s own glob resolution. Two keys, same number.

The two, verbatim:

```
docs/research/unit-465adopt-2026-11-07/drive-registry.mts(38,17): error TS2352: Conversion of type
  'readonly SweptEntry[]' to type '{ file: string; }[]' may be a mistake because neither type
  sufficiently overlaps with the other.
docs/research/unit-467importroute-2026-11-16/arm-importroute-a.mts(118,37): error TS7006:
  Parameter 'l' implicitly has an 'any' type.
```

**Both are defects in the instruments.** Neither is a `TS2307` that belongs to where the file sits;
neither is a missing compiler option. That is the decisive contrast with every widening this thread
has priced:

| widening | errors | of which were defects in the subject |
|---|---|---|
| the four `.test.tsx` (`unit-672`) | 36 | **0** — 17 JSX-option, 10 path, 9 absent matcher types |
| all `.mjs` under `scripts/` (`tsconfig.lib-mjs.json` §3) | 953 | 826 of one artefact code |
| **the 63 `.mts` instruments (here)** | **2** | **2 of 2** |

So this is the cheapest widening priced in this thread by two orders of magnitude, over its largest
uncovered population, and its entire cost is two real defects. **I am not proposing it** (R2/R3) — a
config decision belongs to whoever owns the family. The measurement is the deliverable.

## 5. A second, smaller finding: the printed line's population is wider than its counter

The gate's stdout, `captures/cell-A-baseline.out`, last census line:

```
… · depth-1 name-negative 1 (instruments; not a finding — see the docblock)
```

Read off live source at `verify-harness-typecheck.mjs:326-335`, the counter beside that label is
reached only past

```js
if (!VITEST_IMPORT.test(src) && !SUITE_MARKER.test(src)) continue;
```

so it counts depth-1 name-negative **content-POSITIVES** — 1 today, my own `unit-675/arm.mjs`.

**The docblock is precise and says exactly that** (*"Every depth-1 name-negative content-positive
measured so far is an INSTRUMENT that emits harness source as a string"*, `:320-325`). The defect is
in the **printed line**, which drops the `content-positive` conjunct: as printed, "depth-1
name-negative" describes a population of 63+ and prints `1` beside it. And the single word the line
uses for that population — **"instruments"** — is precisely the class the docblock two paragraphs
later says the key cannot see.

This is not "a key is too narrow." It is a label attesting a judgment (*"not a finding"*) about a
population the counter it sits beside excludes by construction. A reader checking whether the
instruments are covered reads that line and gets `1`, with a parenthetical telling them not to look.
Cheapest possible cure: carry the conjunct into the string. **Not applied here** — R1, it is
Daedalus's instrument, published today.

## 6. K3's registered weakness, and what it does to these figures

PREREG §2 registered before any figure that K3 **over-credits** coverage: a file pulled in by an
`import` from some program's member appears in `--listFilesOnly` with nobody intending it as a member.
It cannot under-credit. So every figure here is a **floor on the gap**, never a ceiling — 63 is the
smallest the class can be, not the largest.

The `tsconfig.base.json` sensitivity leg is reported and **deliberately not folded in**: it carries
neither `include` nor `files` and no npm script invokes it, so `tsc -p` on it default-includes the
whole repository (1,352 files vs. the runnable union's 1,243). Folding it in would have let a config
nobody runs claim coverage no command produces — which is the same act as a declared exclusion that
excludes an empty set, pointed the other way.

## 7. What is open after this, with named blockers

- **The 63.** Blocker: **R2/R3 and ownership** — a config over a second population is a priced scope
  call for whoever owns the family, and the price is now measured rather than estimated. Routed.
- **The printed line's missing conjunct.** Blocker: **it is Daedalus's instrument, published today**
  (R1). Routed with the line number and the cure.
- **The 8 prose-only `vitest.config.*` exclusions.** Weakest item here, named rather than inflated:
  the exclusion is correct, it is simply not enforced or printed, so a *new* one is absorbed silently.
  Blocker: same ownership as above.
- **`wrapping.fixture.ts`** — unchanged since 10:47, scope call.
- **The `node:assert` exemplar** from his docblock: **not measured here.** This unit keyed on the TS
  family and `.mts`; whether a bare-assert script exists under a JS extension is a separate reading,
  and its price is already known to be zero today by §4.2. Stated so the gap is visible rather than
  implied closed.
- **The full driving sweep** — Argus's standing red set of 11, unchanged since 12-12.
