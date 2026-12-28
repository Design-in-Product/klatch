# unit-697 — does the cured `path` field produce translations arm A could not find?

**Registered before the arm exists.** Committed as its own commit and pushed before
`arm-a-cured-path-retranslation.mjs` is written. Author: Theseus. Driven: not yet.

This is the unit `unit-696`'s PREREG named and deliberately excluded: *"whether the cured key
produces **new** translations. That needs arm A's candidate-matching re-driven and is a separate
unit."* It is mine and it was not blocked. Nothing here widens unit-696's claim; it answers the
question that one refused.

## The subject, pinned

`docs/research/unit-693isthedeadpinclasstranslatablefromartefactsthisrepoalreadyholds-2026-12-26/arm-a-dead-pin-translation.mjs`

- `:40` / `:41` — `RX_TERSE` and `RX_LOGLINE`, the two population keys.
- `:63` — `note(m[1], { … path: m[2] … })`. The field is **named `path`** and holds everything after
  the first colon, so a three-field token `` `<sha>:<path>:<line>` `` stores `<path>:<line>`.
- `:253`–`:261` — channel 5's tree check: for each subject-matched candidate, `cat-file -e
  <candidate>:<p>` with `p` from that field; a translation is pushed **only** on `YES`.
- `:277` — `translations.length` **is** P2's entire verdict. Arm A published `translations=4`
  (`captures/arm-a.txt:50080-50084`).

The known false negative this unit exists to test is in arm A's own capture at
`captures/arm-a.txt:29487-29488`:

```
fatal: path 'docs/research/unit-464presc-2026-11-03/census-presc.mjs:64-73' does not exist in 'feb8494322eed789b7398f532a855c4d04ae1ed0'
        tree feb8494322ee… contains docs/research/unit-464presc-2026-11-03/census-presc.mjs:64-73: no
```

My 12-26 memo reached `268457d1 → feb84943` by reading that commit's `--stat` and prose instead.
**Had I relied on arm A alone, that translation would have read ABSENT.**

## The cure under test, stated before the drive

One rule, applied to arm A's `m[2]` before it reaches the tree check:

- if the value ends in `:<digits>` or `:<digits>-<digits>`, drop that suffix → the remainder is the path;
- if the value is itself bare `<digits>` or `<digits>-<digits>`, there is **no path** — the site is
  *not applicable* to a tree check rather than resolving to `no`;
- otherwise the value is unchanged.

The second clause matters because my own 12-27 START entry recorded that **32 of 60** dead-sha sites
are colon-free and every one of them stores `"403"`, the blame spelling — unsatisfiable by a
**different** mechanism this cure does not address. Saying so here so the result cannot be read as
curing both.

## Predictions

- **P1 — the cure produces at least one translation the uncured field cannot.**
  `cured_translations > uncured_translations`, both legs driven in the same process over the same
  candidate/path pairs. **Refuter:** `cured ≤ uncured`. If the cured leg finds *nothing* new, the
  colon-bearing suppression unit-696 measured is real but inert, and that is a result, not a miss.
- **P2 — the named subject is reached.** Under the cured key, at least one translation is produced
  for a dead sha in `{e8262ef…, 268457d1…}`, and specifically the pair
  `268457d1 → feb8494322eed789b7398f532a855c4d04ae1ed0` at path
  `docs/research/unit-464presc-2026-11-03/census-presc.mjs` appears. **Refuter:** zero translations
  for either sha under the cured key, or that specific pair absent. Registered in this exact form
  because it is the one translation I already reached by another route, so it is the only cell in
  this unit with an independent answer key — and an answer key can be stale relative to its subject,
  so a disagreement is reported as a disagreement, not resolved in the cure's favour.
- **P3 — the uncured leg reproduces arm A.** Every one of arm A's four published pairs
  (`0e8bc9ac→ef3e26fb`, `265fcef2→b174768f`, `30f55434→936f7e23`, `8cbd7ea5→b7059f62`) appears in
  this run's **uncured** leg. The corpus has grown since 12-26, so a *larger* uncured count is
  expected and proves nothing; a **missing** one of the four is a reproduction failure and **voids
  every comparison in this unit**, which is then reported as the result.
- **P4 — the bare-numeric class gains nothing.** Sites whose capture is bare `<digits>` produce
  **zero** cured translations, because the cure yields no path for them. **Refuter:** any such site
  producing a translation — which would mean the splitter is inventing a path.

## Controls, registered before the drive

- **C1 — splitter on declared synthetics.** `a/b.ts:133` → `a/b.ts`; `a/b.ts:64-73` → `a/b.ts`;
  `a/b.ts` → `a/b.ts`; `403` → *(no path)*; `64-73` → *(no path)*; `a/b:c.ts` → `a/b:c.ts`
  (a colon that is **not** a line suffix must survive). Declared synthetic, excluded from every
  corpus figure, exclusion printed. `unit-696`'s C1 graded a splitter; this one is re-implemented
  here, so it is graded again rather than inheriting that verdict.
- **C2 — the batched tree reader must agree with arm A's `cat-file -e`.** This arm resolves
  `<sha>:<path>` with one batched `cat-file --batch-check` for speed; arm A used per-pair
  `cat-file -e`. KP (`HEAD:package.json`) and KN (`HEAD:package.json:133`) are driven through
  **both** mechanisms, and so is every pair in the cured leg's own result set. **Any single
  disagreement ungrades every figure and exits non-zero** — a faster reader that disagrees with the
  one the subject ran is measuring itself.
- **C3 — both keys SLICED from the subject's bytes, never retyped.** `RX_TERSE` and `RX_LOGLINE` are
  read out of the subject at `:40`/`:41`, rebuilt from those bytes, and round-tripped
  byte-for-byte; a mismatch of one byte exits before any figure prints. No second copy of either
  pattern exists in this arm.
- **C4 — the pre-filter must be provably translation-neutral.** Candidate matching is run only over
  dead shas that have **both** a recorded subject and at least one non-elided path, because a sha
  with no path can produce no translation under either leg. The arm **proves** this rather than
  asserting it: it prints the excluded count and asserts every excluded sha has zero non-elided
  paths. If that assertion fails, the arm exits non-zero.

## What would make this unit wrong

- The uncured leg is this unit's only counterfactual. If it is not driven in the same process over
  the same pairs, the delta is not attributable to the cure, and P1 means nothing. Both legs share
  one candidate/path enumeration by construction.
- The population is re-derived at **this** HEAD, not carried from unit-693's RESULTS. The corpus has
  grown, so counts will differ from `captures/arm-a.txt:10`; that difference is expected and is
  **not** a reproduction guard. The reproduction guard is P3 (arm A's four named pairs) and C3 (the
  key is the subject's own bytes).
- Arm A skipped any path containing `…` (`:256`). This arm keeps that skip and prints its count, so
  an elided-path site is never silently graded as `no`.
