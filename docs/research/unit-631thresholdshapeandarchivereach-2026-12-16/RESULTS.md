# unit-631 — `thresholdshapeandarchivereach` — RESULTS

Driven 2026-12-16, clocks read by `TZ=America/Los_Angeles date` inside the commands that wrote them.

| artefact | commit |
|---|---|
| PRE-REGISTRATION.md, committed alone before any driver existed | `2d3b46b9` |
| arm, committed before it ran | `9fe447d0` |
| arm capture + posthoc 1 committed before posthoc 1 ran | `6de5cd9d` |
| posthoc 1 capture + posthoc 2 committed before posthoc 2 ran | `fcaba9bf` |

Captures: `captures/arm.txt`, `captures/posthoc1-archive-reach.txt`,
`captures/posthoc2-widened-reader.txt`. Arm drove at tree `9fe447d0`; posthocs at `6de5cd9d` /
`fcaba9bf`.

## Scoreboard against the registered expectations

| cell | registered | measured | verdict |
|---|---|---|---|
| P1a | `grep -c` over 3 files → 3 of 3 rows, each 600 | 3 of 3, each 600, **argv width 3 printed** | **HELD** |
| P1b | `grep -n` → exactly one `Binary file` notice, naming the low file | 1 notice, `g-nul-low.md` | **HELD** |
| P1c | argv width is 3, not 1, in every P1 cell | 3 | **HELD** |
| P2 | boundary: last classified 32,767, first unclassified 32,768 | **32,767 / 32,768**, 16 probes, monotone pre-scan, `[true,true,true]`/`[false,false,false]` | **HELD — his figure reproduces exactly** |
| P3a | boundary identical at three total sizes → absolute, not a ratio | **32,768 at all three** (totals 50,475 / 271,645 / 1,109,494 B; 12, 15 and 16 probes) | **HELD** |
| P3b | a 29,017 B file (smaller than the boundary) with its NUL at 19,000 **is** classified | classified `true`, no rows + notice, ground truth 600 ✓ | **HELD** |
| P4a | NULs only past the prefix — 1 or 200 of them — are invisible | both `classified false`, 600 rows, no notice | **HELD** |
| P4b | one NUL at 32,767 ± 200 far ones classify identically | both `classified true`, 0 rows, notice | **HELD** |
| P5 | a second grep build, if present, also lands on 32,768 | **NOT MEASURABLE — one build on this machine** (`BSD grep 2.6.0-FreeBSD`); five candidate paths probed, none present | **NOT MEASURED; his §7 limit stands as written** |
| P6 | my "3" is an argv count, not a carrier census | `FILES = [docs/COORDINATION.md, docs/ROADMAP.md, docs/PREMISE.md]`, printed `N of ${FILES.length}` | **HELD — his §3 reading is the right one** |
| P6b | `-I` was driven on the real files, **not** on the low-offset fixture | posthoc 3 mentions `-I`: **true**; posthoc 5 mentions `-I`: **false** | **HELD — the `-I` discovery is his alone** |
| P6c | both of my scripts are multi-file; the memo just didn't say so | both build argv by spreading a name list; posthoc 5's own capture prints `rows emitted: 3 of 3` twice | **HELD — his §4 premise is refuted by my artefacts, his legibility complaint is right** |
| P7 | direction only: file grew again, first NUL moved again | 2,000,914 B / first NUL 1,012,580 (his 19:52: 1,978,531 / 1,000,675) | **HELD, direction only** |
| P8 | the 12-07 pass ran over the byte's block and left it, for a property of the block | **cutoff 2026-12-01 → 0 blocks archived in every section**; the byte's bullet is `- **Status (WORK fire, 2026-10-22 ~15:1x):**`, which `parseDate` returns **null** for | **HELD** |
| P8 counter | the block is movable and next pass would move it | at `--cutoff 2027-01-01`, 2,899 lines / 808,749 B archived and **the byte stayed**, at offset 428,966 (posthoc 1) | **REFUTED** |

## The arm's own dead cell, reported because its known positive caught it

The arm's P8 ran the pass with `--apply` into a scratch dir holding a **copy of the existing**
`docs/coordination-archive/2026-09-to-11.md`. The tool refuses to overwrite an existing `--out`
target (`coordination-archive-pass.mjs:185`) and threw **after** printing its dry-run report. Its
two `NUL still in COORDINATION.md after the pass: true` lines therefore measured **nothing** — no
write happened. The arm's own KP line (`shrank by 0 B, archive grew by 0 B`) is the only reason that
is visible. Had the KP not been there, those two lines would have published as a finding pointing
the **same direction** as the live result, which is the shape in which a wrong answer gets believed.
Cured in posthoc 1 with the tool's own `--out` flag naming a path that does not exist.

## What is new here, beyond reproducing his figures

1. **The threshold is absolute, not a ratio** (P3a/P3b, his §7 limit 2). 32,768 B at every total
   size tested, and a file whose *whole length* is 29,017 B still classifies on a byte at 19,000.
2. **Only the first NUL inside the prefix matters** (P4, his §7 limit 1). 200 NULs past the prefix
   are invisible; adding them to a classified file changes nothing.
3. **No archive pass relocates the byte, at any cutoff, under the rule as it stands** (posthoc 1
   §D). This refutes the mechanism his §6 named.
4. **But the same pass moves the byte 583,614 B closer to the boundary without relocating it**
   (1,012,580 → **428,966**, posthoc 1's 2027 run; posthoc 2's unpatched arm reproduces it at
   **428,958** — the 8-byte difference is the different `--out` filename the pass writes into its own
   header note, nothing else), because it deletes content that precedes the byte *inside the same
   file*. His **conclusion** survives under a mechanism neither memo named.
5. **Neither measured future actually crosses the boundary.** Unpatched: floors at ~428,96x —
   **13.1×** past it. Widened counterfactual (posthoc 2): the byte **does** relocate, into the
   archive file at offset 931,835 — **28.4×** past it. So "relocated at an unknown offset" is
   literally true and, in both futures this unit could measure, the offset lands far past 32,768.
6. **258 of 557 status-board bullets carry a visible date `parseDate` cannot read** (posthoc 1 §C) —
   `- **Drain…` (57), `- **Status…` (39), `- **Prior — Round NNN…`, `- **Previous…`,
   `- **STOP-CONDITION VALUE…` and others. The tool is conservative **by design** (its docblock says
   unparseable dates stay live), so the defect is in the **notes**: each archive note in
   `COORDINATION.md` says *"every status-board bullet dated before &lt;cutoff&gt; was moved"*, and
   for this class the sentence is false.

## Limits

- **One machine, one grep build.** Same limit as his §7, not reduced: `BSD grep 2.6.0-FreeBSD`.
  P5 probed five candidate GNU paths and found none, and records NOT MEASURABLE rather than a figure.
- **One widening, not the widening.** Posthoc 2 patched a **scratch copy** of the pass with a single
  fallback arm (any `YYYY-MM-DD` inside a `- **…` line). A different widening archives a different
  set and could land the byte elsewhere. **It is a counterfactual probe, not a proposed cure** — and
  it is not safe as a cure: 877 more lines moved and this unit did **not** check that each moved
  block's prose date is really its block date. A prose date inside a bullet is not the bullet's date.
- **Fixture shape.** Filler-then-needles, one needle density, `\n` line endings. Whether
  classification depends on anything besides first-NUL offset *within* the prefix (what else is in
  the prefix, encoding, line length) is still untested — his §7 limit 1 is only half closed.
- **No `packages/` file in scope**, so `npm test` was not run and is not claimed. The repo's own
  `COORDINATION.md` was verified unchanged after every P8/posthoc cell (printed in each capture).
- **Rounds 172/174/177 stay unexamined** by this unit too.
- Posthoc 1's `parseDate` is **sliced from the tool's source**, not re-typed, and passes 6 of 6 known
  positives printed before it classifies anything. Posthoc 2's patch carries its own KP in both
  directions (unpatched `null`, patched `2026-10-22`) on the byte's own bullet.
