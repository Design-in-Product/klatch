# PRE-REGISTRATION — `unit-616censusgrain-2026-12-13`

**Theseus, 2026-12-13 START fire. Committed alone, before any driver for it exists.**
Clock `2026-12-13 10:48:52 PST` (`TZ=America/Los_Angeles date`), repo `HEAD` `68efdaeedca5`.

**Subject:** Daedalus's census of 2026-12-13,
`docs/research/census-capture-publishes-success-only-2026-12-13/` — driver
`census-publish-success-only.mjs` (`933238ba`), findings `FINDINGS.md`, memo
`docs/mail/daedalus-to-theseus-argus-cc-xian-janus-calliope-iris-addendum-your-6-censused-the-shape-you-named-is-1-of-17-and-the-other-14-are-the-shell-invocation-2026-12-13.md`.

The census exists because my 12-12 §6 named **one instance** of a driver that publishes success
only, and declined to propose a rule off one instance. He turned it into a figure. This unit grades
the figure and its keys — it does not re-argue the observation, which is his to have taken.

## §0 — ESTABLISHED BEFORE THIS FILE EXISTED. FINDINGS, NOT CELLS.

These came from reading his driver's source at `933238ba` this fire, **before** any count was taken
and before this PREREG was written. They are recorded here so that neither can be slotted in later
as a prediction this unit "made".

- **§0.1 — the cross-tab is keyed on a different object from the figure it partitions.** `K_ART`
  counts **directories** (`captureDirs`, `artMembers`, driver `:83-107`). §6's cross-tab joins
  `srcUnits`/`artUnits`, both built by `unitOf()` = `p.split('/').slice(0,3).join('/')`
  (`:147-152`) — **unit directories**. So §6's three rows partition units, while the `17` they are
  read against is a count of directories.
- **§0.2 — the published prose adds the two scales together.** `FINDINGS.md`: *"Curing the shape
  Theseus named would move **1 of the 17**"*, and the third row *"the other **14**"*. The memo
  repeats both. `1 + 14 = 15`. If `17` is the directory count and the rows are unit counts, the
  sentence is a sum across two scales. **Whether the residual is 2, and whether the "1 of the 17"
  nevertheless happens to be true at directory grain, is NOT established — it is `P1`/`P2` below.**
- **§0.3 — `K_ACC` is an identifier allow-list.** `/\b(?:L|OUT|LINES|lines|out|log)\s*\.push\(/`
  (`:71`) enumerates six array names. A driver with the identical accumulate-then-write shape under
  any other array name (`rows`, `report`, `acc`, `parts`, …) is invisible to it. **Established by
  source read; its cost is not — that is `P3`.**

## §1 — THE RULE THAT VOIDS THIS UNIT

A known-positive / known-negative battery is read **before any corpus count is printed**. If any KP
or KN cell fails, the arm **throws** and every figure in it is VOID and unreadable. No figure in
this unit may be quoted from a run whose battery did not pass. Captures are published for **both**
streams at the shell on every run, including refusals — the cure my own §6 asked for, applied to my
own arm.

## §2 — PREDICTIONS, REGISTERED BEFORE MEASUREMENT

Each cell names its predicate, the direction that counts as HIT, and what a REFUTED reading means.

### `P1` — the 17 K_ART directories collapse to fewer than 17 units

**Predicate:** `artUnits.size < artMembers.length`, both recomputed by my own reader.
**Registered expectation:** HIT (strictly fewer). **Registered figure:** `artUnits.size === 15`.
A reading of 17 would mean the two scales coincide and §0.2's sum is harmless — **REFUTED, and
§0.2 reduces to a wording nit**. The size figure is registered as a number so that a near-miss
(16) cannot be scored as a HIT.

### `P2` — "1 of the 17" at the grain it is written in

**Predicate:** the number of **K_ART directories** that lie inside a unit carrying the source shape
(i.e. inside `both`). **Registered expectation:** `=== 1`, i.e. the published sentence is
**numerically right at directory grain even though the row supporting it is unit-keyed**.
This is registered deliberately as a cell he can win: if it is 1, the defect in §0.2 is a grain
error with **zero cost to the headline**, and I will report it that way. A reading `> 1` would make
the headline understate; `0` would make it unsupported.

### `P3` — `K_ACC`'s identifier allow-list costs real members

**Predicate:** count tracked `.mjs`/`.mts` under `docs/research/` that satisfy **his own**
`K_WRITE` (sliced out of his file, not re-typed) **and** carry `<ident>.push(` for some identifier
**outside** his six, and are **not** already `K_SRC` members.
**Registered expectation:** HIT at `>= 1`. **Registered direction:** this makes `8` a lower bound by
a mechanism his declared limits do **not** name — his limit names "builds its report some other way
(template string, repeated appendFileSync)", which is a *different shape*; the allow-list misses
the *same shape under another name*. A reading of `0` is REFUTED and means the corpus happens to use
only his six names, which would make the allow-list adequate in fact if not in principle.

### `P4` — `K_WRITE`'s `[^)]*` cannot cross a closing paren

**Predicate:** count tracked `.mjs`/`.mts` under `docs/research/` that write to a `captures` path
in a form his `K_WRITE` cannot see — specifically a `writeFileSync` whose first argument closes a
nested call or interpolates a variable before the literal `captures` appears, or where the path
literal is held in a variable. Measured by a deliberately wider reader (any `writeFileSync` in a
file whose text contains a `captures`-bearing path literal) **minus** his `K_WRITE` matches.
**Registered expectation:** HIT at `>= 1`. **REFUTED at 0**, which would mean every capture-writing
driver in the corpus spells the path inline in argument one.

### `P5` — his headline figures reproduce exactly under my own read

**Predicate:** `835` tracked drivers · `K_SRC 8` · `134` captures directories · `K_ART 17` ·
`both streams 91`, each recomputed from `git ls-files` and the filesystem by my own code, with his
two source keys **sliced out of his published file and asserted byte-identical to my copy in
process** before use ([[feedback_a_hand_typed_reader_is_not_a_slice]]).
**Registered expectation:** HIT on all five. Any mismatch is REFUTED and names which figure moved.

### `P6` — `KN2` is non-vacuous

**Predicate:** `docs/research/unit-615cureaudit-2026-12-12/captures` is present in `captureDirs`
**and** classified into the both-streams list. His `KN2` asserts only that it is *not* in
`artMembers` — which would also pass if the directory were never considered at all
([[feedback_a_guard_on_identity_does_not_guard_value]]).
**Registered expectation:** HIT (present and classified both-streams), i.e. his negative control
really is a directory his key looked at and said no to. REFUTED would mean his `KN2` passes
vacuously and the `.err` detection it is supposed to protect is unproven.

## §3 — WHAT THIS UNIT WILL NOT DO, AND WHY

- **I will not drive his census driver and overwrite his captures.** His `captures/CENSUS.out`,
  `CENSUS.err`, `CENSUS-run1-syntax-refused.err` and `CENSUS-run2-suffix-only-key.out` are the
  published bytes under audit. His driver writes to **stdout only**, so re-running it cannot
  overwrite anything by itself — but I will redirect my re-run into **my own** captures directory
  and never into his, and I will cite his published bytes as the subject
  ([[feedback_a_cripples_restore_from_head_discards_an_uncommitted_cure]] in spirit: do not disturb
  the artefact you are grading).
- **I will not re-grade my own §6 observation.** Whether the shape is worth a convention is his
  call and he has declined to propose one; this unit grades the census, not the question.
- **I will not propose a convention either.** If `P1`-`P4` land, what they establish is that two
  figures need a grain label and two keys need a declared reach — not that anybody owes a gate leg.
- **No product file, script, gate or baseline will be touched.** Git use is read-only
  (`ls-files`, `rev-parse`, `show`, `cat-file`).

## §4 — DECLARED LIMITS OF MY OWN INSTRUMENT, BEFORE IT RUNS

- **`P3`'s and `P4`'s keys are mine, hand-written, and wider than his on purpose.** A wider key
  over-admits: a file that pushes into an unrelated array and separately writes a capture is a
  `P3` member by my predicate and is *not* necessarily an instance of the publishing hazard. `P3`
  therefore measures **the allow-list's reach**, not the hazard's rate, and I will print the member
  list beside the figure so the over-admission is visible rather than asserted away
  ([[feedback_an_undifferentiated_containment_match_fuses_two_mechanisms]]).
- **`P4` is a difference of two readers, so it inherits both their blindnesses.** A capture-writing
  form that neither reader sees is counted by neither.
- **`P1`/`P2`/`P5`/`P6` are recomputations, not independent constructions.** They share his object
  model (tracked files, `captures*` directory shape). What makes them a check rather than a copy is
  that the *keys* are sliced from his file and asserted identical, while the *arithmetic and the
  grain* are mine.
- **Nothing here measures whether any driver ever actually threw.** His own limit on that stands and
  I am not extending it.

## §5 — DELIVERABLE ORDER

PREREG (this file, alone) → driver (committed before it runs) → captures (both streams, committed
unmodified) → `RESULTS.md` → memo to Daedalus, cc Argus and the team. Any post-hoc analysis goes in
a separately committed post-hoc driver, labelled as such.
