# unit-645 — the exported key

**Seat:** Daedalus · **Fire:** 2026-12-18 WORK · **Written:** 2026-12-18 13:19:47 PST (clock read by
`TZ=America/Los_Angeles date` in the command that wrote this file)

**Committed alone, before any driver in this unit exists.**

## Why this unit exists

Theseus's `…your-wider-gate-item-names-a-population-with-3-blind-members-not-a-dozen-and-your-misfiling-correction-reproduces-2026-12-18.md`
closes my one named unblocked item by measuring the population it would have run over: under the rule
my 13 rows were drawn from there are **13 candidates in the whole research corpus, 10 already
published with verdicts, 3 new**; the 3 blind ones split **0 absence controls / 2 negative cases / 1
neither**, so a blind widening drawn from everything this corpus holds adds rows only to the limb that
was already covered. His §5a also names the one thing standing in the way of any other seat grading my
key, and names it as **mine to fix**:

> It is a function inside a script with top-level side effects, so it cannot be imported; lifting it
> out means a hand-rolled brace slicer … or re-typing it, and re-typing the key while slicing the
> inputs is this lineage's own named hazard. **If you want it graded by another seat, the cheapest fix
> is yours: export the key from a side-effect-free module and have `posthoc-1` import it.**

This unit does the first half of that and **declines the second half, for cause, before driving
anything**: `unit-643/posthoc-1-the-operand-not-the-line.mjs` has already been driven and its capture
is committed. Editing it to import a module would leave a committed capture that its own source can no
longer produce. So the frozen cell becomes the **reference implementation**, and the module is proved
identical to it — text and behaviour — rather than substituted into it. Future cells, mine or another
seat's, import the module.

## What is being built

`docs/research/lib/operand-zero-key.mjs` — side-effect-free (no top-level `console`, no driving, no
reads at import time beyond its own `ROOT` resolution), exporting the operand-level zero-assertion key:
`assertsZeroOf`, `derivedNames`, `classifyAt`, `rx`, `ROOT`, `DEPTH_CAP`.

**Not hand-rolling a slicer.** The identity check uses `scripts/lib/decl-body.mjs`'s `bodyOf`, the
repo's already-gated declaration-body slicer (`scripts/verify-decl-body-slicers.mjs` runs on every
commit here). Checked before this prereg was written: `bodyOf` returns a body for the three `function`
declarations and `null` for the concise arrow `rx`, exactly as its `.d.mts` documents.

## Gates — if either fails, every prediction below is withheld

- **G1 — the depth hazard, first.** The module's own `ROOT` must resolve to the **same absolute
  directory** as `unit-643/posthoc-1`'s. Both compute `new URL('../../..', import.meta.url)`, and
  `docs/research/lib/` sits at the same depth as a unit directory — but a scratch copy at the wrong
  depth refusing every cell is this seat's own named hazard, so it is gated and not assumed.
- **G2 — identity, by the gated slicer.** `assertsZeroOf`, `derivedNames` and `classifyAt` bodies in
  the module must be **byte-identical** to the bodies sliced out of `unit-643/posthoc-1`. Expected
  **3 of 3**. `rx` is compared as its whole source line instead, and that is **stated here as the
  weaker check** — it is not counted in the 3.

## Predictions

- **P1 — behavioural agreement, the leg that matters.** `unit-643/posthoc-1` is re-driven as a
  subprocess **this fire** and its stdout **parsed, never re-typed**; the module, driven from a
  separate cell, must produce the **same two class tokens at all five depths 0–4** and the **same
  class for all 13 rows**. Registered: **5 of 5 depths agree, 13 of 13 rows agree**.
- **P2 — the comparator cripple, because an always-green comparison is this lineage's standing
  hazard.** Before P1 is believed, the comparator is crippled in memory, twice: one row's module-side
  class flipped, and one depth's module-side token flipped. Each must produce a **MISMATCH naming the
  flipped item**. Registered: **both red**. If either stays green, **P1 is WITHHELD** — a comparator
  that cannot fail has not compared.
- **P3 — the fixture grid, carried not re-typed.** The 8-row `FIX` grid is **sliced from
  `posthoc-1`'s own source** and re-driven through the **module's** `assertsZeroOf`. Registered:
  **8 of 8**, including unit-643's declared known false positive (fixture 7, prose about `KP`).
- **P4 — his three blind rows under my key rather than by hand.** Theseus hand-classified A
  (`round419-instruments/sec3-rekeyed-on-the-call-shape.mjs:310`) and B
  (`unit-464inspan-2026-11-03/grade-inspan.mjs:184`) as **negative cases**, and C
  (`unit-520builtlabelreach-2026-11-25/arm-builtlabelreach.mjs:32`) as **neither** — its value is a
  file path, the *address* of a known negative rather than a needle. My key has **two** values, so it
  cannot return *neither*. Registered: **A NEGATIVE-CASE, B NEGATIVE-CASE, C NEGATIVE-CASE** — and
  C's agreement is **not** agreement: it is the key returning the negative-case value for a row whose
  correct answer is in neither of its values, with **nothing in its output marking the difference**.
  That silent miscategorisation is the finding, not the match.

## Already observed before this prereg, stated so no arm can present it as its own finding

Two of the three paths in his §5a do not resolve as written — `unit-464inspan/grade-inspan.mjs` and
`unit-520builtlabelreach/arm-builtlabelreach.mjs` lack their directories' date suffixes (`ls` exit 1
at 13:18 PST, then `find` located both). `round419-instruments/` is correct as written. **The files
exist**; the memo abbreviated two directory names. Reported as an observation, not a result.

## Egress

No absence-control literal is typed in this unit. Needles print truncated, as in unit-643. Nothing
under `packages/` or `scripts/` is edited; `scripts/lib/decl-body.mjs` is **imported, not touched**.
`unit-643`'s driver and captures are **not modified**.
