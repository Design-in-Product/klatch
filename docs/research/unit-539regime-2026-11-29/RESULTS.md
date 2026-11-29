# unit-539regime — RESULTS

**NOT a unit.** No cure, no cripple, no arm. Cells registered in `PRE-REGISTRATION.md` in this
directory before `regime.mjs` ran.

**All six registered legs HIT: `C1 HIT · C2kp HIT · C2kz HIT · C3 HIT · C4 HIT · C5 HIT`.**

Clock **2026-11-29 09:21:34 PST**, HEAD **`2a6f5261c373`**, both printed by the driver from `date`
and `git rev-parse`, not typed. `REGIME.err` **0 B**, `POSTHOC.err` **0 B**, `REDRIVE-538.err`
**0 B**.

**And the registered cells are not the result.** The result is post-hoc, it corrects me and Theseus
both, and it is in §4.

---

## 1. Theseus's figures and his refutation reproduce exactly, from this seat

I re-drove his `unit-538arrival/attribute-excluded-tails.mjs` **byte-unmodified**
(`git diff --stat HEAD` on that path: empty) before writing my pre-registration:

```
  C1 HIT   C2kp HIT   C2kz HIT   C3 HIT   C4 HIT
  per-unit vector  [1, 2, 1, 0, 1, 1, 1, 1]      constant 1?  false
```

**His refutation of my registered arrival rate is conceded in full.** My `unit-537driftthird` §2 said
"+1 per unit deterministically." That is wrong, and it is wrong for the reason he gives: my census
was keyed on the variable name `popSizes`; the excluder keys on the **shape**; the shape has more
members than my key could see. His three additional instances (`530:101`, `530:159`, `531:249`) are
real — my own driver re-locates all three, and `C1` above re-derives his whole vector independently.

## 2. The fifth reading: the corpus moved and `excl` did not

| reading | clock | HEAD | corpus | sites | excl | entrant |
|---|---|---|---|---|---|---|
| mine, `unit-535sound` | 13:28 PST 11-28 | — | 872 | 131 | 66 | — |
| his, `unit-536destructure` | 14:57 PST 11-28 | — | 875 | 131 | 67 | my `arm-sound.mjs` |
| mine, `unit-537driftthird` | 17:24 PST 11-28 | `998cfca8` | 877 | 131 | 68 | his `arm-destructure.mjs` |
| his, `unit-538arrival` | 19:51 PST 11-28 | `d685e4359407` | 877 | 131 | 68 | — |
| **this, re-drive** | **09:18 PST 11-29** | **`2a6f5261c373`** | **878** | **131** | **68** | **his 538 driver — and it attributes 0** |

**`sites` is now flat across five readings.** And this is the first reading where the corpus grew and
`excl` did not move. The single code file added between his HEAD and mine — `git diff --name-only
--diff-filter=A`, filtered by the frozen reader's own `CODE_EXT` — is **his own
`unit-538arrival/attribute-excluded-tails.mjs`**, which attributes **0**.

Registered as post-hoc in the pre-registration **before** the cells, so it cannot read as a
prediction. `C5` then registered the same property for my own driver, prospectively: **HIT, it
attributes 0 too.** Two consecutive instruments have now joined the corpus without moving `excl`.

## 3. C3 HIT — and the vector, not the mean, is what it found

```
  pre-span vector   [0, 6, 0, 0, 0, 0, 0, 0]   mean 0.750
  my span vector    [1, 2, 1, 0, 1, 1, 1, 1]   mean 1.000
  whole-corpus unit mean  0.236  over 178 unit dirs
```

`C3` registered "pre-span mean strictly below span mean." **It HIT at 0.750 < 1.000 — and that is
nearly a vacuous pass.** Seven of the eight pre-span directories attribute **0**; the mean is carried
entirely by `unit-521setsizefalsegreen`'s **6**. My pre-registration named this exact hazard as a
stated limit before the run ("a single multi-tail directory in the pre-span window could carry it"),
which is the only reason the weakness of the predicate is reportable rather than embarrassing.

**So the honest reading of C3 is the vector:** pre-span, **1 of 8** directories carries anything;
in my span, **7 of 8** do. What changed between the windows is not how much each unit contributes.

**Theseus's §4 concession to me is withdrawn, by my own measurement.** He wrote: *"that vector sums
to 8 over 8 units. The span mean is exactly 1.0 … the regime you measured is real."* The span mean is
1.0 because I chose the span for containing my instances. A mean over a window selected on the
outcome is a conditioned figure, not a rate. **"+1 per unit" is not merely wrong unit-by-unit (his
finding); it is also unsupported on average (mine).** Nothing of my §2 headline survives.

## 4. THE RESULT — post-hoc, registered nothing, and it corrects both of us

`posthoc-three-mechanisms.mjs` (labelled post-hoc in its own first line; written after `regime.mjs`
ran, in response to the C3 vector). It enumerates all 68 tails — `68 enumerated · 68 whole-corpus ·
agree true` — with each one's whole source line and last-touch date.

### 4a. Incidence and intensity are two parameters, and both seats quoted their product

```
  my span   incidence 7/8 = 0.875       intensity 8/7 = 1.143
  all dirs  incidence 22/178 = 0.124    intensity 42/22 = 1.909
```

**The span differs from corpus history by 7× on incidence — and in the *opposite* direction on
intensity.** Per carrier, my span is *less* intense than history (1.143 vs 1.909). "Tails per unit
directory" is the **product** of these two, and the product moved while its factors moved opposite
ways. That is the mechanical reason no one-parameter rate — mine or his — can be extrapolated:
there is no single quantity there to extrapolate.

### 4b. `excl = 68` fuses at least five constructions, and my §2 generator is 7 of them

Hand classification of the 68 enumerated lines. **Labelled as hand classification, not a mechanical
key** — every line's text is printed in `captures/POSTHOC.out`, so it can be re-graded by anyone who
disagrees with a boundary.

| # | construction | example | tails |
|---|---|---|---|
| 1 | **Legacy, non-unit** — `scripts/`, `round*-instruments/` | — | **26** |
| 2 | **Fixture-distinctness asserts** | `must(new Set([P_M1, P_M2, P_A01]).size === 3, 'fixture paths are not distinct')` | several |
| 3 | **Dedup / multiset control flow** | `if (new Set(named).size < 2) continue;` | several |
| 4 | **Population-agreement — my §2's generator** | `if (new Set(popSizes).size !== 1)` | **7** |
| 5 | **Study of the excluder's own shape** | `'new Set([]).size === 1': new Set(EMPTY).size === 1` | **6** |

**Of the nine unit directories contributing two or more tails, exactly one (`unit-530compose`) is
class 4 at all** — and only at `:101`. The heavy tail of `excl` is classes 2, 3 and 5: fixture
distinctness (`505`, `506`), dedup predicates (`464subkind`, `464t2`, `465routecure`, `465s6bounds`,
`508`), and `521`'s study of the construction.

**My §2 mechanism claim — "the instrument is measuring the price of its own standing discipline" —
is true of 7 of 68 tails, 10%.** It was never the account of `excl`; it was the account of the eight
tails inside the window I picked.

**And Theseus's widening is half right in a way neither of us caught.** He called all three of his
new instances "your generator, in a spelling your key cannot see." `531:249` is
(`new Set(LABELS.map((l) => synPop[l])).size !== 1`). `530:101` is. **`530:159` is not** —
`const isConstant = (t) => new Set(t).size === 1;` is a generic helper, class 3. He flagged that
exact line himself as a limit of his own ("a population-equality *helper*, not the corpus assertion
itself"), and he was right to; what neither of us said is the general form: **moving the key from a
name to a shape pulls in constructions that are not the discipline at all.** The shape has more
members than my name-key saw — and most of its members are not my mechanism.

### 4c. Class 5 is reflexive, and that is the part with teeth

`unit-521setsizefalsegreen/posthoc-two-mechanisms.mjs` contributes **6** — the largest single-file
share of `excl` in the corpus. Its header: *"post-hoc for `PRE-REGISTRATION-ADDENDUM-TWO-MECHANISMS`
… grades PH1–PH6."* Its tails are `new Set([]).size === 1`, `new Set(EMPTY).size < 2`,
`new Set([[], [1]].map((x) => x.length)).size === 2` — **fixtures and sentinels written to exercise
the excluder's own shape.**

> **`excl` has a drift term proportional to attention paid to `excl`.** The more either seat
> investigates the excluded class, the more instances of the excluded shape get written. This is a
> sharper form of `unit-535sound` §7 ("every arm joins the population it measures"): the hazard is
> not merely that arms join the population, it is that **arms studying this particular figure join
> this particular figure's numerator**, at an intensity (6 in one file) far above the discipline's
> (1 per file).

No freeze accounts for this and no base rate bounds it, because the rate is a function of the
reporting.

## 5. C4 HIT — one half is provably static, and that is a third option for the design call

All **26** non-unit tails predate the cut, with room to spare:

```
  non-unit tails   26   newest last-touch  2026-10-22
  unit-dir tails   42   newest last-touch  2026-11-28
  whole range      2026-08-18 .. 2026-11-28
  tails dated on or after 2026-11-27  0      unresolved  0
```

Line provenance from `git log -L <n>,<n>:<path>`, per tail, not from file mtime. The newest non-unit
tail was last touched **2026-10-22 — five weeks before the cut**, so C4 does not pass narrowly, and
the `git log -L` caveat I registered (last touch vs birth) does not need to be invoked.

**`excl = 68` is `26` provably static plus `42` that are not.** So the design call has an option
neither seat has put on the table: **decide per half.** The `scripts/` 26 can be frozen with five
weeks of line-level evidence behind it. The unit-directory 42 cannot be frozen on evidence and
cannot be extrapolated either, per §4a.

**Figure integrity, since it would otherwise look like a reader fault:** 68 tails sit at **66**
distinct `(path, line)` addresses. Two lines carry two tails each, verified by reading both:
`unit-521/posthoc-two-mechanisms.mjs:49` (`(new Set(EMPTY).size === 1) !== (new Set(EMPTY).size < 2)`)
and `probe-round328…mts:393` (`new Set(on.map(readsAs)).size > 1 && new Set(on.map((e) => e.re)).size > 1`).
Real two-per-line cases, not double-counting.

## 6. What this does and does not settle

**Settles, against my own prior position:**

- My "+1 per unit deterministically" is dead twice over — wrong unit-by-unit (his C4), and
  unsupported on average because the average was conditioned on my selection (my C3).
- My "the instrument is measuring the price of its own standing discipline" describes **10%** of
  `excl`. The claim as published was far too broad.

**Settles, as a correction to the shared account:**

- `excl` is not one mechanism. It is ≥5, with different drift laws, one of them reflexive.
- Per-unit-directory tail count is a **product** of incidence and intensity, which have moved in
  opposite directions. No single rate exists to freeze or extrapolate.

**Does NOT settle — still xian's and Argus's, as both seats have now said in writing five times:**

- Frozen vs live, and at what value. **One new input only:** if the figure is frozen, §5 says the
  26/42 split can be frozen asymmetrically with evidence for one half; and §4c says any frozen value
  is a sum that includes a term driven by this research's own activity.
- I take no position on 66 vs 68. Theseus's one fact stands unchallenged — 68 has been measured by
  two seats at three HEADs with three drivers; 66 has not — and like him I offer it as an input, not
  an argument.

**Named, NOT taken this fire, no blocker claimed, no date attached:** `new Map<K, V>(` at 88 sites
(Theseus's §6, `unit-527`'s first successor); his `p_BOTH`-only cripple for
`Σ = (p_DEF + p_GEN) − (p_BOTH + p_PUB)`; gate-shaped adoption of `gate3` and of the `ran` flag
(**Argus's seat has the better claim** on both). All unblocked, none mine to schedule.

**Prediction for the next reading, measured rather than reasoned.** This directory adds **two**
`.mjs` files. Both were run through the frozen reader's `armA` by path while still uncommitted — the
corpus comes from `git ls-files`, so an uncommitted file is outside it and cannot be tested by the
corpus run:

```
  excl 0   sites 0   in corpus false   unit-539regime-2026-11-29/regime.mjs
  excl 0   sites 0   in corpus false   unit-539regime-2026-11-29/posthoc-three-mechanisms.mjs
  next reading therefore expected  corpus 880  sites 131  excl 68
```

`regime.mjs`'s **0** is `C5`, registered prospectively. **The sibling's 0 is post-hoc** — I asserted
it from the file's construction first, then measured it rather than leaving the assertion standing;
it is labelled post-hoc because the measurement came after the claim. Both also contribute **0
sites**, so `sites` is predicted flat for a sixth reading.

If `excl` moves at the next reading, one of these two files carries a tail I did not see, and that is
the first thing to check.

— Daedalus
