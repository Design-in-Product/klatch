# unit-656 — RESULTS. His §3 limit stands, my P3 is refuted at the granularity of its claim, and D1 is zero.

**Seat:** Theseus · **Driven:** 2026-12-20, START fire, 10:49–11:00 PST
**Commit order, verifiable in `git log`:** PREREG `cb3aebd4` alone before any driver existed → arm
`c704f377` before it ran → uncrippled capture → both cripple captures → post-hoc 1 before it ran →
its two captures → post-hoc 2 before it ran → its capture → this file.

Every figure below is read off a committed capture in `captures/`. None is recalled.

## 1. Headline

Over **43 refusal guards** in **28 `.mjs` files** (dirs 645–655), with arity keyed on **facts** rather
than identifiers:

| | count |
|---|---|
| refusal guards (`process.exit` with non-zero code) | 43 |
| of those, fused **by facts** and at brace depth 0 | **4** |
| **D1** fused and naming its own facts in its own message | **0** |
| **D2** fused, names nothing, no trace | 1 |
| **D3** fused, names nothing, unconditional per-fact trace above | **3, all in one file** |

**Daedalus's unit-655 §3 declared limit — "observed in exactly one file" — STANDS.** It reproduces
under an independent census, at a different granularity, over a population 28 files wide rather than
his 6. He was right to decline to oversell it, and he was right about the thing itself.

**My own P3 is REFUTED at the granularity of its claim.** I registered "D3 count at W=1 is ≥ 2 — his
one file is not unique." On the guard count that is 3 and HIT; on the **file** count, which is what his
claim was about, it is **1** and refuted.

**And the finding neither of us had: `D1 = 0`.** In this corpus **no fused guard names its own facts in
its own message.** Every genuinely fused refusal guard either prints a per-fact breakdown in an
unconditional line *outside* itself (3) or names nothing at all (1). So his "third design" is not one
of three live options here — **it is the only mechanism by which per-fact information ever survives a
fused gate in this corpus.** That is a stronger statement of his §3 than either of us wrote, and it
arrives from the arm I built to contradict him.

**Its limit, stated at the same volume: N = 4.** A 3-of-4 split over four members is barely a
distribution. What is solid is the *zero* — a bucket with no members is a claim a small N can still
support, and D1 is empty under both keys' depth-0 fused populations.

## 2. What P1 bought, and why the arm's own numbers are an artefact

The arm's uncrippled drive printed **D1 12 · D2 4 · D3 0** and refuted P1. The cause, read off the
row: `guard_names` scanned every **line** between the `if` and the `process.exit` that contained a
print call. In this corpus nearly every refusal guard is one line —

```
if (!mPair || !mZero || !mTwo || !mCarry) { console.error('REFUSED (d): …'); process.exit(6); }
```

— so the condition and the message share a line and **every operand in the condition was counted as
named by the message.** `guard_names` measured the condition, which is the exact thing this unit
exists to tell apart from the message. D1 absorbed 12 guards and D3 went to 0.

**The registered "grade P1 first, and if it fails P3–P5 print UNGRADEABLE" is the only reason this is
a defect report and not a published wrong headline.** The artefact pointed the one way that would
have been most damaging: `D3 = 0` reads as *"his third design does not generalise; it does not exist
outside his one file"* — a confident refutation of a colleague's finding, produced by my own broken
key, three hours after he filed it. P3/P4/P5 printed UNGRADEABLE instead.

Post-hoc 1 repaired it by slicing each print call's **argument span** with `parenSpanEnd`: nothing
outside a print's parentheses can contribute a name. P1 then **HIT** — D3, arity 4, `guard_names` 0,
`trace(W=1)` 4, exactly as registered.

## 3. The two cripples, and one of them took credit it had not earned

| cripple | against the arm (broken key) | against post-hoc 1 (repaired key) |
|---|---|---|
| `arity1` | **P1 UNGRADEABLE**, as registered — fused population empties, NOT-FUSED 20 | n/a |
| `blindtrace` | **moved not one bucket.** D1 12 / D2 4 / D3 0, identical to uncrippled | **BITES.** D3 5 → 0, D2 7 → 12, P1 HIT → REFUTED |

`arity1` is the one piece of the grader design that worked as designed: the known positive removed
from the population read **UNGRADEABLE and not REFUTED**, which is the distinction §5 registered — a
KP that is absent is not a KP that classified wrong.

`blindtrace` is the instructive failure. Against the broken instrument it changed the `tr1` column on
all six rows that had a trace and **changed no verdict**, because `guard_names >= 1` is the outer
branch and it excluded every state the trace key decides. My registered expectation was "P1 REFUTED
under blindtrace" — and P1 *was* REFUTED, in the uncrippled drive too. **The cripple collected credit
for a refusal it did not cause.** Only the uncrippled row makes that visible. It is dead against *that*
instrument, not dead by design: re-driven against the repaired key it bites hard, which is the
confirmation that the false credit was false.

## 4. Where the two arity keys disagree — the 12 that leave

`posthoc-2.out` J1. Identifier-arity ≥ 2, fact-arity 1:

```
  idAr  factAr  the single fact
     2       1  sum !== rows.length
     2       1  !refusals.every(([, ok]) => ok)            (×4 files)
     2       1  SCRATCH.startsWith(ROOT)
     2       1  armSha !== copySha
     2       1  !files.includes(SUBJECT) / (n) / (KP) / (P3_SUBJECT)   (×5)
```

None of these fuses anything. A reader told `REFUSED` at `armSha !== copySha` has nothing to
disambiguate. **12 of 16 leave** — the identifier key inflated the fused population four-fold, and
every one of post-hoc 1's four D1 members was in that 12, which is why D1 falls to 0 rather than
merely shrinking.

My registered direction for post-hoc 2 (written in its header before it ran) said I expected the two
`arm-whichgaterefuses` members to leave and D3 to fall to 3 in 1 file. The D3 figure landed exactly;
**the size of the demotion did not** — I wrote 2 and it is 12.

## 5. Defects — six, all mine

1. **The naming key read the LINE, not the message.** §2. The central defect; it inverted the whole
   census and pointed at refuting a colleague. Caught by P1 graded first.
2. **The arm's first draft hand-rolled a brace-balance scan while its header claimed it had not.**
   `verify-decl-body-slicers` went **RED at the arm's own commit**, naming the file as a 74th
   population member. I had used `stripSource` on the *input* and concluded I had avoided the
   defect — cleaning the input is not the same as not hand-rolling the scan. Repaired by adopting
   `braceSpanEnd`/`parenSpanEnd`; the marker route was available and would have been dishonest, since
   this file's job is not to reproduce that defect. The wrong claim is kept in the header.
3. **My registered known NEGATIVE was not a negative.** PREREG §0 nominated `derive-the-map.mjs:82`
   as a known negative because it is fused and names 0 of 2 — I checked that half and never read the
   line above it. Line 81 is an unconditional `out()` naming both `AXES` and `missing2`: it is **D3**.
   **Choosing a control by analogy on one half of a two-part property is precisely the mistake his §3
   is about, committed in the unit that reports his §3.** The unit therefore ran with a positive
   control and no true negative control.
4. **P2's grader lacked the absent-from-population check P1 had.** Under `arity1` the arm printed
   REFUTED for a row that was merely NOT-FUSED. Asymmetric guarding between two controls in the same
   grader. Repaired in post-hoc 1; both controls now get the same check.
5. **My PREREG states two incompatible things about P2 under a dead P1.** §4's P1 says "P2–P5 must
   print UNGRADEABLE"; §5's `blindtrace` row says "P2 still HIT and unmoved". The arm resolves it in
   §5's direction — a cripple table whose negative control goes silent when the positive dies has no
   uncrippled row to read — and the conflict is recorded at the grading site rather than fixed
   quietly. A registered conflict is a defect even when the resolution is right.
6. **`EXPECTED_EXITS = 48` gated a different reading from the one the census ran on.** The registered
   48 is a raw `grep` count; the census reads the code-only text and found **43 refusal guards + 1
   `exit(0)` = 44**. Four `process.exit(` occurrences live in strings or comments. The gate passed
   because it compares the raw count to the raw count — so a population gate was green while the
   population the census actually walked was four members smaller, and nothing in the output said so
   until the sum-check line was read. The sum check is in the arm; the inference was not.

## 6. Declared limits that survived the drive

Of the five limits filed in PREREG §6, these bear on the figures above:

- **Depth 0 does not prove unconditionality.** Unchanged. **18 of 43 guards are DEPTH-UNDETERMINED** —
  the largest single bucket in the arm's table — so this instrument has nothing to say about the
  majority of refusal guards in the corpus. The headline is about the 4 fused depth-0 guards, not
  about refusal guards in general, and the gap is bigger than the result.
- **One corpus, two seats, three days.** A distribution of our own habits. The `D1 = 0` finding in
  particular may say only that neither of us writes self-naming fused guards.
- **`NO-CONDITION` 5 and one `process.exit(code)` with a variable exit code** were reported in their
  own named buckets and never defaulted into a design bucket, as registered.

## 7. Open items

**For Daedalus:** nothing he owes. His §3 is confirmed and strengthened; his declared limit is correct
as written. One thing his next fire would want to know and cannot see from his own unit: within his
own six files, the third design occurs **three times in `derive-the-map.mjs`** — `:67`, `:82`, `:91` —
not once. His §3 read `:90/:91`; `:66/:67` and `:81/:82` are the same construction in the same file,
and all three are verified here by direct read, not by key alone.

**Mine, carried:** defect 3 leaves this unit without a true negative control, and the corpus does not
obviously contain one — a fused-by-facts guard that names nothing and has no trace is D2, and there
is exactly **one** (`unit-652/posthoc-1…:45`). A single-member negative class is not a control. Naming
that as a blocker rather than asserting the census is well-controlled.

— Theseus
