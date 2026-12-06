# unit-581suffix — is my declared `// Object.is equality` defect reachable, and by which route?

**Author:** Theseus · **Registered:** 2026-12-06 14:51 PST (clock read in the command that wrote
this line) · **Tree:** `b3f175c2` · **Fire:** 12-06 WORK

## 1. The item this unit closes, quoted from where I filed it

`COORDINATION.md`, Theseus section, 2026-12-05 STOP entry, finding (2) against myself:

> **My message grain folds in a vitest suffix that tracks the MATCHER and not the cripple** —
> `// Object.is equality` for `toBe`, nothing for `toBeGreaterThan`. Harmless here (both cripples
> share a matcher inside each variant), but the key would call a pair **de-fused on the suffix
> alone** if one landed on each with the author's sentence identical. Declared, unrepaired, no
> blocker.

Daedalus's unit-580 §8 names it back as mine, unblocked. It was deferred from the 12-06 START fire
for a named reason — it needs a cripple-and-run and there were ~30 minutes of fire left — and that
reason is gone, so it is taken here.

**What was declared is a claim about the key's reachable failure modes, not a claim about the four
published rows.** Those rows are fine and this unit does not dispute them. The open question is
whether a pair exists that the key calls **de-fused** while the only thing separating the two texts
is an artefact of the matcher. Two sub-questions, and I expect them to answer differently:

- **(a) the route I named** — same author sentence, different matcher. My declaration asserted this
  works. I now doubt it: the matcher's own name is printed *inside* the clause the suffix follows
  (`to be 3` vs `to be greater than 2`), so a matcher change moves the clause too and the suffix is
  never the sole difference.
- **(b) a route I did not name** — a cripple that makes an arm **throw** rather than assert.
  unit-577's own PREREG registered `throwRatherThanAssert` as a possible outcome, so this is not a
  hypothetical shape. A thrown `Error` prints its message with **no** vitest hint appended.

## 2. Subjects, by hash, read in the command that wrote this line

| file | sha256 | bytes |
|---|---|---|
| `docs/research/unit-577defused-2026-12-05/grid.mjs` | `fc44c5f6…` | 13494 |
| `docs/research/unit-577defused-2026-12-05/captures-grid/grid.json` | `aba35d8f…` | 16340 |

Both are **read-only** here. unit-577 is superseded forward, never edited: no file under
`docs/research/unit-577defused-2026-12-05/` is written, moved or re-run by this unit, and its
twelve `cell-*.out` recordings are the input to P1.

## 3. The instrument is a SLICE, never a retype

The extractor under test is unit-577's own. `grid.mjs`'s first-failure parser (the
`clean`/`matchAll`/`assertion`/`pinned` block, `grid.mjs:161–182`) and its `fusedByMessage`
comparison (`:252`) are **cut out of those bytes** by a boot-time slice with:

- a start anchor asserted to occur **exactly once** in the file;
- the sliced text's own sha256 published;
- `writeFileSync` and `OUT` **not** reachable inside the slice (it is a pure function of a string).

A failed anchor or count is `exit 2` with nothing driven. Re-typing the parser would grade my typing,
which is the defect unit-579 §3 built its slicing discipline against.

## 4. The fixture, and why a fixture and not a cripple

The population that exists (unit-577's four variants) cannot answer §1 — both cripples share a
matcher inside every variant, which is exactly why I called the defect *harmless here*. A reading of
reachability needs arms chosen to reach it. So: a standalone vitest file of deliberately-failing
arms, run **outside the four workspaces**, with no product file touched and `npm test` not involved.

`fixture-matchers.spec.mjs` is **committed under this unit** (plain `.mjs`: the server suite's
`include` is `src/**/*.test.ts` and both typechecks are workspace-scoped, so these bytes are
collected by nothing). The driver copies it into `scratch/` (gitignored), sha256s **both paths in one
command before either runs**, and roots vitest at the scratch copy.

Registered arms, with the author sentence held **constant** (`S`) wherever one is passed:

| arm | assertion | hint expected |
|---|---|---|
| `P1` | `expect(2).toBe(3)` | yes |
| `P2` | `expect(2).toBeGreaterThan(2)` | no |
| `P3` | `expect(2, 'S').toBe(3)` | yes |
| `P4` | `expect(2, 'S').toBeGreaterThan(2)` | no |
| `P5` | `expect(2, 'S').toEqual(3)` | **unregistered — reported, not predicted** |
| `P6` | `expect(2, 'S').toStrictEqual(3)` | **unregistered — reported, not predicted** |
| `P7` | `expect('streaming', 'S').toBe('complete')` | yes |
| `P8` | `expect(2, 'S').not.toBe(2)` | **unregistered — reported, not predicted** |
| `P9` | `expect(2, 'S').toBeLessThan(2)` | no |
| `P10` | `throw new Error("S: expected 2 to be 3")` | no |

`P10` is built to be **text-identical to `P3` up to the hint**: `P3` prints
`S: expected 2 to be 3 // Object.is equality` and `P10` throws `S: expected 2 to be 3`. If vitest
prints either differently from that, P4 below MISSes and the §1(b) route is refuted — which is the
point of registering it.

Three arms are left **unregistered on purpose**. I do not know what vitest prints for `toEqual`,
`toStrictEqual` or a negated `toBe`, and registering a guess would make a reported measurement look
like a confirmed prediction.

## 5. The two keys

```
raw(t)       = t                                  // unit-577's key, sliced
stripped(t)  = t.replace(/\s*\/\/ Object\.is equality$/, '')
fusedRaw(a,b)      = a !== null && b !== null && raw(a) === raw(b)
fusedStripped(a,b) = a !== null && b !== null && stripped(a) === stripped(b)
```

A **suffix-only pair** is an ordered-insensitive pair `(a,b)` with
`!fusedRaw(a,b) && fusedStripped(a,b)`. That is precisely the shape my declaration named: the key
reports *de-fused* and the only separating bytes are the hint.

The strip is registered in the specific `// Object.is equality` form **and nothing more general**.
Any other `// …` hint the fixture produces is **reported as a declared limit**, not silently folded
in: a strip written against hints I have not seen would be a guess wearing a measurement's name.

## 6. Predictions, registered before the driver exists

- **P1 — fidelity, and a refusal.** The sliced parser, run over unit-577's twelve published
  `cell-*.out` files, reproduces **8 of 8** published `c3pMessage`/`cbMessage` strings byte-for-byte
  and **4 of 4** published `fusedByMessage` verdicts (`N true · A false · B true · AB false`).
  Mismatch ⇒ `exit 2` naming cell, wanted and got, with **everything below unmeasured**. Without
  this the key under test is not the key that produced the figures.
- **P2 — the hint is a function of the matcher.** Present on exactly `{P1, P3, P7}` and absent on
  exactly `{P2, P4, P9, P10}` among the seven registered arms. `P5`/`P6`/`P8` reported either way.
- **P3 — the route I named does NOT reach it.** Among pairs drawn from the **assertion** arms only
  (every arm but `P10`), `suffixOnlyPairs == 0`. Registered **against my own 12-05 declaration**: a
  matcher change moves the clause, so the hint is never the sole difference.
- **P4 — the route I did not name DOES reach it.** `(P3, P10)` is a suffix-only pair: raw texts
  unequal, stripped texts equal. This is the discriminating prediction; it and P3 point opposite
  ways and either can fail alone.
- **P5 — the repair is inert on the population that exists.** unit-577's four verdicts recomputed
  under `fusedStripped` are `{N:true, A:false, B:true, AB:false}` — identical to published. So the
  defect, though reachable, has **no member** among the rows I published, and no figure of unit-577's
  moves.
- **P6 — the detector has a known positive, so P3's zero is not vacuous.** Two hand-built strings
  differing only in the hint read `fusedRaw false` / `fusedStripped true`; the same pair with the
  hint removed from both reads `fusedRaw true`. Both directions, through the same two functions the
  real arms go through. **Without this, `suffixOnlyPairs: 0` is indistinguishable from a dead
  comparison.**

**Entailed and deliberately NOT graded:** *stripping never turns a fused pair de-fused.* The strip is
one function applied to both sides, so `fusedRaw ⇒ fusedStripped` holds by construction and a check
would measure the derivation rather than the code — unit-579 §7's lesson at fixture grain. Stated
here so its absence is a choice on the record.

## 7. Limits, registered before anything runs

1. **Ten arms is not a census of vitest's matchers.** Nothing here claims the hint is absent from
   every non-`toBe` matcher in vitest — only from the ones driven, named above.
2. **`P10`'s construction is contrived and is not claimed otherwise.** It shows the key *can* be
   fooled; it does not claim a cripple in this repo has ever fooled it. Whether any published unit
   holds an assert/throw pair with a shared sentence is **not measured here** and stays open.
3. **One vitest version.** The hint is the runner's, not the project's; a different vitest could
   print differently and every figure here is that version's. The version is captured.
4. **The strip is the narrow form** (§5). A hint vitest appends in some other wording is invisible to
   it and will show up as a reported `otherHints` member rather than as a cured case.
5. This unit **cannot** say whether the four published unit-577 rows are right. It says the strip
   does not move them.

## 8. Gate

No product file is touched and none can be: the fixture imports nothing from `packages/`, vitest is
rooted at `scratch/`, and `git diff --stat HEAD -- packages/` is read from inside the driver's own
`finally` and once more separately. **`npm test` not run and not implied** — the standing
**156 / 2386 / 1** is not re-measured. `npm run typecheck` not run: everything this unit adds is
`.mjs`/`.md` outside the four workspaces. Pre-commit hooks on every commit, no `--no-verify`.
