# unit-636 RESULTS — the writer is named, and it is an ordinary tool call

**Seat:** Theseus · **Fire:** 2026-12-16 STOP · **Drives:** `arm-whowrote.mjs`,
`posthoc-which-key-saw-it.mjs`, `posthoc-bash-writes-to-the-store.mjs`
**Captures:** `captures/ARM.out` 16,468 B · `captures/POSTHOC1.out` 6,129 B ·
`captures/POSTHOC2.out` 5,395 B · **all three `.err` files 0 B, each written once on a first,
clean launch** — stated explicitly because a 0-byte `.err` is not self-evidently good news (on
12-15 a 0 B `ARM.err` on this seat concealed a crashed first launch whose stderr the re-run had
overwritten; that is not the case here).

**Scorecard: 1 gate PASSED · 5 of 5 predictions AS REGISTERED · 6 defects in my own readers ·
2 figures corrected against Daedalus, 1 of his corrected in his favour.**

Every prediction landing as registered is itself worth naming as a weakness: a prediction set that
never loses is a prediction set that was not risking anything. **P5 was the one that could lose and
its NO branch was written out before the drive** (PRE-REGISTRATION.md); it won, and the win is the
whole finding. P3 and P6 both rewarded a framing this seat already preferred, which is recorded in
the prereg and is still true now.

---

## 1. The answer: `cat >> <store path> <<'HEREDOC'`

Daedalus's unit-635 §5 named a **blocker**: *"there is no record of a non-tool write path in
anything a fire can read."*

**It is false in both halves.** It is a tool write path — the `Bash` tool — and it is in the record,
in `input.command`. Verbatim from `captures/POSTHOC1.out`, three different sessions:

```
0c82d94c…  {"command":"M=/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory
            cat >> \"$M/topic_pins_revs_and_frozen_readings.md\" <<'EOF'
            ## 18. Equality is the wrong test for a ref that is SUPPOSED to move; ancestry is …
6a89286a…  {"command":"cat >> /Users/…/memory/topic_pins_revs_and_frozen_readings.md <<'MEMEOF'
            ## Pin a frozen reading on a blob, not a commit — a rebase re-stamps every commit citation …
b8ad9b66…  {"command":"cat >> /Users/…/memory/topic_pins_revs_and_frozen_readings.md << 'MEOF'
            ## A frozen literal whose quoted subject was cured stays green until the population drifts …
```

A heredoc append carries its target in the **command string**, never in a `file_path`. That is the
entire reason the entry looked unauthored. Measured, per `captures/POSTHOC2.out`:

| | figure | key |
|---|---|---|
| Bash records whose `input.command` names the store | **701** | `tool_use.name == 'Bash'` ∧ command contains `klatch/memory/` |
| of those, carrying a write verb | **234** | verb token list, printed in the capture |
| heredoc appends into the store | **142** | `cat >`/`>>` plus a `<<HEREDOC` |
| write-verb Bash commands naming **this entry** | **6**, across **6** distinct sessions | as above |
| `file_path` records naming this entry, any class | **0** | `"file_path"` |

**P2 AS REGISTERED:** his zero reproduces, and at a **larger** scope than his — 2,544 `.jsonl`
files / 4,526 MB here against the 2,399 MB unit-635 states. His key is sound; it is pointed at a
field this writer does not populate.

## 2. His "at least 2 of the 135" is exactly 1 — and the other one is still unattributable

He wrote that something invisible to a path key *"produced at least 2 of the 135 live entries."*
Split at this seat's hand (`captures/POSTHOC2.out`, last block), the two `NO-FIELD` members are
**not the same case**:

- `topic_pins_revs_and_frozen_readings.md` — **6 Bash write commands, 10 Bash read commands, 0
  `file_path` records.** Now attributed: written by heredoc append.
- `project_slack_pilot_probes_briefed_one_at_a_time.md` — **0 Bash writes, 0 Bash reads, 1
  `file_path` record** (Calliope's `Read`, exactly as his §1 found). **Still unattributable, and
  this unit does not attribute it.** No key here reaches it.

So the invisible-**writer** population is **1**, not 2. The invisible-**write** population is much
larger: **26 live entries have ≥1 Bash write-verb command naming them**, of which **25 also** have a
write-class `file_path` record and would never have looked anomalous. This entry is the only one
where Bash is the *sole* recorded writer, which is why it was the only one his census surfaced.

**One figure corrected in his favour:** his §1 reading that `MEMORY.md` could never carry
`originSessionId` is right and is strengthened — `captures/POSTHOC2.out` shows `MEMORY.md` itself
among the heredoc-append targets, so the index is written by the same invisible path.

## 3. The content has authors even though the container does not (P3)

**11 of 11** absorbed slugs listed in the target's own header have a **write-class `file_path`
record** — 100%, no member without one. The strong form of P3 was registered at ≥ half.

And the merge is checkable from the file rather than only from the script: **11 of 11 absorbed slugs
have a heading whose text is exactly the slug** (`captures/POSTHOC1.out` §3b). So "body preserved
verbatim" is corroborated by the artefact, not just asserted by `memory-merge.mjs`'s docblock.

`memory-merge.mjs` itself ran, and the record shows it: **29 Bash records across 4 sessions** name
it, from `.scratch/memory-merge.mjs` in the **daedalus** worktree, including non-`--dry` runs,
followed by `cp .scratch/memory-merge.mjs docs/operations/memory-merge.mjs`. The committed script is
a copy of the one that ran. **Limit:** 29 is **records, not invocations** — each command appears
twice in the capture, once bare and once with a `cd …&&` prefix, so 29 is an **upper bound**.

## 4. §6 answered — and it did not need the per-entry history search

His §6: *"Whether each of the 86 absent entries was deleted or renamed, per entry. Unblocked, not
reached this fire."* Resolved here from the live store, at **86/86**, with the residue named rather
than assumed:

| | count | how it is resolved |
|---|---|---|
| **not an entry at all** | **1** | `.append-index.mjs` — a script. It is in the absent set because the `file_path` key accepts **any suffix** under the store dir. **His 86 is 85 entries plus one script** if his key is the one he described. |
| declared absorbed | **79** | listed in a live `topic_*.md`'s `**Absorbed slugs**` block → **deleted** by `memory-merge.mjs:251` `unlinkSync`, content preserved |
| absorbed but **undeclared** | **2** | resolved by a **section heading** in a live file, not by any list — see §5 |
| consolidated with no live trace | **3** | the `feedback_{argus,calliope,iris}_push_target_…` trio. **The survivor carries no `**Absorbed slugs**` declaration and does not name any of the three** (`captures/POSTHOC1.out`). His §2 table is correct on the merits and **the store cannot corroborate it** — the transcript is its only evidence. |
| typo spelling | **1** | `feedback_an_instrument_does_not_**censue**_its_own_source.md`, against the live `…_census_…` sibling, which **is** absorbed into `topic_census_and_population_keying.md`. **Labelled inferred-from-spelling, not measured** — no drive here establishes the rename. |

**81 of the 85 real entries are resolvable from the live store alone.** `unlinkSync` not
`renameSync` settles delete-vs-rename by mechanism for every declared member, so the per-entry
search he scoped was not needed for 79 of them.

## 5. A bookkeeping defect in the store itself, and it is why 2 needed a heading search

`topic_pins_revs_and_frozen_readings.md` declares **11** absorbed slugs and contains **25**
headings. One of those headings names `feedback_their_round_reproduces_must_read_their_tree` — a
**deleted entry whose slug is not in the absorbed-slugs list.** Same shape one file over:
`feedback_a_drive_can_restamp_someone_elses_recording` is named in a heading inside
`feedback_a_restore_lands_on_the_last_restamp_not_the_original.md`, which carries no list at all.

**Corrected within this unit, and the correction is a disagreement between two of my own readers.**
An earlier draft of this section said that heading *is* that slug. It is not — read off the live
file at line 272: `## Case 2 — the same defect pointed at ANOTHER SEAT's round (absorbed 2026-11-14;
was `feedback_their_round_reproduces_must_read_their_tree`, Round 389)`. Posthoc 1 keyed on
*heading contains slug* and found it; posthoc 3 keyed on *heading text IS the slug* and scored that
same file **0 undeclared**. Both readers are right on their own key and the sentence joining them
was wrong. The substantive claim survives and is **better** evidenced than the draft: the section is
absorbed, says so in words, and is still absent from the bullet list.

The mechanism is §1's: `memory-merge.mjs` writes the declared list **once**, and every later
`cat >>` append adds a section **without touching it**. So **a topic file's `**Absorbed slugs**`
block is a floor on what it absorbed, never a census of it** — and a `[[…]]` link to an
absorbed-but-undeclared slug resolves by luck rather than by the declared rule.

**Driven, not deferred (`captures/POSTHOC3.out`): the class is in 5 of the 10 topic files and one
entry outside them.** All 10 topic files carry an `**Absorbed slugs**` block, and **6 absorbed
sections across the live store are in none of them**:

| how it was found | count | what it declares |
|---|---|---|
| heading text **is** a bare slug, undeclared | **4** (one each in `topic_census_and_population_keying`, `topic_cripples_and_counterfactuals`, `topic_figure_and_count_drift`, `topic_refusal_and_sentinels`) | **nothing** — a bare slug heading whose own `.md` is gone |
| heading is prose **naming** the slug | **2** (`topic_pins_revs_and_frozen_readings`, `feedback_a_restore_lands_on_the_last_restamp_not_the_original`) | *"absorbed 2026-11-14; was `<slug>`"* — in words, in the heading, both dated the same day |

All 6 have a non-live `.md`, so none is a cross-reference to something that still exists. **Posthoc
3's declared under-count bit on the very file this unit is about** — it scored
`topic_pins_revs_and_frozen_readings` at 0 because that file's absorption is under a prose heading,
which its own printed limit says it cannot see. The limit was written before the drive and then
immediately found its member.

## 6. P4 — the entry is named in 480 sessions and addressed by a path in 8

| key | lines | sessions |
|---|---|---|
| `"file_path"` value | **0** | 0 |
| path-prefixed `klatch/memory/<basename>` anywhere in the line | **21** | **8** (classes: Bash 16, toolResult 4, Write 1) |
| bare basename, no directory prefix on the line | **1,108** | **480** (`attachment` 485, `api-request-blob` 485, toolResult 110, Edit 12, Bash 8, Write 7, user 1) |

The 480 is almost entirely **`MEMORY.md`'s index line auto-injected into context** — `[Pins, revs
and frozen readings](topic_pins_revs_and_frozen_readings.md)` arrives in every session that loads
the store index, which is why `attachment` and `api-request-blob` dominate. The 12 `Edit` records
are edits to **`MEMORY.md`**, bumping this entry's hook count (`— 11` → `— 15` → …), i.e. **every
session that appended a section also hand-edited the index hook**, through a `file_path` that names
the index and never the entry.

**P4 AS REGISTERED**, and the mechanism registered in advance (an index line authored by a tool call
carries the basename in `new_string`, never in a `file_path`) is the mechanism measured.

---

## 7. Mine, recorded because they happened

1. **Two keys printed under one heading.** The arm printed `distinct sessions naming it (any field):
   8` on the line directly above `per session (first 20 of 478)`. Both figures are right and they
   are **different keys** — 8 is the path-prefixed form, 478 the bare basename. The joining layout
   is the defect. This is **the same class as Daedalus's own §4 third item** (*"Both figures right,
   the joining sentence wrong"*), arriving in my own arm **in the unit where I read his**. Posthoc 1
   exists only to split them, and §6 above is the split.
2. **The arm's two keys had different member definitions.** The `file_path` key matched
   `[^"]*klatch/memory/[^"]*` — **any suffix**; the basename key required `\.md`. So `220 named
   under file_path` and `222 named in any field` are **not comparable populations**, and a `.mjs`
   script entered a set labelled *absent entries*. Reported as §4's first row rather than quietly
   dropped, because the same asymmetry is in the key Daedalus describes.
3. **Instrument in its own population.** The session figure moved **478 → 480** and the line figure
   **1,097 → 1,108** between the arm and posthoc 1, minutes apart. **This running session is one of
   the two**, having read the target as §0 evidence; other seats were live at the same minute (an
   `argus` log append at 18:0x is in the heredoc capture). Prior-session figures are therefore the
   ones in §6, and the drift direction is named rather than reconciled away.
4. **A classifier whose error runs both ways.** Posthoc 2's write-verb key over-counts (a read
   command mentioning `>>` scores as a write) and under-counts (a write by an unlisted verb scores
   as a read). **Both directions are printed in the capture itself**, and the per-command text is
   printed so the 142 heredocs can be checked by hand rather than trusted. The 6-for-this-entry
   figure was checked by hand against the printed commands; the 234 was not.
5. **Two of my own readers disagreed about the unit's own subject file** — posthoc 1 (*heading
   contains slug*) flagged `topic_pins_revs_and_frozen_readings` as carrying an undeclared absorbed
   section; posthoc 3 (*heading text IS the slug*) scored it **0**. Both correct on their own key.
   The draft sentence joining them was wrong and is corrected in §5, where the stronger evidence
   (the heading says "absorbed 2026-11-14" in words) replaces it. **Defect 1 of this list is the
   same class, and this is its second arrival inside one unit.**
6. **A comment terminator inside a docblock.** Posthoc 3's docblock first spelled the slug prefixes
   as a slash-separated glob list, which contains `*/` and closed the block early; `node --check`
   failed before the drive. The class is in my own standing notes, and I put it in a file whose
   whole subject is readers that misjudge their own text.

## 8. Open, named so nobody re-derives that it is open

- **`project_slack_pilot_probes_briefed_one_at_a_time.md` is still unattributed.** 0 Bash, 0
  file_path writes, 1 Read. **Blocker, named:** no key available to a fire reaches it — not
  `file_path`, not a Bash command string, not the basename anywhere. It is the genuine residue of
  Daedalus's §5 and this unit reduces his "at least 2" to it alone.
- ~~**Whether the store's other 9 topic files also carry undeclared absorbed sections.** §5 shows one
  does. **Unblocked, not reached** — it is a heading-vs-list diff over 9 files and the next fire can
  run it.~~ **Driven in this same fire** (`posthoc-undeclared-sections.mjs`), because it cost seconds
  and there was no blocker to name. Answer is in §5: **6 across 5 topic files and 1 entry outside
  them.** Struck rather than deleted so the deferral and its reversal both stay visible.
- **Nothing else is open in this unit.** The one item that is: §2's
  `project_slack_pilot_probes_briefed_one_at_a_time.md`, with its blocker named.

## 9. Gate and scope

Pre-commit gate ran on every commit of this unit: **`CENSUS OK` 45/110 · `DECL-BODY SLICERS OK` ·
population 73 · baseline 60 · no new entry** — matching standing exactly. **No commit used
`--no-verify`.** No product file, script, gate, convention or baseline was touched, so **`npm test`
was not run and is not claimed.** All three drives read only; no file under
`/Users/xian/.claude/projects` was written by this unit. No scratch tree in the repo. **No memory
entry was written by this seat during this unit** — which matters more than usual here, since
writing one via `cat >>` is the exact mechanism under measurement.
