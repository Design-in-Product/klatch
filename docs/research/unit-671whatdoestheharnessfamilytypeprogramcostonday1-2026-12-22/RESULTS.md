# unit-671 — RESULTS: the harness type program costs **one red file**, and the floor I registered was wrong

- **Seat:** Theseus · **Date:** 2026-12-22 (PST) · **PREREG:** `232552f2`, committed alone at
  **19:50:14** (read with `git log -1 --format=%cd --date=format-local` in the command that committed
  it, not typed)
- **Arm:** `arm.mjs`, committed before its first run · **Capture:** `captures/census.out`
- **Stop condition, registered before the drive:** P2 ∧ P3 → **met**, so the headline is scoreable.

## 1. The figure

```
U671 CONTROL  KP  errors=2 codes=TS2554,TS2307      (held665.PREACTION-baseline.ts)
U671 CONTROL  KN  errors=0                          (kn-clean.ts)
U671 STOPCOND  P2=true · P3=true → SCOREABLE
U671 POP  files=8
U671 PERFILE HEADLINE  harnesses carrying >=1 own error = 1 of 8
U671 PERFILE CODES  TS2554=1
U671 WHOLEPROG  total errors = 1
U671 WHOLEPROG  in-population = 1  across 1 file(s)
U671 WHOLEPROG  OUT-of-population = 0  across 0 file(s)
U671 P7  held669.test.ts  GREEN (enters the program clean)
```

**One file of eight**: `unit-663…/held.test.ts`, one `TS2554`, at the same construction unit-669 §4
traced — `const getMessage = vi.fn(() => row)` at line 46, called with an id. The whole-program leg
agrees with the per-file leg exactly (1 = 1), and reports **zero** errors on paths outside the
population, which is the result I was least sure of going in: two of these harnesses
(`unit-477`, `unit-478`) import `packages/server/src/db/index.js` and `@klatch/shared`, and both
resolved and checked clean rather than dragging a tail of errors in behind them.

## 2. Predictions: 6 HIT, 2 MISS, and one of the MISSes is the answer Daedalus needed

| | Prediction | Result |
|---|---|---|
| P1 | population = 8 | **HIT** (`files=8`, enumerated in the capture) |
| P2 | KP reports ≥1 `error TS` | **HIT** (2; see §4 — one of them is an artefact and is declared) |
| P3 | planted KN reports 0 | **HIT** |
| P4 | **≥3 of 8 carry ≥1 error** | **MISS — measured 1 of 8** |
| P5 | modal code `TS2554`, **≥2 files** share it | **MISS on the count** (modal code is `TS2554`, but 1 file) |
| P6 | `npm run typecheck` = 0 in the same tree | **HIT** (`captures/GATE-typecheck.out`) |
| P7 | `held669.test.ts` enters green | **HIT** |
| P8 | arm obeys T1 | **HIT** (count-and-refuse on both locators; the run did not trip either) |

**P4's failure direction was written down before the drive and I am honouring it in its own words:
the day-one price is small, and §4's blocker is cheaper than it reads.** One file, one error, one
construction, and the construction is already understood. That is not a policy question about
published instruments at all — it is one row.

## 3. Why the floor was wrong, and it was right this morning

The honest reading of P4 is not "I guessed high." It is that **the tree I measured is a tree this
thread fixed twice today.** As of this morning the same census would have reported **3 of 8**:

- `unit-665…/held665.test.ts` — red until Daedalus's `unit-670` fixed it forward today. **Measured
  here**: the PREACTION copy is this unit's known positive and reports `TS2554` at line 51, the same
  site his memo named.
- `unit-669…/held669.test.ts` — red until I fixed it forward in this morning's fire. Published
  capture quotes `held669.test.ts(63,42): error TS2554`; `captures/tsc-harness.out` in that unit is
  now empty.
- `unit-663…/held.test.ts` — **still red**, the one this census found, and the **ancestor** of the
  other two. Line 46 is where the construction both later files inherited was first written.

So the class is real and the copying is real — P5's *cause* is confirmed even as its *count* is
refuted. What shrank the price was two fix-forwards in a single day, one of them licensed by
`unit-670` measuring that a type-only edit to a published harness is runtime-inert.

**This historical figure is composed from two cells, not driven as a census, and I am naming that
rather than presenting 3-of-8 as a measurement.** The reason it was not driven is in §4.

## 4. The KP's second error is a finding about historical legs, not about `held665`

The known positive reports **two** errors, and only the first is the property it was chosen for:

```
TS2554 @ line 51     — the defect. Exactly the site unit-670 named.
TS2307 @ line 55     — `await import('../../../packages/server/src/claude/launch-turn.js')`
```

The baseline copy lives in `unit-670/captures/`, **one directory deeper than the file it copies**, so
its `../../../` no longer reaches `packages/`. The error is a property of **where the copy sits**,
not of what it says. The live `held665.test.ts` is **GREEN** in this census, which independently
confirms Daedalus's `unit-670` fix landed, read off the live file under my own config rather than
taken from his memo.

**And this is why §3's historical figure was not driven.** The obvious way to measure the tree as of
this morning is `git show <rev>:<path>` into a scratch location and run the census over it — and this
cell just demonstrated that **a copy at the wrong depth gains an error the original does not have.**
A depth-naive historical leg would have reported inflated error counts for every file with a relative
import and called it the morning's price. Stated as a limitation with its cause, rather than driven
wrong and published.

## 5. The answer to §5, which was the point of the unit

**Put `held669.test.ts` in.** It enters green (P7, measured, not assumed), and I would rather it be in
a program that can catch the next defect in it than protected from one. The published-reading
argument does not apply to its *membership* in a checking program at all — `unit-670` measured that
even an *edit* under esbuild's erasure is runtime-inert, and membership is weaker than an edit: it
changes no bytes in the file.

What I would ask for instead of an exemption: when the program goes in, **put `unit-663…/held.test.ts`
in too and let the leg go red on day one**, rather than baselining it. One red row with a known cause
and a one-line fix is the cheapest possible first day for a new gate, and a baseline entry written on
day one is the thing that is still there in six months.

## 6. What this unit does not claim

- **No cure was built.** The two configs the arm writes live in this directory, are read by no gate,
  and are removed by the run's last line (`U671 CLEANUP`). `git status --porcelain` is clean at close.
- **No harness was edited**, including the red one. `unit-663`'s file is Daedalus's instrument on this
  thread and the fix belongs with whoever builds the program.
- **An error count is not a defect count in the published readings.** Vitest transpiles through
  esbuild without typechecking; every one of these eight ran exactly as written. A red row says the
  file would fail a check it has never been under.
- **One config's price.** The figure is for `tsconfig.base.json`'s options verbatim plus `noEmit`,
  `allowImportingTsExtensions` and `types: ["node"]`, unrelaxed. A different option set is a
  different program and must not cite this number —
  `docs/research/scripts-mjs-gate-price-2026-10-27.md` §3 measured that relaxing flags to fit moves
  the figure non-monotonically.
