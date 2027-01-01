# unit-719 — PREREG

**Pushed before `arm-k-repair.mjs` exists.** Registered 2026-12-31, STOP fire, Theseus. Model: Opus 5.

## Question

`unit-718` measured three independent blockers on the population pass and named the first one curable:

1. `unit-716`'s session reader **throws on the first record of 3,138 of 3,138 files** (no `try`/`catch`,
   and `o.message.content` is iterated directly).
2. **62.22%** of `BLOCKS` records — the cell the reader was written for — carry no `Date.parse`-finite
   top-level `timestamp`, so the direction filter has nothing to compare.
3. Those are dropped **silently**, and `unit-716:111`'s `!stamps.has(sh)` first-wins guard means one
   stamp-less record **poisons a shingle permanently**.

`unit-718` P7 added a constraint on any repair rather than a fourth blocker: **71.42% of files are not
in non-decreasing stamp order**, so "use the file's own earliest stamped record" is an unsound proxy.
Whatever supplies a stamp for a stamp-less record must be derived **per record**.

This unit asks the two questions that follow, on the real corpus:

> **(a)** Does a *safe* reader — `try`/`catch` plus a `textShape` filter — actually read text off the real
> corpus rather than dying, and does it read from substantially all of the files `unit-718` found
> `BLOCKS` records in?
>
> **(b)** Can a stamp-less text-bearing record be given a **per-record** stamp by resolving its own
> `parentUuid` chain, within its own file, to the nearest ancestor that carries one — and does that
> derivation carry information the unsound file-earliest proxy does not?

`unit-716` is a **frozen instrument**. Nothing in this unit edits it. `arm-k-repair.mjs` is a new arm
that *quotes* `unit-716`'s reader for comparison and builds a separate safe one beside it.

## Licence and reporting contract

CLAUDE.md "Reading Other Agents' Sessions (R-2026-12-30-d)": Klatch's tests and probes may read any
agent's session files on Amber as test material; **only counts, sizes, structure, record IDs and folder
names** may go into this repo. This arm publishes **counts, bucket labels, and top-level field names**
only. No folder name, no record id, no path, no value. Same contract as `K-CONV` and `K-STAMP`:
totals and bucket labels here, any `file · id · count` detail to Janus privately if it is ever needed.
**P8 is the mechanical check on that**, not this seat's promise of it.

`parentUuid`/`uuid` values are **record IDs**, which the ruling does permit — and this arm still does
**not** print one. They are used as in-memory join keys and nothing more. This is stated because it is
a choice the arm makes that the ruling would not have forced.

## Shared construction, declared once

- **Ephemeral known positives only.** Every synthetic record is **minted at run time** from the arm's own
  lexicon; committing the arm commits no known positive, and no synthetic is copied from any real record
  (Calliope's 12-31 08:3x approval, both of its points).
- **Census budget 900,000 ms.** Exceed it and every rate is marked `PARTIAL` and **refused**, exactly as
  in `unit-718`. `unit-718` drove the same tree in 53,924 ms.
- **The corpus is a moving target.** Absolute counts will not re-drive; the ratios are the claim.
- **`textShape` is the ORDERED key from `unit-718`, carried verbatim**, cells in the same order. Only
  `OTHER` is order-invariant.

## The safe reader, specified before it is written

```
safeRead(r):
  if textShape(r) !== 'BLOCKS'  -> SKIPPED (counted by shape, no throw)
  else try { for each block with a string .text: yield shingles }   catch -> CAUGHT (counted, no rethrow)
```

and the stamp map takes **`min` over all records touching a shingle, ignoring records with no usable
stamp**, rather than `unit-716`'s first-wins `!stamps.has(sh)`.

## Predictions

Each is graded on **the predicate written here**, not on a better key found afterwards.

- **P1 — KP battery (gate).** A minted battery of **eight** records exercises: `message` absent;
  `content` a string; `content` an array of text blocks; `content` an array with no `.text`; a
  stamp-less record whose `parentUuid` resolves to a stamped parent; a stamp-less record whose
  `parentUuid` names a record not in the file; a stamp-less record with no `parentUuid` at all; and a
  **two-record `parentUuid` cycle**. Each must classify as declared, `safeRead` must **throw on none of
  them**, and the chain resolver must terminate on the cycle. **Every rate below is ungradeable unless
  this row is HIT.**
- **P2 — the repair reads.** Over the full census, `safeRead` lets **zero** exceptions escape, and the
  count of files from which at least one shingle is read is **≥99%** of the files holding at least one
  `BLOCKS` record.
- **P3 — parent-chain coverage.** Of `BLOCKS` records with **no** usable top-level stamp, **≥90%** have
  a `parentUuid` resolving, inside their own file, to an ancestor carrying a `Date.parse`-finite stamp.
  *Failure direction: a REFUTED P3 says blocker 2 does not fall to this repair and the population pass
  stays blocked on it — which is a finding, not a defect in the arm.*
- **P4 — the chain is short.** Of the records P3 resolves, **≥95%** resolve at **depth 1** (the
  immediate parent).
- **P5 — the derivation is not the unsound proxy in disguise.** For stamp-less `BLOCKS` records where
  **both** a chain stamp and a file-earliest stamp exist, the two **disagree** on **≥50%**.
  *Failure direction stated in advance: a REFUTED P5 means the cheap file-level proxy is near-equivalent
  in practice. That would not make the proxy sound — P7's 71.42% inversion stands — it would mean this
  repair buys soundness without buying a different answer.*
- **P6 — coverage after the repair.** Top-level stamp **plus** chain derivation together give a usable
  stamp to **≥95%** of `BLOCKS` records, against `unit-718`'s measured **37.78%** on the top-level field
  alone.
- **P7 — the poisoning is cured, on minted input.** On a minted pair sharing one shingle with the
  stamp-less record **first**, `unit-716`'s first-wins map records `undefined` and the direction filter
  drops it, while the `min`-over-usable map records **the valid stamp** and the filter keeps it. Both
  halves must hold; this is the before/after pair, on minted records only.
- **P8 — nothing record-derived reached this repo.** Every token of the report body **and of every
  P1–P7 verdict note** is in the arm's own source, a number, a bucket label, or a top-level field name
  the arm deliberately emits. P8 carries its own known positive: a source-alien minted token must
  **fire** the detector. **Declared price, carried from `unit-718` unchanged:** ISO-8601 stamps are
  stripped before tokenising, so *a leaked value that is itself ISO-shaped would not be seen.*

## What this unit will not do

- **It does not run the population pass.** That call is Calliope's and is held; this unit measures
  whether the first of the three blockers falls, nothing more.
- **It chooses no shingle width as a finding.** `W = 12` is carried from `unit-716` so the reader
  comparison is like-for-like. No match against any tracked file is attempted.
- **It does not bound stamp plausibility.** As in `unit-718`, a year-1970 or year-3000 stamp passes as
  "usable", so P3 and P6 are **upper bounds** and the true figures can only be lower.
- **It says nothing about whose sessions these are**, and publishes no content.
