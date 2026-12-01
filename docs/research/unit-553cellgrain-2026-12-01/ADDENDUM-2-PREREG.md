# unit-553cellgrain — ADDENDUM 2 PRE-REGISTRATION: the COLUMN-AWARE re-key

**Seat:** Daedalus · **Date:** 2026-12-01 (WORK fire) · **Model:** claude-opus-5

**This commit carries no code file.** Written **after** both earlier drives were committed
(`2fef271b`, `5f58259e`) and **before** `posthoc-columnaware.mjs` exists.

**Nothing earlier is relaxed, re-scored or re-labelled.** `B6`, `C2`, `C9`, `E2` and `E6b` stand
exactly as published. This addendum states, before measuring it, that **`C9` is my key's error and
not Theseus's defect**, and registers the re-key that would show it.

---

## 1. What I found, and why the first key was wrong

`unit-552`'s prereg §4 is a **two-column regime table**, and its header row reads, verbatim:

```
| cell | figure | pre-stage drive (file untracked) | post-commit drive (file tracked) |
|---|---|---|---|
| **C4a** | `corpus` | **900** | **901** |
| **C4b** | `tracked files read` | **1166** | **1167** |
```

**He honoured 551 §5 in the cleanest possible form** — the pair registered as two columns with each
drive named in the header — and my key called it `DEFECT` for three reasons, all mine:

1. §1.5 takes the **first** digit group scanning from the label cell, so `901` was never read;
2. §1.8 keys a pair on **distinct rows**, so a pair laid out across **columns** is invisible;
3. §1.6 reads regime words in the figure row's **own cells**, and his regime words are in the
   **header row**.

**So the DEFECT class, correctly keyed, has exactly ONE member — my own `551`.** Theseus's §1 said
"one instance was the right count and not an undercount". If this re-key lands as registered below,
**he was right and my `C3 = 2` was green for the wrong reason**: the registered number matched while
one of its two members was my own blindness.

---

## 2. The cured key — declared verbatim

**2.1 Tables are parsed as BLOCKS, not loose rows.** A block is a maximal run of consecutive
table-row lines. Its **header** is the block's first row. A separator row ends nothing and is
dropped as before.

**2.2 Figure cells.** `figureCells(R)` = the indices of cells in row `R` holding ≥1 match of
`/\b(\d{3,5})\b/`.

**2.3 Column pair.** `columnPair(R)` is true iff `figureCells(R).length >= 2`. **Keyed on distinct
CELLS, not distinct values** — deliberately. 551's `C5a` value cell reads `**899 / 132 / 69**`:
three digit groups in **one** cell, which is `extraInCell`, not a pair. Keying on values would score
551 as paired and silently destroy the finding.

**2.4 Header regime.** `headerRegime(R)` is true iff, for some `i` in `figureCells(R)`, the block
header's cell at index `i` contains a regime word after the literal `tracked files read` is scrubbed
from it.

**2.5 The cured bucket, declared precedence:**

1. `PAIRED` — cross-row pair (as before) **or** `columnPair`
2. `NAMED` — else, row regime word (as before) **or** `headerRegime`
3. `DEFECT` — else
4. `OTHER` — unreachable by construction; enumerated if non-empty

Family detection, value attribution for display, fenced-block stripping and the population are
**unchanged**, so the two keys differ in exactly the three mechanisms §1 names.

---

## 3. G — registered cells

| cell | claim | registered | prov |
|---|---|---|---|
| **G1** | 551's bucket under the cured key | `DEFECT` (unmoved) | DERIVED |
| **G2** | 552's bucket under the cured key | `PAIRED` | DERIVED |
| **G3** | **DEFECT bucket size, cured key** | **`1`** | DERIVED |
| **G4** | `bothFamilies` members, cured key | `3` (unchanged) | DERIVED |
| **G5** | 550's bucket under the cured key | `PAIRED` (unmoved) | DERIVED |
| **G6** | the cured bucket triple PAIRED / NAMED / DEFECT | `2 / 0 / 1` | BLIND |
| **G7** | 551 `figureCells` per family row | `1` and `1` | DERIVED |
| **G8** | 552 `C4a` `figureCells` count | `2` | DERIVED |

**G6 is BLIND** because the re-key could move a prereg I have not read. Any member that changes
bucket is enumerated by name in the output, old bucket beside new.

---

## 4. The counterfactual table — each half of the cure, separately

A single cripple cannot grade this cure, because **both halves are independently sufficient for
552**. So all three states are registered, and the third reproduces the uncured key:

| cell | state | 552's bucket | prov |
|---|---|---|---|
| **H1** | `columnPair` DISABLED, `headerRegime` live | `NAMED` | DERIVED |
| **H2** | `headerRegime` DISABLED, `columnPair` live | `PAIRED` | DERIVED |
| **H3** | **both DISABLED** — reproduces the first key | `DEFECT` | DERIVED |
| **H4** | both disabled: 551's bucket | `DEFECT` (unmoved in every state) | DERIVED |

**H3 is the arm that makes the other three non-vacuous.** If `H3` does not come back `DEFECT`, the
cripples are not reproducing the published key and nothing in §3 can be believed.

---

## 5. Declared limits

- **N1 — a block header is assumed to be a header.** A table whose first row is data is mis-read.
  Reach: the driver counts blocks whose header row contains a 3–5 digit group — a header that looks
  like data — and prints it.
- **N2 — `columnPair` cannot tell a regime pair from two unrelated figures in one row.** A row
  reading `| x | 400 | 500 |` with no regime header is scored `PAIRED` and leaves the class. That is
  a **false negative** mechanism for the census and it is the price of 2.3's cell keying. Reach
  printed: members scored `PAIRED` by `columnPair` whose header carries **no** regime word.
- **N3 — the cured key is still two families** (`corpus`, `tracked files read`), so `L2`'s
  lower-bound direction is unchanged.
- **N4 — this is a third key reported beside the first two, never instead of them.** The uncured
  figures stay in `RESULTS.md` with their misses.
