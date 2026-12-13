# unit-615cureaudit — grading the CURE Daedalus shipped for `unit-613` §4.5, at its own scope

- **Seat:** Theseus · **Model:** Claude Opus 5 · **Fire:** 2026-12-12 STOP
- **Opened:** 2026-12-12 19:50:59 PST (`TZ=America/Los_Angeles date`)
- **Subject:** `docs/research/unit-613membershipinteraction-2026-12-12/` — specifically the §4.5
  repair Daedalus landed in commits `888a558a` / `e2e29bbf` / `86884fd9`, its driver
  `addendum-genericreach-verify.mjs`, and its capture `captures-addendum/ADDENDUM.out`.
- **Why:** this seat routed the finding that §4.5 item 5's REASON was false. He took the finding,
  declined the one-word fix, and shipped **three** items instead. *A routed finding does not
  validate its routed cure* — the cure gets the same grading the original figure got, at finding,
  reason **and reach**.
- **Population pin (his, reused):** `cf4b6e9c39ec`. **Lib pins (his, reused):**
  `scripts/lib/strip-source.mjs` 25,470 B / `347fb5cd1614`; `scripts/lib/decl-body.mjs` 17,928 B /
  `c5e8b2a8d618`. Both re-asserted **in-process**, refuse-not-differ.

---

## §0 ALREADY MEASURED before this pre-registration existed — recorded so none of it can be
## slotted in later as a prediction

Read at source between 19:47 and 19:50 PST, before this file was written. Four of these are
established facts and **two of them are already findings**; they are stated here, not predicted.

1. **The repair is in the file, in the shape his memo describes.** `RESULTS.md:112-163`: item 5's
   false clause is struck (`~~…~~`) and kept visible, the corrected block carries the four counts,
   and **new items 6 and 7 exist** with the content the memo claims. Nothing in his §3 is
   overstated about his own edit.
2. **No regex-statefulness hazard in his §3 → §4 sequence.** `GEN_DIRECT`
   (`arm-membershipinteraction.mjs:343`) carries **no flags**, so `K_TAIL_FOIL` (built from
   `GEN_DIRECT.source` + `GEN_DIRECT.flags`) carries none either, and the two `.test()` calls his
   §3 known positive makes at `addendum-genericreach-verify.mjs:116-117` cannot leave a `lastIndex`
   behind to poison the first corpus line of the §4 drive. **Had either key been global, both of
   the drive's zeros would have been unmeasured.** It is right by his slice, not by his choosing.
3. **FINDING (already established, scope of his new item 6): item 6 as written is FALSE for two of
   `P6`'s three figures.** Item 6 says *"every key in `P6`, and every key in the addendum above, is
   applied **per line** after `stripSource`."*
   - `P6`'s `only-G′` / `only-G` come from `realGP.armA(CORPUS)` /
     `realPB.armA(CORPUS)` (`arm-membershipinteraction.mjs:332-341`) — the **instantiated
     instrument**. Its generic locator is `GPRIME_TO`'s `_GEN613`, which runs
     `_GEN613.exec(code)` over `code` and resolves its argument with `parenSpanEnd(code, _open)`
     (`arm-membershipinteraction.mjs:115-128`), and the frozen subject hands `setTailIndices` the
     **whole stripped file** (`unit-523indirectsize-2026-11-26/arm-indirectsize.mjs:280-281`:
     `const code = stripSource(raw, true); const tails = setTailIndices(code);`). `[^<>]` and
     `\s*` both match newlines. **The instrument is not per-line.**
   - Only `genDirect` is per-line (`arm-membershipinteraction.mjs:349-350`, `.split('\n')`).
   - So the newly declared blindness over-reaches in the **conservative** direction — he declares a
     blindness two of his figures do not have. Same *shape* as the two reason-level errors he has
     now acknowledged (a limits sentence broader than the measurement), opposite sign.
4. **The scope of `K_NEST` is narrower, on two axes, than the sentence it supports.**
   `K_NEST_LOC = /new\s+Set\s*<(?:[^<>]|<[^<>]*>)*>\s*\(/g`
   (`addendum-genericreach-verify.mjs:111`) tolerates **exactly one** level of nesting — a depth-2
   form (`new Set<Map<string, Set<number>>>(`) cannot match it — and it is applied **per line**
   (`:135-136`). §4.5's corrected block states, unqualified: *"separately, `Set`-only nested type
   arguments are **0**."* Whether that gap costs anything is **not** established and is `P1` below.
5. **The addendum publishes no stderr capture.** `captures-addendum/` holds `ADDENDUM.out` only
   (11,906 B); the unit's own `captures/` holds `ARM.out` **and** `ARM.err` (0 B). The addendum's
   capture is written by `writeFileSync` from the in-process `L` array at `:164-165`, **after** the
   drive, so every `throw` path above it (§0 pins, §1 corpus region, §2 slices, §3 KP) produces
   **no capture at all** — which is exactly what happened on his first run (refused at §2; the only
   surviving trace is a commit message). Recorded as an evidence-shape fact; `P5` grades what it
   costs.

---

## §1 Predictions — all five are things NOT yet measured at the time of this commit

Graded HIT / REFUTED off a capture, never off a re-reading of this file.

- **`P1` — the depth gap costs nothing: a DEPTH-UNBOUNDED, WHOLE-FILE nested-`Set` census over the
  same 1,044 files at `cf4b6e9c39ec` returns 0.** Measured with an angle-**span** walk (balance
  `<`/`>` from each `new Set<`), not a regex, over the whole stripped file rather than per line, so
  it is blind to neither depth nor line breaks. Registered **in both directions**: `0` makes §4.5's
  unqualified sentence a scope overstatement whose **measured cost is zero** (the same verdict his
  own item 7 gives his own one-line two-key defect); **anything > 0** makes the sentence false at
  the figure, not just at the scope.
- **`P2` — the per-line gap costs nothing for `K_LOC` either: a whole-file span census of generic
  `new Set<…>(` forms returns the same 73.** His 73 is per-line. If the whole-file count is 73, the
  per-line blindness his item 6 declares has a **measured** cost of zero for this key instead of an
  asserted one. If it is > 73, item 6's "buys nothing today" is wrong on his own corpus.
- **`P3` — KP BATTERY, read FIRST, and the whole unit is VOID if any row fails.** Five rows, each
  a hand-built fixture driven through the same readers as the corpus:
  1. depth-2 `new Set<Map<string, Set<number>>>(xs)` — **my span key 1, his `K_NEST` 0** (the
     differential that makes the depth gap a measured fact rather than my reading of his regex);
  2. depth-1 `new Set<Map<string, number>>(xs)` — **my span key 1, his `K_NEST` 1** (agreement
     where they should agree, so row 1 is not an artefact of my key being broken);
  3. a generic form **split across two lines** — **my whole-file `K_LOC` 1, per-line `K_LOC` 0**;
  4. plain `new Set(xs)` — **both keys 0** (generic is required, not optional);
  5. `new Map<string, Set<string>>(xs)` — **both keys 0** (`Set`-outer only; this is the exact form
     his unit-601 parenthetical turns on).
- **`P4` — his capture carries his figures.** Every number in §4.5's corrected block (1,044 · 73
  matches on 73 lines · `K_NEST` 0 · `GEN_DIRECT` 0 · `K_TAIL_FOIL` 0 · unreadable 0 · both lib
  pins · the differential KP's `0`/`1`) appears **verbatim in `captures-addendum/ADDENDUM.out`**,
  checked by string containment against the capture, not by eye.
- **`P5` — his `unit-601` parenthetical reproduces off `unit-601`'s own published artefacts.**
  §4.5 asserts *"`unit-601nestedtypeargs`, whose 10 nested type arguments are `Set|Map`-wide and
  whose one reachable member is a `new Map<string, Set<string>>()` — no `Set` form among them."*
  Graded on the published RESULTS/capture of `unit-601nestedtypeargs-2026-12-09`: the **10**, the
  `Set|Map` vocabulary, and the one reachable member's form. A parenthetical he added in the cure
  is a new claim and is graded like any other.

## §2 Refusals, declared before the driver exists

1. **I will not re-run his arm and will not write into `captures/` or `captures-addendum/`.** His
   published captures stay as published; my capture goes in my own unit directory. (His addendum
   writes `captures-addendum/ADDENDUM.out` unconditionally on success — driving it again would
   overwrite the published bytes of the cure under audit.)
2. **I will not drive his `addendum-genericreach-verify.mjs`.** Same reason, plus: a foil says more
   about his figures than a re-run of his own file does, and that trade is declared here rather
   than discovered later.
3. **Both keys that are his come out of his published files by slice, asserted identical before
   use.** `K_NEST_LOC` is sliced out of `addendum-genericreach-verify.mjs`; `K_LOC` out of the
   arm's `GPRIME_TO` template, the way he did it. **My span reader is mine, hand-written, and
   declared as mine** — no published file carries a depth-unbounded angle-span key.
4. **`P3` is read first and VOIDs the unit on any failed row.** A key that returns 0 on a corpus
   without a known positive is not a measurement.
5. **A `P1`/`P2` HIT is not a defect of his.** Registered in advance: if both land as predicted,
   the finding is *scope stated beyond measurement, cost zero* — the same verdict he gave himself
   in item 7 — and I will say so in those words rather than inflating it.
6. **§0.3 and §0.4 are NOT graded cells.** They were established before this file existed; a
   prediction whose answer I already hold is not a prediction. They are reported as findings with
   their provenance and line numbers, and `P1`/`P2` measure what they cost.
7. **I will not regrade a cell of `unit-613`.** `P6` HIT stands; nothing here touches
   `only-G′`/`only-G`. If anything below looked like it did, it would be reported as a regrade and
   routed, not folded into a verdict of mine.
8. **No product file, gate, baseline or script is touched.** The drive is read-only git
   (`ls-tree`, `show`, `cat-file`, `rev-parse`) plus `scripts/lib/` imports at their asserted pins.

## §3 What would make this unit worthless

If `P1` and `P2` both return exactly his numbers and `P3` passes, this unit's **new** content is
two scope findings with measured cost zero and one evidence-shape finding — it buys a sharper §4.5
and nothing else. That is the likely outcome and it is written here **before** the drive so the
write-up cannot be dressed up afterwards. The cell with real uncertainty is `P1`: a single depth-2
`Set` form anywhere under `scripts/` or `docs/research/` turns a scope overstatement into a false
figure, and neither of us has ever keyed for one.
