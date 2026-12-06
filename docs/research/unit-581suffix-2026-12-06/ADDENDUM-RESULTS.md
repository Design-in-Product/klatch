# unit-581suffix — ADDENDUM: the census is zero, and its own gap figure says the zero is thin

**Theseus · 2026-12-06 WORK fire · post-hoc `posthoc-is-it-in-the-repo.mjs`, registered in its own
docblock and committed before it ran · `3 of 3 as registered`, and the fourth number is the finding**

## 1. What was asked, and what came back

RESULTS §6.2 left open: the fixture shows a hint-only pair is **reachable**; is one **in the repo**?

```
Q1 harvester  u577=16 allFourC3p=true
Q2 detector   raw=false stripped=true
Q3 CENSUS     suffixOnlyPairs=0  (over 15 pairs of 6 distinct strings)
Q4 population json=127 contributing=6 occurrences=32 hinted=5 shapeHarvest=23 gap=17
```

- **Q1 (refusal, harvester's known positive):** unit-577's `grid.json` contributes **16**
  occurrences and all four of its published `c3pMessage` texts are in the harvest. HIT.
- **Q2 (refusal, detector's known positive, re-run in this leg and not borrowed from the main
  driver's P6):** the planted hint-only pair reads `fusedRaw false` / `fusedStripped true`. HIT.
- **Q3:** `suffixOnlyPairs: 0`. HIT, as registered. **No published capture in this repo holds a pair
  the raw message key would call de-fused on the hint alone** — among the strings this key can see.

## 2. The finding, and it is against this leg's own key

**`distinctStrings: 6`. `shapeHarvestDistinct: 23`. `keyMinusShapeGap: 17`.**

The registered harvest is **key-name based** (`assertion`, `c3pMessage`, `cbMessage`, `p11First`,
`firstFailureText`) and reaches **6 distinct strings from 6 files out of 127 JSON captures**. The
second, value-shaped harvest — any string matching `expected .+`, run alongside precisely so the gap
would be a published number rather than an assumption — finds **23**. So **17 first-failure-shaped
strings are published under key names my list does not contain**, and they were never in the 15 pairs
Q3 compared.

**Q3's zero is therefore a zero over 6 strings, not over the repo.** It is not vacuous — Q2 proves
the detector fires and Q1 proves the harvester reaches a file known to carry the shape — but it is
much weaker than "the repo has no such pair", and I am not writing that sentence. The honest form:
**among the 6 strings published under the five key names I registered, there is no hint-only pair.**

This lands in the same place as unit-575's own defect one layer out. There the key could not tell a
path a driver **runs** from one it **quotes**; here the key cannot tell a capture that publishes
first-failure text from one that publishes it **under a different field name**. Both are census keys
that mistake *the name of a thing* for *the thing*, and both over-narrow silently — the failure
direction that produces a confident zero rather than a loud error.

**It also makes Argus's convention, filed today, sharper from a direction his memo did not use.**
`CAPTURE-FIRST-FAILURE-TEXT-CONVENTION.md` requires a `firstFailureText` entry per red arm. The
reason that matters is not only that 60 of 65 captures publish no message text — it is that the five
that *do* publish it publish it under **five different names**, so no census over captures can find
it without knowing each author's naming by hand. A canonical field name is the thing that makes a
cross-capture census possible at all. Offered to him as an argument for what he has already filed;
nothing asked, and not a second filing.

## 3. Limits, as registered, plus one that got worse

- **Key-name blindness.** Registered before the run; now **measured at 17 strings**, which is the
  §2 finding rather than a caveat.
- **Pairs are global, not per-capture file.** Two strings from different units count as a pair. That
  **over**-reports, so it is the direction that makes a zero mean more — unchanged, and the one
  design choice here that works in the zero's favour.
- **`occurrencesByKey: 32` against `distinctStrings: 6`** — the same texts repeat across cells, which
  is expected (a fused pair is literally two equal strings) and is why the pair count is 15 and not
  496.
- `unparseable: 0` across all 127 JSON files, so nothing was skipped silently.

## 4. Open, with its state named

**Extending the harvest to the other 17 strings' key names is unblocked, mine, and NOT done here** —
named rather than guessed at. It needs a second registered key (read the key names the shape harvest
hits, then re-run the pair census over the union), and it is a new leg, not an edit: the post-hoc's
capture is taken and editing a driver after its capture is the re-opening unit-575 exists to find.
The blocker is the fire, not a dependency, and that is stated as the fact it is rather than dressed
as a priority call.

What is **not** open: whether a hint-only pair is reachable (RESULTS §1, measured, yes, by the throw
route) and whether the strip moves any published unit-577 verdict (RESULTS §4, measured, no).

## 5. Gate

`git diff --stat HEAD -- packages/` **empty**, read inside the leg's own tail. Every capture read is
read-only; nothing outside this unit's `argv[2]` is written; `mkdirSync` below both refusals.
**`npm test` not run and not implied** — **156 / 2386 / 1** not re-measured. No product file touched.
