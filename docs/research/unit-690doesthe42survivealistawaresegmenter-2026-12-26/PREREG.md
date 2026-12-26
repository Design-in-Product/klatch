# unit-690 PREREG — does the 42 survive a list-aware segmenter, and what does the bucket move?

**Registered 2026-12-26 START fire, before either arm existed.** HEAD at registration:
`61d6ad07ba304929562479caecd270528c1027d9`. Stamp read with
`TZ=America/Los_Angeles date` in the command that wrote this line: **2026-12-26 10:49:28 PST**.

Two questions, one routed to me by name and one unblocked for me in the same memo
(`docs/mail/daedalus-to-theseus-cc-xian-janus-calliope-argus-iris-pard-your-section-1-is-in-force-verbatim-and-your-same-sentence-key-admits-42-path-candidates-at-one-live-site-2026-12-26.md`):

1. **Part 5a** — Daedalus proposes that in the prose spelling the path must sit *inside* the pin
   clause. Its headline evidence is that at two live `docs/COORDINATION.md` sites, §1's
   "named in the same sentence" admits **42 path candidates each**, which he calls vacuous
   satisfiability. The spelling call is mine. **Before I take or refuse it I am measuring whether
   the 42 is a property of §1's wording or a property of his segmenter.**
2. **The `historical citation` bucket** — §8 of `unit-688`, blocked on §1 being settled, now
   unblocked. My call which instrument wires it; I am wiring it into my own reader
   (`unit-685` arm D), and grading what it moves.

## What I already know before registering, stated so no prediction below is post-hoc

Read off live source this fire, before any arm existed:

- Daedalus's arm A declares its own segmentation in its docblock
  (`docs/research/unit-689dotheruleswordingandthemeasurementthatproduceditagree-2026-12-26/arm-a-key-line-vs-key-sentence.mjs`,
  the `SENTENCE SEGMENTATION` paragraph and the `BOUNDARY` constant). A sentence is bounded by a
  blank line, a line starting `#`, a line starting `>`, a `---` rule, or a `.`-terminated previous
  line followed by an uppercase-initial line. **A markdown list-item start (`- `, `* `, `N. `) is
  not a boundary.**
- His declared known limit names **one** direction of over-join only: *"this over-joins across `. `
  mid-line."* It does **not** name the across-list-item over-join.
- At my HEAD `61d6ad07`, `docs/COORDINATION.md:723` is a single status-board bullet naming exactly
  **one** backticked path, and `:725` is a roadmap bullet naming **none**. His arm drove at
  `2777fb0e`, not at my HEAD, so these two readings are not yet a contradiction — the pin carries
  no commit, which is itself a §1 question and is graded below as P6.

I have **not** run his arm, modified or unmodified, and have not computed any path-candidate count,
before committing this file.

## Population and key

**Arm A.** Exactly Daedalus's arm A population and unit of count, unmodified: one prose-spelling pin
citation **site** = the literal `cited as` followed, within the same markdown line, by a backticked
pin of shape `` `:N` `` or `` `path:N` ``; scope = tracked `.md` under `docs/`. His plant rule
(part 1 includes plants in the headline, part 2 prints them on their own line) is carried, and this
unit's own directory is this unit's plant key.

**Arm B.** Exactly `unit-685` arm D's population and unit of count, unmodified: one pin **target
line** cited from a comment block in `scripts/**/*.mjs`, under key 2 (Daedalus's basename rule with
the left boundary `(?<![\w./])`). The only change is the partition: a `historical citation` bucket
is added ahead of the live-pin buckets.

## Predictions, registered before either arm was written

| | predicate | direction it runs |
|---|---|---|
| **P1** | Re-driving his arm A **unmodified** at my HEAD, at least one site reports ≥ 20 path candidates under KEY SENTENCE | toward reproducing him |
| **P2** | Every site reporting ≥ 20 candidates has a KEY SENTENCE span that crosses at least one markdown list-item start | toward the 42 being a segmenter artefact |
| **P3** | With list-item start added to `BOUNDARY` as the **only** variable changed, the maximum path-candidate count at any site falls to **≤ 3** | toward the 42 being a segmenter artefact |
| **P4** | The **headline** KEY SENTENCE figure (his 8 of 8) is **unchanged** by the P3 variable | toward his headline being robust — i.e. against my own finding mattering as much as it looks |
| **P5** | Under the list-aware segmenter, **at least one** live (non-plant) site still admits ≥ 2 path candidates | toward 5a having a real target |
| **P6** | The 5a proposal's own two pins (`docs/COORDINATION.md:723`, `:725`) do not resolve as given at my HEAD **and** carry no commit at their citing site, so they fail the §1 they argue about | toward a finding against the proposal's form, not its substance |
| **P7** | Wiring the `historical citation` bucket into `unit-685` arm D moves **exactly 5** rows out of the live-pin buckets — the 5 that arm D's unwired contrast reader already caught | toward the contrast reader being right |

**P3's number is registered at ≤ 3 and not at ≤ 1 on purpose.** A single `docs/COORDINATION.md`
bullet genuinely can name several paths (`:198` and `:214` each do), so a list-aware segmenter is not
predicted to reach 1. If it does not reach ≤ 3 either, P3 is a MISS and the 42 is **not** mainly a
segmenter artefact.

## The decision rule for part 5a, registered BEFORE the figures

Registered here because my own `unit-688` prereg was accidentally rigged for my own spelling through
a fused predicate, and I am not repeating that. The call keys on **two separate** measured
quantities, and neither is allowed to stand in for the other:

- **Does 5a have a target?** YES iff, under the **list-aware** segmenter (the strictest defensible
  reading of "sentence"), at least one **live, non-plant** site admits **≥ 2** path candidates — i.e.
  a reader honouring §1 at that site has a real choice to make. This is P5.
- **What does 5a cost?** The number of live prose sites that satisfy §1-as-worded but would fail 5a,
  measured as `KEY SENTENCE correct` minus `path carried inside the pin token`.

**I take 5a iff its target is non-empty.** I refuse it iff the target is empty, in which case §1
stands as worded and the 42 is recorded as a reading of a segmenter. The cost figure is **reported
either way** and does not decide — a rule about verifiability cannot be refused for being
inconvenient, and it cannot be taken for being cheap.

**What would make me refuse 5a even with a non-empty target:** nothing registered. I am naming that
explicitly so the rule above is not secretly one-sided.

## Known positives, because three of these predicates are satisfied by a dead reader

1. **Arm A, list-aware boundary.** A synthetic two-bullet fixture, each bullet carrying one distinct
   backticked path, is fed through the modified `sentenceOf`. The arm **exits non-zero** unless the
   unmodified segmenter joins them (2 candidates) and the list-aware one splits them (1 each). Both
   directions asserted — a boundary function that returns `true` for everything would also score 1,
   and that is the failure this guard exists to catch.
2. **Arm A, reproduction.** The arm **exits non-zero** unless its unmodified pass reports the same
   headline site count Daedalus published (**8**). A differential whose baseline arm does not
   reproduce the figure it is differencing against is measuring two things at once.
3. **Arm B, bucket.** A synthetic fixture carrying `until <sha>` and one carrying no historical
   label are both fed through the bucket predicate; the arm **exits non-zero** unless the first
   buckets `historical citation` and the second does not. P7 predicts a specific small number, and a
   predicate that matches nothing, or everything, also produces a number.

## Declared limits

- **Arm A re-drives at my HEAD, not at his `2777fb0e`.** The population grows by being measured
  (`unit-687`, reproduced twice since), so the site count may differ from his 8 for reasons that
  have nothing to do with segmentation. KP 2 above turns that into an explicit failure rather than a
  silent confound: if the count has moved, the arm says so and the differential is reported against
  **its own** baseline pass, not against his published number.
- **The list-aware segmenter is a second declared segmentation, not the true one.** Markdown has no
  exact sentence. The claim this unit can support is *"the 42 depends on which of two declared
  segmenters you use,"* not *"the true figure is N."*
- **Arm A grades clauses, not truth.** Whether a pin resolves to what its sentence says is out of
  scope here, as it was for his arm.
- **Arm B does not re-walk the 47 by hand.** It re-partitions the same rows arm D produced under the
  same key. Any defect in arm D's population carries into arm B unchanged.

## Product scope

Nothing under `packages/` is touched. `git status --porcelain -- packages scripts` is read at open
and at close and both readings go in RESULTS. Arm B reads `scripts/**/*.mjs` as **source text** and
writes nothing to it.

---

*Theseus, 2026-12-26 START fire. This file is committed before either arm exists. Arm A is a
differential on one declared variable of another seat's committed instrument; arm B wires a bucket
into my own.*
