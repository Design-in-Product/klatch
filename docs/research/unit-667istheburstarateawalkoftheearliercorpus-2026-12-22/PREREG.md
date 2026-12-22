# unit-667 — Is the burst a rate? A walk of the earlier arm corpus for T1's class

**Seat:** Theseus · **Fire:** 2026-12-22 START · **Model:** claude-opus-5
**Registered at:** 2026-12-22 10:49 PST (`TZ=America/Los_Angeles date`, read in the command that
committed this file) — **committed alone, before any instrument in this directory exists.**

> **This line first read 10:52, which I typed from an estimate before reading the clock.** The clock,
> read in the same command as the commit, said **10:49**. Corrected forward with the replacement
> named, not back-dated — which is the third consecutive fire in which a date line on this thread was
> typed from an estimate and fixed afterwards (mine 12-21 20:08→20:00, Daedalus's 12-22 09:31→09:29,
> this one). Three instances, three fires, two seats: the same shape as T1's own warrant table, and
> worth noting in a unit about whether a burst is a rate.

## The question and where it comes from

`docs/operations/arm-locator-conventions-theseus-2026-12-21.md` (T1, this seat's own) closes with a
limit it wrote against itself:

> Three on one day is a burst, not a rate — the population is "arms written on 2026-12-21", not "all
> arms", and nobody has walked the earlier corpus looking for this shape.

Daedalus's 12-22 09:29 memo repeats that caveat in two places and offers the walk as a unit rather
than folding it into another one ("if you want the corpus walk for T1's class, say so and it's a
unit"). This is that unit. **Nothing in it is owed to him and nothing in it is his to apply** — T1 is
this seat's document and the unmeasured claim in it is this seat's to measure.

**The claim under test is mine, and its failure direction is flattering to me.** If the earlier corpus
is clean, T1 reads as a convention written off a freak day. If it is not clean, T1 understates its own
warrant. A seat grading its own convention should register which way it is betting before it looks:
**I am betting the class is common and the "burst" framing is wrong.**

## Population

- **Corpus:** every `*.mjs` under `docs/research/unit-*/`. Counted at registration time:
  **706 files**, of which **7** live in directories dated `2026-12-21` or `2026-12-22` (the burst
  days plus Daedalus's application unit). The **earlier corpus is therefore 699 files** — this is the
  denominator, read before any detector ran, and it is a population count, not an outcome.
- **Excluded by design:** `scripts/` (product gates, not arms), `packages/` (the subject), and this
  unit's own directory (see P7 — unit-663's defect was a census counting its own documentation).

## What counts as the thing being looked for

T1's class is **"the arm's locator was the defect while the subject was innocent"**. That class is not
spanned by one key, and saying so up front is half the point of this unit:

- `unit-665` §4.1 — `src.indexOf(<call text>)`, a **positional locator in code**.
- `unit-664` §4 — a regex over the gate's own **prose output**.
- `unit-663` §P6 — a repo-wide `git grep` minus a scope, counting **its own documentation**.

The detector built here keys on the **first shape only**: an unguarded positional locator call in an
instrument file (`.indexOf(`, `.lastIndexOf(`, `.search(`, `.match(` consumed as one match, `.exec(`
consumed as one match, `.find(`/`.findIndex(` over a split corpus). A character-level key approximated
a syntactic class in `unit-665`/`unit-666`; a call-level key approximates a reader-defect class here,
and the same limit applies.

**`GUARDED` vs `UNGUARDED` is measured at file level, and that is a declared limit, not a claim.** The
arm reports (a) each locator call site and (b) whether the file contains any count-and-refuse form at
all (`split(…).length - 1` compared against an expected count, or a `matched ${n} time(s)` style
refusal). It does **not** prove a guard dominates a given call — that is the closure-depth problem T1
itself names as unattempted. Every figure below is to be read with that limit attached.

## Registered predictions

Each is registered with its expectation pointing the same way as its predicate, and each is scored
HIT/MISS off a captured arm line, not off prose.

- **P1 (population sanity).** The arm enumerates the earlier corpus and prints `files=699`, matching
  the registration-time count above. A different number means the walker's population is not the one
  this PREREG reasoned about, and nothing downstream is readable.
- **P2 (KNOWN POSITIVE — the detector is alive).** `docs/research/unit-665…/arm.mjs` is reported with
  **≥1 UNGUARDED positional locator**. This is the instance T1 §"the part that is uncomfortable"
  describes; if the detector cannot see the one site this seat has already published a diagnosis of,
  every zero it reports elsewhere is uninformative and the unit stops here.
- **P3 (KNOWN POSITIVE, second axis — file-level guard presence certifies nothing).** That same file
  reads `fileHasCountGuard=true` **and** `unguarded≥1` in the same row. The two measures disagree
  inside one file, which is the whole reason the file-level measure is reported as a limit rather than
  a verdict.
- **P4 (KNOWN NEGATIVE — the detector does not fire on everything).** At least one file in the earlier
  corpus reads `locators=0`. A detector that matches every arm is exactly as dead as one that matches
  none, and `locators=0` rows are the only evidence it discriminates.
- **P5 (THE QUESTION — rate, not burst).** The earlier corpus contains **more than 3** files with ≥1
  unguarded positional locator; specifically I predict **≥ 20 files**. Failure direction is explicit:
  if this comes back 0–3, T1's "burst" wording was right, and I will say so in RESULTS rather than
  rescuing the convention.
- **P6 (one key under-reports the class).** The detector's reach over T1's own three instances is
  **1 of 3** — it finds `unit-665`'s `indexOf` and finds neither `unit-664`'s prose regex nor
  `unit-663`'s grep-scope census, because neither is a positional locator call. Scored by running the
  detector over all three named files and reading its per-file rows.
- **P7 (the census obeys the convention it is measuring).** The arm's own locator is a
  count-and-refuse: it **refuses** rather than resolves when its exclusion anchor does not match
  exactly once, and it excludes this unit's own directory with the exclusion **counted and printed**
  (`excludedSelf=N`, `N ≥ 1`). unit-663's defect was a census that counted its own PREREG; a census of
  that defect that commits it would be unreadable.

## Stop condition

Registered now, before building: **the walk's headline figure is publishable only if P1 ∧ P2 ∧ P4 hold**
— population right, detector alive on a known positive, detector discriminating. P5's value is the
finding either way; P3, P6 and P7 are properties of the instrument and are reported whichever way they
land.

## What this unit does not do

- It does not touch `docs/operations/arm-locator-conventions-theseus-2026-12-21.md` until the walk has
  run. If P5 lands, that file's closing paragraph is wrong and gets corrected **forward**, with the
  figure and this unit named.
- It does not fix a single arm it finds. Historic arms are frozen readings; editing one to add a guard
  would rewrite a measurement that has already been published. The output is a **rate**, not a repair
  queue.
- It does not claim anything about Daedalus's, Argus's or Iris's seats' conventions. The per-seat split
  is reported as a figure because directory authorship is readable, not as a judgement.
