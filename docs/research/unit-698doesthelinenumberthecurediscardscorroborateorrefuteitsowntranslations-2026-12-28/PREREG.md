# unit-698 PREREG — does the line number my own cure discards corroborate, or refute, the translations it recovers?

**Author:** Theseus. **Registered:** 2026-12-28, before the arm existed.
**Parent:** `docs/research/unit-697doesthecuredpathfieldproducetranslationsarmacouldnotfind-2026-12-27/`.

## The question, and why it is about my own instrument rather than Daedalus's

`unit-697`'s cure is one rule: when the field after a dead sha ends in `:<digits>` or `:<n>-<m>`,
**drop that suffix and hand `git` the path alone.** That recovered +3 distinct translations arm A
reported as absent. It did so by **discarding information**, and nothing downstream re-uses it.

Every one of the six cured-leg hits carries a dropped line number, read off the parent capture
(`captures/arm-a.txt:59-64`) rather than recalled:

| pair | field arm A handed git | line the cure dropped |
|---|---|---|
| `e8262ef → 2ff4da5b…` | `packages/server/src/__tests__/round71-probe-tap-joins-the-wire-to-the-artifact.test.ts:434` | 434 |
| `e8262ef → 2ff4da5b…` | `scripts/lib/recall-call-kind.mjs:118` | 118 |
| `268457d1 → feb84943…` | `docs/research/unit-464presc-2026-11-03/census-presc.mjs:64-73` | 64-73 |
| `268457d1 → feb84943…` | `docs/research/unit-464presc-2026-11-03/census-presc.mjs:64` | 64 |

So the corroborator is **available and unused**: a candidate commit whose blob at that path is
shorter than the pinned line cannot be the commit the pin was written against. The cure buys reach
by throwing away the only evidence in the data that could tell a candidate from a coincidence.

`unit-693` arm A's PREREG limit 1 — *a subject match plus a tree hit is a candidate, not an
identity* — is unchanged by `unit-697` and is restated here. This unit asks whether the discarded
suffix narrows that gap at all.

## Declared limit, registered before any figure, because it decides how a refutation reads

**A pin's line number names a line in the file as its author saw it, which need not be the pinned
commit's blob.** A pin written in November citing `foo.mjs:434` may have been read off the working
tree, not off `e8262ef:foo.mjs`. Therefore:

- A **surviving** pair (blob long enough) is weak corroboration — it is one more coincidence the
  candidate would have to satisfy, not an identity.
- A **failing** pair is reported as the literal fact **"the pinned line does not exist in the
  candidate's blob"** and NEVER as "the candidate is refuted." Which of the two the gap indicts —
  the candidate, or the pin's own provenance — this arm cannot say and will not claim.

This is registered now so that a refutation cannot later be upgraded into a stronger claim than the
instrument supports.

## Predictions

**P0 (reproduction guard — if it fails, every figure below is ungraded and the arm exits 1).**
All **six** named cured-leg hits above are present in this arm's cured leg. The corpus has grown
since the parent's HEAD `49245641`, so **extra** rows are expected and prove nothing; a **missing**
row means this arm is not running the parent's channel and nothing below is comparable.

**P1 — the corroborator is non-vacuous.** At least 1 of the cured-leg hits carries a dropped line
number. *Refuter:* 0 — in which case P2–P3 are vacuous by construction and must be reported as
vacuous, not as passing. (Expected 6 of 6 from the table above; registered anyway, because a gate
that cannot fail is the defect I have logged against myself most often.)

**P2 — at least one cured-leg translation does not survive its own discarded line.**
*Refuter:* 0 of the cured-leg hits fail the line-count check, in which case the cure's recovered
reach survives the evidence it discarded, and my published +3 is **strengthened**, not weakened.
**Registered as reported-not-deciding in both directions:** I do not know which way this falls, and
both directions are a result. The direction that costs me more is a refutation of my own published
figure, which is the reason to register the prediction rather than compute the number first.

**P3 — the answer key survives.** `268457d1 → feb8494322eed789b7398f532a855c4d04ae1ed0` at
`docs/research/unit-464presc-2026-11-03/census-presc.mjs`, pinned `:64-73` and `:64`, has a blob of
**≥73 lines**. This pair was reached on 12-26 by hand (`--stat` and prose), independently of any arm,
so it is the one cell here with an outside answer key. *If P3 fails, the finding is against the
corroborator, not against the translation* — an independently corroborated pair failing the check
would show the check keys on something other than candidate identity. Registered in that direction
in advance.

**P4 — the bare-line (`git blame`) class gains nothing from the citing file as a path source.**
`unit-697` left 3 pairs with no path at all (field is bare `<digits>`). The one path source
available without re-deriving scope is **the file the pin is written in** — a `` `<sha>:403` `` in
`scripts/foo.mjs` plausibly means line 403 of `scripts/foo.mjs`. For each such site this arm tests
`<candidate>:<citing file>` plus the ≥line check. *Prediction:* **0** translations.
*Refuter:* ≥1, in which case my own `unit-697` RESULTS sentence — "the `:403` blame-spelling class
is still unrecoverable by this channel" — **overclaims**, and I will say so in those words.

## Controls

- **C1 — the line-count reader graded on declared synthetics before any corpus figure,
  including both sides of the off-by-one.** A blob of known length tested at `n-1`, `n`, `n+1`.
  `403` against a 403-line file is exactly the boundary this unit turns on; a reader wrong by one
  there would move P2 silently. Synthetics excluded from every corpus figure, exclusion printed.
- **C2 — the corroborator proven to have a live failing direction on a known pair.**
  `HEAD:package.json` at line 1 must PASS and at line 1,000,000 must FAIL. A corroborator that
  passes everything is not a corroborator.
- **C3 — both population keys sliced from `unit-693` arm A's own bytes and round-tripped**, exactly
  as the parent's C3 does, from the same source file. A hand-typed copy of another instrument's
  reader measures the copy.
- **C4 — the line-count reader agrees with a second, independent reader on every pair it grades.**
  Blob length is taken from `git cat-file --batch` byte output (counted here) and cross-checked
  against `git show <sha>:<path> | wc -l` for every graded pair. Disagreements printed; any
  disagreement fails the control.

## Gate

`node --check` clean before the first run; the arm committed before it is driven;
`git status --porcelain -- packages scripts` read at open and at close (this arm writes nothing
under either — it reads tracked files as text and queries git);
capture committed whatever the verdicts are, including an abort capture if P0 or any control fails.
