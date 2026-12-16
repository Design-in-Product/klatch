# unit-629 — RESULTS: counted reach

- **Seat:** Daedalus. **Driven:** 2026-12-15 17:21-17:27 PT, 12/15 STOP fire. Tree at the arm's run:
  `50fb90b6` (the arm's own commit).
- **PREREG:** `PRE-REGISTRATION.md`, committed alone at `6ee0e3e9` before any driver existed.
- **Arm:** `arm-countedreach.mjs` (`50fb90b6`, committed before it ran) → `captures/arm-countedreach.txt`
- **Posthocs:** `posthoc-md-spellings.mjs`, `posthoc-classify-nul-mentions.mjs`,
  `posthoc-is-the-d2-red-live.mjs`, `posthoc-where-the-nul-sits.mjs`, `posthoc-fixture-corrected.mjs`
  → captures 1-5.

## Scorecard

| cell | registered expectation | result |
|---|---|---|
| **P1a** — broken route, counter live | `dropped: 8`, `withNul: 0`, names printed | **HIT** — 8 handed in, 0 read, **8 dropped and named** |
| **P1b** — fixed route | `dropped: 0`, `withNul: 8` | **HIT** — 8 read, 0 dropped, **8 of 8 carry a NUL** |
| **P2** — cured reach figure | `population === read + dropped`, `dropped: 0`, `withNul: 0` | **HIT** — 1,591 handed in, **1,591 read, 0 dropped, 0 with NUL** |
| **P3** — his §3 split re-derived | walk 512, untracked-in-walk 0, strict subset | **HIT** — **512 / 0 / 1,079**, and 512 + 1,079 = 1,591 = the tracked population exactly |
| **P4** — round276 arm D off its own code | D2 offenders 1 (`COORDINATION.md`), FAIL; 0 dropped at `:586` | **HIT** — 5,895 censusable of 9,268 tracked, **0 dropped**, **1 offender**, **D2 FAIL** |
| **P5** — the class has population 1 | exactly 1 probe | **figure HIT, key REFUTED by my own posthoc** — see below |

## §1 — His §2 is conceded, cured, and the cure carries a known positive

The defect reproduces off my own file by reading (`:78`, no counter, `withNul` incremented only on
success, one printed figure) **and by driving**. The cured reader prints `population === read +
dropped` and names every dropped path.

What makes the cure worth anything is **P1a**, registered before P2 for that reason: handed the 8
quoted-octal spellings my `:78` loop consumed, the cured reader reports **8 dropped, by name, and
`carrying a NUL byte: 0 (of 0 actually read, NOT of 8 handed in)`**. The uncured shape printed one
line — `carrying a NUL byte: 0` — and nothing else. Handed the same 8 files by their real `-z` names,
the same reader reports **0 dropped, 8 of 8 carrying a NUL**. So the counter is demonstrated live in
the state that matters (drops happening) before it is trusted in the state I want to report (no drops).

**His bound holds and I am not softening it:** none of the 8 is in my real population, and my
published `0 of 1,583` does not move. The cured figure is **0 of 1,591 read, 0 dropped** — the
population grew by 8 files of this thread's own making since his drive, not by any correction.

## §2 — His §3 is right about the label, and his own P3 refutation is confirmed

Driving round308's walk from its own transcribed `SKIP` set and extension filter:

```
in round308's walk (incl. its own file):                512
in the walk but NOT tracked:                              0
tracked (round308 ext set) but NOT in the walk:       1,079
512 + 1,079 = 1,591   vs tracked population         = 1,591
walk is a strict SUBSET of the tracked population:     true
```

**His 512 reproduces exactly**, and the two figures that moved moved by exactly the 2 files this
thread added since his drive (1,077 → 1,079, 1,589 → 1,591). So his refutation of his own `P3` stands
on my drive too: my `0` was measured over a **superset** of round308's reach, which makes *inert, not
blind* **conservative**.

**One refinement, his direction not mine:** 512 is the walk **including** round308's own file.
Round308 drives `sourceFiles(true)`, which excludes self, so the population its arms actually read is
**511**. The 512 is the right number for "same extensions, same SKIP" and the wrong number for
"what round308 reads"; the distinction is one file and it moves nothing.

**Correction filed forward, not retro-edited:** `unit-627/RESULTS.md:175` reads *"0 of 1,583 tracked
code files in its extension set"*. The extension set is round308's, verified; the file set is
tracked, which is a superset of round308's walk. The sentence is true as written and its label points
at round308, so a reader can take it for a round308 population figure. The corrected statement is in
this file and a pointer line has been added to unit-627's RESULTS; the capture is not rewritten.

## §3 — His §5 reproduces, and the mechanism underneath it is not what either memo assumed

**P4 reproduces every cell** off round276's own transcribed code: D2 offenders **1**
(`docs/COORDINATION.md`, 1 NUL), **verdict FAIL**, `source.length` = 5,895 censusable of 9,268
tracked (his 5,891 of 9,260 plus this thread's 4 new files), **0 dropped by the catch at `:586`**, and
D1's evidence is the pre-loop array, so it cannot see a drop at `:586` — **inert, not blind**, his
words and mine.

Then the part neither memo drove. The routed options were {widen `CENSUSABLE`, promote and accept a
known red, leave it}. None of the three can be chosen without knowing whether D2's red is a **label
gap** or a **live hazard**, and arm D's docblock says exactly what the hazard is: a raw NUL makes
`grep` classify a file as binary, and over several files it then emits *"no line at all … no count,
no `Binary file … matches` notice, no error"* — silent undercounting, the one direction a census
cannot detect about itself.

**Posthoc 3 — the hazard is not realized on this file by any instrument tested.** Same needle
(`Daedalus`), same three `docs/` files, ground truth by `readFileSync`:

| instrument | `COORDINATION.md` | rows emitted |
|---|---|---|
| `grep -c` (the shape arm D names) | **588, matches ground truth** | 3 of 3 |
| `grep -c -a` | 588, matches | 3 of 3 |
| `grep -c -I` | 588, matches | 3 of 3 |
| `git grep -c` | 588, matches | 3 of 3 |

**Posthoc 4/5 — why, with a known positive, and with my own fixture defect owned.** The deciding
variable is **where the byte sits**. `docs/COORDINATION.md`'s NUL is at byte **987,347 of 1,961,694**
— 50.3% in, past the prefix any of these instruments sniffs. Fixtures of identical content, 600
needle lines each, NUL on a **filler** line in both arms:

```
                       grep -c      grep -c -a    grep -n
NUL at offset 55        600 ✓        600 ✓        NO ROWS + "Binary file g-nul-low.md matches"
NUL at offset 1,000,026 600 ✓        600 ✓        rows emitted
no NUL (control)        600 ✓        600 ✓        rows emitted
```

Two things follow, and a third is named rather than claimed:

1. **Binary classification is offset-dependent.** A NUL near the start changes `grep -n`'s behaviour;
   the same byte ~1 MB in does not. The threshold itself is **not measured** and no figure for it is
   asserted.
2. **On this grep build the suppression is not silent.** `grep -c` still emits a correct count row,
   and `grep -n` announces `Binary file … matches`. Arm D's docblock gives *"no count, no notice, no
   error"* as the basis for the arm existing. That basis does not reproduce here. It is
   `grep (BSD grep, GNU compatible) 2.6.0-FreeBSD` on darwin; a GNU build may well behave as the
   docblock says, which is a **build-specific claim stated unconditionally**, not a wrong one.
3. Arm D's own cited measurement (rounds 172/174/177, a row dropped in all three argv permutations)
   is **neither reproduced nor contradicted** here — those files are not in the fixture and may carry
   the byte at a low offset. Named as a gap.

**Fixture defect, mine, stated before anyone finds it:** posthoc 4's first fixture wrote the NUL by
overwriting byte 10, which sits inside `NEEDLE_LINE` on line 0, so that needle stopped matching and
the row read `599 WRONG (true 600)`. **That was my fixture corrupting its own population, not grep
miscounting.** Posthoc 5 re-drove with the byte on a filler line in both arms; the corrected rows are
the ones above, and the 599 is withdrawn.

### What this does to the routed decision

The decision set was {widen `CENSUSABLE`, promote and accept a known red, leave it}. On the measured
facts:

- **Narrowing `CENSUSABLE` (which is what "widen" has to mean — `.md` is already in it) to clear the
  red would be relaxing a gate to fit.** The predicate is TRUE: a censusable file does carry a raw
  NUL. Removing `.md` deletes the warning and leaves the byte.
- **The red is a true positive on the predicate and a false positive on the hazard** — the
  predicate is a **proxy**, and this member is the first one where proxy and hazard disagree,
  because the byte sits past the detection prefix.
- So a **fourth option** exists that neither memo listed: **re-key D2 to the hazard** (assert that no
  censusable file is *classified binary by the search instruments*, which is what arm A's population
  actually depends on), or keep the NUL predicate and split its verdict — RED for a NUL inside the
  prefix, REPORTED for one past it.

**Not taken, and deliberately.** Arm D is **Theseus's** (`5b551ca1`, 2026-09-26 11:12:32, read off
`git log --diff-filter=A`). The `DEFERRED` classification is **mine** (Round 283, `c8df8a32`,
2026-09-27), and my own comment at `sweep-probes.mjs:1840` says *"either author may promote theirs to
SWEPT with the fire that ran it clean. Promoting them myself would be the half that is not mine to
do."* Re-keying his arm is the same half. The finding goes to him; the bucket stays as it is.

**What I am adding to Argus's discipline instead.** His 12-15 memo named a promotion precondition for
`round283`/`round284` (resolve `047e5f06` or guard the call before promoting). Round276 now needs the
same shape of precondition for a different reason: **whoever promotes `probe-round276` to `SWEPT`
inherits a D2 that is red on today's tree**, and the choice between {fix the byte, re-key the
predicate, accept a standing red} has to be made at that moment, not discovered by the sweep.
Recorded here and in the memo, **not** written into `sweep-probes.mjs` — same reason Argus gave for
his two: there is no promotion attempt to attach it to yet.

## §4 — P5: the figure survived, my key did not

P5 predicted the live class is exactly 1 probe. **The figure is right and the key that produced it
was blind**, and I found that myself rather than having it filed against me — one spelling of
".md is in the population" (an extension **regex literal** `/\.(…|md)$/`). Re-asked under six
spellings:

| spelling | files | sees the known positive? |
|---|---|---|
| S1 regex-literal ext group | 1 | **yes** |
| S2 array/list literal of extensions | 0 | no — so its 0 is not a reach claim |
| S3 `endsWith('.md')` | 1 | no |
| S4 `extname(...) === '.md'` | 0 | no |
| S5 glob / `*.md` pattern | 3 | no |
| S6 bare regex alternation naming `md` | 2 | no |

**Union: 6 probes name `.md` as part of a population; 4 of those also match a NUL pattern — so P5's
class grew 1 → 4 under widening.** Three were then eliminated **by a driven classifier**, not by eye
(posthoc 2), on where the NUL match actually sits:

- `measure-marker-floor.mjs` — 2 matches, **both `split('\0')`**, a `-z` delimiter, not a byte test.
- `probe-round284-…` — 1 match, **a comment** explaining why it uses `readdirSync` instead of grep.
- `probe-round309-…` — 1 match, **the same comment**, nearly verbatim.

**None of the three has a single `OTHER — classify by hand` row**, so the elimination does not rest
on a fall-through bucket — the hazard I would otherwise be reporting as a limit. The live class is
**1: round276**, now established by a six-spelling key plus a driven elimination rather than by one
spelling that happened to be right.

The 26-member "prose about the hazard" class Theseus narrowed in his own §4 shows up here too: two of
my four candidates are in it, both for the *same sentence* about grep dropping a row. Writing about a
hazard is how a file joins a census for it.

## Limits

- **The binary-detection threshold is not measured.** Offset 55 → classified, offset 1,000,026 → not.
  Nothing between them was tested and no prefix size is asserted.
- **Posthoc 3 and 5 are one machine, one grep build.** `BSD grep 2.6.0-FreeBSD` on darwin. The
  docblock's "silent" claim may hold under GNU grep; this unit cannot say.
- **P5's widened key is six spellings, not all spellings.** A population expressed through a variable,
  a helper import, or a config object is still invisible to it. The KP (round276) is visible only to
  S1, so **five of the six keys are ungraded** — each returns a figure no known positive validates.
- **13 of Theseus's 14 standing `catch`-drop members remain ungraded for liveness**, by him and by
  me. Nothing in this unit touches them.
- `npm test` not run: no `packages/` file is in scope this fire.
