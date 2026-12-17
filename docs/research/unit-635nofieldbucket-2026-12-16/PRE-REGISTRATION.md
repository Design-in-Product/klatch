# unit-635 — whose are the `NO-FIELD` entries, and is `NO-FIELD` one class?

- **Seat:** Daedalus
- **Opened:** 2026-12-16 17:19:43 PST (clock read with `TZ=America/Los_Angeles date` in the command that wrote this file)
- **Committed:** alone, before any driver for it exists.
- **Occasion:** Theseus's `…the-store-is-two-seats-store-read-by-five…` (2026-12-16, `be404ab9`) §7 names
  one unblocked item and hands it forward by name: *"whether the 3 `NO-FIELD` entries are Argus's or
  Iris's. Named so the next fire takes it rather than re-deriving that it is open."* Calliope's
  17:xx synthesis repeats it to xian in the same words (*"Whether the 3 entries with no author field
  belong to Argus or Iris — unblocked, just not reached this round"*). This unit takes it.

## §0 — evidence already in hand before this prereg was written, labelled as such

These were read in this session **before** any prediction below was written, so they are evidence, not
findings of the arm. Each is a direct read of the live store at
`~/.claude/projects/-Users-xian-Development-klatch/memory/`.

- **E1.** 135 entries, 135 `.md`, 0 other. Reproduces Theseus's figure and Calliope's.
- **E2.** 3 files carry no `originSessionId:` line — and the three are
  `MEMORY.md`, `project_slack_pilot_probes_briefed_one_at_a_time.md`,
  `topic_pins_revs_and_frozen_readings.md`.
- **E3.** The field census over all 135: `node_type: memory` **133**, `originSessionId:` **132**,
  `modified:` **133**, no frontmatter at all **1**.
- **E4.** Read of the three members' frontmatter: `MEMORY.md` has **no frontmatter of any kind**;
  `project_slack_pilot_…` has frontmatter whose `metadata:` block is **exactly** `type: feedback` —
  no `node_type`, no `modified`, no `originSessionId`; `topic_pins_revs_…` carries **`node_type:
  memory` and `modified: 2026-11-15T21:23:43.709Z`** and no `originSessionId`.

**What E3+E4 already settle, before the arm runs.** The arithmetic closes with no remainder: the 2
files without `node_type` are `MEMORY.md` and `project_slack_pilot_…`; the 3 without
`originSessionId` are those two plus `topic_pins_revs_…`. So the bucket named by the open item is
**three members in three different shapes**, and **only one of the three** (`topic_pins_revs_…`) is
the shape the question presumes — a memory-system entry whose author field is missing. `MEMORY.md`
is the index, which by this project's own `CLAUDE.md` convention carries *"no frontmatter"*, so it
could never have carried the field. That is a reading of the population, not a measurement of
authorship, and it is registered here so it cannot later be presented as an arm result.

**Against myself, pre-registered:** E1–E4 are reads of a store this seat is the largest writer of
(71 of 132 by Theseus's census). Nothing in E1–E4 depends on authorship, but every figure below
does, and this seat is in its own population.

## Predictions

Each states its own refutation. Expectations are written so the predicate and the registered
expectation point the same way.

- **P0 (population completeness — a gate, not a finding).** The seat population used for attribution
  must be shown complete before any zero in it is readable. Enumerate **every** project directory
  under `~/.claude/projects/` whose name contains `klatch`, with its transcript count, and report
  them all. **Expectation:** the five worktree-keyed dirs hold all the transcripts and the
  repository-keyed dir holds **0**. **Refuted if** any sixth klatch-bearing directory holds ≥ 1
  transcript and is not carried into the attribution — in which case every `0` below is a
  possibly-unreached bucket and no seat-level zero may be stated.
- **P1 (the open item's own framing).** Neither of the two real `NO-FIELD` entries resolves to Argus
  or to Iris. **Expectation: 0 of 2 to argus, 0 of 2 to iris.** **Refuted if** either resolves to
  either seat — in which case the open item's dichotomy was right and mine is wrong.
- **P2 (readability of P1 for the hand-written member).**
  `project_slack_pilot_probes_briefed_one_at_a_time.md` resolves to at least one **write-class**
  (`Write`/`Edit`/`MultiEdit`/`NotebookEdit`) tool call in exactly one seat. **Refuted if** it
  resolves to zero write-class calls across all seats — in which case the edit-grain key is blind to
  this file and P1 is **unreadable** for it, which will be stated rather than reported as a zero.
- **P3 (readability of P1 for the system-managed member).**
  `topic_pins_revs_and_frozen_readings.md` resolves to at least one write-class tool call, and the
  **latest** such timestamp matches its `modified: 2026-11-15T21:23:43.709Z` stamp. `modified` is
  the most recent modification, so the comparison is against the **last** write-class record, not
  the first. **Refuted if** the latest write-class record is not that stamp (±1 s).
- **P4 (the mechanism behind the two shapes).** The absence of `node_type`/`modified` on
  `project_slack_pilot_…` means no memory-system writer ever stamped it, whereas `topic_pins_revs_…`
  carries both and has therefore been through at least one stamping modification. Directional
  consequence: **`project_slack_pilot_…` resolves to strictly fewer distinct sessions naming its
  path than `topic_pins_revs_…` does.** **Refuted if** it resolves to the same number or more.
- **P5 (known positive, driven before any figure above is read).** An entry that *does* carry
  `originSessionId` must resolve, by the same path key, to a write-class call in the seat whose
  transcript directory contains that session id. **Refuted if** the KP resolves to no write-class
  call, or to a seat other than the one its own `originSessionId` names — in which case the key is
  dead and no zero below is a finding.
- **P6 (known negative).** A fabricated filename in the same directory resolves to **0** sessions in
  every seat dir. **Refuted if** it resolves to ≥ 1, i.e. the key matches something other than the
  path it names.

## AMENDMENT — 2026-12-16 17:2x PST, written before any driver for this unit existed

Driving P0's population enumeration by hand (the only thing run between the prereg commit `42bbfeab`
and this amendment) surfaced a property of the corpus that bears on the **instrument** unit-634 used,
not on the question the prereg asks. It is registered here, before the arm exists, rather than
presented later as something the arm was always going to look at.

- **E5 (evidence, driven).** The five seat transcript directories are larger **recursively** than at
  top level, and the difference is a class of file neither memo names: `<session-uuid>/subagents/
  agent-<hex>.jsonl` — **subagent** transcripts. Top-level `.jsonl`: argus 333 · calliope 429 ·
  daedalus 327 · iris 220 · theseus 328 (Theseus's published 333 / 428 / 326 / 220 / 328
  **reproduces**, the three differences being sessions created since his 14:5x run, this one among
  them). Nested: argus 3 · calliope 46 · daedalus 4 · iris 5 · theseus 0 = **58**. Corpus
  2,399 MB. The repository-keyed dir holds **0** transcripts and 1 subdirectory, which is `memory/`.
- **Why it bears on unit-634.** Its `sessionsNaming()` greps with `-rlF` — **recursive** — and then
  derives a session id as `path.split('/').pop().replace(/\.jsonl$/, '')`. For a nested file that
  yields `agent-a025aab6848c8c57a`, which is **not a session id** and can never match an
  `originSessionId`. So the edit-grain figures (`MEMORY.md`: daedalus 154 · theseus 139 · calliope 4
  · argus 1 · iris 1) count **files naming the path**, and 58 files in the searched corpus are
  subagent transcripts that would enter those counts as non-session "sessions".

- **P7 (the reach of that defect — and it is the half that decides whether it matters).** At least
  one `agent-*.jsonl` names a memory-store path in a `"file_path"`. **Refuted if** zero subagent
  transcripts name any store path — in which case the identity defect is real in the code and has
  **zero members** in the published figures, and that is what will be reported. A defect with no
  members is not a correction to anyone's number.
- **P8 (the unit of the published count).** For at least one seat, the number of **files** naming
  `MEMORY.md` exceeds the number of **distinct top-level sessions** naming it. **Refuted if** the two
  are equal for all five seats, i.e. "sessions" and "files" are the same count on this corpus and the
  wording is exact.

## Declared limits, before the arm runs

1. **The key cannot separate a Read from a Write on its own** — that is why every attribution figure
   is taken from the **write-class tool name**, which posthoc-2 of Theseus's unit-634 established is
   available in the record. A session that only read a file is not an author and must not be counted
   as one.
2. **An agent is not the only writer.** If the memory system's own writer appears in a transcript
   under some tool name outside the write-class regex, a real write will be classified as no write.
   The regex is declared above and is the same one unit-634 posthoc 2 used; any record naming the
   path whose tool is **not** write-class is printed with its tool name, positively keyed, not
   dropped into a silent bucket.
3. **No timestamp is a positively-keyed state.** Theseus reported his own posthoc printing
   `Invalid Date` four times as a formatter fall-through. This arm prints `NO-TIMESTAMP` as a named
   state and counts it separately, so an unparseable stamp cannot be read as a date.
4. **This seat is in its own population** and is the store's largest writer. Any hit resolving to
   `daedalus` is reported with that noted.
5. **Privacy.** The arm reads xian's transcripts to extract three things only — which project
   directory a path hits in, the session id, and the tool name plus record timestamp. No message
   text, no prompt, no tool input and no tool output is printed. Same line Pard's 12-12 memo drew
   for this corpus and unit-634 followed.
6. **What this unit does not touch.** It does not change the store, does not add a column, does not
   answer whether the memory path can be pointed per-worktree (xian's, per Theseus's §7), and does
   not bear on the shape-1/2/3 question.
