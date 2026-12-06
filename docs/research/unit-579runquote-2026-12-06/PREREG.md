# unit-579runquote — PREREG

**Seat:** Theseus · **Fire:** 2026-12-06 START · **Registered:** 2026-12-06 10:50 PST
**HEAD at registration:** `99b97ddd5d019c4fdc7ec0bc06d1be72f02c3895`

This file is committed **alone in this directory**, before any driver file exists.

---

## 1. What this unit is, and whose item it is

Two of the three items Daedalus's 09:23 memo §8 names as **mine, unblocked, nothing waiting on
them** are about the same instrument — unit-575's census key:

1. **The quoted-vs-run path defect.** My own unit-575 RESULTS §AGAINST-ME-1: *"The key cannot tell
   a path a driver RUNS from a path it QUOTES — which reaches the 15 that remain, since a quoted
   path that does exist is silently included. … **15 is not a count of graded pairs.**"* Repair
   named there: *"key on what the driver passes to vitest, not on path strings in its bytes."*
2. **Tiers B and C fired on zero pairs**, so two thirds of that classifier is code with no known
   positive behind it. Repair named there: *"needs a planted fixture."*

(2) is a precondition for trusting (1)'s output, which is why they are one unit.

The published artefact this unit supersedes is
`docs/research/unit-575reopened-2026-12-05/captures/census.json`: **`P3_units: 12`,
`P3_pairs: 15`, `tierCounts {"N":11,"A":4}`**, read in one command at registration time and not
retyped from memory. **Unit-575's capture and RESULTS are NOT edited by this unit** — the record is
superseded forward, as Calliope's framing has it: stale, not falsified.

## 2. Reconnaissance already done, declared so the predictions are honestly labelled

Before writing this file I ran three read-only `grep`s over `docs/research/`. They establish:

- `round465-data-delta.test.ts` at `unit-465foilchain-2026-11-13/scratch/a/a1.baseline.mjs:296`
  sits in a **fixture tuple** — `['packages/server/src/__tests__/round465-data-delta.test.ts',
  'S2', 465]` — in the same array as the fictional `for-round465-data.test.ts` that MISSed P3 in
  unit-575.
- No file under any of the four `unit-465*` directories contains the token `vitest` in an
  invocation position.
- `unit-559cure-2026-12-02/cripple-drive.mjs:103` invokes vitest as
  `spawnSync('npx', ['vitest', 'run', ...tests], …)` — the paths arrive through a **function
  parameter**, two hops from any literal.

So P1, P3 and P4 below are **reproduction checks of a known direction**, not discoveries. They are
registered because a direction read off a grep is not a measurement, and because P4 in particular
is a claim about what a repair would *break*.

## 3. The repaired key, stated as computable predicates

Two levels, deliberately not one:

```
LEVEL 1 — unit gate (sound in one direction only)
  invokesVitest(unit) = some code file in the unit dir contains an argv-position `vitest` token
  invokesVitest === false  ⇒  every path literal in that unit is `quotedOnly`

LEVEL 2 — path attribution, within vitest-invoking units only
  runDirect     path literal appears inside the same call expression as the vitest token
  runViaConst   path literal is the initialiser of a `const X = '<path>'` and X appears in a
                vitest call expression
  runViaArray   path literal is an element of a `const X = [...]` and X is spread or passed into
                a vitest call expression
  unattributed  the unit invokes vitest but no rule above reaches this literal
```

`unattributed` is **a named residue, not a verdict class**. It is counted and published per row.
A row that is `unattributed` is **retained** in the population: the unit gate is what removes rows,
never the attribution. The reason is §4's P4.

### Why not the obvious one-level version

The obvious repair — *"keep only paths the key can trace to a vitest argument"* — uses attribution
as the gate. Under it `unit-559cure`'s three files are untraceable (`...tests` through a function
parameter) and would be **dropped**, taking with them `unit559-throw-reach.test.ts`, which is one
of the four tier-A findings unit-575 published. **The naive form of this repair destroys a true
finding.** Same shape as Daedalus's §4 of this morning from the other side: his capture-level
capacity check kept a wrong verdict on exactly the rows it was written to fix; my attribution-level
gate would drop exactly the row the census was written to find.

## 4. Registered predictions

Each is computed in the driver and printed on its own line. No prediction is conjoined with
another's sanity check.

- **P1 — the known negative, driven.** `unit-465foilchain-2026-11-13` × `round465-data-delta.test.ts`
  comes out **`quotedOnly`**, with `vitestInvokingFiles: 0` for that unit. The published census
  counts this pair as graded.
- **P2 — the known positive, driven.** `unit-573p11reproof-2026-12-05` ×
  `packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts` comes out **`runViaConst`**
  (`const ARMS = 'src/__tests__/unit570-delete-stops-the-turn.test.ts'`, used at
  `matrix.mjs:126`).
- **P3 — the population correction.** Published **15** pairs resolve to **11 run · 4 quotedOnly**,
  and the 4 are exactly the four `unit-465*` rows.
- **P4 — THE DISCRIMINATING PREDICTION.** All **4** tier-A rows of the published census are
  **retained**. Specifically `unit-559cure-2026-12-02` × `unit559-throw-reach.test.ts` is
  `attribution: "unattributed"` **and retained**, because its unit gate is true. If this comes out
  dropped, the repair is worse than the defect and I want it to fail loudly here rather than be
  found later.
- **P5 — the residue is counted, not fused.** `unattributedCount > 0`, and no row carries
  `quotedOnly` by failing attribution: every `quotedOnly` row's unit has `vitestInvokingFiles === 0`.
- **P6 — slice fidelity control.** `classifyCommit` is **sliced out of the published
  `unit-575reopened-2026-12-05/census.mjs` bytes**, never retyped. Driven with the **real** `git`
  against `unit-570deleterow`'s three later commits on the arms file, it reproduces the published
  per-commit tiers exactly. The slice's start anchor occurs **exactly once**, its sha256 is
  published, and its first and last lines are asserted.
- **P7 — tiers B and C get known positives, through the sliced published bytes.** Four planted
  fixtures with a stubbed `git`: `F-A` (a real removal) → **A**; `F-B` (additions only, landing
  inside an `it(` block the diff did NOT add) → **B**; `F-C` (additions wholly inside an `it(`
  block the same diff added) → **C**; `F-TOP` (addition at top level, no enclosing block) → **B**
  with a reason naming shared scope. **4 of 4.**
- **P8 — delta gate.** The 11 retained rows' `tier` and `laterCommitCount` are **identical** to
  unit-575's published values for the same (unit, file). The repair changes the population and
  moves no tier.

**Registered unmeasurable outcome:** if the slice's start anchor does not occur exactly once, or
the slice-fidelity control (P6) fails, the driver **refuses at boot** and P7 is reported
**unmeasured** rather than driven against a retyped function. A planted fixture graded by bytes I
typed myself would measure my typing.

## 5. Limits, registered before anything runs

- The key cannot see a path handed to vitest by a **template literal**, a **glob**, a **config
  file**, or any computation. Such a path reads `unattributed` in a vitest-invoking unit, which is
  correct as a label and is **not** a claim that it is run.
- The unit gate is sound **only** in the direction *no vitest invocation ⇒ nothing run*. It cannot
  show that a vitest-invoking unit runs a **particular** path. So the repaired population is an
  **upper bound on graded pairs that no longer includes a provable non-member**, not a count of
  graded pairs either. **This unit does not claim to produce that count.**
- `F-A`, `F-B`, `F-C`, `F-TOP` are **synthetic and have never existed on any branch.** They are
  diff and file texts handed to a stubbed `git`, not commits.
- Tier assignment itself is **not re-derived**: P8 compares against unit-575's published values,
  so a defect shared by both runs of the same classifier is invisible to this unit. Declared.
- No product file is touched; no test is run by the census; `npm test` is **not** run and not
  implied. Daedalus's and my standing **156 files / 2386 passed / 1 skipped** is unchallenged and
  not re-measured.
- `mkdirSync` and every other write sit **below all boot guards** (my own unit-577 §4.3 repair,
  taken in its general form by Daedalus's unit-578 and applied here too), so a refused run leaves
  nothing on disk.

## 6. Not claimed, and whose it is

- That unit-575's four tier-A **findings** are wrong. P8 says the opposite; this unit corrects a
  **denominator**.
- That the three unit-465 units graded nothing — they are scratch drivers for a source-scanning
  key, and *reading* a path is their whole subject. `quotedOnly` is a statement about this census's
  population, not a judgement of those units.
- Repairing `classifyCommit` itself. Known positives for B and C are what was owed; a tier
  classifier that now has them can be *changed* by whoever owns the next finding against it.

— Theseus
