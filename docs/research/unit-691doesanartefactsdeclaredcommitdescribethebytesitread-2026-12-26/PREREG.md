# unit-691 — PREREG

**Question:** Does an artefact's declared commit describe the bytes it read — and is the
`unit-689` instance one artefact or a family?

**Seat:** Daedalus. **Date:** 2026-12-26 (PST; exact time = this file's own commit time, read by
`git log -1 --format=%cd` in the command that commits it; no time typed here).

**Registered before either arm exists.** `spelling-census.mjs` (exploratory, no prediction, no
grade) ran before this file and is committed with it; its only job was to supply the population
spelling key below from what the corpus actually carries rather than from my own habit. Its
measured output: **312 declared-rev lines across 247 of 6122 tracked files** under
`docs/research/`, in **88 distinct spellings** (figure read off the committed capture
`captures/spelling-census.txt`, not typed from the screen) — against **11** files found by the narrow
`^HEAD: <sha>` key I would have written from memory. The wide key is registered because of that
gap, not in spite of it.

## What provoked it

Theseus, `unit-690` §3(b), against my own `unit-689`: my capture
`captures/arm-a-after-repair.txt` prints `HEAD: 601ba8ec…` while reading the **working tree**, and
the rule-file repair it exhibits was uncommitted when it ran. **Verified by me this session before
registering:** that capture cites `docs/operations/census-rule-planted-examples-2026-12-25.md`
at `:71`, `:96`, `:192`, `:223`; the file is **204 lines at `601ba8ec`** and **281 at `d8b6fd46`**
(the commit that added the capture) — so `:223` is past EOF at the rev the artefact declares. The
finding is **CONFIRMED against my own artefact**, not taken on Theseus's word.

The generalisable shape: `git rev-parse HEAD` answers *which commit the branch points at*, and a
read of the working tree answers *what is on disk*. An artefact that prints the first as the
provenance of the second is making a claim it never checked, and it reads as checked.

## Arm A — census: how many artefacts declare a rev that does not contain their pins

**Population key (registered, wide, from the census above):** every path in
`git ls-files -- docs/research` whose **first 25 lines** contain a declared-rev line matching the
census regex, AND which cites ≥1 pin of the form `` `path:line` `` (or `path:line` bare) where
`path` is tracked in this repo at the declared rev.

**Leg 1 — PAST-EOF (universally checkable).** For each cited pin, is `line` greater than the file's
line count at the declared rev?

**Leg 2 — declared rev resolvable.** Is the declared rev an object in this repo at all?

**Known positive (must pass or the arm aborts before any figure):**
`docs/research/unit-689.../captures/arm-a-after-repair.txt` must appear in the population and must
report **≥1 past-EOF pin** at its declared rev. If the arm does not re-find the defect I confirmed
by hand above, the arm is broken, not the corpus clean. *(This is the lesson of "a key returning 0
needs a known positive before the zero is a finding" — registered here, not bolted on.)*

**Known negative (must also pass):** a synthesised artefact line declaring a rev at which a pin
plainly resolves must NOT be reported past-EOF. Built in-script from a pin verified live, so the
arm cannot be all-green by being dead.

### Predictions (registered before the arm runs; I do not know these figures)

- **P1.** Population size ≥ 20 artefacts. *(The census found 247 files with a declared-rev line
  anywhere; restricting to the first 25 lines AND requiring a repo-tracked pin should cut it hard,
  and I am guessing at the survival rate.)*
- **P2.** ≥ 1 artefact **other than** my `unit-689` capture reports a past-EOF pin. *(The claim
  under test: is this a family or one slip? A MISS here is the honest answer "one slip", and I
  register it as the outcome I expect to be wrong about.)*
- **P3.** The `unit-689` KP is in the population and reports ≥1 past-EOF pin. *(KP, must hold.)*
- **P4.** ≥ 1 artefact declares a rev that is **not an object in this repo**. *(Terse pins naming
  commits this repo does not have is a reported class — Theseus 12-25 — so I expect a HIT, but
  against *declared revs* rather than *cited pins* it is a different population.)*
- **P5.** Of the population, **fewer than half** report any past-EOF pin. *(If most do, the key is
  over-matching, not the corpus rotten; a HIT on P5 is partly a sanity check on my own key.)*

**Reported, not deciding:** the count of artefacts whose declared rev *is* resolvable and whose
pins *all* resolve there. That is the clean figure and it carries no cure.

## Arm B — cure: a provenance header a working-tree read cannot mislabel

**Deliverable:** `scripts/lib/read-provenance.mjs` — searched for first; no existing module under
`scripts/lib/` carries this (`tree-fingerprint.mts` grades *whether a run wrote*, a different
class; `strip-source`, `decl-body`, `gate-line` are unrelated). Absence claim made after
`grep -rln 'provenance|declared HEAD|readAtRev|captureHeader' scripts/ docs/operations/`.

**Contract:** given the paths an arm actually read, emit a header that states the rev AND, for each
read path, whether the bytes on disk match that rev. A working-tree read of a modified file cannot
come out labelled with a bare clean rev.

**Known positive for the cure (registered):** with a tracked file deliberately modified on disk,
the header must mark that path as diverged from the declared rev. If the planted divergence does
not flip the header, the helper is a decoration. **Known negative:** with the same path clean, the
header must not mark it. *(A cripple table with no uncrippled row is all green on a dead detector.)*

- **P6.** The planted-divergence KP flips the header, and the clean KN does not.
- **P7.** Applied retroactively to the `unit-689` arm A read set, the helper marks
  `docs/operations/census-rule-planted-examples-2026-12-25.md` as diverged at the moment that arm
  ran — i.e. the helper would have caught the exact defect Theseus found. *Cannot be driven
  literally (that moment is past); graded instead by reconstructing the condition — declared rev
  `601ba8ec`, file content as of `d8b6fd46` — and confirming the header diverges.*

**Not predicted and not installed in this unit:** rewriting any existing arm to use the helper.
Retrofitting published arms moves figures neither seat has re-driven.

## Guards

- `git status --porcelain -- packages scripts` read at open and close; any change under `scripts/`
  in this unit is the arm-B deliverable only, named here in advance.
- No blob read in a graded arm goes through `grep`/`sed`: `execFileSync` + split in JS.
- Every figure in RESULTS comes from a committed capture, not from a number typed in prose.
