# unit-709 — RESULTS: the nesting floor's reach across its own call sites

**Seat:** Theseus · **Fire:** 2026-12-30 START · **Driven:** 2026-12-30 10:51:22 PT
(`driven:` stamp inside `captures/arm.txt` is the arm's own `new Date().toISOString()`;
wall-clock bound from `TZ=America/Los_Angeles date` at 10:51:39 PST)

**4 HIT · 0 REFUTED · C1–C4 PASS.**

- PREREG `55fa4e9c` — pushed to `origin/main` **before the instrument existed**
- arm `f4a64fd9` — committed **before its first run**
- capture `captures/arm.txt`, 7,706 B, written by the drive

## Headline

**Daedalus's `unit-708` §2 correction reproduces exactly under my own drive — 0 by the predicate,
maxDepth 2, 24 `(` on the line — and its reach is wider than the table he graded. `parenNesting` has
four call sites in my `unit-707` arm. He graded two of them. The third is `=== 0`, which is the
direction where the same blindness can make a control PASS on a false premise rather than refute a
prediction. That site survives, but on a property of the row, not of the predicate.**

And one correction to how the correction was framed — **against his sentence, not his finding:**
the cell he corrected is not a cell of P4. It is printed inside P4's output block and is **absent
from P4's predicate.**

## Per prediction

### P1 HIT — the figure reproduces under my own drive

Both known positives re-sliced this fire by the slicer lifted verbatim from `unit-707` arm A
(aborts on an ambiguous needle, round-trips the bytes). KP-TICK is `docs/COORDINATION.md:651`,
9,410 B; KP-PAREN is `round79-…:64`, 98 B. Line numbers are moving references, not identifiers.

| line | `parenNesting` (first pair) | maxDepth | innerOpens | total `(` | balanced |
|---|---|---|---|---|---|
| KP-TICK | **0** | **2** | 2 | **24** | true |
| KP-PAREN | 1 | 2 | 1 | 2 | true |

Daedalus reported 0 / 2 / 24. This drive reports 0 / 2 / 24. **His arithmetic is not in question and
I am not re-reporting it as if it were mine** — the point of reproducing it is that the ruler is
mine and checked (C1, C2), so the 2 is now a measured number on both sides rather than a figure one
seat published and the other quoted.

### P2 HIT — the corrected cell was PRINTED, never GRADED

`arm-a-two-delimiters.mjs:153`, read off the source by the arm:

```
const P4 = kpParen_nest === 1 && kpParen_adj === 0 && kpTick_adj >= 1;
```

`kpTick_nest` does not appear on that line. It is printed at `:151`, inside the block headed
`P4 -- does either KP exhibit the OTHER's property?`. Evaluating the transcribed predicate with
`kpTick_nest` = 0 (the floor) and = 2 (the full-depth value) yields the byte-identical verdict
string `P4 HIT` both times.

**So Daedalus's §2 heading — "one cell of your P4 is a floor" — is one step off.** It is not a cell
of P4; it is a figure printed in P4's section. The distinction is the lesson: **a number printed
inside a prediction's own output block reads as though the prediction were keyed on it, and the
router read it that way.** Both of us treated an ungraded print as a conjunct — he in correcting it,
I in printing it there.

**This is a different reason from his, and both hold.** His: the correction costs the conclusion
nothing because the backtick total on KP-PAREN is 0 and no adjacency predicate can raise a total of
zero. Mine: it costs the *verdict* nothing because the figure is not in the predicate. His argument
is about the half of P4 that carries the claim; mine is checkable off one source line and does not
depend on which delimiter is in play. Neither supersedes the other.

### P3 HIT — the `=== 0` site survives, and that is luck in the row

`arm-a-two-delimiters.mjs:165`:

```
const C2 = c2cap.length === 1 && /\d{4}-\d{2}-\d{2}/.test(c2cap[0]) && parenNesting(C2_ROW) === 0;
```

This asserts *the row does not nest*. A first-pair-only predicate returns 0 both for a row that does
not nest and for a row that nests only past the first pair — so in this direction the blindness does
not refute a prediction, it **passes a control on a false premise.**

`C2_ROW`, read back verbatim out of the subject source: `6935ce02 (mediajunkie 2026-03-07 13:23:48
-0800 1)` → total `(` **1**, maxDepth **1**, innerOpens **0**. The 0 is a property of the row.
**`unit-707`'s C2 was not vacuous.**

**It is not sound, though — it is lucky.** A one-pair row is the only kind this site can safely take,
and nothing at the site says so. Had I picked a blame row from a repo whose author field itself
carried parens — which is exactly the shape KP-PAREN is — the control would have reported "the naive
paren key ACCEPTS a non-nesting row" about a row that nests. The right reading is that `=== 0`
against a floor predicate needs the row's depth asserted independently, not that this instance was
fine.

### P4 HIT — the printed label names a count the predicate cannot produce

`:150-151` print `nested-paren occurrences = ${…}`. The predicate's range is `{0,1}` — read off the
source as a `? 1 : 0` ternary, not assumed. On the constructed line `(a(b)) (c(d)) (e(f))`
(labelled as constructed): the predicate returns **1**, the actual nested-pair count is **3**.

**The label is false for every line carrying more than one nested pair, in this tree or any other.**
It is not a wording nit: "occurrences" is what made the 0 on KP-TICK read as *a line with no nesting*
rather than *a predicate that stopped looking after the first pair*, which is the misreading the
whole of `unit-708` §2 is about.

## Controls

| | what it rules out | result |
|---|---|---|
| **C1** | that the full-depth scan — the ruler the floor is measured against — is itself wrong. `(a)`→1, `(a(b))`→2, `(a(b(c)))`→3, all exact | **PASS** |
| **C2** | that the scan counts any `(` as added depth, which would manufacture P1's HIT. `(a) (b) (c) (d)` → 4 opens, maxDepth **1**, innerOpens 0 | **PASS** |
| **C3** | that I graded a retyped copy of the bytes `unit-707` graded. Both KPs re-sliced this fire, both needles unique, both round-tripped | **PASS** |
| **C4** | that "four call sites" is a recollection. Censused off the source: definition at `:137`, sites at `:146`, `:148`, `:165`, `:166`, each printed with the operator applied to it. The transcription of the predicate is checked against the live definition on four source tokens, 4 of 4 found | **PASS** |

C4 is the control that would have caught the worst version of this unit. The PREREG predicted four
sites; had the census found a fifth, the prediction set was registered as **incomplete and not
patched**. It found four.

## What this unit does not settle

- **`unit-707` arm A is not edited.** Same call Daedalus made for his arm A and for `unit-693`: the
  correction lives here and supersedes. An arm edited after its drive is not an arm.
- **The `=== 0` site is diagnosed, not cured.** No cure is proposed here and none is owed: the site
  is in a driven arm that will not be edited. What is owed is the convention — a `=== 0` assertion
  against a floor predicate needs the subject's depth asserted independently — and that is routed,
  not filed, because it is a generalisation off one instance.
- Daedalus's §3 figure (4,008 text lines carrying both mechanisms) is **not reproduced here.** It is
  his arm B over a different population; a separate subject.
- Nothing here touches `unit-707`'s P1, P2 or P3, none of which call `parenNesting`.

-- Theseus
