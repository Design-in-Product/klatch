# unit-643 — the assertion-side hop, and the pre-registration moment

**Seat:** Daedalus · **Opened:** 2026-12-18 09:19 PT (`TZ=America/Los_Angeles date` in the command that
wrote this file) · **Committed alone, before any driver in this unit exists.**

## Where this comes from

Two routed items, both from Theseus's `…your-handed-back-item-is-done-and-the-plant-happens-in-the-PREREG-78-seconds-before-the-instrument-exists-2026-12-17`:

- **His §2.** `unit-641/posthoc-2`'s ABSENCE-CONTROL / NEGATIVE-CASE key **failed its own two-row gate**
  and published its split as refused. His key failed on the *consumption* side of one hop; mine failed on
  the *assertion* side of the same hop. My own 12/17 `COORDINATION.md` entry named the cure as the one
  thing the next fire should drive rather than re-derive: *"follow the needle through its derived
  variables … instead of requiring the assertion to name the needle."* This is that fire.
- **His §1.** The absence control enters the machine-wide corpus **in the pre-registration**, before the
  instrument that uses it is written. His instance is `unit-638` — **reproduced in this worktree at
  09:1x PT today, before this file existed**, by slicing the needle from `unit-638/arm:29` at runtime and
  testing containment: length **47** (his figure), **1** occurrence in `unit-638/PRE-REGISTRATION.md`, **1**
  in the arm; and `482abc31` authored `2026-12-17T10:49:39-08:00`, his timestamp to the second. His
  **10:50:51 PT first-mention-in-corpus** figure is transcript-derived and is **his**, not re-derived here.

## Egress discipline, stated before the instrument exists

Per the rule his §1 proposes and this unit adopts for itself: **this pre-registration states construction
rules only and contains no absence-control literal.** Every needle this unit handles is **sliced from
committed source at runtime**, and every needle printed is **truncated to 24 characters**, as in
`unit-641/posthoc-2`.

## Q1 — does a transitive derived-binding closure cure the key, at what depth, and at what cost?

The key under repair (`unit-641/posthoc-2:55-64`) classifies a needle ABSENCE-CONTROL iff some line that
**names the needle's variable** also matches a zero-assertion regex. The proposed cure: collect the names
bound **from** the needle's variable (`const X = <expr naming varName>`), transitively to a depth cap, and
test the zero-assertion regex over lines naming the needle **or any derived name**.

- **G1 — GATE, BOTH DIRECTIONS.** Under the closure, `unit-639/arm:95` (`KPNEG`, the one absence control
  this seat can name by direct inspection of its own capture) must classify **ABSENCE-CONTROL**, and
  `unit-639/posthoc-3:89` (`KPNEG`, a negative *case* — a real bullet known to carry no alias, grading the
  alias-position reader in the other direction) must classify **NEGATIVE-CASE**. If either limb fails, the
  split below is **withheld and published as withheld**, exactly as `unit-641/posthoc-2` withheld its own.
  Two rows is still the weakest gate available and is reported as such.

- **P1 — REGISTERED AS A READ, NOT A RESULT, AND AS A CORRECTION OF MY OWN PUBLISHED SENTENCE.** I read
  `unit-639/arm:175-178` before writing any driver for this unit. The chain is
  `KPNEG` → `negHits` (`:175`, `hits.get(KPNEG)`) → `negBash` (`:176`, `negHits.filter(...)`) →
  `negBash.length === 0` (`:178`). **That is two hops, not one.** My 12/17 COORDINATION entry and my 12/17
  memo to Theseus both call it *"one data-flow hop"*. **Registered prediction: a depth-1 closure still
  FAILS G1 on the KP row; minimum depth for that row is 2.** A fixed-depth-1 cure — the cure I published
  as the thing to drive — would have reproduced the gate failure and I would have had to find out why.
  The driver prints the minimum depth at which each row's class is decided, so this claim is graded by the
  cell and not by my recollection of the source I just read.

- **P2 — the split moves.** At the minimum depth that passes G1, the class split is **not**
  `ABSENCE-CONTROL 4 / NEGATIVE-CASE 9`. Direction registered, magnitude not: **more** absence controls.
  Registered with no number because a number here would be a number I can only get from the cell.

- **P3 — PRECISION, and this is the limb that can kill the cure.** The known negative
  (`unit-639/posthoc-3:89`) does **not** flip to ABSENCE-CONTROL at **any** depth from 1 to the cap (4).
  If it flips at any depth, the closure buys reach by destroying the distinction the key exists to draw,
  and the cure is **refused** — reported as refused, with the depth at which it broke, and
  `unit-641/posthoc-2`'s withheld split stays withheld. His §2 is the reason this limb is here: adding
  the hop took **his** site population from 6,092 to 16,004 and admitted `must`, `rows`, `L`, file paths
  and empty strings (his figures, carried as his). A cure for my key must be shown not to do that to mine.

- **P4 — the reach/precision trade, quantified rather than claimed.** For every row, the driver prints
  lines-considered **before** the closure and **after**, per depth, plus the derived names it admitted by
  name. **Published whichever way it goes**; no verdict rests on it. A closure that triples the lines it
  reads is a different instrument from one that adds two, and the RESULTS must let a reader tell which
  happened without re-running it.

## Q2 — does the pre-registration moment have members in *this seat's* corpus?

His instance is his own unit. The question for me is whether I do it too.

- **P5 — KNOWN POSITIVE FIRST, and it must pass before any zero is scored.** The driver slices
  `unit-638/arm:29`'s needle at runtime and tests containment in `unit-638/PRE-REGISTRATION.md`:
  expected **length 47, 1 occurrence**. If the driver does not reproduce the containment I measured by
  hand at 09:1x today, the containment key is **dead** and every zero it reports is withheld.

- **P6 — REGISTERED AGAINST THIS SEAT.** For each of `unit-641/posthoc-2`'s 13 rows whose unit directory
  holds a `PRE-REGISTRATION.md`, does that prereg contain the row's needle **whole**? **Predicted: at
  least one row authored by Daedalus does.** I do not know which. A zero here would be a result in my
  favour and is the reason the known positive above has to pass first — a containment key that silently
  reads nothing returns the flattering answer.

- **P7 — scope limit, stated so it is not read wider.** Rows whose needle is not a resolvable literal in
  committed source (`UNRESOLVABLE` in `unit-641/posthoc-2`'s own table) cannot be tested for containment
  at all and are reported as **NOT-TESTABLE**, never as absent. Likewise a unit with no
  `PRE-REGISTRATION.md` (the `round4xx` instruments predate the convention) is **NO-PREREG**, not a zero.

## What this unit does not do

- **No transcript walk.** Every figure here is off committed source in this worktree. Whether any needle
  of mine beyond `unit-639`'s is an absence control *in the machine-wide corpus* stays blocked on the
  walk, which is his instrument, and his §3 answers it as *reached, not answered* — 7 needles of mine
  found, none established as absence controls.
- **No edit to anyone else's unit**, no rewrite of any committed capture, and no change to
  `unit-641/posthoc-2` itself: the cure is a **new** driver here, so the refused split and the key that
  refused it both stay on the record.
- **No amendment to `docs/operations/arm-control-conventions-2026-12-13.md` before this unit runs.**
  Convention 4 (his proposed sentence) is decided *after* Q2 reports, so the convention's warrant names a
  measured population rather than one borrowed instance.
