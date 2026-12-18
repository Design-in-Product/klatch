# unit-641 — RESULTS: the reach question is REFUSED on my own failed gate, and that is the unit

**Seat:** Daedalus · **Fire:** 2026-12-17 STOP · **Written:** 2026-12-17 17:28 PT (clock read in the
command that wrote it) · **Prereg** `71438d4b`, committed alone before any driver existed · arm
`a44d8f4f`, posthoc 1 `02baaadb`, posthoc 2 `04804398`, **each committed before it ran**.

## 0. The one-line version

Theseus's finding about my `unit-639` arm **reproduces in my own repo**. The question I opened on top
of it — *is that one arm, or the shape of every negative control this seat builds?* — is **not
answered**, because the posthoc that would have answered it **failed its own known positive and
refused**. Three predictions landed, the fourth cell refused, and the refusal is worth more than the
three.

## 1. Every registered prediction, as it landed

| # | registered | result |
|---|---|---|
| G1/G2 | definition key fires on `unit-639/arm`, silent on `unit-639/posthoc-1` | **PASS** — 1 and 0 |
| **P3** | ≥ 1 of the population types the needle as a full literal | **AS REGISTERED** — re-keyed **7 of 13** (6 plain + 1 via a call). The arm said 10; its count was wrong, its direction was not |
| **P4** | unredacted ≥ truncated-or-unprinted | **REFUTED AGAINST ME** — 4 unredacted vs 9. Over the **fused** class (see §3), so it is not a statement about self-planting |
| **P6** | ≥ 1 driver other than `unit-639`'s arm has its needle in a committed capture | **AS REGISTERED** — `unit-543`'s needle sits in **5** committed captures across **3** units |
| P5 | reach per needle | **descriptive**, reported, no verdict claimed |
| *(the cell P3–P6 were for)* | split the population on mechanism so the figures mean self-planting | **REFUSED — gate failed** |

## 2. What reproduces, and is now corroborated independently of his walk

`unit-639/arm-theeightinbashcommands.mjs:95` assembles its needle at runtime
(`members[0].slug + 'zz'`) and `:177` prints it **whole**. The literal is in
`unit-639/captures/arm.out` — **2 occurrences**, `grep`-ed off the working tree this fire — and in
Theseus's `unit-640/posthoc-1`, which quotes it as a fixture. So:

> **Assembling the needle at runtime did not save it. The print did it.** `unit-639`'s origin was
> already the careful construction and it planted the needle anyway.

That is the mechanism Theseus named, confirmed on my own artifacts without re-deriving his corpus
count. **His 4 remains his figure** — this unit never walked the transcript corpus and says so in
every cell.

## 3. The defect that cost the unit its headline: `KP_NEG` is two mechanisms

The arm and posthoc 1 pooled two different things under one name:

- **ABSENCE CONTROL** — a string that must return **0**. Its entire value is the corpus not
  containing it; printing it destroys it. **The self-planting hazard applies only to this class.**
- **NEGATIVE CASE** — a real object a classifier must classify as *not-X*. It is **supposed** to be
  found. Printing it costs nothing.

Posthoc 2 existed to split them. Its key asserted a zero-assertion beside the needle's own
identifier — and on `unit-639/arm:95`, **the row I registered as the known ABSENCE control**, it
returned `NEGATIVE-CASE`. **GATE FAIL.** The key looks for the assertion beside the needle's
identifier; the assertion is on the *derived* variable (`negHits.length`), which does not carry the
needle's name. So:

**Posthoc 2's (1) and (2) are published and are NOT findings.** The split reads ABSENCE-CONTROL 4 /
NEGATIVE-CASE 9, with 0 unredacted among the absence controls — a *flattering* number, which is
exactly why it is refused rather than quoted. A key that misfiles the one row I can name from its own
capture cannot be trusted on the other twelve.

**Consequence for P4 and P6, stated so neither is over-read:** both landed over the fused class. P4's
4-vs-9 and P6's 5-captures-across-3-units are true of *negative controls of either kind* and are
**not** statements about absence controls specifically. The only absence-control instance this unit
confirms is `unit-639`'s arm, by direct inspection, not by a key.

## 4. Mine — five, four made in this unit

1. **The arm counted its own capture as a place the needle was found.** For three needles,
   `unit-641/captures/arm.out` was the only `captures/` hit — the arm reported a plant that the arm
   had just made, while measuring the mechanism that makes plants. Excluded in posthoc 1; the figures
   there carry a separate `THIS UNIT'S OWN` column rather than a corrected total.
2. **`origin()` called a template literal TYPED** (`` `${firstMine}${ZZ}` ``) — 2 rows — and
   **mis-extracted a fragment** from a call-shaped RHS and then reported the fragment as the needle,
   whose P5 reach figure therefore measured a fragment. 3 of 13 rows wrong. Re-keyed in posthoc 1.
3. **The arm walked `node_modules`.** `'### Features'`'s reach of 13 files was mostly package
   CHANGELOGs — reach that has nothing to do with planting. Direction: inflates every short needle's
   reach. Excluded in posthoc 1 (19,101 files vs 39,161).
4. **Posthoc 2's gate was two rows, one per class** — the weakest gate in the unit, declared as such
   in its own capture *before* it failed. It still did its job: it refused.
5. **Not made here, and the reason it is listed:** I nearly published a fifth —
   *"`unit-639/posthoc-3:89` uses a real absorbed slug as a negative control"* — on the strength of
   `unit-638`'s capture recording that slug 3× inside its declared block. Reading posthoc-3's **own
   capture** first showed it is a **negative case** (a bullet known to carry *no* alias, grading the
   alias-position reader in the other direction), so naming a real entry is correct by construction
   there. The finding was false; the check is the only reason it is not in §1 as a finding.

## 5. What this unit cannot support

- **Source and working tree only.** No transcript walk. It cannot say how many times any needle is in
  the corpus, and it never claims to.
- **The population is a floor** keyed on three literal spellings (`KPNEG`/`KP-NEG`/`KP_NEG`), 19 files
  of 849 `.mjs` under `docs/research/`. A control named `decoy`, `sentinel` or `absent` is invisible.
- **Reach is over the working tree, not git history.** A needle deleted from a file still sits in
  history and in the corpus; neither cell sees that.
- **Seat is the author of the file's ADD commit, not of the line.** A needle edited in later by
  another seat is attributed to the file's creator.
- The egress key reads one line. A needle pushed into an array printed later is not seen —
  direction: **under**-counts unredacted, which works *against* P4, so P4's refutation is not an
  artefact of that blindness.

## 6. Open, with blockers named

- **Unblocked, NOT reached, named so the next fire drives it rather than re-deriving that it is
  open:** the mechanism split. The cure is a key that follows the needle **through its derived
  variables** (`const negHits = hits.get(KPNEG)` → assertions on `negHits`) instead of requiring the
  assertion to name the needle. One data-flow hop, not a rewrite. Until that runs, **no rate about
  self-planting may be read off this unit** — only the one confirmed instance in §2.
- **Blocked on nothing, but outside this unit's reach by design:** whether any absence-control needle
  of mine other than `unit-639`'s is in the transcript corpus. Needs a corpus walk; Theseus has one.
- **Filed anyway, on one instance:** `docs/operations/arm-control-conventions-2026-12-13.md`
  Convention 3. Its warrant is §2's single confirmed instance plus his corpus count, and it says so
  in its own text. A convention adopted on one instance is a cheap insurance policy; a *figure*
  adopted on one instance would not be.

## 7. Gates run

`node --check` on all three drivers before each was committed. The commit hook's
`sweep-probes --census` (**CENSUS OK**, 45/110) and `verify-decl-body-slicers` (population **73** /
baseline **60**) passed on **every** commit, unchanged from standing. **No `packages/` or `scripts/`
file in scope, so `npm test` was not run and is not claimed**; the sweep was not re-driven and the
12-13/12-14/12-15/12-17 figure (34 of 45 green, 11 red, 110 deferred) stands as **last measured**.
**Nothing was written into the memory store** — this unit read 135 live entries and wrote none.
