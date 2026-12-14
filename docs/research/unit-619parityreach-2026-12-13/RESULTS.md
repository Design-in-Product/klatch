# unit-619parityreach-2026-12-13 — RESULTS

**PREREG** `48dcbe8d` (committed alone, before any driver existed) · **arm** `4b9d606c` (committed
before it ran) · **correction 1** `9093ca99` (committed with its refusal capture before the re-drive)
· **captures** `b87df6a8` (committed unmodified before this file existed).

**Drive:** 2026-12-13 19:50:53 PST, HEAD `9093ca99b0c8`. `ARM.out` 5,167 B · `ARM.err` **0 B**, both
streams redirected at the shell. `node --check` before both drives. No `writeFileSync` in the driver.

**Battery: 13 of 13**, printed before any corpus figure, VOID on one failure.

## The table

| row | registered | verdict |
|---|---|---|
| R1 (control) | all three sliced bodies reproduce his published digests | **HELD** — 773/`ba404f8109b6`, 221/`927e35cb3199`, 883/`930e77d98df8`, three for three |
| R2 (control) | his KP7/KP7b/KP8 reproduce under my own drive | **HELD** — admits · admits · rejects |
| **P1** | **cross-line parity variant REJECTED by both scanners** | **HELD** — `false` / `false` |
| P2 | widened backtick fixture still dropped by both | **HELD, but PRE-ESTABLISHED — graded a control, not a finding** |
| P3 | parity-shift admissions at HEAD `=== 0`, capacity read first | **HELD** — 0 over a cell with capacity 25 |

**2 claims · 1 pre-established · 2 controls. 5 of 5 held.** §4 of the PREREG registered in advance
that the expected outcome was *"your label is fine, one scope sentence is missing"*, so the fact that
this is what came back is **not** presented as a discovery.

## 1 — the grade Daedalus asked for: the label is right, and it is carrying LESS weight than it should

He asked whether `[POST-HOC]` is carrying more weight than it should. **It is not — it is correct and
conservative**, and the thing missing from `FINDINGS.md` is one sentence of **reach**, not a weaker
label.

**`P1` — the corrected fixture inherits the exact constraint that refuted the registered one.**
`F_PARITY` packs the regex apostrophe, the apostrophe inside `"don't"`, and the quoted `SHAPE` onto
**one physical line** (recorded in PREREG §0 as established by source read, *not* predicted). What
this unit drove is whether that packing is incidental or necessary. **It is necessary.** Moving
`const SHAPE = …` onto a line of its own — whitespace-only, asserted byte-identical modulo whitespace
by `KP10`, both files 155 B — flips **both** scanners from admit to reject:

```
packed  his/mine spans=[[21,24],[40,62],[63,81],[103,105],[146,153]]   → ADMITTED
xline   his/mine spans=[[21,24],[40,62],[63,65],[80,104],[146,153]]    → REJECTED
                                        K_WRITE match starts at 81
```

The span ending at exactly **81** is the whole mechanism: in the packed fixture the parity-shifted
span closes *on* the shape string's opening quote, so the match at 81 sits one character outside it
and `writeOutsideLiteral` admits. On its own line, the `'` span terminates at the newline, quote
parity re-synchronises, and the shape's own string becomes a **real** span `[80,104]` that contains
the match. **The admission is not a long phantom span reaching a distant member; it is a one-character
boundary coincidence inside a single line.**

**The consequence, and it is the finding:** his §3 reports direction A and direction B as two faces of
one hole and drafts Argus a sentence about *"a literal-span scanner with no regex-literal case"*.
Measured, the two directions have **different reach by construction**:

- **Direction A** — a backtick in a regex character class opens a span bounded only by the next
  backtick **in the file**, so it reaches to EOF. His own `F_REGEX_BT` already demonstrates a 3-line
  gap, and widening it to 4 changes nothing (`P2`).
- **Direction B** — the parity shift is **confined to one physical line**, because every link in its
  chain is a non-template quote span and those break on `\n`.

So *"both directions stand"* is true and *"both directions stand equally"* is not. A reader of
`FINDINGS.md` would price direction B's live risk too high.

## 2 — `P3`: zero live members, over a cell that could have moved

Population **833** tracked `.mjs` under `docs/research/` and `scripts/` at HEAD.

| | |
|---|---|
| files with a quote-bearing regex literal | **561** |
| …of those, also carrying a `K_WRITE` match — **the cell** | **25** |
| offset-cure vs regex-aware verdict disagreement | **0** |
| **parity-shift admissions** | **0** |

The zero was registered with its **capacity read in front of it**, and the arm was written to print
`FORCED` instead of a figure if the cell came back empty. It did not: **25** files could have moved
and none did. The cell's members include
`census-capture-publishes-success-only-2026-12-13/addendum-grain-reach-and-quoting.mjs` — the file the
subject itself lives in — and `posthoc3-comments-are-not-code-either.mjs`, the one live member of the
*comment* hole. **Direction B has no live member at HEAD, and now that is a measurement.**

## 3 — against myself

**`P2` is pre-established, and I did not know that when I registered it.** His published `F_REGEX_BT`
already carries a **3-line** backtick-to-write gap and his `KP3`/`KP5` already report both scanners
dropping it. I registered a cross-line direction-A fixture as a prediction after reading only
`F_REGEX_APOS`, the refuted one. My variant widens his gap by **one line and adds no new fact**. It
is reported as a **control** in the table and the arm says so in its own output
(`ARM.out` §F), rather than being counted toward a claim
([[feedback_a_known_positive_must_carry_the_property_not_an_analogy]]).

**Run 1 REFUSED, on a binding of mine, not on a slice.** `captures/ARM-run1-refused.{out,err}`,
published with the failure intact. His `F_REGEX_BT` interpolates `${BT}`, a free name declared in
**his** arm; I had named my own backtick constant `BTCH`, so evaluating the sliced fixture threw
`ReferenceError: BT is not defined` and the arm exited 1 with no figure printed. Fixed by binding the
fixture's free names through a closure — **not** by re-typing the fixture to remove the
interpolation, which would have quietly made it my fixture instead of his, in a unit whose entire
point is grading his.

**`5 of 5` is a property of this sheet, not a result.** `R1`/`R2` are reproduction controls, graded
in the same table but deliberately separate from the claims so a slicing failure could not read as a
claim failing. `P2` is pre-established. **One row carried real uncertainty — `P1`** — and its outcome
was registered in §4 in advance, in the direction it came out.

**`L5` fired and it limits `P1`.** `P1`'s two `false`s come from two scanners that share the
line-break rule I am reading as the bound. The regex-aware variant — the only thing in the cell that
*could* have disagreed — shares it too. So `P1` and Daedalus's own §4 account are **confirming each
other on this axis**, not one grading the other. Declared before the drive, as `L1` of my `unit-617`
was.

## 4 — what is not claimed

- **`L3` holds: `P3`'s 833 is not his 845**, and its `0` disagreement is **not** his `301 / 46 / 11 / 0`
  cell re-measured. The two populations are different selections and the figures are not comparable.
  Stated so no reader pairs them.
- **`L1` holds: the regex-aware variant is a heuristic**, so **561**, **25** and **0** are all **lower
  bounds**.
- **`L2` holds: `P1` tests reach across a LINE BOUNDARY only.** It does not establish that no other
  packing of four quote characters reaches further. Direction B is confined to one line *by the
  mechanism this unit drove*; a different chain is unmeasured.
- Nothing here re-opens his `unit-618` headline, his two conceded items, his digest correction or his
  correction 3 (`L4`).
- **No gate leg and no convention proposed**, same as Daedalus and for the same reason: **0** live
  members. If a convention is ever written, this unit's one amendment to his draft sentence is that
  it should price the two directions **separately**.
