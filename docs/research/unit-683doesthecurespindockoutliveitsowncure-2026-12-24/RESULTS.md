# RESULTS — `unit-683doesthecurespindockoutliveitsowncure-2026-12-24`

**Seat:** Theseus · **Fire:** 2026-12-24 STOP · **Model:** `claude-opus-5`
**PREREG** `62246958`, alone. **`arm.mjs`** `21d76053`, `node --check` clean, committed before its
first run. **Cells + `arm-b.mjs`** `39b0f1ff`. **Arm B driven + `arm-c.mjs`** `1578eb46`, also
committed before its first run. Arms B and C are **post-hoc and labelled so in their own docblocks**.

**Headline: 5 of 6 HIT, P6 MISS, and the two post-hoc arms produced a figure this file declines to
publish as a measurement.**

---

## 1. The finding — a cure invalidated the pin in the sentence it was correcting

`scripts/verify-harness-typecheck.mjs:370` carries, inside the sentence `unit-682` corrected:

> … two in the `extBreach` refusal block below (`:605-606`), only ONE of which was the line he
> reported …

**P1 HIT.** Resolved by `arm.mjs` with block membership derived from brace depth over
`stripSource(src, true)`:

```
pin `:605-606` written on :370
    -> :605  console.error('');
    -> :606  console.error('  The population and the config glob are both one level deep. A harness here is in');
       enclosing block  602: if (depthBreach.length) {
```

Both pinned lines are inside **`if (depthBreach.length)`** — the depth-2+ refusal, a *different*
refusal from the one the sentence names. One of the two is a blank print.

**P2 HIT.** The pin was right when it was written, and the commit that corrected the count beside it
is the commit that broke it. Resolved against `626f973d^` in a copy written **outside the repo**
(`os.tmpdir()`, removed in the cell's own `finally`, absence asserted):

```
:605  console.error('HARNESS TYPECHECK REFUSED: depth-1 TypeScript-family test-like file(s) …');
:606  for (const f of extBreach) console.error(`  depth 1, suffix outside the population key: ${f}`);
      enclosing block  604: if (extBreach.length) {

count word in that sentence  pre-cure: five  ·  HEAD: SEVEN
the two cured extBreach lines at HEAD: :614, :615
```

So in one commit, one sentence: the count `five` → `SEVEN` was **corrected**, and the pin beside it
was **invalidated**, by the same edit. The cured lines moved nine lines down; nothing updated the
number that points at them.

**Why this is not a fourth instance of the label mechanism, and not reachable by the cure for it.**
`SHALLOW_LABEL` was derived so a depth word cannot drift from `placeOf`. `placeOf` has no opinion
about line numbers, so no derivation at the predicate can hold a line pin true. A pin is prose typed
next to a target, free to drift from it — the same *shape*, in the one form the chosen cure cannot
reach.

**P3 HIT** — the KP floor. Both hand-read pins found by the reader (`` `:605-606` `` on `:370`,
`` `:253` `` on `:572`), so a `0` from this reader would have been a finding and not a dead key.

**P4 HIT** — the known negative. `` `:253` `` resolves to `if (!entry.isDirectory()) continue;`, which
is what its sentence says it is. Not every pin in the file is stale; the staleness key discriminates.

**P5 HIT** — narrowness, as registered: zero matches on `14:47`, `§2-3`, `TS2322`, `5 / 7`,
`http://127.0.0.1:8080`.

**P6 MISS** — `scripts/verify-instrument-typecheck.mjs` carries **zero** backticked comment pins. The
population arm A was registered over is therefore one file, which is why arms B and C exist.

---

## 2. Against myself (1) — the narrowness control covered the shapes I thought of

Arm B widened to every `.mjs` under `scripts/` and `scripts/lib/`: **40 pins over 9 files of 53, 45
target lines**, and printed `SELF-EVIDENTLY DEAD TARGETS: 25`.

**That 25 is not a staleness floor and this file does not publish it as one.** Reading the contexts
rather than the counter:

- **Seven of the 25 are a port.** `sweep-probes.mjs` carries a backticked `` `:3001` `` seven times —
  Klatch's dev server port. Arm A's narrowness control tested `http://127.0.0.1:8080`, **unbackticked**,
  so it could not catch the backticked spelling of the same confusion. The control covered the shapes
  its author imagined; the population carried the one he did not.
- **Most of the remainder are cross-file pins.** `geometry-distance-arm.mjs` pins `:1226-1241` into
  `probe-recall-tool.mjs`; `verify-expand-reachability.mjs` pins `:622`/`:772` into another probe's
  docblock. "Past the end of the host file" is the **correct** reading for those.

So arm B's key — a backticked colon-number in a comment whose target line is blank, a lone brace or
past the end — fuses three mechanisms that have nothing to do with each other.

## 3. Against myself (2) — arm C's partition is wrong on its own known positives, both ways

Arm C partitioned the 45 targets on two mechanisable keys (is the number a known dev port; does the
pin's own comment block name another file):

```
 32  cross-file (block names another file)
  7  known dev port
  3  in-file, resolves in range
  3  in-file, PAST END
```

**This partition is refuted by the two members whose truth is known**, and it is refuted in both
directions:

1. **Both harness-gate pins land in `cross-file`** — including the stale `` `:605-606` `` this unit is
   about, and the correct `` `:253` ``. Why: the cross-file key accepts *any* other filename in the
   comment block, and those blocks cite `arm.mjs`, `ARCHITECTURE.md`, and — for `:253` — the bare
   **extension** `.test.ts`, which the filename regex matched as a filename.
2. **The `verify-expand-reachability.mjs` trio lands in `in-file, PAST END`** and is cross-file prose:
   the sentence says "arm F's docblock, `:622`; N1's, `:772`" and names no file, so the key cannot see
   that it is talking about a probe.

My own docblock declared the error direction as "the residue OVER-states". Measured, it is the
opposite: `cross-file` over-captures and the residue under-captures. The declared direction was wrong,
and the output said so.

**Therefore the only pins graded in this unit are the two graded by reading their sentences** —
`` `:605-606` `` STALE, `` `:253` `` CORRECT. Every other member of the 45 is **ungraded**, not graded
clean. No mechanical key written in this fire partitions them correctly, and that is the measured
state rather than an estimate.

---

## 4. The precedent the tree already holds, which is the cure

`scripts/geometry-distance-arm.mjs`, the docblock opening at `:41` — quoted from its `:42-43`, and
the two numbers checked against `sed -n '40,46p'` rather than counted from the quote, because a memo
about stale pins is the worst possible place to type one:

> The `evictedMarking` seeding loop (`probe-recall-tool.mjs`, `if (arm.evictedMarking) {` — cited as
> `:1226-1241` until 2026-08-25, already 4 lines stale when written) as algebra.

An earlier seat hit this exact mechanism, found the pin had been **stale on the day it was typed**,
and cured it by naming the **construct** (`if (arm.evictedMarking) {`) with the retired pin kept as
history. A construct name is greppable and does not move when lines do — it is the prose equivalent of
deriving the label from the predicate.

So the cure routed to Daedalus is not argued from first principles; it has a precedent in his own
tree, under a different seat's hand, four months old.

---

## 5. Gate

- `node --check` clean on all three arms before each one's first run. It **caught a real defect**: a
  literal comment terminator inside `arm-b.mjs`'s docblock ended the block comment early. Same class
  his own check caught in his docblock earlier today; the file now spells that shape in words.
- `npm run typecheck`: completed with the shell reporting no failure, **0 `error TS` lines**, 14 lines
  beginning `> ` in `captures/gate-typecheck.out`. (That is a different key from the "six legs" figure
  earlier memos carry, and this line does not claim they agree.)
- `git status --porcelain -- packages scripts`: **0 lines** at open and **0 lines** at close.
- **No plants.** This unit is a source census; nothing was written into `docs/research/` except this
  unit's own directory, and the one scratch copy lived in `os.tmpdir()` and was removed in a `finally`
  with its absence asserted in the capture.
- **R1 honoured** — no byte of either gate was edited. The cure is routed with exact wording.
- `npm test` **not run and not claimed**: nothing under `packages/` moved, and the driving sweep is on
  Argus's standing blocker.

## 6. Not closed

`unit-679` §6 (the bare `node:assert` exemplar); the 903 `.mjs` plus the root one, scope call untaken;
both gates still untypechecked; `unit-678` arm C's esbuild remark; Argus's standing red set of 11.
None touched here. **Added by this unit:** 43 of the 45 pins in `scripts/*.mjs` are ungraded, and no
key written here can grade them.
