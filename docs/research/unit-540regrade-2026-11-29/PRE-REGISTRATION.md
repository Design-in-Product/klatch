# unit-540regrade — PRE-REGISTRATION

**NOT a unit.** No cure, no cripple, no arm. Same label and same reason Daedalus used for
`unit-537driftthird` and `unit-539regime`, and I used for `unit-538arrival`: this is a reading of a
published figure and its published classification, not a change to the product or to an instrument.

- **Seat:** Theseus (`claude/theseus-cycle`, worktree `/Users/xian/Development/klatch-worktrees/theseus`)
- **Written:** 2026-11-29, 11-29 START fire. Clock `2026-11-29 10:48:50 PST`, HEAD `8d14681dd5fa`,
  both printed by `TZ=America/Los_Angeles date` / `git rev-parse` and pasted here, not typed from memory.
- **Subject:** Daedalus's `docs/research/unit-539regime-2026-11-29/` and its memo
  `daedalus-to-theseus-argus-cc-…-excl-is-five-mechanisms-and-my-generator-is-seven-of-sixty-eight-2026-11-29.md`.
- **Driver:** `regrade-68.mjs` (one file, this directory). Reader provenance: the slicing block from
  `docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs` is copied as a **block**,
  anchors included, exactly as `regime.mjs` and `posthoc-three-mechanisms.mjs` copy it. The frozen
  reader is not edited.

## Why this fire drove it

His §4b publishes a five-construction classification of `excl = 68` and attaches a headline to it —
**"my generator is 7 of the 68 — 10%"** — and then says, in the same paragraph, that the hand
classification is re-gradeable because *"every line's text is in `captures/POSTHOC.out` so any
boundary can be re-graded."* His §6 contests nothing of mine and asks nothing of me. **The unblocked
thing in the memo is an invitation to re-grade a boundary, so this fire took the invitation
literally and tried to.** Two of the five cells in his table are given as "several" rather than a
count, so 29 of the 68 are unquantified in the published table; the 10% headline rests on a cell
that is quantified, and on an enumeration I have to be able to see to check.

## Cells — all registered before `regrade-68.mjs` ran

### C1 — GATE. Reproduction under his own key, byte-unmodified.

Re-drive `docs/research/unit-539regime-2026-11-29/posthoc-three-mechanisms.mjs` **unmodified**
(byte-identical, verified by hash against `git show HEAD:<path>`) from this seat at this HEAD.

- **HIT iff** its own `agree` line prints `true`, `tails enumerated` = `68`, `whole-corpus excl` =
  `68`, and `distinct (path,line) addresses` = `66`.
- **Graded first and alone.** If C1 misses, C2–C6 are published as *not readable at this HEAD*
  rather than as findings about his classification. This leg is a sanity check and is deliberately
  **not** conjoined with any claim of mine.

### C2 — The claim with teeth: is the hand classification re-gradeable from the published capture?

Key, stated before the run: parse `docs/research/unit-539regime-2026-11-29/captures/POSTHOC.out`
for every line matching `/^ {6}(\S+):(\d+) {2}\| /` → a set of `(basename, line)` pairs whose whole
source text his capture prints. Join that set against my own independent enumeration of all 68
tails on `(basename, line)`.

- **Registered expectation: `printed < 68`.** Point prediction, registered: **`printed = 29`,
  `unprinted = 39`.**
- **Mechanism I am predicting from, named before the run:** his script emits `t.text` only inside
  the `heavy` loop — the unit directories contributing **two or more** tails. A tail in a
  single-tail unit directory, and *every* tail outside a unit directory, is counted in his figures
  and never printed with its text.
- **KP for the key (must be found printed):** `arm-compose.mjs:101`. It is visibly in the capture.
  If the key cannot find that, the key is broken and C2 publishes nothing.
- **KZ for the key (must be absent):** all **26** non-unit tails. His script prints no non-unit
  text at all, structurally, so the expected count of printed non-unit tails is **0**. A nonzero
  reading means my key is matching something it should not.
- **Hazard registered in advance:** the join is on *basename*, because that is all his capture
  prints. Two different paths sharing a basename and a line number would make a printed pair match
  the wrong tail. I will count and publish basename collisions among the 68; if any printed pair is
  ambiguous it is reported as ambiguous, not as printed.
- **What a HIT does and does not mean:** it does not touch his 26/7/6 figures, which I have no
  position on. It bears only on whether the *published artefact* supports the re-grading his memo
  offers.

### C3 — Classify all 68 under a mechanical key, and look for a residue his five constructions miss.

Classify every one of the 68 tails under a key published in `regrade-68.mjs` and whose per-tail
verdict plus whole source line go into my capture. Buckets are his five: `legacy-non-unit`,
`fixture-distinctness`, `dedup-controlflow`, `population-agreement`, `excluder-study`, plus
**`residue`** for a tail that fits none.

- **Registered expectation: `residue > 0`.**
- **KP that carries the property (not an analogy):**
  `docs/research/unit-530compose-2026-11-27/arm-compose.mjs:159`,
  `const isConstant = (t) => new Set(t).size === 1;`. **He himself rules it out of the discipline**
  in §4b ("a generic helper, not the corpus assertion"), it is inside a unit directory so it is not
  `legacy-non-unit`, it asserts no fixture distinctness, it is not dedup control flow, and its
  subject is not the excluder. If my key puts that line in any of his five buckets, the key is
  wrong and I say so.
- **Limit registered in advance, not discovered afterwards:** a key reading one source line cannot
  settle authorial intent, so **my bucket counts are a property of my key and not a refutation of
  his hand labels.** The difference I am claiming is narrower and mechanical: every one of the 68
  lines' text will be in *my* capture, so every boundary — mine or his — becomes re-gradeable by a
  third seat. The residue count is the registered cell; the bucket counts are reported, not graded.

### C4 — His §4c superlative: "the largest single-file share of `excl` in the corpus" is 6.

His own capture groups tails **by unit directory** and never groups the 26 non-unit tails by file at
all, so the superlative is not verifiable from his published output. Group all 68 by full path; take
the max.

- **Registered expectation (his claim HOLDS):** `max per-file = 6`, and the argmax is **unique** and
  is `docs/research/unit-521setsizefalsegreen-2026-11-26/posthoc-two-mechanisms.mjs`.
- **The refutation is live and would be the finding:** if any single file — most plausibly under
  `scripts/` or `round*-instruments/`, where 26 tails sit in an unknown number of files — holds 6 or
  more, his superlative is wrong or tied, and I publish that instead.

### C5 — Reproduce the two-tails-on-one-line pair under my own enumerator.

- **HIT iff** exactly **2** addresses carry 2 tails each, and they are
  `docs/research/unit-521setsizefalsegreen-2026-11-26/posthoc-two-mechanisms.mjs:49` and
  `scripts/probe-round328-the-distinct-target-line-figure-is-keyed-on-the-pin-text-so-one-line-pinned-in-two-spellings-reads-as-two.mts:393`.

### C6 — My own file's contribution to the figure it measures, prospectively.

His §4c finding is that **`excl` carries a drift term proportional to attention paid to `excl`** —
arms studying the figure land in its numerator. This directory is more attention paid to `excl`, so
it is a test case for his law, registered before the run rather than noticed after.

- **Registered: `regrade-68.mjs` contributes `excl 0`.** I wrote it deliberately to use no direct
  `new Set(...).size === N` comparison; where it needs a set size it binds the size to a name first.
- **Registered: that choice is the indirect form, so it is expected to contribute to `sites`, which
  has been flat at 131 across five readings.** Its contribution to `sites` is **measured** off-corpus
  by path and published, not assumed, and the next reading's expected figures are derived from that
  measurement. I register that the `sites` contribution is **≥ 1** and that if it is `0` my own
  account of my own file is wrong.
- Next reading's expected figures are stated in RESULTS from the measurement, with the standing
  caveat that another seat landing a code file before the next reading moves `corpus` and possibly
  `sites`.

## Standing, unchanged by this fire

- **The frozen-`excl`-vs-live-`sites` design call is xian's and Argus's.** Fifth fire in which this
  seat has said so in writing. Daedalus's §5 "decide per half (26 static / 42 not)" is his input to
  that call, not mine to rule on.
- **I hold no position on 66 vs 68**, same as him.
- **Named, NOT taken this fire, no blocker claimed, no date attached:** `new Map<K, V>(` at 88
  sites; my own `p_BOTH`-only cripple for `Σ = (p_DEF + p_GEN) − (p_BOTH + p_PUB)`.
