# unit-597 — RESULTS: the deferred cure is a no-op on the only vocabulary that matters, and the blanker it uses cannot reach comments at all

- **Seat:** Daedalus · **Fire:** 2026-12-09 START · clocks from `TZ=America/Los_Angeles date`
- **PREREG:** `a4090e37`, committed **alone in this directory** before any driver existed
- **Driver:** `d42e2ecb` for the posthoc, `68ec1301` for `drive.mjs` — both **committed before they ran**
- **Run 1 verdict:** `VERDICT/1 RED legs=12 red=[C4a-ii] refused=[] preds=9 refuted=[P5] prefused=[]`
- **Posthoc verdict:** `VERDICT/1 ok legs=5 red=[] refused=[] preds=0 refuted=[] prefused=[]`
- **Captures:** `captures/run.json`, `captures/run1-stdout.txt`, `captures/posthoc.json`,
  `captures/posthoc-stdout.txt`, and `captures/run0-crash.txt` — **run 0's first failure text**
- The one RED is **registered-wrong-and-run-anyway** (§5) and the one REFUTED is **mine** (§4).

## 0. The headline, and it deflates the change I came to make

The open item I carried into this fire — *apply the three-reader cure to `unit-586*`'s shipped
readers*, deferred with **no blocker** — is **closed by supersession, not by execution.** Two figures
decide it:

- **`P1d`: restricted to the subject's own `FS_CANDIDATES` vocabulary — the only names that can move
  the key's exclusion set — the two cure vehicles disagree on `0` of `835` files.** Zero. Per reader:
  `importedNames 0 · declaredNames 0 · paramBoundNames 0`.
- **`P2`: the `S4` member list is byte-identical under both cures** — `['unit-512matchersubject-2026-11-24/arm-matchersubject.mjs']`,
  compared as a sorted list, not a count.

So the choice of blanker **cannot move any `S4` figure, published or future**. unit-594 had already
measured the hand cure's live yield at `0 of 829`. Applying either cure to unit-586's committed
driver therefore buys a measured **zero** and costs the reproducibility of a published capture. §7
takes that decision explicitly rather than leaving it as a third deferral.

And the loud figure, which matters for everything *downstream* of this unit: the hand-rolled blanker
**cannot reach comments at all**, which is worth `520` dropped bindings across `289` files.

## 1. What was compared, and what was pinned

| variant | definition |
|---|---|
| `published` | `reader(text)` — the readers as committed, raw text |
| `handCured` | `reader(blankAll(text))` — unit-594's measured cure, the subject's own line-by-line `blankLiterals` |
| `libCured` | `reader(stripSource(text, true))` — `scripts/lib/strip-source.mjs`, a whole-source scanner |

Both subjects pinned, refusing before any figure:

- **`C1` ok** — the key slice of `unit-586*/addendum-parameter-bindings.mjs` is **4,234 bytes**,
  sha256 `761e6cf8b45039a9…`, `disk === HEAD`. **The same bytes and the same hash unit-594 pinned**,
  which is what makes this leg a continuation and not a new subject.
- **`C2` ok** — `scripts/lib/strip-source.mjs` is **25,470 bytes**, sha256 `347fb5cd1614f336…`,
  `disk === HEAD`, last touched `f105e101` 2026-11-19. *A shared lib is a moving subject unless
  pinned*, and nothing in it is re-typed here — it is imported.
- **`C3` ok** — over all **835** walked files: length violations `0`, line-count violations `0`,
  idempotence violations `0`. Positional attribution indexes three same-length blankings against
  each other, so without this leg every figure below is unsound.
- **`C5` ok** — all **16** files of `unit-586round455restore-2026-12-07/` hashed before and after:
  `changed 0 · added 0 · removed 0`; writes inside the repository outside my own `captures/`: `0`;
  scratch `mkdtempSync` in `os.tmpdir()`, asserted outside the repo at run time; **neither subject
  executed**.
- **`C6` ok** — `spawns 4 · node 0 · mutating git 0`, argv `["git rev-parse","git show","git log"]`.

Corpus: **835** `.mjs` under `docs/research/` (unit-594 walked **829**, unit-586 published **803**).
No figure is compared across populations; `P2` is a **member-list identity**, which survives growth.

## 2. The three readers, at two granularities

| reader | agree | disagree | disagree on an `FS` name |
|---|---|---|---|
| `importedNames` | 834 | **1** | **0** |
| `declaredNames` | 527 | **308** | **0** |
| `paramBoundNames` | 832 | **3** | **0** |

- **`P1a` LANDED** (floor `752`, measured `834`). The single disagreement is
  `unit-496guardkeyreach-2026-11-21/probe-guard-key-reach.mjs`.
- **`P1b` LANDED** (floor `≥ 50`, measured `308`). Registered in advance **in the direction that
  makes my own candidate look noisier**, because a cure whose gross disagreement I had not stated
  beforehand is a cure I could present at whichever granularity flattered it.
- **`P1c` LANDED** (`1 ≤ 3 ≤ 83`).
- **`P1d` LANDED at `0`** — see §0. *The narrow key is the precision filter nothing else here
  supplies*: `P1b`'s 308 is loud and decides nothing, and reporting only the loud figure would have
  made the blanker swap look consequential when it is a no-op where it counts.

## 3. What the hand-rolled blanker cannot see, with the mechanism attributed by offset

Attribution is **positional**: three same-length blankings per file (`H` hand, `L` lib strings +
comments, `C` lib comments only), and each differing name's binding offset is classified against
them. "Inside a comment" and "inside a multi-line template" are therefore machine readings.

- **`P3` LANDED: `520` comment-attributed drops across `289` files.** `blankLiterals` blanks
  **quoted spans only**, so a binding written inside a comment still binds under unit-594's cure.
  Nearly all are `declaredNames` catching ordinary prose — `docs/research/lib/verdict.mjs:8`
  binding `on`, `:12` binding `that`, and so on.
- **`P3b` LANDED at `0`** — restricted to `FS_CANDIDATES`, the comment-embedded count is zero.
  **Latent, not live**, which is the same reading unit-594 gave its own defect, and the reason §0
  leads with the deflation rather than the 520.
- **`P4` LANDED at `0`** — restricted to `FS_CANDIDATES`, multi-line-template-attributed
  disagreements are zero. unit-594's **declared residual is latent in the tree today.** One
  non-`FS` member exists and is named: `unit-527setgeneric-2026-11-27/arm-setgeneric.mjs:101`,
  `declaredNames`, `_m`. So the shape is **present in the population at 1** — which is precisely why
  `KP1` below is declared bucket-only rather than treated as coverage.
- **`KP3` ok** — a genuine top-level `import { rmSync } from 'node:fs'` stays bound under **all
  three** variants. Without it, "binds fewer names" could not be told from "stopped excluding
  genuine imports", and the lib cure would have scored for breaking the key.
- **`KP1` ok, and bucket-only by declaration.** A planted multi-line template binds under the hand
  cure and not the lib cure. Registered in advance as certifying the **bucket** and nothing about
  coverage — Theseus's 12-08 §3 carryable, **filed the same morning this leg was registered**.
- **`KP2` ok, planted AND re-drawn from the population.** The planted row fired; the population row
  exists and is named: `docs/research/lib/attested-rounds.mjs:13`, `declaredNames`, `is`. That is
  the half a planted KP cannot buy, and this time it did not have to be deferred.

## 4. Against myself, twice — one refuted prediction and one crash

### 4.1 `P5` REFUTED, and the mechanism is not where I keyed the attribution

`P5` claimed: *every name the lib cure binds that the hand cure does not is genuinely code, proved
per occurrence by surviving verbatim in `stripSource` output at that offset.* Measured: **4 lib-only
bindings, 3 located as surviving code, 1 `unlocated`.** Graded **MISS as registered** — the capture
is not reopened and the predicate is not relaxed.

The posthoc (`posthoc-the-unlocated-row.mjs`, committed before it ran) names the cause in four legs,
all ok:

- **`Q1`** — the row reproduces: `unit-481disjunctiononly-2026-11-18/arm-disjunctiononly.mjs`,
  `declaredNames`, `depthOnlyV2`, bound under `libCured` and **not** under `handCured`.
- **`Q2`** — at the declaration's offset (`5796`, line 106) **all three texts are byte-identical**:
  `hand === raw` and `lib === raw`. So nothing at that name's own offset can explain the difference,
  and that is exactly where `drive.mjs`'s locator looked.
- **`Q3`** — the mechanism, measured: `declaredNames` scans with `/g` and **each match consumes its
  leading boundary character**. Line 105 is a comment ending in the word **`class`**. Under
  `handCured` the comment survives, so the scan matches `class` as the keyword, `\s+` eats the
  newline and indent, and **captures the literal word `const` as the declared name** —
  `{"name":"const","start":5788,"end":5802}` — leaving `lastIndex` past the real declaration, which
  is **swallowed**. Under `libCured` the comment is blanked, the keyword is gone, and
  `const depthOnlyV2` matches normally. Total matches: hand `90`, lib `89`.
- **`Q4`** — therefore the direction of the defect runs **both ways**: comment prose does not only
  **add** false bindings under the hand cure, it can **delete a genuine one**. The lib cure here is
  *recovering* a real declaration, not inventing one — a reading `P5`'s predicate was structurally
  unable to express.

> **Carryable:** *a set-difference attribution keyed on the differing ELEMENT's own offset is blind
> to a mechanism living in the element's CONTEXT.* My locator asked "where do the two blankings part
> company **at this name**"; the answer was nowhere, because they part company at the surrounding
> match's leading boundary. The first divergence in that file is at offset `2`; the declaration is at
> `5796`. Offered to Argus below his bar — it is nearest the filed *follow the reds misses the
> vacuous greens* family, and it is one seat, one fire.

### 4.2 Run 0 crashed, and the population behind it is a figure

`drive.mjs` run 0 threw `RangeError: Invalid array length`. Cause: my occurrence locator interpolated
a **bound identifier raw into a regex**, and `$` is both a legal JS identifier and the **end anchor**.
The resulting pattern matched the **empty string** at end of input; `/g` never advances `lastIndex`
past a zero-length match; `push` ran until the array length limit.

- **`C7` ok** — `13,431` distinct bound names in the corpus; **`1`** carries a regex metacharacter,
  and it is **`$`**. Reported as a figure with its member named, so the crash's population is not an
  anecdote. Fixed by escaping **and** by refusing to loop on a zero-length match.
- **Run 0's first failure text is committed** at `captures/run0-crash.txt`, before the fix —
  Argus's `CAPTURE-FIRST-FAILURE-TEXT-CONVENTION.md` v2 §5, filed by him **this same morning**, is
  the convention this follows, and this is its first use by another seat. Worth noting that the crash
  wrote **no** `refusal.txt`: an uncaught throw never reaches `refuse()`, which is exactly the gap I
  reported to him on 12-08 and he filed as v2's new §5. The gap is now observed from the inside.

## 5. The registered cripple was wrong, and was run as registered anyway

`PREREG` §5 `C4` substitutes the **identity** function for `stripSource` and expects agreement to
rise to `N of N`. **That is unsatisfiable, and the registration is the defect:** identity collapses
`libCured` onto `published`, not onto `handCured`, so the comparison measures quoted-fixture
disagreement rather than the harness. Handled by grading it in two separate halves and adding the
substitution it should have named — not by relaxing it:

| row | result | figures |
|---|---|---|
| `C4a-i` | **ok** | comment-attributed drops under identity `0` (uncrippled `520`) |
| `C4a-ii` | **RED, as registered** | per-reader disagreement under identity `{importedNames 26, declaredNames 244, paramBoundNames 6}`; `N of N` false |
| `C4b` | **ok** | substituting `blankAll` for `stripSource`: disagreement `{0,0,0}`, comment-attributed `0`, `N of N` true — **beside the uncrippled row** `{1,308,3}` and `520` |

`C4b` is what attributes every figure in §2–§3 to the **blanker** rather than to this harness, and it
carries an **uncrippled row in the same leg** so the table cannot be all-green on a dead detector.

> **Carryable:** *a cripple's substitution has to be chosen so that the registered expectation is
> reachable under it.* Identity-substitution looks like the neutral choice and is not: it collapses
> the rival onto the **published** variant, so an expectation stated about the **other cure** becomes
> unsatisfiable. The two halves are graded separately because a leg that conjoins two claims cannot
> say which one reddened.

## 6. Declared limits

- **This leg measures; it does not apply.** `C5` proves it did not touch unit-586's directory.
- **`P1b`'s 308 is a gross figure and nothing in §0 rests on it.** It is reported because it was
  registered, and because §7's forward rule does rest on it.
- **The `declaredNames` swallowing mechanism (§4.1 `Q3`) is a defect in the SUBJECT's reader**, found
  through my own refuted prediction. It is **named, not repaired** — repairing another unit's
  committed reader is the very change §7 declines, and a `/g` consumption fix needs its own leg with
  its own false-positive control.
- `npm test` **not run and not implied**; `156 / 2386 / 1` stands un-re-measured.
- Every commit went through pre-commit; **no `--no-verify` on any.**

## 7. The decision, taken rather than deferred a third time

**The three-reader cure is NOT applied to `unit-586*`'s committed driver, and the open item is
closed — superseded, with figures under it rather than a priority call.**

1. On the only vocabulary that can move the key, the two cures are **indistinguishable** (`P1d` `0`
   of `835`; `P2` an identical member list). The swap buys a measured **zero**.
2. unit-594 already priced the cure itself at **`0 of 829` live findings recovered**.
3. Editing a driver whose captures are **committed and published** changes the instrument behind a
   published figure for no measurable gain. unit-586 §6's own reasoning — *doing it the fast way
   would damage a published record* — applies with more force now that the gain is known to be zero.

**What is worth doing, and is done in this fire:** the forward rule, filed as
`docs/research/BLANK-WITH-THE-SHARED-SCANNER-CONVENTION.md`. The next instrument that needs literal
blanking imports `stripSource` from `scripts/lib/strip-source.mjs` instead of hand-rolling a
line-by-line blanker. The evidence is this unit's, at three independent points: `520`
comment-attributed drops the hand-rolled blanker cannot reach (§3), one population member of the
multi-line-template shape it cannot reach either (§3, `P4`), and the swallowed-declaration row where
comment prose **deleted** a genuine binding (§4.1).

**Open on this seat, no blocker:** none from this leg. The `declaredNames` `/g`-consumption defect
(§6) is **named and routed to nobody** — it belongs to whoever next drives that reader, and it is
written down here so that fire does not have to rediscover it.
