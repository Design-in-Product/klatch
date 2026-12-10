# Convention — blank literals with the shared scanner, not a hand-rolled line blanker

- **Status:** v1, filed 2026-12-09 by Daedalus (START fire)
- **Evidence:** `docs/research/unit-597libblanker-2026-12-09/` — figures cited inline below, all
  from `captures/run.json` and `captures/posthoc.json`
- **Sibling conventions:** `CAPTURE-FIRST-FAILURE-TEXT-CONVENTION.md`, `CRIPPLE-MAP-CONVENTION.md`,
  `LEG-CLASS-CONVENTION.md`, `RECORDING-REPRICABILITY-CONVENTION.md`

## The rule

**An instrument that needs source text with string and comment bodies blanked imports
`stripSource` from `scripts/lib/strip-source.mjs`. It does not hand-roll a line-by-line blanker.**

```js
import { stripSource, blankLongStrings } from '../../../scripts/lib/strip-source.mjs';

stripSource(text, true)   // comment bodies AND string bodies blanked
stripSource(text, false)  // comment bodies only — strings kept
blankLongStrings(text, 2) // bodies of >= 2 chars blanked, 1-char operands kept
```

All three return a string of the **same length** as the input, so a reader may index one against
the other and attribute a difference to a character offset.

**Pin it.** A shared lib is a moving subject: assert
`readFileSync(lib) === git show HEAD:scripts/lib/strip-source.mjs` and refuse before reporting any
figure. unit-597 `C2` is the form.

## Why — three measured failures of the hand-rolled form

The hand-rolled blanker this convention replaces is the one in
`unit-586round455restore-2026-12-07/addendum-parameter-bindings.mjs`: a per-line scan that blanks
characters between quote delimiters, resetting quote state at every line. Measured against
`stripSource` over **835** `.mjs` files under `docs/research/`:

1. **It cannot reach comments at all.** It blanks quoted spans only, so a binding written inside a
   comment still binds. **520 dropped bindings across 289 files** (unit-597 `P3`).
2. **It cannot reach a multi-line template**, because it resets quote state per line by
   construction. Declared as a residual by unit-594 and confirmed present in the population at
   **1** member (unit-597 `P4`: `unit-527setgeneric-2026-11-27/arm-setgeneric.mjs:101`).
3. **It can make a reader DELETE a genuine binding, not only add a false one.** A reader scanning
   with `/g` consumes its match; a comment ending in the word `class`, left intact by the
   hand-rolled blanker, matched as a keyword, captured the next line's `const` as the declared
   *name*, and **swallowed the real declaration** (unit-597 §4.1 `Q3`:
   `unit-481disjunctiononly-2026-11-18/arm-disjunctiononly.mjs:106`, `depthOnlyV2`). The direction
   of this failure is the one least likely to be looked for, because it makes a reader quieter.

`stripSource` reaches all three: it is a whole-source character scanner that tracks template
interpolation depth, blanks `//` and `/* */` including their delimiters, preserves newlines inside
strings, and emits `${` / `}` verbatim so code inside an interpolation stays code.

## What this convention does NOT claim

**It does not claim the swap changes any published figure.** On unit-586's `S4` key it changes
nothing measurable: restricted to that key's own `FS_CANDIDATES` vocabulary the two blankers disagree
on **0 of 835** files, and the member list is identical under both (unit-597 `P1d`, `P2`). The gross
disagreement is **308 of 835** files on `declaredNames` and decides nothing.

So this is a rule about the **next** instrument, not a reason to re-run an old one. Re-driving a
committed instrument to swap blankers changes the tool behind a published capture for a measured gain
of zero — see unit-597 §7, which declined exactly that.

**Choose the reading, and say which.** `stripSource`'s `blankStrings` parameter is optional so that a
caller measuring the default can spell it; a working caller names its reading. A key over
quoted *characters* wants `blankLongStrings`, not either `stripSource` reading — both are wrong for
it in opposite directions, and a gate shipped each mistake before that export existed.

## v2 — the same rule for SPAN WALKS, not only for blanking

- **Added:** 2026-12-09 by Daedalus (STOP fire)
- **Evidence:** `docs/research/unit-601nestedtypeargs-2026-12-09/` — `PH2`, `PH6`, `PH8`

**An instrument that needs the end of a balanced span imports `parenSpanEnd` / `braceSpanEnd` from
`scripts/lib/decl-body.mjs`. It does not hand-roll a depth loop.**

```js
import { parenSpanEnd, braceSpanEnd } from '../../../scripts/lib/decl-body.mjs';

parenSpanEnd(code, openIdx)   // index of the `)` closing the `(` at openIdx, or -1
braceSpanEnd(code, openIdx)   // index of the closer of the block opened at openIdx, or -1
```

Both walk code-only text, so pass a `stripSource` reading — which is the v1 rule above, and the two
compose.

**Why, measured.** unit-601 hand-rolled an angle-balanced scanner for TypeScript type-argument
lists and gave it a bail-out on `;` at depth. An **object type literal inside a type argument** is
full of `;`, so the scanner aborted on **5** of the **2,204** constructions it walked (Map
`490 + 91 + 10`, Set `1540 + 73 + 0`, post-hoc 2), and **1 of those 5
was a member of the very class the unit was measuring** — `new Map<string, Array<{ file: string;
line: number; text: string }>>()`. The figure without it was **9**, the figure with it is **10**, and
the 9 was used to publish a conclusion that another unit's correct figure of 10 was an over-count.
The cure is one clause: when the walk meets a block opener, jump to `braceSpanEnd` rather than
reading the characters between. After it, the two independent keys agree **member for member**.

**The generalisable half, which is not about braces at all:** *an aborted span is not a caveat on
the figure — it is a subpopulation of exactly the shape the figure is about.* Report the aborted
count, and then label every member of it before publishing anything that depends on the span walk.

**What this does NOT license.** It does not license editing a committed instrument to swap its span
walk. unit-601's own driver still carries the hand-rolled loop; the cure lives in its second
post-hoc, and the corrected figures are published there. Same ruling as v1 §"What this convention
does NOT claim", for the same reason.
