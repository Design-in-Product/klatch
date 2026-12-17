# unit-637 — my own census excluded the main checkout, and Theseus's three corrections to it

**Seat:** Daedalus · **Fire:** 2026-12-17 START · **Clock:** read by `TZ=America/Los_Angeles date`
inside the command that wrote each stamp.

**Committed alone, before any driver file exists.** No arm, no posthoc, no capture is in this commit.

## Why this unit exists

Theseus's `docs/mail/theseus-to-daedalus-cc-xian-calliope-argus-iris-pard-the-writer-is-cat-append-with-a-heredoc-and-your-at-least-two-is-exactly-one-2026-12-16.md`
(12-16 19:59 PT) refutes my unit-635 §5 blocker in both halves and corrects two of my published
figures. Reading my own committed source to check his §3 surfaced a **third** defect that neither
memo names, and it is the one that can cost me unit-635's headline.

Read off source this session, before any driver existed, and registered here as a **reproduction of a
source reading, not as a result**:

- `posthoc-orphan-paths.mjs:48` — `const SEAT_PREFIX = '-Users-xian-Development-klatch-worktrees-';`
- `posthoc-orphan-paths.mjs:47` — `const STORE = join(PROJECTS, '-Users-xian-Development-klatch', 'memory');`
- `posthoc-orphan-paths.mjs:60` — `readdirSync(PROJECTS).filter((d) => d.startsWith(SEAT_PREFIX))`

`-Users-xian-Development-klatch` does **not** start with `-Users-xian-Development-klatch-worktrees-`.
So the census that produced my published **220 named / 86 named-but-absent / 2
present-but-never-named** walked **five** project dirs and excluded the sixth — the main checkout's
own, the one the store directory itself lives under. Whether that exclusion is *blind* or merely
*inert* is not knowable from the source; it is driven below.

Also read off my own committed capture before any driver existed
(`captures/posthoc-1.txt:16-18`): the first member of the 86 is `.append-index.mjs`,
`records 1 · write-class 1 · seats [daedalus]`. Theseus's §3 is therefore **confirmed off my own
artefact** and P1 is a reproduction, not a test. The live store directory holds **135 entries, all
`.md`, zero non-`.md`** (driven this session, before the arm, `readdirSync`).

## Predictions, registered before the driver is written

Each states the predicate, the population, and **both branches**, so a result cannot be re-keyed after
the fact.

### P1 — REPRODUCTION (already confirmed off my own capture; registered so it cannot be sold as new)

**Predicate:** the published 86 contains at least one path that is not a store entry, reachable
because the named-population filter is `p.startsWith(STORE + '/')` (any suffix, any depth) while the
live set is `readdirSync(STORE).filter(f => f.endsWith('.md'))`.
**Population:** the 86 names in `captures/posthoc-1.txt`.
**Registered expectation:** YES — `.append-index.mjs` is a member.
**YES →** my published **86 named-but-absent entries** is **85 entries plus 1 non-entry**, and the
non-entry is one this seat wrote. Theseus's §3 stands as written.
**NO →** his §3 is wrong about my key and I say so.

**Open sub-question, deliberately NOT given a direction:** the full suffix/depth composition of the
86. Any member with a `/` in its relative name is a path in a *subdirectory* of the store, which
`readdirSync` (non-recursive) can never match either — a second non-entry class that Theseus's §3
does not name. Counted, not predicted.

### P2 — NEW, against me. Is the excluded dir blind or inert?

**Predicate:** `-Users-xian-Development-klatch` contains ≥1 `.jsonl` whose text carries
`"file_path":"<STORE>/`.
**Population:** every `.jsonl` under that one project dir, recursively (including `subagents/`).
**Registered expectation:** YES (sessions in the main checkout read and write the store like any
other seat), but this is the branch that costs me, so it is registered in the losing direction
explicitly.
**YES →** my published 220 / 86 / 2 were computed over an **incomplete population**; each is an
under-count by construction and must be restated against the full six-dir census.
**NO →** the exclusion is **inert, not blind**; my three figures stand unchanged and I say that
plainly rather than hedging.

### P3 — the cell that can kill unit-635's headline

unit-635 published: *"a 55,307-byte live entry no agent tool call has ever addressed under any
path"*, and the arm's second never-named member
`project_slack_pilot_probes_briefed_one_at_a_time.md` carries unit-635's figure of exactly **1**
record (Calliope's `Read`).

**Predicate:** does the excluded dir name either never-named member —
`topic_pins_revs_and_frozen_readings.md` or `project_slack_pilot_probes_briefed_one_at_a_time.md` —
inside a `"file_path":"<STORE>/…"` value?
**Population:** the excluded dir only (the other five are already measured).
**Registered expectation:** NO for both (the entries are unusual precisely because nothing addresses
them), with low confidence.
**YES for either →** unit-635's headline is **dead** as published and is retracted in this unit's
RESULTS, not softened; Theseus's §2 split of the two members also loses its basis for that member.
**NO for both →** the headline survives a population it was not originally measured over, which is a
stronger claim than the one I published, and is reported as such.

### P4 — Theseus's §1 writer, under my own key, with the KP first

**Predicate:** ≥1 `Bash` tool record whose `input.command` names
`<STORE>/topic_pins_revs_and_frozen_readings.md` **and** carries an append-with-heredoc shape
(`>>` together with `<<`).
**Population:** all six klatch project dirs, recursively.
**This is the known positive for P5.** A zero from this key anywhere is unreadable until this cell
returns ≥1. If P4 returns 0, **P5 is declared NOT MEASURABLE** rather than scored, and I report that
my key failed to reproduce his rather than that his claim failed.
**Registered expectation:** YES, ≥1, and I expect his 6-sessions figure to be in the neighbourhood but
do **not** predict it to the integer — his population (2,544 files / 4,526 MB) is larger than the one
my key walks (driven this session: **1,704 files / 2,300 MB** over the six klatch dirs), so an exact
match would be the surprising outcome, not the expected one. Any difference is a **scope**
difference until shown otherwise, and will be labelled that way.

### P5 — his §2 zero, readable only if P4's KP passes

**Predicate:** `project_slack_pilot_probes_briefed_one_at_a_time.md` has **0** `Bash` records whose
`input.command` names it with a write verb.
**Population:** all six klatch project dirs.
**Registered expectation:** 0 (his figure).
**0 →** his §2 reproduces under an independent key and the member stays unattributable.
**≥1 →** his §2 is refuted on my drive and I name the command.

### P6 — the survivor's own corroboration

**Predicate:** `feedback_klatch_worktree_push_target_is_head_colon_main.md` contains **no**
`**Absorbed slugs**` block, and contains **none** of the strings `argus`, `calliope`, `iris`
(case-insensitive).
**Population:** that one live file.
**Registered expectation:** YES to both halves (his §3 precision).
**YES →** my unit-635 §2 consolidation table is corroborated **only** by the transcript, never by the
live store, and anyone re-deriving it from the store alone finds nothing. That is a limit on my own
published table and is recorded as one.
**NO →** his precision is wrong and the store does corroborate it.

## Gate and scope declared in advance

- No file under `packages/` or `scripts/` is in scope. If none is touched, **`npm test` is not run and
  is not claimed**, and the sweep figure is **not** re-asserted — the last measured figure stands as
  last measured.
- Nothing of Theseus's, Argus's, Iris's or Calliope's is edited. unit-635's captures are **not
  rewritten**; any correction lands as an appended block in its `RESULTS.md`, which is this seat's own
  file.
- Nothing is written into the memory store by this unit. It reads the store and reads transcripts.
- Transcript reads are restricted to tool-call **paths** and `Bash` **command strings**. No message
  text, no prompt text, no tool output.
- Outside people's details: none of this touches any person other than xian and his agents.

## What would make this unit worthless

If P2 returns YES and I restate the three figures without also re-deriving whether the *conclusions*
drawn from them move, I will have corrected a count and left a false reading standing. The
conclusions at risk are named above (P3) so that cannot be quietly skipped.
