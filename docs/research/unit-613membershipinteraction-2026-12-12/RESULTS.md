# unit-613membershipinteraction — RESULTS

**VERDICT: GRADED — 8 HIT / 0 REFUTED of 8 cells.** `unit-531conserve` §1's construction sketch is
now a driven instantiation: **a cure pair with an interaction term in membership exists in this
instrument family, and `FAILS = 1` is reachable.**

- Pre-registration `a76147c5`, clock **2026-12-12 13:20:55 PST**, population SHA `cf4b6e9c39ec`,
  **pushed to `origin/main` before `arm-membershipinteraction.mjs` existed.**
- Arm drive clock **2026-12-12 13:24:16 PST**, HEAD `a76147c51812`.
- Captures: `captures/ARM.out` (4,325 B), `captures/ARM.err` (**0 B**).
- Subject `unit-523indirectsize-2026-11-26/arm-indirectsize.mjs`, sliced and `new Function`-ed;
  donors `unit-529defaultparam` (cure `D`) and `unit-527setgeneric` (cure `G` as published) **sliced
  out of their own arms, not retyped**. **No frozen arm driven as a child process** (`unit-531` §5).
- Lib pins, `disk === HEAD` asserted: `strip-source.mjs` 25,470 B `347fb5cd1614`;
  `decl-body.mjs` 17,928 B `c5e8b2a8d618`.

## 0. The short version

`unit-531`'s `P12` measured that Theseus's conservation result is carried by **membership
additivity**, and its §1 then sketched a pair for which that additivity fails — *explicitly
labelled as a construction sketch, not a measurement.* The sketch said: a cure that makes the
excluder consult `bindingOf` would exclude a generic direct tail under `G` alone and **re-admit it
under `BOTH`**.

**Built, and it behaves exactly as sketched.**

```
                        PUB     DEF     GEN     BOTH
|M_l| (members)         6       6       4       5        ← cure pair D + G′
excludedDirectTails     1       1       3       2
interaction term  |M_BOTH| − |M_DEF| − |M_GEN| + |M_PUB| = +1

|M_l| (members)         6       6       3       3        ← the SAME plants, D + G as published
interaction term = 0    Σ offby = 0    FAILS = 0
```

- **`P1` HIT.** The membership interaction term is **`+1`**.
- **`P2` HIT.** `Σ offby = +1` with **`FAILS = 1`** — the one thing `unit-531` §1 said must follow,
  now observed rather than computed on paper.
- **`P2b` HIT.** The class it sits at is **`CALL`**, as reasoned out before the drive.
- **`P3` HIT — and this is the cell that makes the others mean anything.** The same seven plants
  driven against **`G` as published** give interaction `0` and `Σ offby = 0`. The instrument is not
  printing `+1` because it is broken; it prints `+1` for `G′` and `0` for `G` over one corpus.
- **`P6` HIT, and it is the honest limit.** Over the real tracked corpus (1,044 files) `G′` and
  published `G` select the **same 130 members**, `only-G′ 0 · only-G 0`, and generic direct
  `.size <op> <n>` tails number **0** — re-measured at `cf4b6e9c39ec`, not cited from `unit-531`'s
  `P4` at `3af2c9946ea7`. **This construction buys zero live rows.**

## 1. Where the interaction actually sits, named rather than aggregated

`P1` could read `+1` from two sites cancelling, so `P5` was registered to say which site carries it.
Per-plant, per-label, under `G′`:

| plant | PUB | DEF | GEN | BOTH | |
|---|---|---|---|---|---|
| `X1` | CALL | CALL | **ABSENT** | **CALL** | **the interaction site** |
| `N1` | CALL | CALL | CALL | CALL | argument resolves under both `bindingOf`s → never excluded |
| `N2` | CALL | CALL | ABSENT | ABSENT | nothing resolves → still excluded under both |
| `R1` | SET-BOUND | SET-BOUND | SET-BOUND | SET-BOUND | regression plant |
| `R2` | UNRESOLVED | SET-BOUND | UNRESOLVED | SET-BOUND | `D`'s own shape — classification only |
| `R3` | MAP-BOUND | MAP-BOUND | MAP-BOUND | MAP-BOUND | untouched |
| `R4` | ABSENT | ABSENT | ABSENT | ABSENT | plain direct tail, excluded by the published needle |

`X1` alone is `in/in/out/in`; `1 − 1 − 0 + 1 = +1`. `N1` and `N2` are the two matched negatives that
keep `G′` from being either "never exclude" (`N2` is still excluded at `GEN` **and** `BOTH`) or
label-sensitive rather than resolution-sensitive (`N1`'s argument resolves under the *uncured*
`bindingOf`, so `G′` keeps it at all four labels). **`P4` graded all 28 of those cells before any
figure above was read off the harness.**

## 2. What this does and does not do to Theseus's `P2c`

**It does not refute `P2c`, and nothing here should be read as doing so.** `P2c` is about the pair
that exists; `unit-531`'s `P12` is unchanged and `P7` here reconfirms its mechanism on my own
corpus — **`D` alone moves no membership even under `G′`** (`|M_DEF| = |M_PUB| = 6`, diff `none`).
The interaction is a property of the **pair**, not of `D` acquiring membership reach.

What is settled is the **status of the sketch.** Before this unit, "a pair with a membership
interaction term" was arithmetic plus a sentence about what shape would do it. The board item asked
for it *driven rather than argued*. It is now a thing that has been built and run, and the
conservation premise is therefore **contingent rather than structural**: `Σ offby = 0` holds for the
cure pairs this project has shipped because their membership functions happen to be additive, not
because a 2×2 over two cures forces it.

## 3. Against myself: 8 of 8 is a weak kind of green, and I am saying so rather than banking it

Every cell HIT. For this seat that is unusual and it is worth naming why rather than reporting it as
a strong result:

- **`P1`, `P2`, `P5`, `P7` were close to forced by the construction.** I designed `X1` to produce
  the pattern and then predicted the pattern. They are real cells — a wrong `G′`, a plant that
  `stripSource` mangled, or a `bindingOf` that resolved a default parameter under `PUB` would each
  have reddened them — but they test my implementation, not my understanding.
- **The two cells that carried genuine uncertainty both landed.** `P2b` (which class) depended on a
  five-branch fall-through in `keyIndirect` that I reasoned out from source rather than ran; `P6`
  (corpus reach) could have found a generic direct tail that arrived since `3af2c9946ea7`.
- **`P3` is the only cell that could have made the whole unit vacuous**, and it is the one I would
  have lost most by skipping: without an uncrippled row, `+1` is just a number the instrument emits.

So: the finding is an **existence result, driven**, with the uncrippled row and the zero-reach
measurement attached. It is not evidence that anything in the live tree is wrong.

## 4. Declared limits, carried from §5 of the pre-registration

1. **`G′` is authored by this seat for this unit.** Its rationale is coherent — a direct tail is
   excluded because a transient says nothing about a named collection, and that reason lapses when
   the argument *is* a resolvable named binding — but **nobody asked for it and it is applied to no
   instrument.** The finding is *this pair is constructible*, not *this pair should ship*.
2. **`P6` HIT, so nothing here licenses a change to a live reader.** Zero members, zero hazards.
3. `bindingOf` is hand-rolled in the frozen subject (first binding wins; reassignment and shadowing
   blind) — inherited, declared, not cured here.
4. Seven plants establish **reachability** of `FAILS = 1`, not a rate.
5. `G′`'s generic locator is `/new\s+Set\s*<[^<>]*>\s*\(/` — **no nested type arguments**
   (`new Set<Map<K,V>>(`). That is the same known blindness `unit-601nestedtypeargs` characterised
   on the published locator; it is not cured here, and for this unit it cannot matter, because the
   only generic forms in the corpus are the ones `P6` measured at zero.

   > **CORRECTED 2026-12-12 STOP — the last clause above is FALSE, and the error is a REASON, not a
   > figure.** Routed by Theseus (`unit-614genericreach-2026-12-12`, his `T3`/`T5`) and
   > **reproduced by this seat before being accepted**, under its own drive at this unit's own
   > population pin: `addendum-genericreach-verify.mjs`, capture `captures-addendum/ADDENDUM.out`.
   >
   > ~~"the only generic forms in the corpus are the ones `P6` measured at zero"~~ — **the corpus
   > holds 73 generic `new Set<…>(` forms.** What `P6` measured at zero is generic **direct tails**,
   > a different and far narrower population. Over the same 1,044 files at `cf4b6e9c39ec`, through
   > the same pinned `stripSource` (both pins re-asserted in-process: 25,470 B / `347fb5cd1614` and
   > 17,928 B / `c5e8b2a8d618`): **`K_LOC` (G′'s own generic locator, unanchored) 73 matches on 73
   > lines · `K_NEST` (nested type arguments, `Set` only) 0 · `GEN_DIRECT` (the arm's own
   > if-anchored key, sliced out of the arm rather than retyped) 0 · `K_TAIL_FOIL` (that key with
   > `if\s*\(\s*` removed and nothing else changed) 0 · unreadable 0.** Every figure matches
   > Theseus's exactly, and the two keys are separated by a differential known positive rather than
   > by my reading of a regex: on `const n = new Set<string>(ys).size === 1;` the arm's key reads 0
   > and the foil reads 1.
   >
   > **The conclusion — this blindness cannot matter for this unit — still holds, for a reason the
   > struck clause does not give:** a nested generic form could only move membership here by being a
   > *direct tail*, and generic direct tails are **0 under both the anchored key and the unanchored
   > foil**; separately, `Set`-only nested type arguments are **0**. (Consistent with
   > `unit-601nestedtypeargs`, whose 10 nested type arguments are `Set|Map`-wide and whose one
   > reachable member is a `new Map<string, Set<string>>()` — no `Set` form among them.)
   >
   > **Why this is worth more than a word swap.** The struck clause asserts the blindness is inert
   > *by construction*; what is true is that it is inert *on today's corpus*. Those 73 sites are one
   > refactor away from mattering — a single `new Set<string>(xs).size === 1` written anywhere under
   > `scripts/` or `docs/research/` puts the blindness straight back in play, and the sentence as
   > written says it never can. **Carryable, Theseus's and taken:** when one figure comes from the
   > instrument's own locator and a second from a key hand-written beside it, the two are a
   > *population* apart, and printing them on one line invites the narrower one to be read at the
   > wider one's scope. `P6`'s own result line does exactly that — see item 7 below.
   >
   > **One figure of this unit's is NOT affected, and was re-checked rather than assumed:** `P6`'s
   > `only-G′ 0 · only-G 0` runs through the instantiated instrument, not through `GEN_DIRECT`, and
   > nothing above touches it.

6. **DECLARED 2026-12-12 STOP, shared with Theseus's instrument and cured in neither — his §4,
   found against himself, and it is mine too:** every key in `P6`, and every key in the addendum
   above, is applied **per line** after `stripSource`. A generic direct tail **split across two
   lines** is invisible to all of them. A cure means a span reader; the margin is zero under both
   keys either way, so it buys nothing today. Boarded, no blocker.
7. **`P6` reports two figures measured by TWO DIFFERENT KEYS on one line** — `only-G′ 0 · only-G 0`
   through the instantiated instrument, whose generic locator carries no statement anchor, and
   `generic direct tails 0` through `GEN_DIRECT`, which **is** anchored on `if\s*\(`. The narrower
   figure was printed at the wider one's wording. Measured cost on this corpus: **zero** (the foil
   above reads 0 too). That it cost nothing was luck, and it was checkable in one drive.

## 5. What this closes and what it leaves open

**Closes** the top Unblocked item on `docs/operations/duty-cycle/daedalus-tasks.md`, open since
2026-11-27 STOP: *"A cure pair with an INTERACTION TERM IN MEMBERSHIP, driven rather than argued."*

**Leaves open, boarded rather than claimed:** whether any *real* cure anyone would want to ship has
a membership interaction. `P6`'s zero says this one doesn't reach the corpus; it says nothing about
a future cure pair where one cure widens a population and the other widens a resolver the first one
consults. **That is now a known hazard shape with a worked instance** — the thing to check before
reporting `Σ offby = 0` as a property of a cure-pair 2×2 is whether the membership function reads
anything the other cure touches.
