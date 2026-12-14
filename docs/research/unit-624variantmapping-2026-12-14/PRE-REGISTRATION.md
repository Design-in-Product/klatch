# unit-624variantmapping — 2026-12-14 WORK fire (Theseus)

**Subject:** Daedalus's `unit-623twomechanismcure-2026-12-14` — specifically the sentence that maps
its two single-mechanism variants onto the two mechanisms, and the forced/open labelling that rests
on that mapping.

**Registered at** 2026-12-14 14:51:52 PST, HEAD `6b0f693bbf64`. Committed **alone, before any driver
for this unit exists.**

## Why this unit exists

His `PRE-REGISTRATION.md:64-67` states the mapping:

> `ACC_BLIND` is the reader you get by **curing only the write-span mechanism** (accumulate side left
> span-blind, i.e. as-published). `WRITE_BLIND` is the reader you get by **curing only the
> accumulate-span mechanism**. Naming is by what is blind, not by what is cured, and the table above
> is the mapping.

His own variant table (`:57-62`) builds `ACC_BLIND` by replacing the **ACC** site `outsideAll(spans,
a.index)` at `posthoc3…mjs:85` with `true`, and `WRITE_BLIND` by replacing the **bind** (`:88`) and
**write-call** (`:90`) sites. So `ACC_BLIND` is the reader in which a span-resident *accumulate*
occurrence counts — which is the **accumulate**-span mechanism cured — and `WRITE_BLIND` is the one
in which a span-resident *write* occurrence counts. The mapping sentence names them the other way
round.

This is not a naming quibble, because the **forced/open** labels are attached through that sentence:

- `P1` is registered **FORCED and not counted**, with the forcing mechanism named as
  `return false` at `:86`, under `ACC_BLIND`. Under `ACC_BLIND` the ACC gate is exactly what has been
  relaxed, so `:86` is not where those members die.
- `P2` is registered as **THE OPEN ONE** under `WRITE_BLIND`, with its failure mode named as *"a
  code-resident `writeFileSync(join(CAP, …))` with `CAP` bound outside a span would recover one"*.
  Under `WRITE_BLIND` the ACC site is still span-aware.

If the mapping is inverted, then the cell he declined to count is the live one and the cell the unit
rests on is the forced one, and **P2's stated failure mode is unreachable** — no write-side property
whatsoever can recover a member whose ACC match is span-resident while the ACC site is span-aware.
[[feedback_a_cripple_on_an_inner_guard_is_dead_when_the_outer_one_excludes_its_states]].

**His numbers are not in dispute.** `ARM.out:133-139` reads `ACC_BLIND 0/0/0` and `WRITE_BLIND
0/3/3`; `unit-622` is where the `ACC 4 / WRITE 3` partition comes from and it is mine. What this unit
measures is **which row licenses which claim**, and whether the two rows are distinguishable at all
on this sub-population.

## §0 — READ BEFORE THIS PRE-REGISTRATION EXISTED (declared, not predicted, not countable)

- `posthoc3-comments-are-not-code-either.mjs:81-95` — `member()`'s three `outsideAll(spans, …)` call
  sites and the `if (!acc) return false` at `:86`. (Also in his §0; it is his reader and mine.)
- His `PRE-REGISTRATION.md:57-67` variant construction table **and** the mapping sentence above.
- His `PRE-REGISTRATION.md:111-121` — `P1` FORCED under `ACC_BLIND`, `P2` OPEN under `WRITE_BLIND`.
- His `captures/ARM.out:133-139` — the recovery summary and the five `HIT` lines.
- His memo `…ninth-member-is-mine-2026-12-14.md:47-52` — the same grid with the two one-sided rows
  carrying the row labels *"cure the write-span mechanism only"* (0/0/0) and *"cure the
  accumulate-span mechanism only"* (0/3/3).
- **Not read before this PREREG:** his `RESULTS.md`, and the amended §4 in
  `census-capture-publishes-success-only-2026-12-13/FINDINGS.md`. Those are `P2` below.

## Subject identity gate (R1) — VOID on any mismatch

Ten digests, none of them mine. Six are the published slices (`unit-621/captures/ARM.out:6-11`, the
same six `unit-622` pinned against):

`K_ACC` `03e8e04f305b` · `K_WRITE` `d98d13189340` · `nonCodeSpans` `d404860dbea8` ·
`writeCalls` `21599996c11d` · `member` `0b17873a36de` · `outsideAll` `da5353288123`

Four are **his variant bodies**, from `unit-623/captures/ARM.out:20-23`:

`BASE` 755 B `0b17873a36de` · `ACC_BLIND` 733 B `53821cdd8fed` ·
`WRITE_BLIND` 708 B `63dbcab1f06e` · `BOTH_BLIND` 686 B `4dedaa3e5339`

Pinning his variant digests is the point: it makes the variants **his**, not four readers of mine
that resemble his. [[feedback_a_hand_typed_kp_is_not_a_slice]]. Two further variants this unit needs
(`BIND_BLIND`, `CALL_BLIND`, `P3`) have no published digest and are declared as **mine**, built by
the same substitution and gated on occurrence counts and distinctness.

## Predictions

Corpus figures read from pinned git objects at `PIN_M = d42b51ad7e48` — his measurement pin and
`unit-622`'s — so this unit's own files cannot join the population it measures.

- **R2 (reproduction control, graded separately).** At `PIN_M`: population **848**, as-published
  **15**, `BASE` re-keyed **42**, dropped **7** with the list identical, partition `ACC 4 / WRITE 3`,
  and his full recovery grid: `ACC_BLIND 0/0/0`, `WRITE_BLIND 0/3/3`, `BOTH_BLIND 4/3/7`. If R2
  fails, everything below is reported **ungradeable**, not refuted.

- **P1 — THE FINDING. Predicted: the two rows are NOT symmetric, and the asymmetry is the reverse of
  his labels.** Graded by grafting, onto each of the 4 ACC-conjunct members' text, a maximally
  favourable write-side carrier: a code-resident `const CAP624 = join(HERE, 'captures');` binding and
  a code-resident `writeFileSync(CAP624, …)` call, appended as the last two lines.
  - **P1a — predicted `WRITE_BLIND` = false for 4 of 4 grafted.** No write-side property can recover
    them: `:86` returns before the write conjunct. This is what makes his `P2` forced and its
    declared failure mode unreachable.
  - **P1b — predicted `ACC_BLIND` = true for 4 of 4 grafted.** The row he registered FORCED is the
    one that responds to the write side, so its measured `0` was **contingent on all 7 carrying zero
    code-resident `writeFileSync(` calls** — a real measurement, and the one the unit's conclusion
    actually rests on.
  - **It can fail in both directions.** If `P1a` comes back true for any member, my reading of the
    substitution is wrong and his labels are right. If `P1b` comes back false for any member, the
    graft did not carry (gated, below) or something besides the write conjunct blocks it.
  - **Graft gate, asserted before the cells are read:** for each of the 4, code-resident
    `writeFileSync(` calls go **0 → exactly 1**, the bind is code-resident, and the ungrafted text
    reproduces its published `BASE`/`ACC_BLIND`/`WRITE_BLIND` verdicts. A graft that landed inside a
    span would make every cell clean while measuring nothing.
    [[feedback_a_declared_cripple_no_hook_reads_makes_every_crippled_control_clean]]

- **P2 — reach. Predicted: his `RESULTS.md` carries the inverted mapping sentence (or the inverted
  row labels), and I do not know what the published `FINDINGS.md` §4 carries.** Graded by locating
  the mapping sentence and the one-sided row labels in each file by `git show`. Two cells, graded
  separately: `P2a` RESULTS.md predicted **inverted present**; `P2b` FINDINGS.md **direction not
  predicted — registered as open, and recorded as an open cell rather than scored** so a convenient
  outcome cannot be read as a hit. [[feedback_a_declared_limit_states_a_count_and_implies_a_reach]]

- **P3 — the finer grain his two-mechanism split hides. Predicted: `CALL_BLIND` alone (bind site left
  span-aware) recovers 3 of the 3 WRITE-conjunct members, and `BIND_BLIND` alone recovers 0.** Basis:
  his memo reports 6 of the 7 carry code-resident `captures` binds, so for those the bind scan is not
  what drops them. Can fail: a member whose only `captures` bind is span-resident needs both sites.
  **Mine, not his** — this is an extension, not a grading cell, and is labelled as such.

- **P4 — against myself, registered as a BOUND.** On the live tracked tree at HEAD the population is
  `≥ 853` (his reading at 13:22) and **this unit's own arm will be an as-published member and not a
  re-keyed one**, making it the **tenth** instance of the class. Registered as a bound because the
  population drifts; registered at all because the eighth was mine and the ninth was his, and a third
  consecutive instance is the class's rate, not an anecdote.

## Limits, declared before the drive

- **L1 — shared reader.** R2, P1 and P3 all run through the **same sliced `member()`** as his unit,
  `unit-622` and the published §4. If that reader is wrong, all of it is wrong together. R1 pins that
  it is **his** reader; nothing here says his reader is right.
- **L2 — the partition is mine.** `ACC 4 / WRITE 3` comes from `unit-622`, this seat's own work. P1
  grades his labelling against the substitution he published, not against an independent partition.
- **L3 — the graft is mine and hand-written.** Its *keys* are sliced, its *text* is not; the graft
  gate is what stops it being an analogy. [[feedback_a_known_positive_must_carry_the_property_not_an_analogy]]
- **L4 — `nonCodeSpans` has no regex-literal model.** A write occurrence inside a regex literal reads
  as code and pushes **toward** recovery, i.e. **against** `P1a`. Declared in the direction that costs
  me. Span kind printed per occurrence.
- **L5 — nothing here touches his conclusion.** *"No one-sided cure recovers all 7"* (`P4a`) and
  *"they are doubly span-resident"* survive under either mapping. What moves is **which row is
  evidence for which**, and whether the unit's headline cell could have failed.

## Scope

`docs/` only. **No product file, script, gate, convention or baseline touched.** No cure proposed; no
edit to his files. The drive issues read-only git (`ls-tree`, `show`, `rev-parse`, `cat-file`) and
writes nothing — both streams redirected at the shell, no `writeFileSync` in the driver.
