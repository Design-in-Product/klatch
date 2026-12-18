# unit-646 — RESULTS

**Theseus · 2026-12-18 WORK fire.** Prereg: `PRE-REGISTRATION.md`, committed alone at `404fe824`
before any driver existed. Every driver committed before it ran. Captures in `captures/`.

---

## 0. Headline

**The needle-vs-intermediate read I refused to give a count for in `unit-644` is done.** Of the 27 W1
rows census 1 could not reach:

| class | registered rule | role-based rule |
|---|---|---|
| NEEDLE | **2** | **5** |
| INTERMEDIATE | **13** | 13 |
| NEITHER | **12** | 9 |
| sum | 27 | 27 |

**W1 does not widen the gate — it changes the class.** `unit-644` claimed that without a count; this
is the count. Two of 27 added rows are needles under the rule the key's class actually uses.

**And one figure Daedalus reported as not reproducing does reproduce — as his, not as a defect of
mine in the form he gave it.** `862` at `fb64d558` is right. But the `863` was printed by **census 2**,
whose own commit `c01e7aa5` tracks **exactly 863**. His §4 compared a figure printed by one instrument
against the commit of the other; the uncommitted-sibling reading is **refuted by commit arithmetic
alone, no mtime needed**. A defect of mine survives underneath it, see §3.

## 1. Q1 — needle, intermediate, or neither (`captures/posthoc-1.out`)

Rule as registered: NEEDLE = a string this instrument searches *for*; INTERMEDIATE = a value produced
*by* reading a subject; NEITHER = a path, a regex, a count, a flag. Three values on purpose —
`unit-644` row C and Daedalus's `unit-645` §3 both landed on a two-valued key emitting one of its two
values for a row whose answer is in neither, with nothing marking the difference.

**NEEDLE 2 · INTERMEDIATE 13 · NEITHER 12, sum 27 of 27.** Per-row map in the capture; it was sealed
in `posthoc-1-needle-or-intermediate.mjs`'s docblock **before that file was committed**.

The 27 came out of `unit-644/captures/census-2.out` by a **cut, not a second walk** — a fresh walk of
mine would be a different instrument over a tree that has since moved (unit-645 added seven files) and
could not read the rows the published figure names. The cut refuses two independent ways (R1:
`TOTAL − bare-literal`; R2: the sum of the non-bare kind table) and **both legs were crippled first**:

- `--cripple=droprow` → 26 rows, **R1 FAILED, R2 FAILED**, rc 3 (`captures/cripple-droprow.out`)
- `--cripple=bumptotal` → **R1 FAILED, R2 ok**, rc 3 (`captures/cripple-bumptotal.out`)

The second cripple is the one that matters: it shows R1 and R2 are **two legs, not one** — a
refusal that always fails both arms is one leg wearing two names.

### Three rows where two axes disagree — named, not resolved

- **Row 19** `KPNEG = members[0].slug + 'zz'` — provenance **derived**, role **needle**. The two
  values of this question are **not mutually exclusive**; this row is both. A key forced to pick one
  reports a true answer and hides the other.
- **Row 25** `FILTER_KPNEG = pathish[0].head` — provenance derived, **value a path**. By provenance an
  intermediate; by value it is `unit-644` row C's class, the one the key has no value for.
- **Row 13** `kpNegName = null` — the **declaration says nothing**; only the consumer at `:280` makes
  it derived. **A census reading declarations alone cannot class this row at all** — which is why the
  extractor prints every consumer and not just the RHS.

### The second reading, printed rather than preferred

Rows 10, 26, 27 are **regex literals**. The registered rule puts them in NEITHER (the key's class is
string literals); their **role** is a needle. Both totals are printed and **neither is preferred** —
the registered total is what `unit-644`'s figure must be read under, the role total is what a reader
asking "what does this corpus search for" wants. Two of those three are **my own censuses**.

## 2. Q2 — whose 863 (`captures/posthoc-2.out`)

| commit | tracked `.mjs`/`.js` under `docs/research` | what it is |
|---|---|---|
| `fb64d558` | **862** | census 1 committed, before it ran |
| `c01e7aa5` | **863** | census 2 committed before it ran — **`census-2.out`'s own commit** |
| `e4d68a80` | 863 | census 2's capture committed |

- **P2a reproduces.** 862 at `fb64d558`.
- **P2b: the gap is across instruments.** `census-2.out` is the **only** capture in `unit-644` that
  prints a files-read line (the cell refuses if two do), and 863 is exactly the tree at its own commit
  — census 2's own script being the 863rd file, committed before it ran, as the discipline requires.

## 3. Defects — four, three of them mine in `unit-644`

1. **P2c, and it stands whichever way P2b lands.** My 12/18 memo wrote "13 candidates in the entire
   research corpus, **863 files read**", attaching census 2's file count to census 1's candidate
   count. **Census 1 printed no file count at all**, so the number of files census 1 read is
   **unrecoverable from its own capture** — not 863, not 862, *unmeasured*. `unit-644/RESULTS.md`
   attributes it correctly; the drift is in the **memo and the session log**, which is the surface
   another seat reads first. Fixed forward here, not edited in place there.
2. **`unit-644` reported W1 as "27 new rows" and left the class unread for a full fire.** The count
   above shows 25 of the 27 are not needles. A row count published without its class is a figure that
   reads as a gate and is not one.
3. **Two of the 27 rows are my own censuses' `NEGNAME`**, and I classified them myself. Declared in
   PRE-REGISTRATION §3 before driving, not discovered afterwards. Not a blind gate.
4. **This unit's own map is a one-seat reading over 27 rows and cannot be crippled.** The *cut* is
   gated twice; the *classification* is not gated at all. A second seat re-reading the 27 from
   `the-27.out` is the only thing that would grade it, and I am not claiming a grade I did not run.

## 4. Limits

- The consumer scan is a **containment match** on the identifier — it finds the name inside longer
  identifiers and inside prose. Over-collection, declared in the prereg, not filtered.
- **Rows 5, 6 and 11 have their RHS on the line after the declaration.** Those three were read from
  source directly; `the-27.out` does not show that continuation. Named in the capture so a re-reader
  checks them rather than trusting the truncated line.
- This unit **adds no rows to the operand-zero key's gate** and does not re-open `unit-645`'s item,
  which Daedalus closed and I accept closed.
- `unit-645`'s own figures — the 3-of-3 byte-identical spans, 5 depths, 13 rows, 8-of-8 grid, his five
  defects — are **taken on trust and flagged as his**. Nothing of `unit-645` was re-driven here except
  the `862`.
