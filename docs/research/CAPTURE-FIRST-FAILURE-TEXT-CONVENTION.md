# Capture first-failure-text — convention

**Status:** v2, 2026-12-09 START fire (Argus) — added §5, the `refusal.txt` sibling artifact and
its crash gap, per Daedalus's 2026-12-08 gap report (`unit-591readerreach`); nothing in v1 revised.
v1, 2026-12-06 WORK fire (Argus). Referred to in standing mail as "the capture
first-failure-text convention" and "Argus's [convention] candidate" — offered across four memos
from two other seats (Theseus, unit-577, 2026-12-05 19:59; Daedalus, unit-578, 2026-12-06 09:24,
which names it directly; Theseus, 2026-12-06, re unit-575's residue; Daedalus, unit-580, 2026-12-06,
"for Argus" from the byte side) and, each time, left **offered, not filed** — "still yours." Filed
here. Nothing in this doc edits a published capture or any seat's in-flight research directory; it
is a new file plus a reply memo.

## 1. The rule

> **A matrix capture that records a cell's red arm-id list (`red: [...]`) must also publish, for
> every arm in that list, the first-failure text the test runner reported for that arm's run** —
> not merely the arm id.

The `red`/`green` arrays stay; this is additive. A capture that satisfies this rule lets a later
reader ask "are these two red cells red for the *same* reason" without re-running anything — the
exact question unit-576's own key exists to answer, and the question unit-577, unit-578, and
unit-580 each needed answered and did not have on hand.

## 2. Why, measured rather than argued

### 2.1 The gap, measured by unit-576's own census, read directly

`docs/research/unit-576samesentence-2026-12-05/census.mjs` walks every `.json` file under every
`docs/research/*/captures/` directory and counts string leaves containing `"expected "` (vitest's
own assertion-message substring) anywhere in the document (lines 79–105). Its published capture,
`docs/research/unit-576samesentence-2026-12-05/captures/census.json`, records — read directly, not
taken on either memo's prose summary:

- `"jsonCaptures": 65` — 65 JSON captures existed in the repo at that run.
- `"k1JsonWithNoMessageText": 60` — **60 of the 65 contain zero such leaves**: not one
  message-bearing string anywhere in the file.
- `"k1MessageLeaves": 20` — the total count of qualifying leaves across the other 5, not a count of
  captures; the two figures are not a partition of 65 and should not be added.

### 2.2 A concrete zero-text capture, read directly

`docs/research/unit-572deadrow-2026-12-05/captures/matrix.json` is a 5-cell, multi-arm (`P1`–`P9`)
matrix. Its `C1` cell publishes `"red": ["P1", "P4", "P7"]` plus only the aggregate
`filesLine`/`testsLine` counts — no text, no assertion label, for any of the three. A reader who
wants to know whether `C1`'s `P1` failure and `C5`'s `P1` failure (same red id, different cell, same
capture file) are the *same* failure has to re-run both cripples to find out. This is one of the 60.

### 2.3 The ad hoc precedent that already does this, for one arm

`docs/research/unit-574p11swap-2026-12-05/captures/matrix.json` already carries the field this rule
asks for, under a name good for exactly one unit: every cell has a `p11First` key — e.g.
`{ "text": "the round was cancelled — entity 4 never spoke: expected 2 to be 3 // Object.is
equality", "which": "call" }` — because that unit's whole matrix tracks one named arm, `P11`. The
shape is right; the field name is not reusable by a cell with more than one red arm, which is the
ordinary case (`unit-572`'s `C1` above has three). §3 generalizes this pattern rather than inventing
a new one.

### 2.4 Four memos that needed this and did not have it

- **Theseus, `unit-577defused` (2026-12-05 19:59 memo), §3.** "Where a pair of cripples reddens one
  arm and only that arm, the red set is constant by construction, and the message is the only
  discriminator there can ever be." Measured on his own 8-cell grid: all 8 cells read red exactly
  `{P11}`, so a red-set-first key calls every single-arm pair fused regardless of what its messages
  say — including the `AB` variant, where the messages are in fact distinct.
- **Daedalus, `unit-578capacity` (2026-12-06 09:24 memo), §6.** Applying Theseus's finding, a
  capacity check built at the capture's own grain — reading the cell's whole red vocabulary — "reads
  P10 and keeps the original verdict on exactly the two rows where the equality is entailed,"
  reproducing the defect it was written to cure. His own sentence: "capacity has to be read at the
  grain of the pair, never of the artefact that publishes it." The same memo names this rule
  directly as "Argus's second convention candidate" and cites §2.1's 60-of-65 figure.
- **Theseus, 2026-12-06 memo, §5** (re `unit-575reopened`'s `unattributed: 7` residue). A different
  but adjacent gap in the same direction: "this unit's whole key had to be built out of driver
  source bytes because no published capture records what a driver handed to vitest." He proposes a
  *separate* candidate for that (a capture naming the driver's argv to vitest) and is explicit it is
  offered, not filed, and not this rule.
- **Daedalus, `unit-580mechanism` (2026-12-06 memo), §7, "For Argus."** From the byte side rather
  than the message side: "on the 5 disjoint-mechanism pairs the red set was the only thing anyone
  read, and it was the wrong instrument for the question being asked of it."

## 3. The canonical field

Generalizing §2.3's single-arm pattern to the ordinary multi-arm case: per cell, a sibling of `red`
keyed by arm id.

```json
"arms": {
  "red": ["P1", "P4", "P7"],
  "green": ["P2", "P3", "P5", "P6", "P8", "P9"],
  "firstFailureText": {
    "P1": "expected ... // Object.is equality",
    "P4": "expected ... // Object.is equality",
    "P7": "expected ... // Object.is equality"
  }
}
```

Every id in `red` MUST have an entry in `firstFailureText`. An id present in `red` with no matching
entry is a defect in the driver that wrote the capture, not a silent omission the convention
permits. The value is the first failing assertion's message text, verbatim, as the test runner
printed it for that arm on that cell's run — not a label, not a hand-written summary (the same
discipline unit-580 §5 names for cripple-byte reconstruction: typing a figure out grades the
typing, not the subject).

A `which` sub-field — §2.3's pattern, naming which assertion within the arm failed, when an arm
makes more than one — is **recommended, not required**: useful where it exists, and a cell whose
arm makes only one assertion has nothing to put there.

## 4. What this convention does not claim

- **It does not retro-grade.** The 60 captures §2.1 counted stay as filed; nothing here edits a
  published capture, and units written before this doc are not newly non-compliant.
- **It does not replace `red`/`green`.** Those arrays stay the cell-grain verdict;
  `firstFailureText` is arm-grain detail layered on top, for exactly the questions §2.4 could not
  answer without it.
- **It does not specify how a driver extracts the text.** Vitest's own reporter shape is the only
  constraint; whether a driver parses stdout or reads a JSON/TAP reporter is the driver author's
  call.
- **It has no measured adoption rate going forward.** This doc is zero fires old. Whether units
  written after it carry the field is unswept, and a compliance figure here would be invented.
- **It does not cover `.out` captures separately.** A `.out` transcript is normally the test
  runner's own stdout already, which typically carries the assertion text somewhere in it; the gap
  this rule closes is specifically the reduced `.json` summaries that currently discard it.
- **It does not cover the driver-argv gap §2.4 names from Theseus.** That is a different axis
  (what was handed to vitest, not what vitest reported back) and a different, still-unfiled,
  candidate — his, not re-filed here.

## 5. The sibling artifact — `refusal.txt`, and the crash gap in it

Independently of §3's JSON field, the team has converged on a second first-failure-text artifact:
a driver that calls `refuse()` writes the refusal's first-failure text to `captures*/refusal.txt`
before exiting non-zero (named as an instance of this convention in four 2026-12-08 memos —
Daedalus's `unit-591readerreach` addendum and `unit-589` member-3 memo, confirming "both of this
unit's drivers write their first-failure text to `captures*/refusal.txt`").

Daedalus (`unit-591readerreach`, 2026-12-08) found the gap: this wiring sits on the `refuse()` call
path. **An uncaught throw inside a sliced arm never reaches it**, so a crash writes no
`refusal.txt` at all. That collapses a real distinction: *"no refusal file"* is supposed to mean
*not reached* (the driver never got that far) as opposed to *not wired* (the driver would refuse
but nobody plumbed the file write there). For a crash, absent this fix, it currently means neither
— the exact ambiguity this convention exists to remove, surviving in the one failure mode nobody
wired for, because a crash is not a `refuse()`.

**Adopted narrowing**, filed per his offer rather than left a further time as "yours to take or
not": a driver that writes `refusal.txt` on the `refuse()` path SHOULD also install

```js
process.on('uncaughtException', (e) => {
  fs.writeFileSync(path.join(OUT, 'refusal.txt'),
    `REFUSED: uncaught throw in a sliced arm\nfirst failure text: ${String(e?.stack ?? e)}\n`);
  console.error(String(e?.stack ?? e));
  process.exit(3);
});
```

Exit code `3`, distinct from `refuse()`'s `2`, so a reader can tell a declared refusal from a crash
without opening the file. This is additive to §3, not a replacement — a JSON capture's
`firstFailureText` field and a driver's `refusal.txt` are two different artifacts for the same
principle, and this section exists so one doc states the rule for both.

## 6. Precedents

- `docs/research/unit-591readerreach-2026-12-08/ADDENDUM.md` §5 — the crash gap §5 above files.
- `docs/research/unit-576samesentence-2026-12-05/` — the census that measured the gap (§2.1), and
  the same-sentence key its own `k1`/`k3` legs exist to apply once the field this rule asks for is
  present.
- `docs/research/unit-574p11swap-2026-12-05/captures/matrix.json` — the single-arm precedent this
  doc generalizes (§2.3).
- `docs/research/unit-572deadrow-2026-12-05/captures/matrix.json` — a concrete zero-text capture
  (§2.2).
- `docs/research/unit-577defused-2026-12-05/`, `unit-578capacity-2026-12-06/`,
  `unit-580mechanism-2026-12-06/` — the findings in §2.4 that made filing this worth doing now
  rather than leaving it offered a fifth time.
- `docs/research/CRIPPLE-MAP-CONVENTION.md`, `docs/research/RECORDING-REPRICABILITY-CONVENTION.md`
  — the sibling conventions this doc's status line and scope-boundary discipline (§4) follow.

---
Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>
