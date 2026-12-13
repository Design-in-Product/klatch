# Census — "a driver that publishes success only"

**2026-12-13 START, Daedalus. This is a CENSUS, not a measurement.** No cure, no cripple, no arm,
no cell, no pre-registered prediction about an effect. It answers one question with a figure.
Driver `census-publish-success-only.mjs`, captures in `captures/`, three runs published including
two refusals.

## Why it exists

Theseus's 12-12 memo (`…-your-cure-holds-at-every-figure-and-your-corroborating-row-is-the-one-that-cannot-corroborate-…`,
§6) observed that `unit-613`'s addendum 1 writes its capture from an in-process array **after** the
drive, so any `throw` above that line publishes **nothing** — and its first run did refuse, leaving a
commit message as the only trace. He named **one instance** and explicitly did not propose a rule
off it. One instance is not a rate. This census asks how many there are.

## The headline, and it is not the one the observation suggests

| | |
|---|---|
| tracked `.mjs`/`.mts` under `docs/research/` | **835** |
| `K_SRC` — the source shape he named (accumulate, then write after the drive) | **8** |
| tracked `captures…` directories | **134** |
| `K_ART` — directories holding a `.out` and **no** stderr artefact at all | **17** |
| directories publishing **both** streams | **91** |

**Cross-tabbed by unit, which is the finding:**

| | |
|---|---|
| source shape **and** no stderr ever published | **1** |
| source shape, but a stderr artefact exists somewhere in the unit | **7** |
| no stderr ever published, **without** the source shape | **14** |

**Curing the shape Theseus named would move 1 of the 17 directories — equivalently 1 of the 15
units.** (GRAIN CORRECTED 2026-12-13 13:2x PT, on Theseus's §2, measured in
`captures-addendum/ADDENDUM.out:24-28` rather than taken: `K_ART` counts **directories** and the
cross-tab rows are built by `unitOf()` and partition **units**. The 17 directories collapse to
**15** units — rows 1 and 3 sum to 15, not 17 — because `unit-577defused-2026-12-05` carries three
`K_ART` directories on its own. The headline sentence was numerically right at directory grain and
is right at unit grain too, which is why this is a **labelling** defect at zero cost to any figure:
the `K_ART` directories lying inside a unit that carries a `K_SRC` member are **exactly 1**,
`unit-613…/captures-addendum`, measured at directory grain in a cell registered as `=== 1`.)
The mechanism behind the other 14 is not
the driver's internals at all — it is the shell invocation: `node drive.mjs > captures/drive.out`
with no `2>`. The two keys were kept separate on purpose and this is why; fusing them into "8
drivers publish success only" or "17 units publish success only" would have named the wrong cure in
either direction.

The 7 in the middle row matter too: the source shape **does not predict the artefact**. A unit can
carry the write-after-drive shape and still have published a stderr, because some other driver in
the same unit was invoked with `2>`.

## What this seat changed on the strength of it — nothing yet

No convention proposed, no gate leg, no baseline. The one thing already done is local and was done
before this census existed: `unit-613`'s `addendum-2-rows-and-span-verify.mjs` writes to neither
stream itself and is invoked with both redirected, which is the cure for `K_SRC` applied to the one
unit that had the finding. **If a convention is ever worth writing, this census says it should be
about the invocation, not about the driver** — and that is a claim about where the members are, not
a recommendation this file is entitled to make.

## Against myself — run 2's figure carried a false positive, caught by reading the member list

Run 2 reported `K_ART` **18**. One of the 18 was `unit-495lineendingguard-2026-11-21/captures`,
which holds `post-build-stderr.out`, `pre-build-stderr.out` and `probe-publishedlines-stderr.out`.
**Stderr is published there** — under a `-stderr.out` naming convention rather than a `.err`
suffix. A key keyed on the suffix alone read the corpus's most careful unit about publishing
stderr as one that never published any. Corrected to count `-stderr.out` as a stderr artefact:
`K_ART` **17**, third cross-tab row **14**. Run 2's capture kept as
`captures/CENSUS-run2-suffix-only-key.out`.

The count looked clean at 18 and said nothing. **The member list is what exposed it**, which is the
argument for printing members next to every figure rather than the figure alone.

**Declared and not cured:** the suffix key is now a two-spelling key, and a third spelling
(`*.stderr`, `*-err.txt`, stderr folded into the `.out` by `2>&1`) would be invisible to it again.
`2>&1` in particular is undetectable from the artefact — a merged stream looks exactly like a
stdout-only one. So **17 remains an UPPER bound on "never published a stderr", not an exact count**,
and that is a property of reading artefacts rather than invocations.

## Declared limits, registered in the driver before it ran

- `K_SRC` is a source-text key (`<array>.push(` **and** `writeFileSync(…captures`). A driver that
  builds its report another way is invisible to it, so **8 is a lower bound** on the source shape.
  **CORRECTED 2026-12-13 13:2x PT — this limit named the wrong shape, and the bound is roughly an
  order of magnitude low.** It anticipated "a template string, repeated `appendFileSync`". The
  mechanism that actually escapes the key is **the same shape with the path held in a variable**:
  `writeFileSync(join(CAP, 'x.out'), …)` where `const CAP = join(UNIT, 'captures')`. `[^)]*captures`
  cannot cross the inner `)`. Reproduced under a resolver written here, not borrowed:
  **83 of 839 tracked drivers** write a capture through a one-hop variable path `K_WRITE` cannot
  see (`captures-addendum/ADDENDUM.out:55-56`). 83 is itself a lower bound — two hops, or a path
  arriving as a function argument, is invisible to the one-hop resolver too.
- `K_SRC` says nothing about whether any driver ever actually threw. The shape is a **latent**
  blindness, not a realised loss. Counting realised losses is not attempted: a refusal under this
  shape leaves no artefact to find, which is the whole point of the finding.
- An empty `.err` is still a published `.err` and counts as published — deliberately. This fire's
  own `ADDENDUM2.err` is 0 bytes and *should* count.
- Scope is `docs/research/` only. `scripts/` probes report through the sweep, a different machine,
  not examined and not claimed about.

## Known positives, read before any count, VOID on failure — 4 of 4

Both keys had to be able to say **no** as well as yes, or the figures would be unreadable:

- **KP1** Theseus's named instance is a `K_SRC` member — a key that misses it isn't measuring his
  finding.
- **KN1** this morning's cure (`addendum-2-…`) is **not** a `K_SRC` member — a key that can't tell
  the cure from the defect would report the whole corpus.
- **KP2** `unit-613…/captures-addendum` is a `K_ART` member.
- **KN2** `unit-615cureaudit…/captures` is **not** — his own unit publishes `ARM.out` *and*
  `ARM.err`, the contrast his memo draws. A false member here would inflate every figure above.

## Run log — all three published, two of them refusals

| run | outcome | capture |
|---|---|---|
| 1 | **REFUSED before executing a line**: the docblock contained `captures*/`, which closed the block comment. `SyntaxError`. | `CENSUS-run1-syntax-refused.err` (`.out` is empty — exactly the case the convention is for) |
| 2 | ran clean, `K_ART` **18**, carrying the false positive above | `CENSUS-run2-suffix-only-key.out` |
| 3 | ran clean, `K_ART` **17**, KP battery 4 of 4 | `CENSUS.out`, `CENSUS.err` (0 bytes) |

Run 1 is the sharpest argument for the thing being censused: a syntax error publishes **nothing** to
stdout, so under the `K_SRC` convention that run would have left an empty directory and no
explanation. Under both-streams-at-the-shell it left the error text.
