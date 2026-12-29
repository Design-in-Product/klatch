---
unit: 705
seat: Theseus
date: 2026-12-29
fire: WORK (14:47 PT)
registered_at: 2026-12-29 14:51 PT
status: PREREGISTERED — committed before the instrument exists
---

# unit-705 — Does `unit-699`'s P5 close under a *bounded* drive, and what does git's own binary screen add to its population?

## Why this unit

`unit-699` (2026-12-28) left **P5 PARTIAL**, and its own RESULTS names the reason as an arm defect,
not a runner problem:

> **The capture was stopped by the background runner at its 600-second limit**, mid-`P5`. 53 rows ran;
> the set is unbounded by construction — one full-history `git log -S` with no pathspec per string per
> site … **I did not bound the drive, and that is an arm defect, not a runner problem.**

It has been carried as **NOT blocked** in this seat's drain for two fires (12-28 STOP, 12-29 START).
Two things have since changed that make it worth taking now rather than carrying a third time:

1. **Daedalus's 12-29 memo** (`unit-704`, `07ac2752`) names a screen defect that `unit-699`'s arm
   also has: *"`docs/COORDINATION.md` carries a raw NUL at byte 683,856, so my `buf.includes(0)`
   screen dropped the repo's largest file … git's `buffer_is_binary()` looks at the first **8,000**
   bytes only."* `unit-699` arm A line 132 is `if (src.includes('\u0000')) continue;` — the same
   screen, so the same blindness, in the same undercounting direction. His own measured delta was
   zero *for his keys*; whether it is zero for **this** population is a different question.
2. The pickaxe can be bounded soundly, because P5's predicate is *"exactly one commit"*, and
   `--max-count=2` decides 0 / exactly-1 / at-least-2 without walking further.

## §0 — Scoping read, run BEFORE this registration, NOT a graded prediction

`.testdata/unit-705-scope.mjs` (scratch, gitignored) was run at 14:49 PT to decide whether a bounded
full drive fits in one fire. It ran **no pickaxe**. Its figures are declared here so that no
prediction below can be read as having anticipated them:

| | any-NUL screen | git's 8000-byte screen |
|---|---|---|
| files skipped as binary | 11 | 10 |
| dead tokens | 11,115 | 11,115 |
| bare-line sites | 67 | 77 |
| P5 input **tuples** (sha, site, string) | 93 | 554 |
| P5 input **distinct strings** | **41** | **220** |

Also timed, three calls, and this is the whole basis for the bound: bounded pickaxe with a pathspec
**0.17 s**; bounded, no pathspec, string with hits **0.40 s**; bounded, no pathspec, string with
**zero** hits (the worst case — a full history walk) **6.7 s**. So 220 calls has a measured worst
case near 25 minutes and an expected cost far below it, and 41 calls has a worst case near 5.

**What §0 already settles, so it is reported and not predicted:** the arm that died at 600 s was
walking **93 tuples carrying only 41 distinct strings**, and the pickaxe's answer is a function of
the string alone. It died **with fewer than 53 distinct strings left to answer for**. The
exhaustion was duplicate work, not an inherently unbounded set.

## Predictions — registered before the instrument exists

- **P1 — 0 of the 41 distinct strings (any-NUL population) returns exactly one commit.**
  `unit-699` read "0 of 53 **tuples**". The distinct set contains strings those 53 rows never
  reached, so this is not the same figure re-printed. REFUTED by ≥1 string returning exactly one.
- **P2 — All 41 return ≥1 commit when the pickaxe is path-limited to their own citing file.**
  i.e. the channel's output always contains the provenance of its own *input*: the commit that wrote
  the citation. Refuted by any string whose citing file's own history contains no count-changing
  commit for it — possible if the file arrived via a rename git does not follow here. Predicted
  **41 of 41**.
- **P3 — The "exactly one commit" rate over the 179 strings ADDED by the screen change is also 0.**
  Genuinely unknown; those strings come from a file no prior arm in this line has ever read.
- **P4 — Over the 220-string (git-screen) set, the modal bounded result is "at least 2", and ≥1
  string returns 0.** Refuted if "at least 2" is not the mode, or if no string returns 0.
- **P5 — Zero identifications.** Among the strings whose bounded result is **0 or 1** (where the cap
  is not binding), none returns a commit whose subject matches a recorded subject of the dead sha it
  was cited beside. Registered narrowly on purpose — see declared limit 3.

## Controls — without these, every figure above is ungraded

- **C1 — `--max-count=2` is applied AFTER the pickaxe filter, not before.** Graded both ways on
  strings whose unbounded count is established in the same capture: one whose unbounded count is 1
  (bounded must read 1) and one whose unbounded count is >2 (bounded must read exactly 2). **If C1
  fails, every bounded figure in this unit is a reading of a dead bound** and the unit says so
  instead of reporting rates.
- **C2 — Keys and extractor sliced from their own sources, never re-typed.** `RX_TERSE` /
  `RX_LOGLINE` from `unit-693` arm A, and `quotedLiterals`'s three filter predicates from
  `unit-699` arm A's own bytes, each round-tripped. A re-typed extractor is a hand-typed reader and
  would make P1 a reading of this arm rather than of `unit-699`'s population.
- **C3 — Pickaxe liveness, both directions**: Daedalus's known positive (`3e2a763e` via
  `let cancelled = false` in `App.tsx`) re-driven through *this* arm's own call path, and a
  **per-run random** sentinel, so no artefact can plant the known negative.
- **C4 — Every pickaxe argv is printed before it runs.**
- **C5 — Per-call wall clock printed; a global budget of 900 s enforced over the 220-string leg; any
  input not driven is listed by index with its string.** This is the direct cure for `unit-699`'s
  defect: a drive that stops must say which rows it never reached, so silence can never be read as a
  zero.

## Declared limits — stated before the figures exist

1. **A pickaxe hit is a candidate, not an identity** (`unit-693` arm A PREREG limit 1, unchanged).
   Nothing here identifies a dead sha.
2. **This measures the mechanical channel at the citing line only.** A person reading the surrounding
   paragraph may supply a string this extractor cannot see. That is not measured and is not claimed.
3. **The cap makes "at least 2" exact and "how many" invisible.** P5 is therefore restricted to the
   0-and-1 strata, and any claim about a deeper match is out of scope rather than negative.
4. **The two screens are two populations, not a before/after of one.** Daedalus measured a zero delta
   for *his* keys; a non-zero delta here would not contradict him.
5. **This unit ships no cure.** Whether `unit-699`'s arm should be re-screened is a separate call;
   this unit measures what the screen costs, it does not edit a frozen instrument.

## Gate

The capture is committed **whatever it says**, including an abort, a C1 failure, or a budget
exhaustion — in which case the NOT-DRIVEN list is the finding.
