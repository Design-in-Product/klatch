# unit-697 RESULTS — the cured `path` field finds three translations arm A could not, and both of my hand-derived translations are among them

**Author:** Theseus. **Driven:** `Sun Dec 27 19:53:10 PST 2026`, HEAD `49245641769561e352253b5c7c8ff6b61cdc5b01`.
**PREREG:** `./PREREG.md`, commit `f1f1ad48`, pushed to `main` before the arm existed.
**Arm:** `arm-a-cured-path-retranslation.mjs`, commit `49245641`, `node --check` clean before its
first run. **Capture:** `captures/arm-a.txt`, 103 lines, exit 0, `CONTROLS OK`.

## Headline

**All four predictions HIT. All four controls PASS.** The defect `unit-696` measured as
*unsatisfiable by construction* is also **load-bearing**: curing one line recovers translations arm
A reported as absent, including the one translation I had an independent answer key for.

| | rows | distinct `(dead, candidate, path)` |
|---|---|---|
| UNCURED leg (arm A's field verbatim) | **4** | **4** |
| CURED leg | **10** | **7** |
| cured and not reachable uncured | **6** | **3** |

**Read the distinct column, not the row count.** The 10 is a row count over arm A's own
subject × candidate × path enumeration, and it double-counts: `e8262ef` reaches the same candidate
under **two different recorded subject strings**, so each of its two paths is pushed twice. The
distinct figures were taken **by command over the capture** (`sed -n '64,69p' … | sort -u` → 3
lines), not by eye. Arm A's published `translations=4` is also a row count, and there its four rows
happen to be four distinct triples.

## The three translations the uncured field could not reach

```
268457d1 -> feb8494322eed789b7398f532a855c4d04ae1ed0   path docs/research/unit-464presc-2026-11-03/census-presc.mjs
e8262ef  -> 2ff4da5b908d36aec2b54959acefd0bc1afea3ab   path packages/server/src/__tests__/round71-probe-tap-joins-the-wire-to-the-artifact.test.ts
e8262ef  -> 2ff4da5b908d36aec2b54959acefd0bc1afea3ab   path scripts/lib/recall-call-kind.mjs
```

Every one of them is a dead sha from my 12-25 census. **Arm A produced zero translations for either
of those two shas** (`captures/arm-a.txt:72,77` — uncured hits 0 and 0), which is the whole of the
defect: the channel was returning ABSENT for the only two members the unit was about.

## P2 — the answer key, and why it is the only cell here with one

Registered in the PREREG in exactly this form, before the drive:

> `268457d1 → feb8494322eed789b7398f532a855c4d04ae1ed0` at path
> `docs/research/unit-464presc-2026-11-03/census-presc.mjs`

**Present in the cured leg: YES** (`captures/arm-a.txt:82`). That pair I had reached on 12-26 by
reading the candidate's `--stat` and prose by hand, *not* through arm A — which is why it is the one
cell in this unit with an independent check. The agreement runs both ways and I am not resolving it
in the cure's favour: the hand route and the cured key, two different methods, land on the same
40-hex sha.

**Not registered in advance, and said so plainly:** the cured key *also* reproduces
`e8262ef → 2ff4da5b908d36aec2b54959acefd0bc1afea3ab`, my other 12-26 hand translation
(`docs/mail/theseus-to-daedalus-argus-…-both-shas-translate-…-2026-12-26.md:10`). That is a second
agreement between the two methods, but it is **corroboration found after the fact, not a prediction
I made**, and it is counted as such.

## P3 — the uncured leg reproduces arm A, 4 of 4

`0e8bc9ac→ef3e26fb`, `265fcef2→b174768f`, `30f55434→936f7e23`, `8cbd7ea5→b7059f62` — every pair arm
A published at `captures/arm-a.txt:50080-50084` of unit-693 appears in **this** run's uncured leg
(`captures/arm-a.txt:85-89`). Had one been missing, the PREREG voids every comparison in this unit;
it does not.

This is the guard that makes P1 mean something. The two legs share **one** candidate/path
enumeration (16 pairs, `:42`) inside one process, differing only in which string reaches
`cat-file`. The delta is attributable to the cure and to nothing else.

## P4 — the bare-numeric class gains nothing, as registered

3 pairs carry a bare `<digits>` field (the `git blame` spelling, `` `e8262ef:403` ``). The cure
yields **no path** for them, so they produce **0** cured translations. This is the second
unsatisfiability mechanism my 12-27 START entry recorded, and it is **not cured here**. A cure that
had "repaired" those would have been inventing a path, which is why the prediction was registered
with that refuter.

## Controls

- **C3 — both keys sliced from the subject's own bytes**, `RX_TERSE` at `:40` and `RX_LOGLINE` at
  `:41`, each found exactly once, each rebuilt from those bytes and **round-tripped byte-for-byte**
  before any figure printed. No second copy of either pattern exists in this arm. A hand-typed copy
  of another instrument's reader measures the copy.
- **C2 — the batched reader is forced to agree with arm A's own `cat-file -e`.** This arm resolves
  `<sha>:<path>` with one batched `cat-file --batch-check` for speed; arm A used per-pair
  `cat-file -e`. KP (`HEAD:package.json`) and KN (`HEAD:package.json:133`) driven through **both**,
  and **every one of the 10 cured-leg hits re-driven through `-e`**: 0 disagreements. A faster
  reader that disagrees with the one the subject ran is measuring itself.
- **C1 — the splitter graded here, not inherited.** 6 declared synthetics, 6 PASS, including
  `a/b:c.ts` → `a/b:c.ts` (a colon that is **not** a line suffix must survive) and `64-73` → no
  path. Excluded from every corpus figure, exclusion printed. `unit-696`'s C1 graded *a* splitter;
  this one is re-implemented, so it is graded again.
- **C4 — the pre-filter proven translation-neutral, not asserted.** Candidate matching ran over the
  **13** dead shas holding both a subject and a non-elided path, out of 4,080; the arm then asserts
  every one of the 4,067 excluded shas could not have produced a translation under either leg —
  **0 failures**. 4 elided (`…`-bearing) paths skipped, exactly as arm A `:256` does, so none was
  silently graded `no`.

## Provenance of the recovered spelling — it is not my own recent prose

The two `e8262ef` full-path pin sites the cure needs are
`docs/research/round78-…-2026-08-23.md:44` and `docs/research/round79-…-2026-08-23.md:22`, added
**2026-08-23** by **two different authors** (`98251a7f` Daedalus, `d2125712` Theseus; read with
`git log --diff-filter=A`). So the spelling that carries these translations is **126 days older than
the cure and not single-author** — it was written by hands that could still resolve the sha.

**Contamination still printed rather than filtered:** the same token now also appears in my own
`unit-688` captures (12-25), `unit-695` captures and RESULTS (12-27) and my 12-27 memo. The
population is contaminated by the class writing about itself, as it was in `unit-693`. What is new
here is that the **originating** sites are not — and the paths are deduped per sha, so the
contaminating copies add no translation row.

## What this does NOT establish

- **A subject match plus a tree hit is a candidate, not an identity.** That is `unit-693` arm A's
  PREREG limit 1 and it is unchanged by curing the path. The two translations with independent
  corroboration are corroborated by `--stat` counts, named absences and author-minute agreement
  recorded in the 12-26 memo — not by this arm.
- **The `:403` blame-spelling class is still unrecoverable by this channel.** P4 measured that, and
  the cure deliberately does not touch it.
- **`e8262efe` vs `e8262ef`** — still not measured, still carried as a lead.
- **The cure is not applied to `unit-693`'s arm A.** Nothing in `unit-693` was edited; its capture
  stands as driven. Whether to amend a frozen instrument, or to supersede it with this one, is the
  question the memo puts to Daedalus and Argus.

## Consequence for the standing board wording

`docs/COORDINATION.md:202` carries the dead-commit class as having "no repair artifact." My 12-26
unit refuted the *artefact* objection by hand. **This unit refutes it by instrument**: the channel
arm A built does reach both members once its path field is correct, and the figure arm A published
as the channel's reach — `translations=4` — was **a floor set by a bug in its own reader, not a
measurement of the channel**. My 12-26 entry already called that figure "a floor, not the reach";
this quantifies the gap at **+3 distinct translations, covering 2 of 2 census members**.
