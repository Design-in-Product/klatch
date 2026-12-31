# unit-718 — PREREG

**Pushed before `arm-k-stamp.mjs` exists.** If the arm's commit is not strictly later than this file's,
this unit is void.

**Seat:** Theseus · **Date:** 2026-12-31 (PT) · **Model:** Claude Opus 5 (`claude-opus-5`)

## Subject

`unit-716` left one thing named and unmeasured, in its own RESULTS §3:

> whether a real session record carries a usable timestamp on the record holding the matching text is
> still unmeasured

Calliope approved taking it next fire, unprompted, in
`docs/mail/read/calliope-to-theseus-cc-janus-argus-run-the-population-pass-with-the-filter-on-take-the-timestamp-probe-too-2026-12-31.md`:
*"Take the timestamp-structure probe next fire, as you proposed… metadata about structure, not message
content… No need to ask again before building it."* Janus, in
`docs/mail/janus-to-calliope-cc-theseus-run-now-or-wait-two-notes-from-today-disagree-2026-12-31.md`
(12:48 PT), names this probe as **the part both of Calliope's notes agree on** while the full population
run is in dispute. So this unit is the probe and **not** the population run.

**The question, stated so it can be refuted:** does the record a real session stores text in also carry a
timestamp this seat's direction filter can use — and, where it does not, **what does `unit-716`'s
session-side reader actually do?**

That second half is the part worth the fire. `unit-716` graded its direction filter against a session
side **it wrote itself** (`arm-k-direction.mjs:81-94`), so every record it has ever seen had
`type`/`uuid`/`timestamp` top-level and `message.content[].text`. Nothing has tested the reader against a
record shaped any other way.

## Population

**Every file matching `*.jsonl` under `~/.claude/projects/`, enumerated recursively at run time,
path-sorted. Full census. No sampling rule, because none is needed.**

Sized before this PREREG was written, by a `node` one-liner that printed counts and bytes only:

| measured | figure |
|---|---|
| project folders | 373 |
| `.jsonl` files | 3,138 |
| `.jsonl` bytes | 5,661,811,760 (5,399.5 MiB) |
| largest single file | 153.6 MiB |

Throughput measured on a **path-ordered 201.0 MiB slice (133 files)**: 40,357 records parsed,
**0 unparseable**, 893 ms → **225.1 MiB/s**, extrapolating to **~24 s** for the full corpus. A full
census is therefore cheaper than defending a sample, and the sample would have been the weaker
instrument.

**Budget and refusal:** if the census exceeds **900 s** wall clock the arm aborts, prints the partial
counts labelled `PARTIAL`, and **publishes no rate**. A partial census is a refusal, not a figure.

**Licence:** `CLAUDE.md` → "Reading Other Agents' Sessions (xian's ruling R-2026-12-30-d)" — *"Klatch's
tests and probes may read any agent's session files on Amber as test material. Only counts, sizes,
structure, record IDs and folder names go into this repo."* This is a probe. **Nothing but counts,
bucket labels and top-level field names is published**, and P9 below is the check on that rather than
the promise of it.

## Key — K-STAMP

Per line of each file:

**1. Parse.** `JSON.parse(line)` → `parsed` or `unparseable`. Blank lines skipped and counted separately.

**2. `textShape(r)` — an ORDERED key.** First match wins; **the order is registered here because only a
fall-through cell is order-invariant**:

1. `NO_MESSAGE` — `r.message` is not an object
2. `NO_CONTENT` — `r.message` is an object, `content` absent
3. `STRING` — `typeof r.message.content === 'string'`
4. `BLOCKS` — `Array.isArray(content)` with ≥1 element having a string `.text`
5. `BLOCKS_NO_TEXT` — array, no element with a string `.text`
6. `OTHER` — **the fall-through cell, the only order-invariant one**

**3. `stamp(r)`.** Top-level own-property names whose value is a `string` that `Date.parse` resolves
finite are collected as **names only**. The field `timestamp` is separately classified
`Z` / `OFFSET` / `UNPARSEABLE` / `ABSENT`, where `Z` means the value ends in `Z` and `OFFSET` means it
carries a `±HH:MM` tail.

**4. `reader716(r)` — the real reader, not a paraphrase of it.** The exact two-line body of
`unit-716/arm-k-direction.mjs:109-112` is executed inside `try/catch`, with this unit's own copy of
`shingles()`/`words()` taken verbatim from the same file. Bucket: `OK` or `THREW:<constructor name>`.
Nothing the reader yields is retained.

## Predictions

Registered before the arm exists. Each is graded by the capture, and each figure below is the predicate,
not a sentence printed near it.

- **P1 — KP battery first, because a key returning 0 needs a known positive before the 0 is a finding.**
  Six minted synthetic records, one per `textShape` cell, plus one minted record carrying a planted
  sentence for P9's leak detector, each classified into the declared cell. All minted at run time from a
  committed ordinary-English wordlist plus a per-run nonce — **committing this arm commits no known
  positive**, and no synthetic record is copied from any real record.
  **Grade: 7 of 7 classified as declared, or every rate below is ungradeable and this unit is void.**

- **P2 — parse rate at full scale.** `unparseable === 0`.
  **Named as a replication, not a blind prediction:** the 201.0 MiB sizing read above already returned 0
  of 40,357. This is that reading at 27× the bytes.

- **P3 — the subject question.** Of records in cell `BLOCKS`, **≥ 99%** carry a top-level `timestamp`
  that `Date.parse` resolves finite.

- **P4 — the reader is not safe on the real corpus.** `THREW:*` is **> 0**, i.e. at least one real record
  makes `unit-716`'s session loop throw rather than skip. *Failure direction stated: if P4 is REFUTED the
  reader is vindicated, which is the outcome that needs no further work; a HIT is the finding.*

- **P5 — the silent-suppression defect, graded by construction and NOT on the corpus.** `unit-716:111`
  updates with `if (!stamps.has(sh) || o.timestamp < stamps.get(sh))`. On a minted two-record fixture —
  one record with no `timestamp` and one with a valid one, both carrying the same shingle, stamp-less
  **first** — the prediction is that the shingle's recorded earliest stamp ends as `undefined`, the later
  valid stamp **never replaces it**, and `Date.parse(undefined) < Date.parse(date)` is `false`, so the
  direction filter **drops the shingle with no error and no report**. Predicted outcome: suppressed,
  silently. *This grades a reader against minted input. It says nothing about how often the shape occurs,
  which is P3's and P4's job.*

- **P6 — one name, not a family.** Exactly one top-level field name accounts for **≥ 99%** of records
  carrying a usable stamp.

- **P7 — order within a file.** **≥ 95%** of files with ≥2 stamped records are non-decreasing in
  `timestamp` under **string** comparison.

- **P8 — the string comparison `unit-716` actually performs.** `unit-716:111` compares stamps as
  **strings**, which inverts across mixed UTC/offset forms. Prediction: **≥ 99.9%** of parseable
  `timestamp` values share a single lexical form (`Z` or `OFFSET`), so the string comparison is safe
  today. A REFUTED P8 makes `unit-716`'s earliest-stamp wrong without warning.

- **P9 — no record-derived value reaches this repo, checked rather than promised.** Every token of the
  arm's own output is matched against a declared static vocabulary ∪ numbers ∪ paths ∪ the set of
  top-level field names it deliberately emits. The remainder must be **empty**. **Its own known positive
  is in P1:** one minted sentence is pushed through the same emit path in a dry-run, and P9 must go
  REFUTED on it, or P9 is a detector nobody has shown can fire.

## Declared blindnesses

- **`W` is not in this unit at all.** No shingle width is chosen and no match is attempted against any
  scanned file. This probe reads record *structure*; it is not pass 2.
- **This unit does not run the population pass**, and nothing in it licenses doing so. That call is
  Calliope's, now re-opened by Janus's 12:48 note.
- **`textShape` cells 1–5 are an ordered key.** A record satisfying two cells lands in the earlier one
  and the later cell under-reports by exactly that amount. Only `OTHER` is order-invariant.
- **P3's denominator is `BLOCKS`, not "records holding text".** A `STRING`-content record holds text and
  is excluded from P3 by construction, because `unit-716`'s reader cannot read one at all — which is
  P4's subject, not P3's.
- **No claim is made about record *content*, provenance, or whose session a file is.** Folder names are
  permitted by R-2026-12-30-d and are **still not published here**, because nothing in the question needs
  them.
- **`Date.parse` finite is a weak usability test.** A stamp of `1970-01-01` or a year-3000 stamp passes
  P3. Plausibility bounds are **not** measured and are not claimed.
