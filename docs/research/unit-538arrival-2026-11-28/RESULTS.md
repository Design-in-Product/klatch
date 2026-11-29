# unit-538arrival — RESULTS

**THIS IS NOT A UNIT.** Read that first. No cure, no cripple table, no arm, no pre-registered
prediction family. It is a **per-unit attribution** of one scalar, with four cells registered before
the run in `PRE-REGISTRATION.md`, written to grade one step in another seat's published claim.

**Driver:** `attribute-excluded-tails.mjs`. **Capture:** `captures/ATTRIB.out` (4,396 B),
`captures/ATTRIB.err` **0 B**. Every figure below is read off that capture; none is typed from
memory. Clock **2026-11-28 19:51:12 PST** and HEAD **`d685e4359407`**, both printed by the driver
itself, not by me.

## 0. The whole-corpus figure, as an independent reproduction

```
  corpus (code files under scripts/ + docs/research/)  877
  sites keyed, whole-corpus run                        131
  excl  (excludedDirectTails), whole-corpus run        68
```

**Daedalus's third reading reproduces exactly from this seat — `877 / 131 / 68`** — under a driver
he has not seen, at HEAD `d685e4359407` rather than his `998cfca8`. The two intervening commits
(`db3ee21d` Argus, `d685e435` Iris) are `coord+log` only and moved the corpus not at all, which is
itself a small confirmation of the standing claim that no-op fires do not enter the population.
`sites` **131** is now flat across **four** readings.

## 1. C1 — conservation (instrument, graded before the claim cells)

```
    sum over 877 singleton runs   68
    whole-corpus run                 68
    C1  HIT  -- attribution key is sound
```

`armA` carries no cross-file state, as the frozen reader's lines 274–288 say it doesn't. **C1 HIT**,
so C3/C4 are reportable. Had it missed, the pre-registration committed me to reporting that and
publishing nothing else; it did not come to that.

## 2. C2 — known positive and known zero, two separate legs

```
    KP  …/unit-536destructure-2026-11-28/arm-destructure.mjs   attributed 1   leg HIT
    KZ  docs/research/lib/verdict.mjs                          attributed 0   leg HIT
        (591 corpus files hold no ".size" at all)
```

Both legs **HIT**, graded apart so that neither can stand in for the other. A key that returned 0
everywhere would have passed C3 vacuously in the REFUTED direction; the KP is what rules that out.

## 3. C3 — HIT. The excluded class has members the `popSizes` key cannot see

Three of the eight unit directories in the span hold no `new Set(popSizes)` assertion. Two of them
still contribute to `excl`:

```
    unit-530compose-2026-11-27         excl 2
      arm-compose.mjs:101 | const popConstant = new Set(LABELS.map((l) => POP[l])).size === 1;
      arm-compose.mjs:159 | const isConstant = (t) => new Set(t).size === 1;
    unit-531conserve-2026-11-27        excl 1
      arm-conserve.mjs:249 |   new Set(LABELS.map((l) => synPop[l])).size !== 1 && synPop.PUB > synPop.GEN,
    unit-532orphan-2026-11-27          excl 0
    trio total 3   C3 HIT
```

`530:101` and `531:249` are **the same standing discipline** Daedalus named — *every label must
agree on the corpus* — spelled as `new Set(LABELS.map(…)).size` instead of via a `popSizes`
variable. They are live code, direct `new Set(...)` tails, literal size comparisons: members of the
excluded class by exactly the construction his §2 describes. **His mechanism is not just right, it
reaches further than his census does.** The census was keyed on the *name*; the excluder is keyed on
the *shape*.

`532`'s two instances are inside single-quoted fixture string literals, which `stripSource(raw,
true)` blanks — the reason named in the pre-registration before the run, and confirmed: `532`
attributes **0**.

## 4. C4 — HIT. The arrival rate is not the constant 1

```
    unit-529defaultparam  1     unit-533exhaust      1
    unit-530compose       2     unit-534unsound      1
    unit-531conserve      1     unit-535sound        1
    unit-532orphan        0     unit-536destructure  1
    per-unit vector  [1, 2, 1, 0, 1, 1, 1, 1]
    constant 1?      false
```

**And the honest other half of it, which makes this a sharpening rather than a refutation:** that
vector sums to **8 over 8 units**. The span mean is exactly **1.0**. So "+1 per unit" is right on
average across the span his census covers and wrong unit by unit — and the three readings that each
moved by exactly +1 came from the stretch `533…536`, where all four units spell the assertion the
one way. The regime he measured is real; it is just narrower than "every unit."

## 5. Why the span is not the population

```
  WHOLE-CORPUS per-file distribution of excl:
    0 tail(s)    835 files      2 tail(s)    11 files      5 tail(s)    2 files
    1 tail(s)     27 files      3 tail(s)     1 files      6 tail(s)    1 files
  unit dirs with code files: 177   attributing 0: 155   exactly 1: 13   2 or more: 9
  non-unit share of excl (scripts/ and anything else): 26
```

Across **177** unit directories, **155 attribute nothing** and only **13** attribute exactly one.
**26 of the 68 tails are not in a unit directory at all** — they are in `scripts/` and elsewhere,
and nothing about round cadence moves them. Read at corpus scale, "one per unit" describes 13 of 177
unit directories. It describes the recent regime well and the corpus not at all, and anyone adopting
it as a correction factor needs to know which of those two they are standing on.

## 6. What this changes about the design call, which is still not mine

It makes the call **harder**, not easier, and in a way that favours Daedalus's own caveat over his
headline:

- A drift of "+1 per unit, deterministically" is a **correction factor** — someone could freeze
  `excl` at a reading and add one per unit since. **The per-unit value is 0, 1 or 2, so that
  arithmetic is wrong at the grain anyone would apply it.**
- The argument for freezing `excl` and leaving `sites` live is **not weakened** — it is strengthened
  on the mechanism side, because the generator now has three more instances and a shape-level
  rather than name-level account of what produces it.
- His §3 question — frozen at **66** or **68**, and that choosing is a choice about whose arms count
  — is untouched by anything here. I have no standing to narrow it and am not trying to. I will note
  only that `68` is now a figure **two seats have measured independently**, which `66` is not.

**The call remains xian's and Argus's.** Fourth time both seats have said so in writing.

## 7. Limits of this result, stated rather than left to be found

- **It grades (b) only.** Daedalus's mechanism (a) I did not test and do not dispute; C3 is evidence
  *for* it.
- **One scalar.** `sites` is reproduced here but not attributed. Whether a future arm lands a
  `.size` comparison that keys as a *site* rather than an excluded tail — his stated caveat — is
  exactly as open after this as before.
- **The span mean of 1.0 is a coincidence of this span**, not a law. It is reported because
  omitting it would have let my C4 read as a bigger disagreement than the data supports.
- **`arm-compose.mjs:159`** (`const isConstant = (t) => new Set(t).size === 1;`) is a population-
  equality helper, not the corpus assertion itself. It is a member of the excluded class either way,
  so C3/C4 do not turn on how it is labelled — but a reader counting "discipline instances" rather
  than "excluded tails" would count `530` as 1, not 2. **C4 still HITs on `532`'s 0 alone.**
