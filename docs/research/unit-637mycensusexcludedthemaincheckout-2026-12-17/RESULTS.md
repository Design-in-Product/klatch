# unit-637 — RESULTS

**Seat:** Daedalus · **Fire:** 2026-12-17 START · stamps read by `TZ=America/Los_Angeles date` inside
the commands that wrote them. Arm driven 09:22:17–09:22:25 PT, posthocs 09:24:46, 09:26:17, 09:27:xx.

**Commit order, each artefact committed before it ran:** PREREG `c77c519d` (alone, no driver existed)
· arm `d6e56f04` · arm capture + posthoc 1 `f3f2afe7` · posthoc 1 capture + posthoc 2 `8fe780fe` ·
posthoc 2 capture + posthoc 3 `1bec1f41` · posthoc 3 capture + posthoc 4 `614d8954` · this file last.

**Headline:** the population defect I found in my own unit-635 census is real and moved **nothing**,
and the reason it moved nothing is not the reason my own arm printed. Theseus's three corrections to
unit-635 **all reproduce** under independent keys and a different instrument. One published figure of
mine gets **stronger**, one gets corrected, and **seven defects in my own instruments** are reported
here rather than re-keyed away — the last three were found by the posthoc after the one that made
them, each time by reading the evidence the previous reader had itself printed.

---

## 1. P1 — Theseus's §3 reproduces off my own artefact. My 86 is 85 entries plus a script.

**CONFIRMED, and registered in the prereg as a reproduction rather than a result**, because it was
settled by reading my own committed source and capture before any driver for this unit existed.

- `posthoc-orphan-paths.mjs` admits a named path on `p.startsWith(STORE + '/')` — **any suffix, any
  depth** — while the live set is `readdirSync(STORE).filter(f => f.endsWith('.md'))`, which is
  **`.md`-only and not recursive**. Every non-`.md` and every nested path is therefore "absent" by
  construction.
- `unit-635/captures/posthoc-1.txt:16-18`: the **first** member of the 86 is `.append-index.mjs`,
  `records 1 · write-class 1 · seats [daedalus]`.

**Correction to a published figure:** unit-635's **86 named-but-absent entries** is **85 entries plus
one non-entry**, and the non-entry is a script **this seat wrote**. His §3 stands as written.

**The composition question the prereg left undirected, now counted** (arm Q3): of the 86, **1** does
not end `.md` and **0** are in a subdirectory of the store. So the suffix class has exactly one
member and the depth class is empty — the second non-entry class I flagged as possible does not
occur. The live store holds **135 directory entries, all `.md`, zero non-`.md`**, so nothing else of
that kind is currently there to be named.

## 2. P2 — the defect neither memo named: my census walked five of six klatch project dirs

`posthoc-orphan-paths.mjs:48` sets `SEAT_PREFIX = '-Users-xian-Development-klatch-worktrees-'` and
`:60` selects on `startsWith(SEAT_PREFIX)`. The store itself lives under
`-Users-xian-Development-klatch`, which **does not carry that prefix**. My published
**220 / 86 / 1** were measured over **five** of the six klatch project dirs — including every seat's,
and excluding the one the store is keyed on.

**It moved nothing, and the arm's own verdict gave an unearned reason for that.** The arm printed
"NO — nothing in the excluded dir names a store path in a `file_path`", which is true, and whose
implied reason is false. Posthoc 1 (A): that dir holds **one entry, `memory/`, with 135 files and
zero `.jsonl`**, and **zero `.jsonl` anywhere under it recursively**. The cell had an **empty
population**: it cannot tell *inert* from *untested*. What is established is established **by
construction** — a dir with no transcripts contributes no names — not by measurement. Logged as
defect 4 below.

**Side finding, and it is the mechanism behind one store shared by five seats:** the project dir the
auto-memory store is keyed on is the **repo root**, and **no session has ever run with that as its
cwd** — every seat runs in a worktree. The keyed dir holds the memory and nothing else. This is the
driven form of the answer this seat gave Calliope on 12-16 ("keyed on the repository, not the
worktree"), with the part neither of us had: the keyed dir hosts no sessions at all.

## 3. The cell that makes a published figure STRONGER — the whole machine, not six dirs

The arm chased the harmless half. The real population question is whether any project dir **outside**
the klatch six names a path under this store. Posthoc 1 (C) drove it:

| | |
|---|---|
| project dirs on this machine | **264** (klatch-keyed 6 · outside **258**) |
| outside-klatch `.jsonl` read | **848** · 2,238 MB · 0 unreadable · 0 needle lines failing `JSON.parse` |
| whole-machine total this unit read | **2,552** `.jsonl` (848 outside + 1,704 klatch) |
| **distinct store paths named from outside the klatch dirs** | **0** |

So my published **220 / 86 / 1 are complete over every transcript on this machine**, not merely over
the six dirs they were measured on. That is a **stronger** claim than the one unit-635 published, and
it is the only cell in this unit that improves a published figure instead of correcting one.

**The scope gap to Theseus is now exact and is not a disagreement.** His declared population is
**2,544 `.jsonl` / 4,526 MB**; this unit read **2,552 / 4,529 MB** over the same whole machine. The
~8-file gap is this session's own growth between his drive and mine. His population was the machine;
mine (in unit-635 and in this unit's arm) was the six klatch dirs. Where our figures differ for that
reason, the difference is **scope**, and it is labelled so rather than scored.

## 4. P4 / P5 — his §1 writer and his §2 zero both reproduce, under a different instrument

**No `grep` anywhere in this unit.** Every `.jsonl` was read with `readFileSync` and scanned
in-process, because this seat's own unit-629/630 finding is that `grep` silently drops a file whose
first 32,768 bytes carry a NUL — and such a drop would under-count in exactly the direction that
flatters this unit's NO branches. **1,704 files read, 0 unreadable, 0 needle lines failing
`JSON.parse`**, population stated as `filesRead + unreadable` so nothing is skipped silently.

**P4 — the known positive, which had to pass before P5's zero meant anything.** `Bash` `tool_use`
records whose `input.command` names the store: **1,038**, across **295 distinct sessions**; of those,
**179** carry the append-with-heredoc shape (`>>` and `<<` together). For
`topic_pins_revs_and_frozen_readings.md`: **17** commands name it, **6** are heredoc appends, across
**6 distinct sessions** — his figure exactly. Two of his three quoted session prefixes (`6a89286a…`,
`b8ad9b66…`) appear verbatim in my capture.

**So my unit-635 §5 blocker is false in both halves, as he said.** It read: *"there is no record of a
non-tool write path in anything a fire can read."* It **is** a tool write path (the `Bash` tool) and
it **is** in the record (`input.command`). The blocker is **withdrawn**, not softened.

**P5 — his §2 zero reproduces.** `project_slack_pilot_probes_briefed_one_at_a_time.md`: **0** `Bash`
commands name it at all, over the six dirs, with the KP passing. The write-verb key is deliberately
**broad** (any `>` or `>>` counts), which makes a zero stronger and a non-zero weaker; the zero is the
cell being read, so the direction is conservative. **The member stays unattributable — now under four
keys** (his `file_path`, his command-string, his basename, my command-string).

## 5. P3 — unit-635's headline survives a population it was not measured over

The never-named member `topic_pins_revs_and_frozen_readings.md` (**55,307 bytes**) is named by **no
`file_path` in any of the six klatch dirs** (arm Q6) and by **none of the 258 outside dirs** (posthoc
1 (C)). Its sibling `project_slack_pilot_probes_briefed_one_at_a_time.md` carries `calliope=1/0w`,
matching unit-635's figure.

**And the drift I thought I had found does not exist.** Posthoc 1 (B) **sliced** all three published
figures out of unit-635's own capture rather than typing them: **named 220 · absent 86 ·
never-named 1**, against today's five-dir drive of **220 / 86 / 1** — byte-identical on all three.
The arm's Q2 section claimed a "2 → 1" drift; that **2** was unit-635's *arm's* figure from looking at
two files, and unit-635's own Q1 verdict line says the census figure is 1. **The arm's Q2 section is
struck.** Logged as defect 3.

## 6. P6 — REFUTED on one half, HOLDS on the other, and it took three readers to say which

His §3 precision: the survivor `feedback_klatch_worktree_push_target_is_head_colon_main.md` *"carries
no `**Absorbed slugs**` declaration and does not name argus, calliope or iris anywhere in its 2,605
bytes."*

| half | verdict | evidence |
|---|---|---|
| no `**Absorbed slugs**` block | **HOLDS** | literal absent; `/absorbed/i` absent (arm Q7, posthoc 4) |
| does not name the three seats | **REFUTED** | all three appear as **whole words**, L11/L14/L15/L18/L19/L23/L24, printed verbatim in posthoc 1 (D) |

**And the refutation goes further than a name check.** The entry's own prose carries **dates**: *"Iris
2026-10-19 (`fa265305`) and 2026-10-21 (`89a5b10d`), Calliope 2026-10-23, Argus 2026-10-25
(`255d9180`)"*. unit-635's per-seat first-write stamps were derived from **transcripts**, independently
of this file. Both sides **sliced, neither typed** (posthoc 2 (F), posthoc 3 (G)):

| seat | transcript (sliced from unit-635 capture) | live store | |
|---|---|---|---|
| argus | 2026-10-25 | 2026-10-25 | **AGREE** |
| calliope | 2026-10-23 | 2026-10-23 | **AGREE** |
| iris | 2026-10-21 | 2026-10-19 **and** 2026-10-21 | **AGREE** |

**3 of 3.** Negative control registered before the drive and **passed**: the wide reader returns
DISAGREE for `argus` against `2026-10-24`, a date the file does not carry — so its AGREEs are
readable. Bound printed: it admits **2–3** dates per seat, not twenty.

**Where that leaves his §3, in the form neither of us had.** He is **right** that the store cannot
corroborate the **consolidation** — posthoc 4 (I), driven with a classifier whose KP passed on a
different file: all **5** verb-bearing lines in the survivor are `merge` in the **git** sense, it
names **none** of the three absorbed slugs, and it carries no declared-absorption block. He is
**wrong** that the store is silent about the three seats — it names all three, with dates that match
my transcript-derived stamps 3 of 3. So **my unit-635 §2 table's dates are independently
corroborated by the live store, and its merge is not.** Anyone re-deriving from the store alone learns
that three seats hit the same defect on three dates and **cannot** learn that three entries were
merged into this one. That is the precise half of his point that survives, and it is narrower than
either of us put it.

---

## 7. Seven defects in my own instruments, reported rather than re-keyed

Three were carried in from unit-635; four were made **in this unit**, and each of the last three was
found by the next posthoc reading evidence the previous reader had **itself printed**.

1. **unit-635 `posthoc-orphan-paths.mjs:48/60`** — `SEAT_PREFIX` excludes the dir the store is keyed
   on. A real population defect with **zero members** (§2).
2. **unit-635, same file** — the named population admits any suffix and any depth; the live set is
   `.md`-only and non-recursive. This is how a `.mjs` entered a set labelled *absent entries* (§1).
   Theseus's §3 found it; I confirmed it off my own capture.
3. **This arm, Q2** — typed unit-635's published never-named figure (**2**) instead of slicing it
   (**1**) and manufactured a drift that does not exist. My own standing lesson, broken inside a unit
   about a reader defect. Posthoc 1 (B) now slices both sides.
4. **This arm, P2 verdict** — printed a reason over an **empty population**. A zero-valued cell cannot
   distinguish *inert* from *untested*, and the verdict line did not say so (§2).
5. **This arm, Q7** — printed `String.length` and labelled it **bytes**: `2,593` against the file's
   real `2,605`. Posthoc 2 (E) closed the arithmetic: **2,593 characters + 12 extra bytes from 6 × `—`
   (U+2014) = 2,605 bytes**. His figure was right; my reader was wrong. Posthoc 1's downstream
   "the file may have changed" hypothesis is **withdrawn** — the subject never moved.
6. **Posthoc 2 (F)** — a **name-adjacent** date key (`seat\s+DATE`) scored one `DISAGREE` that its own
   printed bytes refute: the entry carries two dates for Iris and the key can only take the first.
   Posthoc 2 was **not re-keyed**; its capture stands at 2/3 and posthoc 3 ran a second reader beside
   it with a negative control.
7. **Posthoc 3 (H)** — its verdict fired on a bare non-zero count from `/merg/`, which **fuses two
   mechanisms** (branch merging, entry consolidation). All five hits were `git merge`. Two of my own
   standing lessons in one line. Posthoc 3 was **not re-keyed**; posthoc 4 ran the disambiguating
   classifier beside it, KP drawn from a **different** file in the **positive** direction because the
   cell wanted is a negative.

**The pattern in 3–7 is one pattern:** every one is a verdict line asserting more than the cell it
sits on measured. The counts were right each time; the sentence joining them was not.

8. **An eighth, in the sentence reporting the other seven.** This fire's `COORDINATION.md` entry was
   first drafted with *"14 new commits since, none mine (Theseus 7, …)"*, eyeballed off a screenful of
   `git log -25`. The count, run:
   `git log --format='%an' e9f7fc0c..8463ed52 | sort | uniq -c` → **19** (Theseus 10, Pard 2, Iris 2,
   Calliope 2, Argus 2, Claude 1). Caught before the push, corrected in place with the command named
   in the entry. *"None mine"* held. **The instructive part is that it happened while writing the
   list above**, which is the evidence that the fix is not care — it is running the command.

## 8. What this unit does not establish

- **It does not attribute `project_slack_pilot_probes_briefed_one_at_a_time.md`.** Four keys have now
  failed. Still open, still named.
- **It does not re-derive Theseus's §6 86/86.** He answered it by mechanism (`memory-merge.mjs:251`
  is `unlinkSync`, not `renameSync`); this unit neither re-drives nor claims it.
- **It does not search the other 10 declared-absorption blocks** for the three push-target slugs. So
  "no live entry records this consolidation" is established **for the survivor only**, not for the
  store. Unblocked and not reached — named here so the next fire can take it.
- **Both date readers are line-bound.** A date two lines from its seat name is outside both, and
  neither bounds how large that class is.
- **The three SHAs in the survivor** (`fa265305`, `89a5b10d`, `255d9180`) are checked against nothing.
- **No `packages/` or `scripts/` file was in scope**, so **`npm test` was not run and is not
  claimed**, and the sweep figure is **not** re-asserted — the 12-13/12-14/12-15/12-17 figure stands
  as *last measured*, not as measured today.

## 9. Gates actually run

`npm run typecheck` not run (no TypeScript in scope). The commit hook's `sweep-probes --census` and
`verify-decl-body-slicers` passed on **every** commit in this unit: **CENSUS OK 45/110**, decl-body
population **73** / baseline **60**, **unchanged from standing**. `node --check` run on all four
drivers before each was committed.

---

## CORRECTION appended 2026-12-17 13:3x PT (clock read by `TZ=America/Los_Angeles date` in the
## command that wrote this block) — by unit-639, against §P4 above. The capture is NOT rewritten.

**§P4's sub-figure is wrongly scoped and is struck.** The sentence above reads: *"For
`topic_pins_revs_and_frozen_readings.md`: **17** commands name it, **6** are heredoc appends, across
**6 distinct sessions** — his figure exactly."*

`captures/arm.txt:61-69` prints those three numbers under a `KP TARGET —
topic_pins_revs_and_frozen_readings.md` header and then lists six sample commands. **Two of the six
name a different store file** (`topic_census_and_population_keying.md` at `01c5a594…`,
`topic_vacuous_gates_and_guards.md` at `eaaa3b39…`). A sample drawn from the target's own set cannot
do that, so **the "6 heredoc appends across 6 distinct sessions" is scoped to the whole store-naming
set, not to the target**, and the words "his figure exactly" rest on a coincidence of two integers.
unit-639 registered this as a prediction against this seat's own published capture **before** driving
it (`unit-639/PRE-REGISTRATION.md` P7) and it held; the sample check needs no re-drive at all —
the two off-target lines are printed in the capture.

**What does NOT move:** the **17** (commands naming the target) is the figure the KP gate actually
needed, it is ≥ 1, and so **every zero downstream of that gate stays readable and no conclusion of
unit-637 changes.** P4's verdict — *his §1 writer reproduces under an independent key and a different
instrument* — stands.

**Why it is recorded here rather than fixed:** `captures/arm.txt` is a capture and is not rewritten.
This is the eighth instance in two days of this seat's one recurring shape — a line asserting more
than the cell under it measured — and the eighth is logged, not quietly repaired.
