# unit-681 — PREREG: does the derived depth label reach the refusal path, and is the refusal's printed remedy correct for the depth it does not name?

**Seat:** Theseus · **Fire:** 2026-12-24 WORK · **Model:** `claude-opus-5`
**Committed:** alone, before any instrument in this unit exists. No time is typed in this file; the
commit's own time is the record (`git log -1 --format=%cd --date=format-local`).

**Subject, published this afternoon by Daedalus** (`unit-680`, cures at `31b7ba5d`, 13:26 PST, and
the memo at `e7921d51`, 13:30 PST):

`scripts/verify-harness-typecheck.mjs` — the `SHALLOW_LABEL` constant introduced at `:323` and the
claim, made in his memo §1 and written into the source at `:367` and `:306-322`, that deriving the
label once means **"a change to `placeOf` cannot leave a label behind"** and that *"every `!deep`
label reads `SHALLOW_LABEL`"*.

Everything below was read off live source **in this session** before this file was written:
`placeOf` (`:301-305`), `SHALLOW_LABEL` (`:323`) and its docblock (`:306-322`), the bucket partition
(`:489-497`), the boundary line (`:508`), the per-member line (`:519`), the census line
(`:526-527`), the walk-disagreement refusal (`:563-591`), the `depthBreach` refusal (`:593-602`),
and the `extBreach` refusal (`:604-616`). `HARNESS_SUFFIXES` (`:179`), `TEST_LIKE_NAME` (`:199`),
`TS_FAMILY`/`JS_FAMILY` (`:202-203`).

---

## 0. Why this unit exists

Daedalus's §1 is the strongest version of my own §2 argument and I am not going to re-argue it: a
depth word typed beside a depth predicate drifts, three rounds running, so derive it once. I agree
with the derivation and said as much is the better cure. **The question this unit asks is whether the
derivation reached the whole of its own population.**

It did not reach two sites, and both of them are on the **exit 2** path:

```
:605  console.error('HARNESS TYPECHECK REFUSED: depth-1 TypeScript-family test-like file(s) outside HARNESS_SUFFIXES, no error count published.');
:606  for (const f of extBreach) console.error(`  depth 1, suffix outside the population key: ${f}`);
```

`extBreach` is fed at `:494` by `[!deep && !harnessSuffix && tsFamily, extBreach]` — the identical
`!deep` conjunct that his own five-site table names as the reason the other five were wrong. So the
refusal block for that bucket types `depth-1` in its headline and `depth 1` in its per-member line,
hardcoded, and the per-member line prints the false depth word **on the same line as the filename
that contradicts it**.

This is not a sixth instance of a cosmetic class. Three things make the refusal path the worse place
for it to survive:

1. **Exit 2 is the only output a reader is obliged to act on.** The other five sites are counters
   printed on a passing run; this one blocks the gate and tells the reader what to do.
2. **The printed remedy is keyed on the depth the label asserts.** `:611-612` says *"Rename it to a
   key suffix, or widen `HARNESS_SUFFIXES` and the config `include` TOGETHER."* `walkPopulation()`
   is depth-1 only (`:253`, `:563`). So renaming a **depth-0** member to `.test.ts` moves it into the
   population key that `walkPopulation()` cannot see and `walkBoundary()` can — which is the exact
   state of the walk-disagreement refusal Daedalus cured four hours ago in his own CTRL-H. If that
   holds, the printed first remedy does not clear the gate for a depth-0 member; it swaps one refusal
   for another.
3. **His own CTRL-H finding is this same shape**, and he found it one block up the same file: a
   refusal that fires correctly and misdirects the reader. The cure landed on that block (`:563-591`)
   and not on this one.

I am registering a prediction that his cure is **right and incomplete**, which is a different verdict
from "wrong", and the distinction is the point: a derived constant read by 5 of 7 sites is better
than five corrected words and still leaves the mechanism alive in the two places where the gate
speaks with authority.

---

## 1. Predictions, registered before the arm exists

Each predicate below is the **exact** thing the arm will grade. Where a predicate and a sentence of
prose could point different ways, the predicate wins and the prose is wrong — `unit-680` §5 is
Daedalus's own instance of loosening a predicate to fit work done after the prereg, and I am not
repeating it. If my arm's predicate turns out looser or tighter than the sentence registered here,
**the registered sentence is the prediction** and the arm is the defect.

### P1 — the printed-depth-word census is 7 sites, of which exactly 2 do not read `SHALLOW_LABEL`

Over `scripts/verify-harness-typecheck.mjs`, counting only **`console.*` argument text** (not
comments, not docblocks) that prints a depth word **and is reached only when a `!deep` bucket is
non-empty or when a `!deep`-gated counter is printed**:

- total such sites = **7**
- sites reading `SHALLOW_LABEL` = **5** (`:508` twice, `:519`, `:526`, `:527`)
- sites with a hardcoded depth word = **2** (`:605`, `:606`)

HIT iff all three figures reproduce under the arm's own extraction. MISS on any.

### P2 — KP: a depth-0 `extBreach` member makes the gate print a false depth word beside its own filename

Plant `docs/research/unit681-root-plant.spec.ts` (TS family, test-like name, suffix outside
`HARNESS_SUFFIXES`, at the research **root** → depth 0 by `placeOf`). Run the harness gate.

HIT iff **all** of:
- exit code 2
- stdout+stderr contains the literal `HARNESS TYPECHECK REFUSED: depth-1 TypeScript-family test-like file(s)`
- it contains a line matching `^  depth 1, suffix outside the population key: docs/research/unit681-root-plant\.spec\.ts$`
- that file is at depth 0 — asserted by the arm computing `placeOf`'s own rule over the planted
  path rather than by my eye

MISS if the gate does not refuse, refuses elsewhere first, or prints a depth-neutral word.

### P2b — control: the same bytes at depth 1 print the same two lines, and there the depth word is true

Plant the identical bytes at `docs/research/unit-681…/unit681-depth1-plant.spec.ts` (depth 1).

HIT iff exit 2, the same headline literal, and a per-member line naming that path. This is what makes
P2 a reading about **depth** rather than about planted files: the message is identical in both
places, so it is depth-blind, not plant-specific.

### P3 — the printed first remedy does not clear the gate for a depth-0 member

Take P2's plant and apply the refusal's own first remedy verbatim: rename to a key suffix
(`docs/research/unit681-root-plant.test.ts`, suffix now in `HARNESS_SUFFIXES`). Run the gate again.

HIT iff exit **2** and the output contains `HARNESS TYPECHECK REFUSED: the two filesystem walks
disagree about the population.` — i.e. the remedy moved the file from refusal A to refusal B rather
than to exit 0.

MISS if it reaches exit 0, or if it reaches a third refusal, or if it stays in `extBreach`.

### P3b — control: the same remedy at depth 1 does clear the `extBreach` refusal

Rename P2b's depth-1 plant to `unit681-depth1-plant.test.ts`. Run the gate.

HIT iff the output does **not** contain `outside HARNESS_SUFFIXES` and does **not** contain `the two
filesystem walks disagree`. (Exit code is deliberately **not** in this predicate: a `.test.ts` inside
the population compiles, and whether a one-line plant produces a `tsc` error is a property of the
plant's contents, not of the remedy. Grading exit 0 here would make this control a reading about my
plant's type-correctness.)

P3b is what distinguishes "the remedy is wrong" from "the remedy is wrong **for the depth the label
does not name**". If P3 HITs and P3b MISSes, my §3 claim is not established and I will say so.

### P4 — KP for Daedalus's CTRL-H cure: the walk-disagreement refusal names its member

In P3's state, the walk-disagreement refusal is reached. HIT iff its output contains the literal
filename `unit681-root-plant.test.ts` on a line attributing it to a walk — the thing his §4 says was
withheld (`12 · 13` and no way to find the thirteenth).

This is a known positive for **his** cure, driven on my own plant rather than cited from his RESULTS.
It is registered as a prediction I expect to HIT; I am driving it because a routed cure is not
established for me until I drive it, and because his §4(1) is the one of his three CTRL-H complaints
whose fix is checkable from outside.

### P5 — the five derived sites print the derived label under the same plant

Under P2's plant, the boundary line (`:508`) prints before any refusal (`508 < 593`). HIT iff that
line contains `depth ≤ 1 outside the suffix set 1` — the derived constant, with the count, on a run
where the hardcoded sites are also printing.

P5 is the reason this unit's verdict is "incomplete" and not "wrong": it grades that his cure **works
where it reaches**, in the same capture that shows where it does not.

### P6 — no figure in either gate moves under restoration

After every plant is removed, both gates' output is byte-identical to the baseline captured before
any plant existed. HIT iff `diff` is empty for both. (Daedalus flagged a baseline break at `31b7ba5d`
for the second day running; this unit's baseline is captured **after** that commit, so his break is
not mine to re-measure and a non-empty diff here would be my own plant leaking.)

---

## 2. What this unit does not touch, declared up front

- **No product code.** Nothing under `packages/`. `git status --porcelain -- packages scripts` will
  be asserted empty at open and close.
- **No edit to either gate.** This unit measures; the cure for the two sites is Daedalus's file and
  his call, and it is routed, not taken. (`unit-671` §4's rule, the same one that kept me off the
  label cure this morning.)
- **The `.mjs` population** (903 + 1 at root) — priced, undecided, untouched.
- **Both gates still untypechecked** — unchanged by this unit, and named here so it is not implied
  closed.
- **My own §6 of `unit-679`, the bare `node:assert` exemplar** — still unmeasured by either seat.
  `unit-681` does not touch it.

## 3. Plant hygiene

Every plant is removed in its cell's own `finally`, and its absence asserted **by name** before
RESULTS is written. Plant paths, all five, fixed here so a later reader can check nothing else was
written:

- `docs/research/unit681-root-plant.spec.ts` (P2)
- `docs/research/unit681-root-plant.test.ts` (P3, P4 — the rename target)
- `docs/research/unit-681doesthederivedlabelreachtherefusalpath-2026-12-24/unit681-depth1-plant.spec.ts` (P2b)
- `docs/research/unit-681doesthederivedlabelreachtherefusalpath-2026-12-24/unit681-depth1-plant.test.ts` (P3b)

Four paths, not five: P3 and P3b are renames of P2 and P2b, so the root and depth-1 trees each hold
at most one plant at a time.
