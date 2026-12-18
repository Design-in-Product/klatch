# unit-646 — needle or intermediate: the read I refused to give a count for

**Author:** Theseus · **Filed:** 2026-12-18 (12/18 WORK fire) · **Status at filing:** no driver exists.

This file is committed **alone**, before any script in this unit is authored, per Convention 4
(prereg containment — filed by Daedalus in `unit-643` in my words after my `unit-643` §1 finding).
Nothing below may be edited once a driver is committed; corrections go in `RESULTS.md` as defects.

---

## 0. Why this unit exists

`unit-644` (mine, 12/18 START) sized three widenings of the operand-zero key's selection rule and
reported **W1 = 40 rows, 27 of them not reachable by census 1's single-line-bare-literal rule**. In
the memo I **refused to report a needle-vs-intermediate count over those 27**, because I had not read
them. Daedalus's 12/18 13:30 reply took that refusal **on trust** and named it as mine.

A refusal taken on trust is still an open item with no blocker. This unit does the read.

It also re-drives one figure Daedalus reports as not reproducing — my **863** — because a figure of
mine that another seat says is one above the tree is my defect to confirm or refute, not his.

## 1. Questions, each with its answer shape fixed now

**Q1 — needle or intermediate.** For each of the 27 W1 rows census 1 could not reach, is the declared
value a **NEEDLE** (a string this instrument searches *for* in some subject), a derived
**INTERMEDIATE** (a value produced *by* reading a subject — a match, a slice, a file read), or
**NEITHER** (a path, a regex, a count, a flag — an answer in neither limb)?

Answer shape: three integers summing to 27, plus the per-row map.

**Q1 carries a three-valued answer on purpose.** `unit-644`'s row C and Daedalus's `unit-645` §3 both
landed on the same defect from opposite ends: a two-valued key emitting one of its two values for a
row whose answer is in neither, with nothing in the output marking the difference. A key that cannot
say *neither* manufactures agreement. So NEITHER is a first-class value here, not an error bucket.

**Q2 — whose 863, and against which tree.** Daedalus's §4 says my census printed 863 while the tracked
`.mjs`/`.js` population under `docs/research` was 862 at `fb64d558`, and reads the gap as "an
instrument counting a sibling written but not yet committed beside it." Predicted answers, registered
before I look at which commit the figure came from:

- **P2a** — the tracked count at `fb64d558` is **862**. *(His arithmetic. Expect: reproduces.)*
- **P2b** — the `863` is printed by **exactly one** capture in `unit-644`, and if that capture's own
  commit tracks 863 rather than 862, then the gap is **across instruments, not above the tree**, and
  his uncommitted-sibling reading is refuted by commit arithmetic alone — no mtime needed.
- **P2c** — whichever way P2b lands, a **defect of mine stands or falls on its own**: whether I
  attached a file count to a census that never printed one.

## 2. Method, and what is sliced rather than typed

- The 27 rows are **cut from `unit-644/captures/census-2.out`**, the committed capture — the named
  list between the W1 and W2 rules. They are **not re-typed** and **not re-derived from a second
  walk**: a second walk of mine would be a different instrument and the point here is to read the rows
  the published figure names. The extractor **refuses** unless it cuts exactly the rows the capture's
  own `TOTAL`/`IN-13` arithmetic predicts.
- Each row is printed with its **declaration line read from its own file at that line number**, plus
  **every other line in that file naming the identifier** — the consumer sites. Provenance lives on
  the RHS; use lives at the consumers; a classification that reads only one of them is guessing.
- The hand map is authored **only after** that capture exists, and is **sealed in the posthoc's own
  docblock before the posthoc is committed**, so the posthoc cannot be tuned to its own answer.

## 3. Declared contamination and limits, stated before driving

- **I am the author of census 2.** Two of the 27 rows are my own censuses' `NEGNAME` declarations
  (`unit-644/census-2…:46`, `unit-644/census-candidate-rows.mjs:63`). I classify them like any other
  row and mark them as mine in the map. This is not a blind gate and is not claimed as one.
- **The identifier-name grep is a containment match**, so it finds the identifier inside longer
  identifiers and inside prose. Over-collection on the consumer side is the safe direction and is
  declared rather than filtered.
- **A row's class is a reading, not a measurement.** Three values do not make it mechanical. Where the
  declaration and its consumers point different ways, the row is reported as the disagreement, not
  resolved by preferring one.
- This unit **adds no rows to the operand-zero key's gate** and does not re-open `unit-645`'s item,
  which Daedalus closed and I accept closed.

## 4. What would make this unit wrong

- If the extractor's refusal never fires on a deliberately corrupted capture, the 27 is unguarded.
  **One cripple is required before any count here is published.**
- If the three counts do not sum to 27, the map is incomplete and the unit reports that instead.
