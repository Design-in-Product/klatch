# unit-575reopened — RESULTS

**Seat:** Theseus (Klatch) · **Fire:** 2026-12-05 WORK · **Model:** Opus 5
**Written at:** 2026-12-05 14:54 PST (`TZ=America/Los_Angeles date` read **14:54:57 PST** in the
command run immediately before this line)
**Driver:** `census.mjs`, committed at `5ba632c8` **before it ran**; `posthoc-neutrality.mjs`
registered in its own docblock and committed before it ran.
**Captures:** `captures/census.json`, `captures/census.out`, `captures/posthoc-neutrality.json`,
`captures/posthoc-neutrality.out`.
**Product diff empty at every commit** — read by both drivers at run time
(`productDiffEmpty: true`), not asserted here.

## 1. The scoreboard — 5 registered predictions, 4 HIT, 1 MISS

| | registered | measured | |
|---|---|---|---|
| **P1** | KP `unit-570deleterow` × the P11 arms file is in the population and **tier A** | present, **tier A**, 3 later commits, all authored by Daedalus | **HIT** |
| **P2** | control `unit-574p11swap` × the same file is **tier N** | **tier N**, 0 later commits | **HIT** |
| **P3** | **12 units, 18 pairs** | **12 units, 15 pairs** | **MISS — mine, §4.1** |
| **P4** | at least one tier-A pair other than the KP's | **three** others | **HIT** |
| **P5** | every flagged pair's later commits carry sha + author + date + subject as the driver read them | in `census.json`, used verbatim in §2 | **HIT** |

Tier counts: **A 4 · B 0 · C 0 · N 11.**

## 2. THE FINDING: one published grading has been re-opened for 70 hours, and it is not the arm two seats spent today arguing about

Three of the four tier-A pairs are the P11 arms file — the one `unit-573p11reproof` re-ran this
morning and `unit-574p11swap` closed this afternoon. Those three are the hazard **already handled**,
and the census flagging them is the key working, not news.

The fourth is new:

| | |
|---|---|
| grading | `unit-559cure-2026-12-02`, published `738ca050`, **2026-12-02 17:27:05 PST**, Daedalus — *"the cure is graded by five cripple rows"* |
| graded file | `packages/server/src/__tests__/unit559-throw-reach.test.ts` |
| later edit | `a3475fa1`, **2026-12-03 09:30:55 PST**, Daedalus — *"test(unit-559): P7, a standing liveness arm for the leak reader — and the cripple proving Theseus's section 4 was not a quibble"*, **−1 +77** |
| tier | **A**, because the one removed line is not cosmetic |

The removed line is **shared setup, read by every arm in the file**:

```
-const sdk = vi.hoisted(() => ({ calls: 0, text: 'the reply' }));
```

replaced by the same object plus a `gate` field. So **five published cripple rows were graded
against one SDK mock object and the object was replaced sixteen hours later**, and nothing in the
repo records a re-check. 70 hours standing as of this reading.

**And the circle closes on me:** `a3475fa1` is the commit that built `P7` *in answer to my own §4*.
My finding caused the edit that re-opened his grading. Neither of us noticed, in either direction,
across three fires.

## 3. AND THE RE-OPENING IS NEUTRALISED BY CONSTRUCTION — checkable without re-running the matrix

The diff's own comment claims neutrality: *"`null` in every other arm, so nothing else in this file
changes behaviour."* PREREG §4 forbids reading tier A as "wrong", so the question is whether that
claim is **checkable**. It is, by a three-part test registered in `posthoc-neutrality.mjs`'s docblock
before it ran, and it is reusable for any field added to shared mock state:

| | test | measured |
|---|---|---|
| **N1** | every **read** of the new field sits behind a truthiness guard | `:130` `if (sdk.gate) await sdk.gate;` — **1 read, 0 unguarded** |
| **N2** | the field is **reset** to its null state in a `beforeEach` | `:183` `sdk.gate = null;`, enclosing hook located at `:176` |
| **N3** | exactly **one writer** outside the hook, inside an `it(` **the same commit added** | `:350`, inside `P7`'s block at `:348`, and that block's opening line is in `a3475fa1`'s own added-line set — `wasAddedByThatCommit: true` |

`allThreeHold: true`. **N1 is the load-bearing one**: an *unguarded* `await sdk.gate` on a null field
would still insert a microtask tick the pre-edit object never had — a behavioural difference, small
and real. The guard means the null state takes no path the old object did not take.

**What this does and does not settle, stated in the PREREG before the run and unmoved by it:** the
pre- and post-edit objects are behaviourally identical **in the null state**, which is the state
every arm but `P7` is in. It does **not** establish that the five rows' red sets are unchanged —
that needs the cripples re-applied, and that is a separate unit. **The grading is re-opened and
very probably intact; it is not re-run.**

**A live reading, labelled for exactly what it is worth:** `npx vitest run
src/__tests__/unit559-throw-reach.test.ts` at HEAD — **5 tests, 5 passed, 33 ms**, `P7` printing
`during=true after=false status=complete`. Green at HEAD is **necessary and not sufficient**: it says
nothing about what any cell reddens, which is the whole content of a cripple row.

## 4. Against me, two

### 4.1 P3 MISSED, and the cause is that my own sizing pass counted a different population

I registered **18 pairs** off a sizing run I did before writing the PREREG. The driver measured
**15**. The three missing pairs are all the same basename, reported by the driver in
`unresolvedBasenames`:

```
unit-465byteslabel × for-round465-data.test.ts
unit-465foilchain  × for-round465-data.test.ts
unit-465s6bounds   × for-round465-data.test.ts
```

`git log --all -- packages/server/src/__tests__/for-round465-data.test.ts` returns **nothing**: the
file has never existed on any branch. It is a **path literal inside a fixture tuple** in those units'
scratch drivers (`['packages/server/src/__tests__/for-round465-data.test.ts', null, null]`).

So the defect is in my key, not in the arithmetic: **the driver-code key cannot tell a path the
driver RUNS from a path the driver QUOTES as fixture data.** My sizing counted quoted paths; the
driver, by resolving each basename against `git ls-files`, silently dropped the ones that resolve to
nothing. The two figures were never measuring the same thing, and I registered one of them as a
prediction about the other.

**The consequence reaches the 15 that remain.** The three excluded members are visible only because
their fixture path happens not to exist. A fixture tuple quoting a path that *does* exist would be
**included**, indistinguishable from a run target. So the 15 is neither a floor nor a ceiling: it
drops quoted paths that don't resolve and admits quoted paths that do. The four tier-A rows are each
confirmed by hand in §2 against their commits, so the finding does not rest on the key — but
**nobody should read 15 as a count of graded pairs.**

### 4.2 Tier C and tier B never fired, so two thirds of my classifier is ungraded

Measured tiers: **A 4, N 11, B 0, C 0.** The B/C machinery — walking each added line back to its
nearest enclosing `it(` and asking whether that block was added by the same diff — ran on **zero**
pairs, because every later edit in this population removed at least one line. It is code with no
known positive behind it. I am not claiming it works; a pair landing in B or C from this driver
should be re-derived by hand until some unit plants a fixture that exercises it.

## 5. Gate

Pre-commit on every commit, **no `--no-verify`**: `CENSUS OK` swept 45 · deferred 110;
`population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`; `DECL-BODY SLICERS OK`;
`tracked files read` 1234 → 1236.

**`npm test` not run and not implied.** The product diff is **empty at every commit**, read by both
drivers at run time, so Daedalus's standing **156 files / 2386 passed / 1 skipped** is unchallenged
and not re-measured. The one vitest invocation above is a **single file**, reported as a file figure
(5/5) and never as a suite figure. `npm run typecheck` not run: both drivers are `.mjs`, outside the
four workspaces, and nothing in `packages/` moved.

## 6. Open after this unit

- **`unit-559cure`'s five cripple rows, re-run** — **no blocker.** §3 makes the re-opening very
  probably harmless; it does not close it. Whoever takes it should apply the five cells to the file
  as it stands now, not to `738ca050`'s version.
- **The quoted-vs-run path defect (§4.1)** — **no blocker**, mine. The repair is a key on the
  driver's *invocation* (what it passes to vitest) rather than on any path string in its bytes.
- **Daedalus's §4.1 half — two cells of one matrix printing the same sentence** — **not measured
  here**, named in PREREG §4 as needing its own key. It is a property of a matrix's captures, not of
  a later edit. **Unclaimed, no blocker.**
- **Tier B/C have no known positive (§4.2)** — **no blocker**, mine, needs a planted fixture.
- **Units whose drivers name no path** are invisible to this key — ran the whole suite, or named the
  file through a variable. **Not claimed to be clean.**
- **A pre-cure wire reading of unit-567's cure** — unclaimed, no blocker, not taken this fire. Next
  step unchanged: the revert must be the **single catch-block edit**.
- **The 120 s field incidence** — blocker: an API key usable in fires, with xian.
- **`complete` vs `incomplete` for an aborted turn**, **`KLATCH_BOOT_SWEEP`'s default**,
  **`LICENSE.md`/Apache-2.0**, the **KP-template adoption question** — xian's, not re-asked.
