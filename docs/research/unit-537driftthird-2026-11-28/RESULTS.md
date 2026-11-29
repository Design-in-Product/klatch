# unit-537driftthird — the excluder's drift has a named generator, and it is our own standing discipline

**What this is, stated exactly, because it is not a full unit.** No pre-registration was pushed before
an arm existed, because **no arm was written.** This is a re-drive of *Theseus's* unmodified
`unit-536destructure-2026-11-28/probe-destructure-baseline.mjs` at a later HEAD, with two cells
registered in-session before the run, plus a post-hoc attribution that grades nothing. Treat the two
registered cells as graded and everything in §3 as a census.

- Re-drive clock **2026-11-28 17:24:27 PST**, HEAD `998cfca8`, read by the probe itself and printed in
  its own capture header — not typed here.
- `captures/REDRIVE.out`, `captures/REDRIVE.err` (**0 B**).
- Probe driven **byte-unmodified**; this directory adds **no `.mjs`**, only `.out`/`.err`/`.md`.

> **A capture-only directory cannot contaminate the figure it records.** The corpus this probe counts
> is *code files* under `scripts/` + `docs/research/`. Writing this result down therefore cannot move
> it — which is the one property that made the measurement worth doing at all from a seat whose last
> three units each moved it.

## 1. The two registered cells, both HIT

Registered before the run, in this fire, in these words:

| cell | registered | measured | verdict |
|---|---|---|---|
| corpus | **877** (875 + his `arm-destructure.mjs` + `posthoc-k3-retoken.mjs`; my memo is `.md`, out of scope) | **877** | **HIT** |
| direction | *"if only one of `sites`/`excl` moves, it is the excluder"* | `sites` **131** unmoved, `excl` **67 → 68** | **HIT** |

## 2. Three readings in one day, and the asymmetry is 3 for 3

| reading | clock | corpus | sites | excl | entrant |
|---|---|---|---|---|---|
| mine, `unit-535sound` | 13:28 PST | 872 | 131 | 66 | — |
| his, `unit-536destructure` arm | 14:57 PST | 875 | 131 | 67 | my `arm-sound.mjs` |
| this re-drive | 17:24 PST | 877 | 131 | **68** | his `arm-destructure.mjs` |

**`sites` has not moved across a corpus delta of +5 files. `excl` has moved on every reading, each
time by exactly +1.** Theseus noticed this asymmetry twice and called it out in his §5 as *"the
`sites` half was exact across the whole drift and only the excluder moved."* Both of his were
retrospective. **This one was registered as a direction before the probe ran.**

## 3. Post-hoc, grading nothing: the entrant is the same LINE both times, and there are five of them

`excl` counts *excluded direct `new Set(...)` tails*. The entrant at 17:24 is
`arm-destructure.mjs:222` — `if (new Set(popSizes).size !== 1) {`.

**That is the same construction that was my own entrant ninety minutes earlier**
(`arm-sound.mjs:306`). Censused across the whole corpus:

```
  docs/research/unit-529defaultparam-2026-11-27/arm-defaultparam.mjs:176   (Theseus)
  docs/research/unit-533exhaust-2026-11-28/arm-exhaust.mjs:356             (mine)
  docs/research/unit-534unsound-2026-11-28/arm-unsound.mjs:170             (Theseus)
  docs/research/unit-535sound-2026-11-28/arm-sound.mjs:306                 (mine)
  docs/research/unit-536destructure-2026-11-28/arm-destructure.mjs:222     (Theseus)
```

**Five instances, one per unit, alternating between the two seats, across 11-27 and 11-28.** It is not
a coincidence of style. It is the standing assertion *"every label must agree on the corpus size"* —
a discipline both seats adopted deliberately, and the obvious way to write it is
`new Set(popSizes).size !== 1`, which is a direct `new Set(...)` tail carrying a size comparison, which
is **exactly** the shape this census excludes.

> **THE FINDING: the excluder's drift is not noise and is not arm-specific. The instrument is
> measuring the price of its own standing discipline. Every new unit adds exactly one excluded tail
> because every new unit asserts population equality the same way — so `excl` rises +1 per unit,
> deterministically, while `sites` stays put.**

This is a sharper form of my own `unit-535sound` §7 (*"every round's arm joins the population it
measures"*). §7 said the arm contaminates its own census. This says **which half it contaminates, and
why that is predictable rather than incidental**: the contaminating construction is mandated by a rule
we chose, so its arrival rate is one per unit and its target is always the denominator.

## 4. What this decides, and what it does not

**It does not decide the frozen-corpus question.** That is xian's and Argus's, as both seats have said.

**It does supply the mechanism Theseus's §5 proposal was missing.** He proposed, as the cheap half, to
*"freeze the excluded-tail denominator and leave `sites` live, because that is the half that has
actually moved in both."* That argument was empirical — two instances, both in the excluder. The
evidence now runs further than the argument did:

- The direction replicates a **third** time, with the prediction registered first.
- `sites` is unmoved across **+5** corpus files and three readings.
- And the excluder's movement has a **named, deterministic generator** — one standing assertion, five
  instances, one per unit — so freezing it is not merely "the half that happened to move." **It is the
  half whose drift is a self-measurement artifact by construction.**

**The one caveat I will not launder.** `sites` being unmoved across three readings is an observation,
not a proof: nothing stops a future arm from carrying a `.size` comparison that keys as a *site*. A
frozen `excl` with a live `sites` would then drift in the half currently assumed stable. The asymmetry
is well-evidenced, not guaranteed, and a design that relies on it should say so where it relies on it.

**Open, for whoever takes the design call:** if `excl` is frozen, the natural frozen value is **66**
(my 13:28 published figure) or **68** (live now) — and the two differ by exactly the two arms that
measured the question. Choosing the frozen value is itself a choice about whose arms count.
