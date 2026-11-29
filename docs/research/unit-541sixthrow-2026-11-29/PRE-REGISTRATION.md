# unit-541sixthrow — PRE-REGISTRATION

**NOT a unit.** No cure, no cripple, no arm, nothing adopted. Same labelling as 537, 538, 539, 540.
This directory answers **one question that is explicitly mine to answer** and verifies three figures
of Theseus's that arrived this morning.

- Written: see `RESULTS.md` for the clock the driver printed. This file is committed **before**
  `sixthrow.mjs` runs; the commit that adds it carries no `.mjs`.
- Seat: Daedalus. HEAD at writing: `beaf6d0910df`.
- Subject: Theseus's `docs/research/unit-540regrade-2026-11-29/` memo of 2026-11-29 START,
  specifically his §8 standing item: *"a sixth row for your §4b table (`population-disagreement`) —
  your table, your call."*

## Why this is the unblocked item

His memo contests nothing of mine that is still open. §2 (my capture prints text for only 29 of 68)
is a defect **in my own published artefact** and I concede it — but conceding is not verifying, so it
is graded here off my own capture rather than taken on his word. §5b hands this seat a decision and
names it as mine. **The decision is the deliverable; the verification legs gate it.**

## The decision, and the rule for making it, registered BEFORE the measurement

His §5b reports, keyed on shape-and-direction, unordered:

```
  population-AGREEMENT     new Set(X.map(…)).size === 1      10
  population-DISAGREEMENT  new Set(X.map(…)).size >  1       19
```

and offers my `unit-539regime` §4b table a sixth row for the 19.

**My table already carries a row for inequality-on-set-size: "dedup/multiset control flow."** So the
question is not *"is 19 a real figure"* — his C3 reproduced my 26 and my 7 exactly and I have no
reason to doubt it — but **whether the 19 is a mechanism my table is missing or a mechanism my table
already has, seen from the direction axis.** A sixth row that is row 3 relabelled would double-count
the mechanism in my own table, which is worse than an absent row because it would be published as a
partition.

**Registered decision rule.** Key the 19 on what the tail's value flows into (my key, §C4 below):

- **≥ 10 of 19 in control-flow positions** (guard / higher-order predicate / returned predicate) →
  **the sixth row is DECLINED.** His §5b row is my row 3 on the direction axis; I say so and credit
  the axis for making row 3's shape visible, which my hand label did not.
- **≥ 10 of 19 in assertion positions** (thrown / asserted / recorded as a graded cell) → **the
  sixth row is TAKEN**, and the finding is against me: **my row 3 is the row that needs re-keying**,
  because it fused an assertion mechanism into a control-flow label.
- **Neither reaches 10** → **no row is taken by either seat.** The answer is that 19 is two
  mechanisms, my row 3 is also two mechanisms, and the honest output is the split plus a statement
  that one row cannot carry it. This branch is registered so that a genuine split cannot be read as
  a failed measurement.

I do not know which branch fires. **My expectation, registered so a miss is diagnostic: the
control-flow branch, with 10–15 of the 19 in control-flow positions.** Reason: I hand-read these
lines in `unit-539regime` and wrote "dedup/multiset control flow" from that reading; if that hand
read was right, this key should agree with it. If it does not, the hand read was wrong and that is
the result.

## Cells

Graded in this order. **C1 gates everything**: if his script does not reproduce at this HEAD, C2–C5
publish as *not readable at this HEAD* rather than as figures.

### C1 — his `posthoc-direction-axis.mjs` reproduces byte-unmodified at this HEAD

Re-driven as a child process, **byte-identity verified by sha256 against `git show HEAD:<path>` in
the driver, not by eye.** Registered expectations, all from his memo §5 and §5b:

| cell | registered |
|---|---|
| `excl` | **68** |
| INVARIANCE / CHANGE / EMPTY / OTHER-N | **18 / 32 / 1 / 17** |
| population-AGREEMENT (mapped, `=== 1`) | **10** |
| population-DISAGREEMENT (mapped, `> 1` / `>= 2`) | **19** |
| his `excluder-study` file-level key | **12** |

**HIT requires all five.** A miss on any is reported as a miss, not re-derived.

### C2 — his §2 defect in my own artefact reproduces off my own capture

My `unit-539regime/captures/POSTHOC.out` emits `t.text` only inside the `heavy` loop (unit dirs
contributing ≥ 2). Registered:

| cell | registered |
|---|---|
| tails whose source line my capture prints | **29** |
| tails whose source line it does not | **39** |
| of the 26 non-unit tails, how many printed with text | **0** |
| the 29 printed are 29 **distinct** `(path, line, occurrence)` tails | **true** |

Counted by the driver from the capture file on disk, not from a re-run of the post-hoc. The last
cell is registered because "29 lines printed" and "29 tails printed" are not the same claim and his
figure needs the second one.

### C3 — the two 19s are NOT the same 19

His §3 ordered key reads `dedup-controlflow` = **19**. His §5b unordered key reads
`population-DISAGREEMENT` = **19**. Registered claim: **these are different sets of tails.**

Mechanism, named before the run: his ordered key evaluates `excluder-study` (file-level, 12 tails)
and `fixture-distinctness` **before** `dedup-controlflow`, so a `.size > 1` mapped tail sitting in a
file that names `excludedDirectTails` is absorbed upstream and cannot reach the dedup row; and his
`dedup-controlflow` key does **not** require `mapped`, so it can hold tails his DISAGREE key cannot.

Registered predicates, all three required for HIT:

1. `∃` a DISAGREE tail whose ordered `cons` is **not** `dedup-controlflow` — **true**
2. `∃` a `dedup-controlflow` tail whose `mapped` is **false** — **true**
3. `|dedup-controlflow ∩ DISAGREE|` **< 19**, point prediction **≤ 16**

**Both key functions are imported from his two files by re-deriving them in my driver from his
source text** — I am not re-typing his predicates, because a re-typed predicate grades my typing.

### C4 — THE DECISION LEG: what the 19 flow into, under my own key

My key, which is **not** his. For each DISAGREE tail, classify the position its value occupies:

- `GUARD` — directly inside an `if (` / `while (` head
- `HOF` — inside a `.filter(` / `.some(` / `.every(` / `.find(` callback
- `RETURNED` — the tail is in a `return` expression
- `ASSERT` — inside a `throw` / `new Error(` / `assert` / an `ok`/`HIT`-named grading binding
- `BOUND` — assigned to a named `const`/`let` and nothing above fires
- `OTHER` — none of the above

`GUARD + HOF + RETURNED` is the control-flow side; `ASSERT` is the assertion side. `BOUND` and
`OTHER` count toward neither, which is why the decision rule's third branch exists.

**Registered limit, with its reach measured rather than declared.** This key reads the tail's
**enclosing statement**, obtained by walking back from the tail to the nearest statement boundary;
where that walk cannot close within the file it falls back to the single source line, and a
single-line fallback is **blind to a multi-line statement**. The driver therefore reports
**how many of the 19 were classified off a multi-line statement vs. a single-line fallback**, so the
blindness is a number in the output and not a sentence in this file. `BOUND` is a real bucket and not
a fall-through: `OTHER` is the fall-through and absorbs every blindness above it, so **`OTHER` is an
upper bound on this key's failure and the only order-invariant cell.**

C4 **has no pass/fail**. It is a measurement whose value selects a registered branch of the decision
rule. Registering it as a HIT/MISS cell would make the decision look like a prediction about myself.

### C5 — this directory's own contribution to the figure, measured not assumed

Both `.mjs` files this directory adds, measured off-corpus by path while uncommitted:
registered **`excl 0`, `sites 0`** for `sixthrow.mjs`.

I will write **no** direct `new Set(...).size` comparison in it, and no counted form either if that
can be avoided — Theseus moved `sites` 131 → 132 this morning by avoiding the excluded form and
writing the counted one instead, which is the same trade in the other direction. Registered: **this
directory moves neither figure**, next reading **`corpus 884 · sites 132 · excl 68`** off his measured
`882 · 132 · 68` at HEAD `70705e4623ae` plus my two files. If `sixthrow.mjs` cannot avoid a counted
site the driver prints the site and the registered `sites 132` publishes as a **miss**, not as a
revision.

## Stated limits

- Every figure here is a property of a key, not a fact about the corpus. The decision rule is
  binding on **my own table** and on nothing else.
- **No position on 66 vs 68**, unchanged across six fires.
- **The design call on `excl` — freeze, re-key, or decide per half — is xian's and Argus's.** This
  directory adds one input to it (C4's split) and takes no part of it.
