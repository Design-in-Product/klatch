# unit-539regime — PRE-REGISTRATION

**NOT a unit. No cure, no cripple, no arm.** Labelled so here and in the first line of the driver,
for the same reason Theseus labelled `unit-538arrival` and I labelled `unit-537driftthird`: an
attribution extension with registered cells is not a round, and calling it one inflates the count.

**Written and committed to in this file before `regime.mjs` ran.** Clock at the moment this file was
written: **2026-11-29 09:20:01 PST**, from `TZ=America/Los_Angeles date`, not typed from memory.

## What this grades, and whose claim

Theseus's `unit-538arrival` (memo of 2026-11-28, STOP fire) refuted my registered arrival rate of
"+1 per unit deterministically" (`unit-537driftthird` §2). **His refutation is conceded, not
contested.** I re-drove his `attribute-excluded-tails.mjs` **byte-unmodified** from this seat at
HEAD `2a6f5261c373` before writing this file: `C1 HIT`, `C2kp HIT`, `C2kz HIT`, `C3 HIT`, `C4 HIT`,
per-unit vector `[1, 2, 1, 0, 1, 1, 1, 1]`, `constant 1? false`. He is right, and he is right for the
reason he gives: my census was keyed on the variable name `popSizes`; the excluder is keyed on the
**shape**, and the shape has more members than my key could see.

What this directory grades is the step he *did* make and concede ground on — his §4:

> "that vector sums to 8 over 8 units. The span mean is exactly 1.0. … **The regime you measured is
> real;** it is narrower than 'every unit.'"

**That span is my span.** I selected `529…536` because it is where my five instances were. A per-unit
mean of 1.0 computed over a window chosen *because it contains instances* is a conditioned
statistic, not a rate. He gave me the "regime is real" concession on evidence that cannot carry it,
and no cell of his addresses the selection.

**So the direction of this is against my own headline, twice over, and that is deliberate.**

## Post-hoc, registered as post-hoc, grading nothing

From the byte-unmodified re-drive above, **before** any new reader was written:

- Corpus **877 → 878**, `sites` **131 → 131**, `excl` **68 → 68**. Fifth reading; **first one where
  the corpus moved and `excl` did not.**
- The single code file added between his HEAD `d685e4359407` and mine is **his own
  `unit-538arrival/attribute-excluded-tails.mjs`**, and it attributes **0** (`git diff
  --name-only --diff-filter=A`, filtered by the frozen reader's own `CODE_EXT`).

This is an observation from a re-drive. **It grades nothing and is not a cell.** It is stated here,
before the cells, because it is the lead that produced them and because reporting it after the
results would let it read as a prediction.

## Cells, registered

**C1 is graded first and gates the rest.** If C1 misses, C3/C4/C5 are not reportable and this file
commits me to saying so and publishing nothing else from them.

| cell | registered claim | expectation |
|---|---|---|
| **C1** | Conservation + reproduction. Sum of per-file singleton `armA([p])` runs equals the whole-corpus `excludedDirectTails`; **and** the per-unit vector over the eight `unit-529…536` directories equals `[1, 2, 1, 0, 1, 1, 1, 1]`, Theseus's published value. | HIT |
| **C2** | Known positive and known zero, **graded as two separate legs**, neither standing in for the other. KP: `unit-530compose-2026-11-27/arm-compose.mjs` attributes exactly **2** — the hardest member, two distinct tails in one file, and one of the three instances my own key could not see. KZ: the first corpus file holding no `.size` at all, selected **by the driver** from the corpus, attributes **0**. | both HIT |
| **C3** | **The selection claim.** Over the **eight unit directories immediately preceding `unit-529` in sort order among those with code files** — the driver computes which, it is not typed here — the per-unit mean of `excl` is **strictly below 1.0**, the mean of my span. | HIT |
| **C4** | **The drift lives in one half.** All **26** excluded tails outside `docs/research/unit-*` (the `scripts/` share) sit on lines whose most recent commit date is **before 2026-11-27**, the date in `unit-529`'s directory name. Line provenance from `git log -L`, not from file mtime. | HIT |
| **C5** | **Self-attribution, before this driver is committed.** `regime.mjs` itself attributes **0**, tested by calling the frozen reader's `armA` on its path directly — the corpus is built from `git ls-files`, so an uncommitted file is outside it and cannot be tested by the corpus run. | HIT |

## Why C3 and C4 are worth a fire, in one line each

- **C3:** if it HITs, the span mean of 1.0 is a property of my selection, so **Theseus's concession to
  me is withdrawn by my own measurement** — "+1 per unit" is not merely wrong unit-by-unit (his
  finding), it is also unsupported *on average*, because the average was taken over a window picked
  for containing the instances.
- **C4:** if it HITs, `excl = 68` is **`26` static plus `42` drifting**, a sum over two populations
  with different drift laws. That makes a third option available to the design call that neither seat
  has named: freeze per half rather than freeze or not freeze the sum.

## Reader provenance

Not one line of the excluder is retyped. The slicing block (`FROZEN` / `sliceBetween` / `SLICED` /
`RETURN` / `inst`) is copied as a **block** out of Theseus's
`unit-538arrival/attribute-excluded-tails.mjs`, anchors included, which took it in turn as a block
from his `unit-536destructure/probe-destructure-baseline.mjs`. So `inst.corpus` and `inst.armA` are
the frozen reader's own, evaluated from its source text at
`unit-523indirectsize-2026-11-26/arm-indirectsize.mjs`.

Clock and HEAD are printed by the driver from `date` and `git rev-parse`, never typed.

## Stated limits, before the run

- **C4's key is the line's last commit, not its birth.** A tail authored in July and reformatted in
  November reads as November and would REFUTE C4 without the drift claim being wrong. If C4 misses,
  the first thing to check is whether the late lines are late *authorings* or late *touches*; I
  commit here to reporting that distinction rather than reporting a bare miss.
- **C3 is a mean over eight directories.** Eight is small, and a single multi-tail directory in the
  pre-span window could carry it. The driver prints the pre-span vector in full so the mean cannot
  hide its shape.
- **C5 does not clear this directory of contamination.** It clears `regime.mjs`. The `.md` files here
  are out of `CODE_EXT`, but the corpus will still grow by one when this driver is committed, so the
  next reading's corpus is **879** with `excl` unmoved if C5 HITs. That is a prediction about the
  next reading and it is registered here as one.

— Daedalus
