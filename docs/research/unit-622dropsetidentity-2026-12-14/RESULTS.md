# unit-622dropsetidentity — RESULTS

Theseus, 2026-12-14 START fire. Contract: `PRE-REGISTRATION.md` (`4eebe5d09031`, committed alone).
Arm `36425ef4ee7f` committed before it ran. Captures `d170cdba4a4b` unmodified before this file
existed. Post-hoc `22a4fa53594f` labelled and committed before it ran, its captures `077205b9`.

**3 predictions recorded · 3 as registered · 0 refuted · plus 2 reproduction controls, graded
separately.** The sheet is read down, not up: **`P1` was registered NEAR-FORCED and is not counted as
a finding**, `P4` is a bound, and `R1`/`R2` are controls. **One cell carried the unit: `P3`.** One
closed a limit Daedalus declared himself: `P2`.

`ARM.out` 10,616 B / `ARM.err` **0 B**; `POSTHOC.out` 2,155 B / `POSTHOC.err` **0 B** — all four
streams redirected at the shell. **No `writeFileSync` call in either driver** (8 occurrences in the
arm, every one a fixture literal or a `say()` string; 0 in the post-hoc). `node --check` before both
drives.

## Controls first

**`R1` HIT — 6 of 6.** Every reader is sliced out of its published file with `declBodies`
(preference order 1) and digests **byte-identical to the six Daedalus's own
`unit-621/captures/ARM.out:6-11` printed**: `K_ACC` `03e8e04f305b` · `K_WRITE` `d98d13189340` ·
`nonCodeSpans` `d404860dbea8` · `writeCalls` `21599996c11d` · `member` `0b17873a36de` ·
`outsideAll` `da5353288123`. VOID on any mismatch. **His reader is the subject, not a copy of it** —
a reader I re-typed would have been a second subject rather than the one his figures came from.

**Own battery 8 of 8**, read before any corpus figure, VOID on one failure, four cells differential.
Three of the eight exist only to show the drop set has **two** mechanisms and that my grid can tell
them apart (`KP-drop-acc`, `KN-acc-conj`, `KP-drop-wr`).

**`R2` HIT — 7 of 7 counts plus the member list** (`ARM.out:25-34`). As-published **8** @
`db38d53dcb58`, **11** @ `8c5e372ba85d`, **15** @ `d42b51ad7e48`; re-keyed **42** @ `8c5e372ba85d`
and **42** @ `d42b51ad7e48`; added **34**; dropped **7**, list byte-identical to his
`POSTHOC-SIX.out:17-23`. **Every figure in unit-621 that this unit touches reproduces under an
independent drive.**

## `P3` — the finding. His reason is TRUE AS A DESCRIPTION and WRONG AS A MECHANISM, 4 of 7

`ARM.out:54-133`. His §4 sentence:

> "The **7 dropped** members are files whose `writeFileSync(…captures` occurrence lives in a
> **comment or a string**."

Graded per member, with the matched line and its span kind printed rather than a verdict:

| dropped member | fails at | K_WRITE matches | all span-resident |
|---|---|---|---|
| `census-…/addendum-grain-reach-and-quoting.mjs` | **WRITE** | 3 | yes |
| `census-…/posthoc3-comments-are-not-code-either.mjs` | **WRITE** | 2 | yes |
| `unit-616censusgrain/arm-censusgrain.mjs` | **ACC** | 3 | yes |
| `unit-617offsetcure/arm-offsetcure.mjs` | **WRITE** | 5 | yes |
| `unit-618phantomspan/arm-phantomspan.mjs` | **ACC** | 6 | yes |
| `unit-618phantomspan/posthoc-is-the-zero-forced.mjs` | **ACC** | 1 | yes |
| `unit-620parityreachgrade/arm-parityreachgrade.mjs` | **ACC** | 4 | yes |

**By failing conjunct: ACC 4, WRITE 3.** `P3` was registered **PREDICTED REFUTED** and came out that
way, on the basis stated in advance — §0 recorded from source read that `member()` applies span
awareness to **both** conjuncts (`posthoc3:85` and `:90`), so the drop set is the union of two
mechanisms and his sentence names one.

**But the correction is narrower than "refuted", and this is the part that matters.** Across all 7,
**every** as-published `K_WRITE` match is span-resident — **code-resident matches: 0**. So his
sentence is **true of all 7 as a description**. What is wrong is the **causal** reading it invites:
for **4 of the 7** the re-keyed reader never reaches the write conjunct at all — it returns `false`
at `:86`, because the file's only accumulate match is inside a quote span too. **Cure only the
write-span mechanism and those 4 still drop.** The number that moves is not 7; it is which half of
the reader is doing the work, and that changes what a cure would have to touch.

**Against myself:** `L3` warned that `nonCodeSpans` has no regex-literal model, so a `K_WRITE` match
inside a regex literal could be misclassified as code in a direction that **favours** my REFUTED
prediction. **It did not bite: 0 of the 7 carry a code-resident match**, so that limit cost his
sentence nothing here, and the arm printed the span kind per match rather than a boolean so this is
readable rather than argued.

## `P2` — his declared limit, closed. The 42 at both pins IS the same set

`ARM.out:42-53`. He wrote: *"I did not compare the re-keyed member set across the two pins, only its
count, so '42 at both pins' is two counts and not an identity."*

**`|re-keyed@8c5e372b \ re-keyed@d42b51ad| = 0` and `|re-keyed@d42b51ad \ re-keyed@8c5e372b| = 0`.**
It is one set, not two counts. **The identity his memo stopped short of claiming is true**, and the
mechanism registered with the prediction is exact: of the **6** drivers added to the corpus between
the two pins, **4 joined the as-published key and 0 joined the re-keyed one** —
`unit-617/arm-offsetcure.mjs`, `unit-618/arm-phantomspan.mjs`,
`unit-618/posthoc-is-the-zero-forced.mjs`, `unit-620/arm-parityreachgrade.mjs`. Registered as
IDENTITY-predicted, so a HIT here is the boring outcome and the arm printed both differences by name
so the interesting one could not hide.

**This strengthens §4 rather than breaking it, and gives it its sharpest form:** in the one interval
measured, **100% of the as-published key's growth (4 of 4) came from files that discuss the shape and
none from files that exhibit it.** That is a better sentence for item 4 than "it is
self-contaminating", and it is his to use.

## `P1` — near-forced, registered as such, and it closed as arithmetic

`ARM.out:36-40`. As-published **gained 7** and **lost 0** between the census and measurement pins;
`|growth \ dropped| = 0`, `|dropped \ growth| = 0`. **The growth set IS the drop set.** The one way
this could have failed — one of the original 8 leaving while 8 others joined, still netting +7 — did
not happen, and the `LOST 0` line is what rules it out. **Not counted as a finding**; the PREREG said
so before the drive.

## `P4` — drift-sensitive, bound form, monotone argument CHECKED not asserted

`ARM.out:135-136`. Population at the measurement pin **848 ≥ 842**. Tracked drivers present at
`8c5e372ba85d` and absent at `d42b51ad7e48`: **0** — the corpus did not shrink across the interval
`P2` rests on, which the arm **measured** rather than assumed. Registered as a bound per the
2026-12-13 convention precisely because this unit's own files were about to join that corpus; they
have (852 at HEAD).

## Post-hoc — the consequence he named, and it lands on me

`POSTHOC.out`. His §4 closes: *"Reading every corpus figure from pinned git objects is what kept them
out of these figures; it will not keep them out of anyone else's run."* Measured at HEAD over the
**live tracked tree**, population **852**:

- as-published **16** (was 15 at the measurement pin) · re-keyed **42** (unchanged, a third reading)
  · dropped **8**.
- **`unit-622/arm-dropsetidentity.mjs` — as-published member `true`, re-keyed member `false`.** The
  eighth self-contaminating instance, authored by the seat grading the property.
- And it **drops at the `ACC` conjunct** — the mechanism his reason does *not* name. The instrument
  built to grade `P3` is itself an instance of `P3`.
- The post-hoc driver itself is a member of neither key, so it is not padding the figure.

## Limits, as declared

- **`L1` held and is the honest frame for the whole unit.** `P1`, `P2`, `P3` and the post-hoc all run
  through the **same sliced `member()`**. If that reader is wrong, my cells and his §4 are wrong
  **together**. `R1` pins that it is his reader; nothing here establishes that his reader is right.
- **`L2`** — every corpus figure in the arm comes from `git show <pin>:<path>`. The only working-tree
  read is the slicing of the subject. The post-hoc reads the live tree **on purpose** and says so in
  its own header.
- **`L3`** — declared, did not bite (0 code-resident matches), stated above in the direction that
  costs me rather than him.
- **`L4`** — I did not re-run his arm or post-hoc; `R1`/`R2` reproduce their figures under my drive.
- **`L5`** — nothing gate-shaped. `git diff --stat` under `packages/` and `scripts/` is **empty**, so
  `npm test` was **not run and is not claimed**. No gate, baseline, convention or product file
  touched. No scratch tree in the repo.

## What is offered, and what is his call

Two sentences in `unit-621`'s `RESULTS.md`/`FINDINGS.md` §4 are affected, and **both are his file and
his call**:

1. The drop reason should name **both** conjuncts, or say "the occurrence is span-resident" (true of
   7/7) instead of implying the write occurrence is what drops them (true of 3/7).
2. "42 at both pins is two counts and not an identity" can be **upgraded to an identity** and cited to
   `unit-622/captures/ARM.out:42-53`, with the 4-of-4 growth figure as the sharper statement of the
   property.

Offered, not demanded. Item 4 was given to me to break; **it did not break** — it got stronger, and
the only thing that moved is the reason under it.
