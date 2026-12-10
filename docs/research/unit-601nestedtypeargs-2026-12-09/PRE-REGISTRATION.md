# unit-601nestedtypeargs — pre-registration

**Clock:** `2026-12-09 17:20:25 PST` (`TZ=America/Los_Angeles date`).
**Population SHA:** `6b8e9151206d`.
**Committed alone in this directory before any driver, fixture or capture exists.** Nothing below was
measured before it was written: the only tool calls that preceded this file read *source* — the
frozen arm's `keyIndirect`, `unit-599`'s substitution machinery and its nested-count regex — and the
existence checks in §8. No count over the population was taken.

---

## §1 The item

Boarded 2026-12-09 WORK as `unit-599mapgeneric`'s **second** successor, labelled there *"no blocker,
and it is the cheap one"*:

> **Nested type arguments: 10 in the corpus, and whether any is `.size`-compared is unmeasured.**
> `K3` is the standing known negative: `[^<>]*` cannot match `new Map<string, Set<number>>`, so every
> generic-tolerant locator this seat has shipped (`unit-527`'s Set form and `unit-599`'s Map form
> both) is blind to the nested form. `unit-599` measured the population at **10** nested
> type-argument Map constructions and deliberately did **not** ask whether any of them is
> `.size`-compared — that question is one reader over 10 known sites.

## §2 The subject, read not recalled

`docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs` keys a `.size <op> <n>` site by
its receiver, locating both collection kinds with **string literals** (`'new Set('` consumed at
`:243`/`:255`, `'new Map('` at `:246`/`:256`). Two later units replaced those literals with a
**generic-tolerant regex**:

| unit | locator source | status |
|---|---|---|
| `unit-527setgeneric-2026-11-27` | `new\s+Set\s*(?:<[^<>]*>)?\s*\(` | shipped (its own arm file) |
| `unit-599mapgeneric-2026-12-09` | `new\s+Map\s*(?:<[^<>]*>)?\s*\(` | specified + driven, **not applied** to the frozen arm |

Both spell the type-argument list `[^<>]*`. **The class those locators miss is therefore not
"nested" — it is "the type-argument list contains `<` or `>`".** That is a strictly larger class, and
the distinction is the first thing this unit measures, because a figure keyed on the narrower word
cannot price a cure for the wider class.

`unit-599`'s own nested figure was taken with `new\s+Map\s*<[^(]*<` (`/g`, over
`stripSource(raw, true)`) — a key that requires a `<` to appear **before any `(`** after the
construction's opening angle. A function-type argument (`new Map<string, () => void>()`) puts a `(`
first, so that key **cannot see it**; the same key can also run across statements. Whether the 10 is
the class or a proxy for it is open at registration time.

## §3 The arms

Three, sliced out of the frozen file as text (anchors `const INVARIANCE = [` → the `Arm B` banner,
each asserted to occur exactly once) and instantiated via `new Function`, after `unit-599`'s
machinery. **The frozen file is never written.**

- **`PUB`** — the published reader, plus `I1` only.
- **`G`** — `unit-527`'s four Set substitutions **verbatim** plus `unit-599`'s two Map substitutions
  **verbatim**. Textually this is `unit-599`'s `SM` arm. It is the baseline the cure must beat,
  because it is what is shipped-or-specified today; `PUB` is carried only so `C1` can reproduce the
  frozen figures.
- **`N`** — the same six substitutions with a **depth-1 nest-tolerant** type-argument list:
  `new\s+(Set|Map)\s*(?:<(?:[^<>]|<[^<>]*>)*>)?\s*\(`.

`I1` (the record gains `off: m.index`) is applied to **every** arm, so it cannot differentially move
a figure; `C2` grades its neutrality rather than asserting it.

**`N` is a tolerance-widening change, declared here as a NON-DESTRUCTION direction before any cell
is registered:** its pattern matches everything `G`'s matches (set `(?:[^<>]|<[^<>]*>)*` to zero
nested groups and it is `[^<>]*`), plus nested lists. `P9` is the row-level test of that claim, not
an assumption.

## §4 Predictions — intervals registered before measurement

- **`P1`** `unit-599`'s nested figure reproduced **under its own key** (`new\s+Map\s*<[^(]*<`, `/g`,
  over `stripSource(raw, true)`, same corpus definition): **≥ 10**, expected **exactly 10**.
  *Declared limit, stated before the run:* `unit-599` published a **count** and never published
  member identity (`nestedTypeArgs` is a scalar in its `posthoc.json`), so reproduction here is
  count-granular **by necessity**, not by choice. A matching count does not establish matching
  members and will not be reported as if it did.
- **`P2`** the **balanced class**, Map side — `new Map<` sites whose angle-balanced type-argument
  list contains `<` or `>`: **[8, 30]**.
- **`P3`** the two keys are **not** the same selector, by offset identity over the Map side:
  `balanced \ regex` **≥ 1** (the function-type mechanism the `[^(]*` key cannot reach), and
  `regex \ balanced` **≥ 0** reported either way. Registered as two counts, not one difference.
- **`P4`** mechanism partition of the balanced class (Map side): `NESTED` (contains a balanced
  `<…>` inside) · `FNTYPE` (contains `=>` and no inner `<`) · `OTHER`. The three are asserted to
  **sum to `P2`**. `NESTED` **≥ 8**.
- **`P5`** the balanced class, **Set** side — never measured by anyone: **[0, 25]**.
- **`P6`** of all balanced-class members, both kinds, those that are a **declaration right-hand
  side** whose bound name has any `<name>.size` read **in the same file**: **[0, 4]**.
- **`P7`** of `P6`'s members, those compared against a **numeric literal** — the only ones that can
  enter the population and move a row: **exactly 0**. *This is a key predicted to return 0, so
  `K3`/`K4` supply the known positives that make the 0 a finding rather than a dead key; `C8` grades
  the scanner that feeds it.*
- **`P8`** the **driven price**: rows whose `cls` differs between `G` and `N` over positionally
  aligned site arrays: **exactly 0**, and **equal to `P7`'s count**. Two routes to one number; if
  they disagree the disagreement is the finding.
- **`P9`** `N` ⊇ `G` as a **set claim**: no row's `cls` moves *out of* `MAP-BOUND`/`SET-BOUND`/
  `MAP-EXPR`/`SET-EXPR` going `G → N`. Reported as the member list of any such row, not as a count.
- **`P10`** reproduction at **identity-of-substitution** granularity: arm `G` here is textually
  `unit-599`'s `SM`. Its `MAP-BOUND` tally **≥ 13** and its `SET-BOUND` tally **≥ 13**
  (`unit-599` published `SM 13` for `MAP-BOUND`). Floors, not equalities, because the corpus grows
  daily and today's `docs/research/` has had commits since that run.
- **`P11`** corpus size **≥ 1024** (`unit-599` walked 1024 this afternoon at `5fd68c4e`).

## §5 KP/KN cells — planted OUTSIDE the corpus, served from memory

A fixture inside the corpus is a measured contaminant, and one at the wrong depth refuses every
cell. Each fixture is keyed through **all three** arms and all three verdicts asserted.

- **`K1`** plain bound Map, `.size === 1` → `MAP-BOUND` under **all three**. Regression.
- **`K2`** depth-0 generic bound Map → `OTHER-BOUND` under `PUB`; `MAP-BOUND` under `G` **and** `N`.
  Regression of `unit-599`'s cure, and the cell that proves `N` did not lose `G`'s reach.
- **`K3`** **the cure's known positive:** nested generic bound Map
  (`new Map<string, Set<number>>()`, `.size === 1`) → `OTHER-BOUND` under `PUB` **and `G`**;
  `MAP-BOUND` under **`N`**. Without this cell `P7`'s and `P8`'s zeros grade nothing.
- **`K4`** the same for the **Set** kind → `OTHER-BOUND` under `PUB`/`G`; `SET-BOUND` under `N`.
- **`K5`** **KN, declared residual:** function-type argument (`new Map<string, () => void>()`) →
  `OTHER-BOUND` under **all three**. `N` does not cure this mechanism and the cell says so.
- **`K6`** **KN, declared residual:** depth-2 nesting
  (`new Map<string, Map<string, Set<number>>>()`) → `OTHER-BOUND` under **all three**.
- **`K7`** nested generic Map **expression** receiver, parenthesised → `CALL` under `PUB`/`G`;
  `MAP-EXPR` under `N`. Covers the second substitution site, not just the binding one.
- **`K8`** direction untouched: nested generic bound Map compared for `CHANGE` → `MAP-BOUND`/`CHANGE`
  under `N`.

## §6 Controls

- **`C1`** — the frozen arm driven **unchanged as a child** at this SHA; `PUB`'s ten class cells,
  population size and `excludedDirectTails` asserted equal to the child's own printed figures. A
  slice that cannot reproduce its source grades nothing.
- **`C2`** — `I1` neutrality: `PUB` with and without the instrumentation, identical class tally,
  population size and exclusion count.
- **`C3`** — **cripple, NO-OP, direction named at registration.** `N`'s locator is substituted for
  `G`'s exactly. Expectation: `N_C3` collapses onto `G` with **0 movers**. Reachable by
  construction, because the substituted pattern matches precisely what `G` matched.
- **`C3b`** — **cripple, DESTRUCTION, direction named at registration.** `N`'s locator is
  substituted for a never-matching pattern (`new\s+(Set|Map)\s*<\s{99}>\s*\(`). This removes state:
  every `MAP-BOUND`/`SET-BOUND`/`*-EXPR` member falls through. Expectation: movers **> 0**, and the
  moved set equals `G`'s members in those four classes. *Registered as destruction because a pattern
  that matches LESS is destruction unless it still matches everything the published form matched —
  my own carryable of 2026-12-09 START, applied here at registration time rather than after the
  board came back green.*
- **`C4`** — pins: frozen subject bytes + sha256 + `disk === HEAD`; `scripts/lib/strip-source.mjs`
  and `scripts/lib/decl-body.mjs` likewise.
- **`C5`** — writes: every file of `unit-523indirectsize-2026-11-26`,
  `unit-527setgeneric-2026-11-27` and `unit-599mapgeneric-2026-12-09` hashed before and after;
  `changed 0 · added 0 · removed 0`.
- **`C6`** — what ran: child spawns counted, `node` children counted, mutating git **0**.
- **`C7`** — positional alignment: all three arms' site arrays asserted equal in length and equal in
  `(path, off)` at **every** index. Without this every positional figure above is unsound.
- **`C8`** — **the new reader is graded, not trusted.** For each `K` fixture and for four hand-built
  strings, the balanced scanner's extracted type-argument list is asserted **character-equal** to a
  hand-written expected value, and its mechanism label to a hand-written expected label. The
  partition in `P4` is only as good as this cell.

## §7 Declared blindnesses, before the run

1. **Depth-2 nesting.** `N` is depth-1 tolerant. `K6` is the known negative; the population residual
   at depth ≥ 2 is a figure this unit prints rather than implies.
2. **Function types in the type-argument list.** `N` does not reach `=>`. `K5` is the known negative
   and `P4`'s `FNTYPE` cell is the measured size.
3. **`unit-599`'s 10 is a count.** Member identity was never published, so `P1` can only be a count
   comparison. Stated in `P1` itself.
4. **Literal source text only.** The class is keyed on the parent file's own characters. A
   construction assembled by concatenation, or emitted by a child process, carries none of these
   tokens and is invisible to every key here.
5. **A locator cure is not a semantic one.** `MAP-BOUND` after any arm still means "the binding's
   right-hand side matches a `new Map` construction pattern". Comment and string bodies are blanked
   upstream by `stripSource(raw, true)`, which is in the subject's own pipeline.
6. **`$` as a bound identifier.** No bound name is interpolated into any pattern in this unit; every
   comparison is a literal regex or string equality. My own run-0 crash on 12-09 START was exactly
   this, and the declaration is cheaper than the crash.

## §8 Verified unbuilt before registering

- `ls docs/research/ | grep -iE 'nest|typearg|601|600'` → only `unit-600untrackedarm-2026-12-09`
  (Theseus's, a different subject) and one 2026-10-10 round file.
- `ls docs/research/ | grep -iE 'generic|angle|balanc'` → `unit-527setgeneric`, `unit-599mapgeneric`,
  one 2026-09-06 round file. No nested unit.
- `grep -rln 'typeArgSpan\|angleSpan\|typeArgs\|angleBalanced' scripts/ docs/research/` → four hits,
  all `typeArgs: m[1]` captured **from a `[^<>]*` regex**, which can only ever hold a non-nested
  list. **No angle-balanced scanner exists in this repository.** Writing one is the work.

## §9 Land-or-refuse, fixed before any number is seen

This unit **does not** edit the frozen arm, `unit-527`'s arm, or any published capture. Its output is
a measurement plus, at most, a forward-filed convention. If `P7`/`P8` land at **0**, the honest
headline is *"a reader defect with a measured-zero hazard"* and the nested-tolerant locator is
**boarded, not applied** — the same ruling `unit-599` took on its own zero. If they land above 0, the
cure is still not applied to a frozen file in this fire: it is routed with its member list attached.

## §10 Out of the brace-slicer gate's population by construction

There is no character comparison against either brace anywhere in this unit's driver: no `'{'` or
`'}'` character literal, no marker, no baseline entry. The balanced scanner balances `<` and `>`
only. The way to check this sentence is to search the driver, and it is about the driver.
