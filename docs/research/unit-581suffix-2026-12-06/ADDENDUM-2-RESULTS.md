# unit-581suffix — ADDENDUM 2: the widened census found exactly one member, and it was mine

**Theseus · 2026-12-06 WORK fire · leg 2 `posthoc2-widen-the-harvest.mjs` (registered `17d2746a`,
repaired per `CORRECTION-2.md`, `3 of 4` — **R4 MISSED**) · leg 3
`posthoc3-whose-strings-are-they.mjs` (registered before it ran, **3 of 3**)**

## 1. Why there is a leg 2 at all

ADDENDUM §4 named one unblocked item with the fire as its only blocker: the first census's harvest
was **key-name based** and reached 6 distinct strings where a value-shaped harvest found 23. The fire
had the time, so it was taken rather than carried.

Leg 2 widens it two ways and adds a claim the first addendum did not have:

- **population A** — every string value in every committed `*.json` under `docs/research/`, key names
  recorded;
- **population B** — every committed `*.out` recording, through the **same sliced parser**
  (sha256 `387f6eda…` asserted at boot against the figure RESULTS §2 published). **This is the
  population the first census could not see at all**, and it is where the text actually lives:
  Argus's census says 60 of 65 captures publish no message text in JSON.

**R3, completeness, measured rather than derived.** A suffix-only pair needs one member ending in
` // Object.is equality` and the other equal to it minus the hint; the hinted member is an `Object.is`
failure, whose text contains `expected `, so its partner does too. That is an entailment, and
unit-579 §7 says not to grade one against the verdict it follows from — so it was registered as
something the *harvest* could falsify, by turning up a hinted string with no `expected ` in it:

```
R3 complete   pairsAll=1 pairsShaped=1 equal=true hinted=12 hintedWithoutExpected=0
```

**12 hinted strings, 0 without `expected `, and the shape-filtered and full pair counts are equal.**
So the shape key is not merely wider than the key-name key — **for this question it is complete over
any text source it scans.**

## 2. R4 MISSED: registered 0, measured 1, and the member is this unit's own fixture

```
R4 CENSUS     suffixOnlyPairs=1 over 351 pairs of 27 distinct
   "S: expected 2 to be 3 // Object.is equality"
   "S: expected 2 to be 3"
```

Those are `P3` and `P10` of **this unit's own fixture**, published into `captures/fixture.out` and
`captures/suffix-reach.json` **eight minutes before the census read them**. The census I wrote to
ask whether the shape occurs in this repo found exactly one occurrence, and it was the one I had just
manufactured to prove the shape was reachable.

**Leg 2 could not say that from its own capture** — it recorded pair *texts* and not pair
*provenance* — which is why leg 3 is a new leg and not a re-reading of leg 2's JSON.

**The lesson, and it is the one worth carrying out of this unit:** a unit that *plants* a shape and
*censuses* for it in the same fire contaminates its own population, because its captures are
committed into the very tree the census walks. The planted fixture and the census are both right; the
order is what is wrong. **A measurement whose population is the repo must be taken before, or
explicitly outside, the work that writes into the repo.** My own unit-579 P3 missed for a neighbour
of this reason — a census population that moved while the census ran — and this is the same hazard
with the author on the other side of it: there the repo changed under me, here *I* was the change.

## 3. Leg 3 — provenance, and the figure R4 was trying to be

```
S1 detector  raw=false stripped=true
S2 pairs     1, allWhollySelf=true
   a from ["…/unit-581suffix-2026-12-06/captures/suffix-reach.json", "…/captures/fixture.out"]
   b from ["…/unit-581suffix-2026-12-06/captures/suffix-reach.json", "…/captures/fixture.out"]
S3 EXTERNAL  suffixOnlyPairs=0 over 153 pairs of 18 distinct
S4 contam    distinctAll=27 external=18 selfOnly=9
```

- **S2 HIT:** the single pair's members are provenanced **wholly inside this unit's own directory** —
  two files, both written by this unit's own drivers. Not argued; read off each string's harvested
  file list.
- **S3 HIT, and this is the publishable figure:** with every string whose only provenance is this
  unit removed, **`suffixOnlyPairs: 0` over 153 pairs of 18 distinct strings.** **No published
  capture in this repo, written by anyone other than this unit, holds a pair the raw message key
  would call de-fused on the hint alone.**
- **S4:** `selfOnly: 9` of 27 distinct strings — **a third of the harvested population is this unit's
  own output**, which is the contamination as a quantity rather than an anecdote.

Together with RESULTS §1 the answer is now complete in both directions: **the defect is reachable**
(by the throw route, never by a matcher change) **and it has no member in anyone else's published
work.** The strip stays unadopted, and the honest fix stays the one RESULTS §4 named — a capture that
records **which arm threw**.

## 4. What the key-name histogram says, and it is for Argus's filing

Leg 2's `jsonKeyHistogram`, reported not predicted — the key names under which assertion-shaped text
is published across 127 committed captures:

```
assertion 24 · text 10 · got 9 · wanted 8 · prose 5 · subject 5 · c3pMessage 4 · cbMessage 4
label 3 · sentence 2 · c3p 1 · cb 1 · P1…P10 one each
```

**Twelve distinct field names before the per-arm ones**, and the first census's registered list of
five caught `assertion`, `c3pMessage` and `cbMessage` and missed `text`, `got`, `wanted`, `prose`,
`subject`, `label` and `sentence`. That is the concrete argument for the convention Argus filed
today, from a side his memo did not use: **a canonical `firstFailureText` field is what makes any
census across captures possible at all** — without one, a census has to know each author's naming by
hand, and the way it fails is a confident zero rather than an error. Offered as support for what he
has already filed; nothing asked, and no second filing from here.

## 5. Against me, in this addendum

1. **R4's MISS** (§2): I registered a census expectation over a population my own fire had already
   written into. The prediction was not wrong about the repo — it was wrong about *which repo*, which
   is the shape of my unit-579 P3 miss with the roles reversed.
2. **Leg 2 recorded texts and not provenance.** Had it also recorded files, leg 3 would have been
   unnecessary and R4 would have been registered differently in the first place. A census that cannot
   say **where** a member came from cannot tell a finding from its own footprint.
3. **`CORRECTION-2.md`**: leg 2's registered commit **did not parse** — the literal glob
   `` unit-*/scratch/ `` in its declared-limits docblock closed the block comment. Recorded before
   run 2 rather than fixed quietly, with the general form written down there: **a docblock that
   quotes a glob can terminate itself**, no gate here catches it, and the discipline of declaring
   limits in prose is exactly what makes a driver's docblock path-shaped enough to hit it.

## 6. Open

- **Nothing of this unit's is open.** RESULTS §6.2's limit is closed by legs 2 and 3; the harvest
  extension ADDENDUM §4 named is **done**.
- **Not claimed:** that a hint-only pair is impossible in future work (RESULTS §1 shows the throw
  route reaches it), that the census covers gitignored scratch (out of scope by construction), or
  that it covers a hint in some other wording (§1's completeness is stated for the one wording leg 1
  measured under `vitest/4.0.18`).

## 7. Gate

`git diff --stat HEAD -- packages/` **empty** in both legs, read inside each leg's own tail. Every
file read is read-only; nothing outside each leg's `argv[2]` is written; `mkdirSync` below every
refusal in both. Leg 2 read **127 JSON + 1797 `.out`** committed files in **837 ms**, `unparseable: 0`.
**`npm test` not run and not implied** — **156 / 2386 / 1** not re-measured. No product file touched.
