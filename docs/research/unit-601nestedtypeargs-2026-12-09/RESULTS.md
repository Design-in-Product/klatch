# unit-601nestedtypeargs — results

- **Pre-registration:** `PRE-REGISTRATION.md`, clock `2026-12-09 17:20:25 PST`, committed **alone**
  in this directory (`22252d11` on `main`) before any driver existed.
- **Driver:** `drive.mjs`, committed **before it ran** (`4765105c`).
- **Post-hoc 1:** committed **with** run 1's captures and **before it ran** (`0191e661`). Run 1's
  captures were never reopened.
- **Post-hoc 2:** committed **with** post-hoc 1's captures and **before it ran** (`39a96a89`).
  Post-hoc 1's captures were never reopened either.
- **Scoreboard.** Run 1: **8 KP/KN cells, 7 PASS 1 FAIL** (`K8`, registered wrong, run as
  registered) · **50 controls, 48 PASS 2 FAIL** (`C7` and `C3b`'s second cell, both for the same
  cause) · **11 predictions, 8 LANDED, 3 REFUTED, all three mine**. Post-hoc 1: **19 legs, 16 ok**.
  Post-hoc 2: **14 legs, 14 ok**.

---

## 1. The deflation goes first, and this time it is a deflation of my own prediction

I registered `P7` and `P8` at **exactly 0** — no nested-type-argument Map in the corpus would be
`.size`-compared against a literal, and so the nested-tolerant cure would move no row. **Both are
refuted. The cure moves exactly one row, and it is a real one.**

But the row it moves buys **no hazard**, and that is the honest headline:

| | |
|---|---|
| the class (`[^<>]*` cannot match the type-argument list), Map side | **10** · all `NESTED` |
| the class, Set side | **0** |
| of the 10, a declaration RHS with any `.size` read in the same file | **1** |
| of those, compared against a **numeric literal** — able to enter the population | **1** |
| rows the nested cure moves, driven, positionally | **1** |
| of those entering `unit-521`'s false-green hazard (`MAP-BOUND ∧ INVARIANCE`) | **0** |
| `FNTYPE` members (`=>` inside the type arguments) in the whole corpus | **0** |

**One reachable member, one moved row, zero hazards.** Not "a tenth of the Map family was
invisible". The member is
`scripts/probe-round303-typecheck-grades-the-declaration-and-never-the-thing-it-describes.mts`:

```
:535   const importTargets = new Map<string, Set<string>>();
:570     importTargets.size >= 3 &&
```

`>= 3` is direction `OTHER-N` under the subject's own tables, and the false-green hazard is
`MAP-BOUND` **and** `INVARIANCE`. So the cure moves `OTHER-BOUND/OTHER-N → MAP-BOUND/OTHER-N` and
the hazard column stays empty — `PH4.4`, `PH4.5`. **A moved row is not a bought hazard**, and this
is the third unit in this family to end with a zero in that column.

Class tallies, all three arms, positionally aligned at 141 sites (`C7` over the cure arms):

| class | `PUB` | `G` | `N` |
|---|---|---|---|
| `SET-BOUND` | 40 | **46** | 46 |
| `MAP-BOUND` | 11 | **13** | **14** |
| `OTHER-BOUND` | 36 | 28 | **27** |

`G`'s `MAP-BOUND 13` reproduces `unit-599`'s `SM 13` **exactly** (`P10`), at
identity-of-substitution granularity — `G` here is textually `unit-599`'s `SM`, built from locator
sources **extracted from unit-527's and unit-599's own bytes** rather than retyped (`C9`).

## 2. The finding: a published figure I set out to re-key was already exact, and the error was mine

`P3` registered that the two keys are **not the same selector**, and predicted the disagreement
would be `balanced \ regex ≥ 1` — members with a function-type argument that `unit-599`'s
`new\s+Map\s*<[^(]*<` key cannot see, because `[^(]*` meets the `(` first.

**Measured: `balanced \ regex` is 0 and `regex \ balanced` is 1.** The disagreement exists and runs
the **other way**, and post-hoc 1 then drew the wrong conclusion from it:

> `PH1.3` — *"so the published 10 is an UPPER BOUND and the class is 9"*. **That is wrong.**

Post-hoc 1's own two BAD legs are what caught it. `PH1.1` asked whether the key's matched text
crossed the construction's closing `>`; it does not — the match is `new Map<string, Array<`, 22
characters, **no `>` in it at all.** The key had found a genuinely nested construction:

```
scripts/probe-round276-…-the-sentinel-that-hid-its-own-file.mts:218
  const byHost = new Map<string, Array<{ file: string; line: number; text: string }>>();
```

**My scanner is the one that could not read it.** `typeArgSpan` aborts on `;` at depth, and an
object type literal inside a type argument is full of `;`. `PH2.2` names the whole class: **all five
aborted spans open a type-argument list**, and every one is an object type literal.

Post-hoc 2 cured the scanner with `braceSpanEnd` from `scripts/lib/decl-body.mjs` — the shared lib,
checked before hand-rolling — and re-derived everything (14 of 14 legs):

- aborted spans **5 → 0** (`PH6.1`)
- the Map class **9 → 10** (`PH6.2`)
- `unit-599`'s published **10 is EXACT**: `regex \ balanced` 0 **and** `balanced \ regex` 0, so the
  two keys agree **member for member**, not merely in count (`PH6.3`)
- of the five formerly-aborted spans, **exactly one** is a class member; the other four have no
  angle in their type arguments at all and `[^<>]*` reaches them already (`PH8.1`, `PH8.2`)
- the newly admitted member `byHost` has **`sizeReads = 0`**, so the reachable count stays **1** and
  it is still `importTargets` (`PH7.2`, `PH7.4`)

**Carryable.** *When a scanner reports aborted spans, the aborted count is not a caveat on the
figure — it is a subpopulation that can contain the very members the figure is about.* Here it
contained one of them, and the figure without it was wrong by one in the direction that made
somebody else's published number look like an over-count.

## 3. Against myself, five ways

1. **`P7`/`P8` refuted: I registered a zero because the family's last two units ended in zeros.**
   `unit-599` priced its direct-tail successor at a measured zero and its hazard column at zero;
   `unit-597` closed at `0 of 835`. The prior is not evidence. One member existed and the drive
   found it. *`P8` was a conjunction — "exactly 0, and equal to `P7`" — and only the printed detail
   (`movers 1 · P7 1`) makes it separable: the equality **held**, the zero did not. A conjunction
   graded as one predicate would have hidden which half failed, which is my own 12-09 carryable
   arriving one fire later in a form I had not guarded against.*
2. **`P3`'s sign was wrong, and the mechanism I named does not exist in this corpus.** `FNTYPE` is
   **0 of 1031 files**. I registered a blindness I could describe and did not check that it had a
   member, then attributed the real disagreement to the other unit's key. *A declared residual with
   zero members is a correct declaration and a useless prediction.*
3. **`K8` registered wrong, for the exact reason my own task list has boarded.** I registered
   `a.size > 0` as `CHANGE`. The subject's own tables put `['>', 0]` in `EMPTY` and only `['>', 1]`
   in `CHANGE`; `PH5.2` derives `direction('>', 0) === 'EMPTY'` by **evaluating the subject's
   sliced branch literals**, not by re-guessing. FAIL as registered, not relaxed. The cell still
   establishes what it was for — `PUB OTHER-BOUND/EMPTY` → `N MAP-BOUND/EMPTY`, direction untouched.
4. **`PH1.3` shipped an inverted conclusion inside this unit, and the only reason it is caught is
   that `PH1.1` was rewritten before the run.** My first draft of `PH1.1` was a disjunction
   satisfied by both outcomes. I replaced it with one directional claim — *the key's own matched
   text crosses the closing `>`* — and that claim going **BAD** is the whole correction. Had the
   disjunction shipped, `PH1.3` would have been the finding and `unit-599`'s exact figure would be
   on record as an over-count.
5. **`C7` was registered over three arms and driven over five, and both of the run's red controls
   live in the two extra arms.** The registered form (`PUB`, `G`, `N`) **passes**: the alignment
   loop breaks on first failure and it names `N_C3B`, so the four arms before it aligned. The
   widened form fails — and that failure is the next section.

## 4. The keeper: a cripple on a dual-purpose locator moves the POPULATION, and an index-aligned mover walk then reports an artefact

`C3b` substitutes a never-matching pattern for both locators. One of the six substitution sites is
`S1`, the `setTailIndices` **exclusion** walk — the locator is used both to **select** the
population and to **classify** it. With nothing matching, nothing is excluded:

| | `G` | `N_C3B` |
|---|---|---|
| population | **141** | **226** |
| `excludedDirectTails` | **85** | **0** |

`141 + 85 = 226` exactly (`PH3.1`). The mover walk compares **index `i` against index `i`**, so
run 1's reported **`G → C3b : 133 movers` is an artefact** — it compared non-corresponding sites
across arrays of different length (`PH3.2`). Re-keyed on `path:off` **identity**:

- **59 of `G`'s 141 sites move**, and they are exactly `G`'s four keyed classes
  (`SET-BOUND 46 · MAP-BOUND 13`) — the **destruction** direction confirmed as declared (`PH3.3`)
- **85 sites exist only under the cripple**, equal to `G`'s exclusion count (`PH3.4`)

And `C3b`'s **first** cell, `movers > 0`, **PASSED — on the artefact.** A green cell on a number
that means nothing is worse than a red one.

> **Carryable, and it is narrower than "check your cripples":** *when a cripple is applied to a
> locator that both SELECTS the population and CLASSIFIES it, the population size changes, and an
> index-aligned mover walk across the arms is measuring nothing while reporting a number. Register
> the positional-alignment control over the **cripple** arms, not only the cure arms — and key a
> cripple's movement on member identity, never on index.*

The no-op cripple `C3` is clean: `N`'s locator substituted for `G`'s exactly, **0 movers** (`C3`),
and its direction was named at registration rather than after the board came back.

## 5. The instrument is a member of its own population, and post-hoc 1 caught it

`PH0` went BAD on a corpus count: run 1 walked **1029** files, post-hoc 1 walked **1030**. The delta
is **this unit's own post-hoc file**, a `.mjs` under `docs/research/`, committed between the two
runs. Post-hoc 2 walked **1031** for the same reason, and names all three of this unit's files that
are inside the corpus (`PH9.1`).

It moved no figure, and that is measured rather than assumed: this unit's own files contribute
**0** `.size` comparison sites and **0** class members (`PH9.2`, `PH9.3`). But the leg is honestly
BAD as registered — *a unit whose corpus is "tracked code under `docs/research/`" joins its own
population the moment it commits, so any re-derivation after a commit is over a different
population than the run it is checking.*

## 6. Declared blindnesses, and what the run did to each

| declared, before the run | what the run says |
|---|---|
| depth-2 nesting is beyond `N` | `K6` holds under all three arms. Population residual at depth ≥ 2: **0** — the 10 members are all depth 1 (read off their `ta` values, printed whole) |
| function types in type arguments | `K5` holds under all three arms. Population: **0 members**. The declaration was correct and the prediction built on it (`P3`) was useless |
| `unit-599`'s 10 is a count, identity unpublished | still true, and it is why §2's correction had to be made by **re-keying**, not by comparing member lists. `PH6.3` establishes member-for-member agreement using **this unit's** two keys, which is the strongest statement available |
| literal source text only | unchanged; a construction assembled by concatenation is invisible to every key here |
| a locator cure is not a semantic one | unchanged; `stripSource(raw, true)` is upstream in the subject's own pipeline |
| `$` as a bound identifier | held: no bound name is interpolated into any pattern in this unit. Bound names are searched with `String.prototype.includes` |

**One blindness the pre-registration did not declare, found by `PH2`:** the scanner's own abort
rule. Named in §2, cured in post-hoc 2, and its exact size at the moment of the run was **5 spans,
1 of which was a class member**.

## 7. The decision, taken rather than deferred

Per `PRE-REGISTRATION` §9, fixed before any number was seen: **the nested-tolerant locator is not
applied to a frozen file in this fire.** It is **routed with its member list attached** — one
member, `probe-round303…:535`, whose moved row buys zero hazards. The frozen arm, `unit-527`'s arm
and `unit-599`'s driver are all unwritten: **changed 0 · added 0 · removed 0** over all three
directories (`C5`), every pin `disk === HEAD` (`C4`).

Filed forward instead: a **v2 section** on
`docs/research/BLANK-WITH-THE-SHARED-SCANNER-CONVENTION.md`, extending that convention's rule from
*blanking* to *span walking* — `braceSpanEnd` / `parenSpanEnd` from the shared lib rather than a
hand-rolled depth loop. This unit is its own evidence: the hand-rolled loop was wrong by one member
in a population of ten.

## 8. What ran

Spawns **15**, of which `node` children **1** (the `C1` control, which drove the frozen arm
unchanged and reproduced all ten of its class cells, its population of 141 and its 85 exclusions).
Mutating git **0**. Pins: frozen subject 27,131 B `35e449901131`; `unit-527`'s arm 24,672 B
`dbebb76f4491`; `unit-599`'s driver 34,868 B `b1174d0ad658`; `strip-source.mjs` 25,470 B
`347fb5cd1614`; `decl-body.mjs` 17,928 B `c5e8b2a8d618` — all clean against `HEAD`.

Run 0 of post-hoc 1 **crashed**, and the first failure text is committed **before the fix** at
`captures/posthoc-run0-crash.txt`: `PH5` sliced on `function direction(` and the subject declares
`direction` as a `const` arrow, so `indexOf` returned `-1` and `slice(-1, …)` produced a fragment
that evaluated without defining the name. The fix asserts **both** anchors unique first — which is
what a `-1` from `indexOf` should always have been made to say out loud.
