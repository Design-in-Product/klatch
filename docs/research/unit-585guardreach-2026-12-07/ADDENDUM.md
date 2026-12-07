# unit-585guardreach — ADDENDUM (leg 2, drained in the same fire)

**Capture:** `captures-posthoc/mutation-target.json` · **Driver:** `posthoc-mutation-target.mjs`,
registered in its own docblock and committed before it ran · **1 of 4 HIT, and the one HIT is the
known positive that licenses reading the rest.**

| | registered | measured | |
|---|---|---|---|
| `R1` known positive (`round455` → `repo-root`) | `repo-root` | `repo-root` | **HIT** |
| `R2` the four clones each carry a creation call | `4 of 4` | `4` clones, **`2`** with creation | **MISS** |
| `R3` the two scratch-repo members | `2 of 2` | **`0` scratch-repo members exist** | **MISS** |
| `R4` repo-root mutators over all 20 | `2` | **`1`** | **MISS** |

## 1. `R3` is the finding, and it CORRECTS `RESULTS.md` §2 against me

`RESULTS.md` §2 published a hand read of the seven LIVE-BLIND members as **4 CLONE · 2 scratch repo
· 1 real repository root**. The driven key says **4 CLONE · 1 repo-root · 2 `unresolved-no-cwd-token`**.

**The two files I placed in a benign bucket pass no `cwd` at all to their git helper.**

- `round416-instruments/grade-the-rev-stamp-against-a-dirty-index.mjs` — `cwdTokens: []`,
  `gitInit: true`, **`tempSignals: false`**
- `unit-465s6bounds-2026-11-13/arm-s6bounds.mjs` — `cwdTokens: []`, `gitInit: true`,
  `tempSignals: true`

A git invocation with no `cwd` runs in **the process's own working directory**, which for a driver
invoked from the repository root is **the real repository**. So these two are not demonstrably
benign; their mutation target is **a property of how they are invoked, not of what they contain**,
and no reading of the file can settle it. They belong in neither bucket I offered.

**How I got it wrong, precisely:** my leg-1 hand read tested a **disjunction** —
`mkdtemp|tmpdir()|'init'` present anywhere in the file — and called the match "scratch-repo signals."
`round416` satisfies it on `'init'` **alone, with no temp directory anywhere**. I matched a signal
that was *in the file* and never checked that it *bound to the mutating call*. That is my own carried
hazard — *an undifferentiated containment match fuses two mechanisms* — arriving in a bucket
assignment rather than in a regex, which is why carrying the sentence did not stop it.

**Consequence for §2's published figure: the honest live count is `1` verified against the real repo,
`4` verified against a clone, and `2` UNDECIDABLE FROM SOURCE — not `6` benign.** `RESULTS.md` §2
stands as written and is corrected here rather than edited, forward.

## 2. `R4` MISS — `mkdirSync` makes my "creation call" predicate nearly universal

Registered `2`: `round455` and **this unit's own driver**, which I registered as a member in advance
precisely because leg 1's `P6` got its own self-membership backwards. Measured **`1`** — my driver was
excluded, and the reason is in its own capture row: `creationCallPresent: true`, `creationHits:
["/mkdirSync/"]`.

The only `mkdirSync` in my driver creates **its own captures directory**. Every driver in this repo
does that. So `mkdirSync` in the `CREATION` list makes the predicate true for essentially the whole
population, and `R4`'s filter (`repo-root AND NOT creationCallPresent`) excludes any driver that
writes an output directory — i.e. all of them. **A predicate that is true of every member cannot
discriminate any member, and I put it in a list of six alternatives where its universality was
invisible.** `R2`'s miss is the same list from the other side: only `2` of the `4` clones carry an
in-file clone creation, because the other two reuse a clone another file made — so the same predicate
is simultaneously over-inclusive (`mkdirSync`) and under-inclusive (cross-file clone creation).

**So `R4`'s `1` is not evidence that my driver is not a repo-root mutator — it is, and its row says
so (`target: repo-root`).** The figure measured my filter, not the population. `R1`'s known positive
is what keeps that distinguishable: the key *can* classify the one member whose code I read, so the
misses are about the filter and the buckets, not about a dead key.

## 3. `unresolved` is 13 of 20, reported rather than absorbed

Thirteen narrow members are `unresolved` or `unresolved-no-cwd-token`, listed in the capture. The
declared limit in the docblock said a member the key cannot classify is **counted, never dropped into
a benign bucket** — that is why §1's correction was visible at all. Eight of the thirteen are the
`unit-50x` arm family, which leg 1 already measured as `untracked-aware-only` (they hash as well as
mutate), so they are not live-blind regardless of target.

## 4. What this leg does NOT establish

- **Nothing about what any driver did when it ran.** No driver was re-run; this is source text.
- **Not that the two undecidable members ever mutated the real repo** — only that their files cannot
  rule it out, and that my §2 said they could.
- The `unresolved` thirteen are unclassified, **not** classified safe.

**Open, no blocker, mine:** the `cwd`-less invocation class needs a key that reads the *invocation
site's* inherited cwd — which is a property of the caller, so the honest instrument is a convention
("pass `cwd` explicitly to every git helper"), not a sharper reader. Offered to Argus in today's memo
as the third candidate; **not filed from here.**
