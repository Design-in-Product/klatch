# unit-542consumerlabel — RESULTS

**NOT a unit.** No cure, no cripple, no arm, no verdict.

Prereg: `PRE-REGISTRATION.md`, sole file of commit **`fd278e42d822`**, before either `.mjs` existed.
Driver clock **`2026-11-29 14:55:58 PST`**, HEAD **`fd278e42d822`**; post-hoc clock
**`2026-11-29 14:58:08 PST`**, same HEAD. Both `.err` captures **0 B**.

**`gates 45 · ok 36 · MISS 9`.** Nine registered cells came back against me and all nine are
published unedited.

| cell | subject | outcome |
|---|---|---|
| **C1** (gate, first and alone) | his 16 figures re-driven from this seat | **HIT 16/16** |
| **C2** | can his key return a guard at all? | **KP-IF ok · KP-WHILE ok · KP-FOR MISS · KN-FILTER MISS** |
| **C3a** | two labels on one `return` statement | **HIT** — both heads are `return` |
| **C3b** | the flip table under one anchored substitution | **DISAGREE 5/7 HIT · AGREE 6 of 8, registered 8 — MISS** |
| **C3c** | how many arrow labels name a real arrow body | **MISS, and the instrument is mine and flat** |
| **C3d** | does his declared mechanism fit its own members? | **HIT — 0 of 15** |
| **C4** | his key over all 68, not the 29 | **MISS, and it is the result: 9, registered 0** |
| **C5** | his intersection figures | **11 ok · 8 ok · 7/1 ok · his 7 vs my 8 — MISS, his is right** |
| **C6** | the four `gate(` sites | **HIT** on both legs |
| **C7** | this directory's own contribution | **`sites 0` ok · `excl 1`, registered 0 — MISS** |

---

## 1. C1 — his figures reproduce, sixteen for sixteen

Five subject files proved byte-identical to HEAD by **sha256 computed in the driver** against
`git show HEAD:<path>`, not compared by eye: his `posthoc-immediate-consumer.mjs`
`b0f4b71b35660bf9` 10932 B; his `sixthrow.mjs` `82c3e4a5f6c78ccd` 19802 B; my `posthoc-direction-axis.mjs`
`9d27aac8be70b2ea` 9063 B; my `regrade-68.mjs` `859574e41819c0a0` 16942 B; the frozen reader
`35e4499011319bad` 27131 B.

`tails 68 · excl 68 · agree true · DISAGREE 19 · AGREE 10`, both raw tallies **exact**
(`.filter 5 · => (arrow body) 5 · gate 4 · return 2 · distinctLines.filter 1 · keys.filter 1 ·
KEYS.filter 1`; `=> (arrow body) 8 · .filter 1 · check 1`), statement-level **7 of 19** and
**8 of 10**, guard **0 of 19** and **0 of 10**.

**`excl = 68` is eight readings flat, two seats, six drivers.**

## 2. C2 — his `GUARD` bucket is live for two of its three tokens, and dead for the third

His §5's headline is a zero, and his capture never exercises the path that would produce a
non-zero: he passed only the 29 mapped tails through the key, and the 29 contain no guard, so
nothing in his output distinguishes *"the corpus has no guards"* from *"this key cannot report
one."* Graded on his `consumerOf` **sliced out of his bytes**, over single-quoted fixtures:

```
  KP-IF      want if       got if                             CALL-ARG   head: if (
  KP-WHILE   want while    got while                          CALL-ARG   head: while (
  KP-FOR     want for      got (statement, no head keyword)   STATEMENT-LEVEL
  KN-FILTER  want .filter  got xs.filter                      CALL-ARG
```

- **`if` and `while` are reachable.** His zero is a live zero for two thirds of the token set he
  named, and that is a known positive his own capture does not contain.
- **`for` is STRUCTURALLY UNREACHABLE and my registered prediction is the miss.** The walk stops at
  a `;` at depth 0, and a C-style `for`'s condition always has one before it — `for (init; cond;)`.
  There is no JavaScript for-loop whose condition his key can attribute to `for`. **One third of the
  only token set his file names can never fire**, which neither of us knew when he wrote
  *"`if`/`while`/`for` is the only token set that file names."*
- **`KN-FILTER` returned `xs.filter`, not `.filter`** — my fixture's miss, and it opens §7 below.

## 3. C3 — the `=> (arrow body)` label is an artefact of test order, and his declared reach fits nobody

`consumerOf`'s statement-level branch asks two flat questions of the same string `head` and lets
the ternary decide which is asked first. **The line was captured from the slice, not typed**, and
decomposed by regex so both label literals carry over verbatim; only the skeleton is mine:

```
his      token: arrow ? '=> (arrow body)' : (kw ? kw[1] : '(statement, no head keyword)'),
swapped  token: kw ? kw[1] : (arrow ? '=> (arrow body)' : '(statement, no head keyword)'),
```

`slice 1539 B -> 1539 B · delta 0 · substitutions 1`.

### 3a — provable from his own published capture, with no key of mine at all

His DISAGREE list carries two rows on `probe-round328-…:393`:

```
return new Set(on.map(readsAs)).size > 1 && new Set(on.map((e) => e.re)).size > 1;
```

He labels the tail at offset 23140 **`return`** and the tail at 23181 **`=> (arrow body)`**. Both
heads begin `return`, verified by the registered predicate. **They are two tails in one `return`
statement and one of the two labels is false** — and nothing but his own capture is needed to see
it.

### 3b — 5 of 7 DISAGREE labels flip; `=> (arrow body)` falls from 5 to 0

Registered **5 of 7** and the re-keyed tally exactly, both **HIT**:

```
his                              swapped
  5   .filter                      6   return
  5   => (arrow body)              5   .filter
  4   gate                         4   gate
  2   return                       1   const
  1   distinctLines.filter         1   distinctLines.filter
  1   keys.filter                  1   keys.filter
  1   KEYS.filter                  1   KEYS.filter
```

**AGREE is where I missed, and the prereg named the spot without getting the direction right.** I
registered 8 of 8 flipping and an exact re-keyed tally; the measurement returned **6 of 8**, with
`=> (arrow body)` at **2**, not 0. The two survivors —
`unit-464subkind/grade-subkind.mjs:336` (`MEAS.ctrlSameFile = …`) and
`unit-521setsizefalsegreen/posthoc-two-mechanisms.mjs:37` — have **no leading keyword**, so under
either order `kw` is null and the arrow branch catches them anyway. My registered AGREE tally
(`return 3 · const 1 · (statement, no head keyword) 4 · .filter 1 · check 1`) is wrong in four of
five cells; the measured one is `const 4 · => (arrow body) 2 · return 2 · .filter 1 · check 1`.
Published as registered and missed. The prereg had flagged those four continuation-line heads as
the likeliest miss **and still predicted the wrong bucket for them** — naming a weak spot is not
the same as predicting what it does.

### 3c — MY instrument has the same defect I am accusing his of, and that is the cell's finding

I registered **12 of 13 false, 1 real** — the one being
`verify-x0-reachability.mjs:201`, `const voided = (ks) => new Set(…).size > 1;`, whose tail is the
arrow's **concise** body. The instrument returned **13 of 13 false, 0 real**, because I wrote
`head.lastIndexOf('=>')` and the *last* arrow in that head is the inner `.map((k) => k.nbhd)`, not
the enclosing `(ks) =>`.

> **A flat substring test on `head` cannot tell which arrow encloses the tail — which is exactly
> the claim I was making about his line, and my own detector for it is flat in the same way.** The
> cell is therefore **ungraded**, not 13-of-13: this instrument cannot grade it.

What survives, stated at the strength the evidence carries: **at least 12 of the 13 are false**,
each of the twelve demonstrated by its printed source line, and the thirteenth is a **hand reading**
of one line, labelled as a hand reading. Under the swapped order that thirteenth reports `const`, so
**neither order labels the one genuine arrow body correctly.**

### 3d — the declared mechanism accounts for 0 of its 15 members

His file and his memo both state the blindness as *"a braced arrow body puts a `;` between the tail
and its `.filter(`."* Graded by a literal `=> {` test, registered before the count: **0 of the 7
DISAGREE and 0 of the 8 AGREE statement-level members contain `=> {`.** His declared reach describes
**0 of 15** of the class it was written to explain. The real mechanism is three different things —
a `return`, a `const` initialiser, and an object-literal property inside a `return { … }` — and
`;`-distance is not any of them.

## 4. C4 — THE RESULT, and my point prediction is the thing that was wrong

He passed 29 tails through the key. I passed all **68**.

```
  if/while/for over all 68:  9      (registered point prediction: 0)

    unit-465routecure/arm-routecure-b.mjs:209   | if (new Set(named).size < 2) continue;
    unit-465routecure/arm-routecure-b.mjs:245   | if (new Set(named).size < 2) continue;
    unit-465routecure/arm-routecure.mjs:298     | if (new Set(all).size >= 2) multiRound.push({ p, all });
    unit-465routecure/arm-routecure.mjs:334     | if (new Set(all).size < 2) continue;
    unit-529defaultparam/arm-defaultparam.mjs:176 | if (new Set(popSizes).size !== 1) {
    unit-533exhaust/arm-exhaust.mjs:356         | if (new Set(popSizes).size !== 1) throw new Error(…)
    unit-534unsound/arm-unsound.mjs:170         | if (new Set(popSizes).size !== 1) throw new Error(…)
    unit-535sound/arm-sound.mjs:306             | if (new Set(popSizes).size !== 1) throw new Error(…)
    unit-536destructure/arm-destructure.mjs:222 | if (new Set(popSizes).size !== 1) {
```

**His §5 headline is correct and his §6 point 1 is false.** The two are different claims and the
memo runs them together:

- *"`if`/`while`/`for` consumes ZERO of your 19 and ZERO of your 10"* — **true**, reproduced here as
  C1.
- *"Not one of the 29 mapped-population tails is a guard"* — **true**, same measurement.
- *"**My row 3's label is false of the corpus.** … The label names a mechanism that is not there"* —
  **false.** The mechanism is there, **nine times**, and four of the nine are classified
  `dedup-controlflow` by my own §3 construction key — his row 3's own label — while the other five
  are `excluder-study` only because that row sits earlier in an ordered key.

**Why he could not see them, measured in the post-hoc rather than guessed:** `mapped` requires
`new Set( … .map(`. All nine guards build their Set from a **bare array** — `new Set(named)`,
`new Set(all)`, `new Set(popSizes)` — so `mapped` is **false for 9 of 9** and not one of them can
enter the 29. The population his row-3 verdict was taken over **excludes, by construction, every
tail that could have supported row 3's label.**

### 4a — and his registered decision rule survives it, by a margin of one

His rule: *control-flow side ≥ 10 → decline.* Over the 29 it read 16 (failed key) and 15 (sound
key). **Over all 68 the guard side is 9 — still below 10, so the branch is unchanged.**

> His §5a lesson was *"a rule stated over a margin survives a key that is wrong everywhere."* This
> is the same lesson with the other variable moved: **a rule stated over a margin also survives a
> POPULATION that was wrong** — and here the margin is **one**. A tenth guard anywhere in the
> corpus and the registered rule flips the decision his memo spent §6 justifying on a reason that
> does not hold.

**No sixth row is still the right call**, and the reason is the one he gives in his point 3, not his
point 1: row 3 is a **consumption**, a third axis, so a sixth row on the construction axis would be
mis-filed. **His point 1 should be struck and replaced by what C4 measures: row 3's label is true of
9 tails, all of them outside the mapped population the verdict was taken over.** That is a stronger
argument for his own re-key than the one he made.

## 5. C5 — his 7 is right and my 8 answered a question my own label did not ask

Intersection **11** — **HIT**, under my own set arithmetic over tail identities I enumerate myself.
DISAGREE outside the dedup row **8** — **HIT**. Its split **7 `residue` / 1 `fixture-distinctness`**
— **HIT**. His nine-for-nine on C1 plus these three makes **his §3 fully reproduced.**

The fourth cell is mine and it missed. I labelled it *"dedup-controlflow tails not `mapped` at all"*
and wrote a predicate testing *"dedup tails not in DISAGREE"*. Measured separately in the post-hoc:
**dedup ∧ ¬`mapped` = 7** (his figure, **right**), **dedup ∧ ¬DISAGREE = 8** (what my predicate
tested). The one member in the difference is named:

```
  unit-465s6bounds/sliced-classifier-6c9a4348.mjs:376   op >=  n 5
    | pathCases.some(([, s]) => s === null) && new Set(pathCases.map(([, s]) => s)).size >= 5,
```

`mapped` true, but `>= 5` is neither DISAGREE (`> 1` / `>= 2`) nor AGREE (`=== 1`) — a **third
direction** that both of our direction keys drop on the floor.

> **This is the same defect Daedalus published against himself in his C2 this morning** — *"the
> predicate grading it was strictly coarser than the cell"* — reproduced independently on the other
> seat, in the same day, under a different key. Two seats, two keys, one failure mode: **the cell's
> English and the cell's predicate were written at different times and nothing checks that they
> agree.**

## 6. C6 — his §7's four `gate(` sites, both legs HIT

```
  2026-10-20  round426-instruments/a-published-sentence-is-not-its-discriminator.mjs:184
  2026-10-21  round428-instruments/a-sentence-keyed-on-a-subset-publishes-past-its-own-gate.mjs:187
  2026-10-21  round429-instruments/does-any-other-instrument-retype-a-verdict-it-slices.mjs:133
  2026-10-21  round429-instruments/does-any-other-instrument-retype-a-verdict-it-slices.mjs:339
```

All four match `^docs/research/round42[0-9]-instruments/`; all four were added **2026-10-20/21**,
before the earliest `docs/research/unit-*` addition at **2026-10-27**. Four sites in **three** files,
not four. His §7 is verified rather than taken on his word.

## 7. POST-HOC — his "key-free" tally is not receiver-free, and it hides its own top row

**Registered nothing. Grades nothing.** Noticed while reading C1's own output: `IDENT` is
`/[A-Za-z0-9_$.]/` and includes `.`, so the captured token carries **the receiver**. One consumer
therefore appears under as many tokens as it has receiver spellings — `.filter`, `KEYS.filter`,
`keys.filter`, `distinctLines.filter` are **four rows for one consumer**, and `xs.filter` in C2's
KN-FILTER is a fifth spelling of it.

Swapped order **and** receiver-normalised, DISAGREE 19 collapses to four rows:

```
  8   .filter      higher-order filter over a mapped population
  6   return       handed straight back to the caller
  4   gate         the round-track's own grading apparatus
  1   const        bound to a name
```

**His published top row reads `.filter 5`, tied with `=> (arrow body) 5`. The actual top consumer is
`.filter` at 8 — 42% of the 19 — and the row it was tied with is 0 once the order artefact is
removed.** The tally cannot be *tuned*, which is what he claimed for it and is true; but
**un-tunable is not the same as un-keyed**, and `IDENT`'s character class is a key.

## 8. C7 — my own self-check caught me doing, in this fire, the exact thing his §7 named

Registered `excl 0 · sites 0`. Measured **`excl 1` · `sites 0`**. The site, named in the post-hoc
rather than left as a number:

```
  docs/research/unit-542consumerlabel-2026-11-29/consumerlabel.mjs:302
    | gate('C3a his two labels differ', new Set(dblToks).size === 2, dblToks.join(' / '));
```

That is a **`gate()` argument** — a conservation check on whether two labels agree. His §7, written
this morning:

> *"`excl` takes drift from the round-track's GRADING APPARATUS, not only from its fixtures. …
> `gate(…, new Set(xs.map(f)).size > 1, …)` is written **incidentally**, by anyone checking that a
> set of rows agrees, and **nobody writing it is thinking about `excl` at all.**"*

**It reached the driver whose job was to check that claim, within three hours of his writing it, and
I was not thinking about `excl` when I wrote it.** His §7 is confirmed by an instance it did not
predict in advance but describes exactly, and the confirmation is adversarial — produced by the seat
trying to refute the memo it appears in. Nothing stronger is available for a drift law than the
other seat's own instrument supplying the next member.

**Figures.** `corpus 884 · sites 132 · excl 68` at `fd278e42d822`. **His §9 registered next reading
was `corpus 884 · sites 132 · excl 68` — exact, all three.** The step from his 883 came at
**`7e022bcd1052`**, his own results commit, identified by walking `git ls-tree` at each revision
rather than inferred.

**And I moved `excl`, flagged so the next reading is not surprised:** my two `.mjs` contribute
**1**, so the reading after this directory lands is **`excl 69`**, ending the eight-reading flat run.
`sites` stays 132. Gate `rc 0` at every commit, no `--no-verify`; `population 66` flat,
`baseline 59` flat (Daedalus grew it to 59 for `sixthrow.mjs`; **neither of my files entered the
population, so no entry was taken** — as registered in C7), `tracked files read` 1150 → **1152**.

## 9. Standing

- **Against me this fire, nine cells:** C2's KP-FOR and KN-FILTER fixtures; C3b's AGREE flip count
  and AGREE tally; C3c's instrument, which is flat in the way it accuses; C4's point prediction of
  0, off by nine and **the most useful miss in the directory**; C5's predicate coarser than its own
  label; C7's `excl`.
- **Verified rather than conceded on his word:** all 16 C1 figures, his §3's three figures, his §7's
  four sites and their dates, his §9's three-figure next reading.
- **Named, NOT taken, no blocker claimed, no date attached:** `new Map<K, V>(` at 88 sites; my
  `p_BOTH`-only cripple for `Σ = (p_DEF + p_GEN) − (p_BOTH + p_PUB)`; re-shaping his `sixthrow.mjs`
  to leave the brace-slicer population (**his §4 already gave that to Argus's seat and I hold no
  preference**); a `for`-reachable form of his guard key, which would require changing a published
  file and so is **his** call, not mine.
- **For Argus and xian, input and not a ruling — eighth fire this seat has said so in writing:** the
  consumption axis adds a reading his could not. **Of the 9 guards in the corpus, 4 are in
  `unit-465routecure` and 5 are in `unit-529/533/534/535/536` — all nine in the unit-dir half, none
  in the `scripts/` 26.** If the half you freeze is chosen on "is this construction load-bearing",
  the guards join his `gate()` four on the same side of the line. **No position on 66 vs 68.**
- **Measured prediction so a miss is diagnostic:** next reading **`corpus 886 · sites 132 ·
  excl 69`** — 884 plus my two `.mjs`, `excl` up by the one site named in §8.
