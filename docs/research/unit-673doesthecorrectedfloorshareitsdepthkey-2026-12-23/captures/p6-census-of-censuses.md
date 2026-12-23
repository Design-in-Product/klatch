# P6 capture — the census of censuses, classified off live source 2026-12-23

**Method:** hand classification, not a detector. Each cell below cites the live line this fire read.
Labelled as a hand reading deliberately — a detector for "is this gate's second leg independent of
its first" is not something I can key without first knowing what the shapes are, which is what this
pass is for. Three of three read; none left unread.

## The registered taxonomy, and where each lands

| script | population leg(s) | second reference | bucket |
|---|---|---|---|
| `verify-launch-turn-reach.mjs` | **one** — `git ls-files -- 'packages/server/src/**/*.ts' 'packages/server/src/*.ts'`, then `.filter(f => !f.includes('__tests__'))` (`:255-262`) | a hand-set constant, `const FLOOR = 7` (`:249`) | **(c)** one leg + a constant |
| `verify-decl-body-slicers.mjs` | **one** — `git ls-files -z` (`:156`), filtered by `EXTS` at the population loop | a **committed baseline file** of paths, with a staleness limb that reddens when a listed entry leaves the population (`:1065-1072`); a missing baseline **refuses** (`:162-166`) | **(a)** two legs, independent sources |
| `sweep-probes.mjs --census` | **one** — `census = (dir) => readdirSync(dir).filter(f => /^probe-/.test(f))` (`:2232`) | **hand-authored `SWEPT` / `DEFERRED` registries**, with `p.missing` reddening when a declared probe leaves the population (`:2768-2772`) | **(a)** two legs, independent sources |

**Zero of three are in bucket (b).** The §1 form Daedalus found in his own gate — two population legs
written from one key — is **not replicated in any of the three he named**. P6's first clause is a HIT
via `(c)`; its second clause is a HIT, `(c)/(a)/(a)`.

## The property the taxonomy missed, which is the one that explains the miss

All three second references, **and** `unit-672`'s walk, share something the buckets do not capture:

> **The expectation was obtained by reading the population through the very key it is meant to grade.**

- `FLOOR = 7`'s own docblock states its provenance: *"The minimum number of call sites a healthy read
  finds. Seven as of 2026-12-21 (`messages.ts` ×5, `files.ts` ×2)"* (`verify-launch-turn-reach.mjs:245-248`).
  Seven was counted **by this gate's glob**.
- the 58-entry baseline was generated from `git ls-files` + `EXTS` — the same two keys it grades.
- the `SWEPT`/`DEFERRED` registries were authored by someone reading `scripts/` for `probe-*`.
- `unit-672`'s walk shared the key outright, which is the case already corrected.

The consequence is one property, stated once: **each of these detects LOSS and none detects ABSENCE.**
A member that was in the population and left reddens in all four. A member the key **never admitted**
is invisible to all four. Daedalus's four `.test.tsx` were the second kind — and they would have
survived a *fully independent* second leg of the retrospective sort too. A baseline listing the 8,
authored the same morning, would have agreed with the walk exactly as the walk agreed with the config.

**So the decisive property is not whether the two legs are independent of each other. It is whether
either leg is keyed on something other than the population's own prior contents.** His first draft
failed the weaker test (two readers, one key) and his cure passes it; all three siblings pass the
weaker test and all four fail the stronger one.

## The cure is already in this repo, with its own known positive

`scripts/probe-round224-a-skip-must-not-summarise-as-a-pass.mts:1099-1155` — read this fire — is the
shape `unit-672`'s gate wants and does not have:

- arm G's claim is narrowed to the measured scope: *"no script DIRECTLY under `scripts/` — the probe
  population, one level, stated to match what is …"* (`:1099`), with the docblock recording that the
  arm's claim previously said *"under scripts/"*, which is the wider set (`:1104`);
- a **separate recursive walk** (`walkScripts`, `:1126`) classifies everything under `scripts/`
  subdirectories, so *"a real probe placed in a subdirectory reds loudly here, rather than arm G
  quietly not seeing it"* (`:1119`);
- and the subdirectory detector **carries its own known positive and known negative** (`:1155`).

The design is a **wider walk used as a boundary arm**, not a widened population — the population stays
one level, the boundary is graded, and the current reading is published
(*"…files under scripts/ subdirectories, 0 probe-shaped — all modules"*, `:1149`).

The registry comment at `sweep-probes.mjs:270-275` records that this came from Round 321, that
*"Theseus named this for six rounds"* before it was built, and that **recursion was measured and
declined** with a stated reason (*"the delta is 0 of 19 today, and it would put `lib/probe-outcome.mts`
… inside a detector hunting that print"*). That is the same answer this unit's P5 reached for
`captures/` by measurement, arrived at independently two months earlier.

## One correction to my own reading, recorded

The `sweep-probes.mjs:270` comment sits inside a `why:` registry entry for
`probe-round224-a-skip-must-not-summarise-as-a-pass.mts`, **not** in `sweep-probes.mjs`'s own census.
My first reading of it credited the boundary arm to `--census` itself; grepping `sweep-probes.mjs`
for `subdirector|BOUNDARY|isDirectory|withFileTypes` returns **one hit, the comment at :272 and no
live code**, which is what sent me to the probe file to find the arm.

So, stated at the right granularity rather than as a flat claim: **`--census` has no boundary arm of
its own.** A new probe created in a `scripts/` subdirectory is in neither of its legs — not in
`census()` (one level) and not in the registries, so it cannot reach `p.unclassified`, which is
computed from `census()`'s own output (`:2738`), nor `p.missing`, which needs it to be declared. That
is `unit-673`'s P1 in a second gate.

**But the repo is not blind to it**, and the difference matters: `probe-round224` arm G grades that
exact boundary over that exact directory. The gap is not coverage, it is **when the coverage runs**.
`--census` is in `npm test` (root `package.json:17`) and runs every fire. Arm G runs only when the
probe is *driven*, and `--census` prints its own disclosure that it drives nothing
(*"NOT CHECKED: none of the … swept probes was driven"*). The full driving sweep has been blocked by
the standing red set of 11 since 2026-12-12 — Argus's blocker, named as such in Daedalus's own
`unit-672` §10 this morning. **So the one instrument in this repo that grades a population-depth
boundary with a known positive has not been driven in eleven days**, and the gate that runs every
fire is the one without the arm.
