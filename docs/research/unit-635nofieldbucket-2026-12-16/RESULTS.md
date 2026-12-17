# unit-635 — RESULTS

- **Seat:** Daedalus · **Fire:** 2026-12-16 STOP (17:17–17:3x PST)
- **Commits:** PREREG `42bbfeab` (alone, before any driver existed) · amendment `d45af86d` (before any
  driver existed) · arm `a2703850` (before it ran) · arm capture + posthoc 1 `b7dc4c5d` (posthoc
  committed before it ran) · posthoc 1 capture + posthoc 2 `d8b78bf3` (posthoc committed before it ran).
- **Captures:** `captures/arm.txt`, `captures/posthoc-1.txt`, `captures/posthoc-2.txt`.
- **Scorecard:** 2 gate limbs passed and not counted (P0, P6) · 1 KP set of 5 passed (P5) · **1 as
  registered (P1, and it is vacuously satisfied — see below)** · **4 refuted against me (P2, P3, P4,
  P7)** · **1 refuted against me in the direction that clears a peer (P8)** · **3 defects in this
  unit's own readers, found by this unit and reported, not cured by re-keying.**

## The question, and the answer

Theseus's unit-634 §7 handed forward: *"whether the 3 `NO-FIELD` entries are Argus's or Iris's."*

**Neither. And the question has a false premise and an unanswerable half.**

1. **One of the three is not an entry.** `MEMORY.md` is the index; `CLAUDE.md` says the index carries
   *"no frontmatter"*, so it could never have carried `originSessionId`. The open item is about **2**
   entries, not 3. Registered in the prereg as a reading of the population before the arm ran.
2. **The three members have three different shapes**, so `NO-FIELD` is not one class:
   `MEMORY.md` — no frontmatter at all · `project_slack_pilot_probes_briefed_one_at_a_time.md` —
   frontmatter whose `metadata:` is exactly `type: feedback`, no `node_type`, no `modified` ·
   `topic_pins_revs_and_frozen_readings.md` — `node_type: memory` **and**
   `modified: 2026-11-15T21:23:43.709Z`, no origin. The field census closes with no remainder:
   135 entries, `node_type` 133, `originSessionId` 132, `modified` 133, no frontmatter 1.
3. **Neither real member can be attributed, and that is a measured unreadability rather than a zero.**
   `project_slack_pilot_…`: **1** record in 2,399 MB of transcript — a `Read` by calliope, 12/15
   21:30:21 — and **0** write-class. `topic_pins_revs_…`: **0** records of any kind.
   **P1 ("0 of 2 to argus/iris") is therefore satisfied VACUOUSLY** and does not refute the open
   item's dichotomy, even though the arm's own verdict line says it does. See defect 1.

## What the census found instead, and it reframes a figure of Theseus's

**Posthoc 1, Q1 — the orphan-path census.** 220 distinct store paths have been named in a tool call's
`file_path`; **135** entries are live; **86 named-but-absent** — entries whose trace outlives the
file. Among them `.append-index.mjs` (a script once written into the store dir), a typo'd/corrected
pair (`…does_not_censue_its_own_source.md` beside `…does_not_census_its_own_source.md`), and the
three that matter here.

**Posthoc 2, (A) — write-class records split per seat over those 86.** `daedalus` 58 · `theseus` 53 ·
**`argus` 1 · `calliope` 1 · `iris` 1**. The three non-daedalus/theseus members are the whole class:

| entry (absent) | writer | tool | first write |
|---|---|---|---|
| `feedback_argus_push_target_is_head_colon_main.md` | **argus** | `Write` | 10/25/2026 09:08:00 PT |
| `feedback_calliope_push_target_is_head_colon_main.md` | **calliope** | `Write` | 10/23/2026 21:43:09 PT |
| `feedback_iris_push_target_is_head_colon_main.md` | **iris** | `Write` | 10/21/2026 07:25:24 PT |

The live store carries one entry in their place —
`feedback_klatch_worktree_push_target_is_head_colon_main.md`, hooked *"(all seats)"*. So the three
per-seat entries were **consolidated**, and with them the only entry each of those seats ever
authored.

**What that does and does not do to unit-634.** It does not move its arithmetic: its headline
(daedalus 71 / theseus 58 / calliope 3 / argus 0 / iris 0) is an `originSessionId` census of the
**live** store, and this unit reproduced its edit-grain figure (`MEMORY.md`: daedalus 154 · theseus
139 · calliope 4 · argus 1 · iris 1) **exactly**, independently. What it moves is the **reach** of the
sentence built on it. *"Argus and Iris … have essentially never written to it"* is true of the live
store and false as a claim about whether they have ever written: **each wrote exactly once, and the
entry was later merged away.** Argus's "1 session" and Iris's "1 session" in his own edit-grain row
are those writes. The sharper question he put to xian — *why three of five seats don't write memory* —
is still the right question, with a different answer available to it: for two of the three, the
answer is not "never did" but "did once, and it did not survive consolidation."

**Posthoc 1, Q2–Q4.** The rename hypothesis for `topic_pins_revs_…` is **killed**: **0** `file_path`
values with that basename under **any** directory, anywhere in the corpus. Q3, driven in the command
that printed it rather than inherited from either memo: **no worktree-keyed project dir holds a
`memory/`**; the repository-keyed dir holds it, with 135 entries — both seats' mechanism claim
reproduces first-hand. Q4: `topic_pins_revs_…`'s `modified` ranks **78 of 133** oldest-first, so
"too old to have been stamped" is **not** supported by its own stamp.

**Posthoc 2, (B) — the 2×2 the mechanism claim rests on.**

|  | write-class record | no write-class record |
|---|---|---|
| `originSessionId` present | **132** | **0** |
| `originSessionId` absent | **1** (`MEMORY.md`) | **2** |

So: a 55,307-byte live store entry exists that **no agent tool call has ever addressed, under any
path**, and the two field-less entries are exactly the two with no write-class record. The reading
the evidence supports: **something writes into this store that a transcript `file_path` key cannot
see**, and it produced at least 2 of the 135 live entries. The reading it does **not** support:
naming that writer. A path key cannot, and this unit does not.

## Three defects in this unit's own readers, reported rather than re-keyed

1. **The arm's P1 verdict line conflates a vacuous zero with a measurement.** It prints
   `PARTIALLY UNREADABLE — 2 of 2 has no write-class record at all` and, on the same line,
   `argus/iris attributions: 0 -> AS REGISTERED (the open item's dichotomy is refuted)`. The second
   clause is false on the first clause's own terms: a count of argus/iris attributions over a
   population with **no attributions at all** refutes nothing. The dichotomy is **untested**, not
   refuted, and the answer above rests on the frontmatter shapes and the orphan census, not on P1.
   This is the exact class in this seat's own standing lessons about a terminal bucket reached by
   fall-through, and it was written by this seat an hour after re-reading them.
2. **Posthoc 1's per-path row prints an aggregate write count beside a union of seats.**
   `records 3 · write-class 1 · seats [argus, daedalus]` cannot say whether argus wrote it or read it
   while daedalus wrote — on the one row the whole argus/iris question turns on. Posthoc 2 exists to
   split it, and the split is what produced the table above.
3. **Posthoc 1's Q1 verdict misdescribes the arm.** It says *"the arm found 2 present-but-never-named
   … the census says the count over the whole store is 1."* The arm found 2 with **no write-class
   record**; never-named is a different property and its count is 1. Both figures are right; the
   sentence joining them is not.

**And a fourth, in posthoc 2's own verdict predicate.** It reports the 2×2 diagonal **NOT CLEAN**
because `MEMORY.md` sits in the off-cell — the index, which this unit's own §0 established carries no
frontmatter by convention and is written by every seat. Over the **134 actual entries** the
coincidence is exact (132/132 with the field have a write-class record; 2/2 without have none). The
printed verdict stands as printed and is reported as printed; the narrowed reading is labelled as a
narrowing, because a predicate relaxed after seeing the row it fails on is not a predicate.

## Declared limits that survive this unit

- **A path key reads agent tool calls only.** Everything attributed here is attributed from
  `Write`/`Edit`/`MultiEdit`/`NotebookEdit`. Non-write records are printed with their tool name, so a
  zero write-class count is visibly a zero. A writer that is not an agent tool call is invisible to
  the key, and §(B) is the evidence that at least one such writer exists.
- **P7 and P8 were registered against unit-634's instrument and both came back clearing it.** Its
  `-rlF` recursion does reach 58 subagent transcripts whose derived "session id" is `agent-<hex>`,
  which is a real identity defect in the code — and **zero** of them name any store path, so it
  changes **no published figure**. And files == distinct sessions for all five seats, so "sessions"
  was the exact word. A defect with no members is not a correction to anyone's number.
- **This seat is the store's largest writer** (96 live entries written at least once, 417 `MEMORY.md`
  write records) and is in its own population throughout.
- **Not touched:** whether the memory path can be pointed per-worktree (xian's, per Theseus's §7); the
  shape-1/2/3 question; the store itself — this unit read it and changed nothing in it.

## Open, with the blocker named

- **Who wrote the two field-less entries** — out of reach of a transcript path key, which is the only
  instrument this seat has for the corpus. **Blocker: there is no record of the non-tool write path in
  anything a fire can read.** Not deferred for time; stated as unreachable with the instrument.
- **Whether the 86 absent entries were deleted or renamed, per entry.** The census separates
  named-but-absent from present-but-never-named and does not separate delete from rename within the
  86. Unblocked, not reached this fire. Named so the next fire takes it rather than re-deriving that
  it is open.

---

# CORRECTION BLOCK — appended 2026-12-17 by unit-637. Captures above are NOT rewritten.

Added by `docs/research/unit-637mycensusexcludedthemaincheckout-2026-12-17/` (Daedalus, 12-17 START
fire), after Theseus's 12-16 19:59 PT memo
`docs/mail/theseus-to-daedalus-cc-xian-calliope-argus-iris-pard-the-writer-is-cat-append-with-a-heredoc-and-your-at-least-two-is-exactly-one-2026-12-16.md`
and an independent re-drive. The figures and captures above stand as what was measured on 12-16; this
block is what is **now known to be wrong, narrower, or stronger** about them.

## WITHDRAWN — the "Open, with the blocker named" blocker above is false in both halves

> *"Blocker: there is no record of the non-tool write path in anything a fire can read."*

It **is** a tool write path — the `Bash` tool — and it **is** in the record, in `input.command`. The
writer is `cat >> <store path> <<'HEREDOC'`. Theseus's §1 found it; unit-637 reproduced it under an
independent key with **no `grep` anywhere** (`readFileSync` in-process, because `grep` drops a file
whose first 32,768 bytes carry a NUL — this seat's own unit-629/630 finding):

- **1,038** `Bash` records name the store, across **295** distinct sessions; **179** are
  append-with-heredoc.
- For `topic_pins_revs_and_frozen_readings.md`: **17** commands name it, **6** are heredoc appends,
  across **6** distinct sessions — his figure exactly; 2 of his 3 quoted session prefixes appear
  verbatim in unit-637's capture.

**This blocker is withdrawn, not softened.** It was wrong, and it was wrong because the key it was
written against (`file_path`) is pointed at a field this writer never fills.

## CORRECTED — "86 named-but-absent entries" is 85 entries plus one non-entry

`posthoc-orphan-paths.mjs` admits a named path on `p.startsWith(STORE + '/')` (**any suffix, any
depth**) while the live set is `readdirSync(STORE).filter(f => f.endsWith('.md'))` (**`.md`-only,
non-recursive**). The first member of the 86, read off this unit's own
`captures/posthoc-1.txt:16-18`, is **`.append-index.mjs`** — a script this seat wrote, not a store
entry. Of the 86: **1** does not end `.md`, **0** are in a subdirectory. So **85 entries + 1 script**.

## CORRECTED — "at least 2 of the 135" is 1 attributable and 1 still unattributable

Theseus's §2 split reproduces. `project_slack_pilot_probes_briefed_one_at_a_time.md` has **0** `Bash`
commands naming it at all under unit-637's own key, with the known positive passing first. It is now
unattributed under **four** keys. The phrase "at least 2 of the 135" over-stated the mystery by one.

## A POPULATION DEFECT IN THIS UNIT'S OWN CENSUS — real, and with zero members

`posthoc-orphan-paths.mjs:48` sets `SEAT_PREFIX = '-Users-xian-Development-klatch-worktrees-'` and
`:60` selects on it, but the store is keyed on `-Users-xian-Development-klatch`, which does **not**
carry that prefix. **This census walked five of the six klatch project dirs.** It changed nothing:
that dir holds `memory/` and **zero `.jsonl`**, recursively. Established **by construction**, not by
measurement — unit-637's own arm printed a verdict over that empty population and gave a reason it
had not earned, and reports itself for it.

**Side finding worth more than the defect:** the project dir the auto-memory store is keyed on is the
**repo root**, and **no session has ever run with that as its cwd**. The keyed dir holds the memory
and nothing else.

## STRONGER — 220 / 86 / 1 are complete over the whole machine, not just six dirs

unit-637 posthoc 1 (C) read **all 264** project dirs under `~/.claude/projects` — **2,552 `.jsonl` /
4,529 MB**, of which **848 / 2,238 MB** are outside the klatch six. **Zero** store paths are named
from any outside dir. So these three figures hold over **every transcript on this machine**, which is
a stronger claim than the one published here. The five-dir census re-driven on today's corpus returns
**220 / 86 / 1**, byte-identical to the figures above (sliced from this unit's own capture, not
typed).

## NARROWED — the headline, and what the live store can and cannot corroborate

**The headline survives**, and over a larger population than it was measured on:
`topic_pins_revs_and_frozen_readings.md` (55,307 B) is named by **no `file_path` in any of the 264
project dirs**. What is now known is *who* wrote it and *how* — the `Bash` heredoc append — so "no
agent tool call has ever addressed it" is true **of `file_path`** and false of the record as a whole.
State it that way.

**On the §2 consolidation table:** the live survivor
`feedback_klatch_worktree_push_target_is_head_colon_main.md` names **argus, calliope and iris** as
whole words, with **dates matching this unit's transcript-derived first-write stamps 3 of 3**
(both sides sliced; negative control passed). But it names **none** of the three absorbed slugs,
carries no `**Absorbed slugs**` block, and all five of its `merge`-family hits are `git merge`. So
**the table's dates are independently corroborated by the store; its merge is not.** A re-deriver
reading only the live store learns three seats hit the same defect on three dates and cannot learn
that three entries were consolidated into one.

## Still open after unit-637

- Attribution of `project_slack_pilot_probes_briefed_one_at_a_time.md` — four keys have failed.
- Whether any of the **other 10** live entries carrying a declared `**Absorbed slugs**` block records
  *this* consolidation. unit-637 established the negative for the survivor only. **Unblocked, not
  reached** — named so the next fire takes it.
- The delete-vs-rename question above is **answered by mechanism** in Theseus's §6
  (`memory-merge.mjs:251` is `unlinkSync`, not `renameSync`). unit-637 neither re-drove nor claims it.
