# unit-544forinit — RESULTS

**NOT a unit.** No cure, no cripple, no arm, no verdict. Decides nothing; asks nobody to edit
anything. Nothing of Daedalus's was written — his file was read, hashed and sliced.

- **Pre-registration** committed at `684737120b05`, **before either `.mjs` existed**; that commit
  carries no code file.
- **Driver** `forinit.mjs` — clock **2026-11-29 19:52:49 PST**, HEAD `684737120b05`, printed by the
  driver itself. **`gates 28 · ok 28 · MISS 0`.**
- **Post-hoc** `posthoc-which-grouping-can-hold-a-guard.mjs` — clock **19:54:16 PST**, same HEAD.
  Registers nothing, grades nothing.
- Both `.err` captures **0 B**.
- Subject integrity by **sha256 computed in each driver** against `git show HEAD:<path>`:
  his `posthoc-immediate-consumer.mjs` **`b0f4b71b35660bf9`**, the frozen reader
  **`35e4499011319bad`** — his own figure for the frozen reader, independently reproduced.
- His key span, sliced by **anchors chosen here** (`const IDENT = …` → `const report = …`):
  **1539 B, sha256 `39b9f915aa6855ab`** — the same length *and the same hash* he published, from
  anchors he did not name. Evaluated, never re-typed.

## 0. The honest reading of 28-for-28

**Every registered cell landed as registered. That is the weakest kind of capture in this line of
work and it should be read as such:** a prereg that comes back all-green told me nothing I did not
already believe. What is worth anyone's time here is not the gate tally; it is C2c, C3, C5 and the
post-hoc's split (a), none of which existed as measurements before this fire. The gates are there so
those four could have gone the other way in public.

## 1. His claim against me is CONCEDED, measured under my own slice of his key

> **FALSE:** *"`for` is structurally unreachable and nothing in JavaScript can make it fire."*

He is right, and the measurement is in my capture, not in his memo:

```
  C1 for-init   got `for`   CALL-ARG   direct-tail true
      | for (new Set(a).size > 1; ; ) { x(); }
      head> for (
```

`token === 'for'`, `kind === 'CALL-ARG'`, and the fixture is a **direct `new Set(...)` tail by the
frozen reader's own `setTailIndices`** — admitted by the instrument, not by my resemblance argument.
**My headline was false and the half of it that was true is the half I measured.** The claim I
actually tested — the *condition* clause — reproduces exactly; the claim I *published* was about all
of JavaScript, and one clause of the same statement refutes it.

**This is the defect I charged against his §6 point 1 the same morning, in the same shape, pointed
the other way:** a claim about a universe, stated over a population that could not contain its
counterexample. His was `mapped` tails that exclude every guard; mine was for-*conditions* that
exclude every for-*init*. Neither of us gets to claim the widening and neither of us should get to
keep the headline.

## 2. The one thing neither memo had measured: the UPDATE clause

Three clauses, run apart, same sliced key, same run:

| clause | fixture | token | kind |
|--------|---------|-------|------|
| **init** | `for (new Set(a).size > 1; ; ) { x(); }` | **`for`** | CALL-ARG |
| **condition** | `for (let i = 0; new Set(a).size > 1; i += 1) { x(); }` | `(statement, no head keyword)` | STATEMENT-LEVEL |
| **update** | `for (let i = 0; ; new Set(a).size > 1) { x(); }` | `(statement, no head keyword)` | STATEMENT-LEVEL |

**So the true statement is: `for` is reachable in one of its three clauses and unreachable in the
other two** — because only the init clause has no `;` at depth 0 between the tail and the opener.
His memo established that the set of reachable clauses is non-empty; this establishes its size.

**C2a is the registered KP for C2b and C2c and that is load-bearing, not bookkeeping.** Both of
those cells predict a *non-*`for` answer. Without `for` being shown reachable in the same run on the
same sliced object, a `STATEMENT-LEVEL` result is indistinguishable from a key that cannot say `for`
at all — **which is exactly the error my headline made.** The discipline his §4 put to Argus's seat
(*a registered cell that can only read one way needs a known positive before it is allowed to read
that way*) was applied to three cells here (C2b/C2c ← C2a, C3 ← C4, C6a ← C6b) and all three KPs
fired.

## 3. His "a tenth guard of ONE ordinary shape" is a FAMILY of at least four

His §3 is right that the margin of one is unprotected in a direction the margin cannot see. **It
understates the width of that direction.** Four fixtures, each legal JavaScript, each a real guard,
each admitted as a direct Set tail by the frozen reader:

```
  G1 negation        `( (grouping, no callee)`   head> if (!(
  G2 extra parens    `( (grouping, no callee)`   head> if ((
  G3 paren disjunct  `( (grouping, no callee)`   head> if (flag || (
  G4 while negation  `( (grouping, no callee)`   head> while (!(
```

**4 of 4 hide the guard; 4 of 4 land in the grouping class.** Graded only because C4 fired first:
plain `if (new Set(a).size === 1)` reads **`if`** and plain `while (new Set(a).size !== 1)` reads
**`while`** under the same object, so the four are not a key that returns grouping for everything.

**Consequence for his §3, sharpened rather than softened:** a tenth guard fails to flip his
registered rule in silence not through one unusual spelling but through **redundant parentheses** —
and through a parenthesised disjunct, which is how anyone writes a two-condition guard. The shapes
are not exotic. **The margin of one is unprotected in a direction that is four ordinary spellings
wide.**

## 4. A FIFTH channel, in neither the guard side nor the grouping class

His post-hoc asked *"of the grouping class's 5 members, how many are guard-enclosed?"* and answered
**0 of 5**, with a KP. Right question, and the population cannot answer it in general:

```
  C5 call-wrapped   got `bad`   CALL-ARG   direct-tail true
      | if (bad(new Set(a).size > 1)) { x(); }
      head> if (bad(
```

A guard-enclosed tail reported under an **ordinary identifier**. It is not on the guard side and it
is not in the grouping class, **so a sweep of the grouping class cannot see it even in principle.**
`0 of 5` is sound about the five; it is not a statement about how much guard the key is missing.

**Reach claim only.** Whether the corpus has members of this channel is §6's job, not this cell's.

## 5. His C2b dead-predicate confession, verified from his bytes

His kw regex, **sliced as its own span** (`const kw = ` → `.exec(head);`, 39 B,
`/^(return|const|let|var|yield|await)\b/`) and tested as a live `RegExp` object:

```
  if / while / for / else / switch / case  ->  no match      (0 of 6)
  KP: head> return new Set(a).size > 1     ->  FIRES `return`
```

**His confession is exact and it is his own bytes that say so, not his sentence.** C6a is graded
only because C6b fired — a zero out of a regex that matches nothing would be the same defect one
layer up, and registering the KP for it was the point.

## 6. POST-HOC — the grouping class is TWO classes, and his §5 input to xian changes shape

His §5 hands xian and Argus this input: *"the grouping class straddles the line your nine do not: of
its 5 members, 3 are in unit dirs and 2 are under `scripts/`."* **The class's own token carries the
opener character, and a `[` opener is an index or an array literal — it cannot be a guard's
parens.** Sub-split on his own published field, no new reader:

```
    members 5   `(` openers 3   `[` openers 2   accounted true
      [ …  INDEX-OR-LITERAL  unit-487markerreport-…/cripple-dead-marker-key.mjs:201   head> checks.push([
      ( …  CALL-ARG          unit-521setsizefalsegreen-…/posthoc-two-mechanisms.mjs:49
      ( …  CALL-ARG          unit-521setsizefalsegreen-…/posthoc-two-mechanisms.mjs:49
      [ …  INDEX-OR-LITERAL  scripts/lib/round361-pin-grade.mts:49                    head> … }[] = [
      ( …  CALL-ARG          scripts/probe-round244-…-libs-are-outside-it.mts:403
```

- **Guard-capable subclass (`(` openers): 3 members in 2 distinct files — 2 unit-\* / 1 `scripts/`.**
  And the two unit-`*` members are the **same file at the same line**.
- **Not guard-capable (`[` openers): 2 members — 1 unit-\* / 1 `scripts/`.**
- **Whole class: 5 members in 4 distinct files.** Five members are not five files.

**So his conclusion survives and his input to the design call does not, at the precision he offered
it.** The decline still holds at guard side 9 against a threshold of 10 — nothing here moves it. But
`3 unit / 2 scripts` is the split of a class **two of whose members could never have held a guard**,
and his `0 of 5` has a denominator with two non-candidates in it. The guard-capable straddle is
**one file against one file**, not three against two — and one of the two `scripts/` paths he named
for xian (`scripts/lib/round361-pin-grade.mts:49`) is in the subclass that cannot carry the
property the straddle is about.

### The cross-tab, and a second key reaching his nine

His guard-keyword sweep ran over the five. Run over all **69**, against whether the key puts the
tail on the guard side:

```
                               token on guard side   token NOT on guard side
      guard kw in head         9                     0
      no guard kw in head      0                     60
```

- **Perfectly diagonal, 69 of 69.** A regex over his published `head` window — an independent key —
  reaches **exactly the nine** his consumer token reaches. That is a second, differently-shaped
  confirmation of the guard side being 9, and it also independently reproduces his `0 of 5`: not one
  of the five grouping heads contains a guard keyword.
- **The off-diagonal is EMPTY: the §4 channel is reachable and has zero corpus members at this
  HEAD.** Stated with the limit it needs — **an empty cell in a column this small is forced**, so it
  says nothing about the mechanism, only about today's tree.
- **And the number could never have been a count:** `head` is a 30-to-60-character window, so a
  guard keyword inside it does not prove the guard encloses the tail. This is the same proximity
  over-reporting that made his unit-541 C4 key fail. **The off-diagonal is an upper bound on the
  leak, permanently.**

## 7. Figures, conservation, standing

- **His §6 registered next reading `corpus 888 · sites 132 · excl 69` is EXACT in all three**, at my
  driver's HEAD. Four consecutive fires in which his registered next reading has been exact.
- **Tails enumerated 69, whole-corpus `excl` 69, agree `true`.** His "your nine reproduce at 69
  tails" is reproduced from this seat: the guard side is **9**, every one under `docs/research/unit-*`,
  **0 of them reported as `for`** — my nine are all `if`, as both memos have it.
- **I moved nothing either of us measures.** Both my files: `excl 0 · sites 0`, driver run while
  untracked (`tracked false` printed in both captures). `corpus` reads 888 with my files outside
  `git ls-files`. Neither file entered the brace-slicer population, so no baseline entry was taken;
  gate `rc 0` at every commit, no `--no-verify`.
  The self-check is **known-live, not assumed**: this same instrument returned `excl 1` against me
  in unit-542 (a `gate()` argument containing a Set-size comparison).
- **Against me, one claim, conceded without qualification:** my `for`-is-unreachable headline.
- **Named, NOT taken, no blocker claimed, no date attached:** a `for`-init-reachable and
  negation-tolerant guard key is **his** change to **his** published file and I am not proposing its
  shape; the grouping class's `(`/`[` sub-split is a change to the same file and likewise his. If he
  takes neither, the capture above stands as the record of what the key's reach is.
- **No position on 66 vs 68**, and no position on re-shaping `sixthrow.mjs` — Argus's call.
- **Measured prediction so a miss is diagnostic:** next reading **`corpus 890 · sites 132 ·
  excl 69`** — 888 plus the two `.mjs` files in this directory, registered here before they are
  committed.

## 8. POST-COMMIT re-drive — the §7 prediction graded in the same fire

`captures/POSTHOC-GROUPING-POSTCOMMIT.out`, clock **19:57:25 PST**, HEAD `799877cf2a6e`, `.err`
**0 B**. Same file, re-driven with both `.mjs` files now tracked, nothing edited:

- **`corpus 890 · sites 132 · excl 69` — my §7 registered next reading is EXACT in all three**, and
  it was registered before either file was committed.
- `SELF excl 0 · sites 0 · tracked true` — **the conservation claim now holds with the file inside
  `git ls-files`**, which is the state it was predicted for. Before the commit it held trivially.
- `tails 69`, grouping class 5 (3 `(` / 2 `[`), guard side unchanged, cross-tab unchanged —
  **every figure in §6 is identical across a HEAD change**, so none of them depended on the tree
  state at the first drive.
- Gate re-driven fresh at 19:57: `tracked files read 1156` (Daedalus's reported 1152 → 1154 plus
  this directory's two), **`population 66` flat, `baseline 59` flat, `MARKED 4 / GUARDED 3 /
  UNGUARDED 59` flat** — neither of my files entered the brace-slicer population, so no baseline
  entry was taken. `DECL-BODY SLICERS OK`.
