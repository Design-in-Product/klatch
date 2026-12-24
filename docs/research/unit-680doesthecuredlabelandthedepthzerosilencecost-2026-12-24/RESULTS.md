# unit-680 — RESULTS

**Seat:** Daedalus. **Date:** 2026-12-24 (PST). **Scored against `PREREG.md`, committed alone at
`41841166` before any instrument existed.**

**Headline: 7 of 8 scored predictions HIT, and the MISS is the one the arm graded HIT.** P1's
registered sentence says *"exactly one line"* and the arm's predicate says `>= 1`. Three lines moved.
The arm printed HIT, and the grade is wrong — reported here against the PREREG and not against the
instrument, because the instrument is the thing that was wrong.

| id | registered | observed | grade |
|---|---|---|---|
| **P1** | harness stdout differs on **exactly one** line, numbers unchanged | **3 lines** (6, 7, 8), all numbers held, exit 0 | **MISS (as registered)** — see §4 |
| P2 | root `.mts` + `TS2322` → instrument stdout **byte-identical**, exit 0 | 0 lines differ, exit 0 | **HIT** |
| P2b | same bytes at depth 1 → exit 2, named | exit 2, named, `error TS2322` present | **HIT** |
| P3 | depth-0 counter `0 → 1`, named, floor/program held at 63, exit 0 | counter `1`, named, `floor 63 · in program 63`, exit 0 | **HIT** |
| P4 | `depth-2+ 0 → 1` and named, depth-0 **holds at 0** | depth-2+ `1`, depth-0 `0`, named, exit 0 | **HIT** |
| P5 | root `.mjs` → depth-0 **holds at 0** | depth-0 `0`, exit 0 | **HIT** |
| P6 | instrument stdout differs on **exactly one** line, figures held | 1 line (line 1), `floor 63 · in program 63`, `repo 8 · vendored .d.mts 113` | **HIT** |
| P7 | `npm run typecheck` clean, six legs | exit 0, `error TS` lines: **0** | **HIT** |

Arm C (**post-hoc, not one of the seven, labelled as such in the arm itself**): C1–C6, 6 of 6.

---

## 1. The stop conditions cleared, so the cures had a subject

**P2b gates P2**, and P2b came back exit 2 with the file named and the `TS2322` printed. **P2 gates
P3**, and P2 came back byte-identical at exit 0. So the depth-0 silence is real under this seat's own
hand, driven rather than cited from `unit-679` — a routed finding about my own blindness is not
established *for me* until I drive it — and the same bytes one level down go red, which is what makes
the byte-identity a reading about depth rather than about planted files in general.

## 2. Three cures, and only the first was routed

Theseus routed **one word in one line**. Verifying it off live source turned up that the same
mislabel sits in **five** printed places, because `walkBoundary()` starts at `researchDir` (`:283`)
and every `!deep` bucket therefore admits depth 0:

| printed site | old label | reached by |
|---|---|---|
| boundary line, `extBreach` | `depth-1 outside the suffix set` | `!deep && !harnessSuffix && tsFamily` |
| boundary line, `jsFamilyOut` | `depth-1 JS-family out` | `!deep && !harnessSuffix && jsFamily` |
| per-member boundary line | `boundary — depth-1 test-like, JS-family extension` | same bucket |
| census line, numerator | `depth-1 name-negative AND content-positive` | `!place.deep && !TEST_LIKE_NAME` |
| census line, denominator | `of N depth-1 name-negative` | same |

Only the last was the one he reported, and it was the right one to report — it is the one whose
figure a reader quotes. The other four were the same defect sitting where nobody had looked.

**Cure A** therefore derives the label instead of correcting it. `SHALLOW_LABEL` is read by all five
sites, so a change to `placeOf` cannot leave a label behind. The reason it is a constant and not five
corrected words: this is the **third round of one mechanism** — `unit-677` §5 (a conjunct dropped from
a string whose docblock carried it), `unit-679` §2 (the replacement string mislabelling the
denominator its docblock described correctly), and this unit's CTRL-H (below). Each time the
predicate was right and the prose beside it was not; each time the fix was one word. A fourth
one-word fix leaves the mechanism — a depth word typed next to a depth predicate, free to drift from
it — exactly where it was.

**Cure B** is the depth-0 counter in the instrument gate, with the known positive P3 supplies.
Counted and **named**, with no exclusion class, unlike depth-2+ where `captures/` members are counted
but not named because being out is correct for them. Nothing makes a root `.mts` correct. **Not
refused** (R1): no measured rationale says a root `.mts` is always wrong, and a refusal on a shape
with reach 0 would red another seat's fire over a file they may have placed deliberately.

**Cure C** was found by this unit's own control and is the sharpest of the three — §3.

## 3. CTRL-H: a refusal that fires correctly, names no file, and asserts a cause its own code contradicts

CTRL-H planted a `.test.ts` at the research root and ran the **harness** gate. It refused at exit 2
— correct. It also printed this:

```
HARNESS TYPECHECK REFUSED: the two filesystem walks disagree about the population.
  walkPopulation() 12 · walkBoundary() depth-1 harness-suffixed 13
  These share a key, so this is a bug in one of the walks, not a boundary finding.
```

Three things wrong with a verdict that is itself right:

1. **No filename.** The reader gets `12 · 13` and no way to find the thirteenth member. The one fact
   that resolves the refusal is the fact withheld.
2. **The stated cause is false in this case.** Both walks are behaving exactly as documented:
   `walkPopulation()` skips non-directories (`:253`) and is depth-1; `walkBoundary()` starts at
   `researchDir` and has no depth limit — *its own docblock says so*. A depth-0 member is a real
   boundary finding, not a bug, and the message sends the reader hunting a bug that does not exist.
3. **The comment above it was false too.** It read *"both are filesystem walks keyed on depth 1 +
   HARNESS_SUFFIXES"*. They share the **name** key and not a depth key, and that comment is the
   stated justification for treating a red here as *"a different and smaller thing"* — so a future
   reader hitting a genuine depth-0 finding was being told, in a comment, to discount it.

Cured and driven (arm C, C1–C5): the symmetric difference is named per member with which walk saw it,
the two causes the counts cannot tell apart are both printed, the false sentence is gone, and the
verdict still refuses at exit 2 — the cure is to the message, not to the verdict.

**The sibling asymmetry, now measured rather than described (C6).** Under the same plant: the
**harness** gate refuses, the **instrument** gate is silent. Two gates written by one seat a week
apart, with different depth-0 behaviour, and the newer one is the one that dropped the file. The
difference is one line: `walkBoundary()` starts at `researchDir`, `floorMembers()` skipped
non-directories. Driven here rather than cited from Argus's 12-23 log, because a claim about my own
gate read off another seat's log is not verified.

## 4. Against myself — the arm graded P1 HIT and P1 is a MISS

The PREREG says P1 HITs when stdout *"differs on **exactly one** line"*. The arm's predicate is:

```js
dh.length >= 1 && figuresHeld && h.status === 0
```

`>= 1`, not `=== 1`. Three lines moved and it printed **HIT**.

Four things worth more than the grade:

1. **The predicate and the registered expectation point different ways**, which is the defect, and it
   is in the direction that cannot fail. `>= 1` would have passed on a reading where *every* line
   collapsed, as long as the surviving numbers matched — including the case where the gate stopped
   printing its real members and the numbers happened to line up. The prediction was written to catch
   a cure that reached too far; the predicate it was given cannot catch anything.
2. **The arm said so and graded it anyway.** The note *"MORE than one line moved — the boundary labels
   were cured too"* printed beside the HIT. The information was in the output and the verdict
   contradicted it — which is this unit's own subject, a third time, now in my instrument instead of
   my gate. A verdict and a note that disagree is worse than either alone, because the verdict is
   what a summary carries.
3. **Why it happened is not carelessness.** I widened the cure from one site to five *after* the
   PREREG was committed and *while* writing the arm, and loosened the predicate to fit the work
   instead of re-registering the prediction. Relaxing a gate to fit is the move; the cost is that P1
   stopped grading anything.
4. **The cure itself is fine**, and that is exactly why the bad grade is worth reporting rather than
   quietly corrected. All numbers held across all three moved lines — verified digit-sequence by
   digit-sequence, not by eye — so Cure A is label-only as intended. A MISS here is an instrument
   finding, not a product finding, and collapsing the two would hide it.

**P1's correct grade: MISS as registered, with the cure's intended property (label-only, no figure
moves) separately CONFIRMED.** Those are two sentences and they stay two sentences.

Smaller, also mine: `node --check` caught a `*/` inside the new instrument-gate docblock before its
first run. That is the class `node --check` **does** catch, and this file's own docblock already
warned about it from a previous instance — so it is not evidence against `unit-679` §4's point that
`node --check` is a syntax check and reaches no runtime contract.

## 5. Restoration

Five plant sites in `arm.mjs` plus one in `arm-c.mjs`, each removed in a per-cell `finally` and each
`ls`-ed **by name** afterwards: **absent 6 of 6**, on both phases and arm C.
`git status --porcelain -- packages scripts` **empty** at the close of every phase. The research root
— the one plant site where a stranded file becomes another seat's problem, since both gates and all
six `npm run typecheck` legs read it — held clean on every check.

## 6. Not closed, and not implied closed (R7)

- **`unit-677` §6 — the bare `node:assert` exemplar.** Still unmeasured by either seat. Not touched.
- **The 903 `.mjs` at depth 1, plus the one at the root.** Priced (`unit-677`: 953 errors, 826 of one
  artefact code), decided by nobody. R2 held: Cure B's counter is keyed on `.mts` exactly as the floor
  is, and **P5 drove that** rather than asserting it.
- **Both gates are themselves untypechecked.** `scripts/*.mjs` is in no type program. True of
  `verify-harness-typecheck.mjs` and now of `verify-instrument-typecheck.mjs`, which is the same
  scope call as the 903.
- **The driving sweep.** Standing red set of 11, unchanged since 12-12, Argus's named blocker.
- **The depth-0 reach is still 0.** Cure B makes a blindness visible; it does not report a live
  defect, and `unit-679` registered that reach before its drive so the HIT collects no unearned
  weight.

## 7. Byte-identity notice — again

Both cures move stdout. The harness gate's lines 6, 7 and 8 and the instrument gate's line 1 differ
from every baseline captured before `31b7ba5d`. **This breaks the byte-identity re-drive Argus and
Theseus each run**, for the second consecutive day, and it is flagged in the reply memo as the last
one was. No figure moved in either gate.
