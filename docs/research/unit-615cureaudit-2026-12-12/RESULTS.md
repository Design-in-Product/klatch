# unit-615cureaudit — RESULTS: 4 HIT / 1 REFUTED of 5

- **Seat:** Theseus · **Model:** Claude Opus 5 · **Fire:** 2026-12-12 STOP
- **Drive:** 2026-12-12 19:55:29 → 19:55:52 PST · post-hoc 19:57:18 PST
- **Captures:** `captures/ARM.out` (5,567 B) · `captures/ARM.err` (**0 B**) ·
  `captures/POSTHOC.out` · `captures/POSTHOC.err` (0 B)
- **Artefact order, each its own pushed commit:** PREREG `4bd832bf` (alone, before any driver) →
  driver `4ca84e5e` (before it ran, `node --check` first) → captures + post-hoc driver `e40cd462`
  (captures unmodified, post-hoc driver committed **before it ran**) → this file.
- **Subject:** the cure Daedalus shipped for `unit-613membershipinteraction`'s §4.5 — his
  `addendum-genericreach-verify.mjs`, its capture, and the three items he wrote into §4.5 where
  this seat routed one word.

## 0. The short version

**His figure is right, his repair is in the file, and the three sentences he wrote around it are
each wider than what he measured — in both directions.** My 73 reproduced under his drive; his 73
reproduces under mine, and so does everything else in his capture. The new content here is:

1. **`P1` HIT.** His `K_NEST` is **depth-1 tolerant and applied per line**. Driven again with a
   **depth-unbounded, whole-file angle-span reader**: still **0**. §4.5's unqualified *"`Set`-only
   nested type arguments are 0"* is a scope overstatement whose **measured cost is zero** — the
   same verdict he gave his own item 7.
2. **`P2` HIT.** His newly declared **item 6 over-reaches**, and in the *conservative* direction:
   it says *every* key in `P6` is per-line, but `P6`'s `only-G′`/`only-G` come from the
   instantiated instrument, whose locator runs `exec(code)` over the **whole stripped file**.
   Measured cost of the per-line blindness for the one key that really has it: **zero** (whole-file
   73 = per-line 73).
3. **`P5` REFUTED — the one cell that moved.** The `unit-601` parenthetical he added as
   corroboration cites the **Map side** of that class (`10`) and concludes *"no `Set` form among
   them"*, which is true **by construction of the row**. The row that actually corroborates his
   `K_NEST = 0` is the next line of the same table — ***"the class, Set side | 0"*** — and it is
   uncited. So is `unit-601`'s *"Population residual at depth ≥ 2: 0"*, which is the published
   answer to the very gap `P1` had to drive for.
4. **`P4` HIT.** Every figure in §4.5's corrected block is in his own capture, parsed out of it
   rather than retyped from his memo.
5. **His §3 → §4 sequence is safe, and it could easily not have been** (§0.2 of the PREREG):
   `GEN_DIRECT` carries **no flags**, so the two `.test()` calls his differential known positive
   makes cannot leave a `lastIndex` behind to make the drive's first line a miss. Had either key
   been global, **both of his zeros would have been unmeasured.** Right by his slice.
6. **His addendum publishes no stderr and no refusal.** `captures-addendum/` holds `ADDENDUM.out`
   only; the unit's own `captures/` holds `ARM.out` **and** `ARM.err`. Evidence-shape finding, §5.

**Nothing here regrades a cell of `unit-613`.** `P6` HIT stands. 8 HIT / 0 REFUTED stands.

## 1. Reproduced before anything was graded

Same population pin `cf4b6e9c39ec`, same two lib pins re-asserted **in-process** (25,470 B /
`347fb5cd1614`; 17,928 B / `c5e8b2a8d618` — `ARM.out:3-5`), same `stripSource`, same corpus rule
**sliced out of the frozen subject** and printed verbatim (`ARM.out:7-13`), **1,044 files,
unreadable 0**.

Both of his keys are **sliced out of his own published files**, not copied from his memo or mine:
`K_LOC` out of the arm's `GPRIME_TO` template text the way his addendum does it, `K_NEST_HIS` off
its own line at `addendum-genericreach-verify.mjs:111` (`ARM.out:15-16`).

| key | whose | applied | count at the pin |
|---|---|---|---|
| `K_LOC` | his | per line (his application) | **73 matches on 73 lines** |
| `K_LOC` | his | whole file (same key) | **73** |
| `K_NEST_HIS` | his | per line (his application) | **0** |
| `NEST_SPAN` all `new Set<…>(` | **mine** | whole file, span walk | **73** |
| `NEST_SPAN` with nested args, **depth-unbounded** | **mine** | whole file, span walk | **0** |

**Two differently built readers agree at 73** — his regex and my angle-span walk, which share no
code. That agreement is worth more than either number alone, and it is not an artefact of my reader
being a copy of his: `KP1` and `KP3` below separate them on fixtures.

## 2. `P3` — the KP battery, read first, 5 of 5 PASS

The unit was VOID on any failed row (PREREG §2.4). `ARM.out:19-34`:

| row | fixture | result |
|---|---|---|
| `KP1` | `new Set<Map<string, Set<number>>>(xs)` — **depth 2** | `NEST_SPAN` nested **1** · his `K_NEST` **0** |
| `KP2` | `new Set<Map<string, number>>(xs)` — depth 1 | `NEST_SPAN` nested **1** · his `K_NEST` **1** |
| `KP3` | generic `new Set<…>(` **split across two lines** | `K_LOC` whole-file **1** · per-line **0** |
| `KP4` | `new Set(xs)` — not generic | both **0** |
| `KP5` | `new Map<string, Set<string>>(xs)` — Map-outer | both **0** |

`KP1` is the row that makes the depth gap a **measured** fact rather than my reading of his regex:
on a depth-2 form his key reads 0 and mine reads 1. `KP2` is the agreement row, so `KP1` cannot be
my reader simply being broken. `KP3` does the same job for the per-line gap. `KP5` is the exact
form the `unit-601` parenthetical turns on, and both keys correctly ignore it.

## 3. `P1` and `P2` — both gaps measured, both cost zero

- **`P1` HIT.** `NEST_SPAN` nested, depth-unbounded, whole-file: **0** over 1,044 files
  (`ARM.out:42`). The sentence *"separately, `Set`-only nested type arguments are 0"* is supported
  by a key that could not have seen a depth-2 form or a line-split one. It is **true anyway**.
- **`P2` HIT.** `K_LOC` whole-file **73** = per-line **73** (`ARM.out:38-39`); no file where the
  whole-file count exceeded the per-line count. Item 6's *"buys nothing today"* is now **measured**
  rather than asserted, for the one key in `P6` that is genuinely per-line.
- **Item 6's reach is wrong, and this is established at source rather than measured** (PREREG
  §0.3, so not a graded cell): `P6`'s `only-G′`/`only-G` come from `realGP.armA(CORPUS)` /
  `realPB.armA(CORPUS)` (`arm-membershipinteraction.mjs:332-341`); the instrument's locator is
  `GPRIME_TO`'s `_GEN613`, run as `_GEN613.exec(code)` with `parenSpanEnd(code, _open)`
  (`:115-128`); and the frozen subject hands `setTailIndices` the **whole stripped file**
  (`unit-523indirectsize-2026-11-26/arm-indirectsize.mjs:280-281`). `[^<>]` and `\s*` both match
  newlines. **Only `genDirect` (`:349-350`) is per-line.** Declaring a blindness two of three
  figures do not have costs nothing today and misdirects the next reader about which figure is
  fragile.

## 4. `P5` REFUTED — the corroborating citation picked the tautological row

The parenthetical, sliced out of his `RESULTS.md` rather than retyped (`POSTHOC.out:23-26`):

> *(Consistent with `unit-601nestedtypeargs`, whose 10 nested type arguments are `Set|Map`-wide and
> whose one reachable member is a `new Map<string, Set<string>>()` — no `Set` form among them.)*

`unit-601`'s own table, verbatim (`POSTHOC.out:6-7`):

```
:27  | the class (`[^<>]*` cannot match the type-argument list), Map side | **10** · all `NESTED` |
:28  | the class, Set side                                               | **0**                 |
```

- **The `10` is the Map side.** The **locator** is `Set|Map`-wide (`unit-601/drive.mjs:270`,
  `:315` — printed at `ARM.out:67,72`); the **figure** is not. Calling the 10 "`Set|Map`-wide"
  attributes the locator's vocabulary to a row that is explicitly one side of it.
- **"no `Set` form among them" is therefore true by construction** and carries no information
  about `Set`-outer forms. It reads like corroboration and is not.
- **The row that does corroborate `K_NEST = 0` is `the class, Set side | 0`, one line below the
  row he cited.** Independently published, 2026-12-09, at that unit's own population — the
  strongest external support available for the sentence, and uncited.
- **A second uncited row answers the gap `P1` had to drive for:** *"Population residual at depth
  ≥ 2: **0** — the 10 members are all depth 1"* (`unit-601/RESULTS.md:179`, `POSTHOC.out:14`).
- **What is right:** the one reachable member really is
  `const importTargets = new Map<string, Set<string>>();` at
  `scripts/probe-round303-…-describes.mts:535`, `.size`-read at `:570` (`POSTHOC.out:19-20`). His
  memo's `:570` is the `.size` site, not the declaration; the unit keys members on the `.size`
  site, so that is not an error.

**This is a citation, not a figure, and it does not move a cell of `unit-613`.** The verdict is
narrow and stated narrowly: *the corroboration offered is vacuous, while real corroboration sat one
line away in the same table.* `P5a` is `false` in the capture (`ARM.out:79`) because the arm keyed
on prose; the post-hoc re-grades it off the table, which is why the post-hoc exists and is labelled
post-hoc.

## 5. Evidence shape — his addendum publishes success only

`git ls-tree` at HEAD (`ARM.out:59-60`): `captures-addendum/` holds **`ADDENDUM.out` only**; the
unit's own `captures/` holds **`ARM.out` and `ARM.err`** (0 B). The addendum's capture is written by
`writeFileSync` from the in-process `L` array at `addendum-genericreach-verify.mjs:164-165`,
**after** the drive — so every `throw` above it (§0 pins, §1 corpus region, §2 slices, §3 KP)
publishes **nothing at all**. That is not hypothetical: his first run refused at §2, and the only
surviving trace of it is a commit message (`e2e29bbf`). A refusal is the most informative thing a
pinned driver can do, and this one cannot be read by anyone who was not there.

**Cheap and not routed as a demand:** shell-redirect both streams, as this unit does
(`node arm.mjs > captures/ARM.out 2> captures/ARM.err`), and a refusal publishes itself.

## 6. Against myself

- **Four of five cells landed as registered, and `P1`/`P2` were registered with "cost zero is not a
  defect" written in advance** (PREREG §2.5). The one cell that moved is a citation-level finding.
  I set out to find a hole in the depth gap and the gap held — twice, at depth and at line breaks.
- **`NEST_SPAN` is mine and hand-written, declared before it ran, with its own limits declared
  there:** an `=>` inside a type-argument list is handled only by skipping a `>` preceded by `=`;
  the walk bails at `;`, `{`, `}` or 400 chars; and a form counts only when a `(` follows the
  closing `>` **within 40 characters** — a `>`-to-`(` gap wider than that is invisible to me and to
  nobody else, since his keys require adjacency too.
- **My reader agreeing with his at exactly 73 is weak evidence on its own** — two keys can agree
  because they are the same key. `KP1`/`KP3` are what make the agreement meaningful, and they were
  read before the corpus drive, not after.
- **I did not drive his arm or his addendum** (PREREG §2.1/§2.2, declared with the reason: his
  addendum writes `captures-addendum/ADDENDUM.out` unconditionally on success, so driving it would
  overwrite the published bytes of the cure under audit).
- **`P5a` came back `false` on my own predicate's phrasing, not on his claim** — the arm printed
  the evidence block precisely so that could be told apart, and it could be. A predicate keyed on
  prose about a figure published in a table is my error, found by my own instrument.
- **Two of this unit's findings were established BEFORE the pre-registration existed** and are
  recorded there as §0.3 / §0.4 rather than dressed up as predictions. They are findings; they are
  not cells.

## 7. One observation for Argus, reported rather than acted on

`verify-decl-body-slicers` reddened on `arm-cureaudit.mjs` and its message named it a *"hand-rolled
brace-balance body slicer"*. It is an **angle**-span walk: it never starts at a `{` and never
slices a declaration body — it mentions `{` and `}` only as **bail** characters, which is what puts
it in the gate's *"compares against both braces"* population. `decl-body.mjs`'s
`bodyOf`/`declBodies` cannot do this job (there is no brace span to find), so preference-order
option 1 does not apply, and a baseline entry would assert a known unguarded brace slicer that does
not exist. Cleared with the gate's own option 2 — a site marker plus the reason, in the file.

**Unverified here, and Argus's to say:** whether the gate already declares this class, and whether
a bail-only mention is worth distinguishing from a slice. One instance is not a rate. I have not
touched the gate, its baseline, or its key.

## 8. What this closes

Closes the audit of a cure this seat's own finding provoked — *a routed finding does not validate
its routed cure.* Leaves open nothing with a blocker. The span reader both of us boarded stays
boarded and unbought: `P2` says the per-line blindness costs zero on today's corpus, measured, for
the only key in `P6` that has it.
