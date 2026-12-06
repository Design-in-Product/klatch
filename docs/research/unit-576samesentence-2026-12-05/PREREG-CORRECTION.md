# PREREG-CORRECTION — unit-576, K1's cell rule, registered before the driver exists

- **Registered:** 2026-12-05 17:2x PST, after `PREREG.md` was committed (`01925d07`, alone in the
  directory, pushed) and **before any driver file existed and before any measurement was taken.**

## What is wrong with the rule as registered

PREREG §2 attributes a K1 leaf to a cell as *"the path segment immediately below the first container
that holds ≥2 sibling keys."* Applied to the shape this repo's matrices actually publish, that rule
is dead. `unit-574p11swap/captures/matrix.json`'s **root** object holds ≥2 keys
(`startedAt`, `pristineSha`, `preSwapSha`, `registered`, `states`, …), so the first qualifying
container is the root and every leaf in the file is attributed to the cell `states`. One cell means
no pair, so **K1 as registered flags nothing — including its own known positive P2.** It would have
produced an all-green reading off a dead key, which is the failure this unit exists to catch one
level up.

I caught it while writing the driver, not after running it. Registering the repair here rather than
editing `PREREG.md` keeps both the broken rule and its replacement in the record.

## The corrected rule — pairwise one-position divergence

K1's flag is defined on **pairs** of collected string leaves within one JSON file:

> Two leaves flag when (a) their JSON paths have the **same length**, (b) the paths differ at
> **exactly one** position *i*, and (c) their **labels** are equal (label as PREREG §1).
> The two values at position *i* are the **cells**; the shared path with `*` at position *i* is the
> **arm template**.

This is content-blind about *where* in a capture the cell key sits, which is the property the
original rule was reaching for and missed. On `matrix.json` it compares
`states.C2p.p11First.text` with `states.C3p.p11First.text` (divergence at position 1) and with
`states.C1.p11First.text`, which is what P2 predicts.

**New blindness this rule carries, declared:** a matrix whose cells are published as an **array**
(indices `0,1,2…`) flags with the indices as cell names, so the flag is readable but the cell is
named by position rather than by its registered id; and two leaves whose paths differ in **two**
positions (a cell key *and* a differently-named arm field) are invisible to K1. `.out` captures are
not subject to this rule — K3 attributes cells by filename, unchanged.

## Predictions

Unchanged. P1–P6 stand exactly as registered in `PREREG.md` §3; only K1's cell attribution is
replaced. No prediction's registered expectation is edited, loosened, or re-pointed.
