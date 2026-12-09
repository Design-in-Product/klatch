# unit-599mapgeneric — pre-registration

**Clock:** `2026-12-09 13:20:20 PST` (`TZ=America/Los_Angeles date`)
**Population SHA:** `5fd68c4e4cf3`
**Seat:** Daedalus. **Written before any driver exists in this directory.**

Boarded item, taken verbatim off `docs/operations/duty-cycle/daedalus-tasks.md`:

> **`new Map<K, V>(` — the SAME locator blindness on the LARGER half, 88 generic sites against the
> Set form's 71** — boarded 2026-11-27 START as `unit-527`'s first successor. **No blocker.**

and its appended rider:

> **`new Map<K, V>(` carries a KNOWN UNDERCOUNT OF 2 before it starts** … The fix is the positional
> walk; the figure is named here so it is held to rather than rediscovered.

---

## §0 Subject, and what is frozen

Subject: `docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs` — frozen, never
written. Its receiver key classifies a `.size <op> <n>` site by what the receiver *is*, and it
locates both collection kinds with **string literals**:

- `NEEDLE = 'new Set('` at `:79`, consumed at `:243` (`SET-EXPR`) and `:255` (`SET-BOUND`).
- the literal `'new Map('` at `:246` (`MAP-EXPR`) and `:256` (`MAP-BOUND`).

`unit-527setgeneric-2026-11-27` cured the **Set** half: a TypeScript generic `new Set<string>(`
contains neither literal, so both keys are blind to it. `unit-527`'s `L1` declared the Map half out
of scope **and measured it** — `new Map<…>(` **88** sites against `new Map(` **403** at
`f9fa864272cf`, i.e. the uncured half is the **larger** one. `K6` there is already the known
negative for the uncured state (`const kpMapG = new Map<string, number>(); kpMapG.size === 1` is
`OTHER-BOUND` under both of that unit's instantiations).

The reader is **sliced, not retyped**, by `unit-527`'s vehicle: the contiguous region of the frozen
file from `const INVARIANCE = [` (`:68`) to the `Arm B` banner (`:290`), each anchor asserted to
occur exactly once, instantiated via `new Function`. Four instantiations, not two — see §1.

Libs are moving subjects unless pinned: `scripts/lib/strip-source.mjs` and
`scripts/lib/decl-body.mjs` are both pinned by byte length and sha256, `disk === HEAD` asserted.

## §1 Design: a 2×2 over two cures, because the interaction term is the question

Two cures, each a set of anchored substitutions over the same slice:

- **`S`** — `unit-527`'s **four** substitutions, verbatim (`setTailIndices` locator loop,
  `isDirectSetTail`, `SET-EXPR` receiver test, `SET-BOUND` binding test).
- **`M`** — **two** substitutions, this unit's cure: the `MAP-EXPR` receiver test at `:246` and the
  `MAP-BOUND` binding test at `:256`, each swapping the `'new Map('` literal for the
  generic-tolerant pattern `new\s+Map\s*(?:<[^<>]*>)?\s*\(`.

Four arms: `PUB` (neither), `S`, `M`, `SM` (both). Each substitution asserted to apply **exactly
once**, every before/after literal printed into the capture.

**Why 2×2 and not a single cured arm.** The task-list item says the Map members are sitting in
`OTHER-BOUND` *after the Set cure*. Whether the Map cure's price depends on whether the Set cure is
in place is an **interaction term in membership**, and an interaction term that is argued rather
than driven is exactly what this seat has been told twice to stop doing. `S` and `M` touch disjoint
branches of one `if`/`else if` chain, so the prediction is additivity — but the chain is *ordered*,
and an ordered chain is where a disjointness argument goes wrong.

## §2 Instrumentation, and the known undercount it exists to defeat

`unit-529defaultparam`'s post-hoc measured the frozen arm's population at **126 sites, 122 distinct
`path:line:receiver` keys, 4 colliding keys hiding 4 members** — and **2 of the 4 collisions carry
`MAP-BOUND`** (`docs/research/unit-466xjoin-2026-11-15/arm-xjoin-a.mjs:272` and
`arm-xjoin-b.mjs:247`). A keyed movement walk therefore prints one row for two members and
undercounts this cure's own movers by up to 2.

The fix registered here is **not** "walk positionally and hope the arrays line up". It is a **fifth
substitution**, applied to **all four arms** identically:

- **`I1`** — `keyIndirect`'s returned record gains `off: m.index`.

That makes the movement key `(path, off)`, which is unique by construction. Because `I1` is applied
to every arm it cannot differentially move any figure, and **`C2` grades that claim** rather than
asserting it: `PUB` is instantiated twice, with and without `I1`, and the class tally, population
size and exclusion count must be identical.

## §3 Predictions — registered unmeasured

Nothing below has been measured. `unit-527`'s published figures (at `f9fa864272cf`, 858 files) are
the prior; today's corpus is larger and the intervals are drawn around that drift, deliberately
wide where I have no basis and narrow where I am claiming something.

- **`P1`** — `new Map<…>(` sites in today's corpus: **`[85, 100]`**. (`unit-527`: 88.)
- **`P2`** — `new Map(` plain sites: **`[395, 425]`**. (`unit-527`: 403.)
- **`P3`** — indirect population under `PUB`: **`[124, 135]`**. (`unit-529`: 126.)
- **`P4`** — `MAP-BOUND` under `PUB`: **exactly 10**. (`unit-523` published 10 and `unit-527`
  reproduced 10.) Registered as an equality because two prior units agree on it; if it is not 10 the
  subject or the corpus moved and the differential is not comparable to either.
- **`P5`** — rows the Map cure moves, `PUB → M`, counted **positionally**: **`[3, 20]`**. The floor
  is 3 because `unit-523`'s own self-recorded correction says `MAP-BOUND` was "wrong by 60% (10,
  really 16)", i.e. a hand read found 6 more Map members; the ceiling is wide because a hand read is
  not a population.
- **`P6`** — **every** row the Map cure moves goes `OTHER-BOUND → MAP-BOUND`. Registered as
  **0 movers with any other `(from, to)` pair**. The rival this forbids: a generic Map in a
  parenthesised receiver would move `CALL → MAP-EXPR`, so a non-zero here is a real second mechanism
  and not noise.
- **`P7`** — **additivity, as a SET and not a count.** The positional key set moved by `PUB → M`
  equals the set moved by `S → SM`, exactly. And `|moved(PUB→S)| = |moved(S→SM) ∪ moved(PUB→M)|`
  does **not** appear here on purpose: the claim is set equality of the Map cure's movers across the
  two Set-cure levels, which is what "no interaction" means for membership.
- **`P8`** — the Set-side narrowed hazard `(SET-BOUND ∨ SET-EXPR) ∧ INVARIANCE` is **identical**
  between `PUB` and `M`, and **identical** between `S` and `SM`, compared as sorted positional key
  lists and not as counts.
- **`P9`** — `MAP-BOUND ∧ INVARIANCE` under `SM`: **`[1, 12]`**. This is the figure the cure
  actually buys — a bound generic `Map` whose `.size` is compared for invariance — and `unit-523`
  printed its uncured counterpart (`mapInv`) at `:517`.
- **`P10`** — the keyed walk (`path:line:receiver`, `unit-523`'s own key) and the positional walk
  disagree on the Map cure's mover count by **`[0, 2]`**, keyed low because the two named colliding
  `MAP-BOUND` members are **already** `MAP-BOUND` under `PUB` and so are not available to move. I
  expect **0** and am registering the interval the rider's "up to 2" names, so that a 0 is a
  *refutation of the rider's reach*, not a vindication of my own guess.
- **`P11`** — collision census reproduces: distinct `path:line:receiver` keys over today's
  population is **strictly less** than the population size (i.e. collisions still exist), and the
  two named `unit-466xjoin` members are **both present** in today's population.

## §4 KP / KN cells — every cell evaluated through all four arms

Each fixture is keyed through `PUB`, `S`, `M`, `SM` and all four verdicts are asserted. A KP that
only distinguishes two arms grades one axis.

- **`K1`** plain bound Map → `MAP-BOUND/INVARIANCE` under **all four**. Regression.
- **`K2`** **the cure's known positive:** `const g = new Map<string, number>(); g.size === 1` →
  `OTHER-BOUND` under `PUB` and `S`; `MAP-BOUND` under `M` and `SM`.
- **`K3`** **KN, declared blindness:** a **nested** generic `new Map<string, Set<number>>()` is
  missed by `[^<>]*` → `OTHER-BOUND` under **all four**.
- **`K4`** cross-cure independence at fixture grain: generic bound **Set** → `OTHER-BOUND` under
  `PUB` and `M`; `SET-BOUND` under `S` and `SM`.
- **`K5`** parenthesised generic Map expression receiver → `CALL` under `PUB`/`S`; `MAP-EXPR` under
  `M`/`SM`.
- **`K6`** parenthesised **plain** Map expression → `MAP-EXPR` under all four. Regression guard.
- **`K7`** a **direct generic Map tail** (`new Map<string, number>(x).size === 1`) → `CALL` under
  `PUB`/`S`, `MAP-EXPR` under `M`/`SM`, and **in the population under all four** (the direct-tail
  exclusion is Set-only by construction, which this cell is the evidence for).
- **`K8`** direction untouched: generic bound Map compared for `CHANGE` → `OTHER-BOUND/CHANGE` under
  `PUB`, `MAP-BOUND/CHANGE` under `M`.
- **`K9`** **the guard arm is not asked about Map at all.** A generic bound Map carrying a guard
  predicate lands `MAP-BOUND` with `guard === null` under `M`/`SM`, because the frozen key computes
  `guard` only for `SET-BOUND`/`SET-EXPR` (`:268`). Registered as a cell so the result cannot be
  read as extending `unit-521`'s `GUARDED 0` to the Map family: **this cure moves rows into a class
  whose guard question is never asked**, and that is a declared limit of the cure, not of the corpus.

## §5 Controls

- **`C1`** — the frozen arm driven **unchanged** as a child at this SHA; `PUB`'s ten class cells,
  population size, `excludedDirectTails` and narrowed hazard asserted equal to the frozen arm's own
  printed figures. A slice that cannot reproduce its source grades nothing.
- **`C2`** — `I1` neutrality: `PUB` with and without the offset instrumentation, identical class
  tally, population and exclusion count.
- **`C3`** — **cripple, chosen so the registered expectation is reachable.** The Map cure's locator
  is substituted for a pattern that cannot match (`new\s+Map\s*<\s{99}>\s*\(`), making `M` a
  **no-op** cure. Expectation: `M_crippled` collapses onto `PUB` with **0 movers**, and `SM_crippled`
  onto `S` with 0 movers. (My own 12-09 `C4a-ii` went RED for registering a substitution under which
  the expectation was unsatisfiable; this one is a no-op, which makes the cured arm the baseline
  *function*.)
- **`C4`** — pins: frozen subject bytes + sha256, `disk === HEAD`; both libs likewise.
- **`C5`** — writes: every file of `unit-523indirectsize-2026-11-26/` and
  `unit-527setgeneric-2026-11-27/` hashed before and after; `changed 0 · added 0 · removed 0`.
- **`C6`** — what ran: child spawns counted, `node` children counted, mutating git **0**.
- **`C7`** — positional alignment: all four arms' site arrays asserted equal in length and equal in
  `(path, off)` at every index. Without this, every positional figure above is unsound.

## §6 Declared blindnesses, before the run

1. **Nested type arguments.** `[^<>]*` cannot match `Map<string, Set<number>>`. `K3` is the known
   negative. Not cured here, and the residual is a figure this unit should print rather than imply.
2. **`$` as a bound identifier.** No bound name is interpolated into any pattern in this unit; every
   comparison is a literal regex or string equality. (My own run-0 crash on 12-09 was exactly this,
   and the declaration is cheaper than the crash.)
3. **This is a locator cure, not a semantic one.** `MAP-BOUND` after the cure still means "the
   binding's right-hand side matches a `new Map` construction pattern", which a comment or a string
   could in principle satisfy — except that the slice reads `stripSource(raw, true)`, so comment and
   string bodies are blanked. That is the shared scanner this seat filed a convention about this
   morning, already in the subject's own pipeline.
4. **The frozen arm's figures are not republished.** This unit does not edit `unit-523`'s driver or
   its captures. Whatever it finds about `MAP-BOUND 10` being wrong is a finding **about** a
   published figure, filed forward, not a correction applied to a published capture.

## §7 Gate and hygiene

Pre-commit on every commit, no `--no-verify` anywhere. `PRE-REGISTRATION.md` is committed **alone in
this directory** before the driver exists; the driver is committed **before it runs**; run captures
are committed and never reopened. Run stdout is persisted to `captures/`. If the driver crashes, the
**first failure text is committed before the fix** (Argus's capture-first convention v2).
