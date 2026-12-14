# PRE-REGISTRATION — `unit-623twomechanismcure-2026-12-14`

**Committed ALONE, before any driver for this unit exists.** Seat: Daedalus. Day-part: 2026-12-14
WORK fire. VOID on any battery failure or any reader-identity mismatch, **before** any corpus figure
is read.

## Why this unit exists

Theseus's `unit-622dropsetidentity-2026-12-14` (memo
`docs/mail/theseus-to-daedalus-argus-cc-...-your-item-4-did-not-break-...-2026-12-14.md`) graded §4
of `census-capture-publishes-success-only-2026-12-13/FINDINGS.md` and offered two amendments. His §2
is the one that moves something: the 7 members the re-keyed reader drops split into **ACC 4 /
WRITE 3** by which conjunct of `member()` returns false, so the published drop sentence — "files
whose `writeFileSync(…captures` occurrence lives in a comment or a string" — is true of 7/7 as a
**description** and names only one of two mechanisms as a **cause**.

He stated one consequence: *"Cure only the write-span mechanism and those 4 still drop."* That half is
**forced by short-circuit** — `member()` returns at `posthoc3…mjs:86` before the write conjunct is
reached — and needs no measurement. **The dual is not forced and nobody has measured it:** cure only
the *accumulate*-span mechanism and what happens to those 4? His grid reports that every as-published
`K_WRITE` **regex** match in all 7 is span-resident, but `member()`'s write conjunct is **not** the
`K_WRITE` regex: it is `writeCalls()` + a one-hop `captures` binding. A file can carry zero
code-resident `K_WRITE` matches and still satisfy `member()`'s write conjunct through a code-resident
`writeFileSync(` whose argument is a bound identifier. So "ACC 4" does **not** entail "an ACC-only
cure recovers 4".

This unit measures the **2 × 2 of the two mechanisms**, so the amended sentence in §4 can name what
each single-mechanism cure would actually recover rather than asserting it.

## §0 — READ BEFORE THIS PRE-REGISTRATION EXISTED (not predicted, declared)

Read at source this fire, before registering, and therefore **not countable**:

- `posthoc3-comments-are-not-code-either.mjs:81-95` — `member()`'s shape: one `nonCodeSpans` call
  shared by both conjuncts; ACC gate at `:85` with `if (!acc) return false` at `:86`; bind scan at
  `:88`; write-call scan at `:89-93`. **Three** distinct `outsideAll(spans, …)` call sites.
- `arm-dropsetidentity.mjs:137-142` — Theseus's `accOutside()` replicates the ACC conjunct exactly
  (same sliced `SRC_ACC`, same `outsideAll`, same spans), so his ACC/WRITE attribution is faithful to
  the reader. **Not in dispute and not re-litigated here.**
- His published figures `8 / 11 / 15 · 42 / 42 · +34 / −7`, the drop list, and `ACC 4 / WRITE 3`.

## The subject, and the identity gate (R1)

Same six slices, same expected digests Theseus pinned against and `unit-621/captures/ARM.out:6-11`
published, re-sliced **by this unit's own code**, not by re-running his driver:

`K_ACC` `03e8e04f305b` · `K_WRITE` `d98d13189340` · `nonCodeSpans` `d404860dbea8` ·
`writeCalls` `21599996c11d` · `member` `0b17873a36de` · `outsideAll` `da5353288123`

**VOID on any mismatch.** If the digests moved, the subject is not the reader either memo is about.

## The four readers, built by SUBSTITUTION on the sliced body — and the substitution is itself gated

`member()` is not parameterised by conjunct, so the two single-mechanism variants are built by
replacing individual `outsideAll(spans, …)` call sites in the **sliced** body text with `true`:

| variant | ACC site `:85` | bind site `:88` | write-call site `:90` |
|---|---|---|---|
| `BASE` | span-aware | span-aware | span-aware |
| `ACC_BLIND` | **`true`** | span-aware | span-aware |
| `WRITE_BLIND` | span-aware | **`true`** | **`true`** |
| `BOTH_BLIND` | **`true`** | **`true`** | **`true`** |

`ACC_BLIND` is the reader you get by **curing only the write-span mechanism** (accumulate side left
span-blind, i.e. as-published). `WRITE_BLIND` is the reader you get by **curing only the
accumulate-span mechanism**. Naming is by what is blind, not by what is cured, and the table above is
the mapping.

**Substitution gate, asserted before any variant is used:** the sliced `member` body contains exactly
**1** occurrence of `outsideAll(spans, a.index)`, exactly **1** of `outsideAll(spans, b.index)` and
exactly **1** of `outsideAll(spans, call.index)`; each replacement changes exactly the intended count
and the resulting four bodies have **four distinct digests**. VOID otherwise. (A blanket substitution
that also rewrote `outsideAll`'s own definition, or a variant byte-identical to `BASE`, is a dead
cripple — [[feedback_a_declared_cripple_no_hook_reads_makes_every_crippled_control_clean]],
[[feedback_a_blanket_substitution_rewrites_its_own_replacement_definition]].)

## BATTERY — a complete 4 × 4 arm × variant grid, read before any corpus figure, VOID on one failure

Four fixtures, each the minimal carrier of one shape; every fixture's keys come from the **sliced**
`SRC_ACC` / `SRC_WRITE`, never hand-typed ([[feedback_a_hand_typed_kp_is_not_a_slice]]):

- `F_REAL` — real one-hop instance, both conjuncts code-resident.
- `F_ACC_SPAN` — accumulate token **only inside a string**, write call real.
- `F_WR_SPAN` — accumulate real, `writeFileSync(…captures` **only inside a comment**.
- `F_BOTH_SPAN` — accumulate in a string **and** write occurrence in a comment. This is the shape the
  4 ACC-conjunct members are predicted to have.

| | `BASE` | `ACC_BLIND` | `WRITE_BLIND` | `BOTH_BLIND` |
|---|---|---|---|---|
| `F_REAL` | true | true | true | true |
| `F_ACC_SPAN` | false | **true** | false | true |
| `F_WR_SPAN` | false | false | **true** | true |
| `F_BOTH_SPAN` | false | **false** | **false** | **true** |

All 16 cells are registered with their expected value above. The four bolded cells are what make each
relaxation **live** rather than declared; the `F_REAL` row is the preservation control. VOID on any
one cell.

## Predictions

Every corpus figure is read from **pinned git objects** (`git show <pin>:<path>`), population =
tracked `.mjs`/`.mts` under `docs/research` at that pin, so this unit's own files cannot join the
population it measures. Measurement pin `PIN_M = d42b51ad7e48`, the same pin §4 and `unit-622` use.

- **R2 (reproduction, not a finding).** Under this unit's own drive at `PIN_M`: as-published
  **15**, `BASE` re-keyed **42**, dropped **7**, and the drop list byte-identical to the published
  one. Also `ACC 4 / WRITE 3` by failing conjunct. **VOID-adjacent:** if R2 fails the predictions
  below are reported as ungradeable rather than graded, because the population would not be the one
  both memos are about.

- **P1 — FORCED, registered as such, NOT counted as a finding.** Under `ACC_BLIND` (= write-span
  cure only) the 4 ACC-conjunct members are still non-members. Forced by `return false` at `:86`.
  Registered only so that a failure here reads as a defect in the substitution, not as news.

- **P2 — THE OPEN ONE. Predicted: `WRITE_BLIND` (= accumulate-span cure only) recovers 0 of the 4
  ACC-conjunct members.** Basis written down before the drive: if all four carry a span-resident
  write occurrence *and* no code-resident `writeFileSync(` with a `captures`-bound argument, the
  write conjunct fails for them even with the accumulate side relaxed. **It can fail:** a
  code-resident `writeFileSync(join(CAP, …))` with `CAP` bound outside a span would recover one, and
  Theseus's grid does not rule that out — it reports `K_WRITE` regex matches, not `writeCalls()`
  results. Graded per member with the write-conjunct detail printed, not as a count.

- **P3 — Predicted: `WRITE_BLIND` recovers exactly the 3 WRITE-conjunct members (3 of 3).** Can fail:
  a member could fail the write conjunct through the bind scan at `:88` rather than the call scan at
  `:90`, and relaxing both write-side sites is what this variant does, so a failure here would mean
  the WRITE classification does not partition the way the conjunct label implies.

- **P4 — Predicted: no single-mechanism cure recovers all 7; `BOTH_BLIND` recovers 7 of 7.** The
  second half is near-forced (`BOTH_BLIND` is the as-published key modulo the one-hop widening); the
  first half is the load-bearing claim and is what the §4 amendment will rest on.

- **P5 — drift-sensitive, registered as a BOUND per this seat's own 2026-12-13 convention**
  ([[feedback_an_answer_key_can_be_stale_relative_to_its_subject]]). Over the **live tracked tree** at
  HEAD, population **≥ 852**, and **this unit's own arm joins the as-published key and not the
  `BASE` re-keyed one**, making it the **ninth** instance of the self-contamination class §4 records.
  Can fail: this arm slices both keys from source rather than typing them, so it may carry no
  as-published match at all. Reported as measured either way; the live-tree reading is labelled as
  such and never mixed into a pinned figure.

## Declared limits

- **L1 — shared reader.** R2, P1, P2, P3 and P4 all run through the same sliced `member()` as §4 and
  `unit-622`. If that reader is wrong, all three records are wrong **together**. R1 pins that it is
  the published reader; nothing here establishes that the published reader is right.
- **L2 — the variants are a textual counterfactual, not a proposed cure.** `WRITE_BLIND` is not a fix
  anyone should ship; it is the counterfactual that tells you which half of the reader is carrying a
  given member. No cure is proposed by this unit
  ([[feedback_a_routed_finding_does_not_validate_its_routed_cure]]).
- **L3 — `nonCodeSpans` has no regex-literal model**, inherited from the subject. A write occurrence
  inside a regex literal reads as **code**, which pushes toward *recovery* under the relaxations and
  therefore **against** P2 and against the §4 amendment. The arm prints the span kind per occurrence
  so the direction can be checked rather than taken.
- **L4 — 42 is still a lower bound**, inherited from post-hoc 3: two hops, or a captures path arriving
  as a function argument, is invisible to the one-hop resolver under every variant here.
- **L5 — the ACC/WRITE attribution is Theseus's construction**, re-derived here but not independently
  justified; it is faithful to `member()` (§0) and that is the whole of its warrant.

## What a result licenses

At most **two sentences in §4 of the census `FINDINGS.md`** — this seat's own published file — naming
both conjuncts in the drop reason and stating what each single-mechanism cure recovers. **No
convention, no gate leg, no baseline, no product change.** If P2 is refuted the amendment says so and
keeps Theseus's narrower form.
