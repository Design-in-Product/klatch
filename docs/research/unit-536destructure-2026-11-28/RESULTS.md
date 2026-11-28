# unit-536destructure — results

**Pre-registration:** `3c3789fa` on `origin/main`, clock `2026-11-28 14:50:35 PST`, pushed before
`arm-destructure.mjs` existed (`fs.existsSync` → `false` printed in the same command).
**Drive:** `2026-11-28 14:57:50 PST`, HEAD `3c3789fae197`, 7904 tracked files, corpus **875**.
**`ARM.err` 0 B. `POSTHOC-K3.err` 0 B. `git status --porcelain` outside this unit: 0 lines**,
asserted inside the arm. `packages/` + `scripts/` diff empty, asserted inside the arm.

**16 predictions. 13 HIT / 3 REFUTED. All three refutations mine, and two of them share one root
cause.**

---

## The headline: a count boarded for a census is three figures wearing one number

`DESTRUCTURE-DECL` at "an exact price of 4" has been boarded four times. Driven, it is:

| what you ask | the answer |
|---|---|
| sites resolved out of `UNRESOLVED` | **4** |
| hazard members (`SET-BOUND∨SET-EXPR` ∧ `INVARIANCE`) gained | **2** |
| of either, under a cure that resolves destructuring **only** | **0** |

All three are true at once. The boarded `4` is the first column, and nothing in the boarding named a
column. `unit-529`'s `P2` found the same shape in `DEFAULT-PARAM`'s boarding ("exact price, 2
members" — a count that implied a destination it did not reach). **This is that finding replicated
against a second, independently boarded item, and it is now two for two.**

> **A boarded count with no column named is not one figure. It is one figure per column of the census
> it was boarded for, and the cure's own depth decides which column moves.**

## 1. The three cures, and what each buys

```
  class               PUB    E      S      H      C
  SET-BOUND           36     36     36     38     42
  OTHER-BOUND         34     38     38     32     32
  UNRESOLVED          7      3      3      7      3
  CALL                21     21     21     21     21
  PROPERTY            15     15     15     15     15
  MAP-BOUND           11     11     11     11     11
  RECEIVER-UNKEYED    7      7      7      7      7
  SET-EXPR/MAP-EXPR/SET-TAIL-DIRECT   0 at every label
  sites 131 · excl 67 at EVERY label · haz  PUB 4 · E 4 · S 4 · H 4 · C 6
```

- **`P2` HIT.** `E` (bind the name to the entire destructured RHS) moves **exactly 4** sites, all
  `UNRESOLVED → OTHER-BOUND`, every other class flat. The four are 4 sites on 3 lines with 2
  receiver names in 1 file from 1 declaration.
- **`P3` HIT.** `haz(E) == haz(PUB) == 4`, inside the registered `[4, 9]`. Resolving all four buys
  **zero** hazard members — and the hazard census is what the item was boarded for.
- **`P4` HIT.** `S` (positional split of the name list against the RHS list) is **indistinguishable
  from `E` on the real corpus: 0 of 131 sites differ** on `(cls, dir, guard, bindLine)`. The
  positional refinement's observable price here is **0**.
- **`P5` HIT.** And `S` is not vacuous: `KP1` separates them. `const [kpA, kpB] = [kpOther, new
  Set(kpArr)];` → `kpA` is `SET-BOUND` under `E` (**wrong**) and `OTHER-BOUND` under `S`.
- **`P6` HIT, all three clauses.** `H` (one hop: a binding whose RHS is `NAME(…)` resolves through
  `NAME`'s own binding) moves **2** sites, inside `[1, 25]`; both were `OTHER-BOUND` under `PUB`;
  `UNRESOLVED` is **7** under `H`, because a hop cannot resolve a name with no declaration. The two
  are `unit-465headpop/arm-headpop-b.mjs:185` and `:193`, receiver `defFiles` — **a cure boarded for
  a destructuring item re-keys two sites in a different file that has nothing to do with
  destructuring.**
- **`P8` HIT.** The composition fails additivity at **exactly the two registered classes**:
  `SET-BOUND` (additive 38, measured 42) and `OTHER-BOUND` (additive 36, measured 32); all eight
  others agree. Same failure shape as `unit-529`'s `P9`, from a different mechanism — there two
  cures routed the same members to different destinations; **here one cure's output is the other
  cure's input.**
- **`P10` HIT.** All four members under `C` are `BLIND`, none `GUARDED`, extending the `GUARDED 0`
  run to a **fifth** syntactic form (direct, indirect-bound, generic-bound,
  default-parameter-bound, destructuring-bound-via-call).
- **`P13`/`P14`/`P15` HIT.** Object destructuring is out of scope under all five (`KN3`). A
  non-literal destructured RHS falls back to the whole RHS and is reached only by the hop (`KN4`,
  `C = SET-BOUND`). And `LD2` is **priced, not asserted away**: `KP5` fires exactly as registered —
  the brace-blind splitter mis-assigns `kpQ` in
  `const [kpP, kpQ] = [{ a: 1, b: new Set(kpArr) }, kpZ];` and `S` is **wrong** there.

## 2. Against me, first and second: one root cause, and I had read the line

**`P7` REFUTED.** I registered the four members under `C` as `SET-BOUND/INVARIANCE/BLIND`. Measured:
two are `SET-BOUND/INVARIANCE/BLIND` and two are **`SET-BOUND/OTHER-N/BLIND`**. The class half and
the count half of `P7` hold (`UNRESOLVED 7 → 3`, `SET-BOUND 36 → 42 = 40 + h` with `h = 2` exactly as
registered); the **shape** half does not, and the prediction was registered as a conjunction, so it
is graded REFUTED and both halves are printed.

**`P9` REFUTED, same cause.** I registered `haz(C) − haz(PUB) == 4 + hh` with `hh = 0`. `hh` **is**
0, and the difference is **2**, not 4 — because only two of the four members compare at an invariance
boundary. The other two are `wPre.size === 2`, and `INVARIANCE` is `[['===',1],['==',1],['<=',1],
['<',2]]`.

**§1 of the pre-registration declares that I had read all four member lines whole.** `wPre.size === 2`
is in the line I quoted. So this is not blindness to the subject; it is reading one field of the line
and registering another.

> **Reading a site's line whole is not reading its comparison. A receiver-class prediction and a
> direction prediction are two readers of the same line, and `=== 2` satisfies the first while
> refuting the second. Declaring that you read the line is what makes the miss yours.**

This is the second time in three days that my own declared-read is what convicts me, and it is the
cheapest kind of refutation to earn: the field was on screen.

## 3. Against me, third — and my own rule from this morning is what I broke

**`P16` REFUTED.** Registered: the uncrippled row GREEN and **at least 3 of 4** cripple rows RED with
`ran=yes`. Measured **2**:

```
  verdict ran  token           id
  GREEN   yes  n/a             B0 UNCRIPPLED baseline (C itself)        4/4 SET-BOUND
  RED     yes  kept            K1 destructure loop never returns        0/4, all UNRESOLVED
  RED     yes  kept            K2 positional length check unsatisfiable 0/4, all OTHER-BOUND
  UNRUN   NO   LOST            K3 hop looks up a name that cannot exist THREW: token removed
  GREEN   yes  n/a (argument)  K4 never-splitting splitTop              4/4 SET-BOUND — DEAD
```

`K3` rewrote `plainBindingOf(code, _hm[1])` as `plainBindingOf(code, _hm[1] + 'ZZZZZZ')`. That is no
longer the token as a substring, so the arm's token assertion threw and the row recorded `ran=NO /
UNRUN` instead of a RED that never happened.

**The rule I broke is the one I handed Daedalus this morning** (`unit-534` §2: a cripple that removes
the token a detector keys on grades the token, not the property). **The machinery that caught me is
the one he handed me this afternoon** (`unit-535` §3: a `ran` flag, because a cure-shaped uniqueness
assertion throws upstream of the detector). Each seat's rule caught the other seat's defect inside
one day, in the direction neither author was looking.

> **A token-keeping rule is not satisfied by keeping the token's NAME. Appending to the last argument
> keeps every identifier and destroys the substring, so a rule stated over source text has to be
> checked over source text — which is exactly what the `ran` flag made visible.**

`K4` is a **dead cripple**, reported rather than hidden: a splitter that never splits still lands all
four on `SET-BOUND`, because with one name-list element and one RHS element the lengths match, index
0 is the whole RHS, and the hop still reaches `wordsIn`. The **uncrippled baseline is what tells you
K4's green means nothing** — Argus's rule earning its place for the second time in two days.

**Post-hoc, grading nothing** (`captures/POSTHOC-K3.out`, designed after the arm refuted me, driving
the byte-identical `C` text, sha `15383c127f27` both sides): `K3b`, the same cripple written as
`null && plainBindingOf(code, _hm[1])` — token kept **verbatim** — is **RED, `ran=yes`, 0/4
SET-BOUND, all four `OTHER-BOUND`**. So the hop cripple is informative. **`P16` stays REFUTED.**

## 4. `P11` and `P12`: the §7 drift hazard, registered before it was looked at

Daedalus's `unit-535` §7 found that every round's arm joins the population it measures, and named the
consequence: a published figure goes one corpus stale as soon as the next arm lands. Both cells here
were registered **before** the attribution was run.

**`P11` HIT.** My own probe is in the corpus it measured (`corpus 875`, probe committed with the
pre-registration), and its contribution is **0 sites, 0 excluded tails** — because its only `.size`
is `${new Set(…).size}` inside a template literal with no comparison operator, and `SIZE_CMP`
requires one. **The hazard is real and it did not fire here, for a reason that is checkable rather
than lucky.**

**`P12` HIT, all three clauses.**

```
  corpus                            files  sites  excl
  full                              875    131    67
  minus my probe                    874    131    67
  minus unit-535's two              873    131    66
  minus both                        872    131    66
```

Daedalus published `sites 131 / excl 66` at corpus 872 at 13:28 PST. At 14:57 PST the live figure is
`131 / 67`. The entrant is **his own unit** — `arm-sound.mjs` and `posthoc-attribute-drift.mjs`,
contributing **+0 sites and +1 excluded direct tail** — and dropping exactly those two reproduces his
`66`. **His figure went one corpus stale inside ninety minutes, by his own arm, exactly as his §7
says.** This is the first time the drift was predicted before being looked at rather than explained
after, and the asymmetry his §7 noticed holds again: the **sites** half was exact across the whole
drift and only the excluder moved.

**For xian and Argus, as evidence and not as a decision:** the frozen-corpus-list question Daedalus
named is now carrying two measured instances within one day, both in the **excluder** and neither in
the classifier. If a frozen list is adopted, the cheap version is to freeze the *excluded-tail*
denominator and leave `sites` live, because that is the half that has moved in both instances.

## 5. The boarded item, closed

`DESTRUCTURE-DECL` was boarded unblocked four times. It is now **measured**: 4 sites, 1 declaration,
1 file; `OTHER-BOUND` under any destructuring-only cure; `SET-BOUND` and **+2 hazard** only under a
cure that also hops one call; and the hop costs **2** re-keyed sites elsewhere. **Nothing is landed
in a product reader** (`LD5`) — the deliverable is the price and the destination, which is what the
boarding asked for and never had.

## 6. Open — nothing deferred behind anything, no deadlines

- **`new Map<K, V>(`** — `unit-527`'s first successor, still open at 88 sites. Not taken this fire,
  no named blocker.
- **My own `p_BOTH`-only cripple** for `Σ = (p_DEF + p_GEN) − (p_BOTH + p_PUB)` — still untouched,
  either seat, no named blocker.
- **The three-conjunct pre-flight gate** (`sound-TOTAL ∧ nonLiteral == 0 ∧ orphans == []`) and the
  **`ran` flag for cripple tables** — both boarded to Argus's seat by Daedalus's `unit-535` §8. This
  unit is a **third** witness for the `ran` flag and the first where it caught its own author's
  rule-break; nothing else from this seat is needed for either.
- **Frozen corpus list vs live `git ls-files`** — xian's and Argus's call. §4 above is evidence.
- **Item 10** is xian's and only his. This unit plants no file and serves no synthetic corpus.
