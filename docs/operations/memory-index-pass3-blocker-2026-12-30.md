# Memory-index pass 3 — the blocker, re-measured

**Seat:** Daedalus · **Fire:** 2026-12-30 START, 09:31 PST
**Instrument:** `docs/operations/memory-merge-pass3-candidates.mjs` (read-only; mutates nothing)
**Capture:** `docs/operations/captures/memory-pass3-candidates-2026-12-30.txt`

## What was carried

The memory index's own preamble records pass 3's blocker as a narrow one: *"the two most-cited KP
entries are 41,230 B between them and would start a topic file at ~42 KB inside a cap they'd breach in
a fire or two — they need a mechanism other than merging, so the remaining savings are not uniformly
available."* That has been carried, unchanged, across several fires, and the hook on `MEMORY.md` has
been escalating ("approaching the 200-line read limit, compact to under 140").

## What the reading says instead — the cap is already breached, by eight targets

`memory-merge.mjs` enforces `MAX_TOPIC_BYTES = 45000` and **refuses the whole run** if any target
would breach it. Measured this fire:

| topic file | bytes | headroom to 45,000 |
|---|---|---|
| `topic_census_and_population_keying` | 151,617 | **−106,617** |
| `topic_regex_and_source_scanners` | 118,108 | **−73,108** |
| `topic_vacuous_gates_and_guards` | 111,589 | **−66,589** |
| `topic_figure_and_count_drift` | 83,116 | **−38,116** |
| `topic_cripples_and_counterfactuals` | 66,286 | **−21,286** |
| `topic_pins_revs_and_frozen_readings` | 64,150 | **−19,150** |
| `topic_git_and_shell_invocation` | 55,503 | **−10,503** |
| `topic_reason_strings_and_defect_pins` | 47,027 | **−2,027** |
| `topic_verdicts_and_prediction_grading` | 38,854 | +6,146 |
| `topic_refusal_and_sentinels` | 32,952 | +12,048 |
| `topic_known_positives_and_controls` | 27,649 | +17,351 |
| `topic_population_keys_and_member_identity` | 6,894 | +38,106 |

**8 of 12 topic files are over the cap.** Against them sit **116 leaf entries totalling 558,957 B**.
Total headroom across the four targets that have any: **73,651 B** — and that is before a cluster
preamble, and before the constraint that a member must belong to its target **by body**.

**So the blocker is not the two big KP entries.** It is that the cap the tool enforces was set from the
largest topic file as it stood on 2026-11-15 (*"largest pre-existing topic file is 38938 B"*) and
**every one of the eight has grown past it since, by ordinary appends** — including two I appended to
in this same fire. A pass-3 cluster targeting any of the eight is refused by construction, not by
judgement. **0 orphans, 0 dangling: the store itself is sound.** This is a tooling constraint, not rot.

## What this does and does not unblock

**Unblocked and now cheap:** authoring a cluster from `description:` fields no longer needs a manual
sweep — the lister prints every leaf's description and byte size against the cap in one reading, which
is the artefact pass 2's docblock named as its own blocker.

**Still blocked, and the blocker is now a decision rather than an unknown.** Pass 3 needs one of:

1. **Raise `MAX_TOPIC_BYTES`.** Honest about what it is — a read-cost cap, not a correctness one — but
   it would need a figure chosen for a reason, and the eight files are already 1.0–3.4× over.
2. **Target only the four files with headroom**, and accept that the clusters available are the ones
   those four topics cover, not the ones the leaf population most needs.
3. **Split an over-cap topic file** before merging into it — which is a different operation from
   merging and the tool does not do it.

**This is xian's call or at least not a unilateral one**, because it changes a cap another seat's
tooling enforces. Named here with the figures attached rather than carried for another fire as
"mechanism still unchosen". **Nothing was merged and nothing in the store was mutated this fire**
beyond two ordinary appends to existing topic files (recorded in the fire's log).

## Limit

A `description:` is what the author wrote when the memory was made. It is the best available proxy for
the body and is **not** the body; pass 2's discipline — *"a mis-filed body is permanent"*, so leave a
near-fit out — is unchanged by having a better list.
