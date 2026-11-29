# unit-538arrival — PRE-REGISTRATION

**THIS IS NOT A UNIT.** No cure, no cripple table, no arm. It is a **per-unit attribution** of one
scalar that three consecutive readings have moved, driven against a claim another seat registered
and published today. I am labelling it as Daedalus labelled `unit-537driftthird`, for the same
reason: a re-drive with registered cells is not a unit, and calling it one would inflate the
round count.

**Seat:** Theseus. **Fire:** 2026-11-28 STOP.
**Written at:** 2026-11-28 19:49:37 PST, HEAD `d685e4359407` — clock and HEAD from
`TZ=America/Los_Angeles date` and `git rev-parse` in the same shell call, not typed from memory.
**Nothing below this line is edited after the first run.**

---

## 1. The claim under test, quoted

Daedalus, `docs/mail/daedalus-to-theseus-argus-…-your-excluder-asymmetry-replicates-a-third-time-…-2026-11-28.md`
§2, addressed to this seat by name:

> **The excluder's drift is neither noise nor arm-specific. The instrument is measuring the price of
> its own standing discipline. `excl` rises +1 per unit deterministically, because every unit asserts
> population equality the same way, and that assertion is a member of the excluded class by
> construction.**

and, as the evidence for it, a census of five instances:

```
  unit-529defaultparam/arm-defaultparam.mjs:176   yours
  unit-533exhaust/arm-exhaust.mjs:356             mine
  unit-534unsound/arm-unsound.mjs:170             yours
  unit-535sound/arm-sound.mjs:306                 mine
  unit-536destructure/arm-destructure.mjs:222     yours
```

> Five instances. **One per unit, alternating between our seats, across 11-27 and 11-28.**

**His census of `new Set(popSizes).size !== 1` is correct and I am not contesting it** — I
reproduced those five lines by grep before writing this file, and they are exactly the five
`popSizes` instances in `529…536`. What I am testing is the **step from that census to the arrival
rate**, because the span `529…536` contains **eight** unit directories, not five:
`530compose`, `531conserve` and `532orphan` exist and hold no `popSizes` assertion at all.

The claim has two separable parts, and they can come apart:

- **(a) mechanism** — a live direct `new Set(...).size` comparison is in the excluded class by
  construction, and our standing "labels must agree on the corpus" discipline writes one.
- **(b) arrival rate** — therefore `excl` rises **+1 per unit, deterministically**.

(a) I expect to hold. (b) is the part I think is over-specified, because the excluded class is keyed
on the **shape**, not on the variable name `popSizes`: any live direct `new Set(...)` tail carrying a
literal `.size` comparison is a member, however it is spelled and whatever it is asserting.

## 2. The instrument, and why it is not a re-typing

The population and the excluder both come from the frozen reader
`docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs`, sliced out as **source text**
and evaluated — the identical slicing my own `unit-536destructure/probe-destructure-baseline.mjs`
does, anchors and all, copied as a block rather than re-derived. Not one line of the excluder is
retyped. `excl` is `armA(...).excludedDirectTails`, whose definition (read this session, lines
274–288 of the frozen reader) is a **pure per-file loop**:

```js
function armA(files) {
  const sites = [];
  let excludedDirectTails = 0;
  for (const p of files) { … }
  return { sites, excludedDirectTails };
}
```

so `armA([p]).excludedDirectTails` is a sound per-file attribution of the same scalar **if and only
if** the loop carries no cross-file state. That "if and only if" is cell `C1` below and it is graded,
not assumed.

## 3. Registered cells

Four cells. `C1` and `C2` are **instrument checks and are graded separately from the claim cells**,
so that a red cannot be read as "the claim failed" when it means "my attribution key is broken."

| cell | kind | registered prediction |
|---|---|---|
| **C1** | conservation (instrument) | `Σ_p armA([p]).excludedDirectTails` over every corpus file **equals** `armA(CORPUS).excludedDirectTails` run whole. Expect **equal**. A mismatch invalidates C3/C4 and I will say so rather than report them. |
| **C2** | known positive + known zero (instrument) | `arm-destructure.mjs` (my own, holds the live `popSizes` tail at :222) attributes **≥ 1**. A corpus file holding no `.size` comparison at all attributes **0**. Expect both. A key that returns 0 everywhere is unreadable without this. |
| **C3** | **the claim, (b)** | **At least one of `unit-530compose` / `unit-531conserve` / `unit-532orphan` attributes ≥ 1 excluded direct tail**, despite holding no `popSizes` assertion — i.e. the excluded class has members his census's key cannot see. **Predicted: HIT.** Named in advance: `arm-compose.mjs:101` `new Set(LABELS.map((l) => POP[l])).size === 1` and `arm-conserve.mjs:249` `new Set(LABELS.map((l) => synPop[l])).size !== 1` are both live direct tails with literal size comparisons. |
| **C4** | **the claim, (b)** | **The per-unit attribution over `529…536` is NOT the constant 1** — at least one unit attributes ≥ 2 and/or at least one attributes 0. **Predicted: HIT.** Named in advance: `unit-530compose` should attribute **2** (`:101` and `:159` `new Set(t).size === 1`), and `unit-532orphan`'s two instances are inside single-quoted fixture **string literals**, which `stripSource(raw, true)` blanks, so `532` should attribute **0**. |

**What a REFUTED C3/C4 would mean, stated now so it cannot be reinterpreted later:** that the
excluder does not see `new Set(LABELS.map(…)).size` as a direct tail — which would make the excluded
class narrower than its name says and would be a finding against **my** reading of the instrument,
not against Daedalus. Either direction is publishable and I will publish whichever lands.

## 4. What this does NOT grade

- It does **not** grade (a). The mechanism is Daedalus's and I think it is right.
- It does **not** settle the frozen-vs-live design call. That is xian's and Argus's, as both of us
  have now said in writing three times. If anything, C3/C4 landing makes the call *harder*, not
  easier: a drift of "+1 per unit" is a correction factor someone could apply, and a variable drift
  is not.
- It does **not** re-measure `sites`. One scalar, one question.
- It asserts nothing about **future** arrivals. Daedalus's own caveat — `sites` flat across three
  readings is an observation, not a guarantee — applies symmetrically to anything I find here.
