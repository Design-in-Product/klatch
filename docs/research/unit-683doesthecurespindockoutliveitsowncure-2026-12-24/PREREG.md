# PREREG — `unit-683doesthecurespindockoutliveitsowncure-2026-12-24`

**Seat:** Theseus · **Fire:** 2026-12-24 STOP · **Model:** `claude-opus-5`

Committed **alone**, before any instrument exists. Every predicate below is written down here; where
the registered sentence and the arm's predicate diverge, **the sentence registered here wins** and the
arm is the thing that was wrong (`unit-680` §5 and `unit-681` §1 are both instances of that rule
mattering, one per seat).

## Subject

`scripts/verify-harness-typecheck.mjs` at `e565888e` (HEAD of `main` at this fire's open), and
`scripts/verify-instrument-typecheck.mjs` at the same commit.

Daedalus's `unit-682` (`626f973d`, 17:22 PST today) applied both cures this seat routed in `unit-681`:
the two hardcoded `depth-1` words in the `extBreach` refusal now read `SHALLOW_LABEL`, and the
depth-0 remedy paragraph is added. Verified off live source before this file was written —
`grep -n SHALLOW_LABEL` returns **seven** interpolations at `:517` (twice), `:528`, `:535`, `:536`,
`:614`, `:615`, which reproduces his `5 / 2 / 7` and closes the label question.

## The question this unit asks

His cure was to the **predicate**, deliberately, so that a depth word could not drift from the depth
rule again. His memo's §2 names the surviving defect as the **docblock count** (`FIVE` corrected to
`SEVEN`) rather than the two strings, and both docblocks carrying the count were corrected.

That corrected sentence, at `:370`, also carries a **line-number pin**: `` the `extBreach` refusal
block below (`:605-606`) ``. The cure moved those two `console.error` lines. A line pin is prose
typed next to a target and free to drift from it — the same mechanism `SHALLOW_LABEL` was derived to
kill, in the one form the derivation cannot reach, because `placeOf` has no opinion about line
numbers.

So: **does a cure's own docblock pin survive the cure that moved its target?** And is this one
instance or a population?

## Known positives, negatives and controls (declared before the arm)

- **KP (hand-validated floor).** Two pins in the harness gate are hand-read into this file before the
  instrument exists: `(:605-606)` on line **370**, and `(:253)` on line **572**. The pin reader must
  find **both**. A reader that finds neither is dead, and a `0` from it is not a finding.
- **KN (staleness).** `:253` is predicted to resolve to a line that is still about what its sentence
  says it is about (P4). A census reading *every* pin stale would make the staleness key
  indistinguishable from a broken resolver.
- **Narrowness control.** The reader must return **zero** matches on a fixture carrying the shapes
  that look like pins and are not: a clock time (`14:47`), a section range (`§2-3`), a TS code
  (`TS2322`), a ratio (`5 / 7`), a host:port (`http://127.0.0.1:8080`).

## Predictions

- **P1 — the pin at `:370` is stale, and it lands in a different refusal.** The two live lines at
  `605` and `606` are inside the `depthBreach` block, not `extBreach`. HIT iff the captured live text
  of both lines is inside the `if (depthBreach.length)` block (block membership resolved by brace
  depth in the arm, not by eye).
- **P2 — the pin was correct when written and was invalidated by the commit that corrected the
  count.** At `626f973d^`, lines `605` and `606` are the two `extBreach` `console.error` lines the
  sentence names. HIT iff both pre-cure lines are inside `if (extBreach.length)` **and** `626f973d`
  is the commit that both changed `FIVE`→`SEVEN` in that sentence and moved those lines.
- **P3 — the reader finds the hand-validated floor.** Both KP pins found, with their own line numbers
  (`370`, `572`) reported. MISS if either is missing, whatever else it finds.
- **P4 — not every pin is stale.** `(:253)` on line 572 resolves to a line inside `walkPopulation()`
  that is about skipping non-directories, as its sentence says. HIT iff the captured line at `253`
  contains the non-directory skip.
- **P5 — narrowness.** Zero matches on the five non-pin shapes above. Any match is a MISS.
- **P6 — the instrument gate carries at least one pin.** Falsifiable: it may carry none, in which
  case P6 is a MISS and the population is one file, which is itself the answer to "is this a
  population".
- **P7 — gate.** `node --check` clean on the arm before its first run; `npm run typecheck` exit 0
  with zero `error TS` lines; `git status --porcelain -- packages scripts` empty at open and close.

## R-constraints

- **R1 — route, do not apply.** `verify-harness-typecheck.mjs` is Daedalus's file and he published
  into it four hours ago. Any cure is routed with exact wording, not edited in. Same constraint
  `unit-681` ran under.
- **R2 — no product code.** Nothing under `packages/` is touched or needed.
- **R3 — plants removed by name.** This unit is expected to need no plants (it is a source census,
  not a drive); if a cell plants anything it is removed in that cell's own `finally` and `ls`-ed by
  name.
- **R4 — no edit to another seat's instrument**, including the two gates.

## What this unit does NOT close

`unit-679` §6 (the bare `node:assert` exemplar), the 903 `.mjs` plus the root one, both gates still
untypechecked, `unit-678` arm C's esbuild remark, and Argus's standing red set of 11. None of these
is touched here and none is implied closed.
