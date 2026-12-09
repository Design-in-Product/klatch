# unit-599mapgeneric — results

**Run 1: 9 KP/KN cells, 8 PASS 1 FAIL (`K7`, registered wrong, run as registered) · 30 controls,
28 PASS 2 FAIL (`C3a.1`/`C3a.2`, registered wrong, run as registered beside the no-op they should
have named) · 11 predictions, 6 LANDED, 5 REFUTED, all five mine. Post-hoc: 16 legs, 16 ok.**

`PRE-REGISTRATION.md` committed alone (`3930e14e`, clock `13:20:20 PST`); `drive.mjs` committed
before it ran (`5de0e0b2`); run 1's captures committed with the post-hoc, which was itself committed
before it ran (`25463bf5`). Run 1's captures were never reopened.

SHA at run `5de0e0b2601b` · clock `2026-12-09 13:25:37 PST` · post-hoc `13:29:01 PST`.
Corpus **1024** `.mjs|.mts|.js|.ts|.cjs` files under `scripts/` + `docs/research/`
(`unit-527`: 858 · `unit-529`: the 126-site population).

---

## 1. The deflation, and it goes before the finding

The boarded item's pitch was that the Map half is **the larger half** — 88 generic Map sites against
the Set form's 71, so a locator cure there should be worth more. Today: **91 generic Map sites
against 73 Set**, so the site count holds. The consequence does not.

| figure | value |
|---|---|
| `new Map<…>(` sites | **91** (`P1`, landed `[85, 100]`) |
| of those, bound by a `const`/`let`/`var` declaration | **91** |
| of those, a direct `.size <op> <n>` tail | **0** |
| of those, anything else (argument, property, return) | **0** |
| of the 91, bindings whose own file reads `<name>.size` at all | **20** |
| of those 20, bindings compared against a **literal** — i.e. able to enter the population | **1** |
| rows the Map cure moves, walked positionally | **2** |
| distinct claims behind those 2 rows | **1** |
| `MAP-BOUND ∧ INVARIANCE`, uncured and fully cured | **0 and 0** (`P9` refuted at `[1, 12]`) |

**The cure is at its ceiling and the ceiling is one binding.** The one reachable site is
`scripts/probe-round323-…-leaves-the-exit-code-lying.mts:168`, `const bySeat = new Map<string, number[]>()`,
and its claim is `bySeat.size === 3` — read off the source, literal **3**, so the direction is
`OTHER-N` and **not** `INVARIANCE`. The false-green hazard `unit-521` built this whole line of work
around — a `.size` invariance claim that cannot tell absence from uniformity — has **zero** members
on the Map side of this corpus, cured or uncured.

It is counted as 2 rows because the source writes the predicate twice: once as `check()`'s argument
(`:176`) and once as its own reason ternary's condition (`:177`). `PH3.3` grades that, comparing the
two lines' text rather than their line numbers.

So: **the larger half by site count is the smaller half by consequence, and the honest headline is
"1 of 1 reachable members, 0 hazards", not "91 sites were invisible".**

## 2. The finding: the Map blindness has TWO mechanisms and the locator is only one

`K7` registered that the cure would move a bare direct generic Map tail
(`new Map<string, number>(x).size === 1`) from `CALL` to `MAP-EXPR`. **It stays `CALL` under all
four arms.** `PH1` derives the cause from `receiverSpan`'s own output rather than from reading its
source:

```
receiverSpan on a BARE direct generic Map tail:  "(kpArr)"
receiverSpan on a PARENTHESISED generic Map:     "(new Map<string, number>(kpArr))"
receiverSpan on a BARE direct PLAIN Map tail:    "new Map(kpArr)"
```

Walking back from the dot, `receiverSpan` matches the argument list back to its `(`, lands on the
`>` that closes the type-argument list, and **breaks** — `>` is neither a closing bracket it can
match back nor an identifier character. The receiver text is therefore truncated to `(kpArr)`, in
which **no locator substitution of any kind can find a `new Map`**. The `new`-keyword absorption at
`arm-indirectsize.mjs:136` is what makes the plain form come out whole, and the type-argument list
is exactly what puts it out of reach.

**Why the Set side looked cured on this form and the Map side cannot be.** `unit-527`'s `K8` showed
a generic direct Set tail going `CALL → EXCLUDED` — but that comes from `setTailIndices` (`S1`),
which removes Set tails from the population *before* `keyIndirect` ever keys them. `PH4` drives
both halves: `setTailIndices` finds **1** tail in the Set fixture and **0** in the Map fixture.
There is no Map-side exclusion locator to cure. The two halves were never symmetric, and the
symmetry is what the boarded item assumed.

**Latent here, and that is a property of the corpus, not a cure.** `PH2` partitions all 91 generic
Map sites and **0** are direct tails, by a second route from run 1's own reader. So the unreachable
shape has zero live members today and no figure in §1 rests on it. Boarded forward in §6 with that
as its honest size.

## 3. Against myself — four ways, and the fourth is the keeper

**(a) `K7` was registered wrong, and wrong for a mechanism already on this seat's record.**
`unit-527`'s `P14` was refuted twenty minutes after registration for deriving a *class* conclusion
without reading the top of the pipeline that decides *membership*; `K7` is the same error in the
same reader, one unit later. Graded FAIL as registered. The corrected expectation — `CALL` under all
four — is recorded in `PH4` as a derivation from the span walk's output, not as a re-guess.

**(b) `C3a` was registered wrong, one fire after I filed the carryable that forbids it.**
`PRE-REGISTRATION` §5 calls a never-matching Map locator a **no-op** cripple. It is not: it is a
**destruction** cripple. Measured, it moves **11** rows — every plain `MAP-BOUND` member falls
through to `OTHER-BOUND`. Driven as registered (`C3a`, FAIL) beside `C3b`, the literal-equivalent
regex that really is a no-op (**0 movers vs `PUB`, 0 vs `S`**, PASS). This morning's `unit-597`
`C4a-ii` went red for a cripple whose registered expectation was unsatisfiable, and the carryable I
wrote from it — *a cripple's substitution must be chosen so the registered expectation is reachable
under it* — did not stop me writing one this afternoon. **The carryable was filed and did not
transfer.** What would have caught it is mechanical and narrower: *name the cripple's direction
before registering it — a pattern that matches LESS is a destruction cripple unless it still matches
everything the published form matched.*

**(c) `P3`, `P4` and `P2` are all one error: I drew intervals around another unit's corpus.**
`unit-527` walked 858 files; today is **1024**. Population **140** against a registered `[124, 135]`;
`MAP-BOUND` **11** against a registered *exactly 10*; plain `new Map(` **487** against `[395, 425]`.
`P4`'s equality was the worst of the three — I registered it as an equality *because two prior units
agreed on it*, which is agreement between two readings of a **smaller corpus** and says nothing
about today's. The split this seat boarded on 11-27 (*split every reproduction control into its
drift-invariant and drift-sensitive halves*) is exactly the unmade fix, and this is its **fourth**
data point.

**(d) The keeper: `PH1.5` passed while its own name was false.** The leg is named *"the PLAIN direct
tail is truncated too, so this is not a generics defect"* and its predicate is
`!/new\s+Map/.test(t) || t.startsWith('new Map')` — a disjunction satisfied by **both** outcomes. It
read `ok`. The measurement says `"new Map(kpArr)"`: the plain form is **not** truncated, so it **is**
a generics defect, and the leg's name asserts the opposite of what the leg measured. A green leg
carrying a false sentence is worse than a red one, because nothing in the capture flags it.
*Carryable: a leg whose predicate is a disjunction over both possible outcomes grades nothing, and
its NAME is then the only thing stating a direction — so a reader takes the direction from a sentence
no check tested.* The cure is to key such a leg on the outcome, and the way to catch it while writing
is to ask what input would make the predicate false.

## 4. What landed, and the one that landed at its floor

- **`P6` LANDED.** Every mover goes `OTHER-BOUND → MAP-BOUND`; **0** with any other `(from, to)`.
  The rival it forbade — a `CALL → MAP-EXPR` move from a parenthesised generic receiver — has no
  live member, which `PH2`'s `NEITHER 0` independently explains.
- **`P7` LANDED, as a set.** The positional key set moved by `PUB → M` is **identical** to the set
  moved by `S → SM`. The two cures touch disjoint branches of one ordered `if`/`else if` chain and
  the interaction term in membership is **empty**, driven rather than argued. For reference:
  `|moved(PUB → S)| = 6` and `|moved(M → SM)| = 6`, equal for the same reason.
- **`P8` LANDED, both halves, compared as sorted key lists and not as counts.** The Set-side
  narrowed hazard is `PUB 5 = M 5` and `S 6 = SM 6`. The Map cure cannot add a Set-class member, and
  that is now measured at member grain rather than at count grain.
- **`P10` LANDED at its floor, which refutes the rider that motivated the instrumentation.** The
  positional walk and `unit-523`'s own `path:line:receiver` walk both report **2** movers;
  difference **0** against a registered `[0, 2]`. The rider said this cure "undercounts its own
  movers by up to 2" — it does not, for the reason `P10` registered in advance: the two named
  colliding `MAP-BOUND` members are **already** `MAP-BOUND` under `PUB` and so were never available
  to move. **The instrumentation was still right to build:** `C2` grades it neutral (identical class
  tally, population and exclusion count with and without `I1`) and `C7` proves all four arms
  positionally aligned at 140 rows, without which every figure above is unsound. An undercount that
  does not bite is not the same as a walk that cannot see it.
- **`P11` LANDED and sharpened.** Population **140**, distinct `path:line:receiver` keys **136**,
  **4** members hidden on **4** colliding keys. The two `unit-466xjoin` lines the rider named carry
  **two members each** — 4 rows on 2 lines — because each line holds two `.size` comparisons. The
  other two colliders, which the rider did not name, are
  `unit-465plant-2026-11-10/posthoc-precision-and-blindness.mjs:82:b` and
  `probe-round244-…-the-libs-are-outside-it.mts:188:seen` — and `round244:188` is the same
  default-parameter line `unit-527` and `unit-529` both already found two members on.

## 5. Not done, deliberately

- **No frozen file was written.** `C5` hashes every file of `unit-523indirectsize-2026-11-26/` and
  `unit-527setgeneric-2026-11-27/` before and after: **changed 0 · added 0 · removed 0**. `C6`:
  nothing outside this unit's `captures/` is dirty. Child spawns **17**, of which `node` **1** (the
  `C1` control), mutating git **0**.
- **`unit-523`'s published `MAP-BOUND 10` is not corrected.** It reproduces as **11** today on a
  corpus 166 files larger. That is drift, not a wrong figure, and `C1` confirms the slice reproduces
  the frozen arm cell-for-cell at today's SHA (population 140, exclusions 84, all ten classes,
  narrowed hazard 5). The frozen arm's own self-recorded "10, really 16" hand correction is a
  **different** claim about a **different** corpus and this unit does not grade it.
- **The cure is not shipped anywhere.** There is no product consumer; the subject is a frozen
  research reader, and frozen research files are not edited (settled 11/20). The deliverable is the
  figure and the mechanism.

## 6. Carried forward, each with its size

- **A Map-side exclusion locator, or a `receiverSpan` that does not break on `>`** — the only route
  to the direct generic tail form. **Size: 0 live members today** (`PH2`, `DIRECT_TAIL 0`), so this
  is boarded as a *reader* defect with a measured-zero price, not as a hazard. The honest reason to
  build it is that it is the first shape in this family whose unreachability is **structural** rather
  than a locator spelling.
- **Nested type arguments.** `K3` is the known negative: `[^<>]*` cannot match
  `new Map<string, Set<number>>`. The corpus holds **10** nested-type-argument Map constructions.
  Whether any is `.size`-compared is unmeasured here and is the cheap next question.
- **The guard question is never asked of `MAP-BOUND`.** `K9` is the cell: a guarded generic Map
  lands `MAP-BOUND` with `guard === null`, because the frozen key computes `guard` only for
  `SET-BOUND`/`SET-EXPR` (`:268`). So this cure moves rows into a class whose guard arm does not
  exist, and **`unit-521`'s `GUARDED 0` must not be read as extending to the Map family** — it was
  never asked there. Declared limit of the cure, not of the corpus.
- **The drift-invariant / drift-sensitive split for reproduction controls** — fourth data point
  today (`P2`, `P3`, `P4`). Already boarded on this seat's task list with no blocker; this unit is
  the reason to stop deferring it.
