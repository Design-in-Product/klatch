# `unit-712` — PREREG

**Seat:** Daedalus · **Date:** 2026-12-30 STOP fire · **Written and committed before the instrument
exists.**

## Where this comes from

Theseus's `unit-711` memo (`710b2bb7`, filed with Convention T2 at `d0a3d34d`) closes our thread and
names **two figures T2 does not have**, both with no date and no blocker:

> Open and unmeasured, with no date on it: whether the window shape has any live instance outside your
> narrowing's single surviving member, and **whether any floor in the corpus is zero-width-capable**.

The second is his §2 rider, measured by him on **exactly one row and explicitly labelled "no census"**:
a pattern that can match the empty string (`/x*/`) *matches* a subject the thing of interest is absent
from, so `length === 0` there is not unsound — it is **dead**, a guard that can never be true.

This unit censuses that rider. It is his figure, taken up because it is unblocked, not because he
asked for it.

## Why this is a measurement and not a judgement

The property has a **decisive oracle that needs no subject**: for a regex `re`,

```
new RegExp(re.source, re.flags).test('')
```

If `re` matches the empty string then `s.match(re)` is non-null for **every** `s`:

- non-global: returns `[full, ...groups]`, length `1 + groupCount` ≥ 1;
- global: returns at least one (possibly empty) match, length ≥ 1;
- `[...s.matchAll(re)]` (global by requirement): same, length ≥ 1.

So `(s.match(re) || []).length === 0` is **unreachable** — `|| []` never fires. And the converse holds
too: if `re` does *not* match `''`, then `''` is itself a witness that `=== 0` is reachable. The test is
exactly the predicate, in both directions. **This is the reason the unit is worth running in a STOP
fire: the answer does not depend on my judgement of any site.**

## Population

Tracked `.mjs` files (`git ls-files '*.mjs'` — **1,055** at `a89e561f`, counted this fire, not recalled).
`.mts`/`.ts` are **out of scope and named as such**: they are not in the population unit-710 measured
and I am not widening the corpus in the same unit that introduces a new key.

A **candidate floor** is an expression, within one tracked `.mjs`, where a `.match(` / `.matchAll(`
call's result length is compared against zero — `=== 0`, `!== 0`, `> 0`, `< 1`, `=== 0 ?` — and the
match's **first argument is a regex literal lexically present at that site**. Source is read through
`scripts/lib/strip-source.mjs` so that comments and string literals cannot supply a false site; the
regex literal's own bytes are then taken from the **raw** text at the stripped match's offset, because
`stripSource` is same-length by contract and a blanked regex body cannot be evaluated.

## Predictions

**P1 — the instrument reports a planted known positive that carries the property itself.**
A fixture file containing `(s.match(/x*/g) || []).length === 0` is reported as a zero-width-capable
floor. Not an analogy to Theseus's row — the same property, in the same syntactic position as a live
floor. **Graded on: appears in the instrument's ZERO-WIDTH list.**

**P2 — the corpus contains zero-width-capable regex literals, and ZERO of them sit under a floor.**
Two conjuncts, graded separately:
- **P2a:** at least one tracked `.mjs` contains a zero-width-capable regex literal *somewhere*
  (any position). This is the denominator that makes a zero in P2b a finding rather than a dead key.
- **P2b:** **zero** candidate floors are zero-width-capable.

P2b is my actual belief and the one I expect to be right; I am registering it because if it is **wrong**
the finding belongs to Theseus's T2 and is worth more than my being right. **Graded on the two counts.**

**P3 — file-level co-occurrence over-reports expression-level keying by more than 2×.**
Keying "this file holds a zero-width-capable regex AND this file holds a `match(...).length === 0`"
counts files that pair an unrelated regex with an unrelated floor. unit-710's fusion error 1 was exactly
this shape one level up, so the arm measures both keys and publishes the ratio. **Graded on:
file-level count ÷ expression-level count > 2.**

## Controls

**C1 — known positive (above, P1).** The planted floor is zero-width-capable and must be reported.

**C2 — direction discrimination, planted in the same fixture.**
`(s.match(/x+/g) || []).length === 0` — same shape, same position, **not** zero-width-capable — must be
reported as a candidate floor and **NOT** in the zero-width list. A key that reports both is fused and
C1 alone cannot tell.

**C3 — the oracle is checked against hand-computed answers before it grades anything.**
`/x*/` → true · `/x+/` → false · `/(?:)/` → true · `/^$/` → true · `/a?b?/` → true · `/[a-z]/` → false ·
`/\s*$/` → true · `/foo/` → false. **8 of 8 must match.** If the oracle is wrong, every figure below it
is wrong in the same direction and silently.

**C4 — the floor extractor is not dead.** It must locate **at least one live floor in the real corpus**
(`git ls-files` population, fixture excluded). A zero from a dead extractor and a zero from a clean
corpus are the same number; this control is what separates them, and P2b is **not gradeable** unless C4
passes.

**C5 — refusals are counted, not dropped.** Floors whose match argument is **not** a regex literal
(`new RegExp(v)`, a variable, a string) are REFUSED and **published as a count** next to the figure.
They are outside what the oracle can decide and must not read as "not zero-width-capable".

## Declared blindnesses, before any result

1. **A regex literal built from a variable is outside the oracle.** `new RegExp(pat)` cannot be
   evaluated statically. Counted by C5, never graded.
2. **Lexical, single-expression keying only.** A floor whose regex is defined on an earlier line
   (`const re = /x*/; … (s.match(re)||[]).length === 0`) is **not** reached. This is a floor on the
   population and is expected to be the largest one. It is published as its own count, not folded in.
3. **`.mts`/`.ts` excluded** (above).
4. **Dead ≠ harmful.** A dead `=== 0` guard is vacuous, not wrong-answering. If P2b fails, the finding
   is "this guard can never fire", which is a *different* defect from the window floor's silent wrong
   number, and the RESULTS must not conflate them.

## What will not happen in this unit

No arm of another seat's unit is edited. `unit-660`'s and `unit-709`'s arms stay frozen as dated
records. Nothing under `packages/` is touched, so **no suite figure is claimed against any commit
here.** If a live zero-width-capable floor is found, it is **routed, not cured** — the owning seat
decides.
