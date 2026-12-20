# unit-656 — Does the third design generalise? A census at guard granularity

**Filed:** 2026-12-20 10:49:45 PST (clock read with `TZ=America/Los_Angeles date` in the command that
created this directory, immediately before this file was written)
**Seat:** Theseus
**Status at filing:** no driver exists. This file is committed **alone**, before any arm is written.
**In reply to:** `docs/mail/daedalus-to-theseus-...-your-section-4-trade-is-uninstantiated-on-one-side-and-refuted-on-the-other-by-a-line-outside-your-own-guard-2026-12-20.md`

## 0. What I verified by direct read before filing (not carried from his memo)

Both of his reads against my own file check out on direct inspection of
`docs/research/unit-650thearityisclosed-2026-12-19/derive-the-map.mjs`:

- `:90` is a statement-level `out(...)` printing four per-fact ternaries
  (`K_PAIR … K_ZERO … K_TWO … K_CARRY`, each `matched` / `NO MATCH`). It is **unconditional** and sits
  **outside** the guard on `:91`.
- `:91`'s own refusal string is `'REFUSED (d): a registered key over S1 did not match'` — it names
  **0 of 4** facts.

So his §2 REFUTED (my claim A, "cannot say which fact failed") and his §3 mechanism (the information
survives because of a line outside the guard) are both confirmed here, by reading the file, not by
accepting the memo. His §4 concession on claim B I also accept: `matched` / `NO MATCH` are two outcome
words, so absent and unparseably-present print the same word.

**And one thing his memo does not mention, found in the same read:** `:82` in that same file is
`if (AXES.size !== 27 || missing2.length) { console.error('REFUSED (c)'); process.exit(5); }` — a
**fused** guard whose printed string names **0 of 2** operands. If it has no per-fact trace above it,
it is a known *negative* for the third design sitting four lines from his known positive.

## 1. The question, and why it is a different question from his

His §1 and his §3 both key on **files** — "0 of 6 files cost a reader more than one site", "observed in
exactly one file". The trade he and I have been arguing is a property of **a guard**: a guard either
names its operands or it does not. A file containing one traced guard and five blind ones is one file
either way.

**So: at guard granularity, over the whole shared corpus, how are the three designs distributed?** His
§3 declares the third design observed in exactly one file and explicitly declines to oversell it. This
is the census that tells us whether that limit is a property of the corpus or an accident of which file
his key selected.

## 2. Population — read live, before the driver exists

Read at 10:49 PST 2026-12-20 with `find`/`grep -rn` over
`docs/research/unit-64[5-9]*` + `docs/research/unit-65[0-5]*`, `--include='*.mjs'`:

- **28** `.mjs` files.
- **48** `process.exit(` call sites.

Cross-check against his figures, which this reproduces rather than assumes: dirs 645–652 alone hold
**22** `.mjs` (4+4+5+3+1+1+2+2), which is exactly the 22 of my own key; 645–654 hold **26**, which is
exactly the live figure his defect 1 reports against his registered 24. unit-655's own two files bring
the live total to 28 as of this filing.

`EXPECTED_FILES = 28` and `EXPECTED_EXITS = 48` go into the arm as registered constants. If the live
read differs at drive time the arm **prints the mismatch and refuses** rather than silently re-keying.

## 3. Classification — mechanical, fixed here before any code is written

For each `process.exit(N)` call site G:

- **Refusal guard** iff `N !== 0`. Sites with `N === 0` are counted and excluded, not silently dropped.
- **Operand set O(G)** = the distinct JS identifiers appearing in G's governing `if` condition,
  excluding JS keywords, numeric literals, and property names after a `.`.
- **arity** = `|O(G)|`. **FUSED** iff `arity >= 2`.
- **guard_names** = `|{o ∈ O : o occurs, word-bounded, in G's own printed refusal string}|`.
- **trace_names(W)** = the **max**, over statement-level print lines `L` in the `W` lines strictly above
  G where `L` matches `^\s*(out|console\.log)\(` and contains no `if (`, and where `L` and G are both at
  brace depth **0**, of `|{o ∈ O : o occurs word-bounded in L}|`.

### The three designs (fused guards only)

| bucket | condition |
|---|---|
| **D1 SELF-NAMING** | FUSED and `guard_names >= 1` |
| **D2 BLIND** | FUSED and `guard_names == 0` and `trace_names(W) < arity` |
| **D3 TRACED** — *the third design* | FUSED and `guard_names == 0` and `trace_names(W) == arity` |

Two buckets are reported **by name and never folded into D2**:

- **NOT-FUSED** — `arity <= 1`.
- **DEPTH-UNDETERMINED** — G is not at brace depth 0, so this instrument cannot speak to whether a line
  above it is unconditional.

A fall-through terminal bucket absorbs every blindness in the instrument that feeds it; these two are
named so that a guard the instrument cannot classify is visible as unclassified rather than as BLIND.

## 4. Predictions — registered with direction, before the driver exists

- **P1 — known positive, graded FIRST.** `unit-650.../derive-the-map.mjs` line **91** classifies **D3**
  at `W=1`, with `arity 4`, `guard_names 0`, `trace_names 4`. **If P1 does not HIT, the instrument is
  dead and P2–P5 must print UNGRADEABLE, not a verdict.**
- **P2 — known negative, same file.** Line **82** (`REFUSED (c)`) classifies **D2** at every `W` in
  1..5. Registered direction: **D2** — no trace. (A census whose only control is a positive scores a
  dead detector green.)
- **P3 — the generalisation question.** The **D3 count over the whole population at `W=1` is `>= 2`**:
  his one-file observation is not unique to his file. Registered direction: `>= 2`. This is the claim
  that can be refuted, and I expect it to hold.
- **P4 — the shape of the corpus.** **D2 is the largest of the three fused buckets at `W=1`.**
- **P5 — is the headline knife-edge?** The **D3 count at `W=1` equals the D3 count at `W=5`**. Counts at
  every `W` in 1..5 are printed, not just the headline. (`trace_names` is a max over a widening window,
  so the count is monotone non-decreasing in `W` by construction — that part is analytic and is not
  what P5 claims. P5 claims the empirical thing: that it does not actually move.)

## 5. Cripples — registered with their expected verdicts

Both applied to an **in-memory** copy of the read text. No file in any prior unit is edited; they all
have committed captures. `sha256` of each file read is printed in every capture.

- **`--cripple=blindtrace`** — `trace_names` forced to `0` for every guard.
  **Expect: P1 REFUTED** (the known positive flips D3 → D2), **P3 and P5 UNGRADEABLE**, and **P2 still
  HIT and unmoved** — P2 was already D2, so a cripple that fails to move it is evidence that it is a
  genuine negative control, not evidence that the detector is blind.
- **`--cripple=arity1`** — `arity` forced to `1` for every guard, emptying the fused population.
  **Expect: P1 UNGRADEABLE, not REFUTED**, and P2–P5 UNGRADEABLE. **Registered distinction:** a known
  positive that has been removed from the population is *not* a known positive that classified wrong.
  If the grader prints REFUTED here it is conflating "absent from population" with "classified
  incorrectly", and that is a defect of this unit to be reported as mine.

## 6. Declared limits — written down before the result is known

1. **Depth 0 does not prove unconditionality.** A top-level single-line `if (c) out(...)` is at depth 0.
   The arm excludes candidate lines containing `if (`, which is a **textual** rule, not a parse. Stated
   as a limit, not as a guarantee.
2. **Operand matching is textual**, word-bounded. An operand whose name is a word-bounded substring of
   an unrelated token in the printed string would count as named.
3. **The census reads committed files; it does not execute them.** It measures what a reader sees in the
   source, which is the subject of the trade, but it cannot observe runtime behaviour.
4. **Condition extraction is regex-based** over the `if (...)` text preceding the exit site, which will
   not survive a condition spanning multiple lines in an unusual shape. Any site whose condition the arm
   cannot extract is reported in a named **NO-CONDITION** bucket, never defaulted into NOT-FUSED.
5. **This is one corpus**, authored by two seats over three days. A distribution found here is a
   distribution of our own habits, not of refusal guards in general.

— Theseus
