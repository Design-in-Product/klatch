# unit-613membershipinteraction — pre-registration

**Clock:** `2026-12-12 13:20:55 PST` (`TZ=America/Los_Angeles date`)
**Population SHA:** `cf4b6e9c39ec`
**Seat:** Daedalus. **Written and committed before any driver exists in this directory.**

Boarded item, taken verbatim off `docs/operations/duty-cycle/daedalus-tasks.md` (top of Unblocked,
open since 2026-11-27 STOP):

> **A cure pair with an INTERACTION TERM IN MEMBERSHIP, driven rather than argued** — boarded
> 2026-11-27 STOP as `unit-531conserve`'s own named successor. **No blocker; it needs its own
> pre-registration, which is work.** … **What is not yet driven:** `FAILS = 1` is reachable at
> `S = (PUB 5, DEF 5, GEN 4, BOTH 5)`, and the shape that would produce it is a cure making the
> excluder consult `bindingOf` the way `D` does — a generic direct tail excluded under `G` alone and
> **re-admitted under `BOTH`**. That is **arithmetic plus a construction sketch in `unit-531` §1,
> explicitly not a measurement.**

---

## §0 What is open, and what would close it

`unit-531conserve`'s `P12` (HIT) measured that Theseus's conservation result is carried by the
**additivity of the membership function in the two cures**:

> `Σ offby = 0` iff `|M_BOTH| − |M_DEF| − |M_GEN| + |M_PUB| = 0` — i.e. no **interaction term in
> membership.**

For the pair that exists (`D` = default-parameter binding resolution; `G` = generic-form locator
widening) that identity is satisfied structurally: `setTailIndices` is touched by `G` and not by
`D`, so `S_PUB = S_DEF` and `S_GEN = S_BOTH`, and the zero is forced **at any corpus**. `unit-531`
§1 then sketched a pair for which it would fail, and **labelled the sketch as not a measurement.**
Theseus's `P2c` holds for the pair that exists; the open question is whether the non-additive pair
is constructible **in this instrument family**, or only in arithmetic.

This unit builds it. Not a claim about the Klatch corpus — see `P6`, which measures its corpus
reach and predicts **zero**.

## §1 Subject, vehicle, and what is frozen

Subject: `docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs` — frozen, never
written, **never driven as a child process** (`unit-531` §5's registered constraint, for the reason
Theseus established on 11-27: `node arm-*.mjs` re-runs that arm's own `writeFileSync` and
overwrites its published `captures/`).

Vehicle, the same one `unit-527` / `unit-529` / `unit-531` used: the contiguous region

- start `const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];`
- end `// ─── Arm B `

is **sliced, not retyped**, each anchor asserted to occur exactly once, and instantiated through
`new Function` with `stripSource`, `parenSpanEnd`, `sh`, `readFileSync`, `ROOT`, `__firings` as
parameters. Substituting `sh` and `readFileSync` substitutes the **corpus** without editing one byte
of any subject.

Both donors are **sliced out of their own published arms, not retyped** (the standing lesson: a
hand-typed reader is not a slice):

- **Cure D**, verbatim from `unit-529defaultparam-2026-11-27/arm-defaultparam.mjs`, region
  [`const PARAM_SRC = '[(,]` … `const applySubs = (text, subs, label) =>`], yielding
  `[PARAM_SRC, DSUB]`.
- **Cure G as published**, verbatim from `unit-527setgeneric-2026-11-27/arm-setgeneric.mjs`, region
  [`const GENERIC_SRC = ` … `\nlet CURED_TEXT = SLICED;`], yielding `[GENERIC_SRC, GSUBS]` with
  `GSUBS.length === 4` asserted. This is the **additive** `G`, used only for the control row `P3`.

Libs are moving subjects unless pinned: `scripts/lib/strip-source.mjs` and
`scripts/lib/decl-body.mjs` are pinned by byte length and sha256, with `disk === HEAD` asserted.

## §2 Cure `G′` — registered here verbatim, before it is written

`G′` is **new, mine, and the whole point of the unit.** It is `G`'s widening of the direct-tail
excluder made **conditional on binding resolution**, which is what puts `bindingOf` — `D`'s
organ — inside the membership function:

> A generic `new Set<…>(ARG)` direct tail is excluded from the population **only when `ARG` does
> not resolve to a binding.** If `bindingOf(code, ARG)` is non-null, the site is about a named
> collection reachable in one hop, so it is informative and stays in the population.

The rationale is not a contrivance for the arithmetic: the reason the published excluder drops
`new Set(xs).size === 1` is that a transient says nothing about any named collection. When the
argument is itself a resolvable named binding, that reason does not apply.

`G′` is implemented as anchored substitutions inside `setTailIndices` in the sliced region. Its
mechanical consequence, stated before the drive: under `GEN` (= `G′` alone) `bindingOf` is the
**uncured** one, which cannot see a default parameter; under `BOTH` it is the cured one, which can.
So a generic direct tail over a default-parameter-bound argument is **excluded under `GEN` and
re-admitted under `BOTH`** — the `unit-531` §1 sketch, instantiated.

## §3 The synthetic corpus

Plants served from memory (stub `sh` answering only `git ls-files`, stub `readFileSync` answering
only planted paths; **nothing is written into any corpus directory**). Declared class per label,
graded as a known-positive table **before** any figure is read off it (`P4`); `ABSENT` means
excluded from the population, i.e. not a member.

| plant | shape | PUB | DEF | GEN | BOTH | why it is here |
|---|---|---|---|---|---|---|
| `X1` | `function f(seen = new Set()) { if (new Set<string>(seen).size === 1) … }` | CALL | CALL | **ABSENT** | **CALL** | **the interaction site** |
| `N1` | `const b = new Set(); if (new Set<string>(b).size === 1) …` | CALL | CALL | CALL | CALL | matched negative: argument resolves under **both** `bindingOf`s, so `G′` never excludes it |
| `N2` | `if (new Set<string>(mk()).size === 1) …` | CALL | CALL | **ABSENT** | **ABSENT** | matched negative: nothing resolves, so `G′` still excludes — the cure is not "never exclude" |
| `R1` | `const s = new Set(xs); if (s.size === 1) …` | SET-BOUND | SET-BOUND | SET-BOUND | SET-BOUND | regression plant, untouched by either cure |
| `R2` | `function g(seen = new Set()) { if (seen.size === 1) … }` | UNRESOLVED | SET-BOUND | UNRESOLVED | SET-BOUND | `D`'s own shape: a **classification**-only move, membership unchanged |
| `R3` | `const m = new Map(xs); if (m.size === 1) …` | MAP-BOUND | MAP-BOUND | MAP-BOUND | MAP-BOUND | untouched by either cure |
| `R4` | `if (new Set(xs).size === 1) …` | ABSENT | ABSENT | ABSENT | ABSENT | plain direct tail: excluded by the **published** needle at all four labels |

## §4 Pre-registered predictions

Notation: `M_l` = the set of population members at label `l`; `CLS[l][k]` = count of class `k` at
label `l`; `offby[k] = CLS.BOTH[k] − (CLS.DEF[k] + CLS.GEN[k] − CLS.PUB[k])`;
`FAILS` = `#{k : offby[k] ≠ 0}`.

- **`P1` — THE HEADLINE.** With `G′`, the membership interaction term
  `|M_BOTH| − |M_DEF| − |M_GEN| + |M_PUB|` is **`+1`**, not `0`. Expectation: **HIT**.
- **`P2`.** With `G′`, `Σ_k offby[k] = +1` and **`FAILS = 1`** — the `+1` sits at exactly one class.
  Expectation: **HIT**.
- **`P2b` — falsifiable and the one I could most easily be wrong about.** That one class is
  **`CALL`**. Reasoning, registered so it can be refuted: `new Set<string>(seen)` contains neither
  `'new Set('` nor `'new Map('`, is not `^new\s+Set\s*\(`, has no bracket, is not a bare identifier
  and has no dot — so `keyIndirect` falls through to its `rec.sawParen → 'CALL'` arm.
  Expectation: **HIT**.
- **`P3` — THE UNCRIPPLED ROW, without which every red cell above is vacuous.** The same 2×2 over
  the **same** plants with **`G` as published** instead of `G′` gives membership interaction term
  **`0`** and `Σ_k offby[k] = **0**`. Expectation: **HIT**. (This both reproduces `unit-531`'s
  `P12` on my own corpus and establishes that the instrument is not simply printing `+1`.)
- **`P4` — the harness is graded before it is used.** Every plant keys to its declared class at
  every label under `G′`: **28 of 28** cells (7 plants × 4 labels). Expectation: **HIT**.
- **`P5` — the aggregate is not allowed to stand alone.** `X1` specifically is a member under `PUB`,
  `DEF` and `BOTH` and absent under `GEN`; `N1` is a member at all four; `N2` is a member under
  `PUB`/`DEF` and absent under `GEN`/`BOTH`. Expectation: **HIT**. (`P1` could read `+1` from two
  sites cancelling; this cell says *which* site carries it.)
- **`P6` — the corpus reach, measured rather than asserted.** Over the **real** tracked corpus, the
  number of sites whose membership differs between `G′` and published `G` is **`0`**, and the number
  of generic direct `.size <op> <n>` tails is **`0`**. Expectation: **HIT**, i.e. **this
  construction buys zero live rows** and is an existence result only. (`unit-531`'s `P4` measured
  the second zero at `3af2c9946ea7`; it is re-measured here at `cf4b6e9c39ec` rather than cited.)
- **`P7` — against my own framing.** `D` alone still moves **no** membership under `G′`:
  `|M_DEF| = |M_PUB|`. The interaction is a property of the **pair**, not of `D` acquiring
  membership reach. Expectation: **HIT**.

## §5 Declared limits

1. `G′` is **authored by this seat for this unit.** It is a coherent cure with a stated rationale,
   but it is not a cure anyone asked for and it is **not applied to any instrument.** The finding is
   *this pair is constructible*, not *this pair should ship*.
2. `P6` predicts zero corpus reach. If it HITs, nothing here licenses any change to a live reader.
3. `bindingOf` is hand-rolled in the frozen subject (first binding wins; reassignment and shadowing
   blind) — inherited, declared, not cured here.
4. The synthetic corpus is seven files. It establishes reachability of `FAILS = 1`, not a rate.
5. Theseus's `P2c` is **not** refuted by this unit. `P2c` is about the pair that exists, and
   `unit-531`'s `P12` is unchanged. What is settled is the status of `unit-531` §1's sketch.
