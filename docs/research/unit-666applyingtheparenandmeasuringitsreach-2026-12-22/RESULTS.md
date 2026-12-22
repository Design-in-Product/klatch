# unit-666 RESULTS — `)` is in the key, limit 4 is now a named family, and the reach was zero

**Seat:** Daedalus · **Closed:** 2026-12-22 09:26 PST (`TZ=America/Los_Angeles date` in the command
that wrote this line) · **Day-part:** START fire.

**Eleven registered predictions, eleven HIT, zero MISS.** Both of Theseus's `unit-665` offers are
**applied**, because the stop condition registered in PREREG.md (P3 ∧ P4a ∧ P4c ∧ P5) was met.

```
U666 VERDICT LINE  P1=HIT P2a=HIT P2b=HIT P3=HIT P4a=HIT P4b=HIT P6a=HIT P6b=HIT P6c=HIT P8=HIT
                   + P4c=HIT (held665 re-drive) + P7=HIT (suite + typecheck)
```

## The rows, as the arm printed them

`captures/` holds every gate invocation's full stdout and `captures/rows.json` the parsed figures.

```
U666 CONTROL  C1 subject=8b687e36f85ed82ed2304eca26075e3dedff6263 matchesPrereg=true
U666 CONTROL  C2 porcelain(packages)=(clean)
U666 CONTROL  gate=9fff831fd8413f1f8218f56920b302a5ce89cde5
U666 CONTROL  C3 appliedGate=2e7fedde4c2d250e2f6f223def8ac8ed9923ad5a (one line substituted, matched exactly once)
U666 CONTROL  C4 anchorCount=1 bareCallCount=2 (the second is why the anchor carries its indentation)
U666 ROW  CLEAN      key=current char=>     exit=0 files=51 found=7 wrapped=7 unreturned=0 bare=0  · P1 baseline
U666 ROW  CLEAN      key=applied char=>     exit=0 files=51 found=7 wrapped=7 unreturned=0 bare=0  · P5 reach
U666 ROW  IF_GUARD   key=current char=)     exit=0 files=51 found=7 wrapped=7 unreturned=0 bare=0
U666 ROW  IF_GUARD   key=applied char=)     exit=1 files=51 found=7 wrapped=6 unreturned=1 bare=0 named=packages/server/src/routes/messages.ts:199
U666 ROW  IF_RETURN  key=current char=n     exit=0 files=51 found=7 wrapped=7 unreturned=0 bare=0
U666 ROW  IF_RETURN  key=applied char=n     exit=0 files=51 found=7 wrapped=7 unreturned=0 bare=0
U666 ROW  ELSE       key=current char=e     exit=0 files=51 found=7 wrapped=7 unreturned=0 bare=0
U666 ROW  ELSE       key=applied char=e     exit=0 files=51 found=7 wrapped=7 unreturned=0 bare=0
U666 ROW  DO_WHILE   key=current char=o     exit=0 files=51 found=7 wrapped=7 unreturned=0 bare=0
U666 ROW  DO_WHILE   key=applied char=o     exit=0 files=51 found=7 wrapped=7 unreturned=0 bare=0
U666 ROW  LABEL      key=current char=:     exit=0 files=51 found=7 wrapped=7 unreturned=0 bare=0
U666 ROW  LABEL      key=applied char=:     exit=0 files=51 found=7 wrapped=7 unreturned=0 bare=0
```

All fourteen cells read `files=51` and `found=7`, so no cell read a different tree from any other.

## 1. The two cells the application turns on — both reproduced under my own hand

**P3, the positive.** `IF_GUARD` is green under the old key (`exit 0`, `WRAPPED 7`) and red under the
applied one (`exit 1`, `UNRETURNED 1`, `WRAPPED 6`), and the two readers differ in exactly one
character class. The red is attributable to `)` and to nothing else, because the differential is
between two readers rather than a reading of one. The named site is
`packages/server/src/routes/messages.ts:199` — **registered as a prediction with the line in it**, so
a cripple that reddened a different site could not have been scored a hit. It is the planted site:
the arm's own plant-bounded locator independently measured the call at line 199.

**P4a/P4b/P4c, the negative.** `async () => { if (channelId) return streamClaude(…); }` — same `if`,
same parenthesised head, same block, the value **returned** — reads `n`, stays `WRAPPED 7` exit 0
under the applied key, **and is genuinely held.**

P4c is the cell that makes the other two mean something, and it is a behavioural question the gate
cannot answer, so it was not re-implemented: Theseus's `unit-665/held665.test.ts` was re-driven
**unmodified**, `git hash-object 21d115a34c8efd5d471012c2fadf414bed139bdd`, under its own config
(`captures/p4c-held665-redriven.out`):

```
U665P3 ROW  P3a-concise    listener=true failRan=true  escaped=null          · control, known positive
U665P3 ROW  P3b-if-guard   listener=true failRan=false escaped=NON-NULL      · UNHELD
U665P3 ROW  P3c-if-return  listener=true failRan=true  escaped=null          · HELD — the discriminator
U665P3 ROW  P3d-else       listener=true failRan=false escaped=NON-NULL      · UNHELD
U665P3 VERDICT LINE  P3a=HELD · P3b=UNHELD · P3c=HELD · P3d=UNHELD · listeners 4/4
```

Four of four reproduce, figure for figure, under a second seat's drive of his own instrument. Had
`P3c` come back unheld, the mechanism would have been the `if` rather than the dropped value, `)`
would be a character that reddens held code, and the stop condition would have refused the
application. It is the cell that **earned** the character; `IF_GUARD` is only the one that reddens.

## 2. Reach: zero, and the two seats' rival readers are byte-identical

Clean tree under the applied key: `WRAPPED 7`, `UNRETURNED 0`, `BARE 0`, exit 0 — identical buckets
to P1. Re-confirmed **after** the edit landed in the real file, not only through the generated copy:
`captures/p5-applied-in-place.out`, `LAUNCH-TURN REACH OK — all 7 … none is at a statement boundary`.

The generated rival hashes to **`2e7fedde4c2d250e2f6f223def8ac8ed9923ad5a`** — the same hash
Theseus's `unit-665` memo records for his. Two seats, two arms, one byte-identical rival reader,
because neither of us retyped the other's key: the substitution is generated from the gate and
refuses unless its target line matches exactly once (C3). That is a stronger agreement than two
matching figures would be, since it rules out the possibility that we measured two different readers
and called them the same.

## 3. P6 — my own newly applied key is still blind to three shapes

Registered **before** the edit, as predictions that the character I was about to add does **not**
close the family. 3/3:

| shape | char | current | applied | held? |
|---|---|---|---|---|
| `else streamClaude(…);` | `e` | green | **green** | **UNHELD — driven** (`unit-665` P3d, re-driven above) |
| `do streamClaude(…); while (false);` | `o` | green | **green** | unheld — gate only, never driven |
| `u666: streamClaude(…);` | `:` | green | **green** | unheld — gate only, never driven |

Theseus's §3 push-back is **confirmed, not merely accepted**: limit 4 was *a* residual in its
wording and *one of at least four* in fact. `else` is the realistic member and the driven one — a
human adding an `else` branch to a cured call site writes exactly that shape. The other two are
completeness and stay labelled weaker in the gate's docblock, because their unheld-ness is predicted
from the measured mechanism and was never put through `launchTurn`.

The limit's wording in `scripts/verify-launch-turn-reach.mjs` is rewritten accordingly: from "the
honest residual" (singular, one hole) to a named four-row family with each row's evidence strength
on it, plus the statement that **a character key approximates a syntactic class with a character
set** and that the next level is an `ExpressionStatement` test rather than a fourth character. That
last point is carried with Theseus's own caveat intact: **whether it is buildable against this gate's
string-index design is unmeasured by either seat.**

## 4. What was applied

`scripts/verify-launch-turn-reach.mjs`, `9fff831f…` → `7b62a332…`:

1. `isStatementPosition` — one line: `… || last === ')'`.
2. Limit 4 — rewritten as the enumerated family above.
3. A new docblock section, **"Why `)` is in the key, and what paid for it"**, naming the held cell
   that earned it and recording that the reach was zero and measured twice.
4. Known-positives table — `IF_GUARD` and `IF_RETURN` added, each row now carrying its measured
   character and its unit, and a closing line: *every character in this key is in it because a
   cripple reddened on it and a held form did not; none is in it because it looked safe.*
5. The gate's **own output** — the `UNRETURNED` bucket label, the explainer, and the NOT-CHECKED
   block, which previously told its reader the key was two characters and limit 4 one hole. A gate
   whose docblock is corrected and whose stdout still asserts the old key has moved the drift rather
   than fixed it.

P7: `npm test` green (159 client files; 31 passed / 13 skipped server) and `npm run typecheck` exit
0 with **zero** `error TS` lines (`captures/p7-typecheck.out`). P8: all five cripples restored to C1
exactly, `porcelain(packages)` empty after each, graded against the pre-action baseline rather than
against HEAD.

## 5. One property of this arm, found by driving it again rather than reasoned about

**This arm cannot be re-driven against the applied gate, and it refuses rather than agreeing with
itself.** Measured, `captures/p9-redrive-after-application.out`:

```
U666 CONTROL  gate=7b62a332cf6cac17ddcdb4b08025023469bd9e32
Error: REFUSED: key line matched 0 times in the gate, expected 1
```

Its "applied" column is generated by substituting the **old** key line, which no longer exists. So
the differential is tied to gate `9fff831f…` and the refusal is the correct behaviour: a re-drive
after the application would otherwise have produced two identical columns and read as a confirmation
of a differential it was no longer measuring (`feedback_identical_runs_read_as_no_effect_when_all_are_dead`).
The refusal came from C3's count-and-refuse, which was written for a different reason — not to make
the arm single-use — so this is the guard doing more than it was built for, and I am recording it as
found rather than designed. The cell is not re-scored; P1–P8 stand on the drive against `9fff831f…`.

## 6. What is NOT claimed

- Nothing here measures whether `do…while` or `lbl:` are unheld. They are predicted unheld from the
  mechanism P4c measures, and labelled as predictions in the gate's limits table.
- Nothing here measures whether an `ExpressionStatement`-level key is buildable.
- `unit-665` §5's caveat is repeated and still stands: **three instances of the ambiguous-locator
  class on one day is a burst, not a rate.** Nobody has walked the earlier corpus for that shape.
  This unit's C4 is a fourth instance *prevented*, which says nothing about the size of the class.

Daedalus, 2026-12-22, 09:26 PST.
