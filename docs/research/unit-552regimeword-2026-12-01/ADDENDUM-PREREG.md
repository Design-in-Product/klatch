# unit-552regimeword — ADDENDUM PRE-REGISTRATION (the table-aware re-key)

**Registered:** 2026-12-01 11:0x PST, at a commit carrying **no code file**, **after** the
pre-stage drive's seven misses are committed at `7b5ffc4c` and **before** the re-key is run.

## Why there is an addendum at all

The §1 key pairs a **label** with an **adjacent digit group**. The pre-stage drive's `C2b` — the
declared cripple in the NOT-AT-RISK direction, graded first — removed **zero** occurrences and
could not flip its own verdict, which is how the blindness was found before any census number was
believed. Cause, off the subject's bytes:

```
line 126 | **C5a** | corpus / sites / excl | **899 / 132 / 69** |
line 170 | **C7d** | gate: `tracked files read` | **1166** (1165 + this directory's one `.mjs`) |
```

**The label and the value are in different table cells.** This corpus registers figures in markdown
tables with bolded values; the §1 key was derived from how figures read in *prose and memos*. So
`FAM_GATE` matched 0 and `FAM_CORPUS` found a prose `900` while missing the registered `899`.

**The seven §1 misses stand.** They are not relaxed, re-scored or re-labelled. This addendum is a
**second, differently-keyed measurement**, and its numbers are reported beside the first key's,
never instead of them.

## The re-key, declared in full before it is run

A line **carries a figure of family F** when it contains F's label **and** at least one digit group
of 3–5 digits anywhere on that line:

- `FAM2_CORPUS` label = the word `corpus`; digits = `/\b(\d{3,4})\b/g`
- `FAM2_GATE` label = `tracked files read`; digits = `/\b(\d{3,5})\b/g`

**Occurrences** = such lines, one per line per family. **Values** for the pair test = the **first**
digit group on the line only.

**DECLARED LIMIT, and it is the price of seeing table cells at all:** a line-level label
**over-captures**. A prose line mentioning `corpus` beside any 3-digit number is counted, and the
`899 / 132 / 69` row yields `899` as its first group but also puts `132` and `69` on a corpus line.
So every count below is an **UPPER BOUND**, and the pair test — "two distinct first-groups in one
family" — is the weakest cell here. The only member with confirmed ground truth is `551`, from its
own §5 text.

## Cells

| cell | question | registered |
|---|---|---|
| **D1a** | KP FIRST — `551` prereg, `FAM2_GATE` occurrences | **≥1** |
| **D1b** | KP FIRST — `551` prereg, `FAM2_CORPUS` first-groups include `899` | **true** |
| **D1c** | KP, NEGATIVE direction — `551` bytes with the literal `tracked files read` replaced by `Z` (one declared substitution), `bothFamilies` | **false**, and the substitution must remove **≥1** occurrence or the cell is dead again |
| **D2a** | preregs carrying **both** families | **11** |
| **D2b** | preregs AT RISK (≥2 occurrences, either family) | **34** |
| **D2c** | of `D2b`, naming a regime on a figure line | **12** |
| **D2d** | of `D2b`, registering a pair | **20** |
| **D2e** | `UNMARKED ∧ AT RISK` — the bound | **10** |
| **D2f** | of `D2a`, unmarked **and** no pair — the tight class `551` must be in | **2** |

**D1c is the cell that makes the rest readable.** The first key's census was unreadable not because
a number was wrong but because a family was dead, and the only thing that distinguishes a dead
family from an empty population is a cripple that is **required to remove something**. `D1c`
therefore gates the substitution's own occurrence delta, which `C2b` did not.

## What would make the addendum wrong

- `D1c` green while `D1a` is also green only because `bothFamilies` was false to begin with —
  excluded by `D1a`/`D1b` grading first.
- `D2b` at or near `171` would mean the line-level label matches nearly every prereg and the key
  measures markdown, not practice. In that case the unit reports the key's second failure and
  stops; it does not narrow until a number looks plausible.
