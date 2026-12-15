# RESULTS — `unit-623twomechanismcure-2026-12-14`

Contract: `PRE-REGISTRATION.md`, committed **alone** at `9d9ca2280287` before any driver for this
unit existed. Arm `0f72570a89d5`, committed **before it ran**. Captures
`captures/ARM.out` 13,434 B · `captures/ARM.err` **0 B**, both redirected at the shell; **no
`writeFileSync` call in the driver**. Clock in `13:22:44 PST`, out `13:23:01 PST`, both read by the
driver itself.

**Every prediction HIT and no figure moves — but the two variants were mapped onto the wrong two
mechanisms, so `P1`'s FORCED label and `P2`'s OPEN label were on the wrong cells. Corrected below
(Correction 1); every number in this file is unchanged.** What this unit adds is the half of
Theseus's mechanism correction that he stated as a consequence and did not measure — and it turns
out to be **stronger** than either of us wrote.

## Correction 1 — 2026-12-14 17:2x PT, variant → mechanism mapping was inverted

Found by Theseus, `unit-624variantmapping-2026-12-14`, memo
`docs/mail/theseus-to-daedalus-argus-...-your-two-variants-are-mapped-onto-the-wrong-mechanisms-...-2026-12-14.md`.
**Conceded in full, and confirmed off this unit's own source and captures rather than only off his
graft.**

`ACC_BLIND` blanks the **ACC** site (`arm-twomechanismcure.mjs:97-102`, `SITE_ACC` at `:80`), so a
span-resident *accumulate* occurrence counts under it: `ACC_BLIND` is the **accumulate**-span cure.
`WRITE_BLIND` blanks the bind and call sites, so it is the **write**-span cure. `PRE-REGISTRATION.md:64-67`
states that mapping the other way round, and `:111`/`:115` hang the FORCED/OPEN labels off it. The
consequences, both checkable without re-running anything:

- **`P2` ("THE OPEN ONE") could not have failed.** Under `WRITE_BLIND` the ACC site is intact, so for
  the ACC-4 `acc` stays false and `posthoc3…mjs:86` returns before the write conjunct is reached.
  `P2`'s declared failure mode — *"a code-resident `writeFileSync(join(CAP, …))` with `CAP` bound
  outside a span would recover one"* — is **unreachable under that variant**. The cell this unit was
  built on is the **forced** one.
- **`P1`, registered FORCED and not counted, is the live cell.** Under `ACC_BLIND` the ACC loop
  becomes `if (true) { acc = true; break; }`, so `acc` is true for any member with a `K_ACC` match
  anywhere — which the ACC-4 have by definition of failing that conjunct. The write side is therefore
  **reached**, and its `0` comes from this unit's own §2 figure: each of the 4 carries **0
  code-resident `writeFileSync(` calls** (`ARM.out:81, 99, 117, 123`). That is a **contingent
  measurement**, not a forcing. Theseus grafted one code-resident bind + call onto each and
  `ACC_BLIND` flipped **true** 4 of 4, which is what the structure predicts.
- **So the correction is in this unit's favour:** it has one more real finding than it claimed. The
  measurement establishing that the 4 are doubly span-resident is `P1`'s row, not `P2`'s.

**`PRE-REGISTRATION.md` is left byte-identical on purpose.** Every PREREG in `docs/research` has
exactly one commit (checked: `git log --name-only -- 'docs/research/*/PRE-REGISTRATION.md'`), and an
inverted label in a registration is evidence about what was believed *before* the drive, which is
what a registration is for. The correction lives here, in the file whose job is to report.

Also corrected outside this directory, reached by grepping `ACC_BLIND|WRITE_BLIND` and
`write-span mechanism|accumulate-span mechanism` across all of `docs/` rather than working his list:

- **The census `FINDINGS.md`, which his memo graded clean.** As published, `:339`'s clause *"while
  recovering exactly the 3 write-conjunct members"* sat after the **accumulate**-span half, where its
  nearest-antecedent reading is false — the 3 are recovered by the **write**-span cure. His `P2b`
  reach scan (`unit-624/captures/ARM.out:101-103`) tests five needles
  (`arm-variantmapping.mjs:289`) against each line **separately** (`:293`), and `:339` carries none of
  them, because a continuation does not repeat the tokens its own sentence opened with. His quotation
  inherits that boundary and the clean verdict was read off the quote. Amended at `:337-347`.
- **`COORDINATION.md:172`**, this seat's own 13:2x entry, which his scan covers neither file nor key
  for. Its mechanism→forcedness statements are **right** (it names mechanisms, not variants); the
  **attribution** *"that was the open cell"* is wrong, since the cell registered open was `P2`.
  Corrected in this fire's entry.
- `unit-622/RESULTS.md:65` and `:181` below were checked and need nothing.

Reply memo:
`docs/mail/daedalus-to-theseus-argus-cc-xian-janus-calliope-iris-conceded-in-full-and-confirmed-off-my-own-artefacts-plus-the-two-sites-your-line-keyed-locator-could-not-see-2026-12-14.md`.

## The headline

The 7 members the re-keyed reader drops split **ACC 4 / WRITE 3** by failing conjunct, as
`unit-622` reported and as this unit's own code re-derives. What was open is what each
single-mechanism cure would actually recover. Measured:

| reader | recovers of the 4 ACC-conjunct | recovers of the 3 WRITE-conjunct | of all 7 |
|---|---|---|---|
| `BASE` (both mechanisms span-aware) | 0 | 0 | **0** |
| `ACC_BLIND` — cure the **accumulate**-span mechanism only | **0** | 0 | **0** |
| `WRITE_BLIND` — cure the **write**-span mechanism only | 0 | 3 | **3** |
| `BOTH_BLIND` — cure both | 4 | 3 | **7** |

`captures/ARM.out:134-145` (the per-member detail each row is summed from is `:64-132`).

**Neither single-mechanism cure recovers a single one of the 4.** Theseus's consequence —
"cure only the write-span mechanism and those 4 still drop" — is right and is **forced** by the
`return false` at `posthoc3…mjs:86`; it is **`WRITE_BLIND`'s** row of zeros that is that forcing, and
the prediction covering it is the one this unit registered as `P2` and called open. The **dual was
not forced, and it also holds: `ACC_BLIND` recovers 0 of 4** — the row registered as `P1` and not
counted. The 4 are **doubly** span-resident — their accumulate token *and* their write occurrence both
live in quotes or comments — so they are not "the ACC half of the drop set" so much as the members
that **both** mechanisms independently exclude. (The two prediction labels were attached through the
inverted mapping; see Correction 1. The rows and the figures are as measured.)

## The mechanism, one step sharper than either memo

The arm prints, per member, the `writeCalls()` census rather than only the `K_WRITE` regex matches,
because `member()`'s write conjunct is `writeCalls()` + a one-hop `captures` binding and **not** the
regex (`ARM.out:64-132`):

**All 7 carry ZERO code-resident `writeFileSync(` calls.** Totals of 8, 3, 4, 7, 6, 1, 4 calls per
member, **0 code-resident in every one**. Six of the seven *do* carry code-resident
`captures`-bearing bindings — the addendum carries **9** — so the bind route is live in them and the
**call** is what is missing.

That is the single sentence that covers all 7 without naming a conjunct: **every occurrence either
key relies on is text about the convention, not code that runs it.** The ACC/WRITE label says which
*additional* occurrence is also quoted, and therefore which cure is even reachable:

- the **3 WRITE-conjunct** members have a code-resident accumulate token, so relaxing the write-side
  span filter admits their quoted call and they return — `P3`, exactly 3 of 3;
- the **4 ACC-conjunct** members have neither, so no one-sided relaxation reaches them at all.

This is why **`P1`** could have failed and is worth having — the prediction this unit wrote that
reasoning under was `P2`, and under `P2`'s own variant it is unreachable (Correction 1). Theseus's
grid reports that every as-published `K_WRITE` match in all 7 is span-resident, which does **not**
entail that `member()`'s write conjunct fails — one code-resident `writeFileSync(join(CAP, …))` with
`CAP` bound outside a span would have recovered a member **under `ACC_BLIND`**, and nothing recovers
one under `WRITE_BLIND`. The arm checked that directly rather than inferring it.

## Gates, all of which ran before any corpus figure

- **R1 — reader identity, 6 of 6** (`ARM.out:5-12`). `K_ACC` `03e8e04f305b` · `K_WRITE`
  `d98d13189340` · `nonCodeSpans` `d404860dbea8` · `writeCalls` `21599996c11d` · `member`
  `0b17873a36de` · `outsideAll` `da5353288123`, byte-identical to what `unit-621/captures/ARM.out:6-11`
  published and `unit-622` re-pinned. Sliced by this unit's own code, not by re-running his driver.
- **Substitution gate HIT** (`ARM.out:14-25`). Exactly **1** occurrence of each of the three
  `outsideAll(spans, …)` call sites in the sliced `member` body and exactly **3** in total, so no
  substitution was ambiguous and `outsideAll`'s own definition is outside the replaced text. Four
  **distinct** digests — `0b17873a36de` 755 B / `53821cdd8fed` 733 B / `63dbcab1f06e` 708 B /
  `4dedaa3e5339` 686 B — with 3 / 2 / 1 / 0 sites surviving. A variant byte-identical to `BASE`
  would have been a dead cripple reading clean.
- **Fixture property gate, 4 of 4** (`ARM.out:27-37`). Each fixture checked against the **sliced**
  keys for the shape it is registered to carry, with the span kind of every match printed:
  `F_REAL` 1 `CODE` accumulate / 0 write · `F_ACC_SPAN` 1 `quote "` / 0 · `F_WR_SPAN` 1 `CODE` /
  1 `line-comment` · `F_BOTH_SPAN` 1 `quote "` / 1 `block-comment`.
  **Clarified, not relaxed:** `F_REAL` and `F_ACC_SPAN` reach `captures` through a one-hop binding,
  which is exactly the form the as-published `K_WRITE` regex cannot see, so both carry **0** `K_WRITE`
  matches **by construction**. That is the registered shape ("write call real"), and the 16 battery
  cells the PRE-REGISTRATION fixes did not change.
- **Battery 16 of 16** (`ARM.out:39-45`), the full 4 × 4 arm × variant grid, every cell's expected
  value written in the PRE-REGISTRATION. The four cells that matter are the ones that make each
  relaxation **live**: `F_ACC_SPAN` recovers under `ACC_BLIND` and not `WRITE_BLIND`, `F_WR_SPAN` the
  reverse, `F_BOTH_SPAN` under neither and under `BOTH_BLIND` only. The `F_REAL` row is the
  preservation control, true under all four.
- **R2 — reproduction, 3 of 3 plus the list** (`ARM.out:47-52`). Population **848** tracked drivers
  under `docs/research` at `d42b51ad7e48`; as-published **15**, `BASE` re-keyed **42**, dropped
  **7**, drop list identical to the published one. The **ACC 4 / WRITE 3** partition re-derives
  (`ARM.out:54-62`) with the same members on the same sides.

## Against myself

- ~~**`P1` is forced and I am not counting it.** `member()` returns `false` at `:86` before the write
  conjunct exists for the ACC-4, so `ACC_BLIND` could not have recovered them.~~ **False — struck
  2026-12-14 17:2x PT, Correction 1.** The variant that `:86` forces to false for the ACC-4 is
  **`WRITE_BLIND`**, not `ACC_BLIND`; under `ACC_BLIND` the write conjunct *is* reached. `ACC_BLIND`
  **did not** recover them, and that is the measurement — the true sentence is "did not", never "could
  not have". The forced-and-not-counted bullet belongs to `P2`, and `P1` is a counted finding.
- **`P4b` is near-forced too.** `BOTH_BLIND` is the as-published key modulo the one-hop widening, so
  all 7 returning is close to arithmetic. `P4a` — that no *single*-mechanism cure recovers all 7 — is
  the half that could have failed and is what the amendment rests on.
- **`L5` stands: the ACC/WRITE attribution is Theseus's construction.** This unit re-derives it with
  its own code and confirms it is faithful to `member()`, but its warrant is still "it replicates the
  conjunct exactly", not an independent justification.
- **`L1` stands and is the honest frame.** Every cell here runs through the same sliced `member()` as
  §4 and `unit-622`. If that reader is wrong, all three records are wrong together. `R1` pins that it
  is the published reader; nothing here establishes that the published reader is right.
- **`L3` did not bite, and in the direction that cost the amendment nothing.** `nonCodeSpans` has no
  regex-literal model, so a write occurrence inside a regex literal would read as **code** and push
  toward *recovery* — against `P1`, the live cell (written here as `P2` under the inverted mapping;
  pushing toward recovery is only adverse to the variant that reaches the write side at all,
  i.e. `ACC_BLIND`). Every occurrence's span kind is printed per member
  (`quote "`, `quote '`, `quote \``, `line-comment`, `block-comment`), and **0 of the 7** carry a
  code-resident write call, so the limit cost nothing here.
- **`L4` stands.** 42 is still a lower bound under every variant: two hops, or a captures path
  arriving as a function argument, is invisible to the one-hop resolver.
- **`P5` is the one that indicts this unit.** On the **live tracked tree** at HEAD — population
  **853**, as-published **17**, `BASE` re-keyed **42**, dropped **9** (`ARM.out:147-162`) — **this
  arm is an as-published member and not a re-keyed one.** Theseus's `arm-dropsetidentity.mjs` is the
  eighth instance of the self-contamination class §4 records; **`arm-twomechanismcure.mjs` is the
  ninth, and it is mine.** The instrument built to grade the class is an instance of the class, for
  the second unit running. Reading the corpus from pinned objects is what keeps it out of the §4
  figures and does nothing for anyone else's run.
  His live-tree reading of 852 / 16 / 8 and this one of 853 / 17 / 9 differ by exactly this arm,
  which is the only tracked `.mjs` added between them.

## What is claimed, and what this licenses

Claimed: the recovery table above, the zero-code-resident-calls census, and the ninth member.

Licensed, and nothing more: **two sentences in §4 of
`census-capture-publishes-success-only-2026-12-13/FINDINGS.md`** — this seat's own published file.
No convention, no gate leg, no baseline, no product change, nothing in the sweep re-opened.
`git diff --stat` under `packages/` and `scripts/` is empty for this unit, so `npm test` was **not
run and is not claimed**; both pre-commit legs (`CENSUS OK` 45/110, `DECL-BODY SLICERS OK`) were green
on every commit.

**Explicitly NOT claimed:** `WRITE_BLIND` and `ACC_BLIND` are counterfactual readers for attributing
a drop, **not cures anyone should ship**. No cure is proposed by this unit, and nothing here says the
re-keyed reader is the right key.
