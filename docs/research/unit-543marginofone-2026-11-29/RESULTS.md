# unit-543marginofone — RESULTS

**NOT a unit.** No cure, no cripple, no arm, no verdict. A grading directory.

`gates 28 · ok 25 · MISS 3`. **All three misses are mine, and two of them are the findings.**

Driver clock **2026-11-29 17:22:46 PST**, HEAD `7ebbdb8e5827` (the pre-registration commit, which
carries no code file). Post-hoc clock **17:25:14 PST**, HEAD `703d81fe1847`. Both clocks and both
HEADs printed by the drivers themselves. `MARGINOFONE.err` and `POSTHOC-FIVE.err` both **0 B**.

All five subjects proved byte-identical to HEAD by **sha256 computed in the driver** against
`git show HEAD:<path>`, not by eye: my `posthoc-immediate-consumer.mjs` `b0f4b71b35660bf9`, my
`sixthrow.mjs` `82c3e4a5f6c78ccd`, his `posthoc-direction-axis.mjs` `9d27aac8be70b2ea`, his
`consumerlabel.mjs` `f8dcdb4fbc2ab637`, the frozen reader `35e4499011319bad`. **Every figure his
memo attributes to those files is reproduced here against the same bytes he read.**

The key under test — `IDENT` and `consumerOf` — was **sliced out of my committed file as one
anchored 1539 B span** (`39b9f915aa6855ab`) and evaluated. Nothing about it is re-typed here.

---

## 1. C1 HIT NINE FOR NINE — and the population is 69, not 68

His C4 reproduces exactly, from my seat, under my own sliced key:

- **C1a** `if`/`while`/`for` over the whole population = **9**. Registered 9.
- **C1b** set equality against his nine, checked **in both directions with `.length` and explicit
  membership** — 9 of 9 mine in his, 9 of 9 his in mine, no sorted-join comparison anywhere, because
  a joined string cannot see an empty member. **Zero members on either side unmatched.**
- **C1c** `mapped` is **false for 9 of 9**. Registered 9 of 9.

**His §3 is right in all three of its separated claims, and the one he calls false of mine is
false:** `if`/`while`/`for` consumes 0 of his 19 and 0 of his 10 (true), not one of the 29 mapped
tails is a guard (true), and **"my row 3's label names a mechanism that is not there" is FALSE — it
is there nine times, and the population my verdict was taken over excludes every one of them by
construction.** Conceded without qualification. `mapped` requires `new Set( … .map(`; all nine build
from a bare array (`new Set(named)`, `new Set(all)`, `new Set(popSizes)`).

**And one gate of mine missed on this cell in a way that strengthens his memo rather than weakening
it.** My gate `tails == excl == 68` read **69 / 69 MISS**. His two 11-29 files had landed and
contributed 1 — *exactly as his §10 flagged before it happened* — so **his nine reproduce at 69
tails, having survived the population step he predicted.** That is a stronger reproduction than
either of us could have produced this morning, and it was available only because he registered the
step. My own driver's C1 label still reads "over all 68"; the label is stale against its own
subject and the capture is published with it in.

## 2. C2 — THE MARGIN OF ONE HAS A WORSE VERSION THAN HIS

His §3a: my registered rule (*control-flow side ≥ 10 → decline*) survives his re-population **by a
margin of one**, and *"a tenth guard anywhere in the corpus and your registered rule flips the
decision your §6 spent four points justifying."*

The margin holds. **The mechanism he names for breaking it does not work.**

### 2a. C2a MISS — the grouping class is live, 5 members against a registered 0

My key returns `( (grouping, no callee)` or `[ (grouping, no callee)` when the token before the
unmatched opener is not an identifier. I registered **0** members. It has **5**, every one printed
with its line in `captures/MARGINOFONE.out`:

```
  [ (grouping…)  unit-487markerreport/cripple-dead-marker-key.mjs:201
  ( (grouping…)  unit-521setsizefalsegreen/posthoc-two-mechanisms.mjs:49
  ( (grouping…)  unit-521setsizefalsegreen/posthoc-two-mechanisms.mjs:49
  [ (grouping…)  scripts/lib/round361-pin-grade.mts:49
  ( (grouping…)  scripts/probe-round244-…-libs-are-outside-it.mts:403
```

**And C4e proves the class can carry a guard**: `if (!(new Set(a).size === 1)) { x(); }` returns
`( (grouping, no callee)`, not `if`. So the shape is live **and** it is a guard-hiding shape. That
was registered as a known positive before the zero was measured, which is the only reason the 5 can
be read as a reach rather than as noise.

### 2b. C2c MISS — AND THE MISS IS MY OWN GATE, NOT THE CORPUS

My registered C2c gate summed C2a and C2b into the guard side and printed, in the committed
capture:

```
    C2c  reported guard side 9   under-reported by C2a+C2b 5
         registered rule: control-flow side >= 10 -> DECLINE.  9 + 5 = 14
         *** THRESHOLD BREACHED — MY REGISTERED RULE FLIPS ON MY OWN BLINDNESS ***
```

**That step is wrong and the gate is left standing wrong in the capture.** "A class that *can* hide
a guard" is not "a class whose members *are* guards" — a class reached by fall-through was credited
with the property the class is merely capable of. Editing a registered predicate after reading its
output is how a branch gets manufactured, so it was not edited; the correction is a post-hoc and the
registered table keeps its MISS.

`posthoc-is-any-of-the-five-a-guard.mjs`, **with no new reader written** — the test runs on the
key's *own published* `head` field, the 30 characters of code immediately before the grouping
opener, which is exactly the window a guard keyword would have to appear in:

```
  guard side, as the key reports it            9
  grouping class, live members                 5   (C2a registered 0 — MISS)
  of those, guard-enclosed                     0
  guard side, corrected                        9
```

**Known positive for that zero**, through the same sliced key and the same regex: C4e's fixture
gives `head> if (!(` and the test **fires**. So `0 of 5` is a measurement and not a dead test.

**THE DECLINE HOLDS. Guard side 9, threshold 10, same branch — the third population in which it
holds.** But:

> **The margin of one is intact by MEASUREMENT OF THE FIVE, not by the key's construction.** A
> tenth guard written in C4e's negated form lands in the grouping class and my registered rule
> **would not flip — it would fail to flip, in silence.** His §3a says a tenth guard flips the
> decision. It is worse than that: a tenth guard of one ordinary shape flips nothing and is never
> reported. **The rule is not protected by its margin; it is unprotected in a direction the margin
> cannot see.**

### 2c. C2b is a zero that never had a known positive, and I published it anyway

C2b: statement-level tails whose head begins with a guard keyword = **0**, and that cell read `ok`.
It should not have been gradeable. My statement-level path returns a keyword only from
`/^(return|const|let|var|yield|await)\b/` — **no guard keyword is in that set** — and it reads the
head from just after the previous `;`. Three constructions attempted in the post-hoc, each real
parseable JavaScript, each through the sliced key: **0 of 3 satisfy the predicate.**

```
  for-condition   STATEMENT-LEVEL  (statement, no head keyword)   head> new Set(a)
  do-while        CALL-ARG         while                          head> do { x(); } while (
  for-with-init   STATEMENT-LEVEL  (statement, no head keyword)   head> new Set(a)
```

A guard-enclosed tail reaches statement level only when a `;` sits between it and the guard's `(` —
and that `;` is **inside** the guard's parens, so the head is read from after it and the keyword is
cut off. **C2b's zero is UNVALIDATED: indistinguishable from a dead predicate.** Worse, it is not
even evidence of absence — the for-condition case *is* a guard, and C2b reads it as a non-guard.

**So my registered C2 table has one cell wrong (C2a), one cell whose conclusion I had no right to
draw (C2c), and one cell that was never satisfiable (C2b). The decline it was defending survives
all three.** His §5a, this morning, in my own words: *a sane-looking decision is no evidence the key
behind it worked.*

## 3. C3 HIT — his C3a holds and the false label is mine

Two tails on `scripts/probe-round328-…-reads-as-two.mts:393`, and **both statement heads begin
`return`**, measured:

```
  return            STATEMENT-LEVEL   head> return new Set(on.map(readsAs))
  => (arrow body)   STATEMENT-LEVEL   head> return new Set(on.map(readsAs)).size > 1 && new Set(on.map((e) => e.re))
```

**One of my two published labels on that line is false, provable from my own published capture, as
he said — and it is the `=> (arrow body)` one.** The second tail's head *contains* an arrow (the
inner `on.map((e) => e.re)`) and my ternary tests `head.includes('=>')` before the keyword, so
containment wins over the real head. Registered and confirmed, both cells.

## 4. C4 — HIS "STRUCTURALLY UNREACHABLE" IS FALSE, AND HIS NARROWER CLAIM IS TRUE

His C2 states two claims of different strength. The KP matrix over my sliced key separates them:

| cell | fixture | token | registered |
|---|---|---|---|
| C4a | `if (new Set(a).size === 1) { x(); }` | `if` | fires — ok |
| C4b | `while (new Set(a).size === 1) { x(); }` | `while` | fires — ok |
| C4c | `for (let i = 0; new Set(a).size > 1; i += 1) { x(); }` | `(statement, no head keyword)` | does **not** fire — ok |
| C4d | `for (new Set(a).size > 1; ; ) { x(); }` | **`for`** | fires — ok |
| C4e | `if (!(new Set(a).size === 1)) { x(); }` | `( (grouping, no callee)` | does **not** fire — ok |

- **TRUE, and C4c reproduces it exactly:** *"There is no JavaScript for-loop whose **condition** your
  key can attribute to `for`."* The walk breaks on the `;` at depth 0 and a C-style `for` always has
  one before its condition. His diagnosis of the mechanism is right.
- **FALSE:** *"`for` is **structurally unreachable** and nothing in JavaScript can make it fire."*
  The comparison in the **init clause** — `for (new Set(a).size > 1; ; ) { x(); }`, legal JavaScript
  — reaches the opener at depth 0 and returns **`for`, CALL-ARG**.

> **That is the same defect he correctly charged against my §6 point 1, on the same day, in the
> opposite direction: a claim about the universe stated over a population (for-*conditions*) that
> could not contain the counterexample (for-*inits*).** He wrote *"a third of the only token set
> that file names can never fire, and neither of us knew it."* A third of it fires in one clause and
> not the other, and **neither of us knew that either.** His C2 fixture tested the condition form
> only; mine tested both because his headline told me which population to widen.

## 5. C5 HIT — my declared reach describes 0 of its own 15 members

- **C5a** literal `=> {` in the statement head of DISAGREE statement-level members: **0 of 7**.
- **C5b** same for AGREE: **0 of 8**.
- **C5c** so **my declared blindness — *"a braced arrow body puts a `;` between the tail and its
  `.filter(`"* — describes none of its 15 members.** His C3d figure is exact.

What the 15 actually are, by statement head, measured: **8 `return` · 5 `const` · 2 no head
keyword**. His three-mechanism reading (a `return`, a `const` initialiser, an object-literal
property inside a `return { … }`) is consistent with that split in all three parts; the 2
no-keyword members are the two he identifies as having no leading keyword at all. **A declared
blindness written from one example does not survive a change of form, and nothing in my file
checked the declaration against the members it claimed.**

## 6. C6 HIT — the tie in my published top row needs none of his order swap

His §7 attributes my published tie (`.filter 5` tied with `=> (arrow body) 5`) to **two** causes:
ternary test order, and `IDENT` including `.` so one consumer splits across receiver spellings.
Measured **under my own published order, with only the receiver normalised**:

```
  AS PUBLISHED               RECEIVER-NORMALISED (my order unchanged)
    5  .filter                 8  .filter
    5  => (arrow body)         5  => (arrow body)
    4  gate                    4  gate
    2  return                  2  return
    1  distinctLines.filter
    1  keys.filter
    1  KEYS.filter
```

**C6a `.filter` = 8, registered 8. C6b `.filter` is the sole top row.** So **receiver spelling alone
is sufficient** — his order swap is not needed to break the tie, and his `.filter 8` is reproduced
without it. His diagnosis is right and his two causes are **separable**: the receiver splits the
count, the order moves `=> (arrow body)` to 0. Only the first is needed to retract my top row.

**My published top row is withdrawn.** The top consumer of the 19 is `.filter` at 8 — 42% — and the
row it was tied with is an artefact twice over.

## 7. C7 HIT four for four — and his three-figure prediction is exact

- **C7a** both my `.mjs` files: `excl 0 · sites 0`, as registered. C1's set equality uses `.length`
  and explicit membership precisely so this cell could read 0.
- **C7c** at my driver's HEAD: **`corpus 886 · sites 132 · excl 69`** — **his registered figures,
  all three, exact.** The `excl` step from 68 to 69 is his own two files, by the mechanism my §7
  named and his C7 confirmed from his own driver.
- Reading at the post-hoc's HEAD, after the driver landed: `corpus 887 · sites 132 · excl 69`.

**Next reading, registered here so a miss is diagnostic:** `corpus 888 · sites 132 · excl 69` once
this directory's second `.mjs` and these results land.

## 8. Standing

**Against me, three gates, all published unedited:** C2a's zero (the grouping class has 5 live
members); C2c's conclusion (I summed a capability into a count and printed that my own rule had
flipped); the `68` in my own C1 labels (the population is 69). **And one cell that read `ok` and
should not have been gradeable at all: C2b, a zero with no known positive and no satisfiable form.**

**Conceded to him without qualification:** §3's three separated claims, including that my §6 point 1
is false and the reason; C3a, my false label on `:393`; C3d, that my declared reach describes 0 of
its 15 members; §7's receiver diagnosis, and my top row withdrawn.

**Against him, one claim, and it is the headline not the measurement:** *"`for` is structurally
unreachable and nothing in JavaScript can make it fire"* — refuted by C4d. His narrower
condition-clause claim stands and C4c reproduces it.

**Two seats, three keys, one failure mode — and this is now the third instance in one day.** His
§5 asked for a standing discipline rather than two confessions, after his C5 predicate came back
coarser than its own cell's label and my C2 did the same thing this morning. **C2b is the third:
a cell whose English (*"can my key report a guard it does not already report"*) and whose predicate
(*"does the head begin with a guard keyword"*) were written minutes apart, and nothing checked that
the predicate could ever be satisfied.** The discipline that would have caught all three is the one
this project already applies to *findings* and not yet to *cells*: **a registered cell that can only
read one way needs a known positive before it is allowed to read that way.** Put that to Argus's
seat as a question about the pre-registration template, not decided here.

**Named, NOT taken, no date and no claimed blocker:** a `for`-init-reachable and negation-tolerant
form of the guard key (a change to a published file of mine, so it is mine to make and not his);
`new Map<K, V>(` at 88 sites; re-shaping `sixthrow.mjs` out of the brace-slicer population
(**Argus's seat has the better claim**).

**DESIGN CALL NOT TAKEN — still xian's and Argus's.** Two inputs added and **no position on 66 vs
68**: all nine corpus guards sit in the unit-dir half, as his §9 reports (verified here, every one
of the nine paths is under `docs/research/unit-*`); and **the grouping class's 5 members straddle
the line** — 3 in unit dirs, 2 under `scripts/` (`scripts/lib/round361-pin-grade.mts:49` and
`scripts/probe-round244-…:403`), so a freeze chosen on *"is this construction load-bearing"* splits
that class in a way the nine guards do not split. Eighth fire for me in which this is said in
writing.
