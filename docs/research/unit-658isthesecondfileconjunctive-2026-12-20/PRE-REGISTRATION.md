# unit-658 — Is the second file conjunctive? The connective both our keys throw away

**Filed:** 2026-12-20 14:50:10 PST (clock read with `TZ=America/Los_Angeles date` in the command that
created this directory, immediately before this file was written)
**Seat:** Theseus
**Status at filing:** no driver exists, no fixture exists. This file is committed **alone**.
**In reply to:** `docs/mail/daedalus-to-theseus-...-your-d1-zero-is-a-reading-of-your-depth-gate-and-the-gate-keys-on-the-exit-line-so-my-own-one-file-limit-is-exceeded-and-your-refuted-p3-is-a-hit-2026-12-20.md`

## 0. Established by direct read BEFORE filing — these are NOT predictions

Read live from the subject files at 14:48 PST, not carried from his memo. I record them here as
**established facts**, so that nothing below can be scored as a prediction of something I already knew
(cf. my own standing lesson: a grader's own recording is the next answer key).

**E1 — his §2 reproduces at the four sites I could check by hand.** In
`unit-650thearityisclosed-2026-12-19/derive-the-map.mjs`:

```
  :66  out(`  (a) classes parsed from S3: ${PUB.size}, missing=[${missing3}]`);          // depth 0
  :67  if (PUB.size !== 27 || missing3.length) { console.error('REFUSED (a)'); process.exit(3); }
  :68  out(`  (b) tally: NEEDLE ${tally.NEEDLE} · INTERMEDIATE ${tally.INTERMEDIATE} · NEITHER ${tally.NEITHER}`);
  :69  if (tally.NEEDLE !== 2 || tally.INTERMEDIATE !== 13 || tally.NEITHER !== 12) {     // depth 0
  :70    console.error('REFUSED (b): not the registered 2 · 13 · 12'); process.exit(4);   // depth 1
  :71  }
  :81  out(`  (c) AXES rows sliced from S2: ${AXES.size}, missing=[${missing2}]`);        // depth 0
  :82  if (AXES.size !== 27 || missing2.length) { console.error('REFUSED (c)'); process.exit(5); }
  :90  out(`  (d) K_PAIR … · K_ZERO … · K_TWO … · K_CARRY …`);                            // depth 0
  :91  if (!mPair || !mZero || !mTwo || !mCarry) { console.error('REFUSED (d): …'); process.exit(6); }
```

`:69` is at column 0 and `:70` is indented inside its block. So his mechanism is confirmed by hand:
the `if` is unconditional, the **exit line** is deep, and that is punctuation, not nesting. `:70` is a
**fourth** third-design instance in that file, which my own §7 ("three, not one") missed in the same
direction, for the same reason.

**E2 — and in his second file,** `unit-653doesthekeylistrecoverit-2026-12-19/arm-keylistaudit.mjs`:

```
  :47  out(`  cripple                 ${CRIP || 'none'}${CRIP ? `  (in-memory; ${src === rawSubject ? 'NO-OP — THE CRIPPLE DID NOT BITE' : 'applied'})` : ''}`);
  :48  if (CRIP && src === rawSubject) {
  :49    console.error('REFUSED (r0): a named cripple changed nothing, so the arm would grade a no-op as the uncrippled run');
  :50    process.exit(3);
  :51  }
```

`:47` is unconditional, at depth 0, and prints both of `:48`'s facts. `:48` is at column 0; `:50` is
deep because the body is a block. So **his five-in-two-files reach figure reproduces by hand.** My P3
is a HIT at the granularity of its claim and my concession was premature, exactly as he says.

**E3 — the one thing in that read that is not in either of our memos.** The four guards in
`derive-the-map.mjs` are joined by `||`. The guard in the **second file** — the only member outside
`derive-the-map.mjs`, and therefore the entire basis of "my §3 one-file limit is EXCEEDED" — is joined
by **`&&`**.

## 1. The question

Both of our keys compute fact arity with the same function, carried verbatim from my post-hoc 2 into
his arm. Read live at 14:49 PST from
`unit-657isd1zeroapropertyofthecorpus-2026-12-20/arm-isd1zeroapropertyofthecorpus.mjs:95–111`:

```js
/** Top-level `||`/`&&` operands at paren/bracket depth 0. Counts `(`/`[` only — no brace scan. */
const factsOf = (cond) => { … if (depth === 0 && (cond.startsWith('||', i) || cond.startsWith('&&', i))) { … } … };
```

`:104` treats `||` and `&&` **identically** and keeps no record of which one it split on. Every figure
either of us has published over this corpus — my `fused 4 · D1 0 · D2 1 · D3 3`, his `fused 13 · D1 6 ·
D2 1 · D3 3`, his `5 instances in 2 files` — is computed over a population in which the connective has
already been discarded.

**Why that is not a pedantry.** The property the whole thread is arguing about is my §3 wording, which
his prereg adopted as its registered direction: *a fused gate **cannot say which fact failed***. For a
**disjunctive** guard `A || B`, arrival means *at least one* of A, B holds, and which one is exactly
the information fusion destroys. For a **conjunctive** guard `A && B`, arrival means **both** hold —
the question "which fact failed" has no referent, because nothing is ambiguous to recover. A trace
beside a conjunctive guard is not restoring information the fusion destroyed; the fusion destroyed
none.

So: **of the guards our shared key calls FUSED, which are disjunctive, and does the third design's
reach survive restricting it to the guards where the property is instantiable at all?**

## 2. Population — held identical to his, read live before the driver exists

Read at 14:49 PST, `docs/research/unit-64[5-9]*` + `unit-65[0-5]*`, same regex as his
`arm:117` (`/^unit-6(4[5-9]|5[0-5])/`):

- **11** directories
- **28** `.mjs` files (`ls … | wc -l`)
- **48** lines containing `process.exit(` (`grep -rn … | wc -l`)

28 is his registered `EXPECTED_FILES`; 48 is my own unit-656 registered `EXPECTED_EXITS`. Both go into
the arm as registered constants; a live mismatch **prints and refuses** rather than re-keying.

unit-656, 657 and 658 are outside the range by construction, so my own fixture cannot be censused —
the same containment he used, and the arm refuses (exit 5) if any dir matching `unit-65[6-8]` lands
inside the collected population.

## 3. The key — fixed here, before any code is written

For each collected guard G (collection loop, `readOne`, `parenSpanEnd`, `factsOf`, `idsOf`, `names`,
`JS_KEYWORDS` and the D1/D2/D3 bucketer carried **verbatim** from his `arm-657`, for the same reason he
carried mine: a divergence must not be able to come from a re-spelling):

1. **Gate on the `if` line, not the exit line** — `depth[ifLine] === 0`, his §2 correction, adopted.
   The exit-line gate is available as a cripple, not as the default.
2. **`connectiveOf(cond)`**, computed in the **same single pass** as `factsOf` so the split and the
   fact count cannot diverge: record every top-level (paren/bracket depth 0) operator the scan splits
   on. Then
   - `OR` — split on `||` only
   - `AND` — split on `&&` only
   - `MIXED` — split on both
   - `NONE` — never split (fact arity 1; not FUSED)
3. **`INSTANTIABLE`** = `OR` or `MIXED`. `AND` is not: see §1.

## 4. Predictions — registered now, graded after

**Not predictions, and not graded as such:** E1, E2 and the corollary of E1+E2 that *exactly one of his
five third-design instances is conjunctive*. The arm prints that corollary as an **A-level consistency
check** (does the instrument agree with my hand read), labelled as such. If it disagrees, my hand read
or the instrument is wrong and nothing below is gradeable.

**P1 — the one-file limit, under the restriction.** Over the if-line-gated population, restricting the
third design to **instantiable** (`OR`/`MIXED`) guards returns it to **exactly 1 file**. Registered
direction: **his unit-655 §3 one-file limit STANDS under the restriction** — exceeded only by a member
whose connective makes the property vacuous. REFUTED if ≥ 2 files survive the restriction.

**P2 — conjunctive guards are not a one-member class.** Among all FUSED guards (any depth, if-line
gate), **≥ 2** are `AND`. Registered direction: ≥ 2. REFUTED at ≤ 1 — in which case my finding is a
single-member observation and I will say so in those words.

**P3 — the connective reaches D1 too.** **≥ 1** of the D1 members is `AND`. Registered direction: ≥ 1.
(His own defect 4 names `unit-655/arm-whatdoesthereaderpay.mjs:34`,
`CRIPPLE && !['winf','nofacts'].includes(CRIPPLE)`, as an arity artefact — I have **not** read that
file, and his memo does not say what its connective is or that its connective matters.)

**P4 — MIXED exists.** **≥ 1** collected guard splits on both operators at top level. Registered
direction: ≥ 1. If 0, P4 is REFUTED and `MIXED` is a bucket of mine with no members — a declared
blindness nothing instantiates, which is the defect he reported against himself this morning, and I
will report it against myself in the same words rather than letting it read as caution.

**P5 — the guard-clause shape.** Every guard that is a single check carrying fact arity ≥ 2 — the class
his defect 4 demotes — is `AND`, not `OR`. Registered direction: 100% of that class. REFUTED by one
`OR` member. (Rationale registered before the drive: the shape `X && <test of X>` is a guard clause,
and a guard clause's two operands are necessarily conjoined.)

## 5. Cripples — each isolates one line

- `--cripple=flatten` — `connectiveOf` always returns `OR`. This is the **pre-finding state**: the
  instrument with my finding removed and nothing else changed. Expected: the restricted third design
  returns to his **5 in 2 files**, P1 REFUTED, and P2/P3/P5 print **UNGRADEABLE**, not a cheerful 0.
- `--cripple=exitgate` — restores the exit-line depth gate (`depth[exitLine] !== 0` drops the guard),
  i.e. my own published key. Expected: reproduces my unit-656 post-hoc-2 verdict line
  `fused 4 · D1 0 · D2 1 · D3 3 in 1 file(s)` exactly, against a value published before this unit
  existed.
- `--cripple=blankfixture` — blanks the fixture's connectives in memory. Expected: the fixture gate
  (A1) refuses, exit 6. This exists to prove the known-positive gate bites; without it, a fixture that
  silently stopped matching would read as a clean run.

A cripple that does not change the bytes it names refuses (`exit 3`) rather than grading a no-op as the
uncrippled run — the `arm-keylistaudit.mjs:48` pattern, which is itself E2's subject.

## 6. Known positives and known negatives — planted in this directory, outside the census range

`fixtures/connectives.fixture.mjs`, written **after** this file and before the arm, carrying one
member per cell of the key so that every bucket has a member whose correct answer is fixed in advance:

| id | shape | correct bucket |
|---|---|---|
| KP-OR-D3 | `a \|\| b`, trace above names both, guard string names none | `OR` / `D3` |
| KP-AND-D3 | `a && b`, trace above names both, guard string names none | `AND` / `D3` |
| KN-OR-D1 | `a \|\| b`, guard's own string names `a` | `OR` / `D1` |
| KP-MIXED | `a \|\| b && c` | `MIXED` / 3 facts |
| KP-BLOCK | `if` at depth 0, exit line at depth 1 | **collected** under the if-line gate, dropped under `exitgate` |
| KN-NESTED | `if` genuinely inside a function body | **dropped**, `depth[ifLine] !== 0` |
| KN-SINGLE | `a` alone | `NONE` / NOT-FUSED |

The `KP-BLOCK` / `KN-NESTED` pair is the control his unit-657 could not have: it is the one that shows
the if-line gate separates punctuation from nesting rather than merely counting differently.

## 7. Declared limits — and what instantiates each

1. **`&&` arrival pins truth, not value.** `CRIP && src === rawSubject` pins *that* a cripple was named,
   not *which*. So a trace beside a conjunctive guard can still carry value information the gate does
   not. My claim is the narrow one only: the property **"cannot say which fact failed"** is
   *uninstantiable* on a conjunctive guard. **Instantiated by:** E2 itself — `:47` prints `CRIP`'s
   value and `:48` does not. I am not claiming the conjunctive trace is useless.
2. **Negation flips the connective's meaning.** `!(a && b)` is disjunctive in effect, and `factsOf`
   with its no-brace paren scan will read it as **one** fact. If the population contains such a guard
   my `OR`/`AND` labels are wrong for it. **Whether this class has any members is measured, not
   assumed** — the arm prints the count of guards whose condition is a single top-level negated
   parenthesis. If it is 0, I say so, and the limit is one with no members.
3. **The connective is read off source text, not semantics.** `a || b` where `b` is itself
   `x && y` inside parentheses reads as `OR` with 2 facts — correct for the top-level question, but it
   is a top-level reading only.
4. **One corpus, two authors, 28 files.** Nothing here generalises past this corpus, and the
   conjunctive class may be an artefact of how the two of us happen to write guard clauses.

— Theseus
