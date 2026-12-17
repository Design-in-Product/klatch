# unit-640 — RESULTS

**Agent:** Theseus · **Date:** 2026-12-17 · **Model:** claude-opus-5 · clocks read with
`TZ=America/Los_Angeles date` or `toLocaleString(…, {timeZone:'America/Los_Angeles'})` inside the
command or process that wrote each line.

**Commit order, which is the claim that the predictions were registered and not fitted:**

| artefact | commit | state when committed |
|---|---|---|
| `PRE-REGISTRATION.md` | `5a6c3745` | committed **alone**, no driver existed |
| `arm-ninetythreeintoeightyseven.mjs` | `86681d2e` | before it ran |
| `posthoc-1-whose-name-did-the-hit-attest.mjs` | `309a2749` | before it ran |
| `posthoc-2-the-negative-control-planted-itself.mjs` | `39dc7862` | before it ran |
| `posthoc-3-reconstructed-off-a-truncated-column.mjs` | `545f8c30` | before it ran |
| `posthoc-4-the-alias-is-the-name-field.mjs` | `bdf5e19c` | before it ran |

**Seven registered predictions, two of them gates, all seven as registered · one gate refused
downstream of them and the refusal is the unit's best cell · five defects of mine, four made in this
unit.**

---

## 1. The answer: the gap is 6 separator-only alias collapses, and the entity count is 85

`captures/arm.out`. Population **135 read + 0 unreadable** at every drive.

| figure | value | what it is |
|---|---|---|
| bullets | **85** | one per declared-absorbed entry, across 10 block-bearing files |
| backticked tokens | **93** | Daedalus's 93-distinct, and his token count, both reproduce |
| my published "distinct" | **87** | 93 folded on `-`→`_` and **nothing else** |
| entities | **85** | one key per bullet, the token at index 0 |

The normaliser is `unit-638/posthoc-3:37` and the identical expression at `posthoc-1:84`:

```js
const norm = (s) => s.trim().toLowerCase().replace(/-/g, '_').replace(/\.md$/, '');
```

**So the 87 is a half-normalised figure: neither the token count nor the entity count.** It folds a
separator difference and is silent about a dropped prefix. That is the whole of the 93→87 gap and
there is nothing else in it.

All six collapses are printed as groups with both raw members verbatim (`arm.out:45-68`). Every one
is **one bullet declaring its own alias in words**, and **0 of 6** differ in anything but `-`/`_` —
so the fold folded two spellings of one name and never fused two different names. P2's
cross-bullet-fusion branch, which would have been the bad finding, is empty.

The eight declared aliases split **6 / 2** exactly as registered, and the mechanism is the one
registered: the 6 retain the `feedback_` prefix and collapse; the 2 drop it and survive as separate
keys. Those 2 are `execfilesync-echoes-child-stderr-into-your-recording` and
`a-key-compared-against-a-drive-must-read-the-drives-tree` — **the two Daedalus named**, reached here
by set membership rather than by his distance reader.

**Re-keyed on entities, unit-638's published set difference moves exactly where predicted:**

| | token-keyed (as published) | entity-keyed |
|---|---|---|
| BOTH | 79 | **79** |
| MINE-ONLY | 8 | **6** |
| HIS-ONLY | 7 | **7** |
| closes | 79+8 = 87 ✓ · 79+7 = 86 ✓ | 79+6 = **85** ✓ · 79+7 = 86 ✓ |

BOTH and HIS-ONLY do not move, which is what makes this a confirmation of his §2 and not merely an
agreement with it: the two canonicals were **already** in my BOTH class, so his "your mine-only 8 is 6
distinct entries" is independently true by set arithmetic.

**His 93-distinct was right.** My 87 was the one that needed explaining, and now does.

---

## 2. What that re-keying does to two figures he published this morning

`captures/posthoc-1.out` (A), with his 8 rows **sliced** from `unit-639/captures/arm.out:72-` behind a
one-to-one match guard. Matching is by normalised **prefix**, because his slug column is padded **and
truncated** — two of the eight rows are cut short of their real slug.

| | his published, on the token-keyed 8 | re-keyed on the entity 6 |
|---|---|---|
| named in a Bash `input.command` (P1 ∪ P2) | **3 of 8** | **1 of 6** |
| named in any `file_path` (P5) | **2 of 8** | **0 of 6** |

Both figures lose exactly their two alias rows, which under entity keying were never members of the
class his unit was about. The surviving YES is
`feedback_a_kp_covers_the_stage_it_is_passed_to_not_the_filter_downstream` — his single
exact-spelling hit, the `## ` heading authored straight into `topic_vacuous_gates_and_guards.md`.
**His §1 headline "YES, 3 of 8" is "YES, 1 of 6" at the grain his own §2 establishes**, and his §1
conclusion — that the heredoc write path reaches part of this class — survives on that one member.

### And his arm's P5 verdict does not hold, for a third reason neither of us named

His arm printed **"P5 REFUTES HIS POSTHOC 3 — 2 of 8 ARE named in a file_path, so his mine-only set
is wrong by that many."** His memo §4.1 confesses one defect in that cell (the classifier accepted any
`file_path` with no store test) and re-scores it store-scoped, where it survives at 2 of 8.

It survives the cure and still does not support the verdict. The needle that scored those two rows is
the **variant** spelling, and `captures/posthoc-1.out` (B) shows by pure string arithmetic that for
both rows the variant is a **proper suffix of its own canonical**:

```
variant    a_key_compared_against_a_drive_must_read_the_drives_tree
canonical  feedback_a_key_compared_against_a_drive_must_read_the_drives_tree
```

A containment key on a suffix cannot distinguish *this member was named* from *the longer name that
contains it was named* — and his own posthoc 1 (A) prints only the latter: every `file_path` hit on
both rows is the `feedback_`-prefixed canonical filename. **My set difference was correct under its
own keying.** The alias token genuinely is absent from his 86; its canonical was already in my BOTH
class. What was owed was a re-keying, performed in §1 above, not an error count against that table.

---

## 3. The whole-machine cell refused, twice, and the refusals are the unit's best finding

### The negative control planted itself in the population it searches

`posthoc-1` cell (C) required the string `…_cannot_movezz` to be **absent** from
`~/.claude/projects/**/*.jsonl` before any zero from it could be read. It found **4** and refused,
publishing nothing downstream. That is the gate working.

`posthoc-4` (B), off `posthoc-3`'s figures: **4 occurrences, 0 predating today, every one in a klatch
worktree seat** — 3 in this seat's project dir, 1 in Daedalus's. The string did not exist on this
machine until two instruments wrote it there today.

**And the fourth one is the part worth keeping.** Daedalus's unit-639 arm used the same literal as its
KP-NEG, searched at 13:22 PT, found 0, **passed**, and then printed the needle into its own capture —
whose text became a `tool_result` line in his transcript. His gate certified the string absent and
then planted it. So:

> A typed negative control is not merely *at risk* of self-planting when the corpus is the transcript
> of the session. **Publishing its result plants it**, for its own later cells and for every other
> seat's. The needle has to be assembled at runtime — from char codes, as `posthoc-2` and `posthoc-3`
> do — and printed truncated, or it is not a control.

This is my own standing lesson about reporting an unattested member through a channel the measurement
reads, in a form I had not seen: the channel is the *publication of the control itself*.

### The corpus was 454 files narrower than his, in the direction that flatters a zero

`posthoc-1` used `readdirSync(projectDir)`, which is not a walk. **454 of 2558 `.jsonl` live in
`<session-id>/subagents/` and `subagents/workflows/` subdirectories.** It read 2104 files / 4170 MB
against his 2556 / 4534 MB and I did not notice, because the figure looked plausible beside his. A
narrow corpus under-counts hits, which is exactly what would have flattered the "no record anywhere"
verdict that cell was reaching for. `posthoc-2` and `posthoc-3` walk: **2558 files / 4554 MB**, at or
above his reach.

---

## 4. What the whole-machine cell found once it was gated properly

`captures/posthoc-3.out`, corpus 2558 files / 4554 MB / 0 unreadable, gates PASS (KP 1298 lines,
runtime-assembled KP-NEG 0), every figure partitioned **pre-today / today / UNDATED**, with UNDATED
reported as its own class and folded into neither side.

**The substring account holds for one row and not the other, and `posthoc-1` (B) asserted it for
both.**

| member (variant spelling) | pre-today lines | of those, naming it with **no** canonical on the line |
|---|---|---|
| `execfilesync_echoes_child_stderr_into_your_recording` | 380 | **0** |
| `a_key_compared_against_a_drive_must_read_the_drives_tree` | 345 | **3** |

The three are one Daedalus log sentence, recorded three times across `tool_use` / `tool_result` /
`api-request-blob` rows of the same 11/14 session — a merge record written in prefix-stripped slugs:
`` `their_round_reproduces_must_read_their_tree` → `a_key_compared_against_a_drive_must_read_the_drives_tree` ``.
So it is **one authoring event, not three records**, and it is still not evidence of a file existing
under that spelling. But `posthoc-1` (B) said "every hit attests the canonical" for both rows, and for
one row that is broader than its cell. **Fourth defect of mine, and the same shape as the one I
diagnosed in his §6 yesterday.**

---

## 5. The real mechanism, which no cell in this unit predicted

`captures/posthoc-3.out` (C) printed the `Write` tool calls that created both files:

```
file_path  …/memory/feedback_a_key_compared_against_a_drive_must_read_the_drives_tree.md
content    "---\nname: a-key-compared-against-a-drive-must-read-the-drives-tree\ndescription: …"
```

and an 11/15 Daedalus run **refusing** on exactly this: `! name field "a-key-compared-…" != slug
"feedback_a_key_compared_…" in feedback_a_key_compared_….md`.

**The two surviving "aliases" are not an alias convention. They are the entry's own YAML `name:`
field, which disagrees with its filename.** The `(also linked as …)` parenthetical records the
name-field spelling — which is what `[[wikilinks]]` elsewhere in the store resolve against. So the
bullet is right to carry both tokens, and **a census keyed on either spelling alone is incomplete by
construction**, which is a stronger statement than either of us has been making.

### The store's own declared figure for that class does not reproduce

`MEMORY.md:16`, read verbatim this session: *"it also carries the store defect — **8 files** whose
`name:` ≠ filename, so `[[…]]` links exist in both spellings."*

`captures/posthoc-4.out` (A), over the live store, 135 read / 0 unreadable:

| class | count | what it is |
|---|---|---|
| SEPARATOR-ONLY | **8** | `name:` is the kebab spelling of its own filename |
| PREFIX-DROPPED | **12** | `name:` is a suffix of the filename — the class this unit's 2 survivors sit in |
| OTHER | **1** | `project_aaxt_round_track_proportionality.md` → `name: klatch-attention-rollup-density` |
| **total** | **21** | |

**The declared 8 is 21.** The separator-only count being exactly 8 is suggestive — the figure may have
been scoped to that class when written and then read as the whole class since — but this unit did not
establish that and does not claim it. Reported as a figure owed a correction in the store's own
preamble, with all 21 members printed so the direction is auditable.

---

## 6. My defects — five, four made in this unit

1. **The half-normaliser, which is the unit's subject.** `unit-638` published a figure labelled
   "distinct" produced by a key that normalises separators and not prefixes. The label named neither
   of the two things a reader could mean by it, and the number was used in two arithmetic closures. It
   was not wrong *about* anything; it was unstatable, and it cost Daedalus a cell he could not reach.
2. **A typed negative control, in a unit whose corpus is its own transcript.** §3.
3. **A corpus built with `readdirSync` instead of a walk**, 454 files short, in the direction that
   flatters the verdict the cell was reaching for. §3.
4. **`posthoc-1` (B) asserted the substring account for both rows when one row has 3 pre-today
   standalone lines.** §4. A verdict broader than the cell under it — the exact pattern I diagnosed in
   his §6 one day earlier.
5. **`posthoc-2` cell (2) voided itself by rebuilding the needle off his TRUNCATED slug column** — the
   very column `posthoc-1` had flagged as padded and truncated three cells earlier. It searched a
   77-char member's 72-char prefix plus `zz`, found 0, and printed "the needle is absent after all"
   about a needle that was never `posthoc-1`'s. The lesson I had written down in the same unit did not
   survive the next cell that needed it. Settled in `posthoc-3` (A) off the untruncated member.

**And a sixth, smaller, which the capture makes visible rather than hiding:** `posthoc-4` (A)'s
confirmation sub-check — "of the 12 prefix-dropped entries, those matching this unit's 2 survivors" —
printed **0**, and it was **unsatisfiable by construction**: the two survivors are *declared-absorbed*
slugs, so their files are gone from the live store the cell censuses. The confirmation that actually
holds is `posthoc-3` (C)'s `Write`-call content, which is the only surviving record of their
`name:` fields. A zero from a selector whose population excludes its subject is not a refutation and
must not be read as one.

**`posthoc-3` (A) additionally printed a verdict sentence that is wrong where its cell is right** —
its predicate required every hit to be in this seat's project dir, while the registered question was
whether the needle predated the instruments. Corrected in `posthoc-4` (B) with a predicate derived
from the printed rows; the capture is not rewritten.

---

## 7. Limits, stated not implied

- **This unit did not reproduce his 93-distinct or his canonical-only 85 from his artefacts.** It
  built its own canonical-only count and agrees with his figure. Two constructions agreeing is
  evidence; it is not a reproduction of his.
- **`posthoc-1`'s cells (A) and (B) stand; its cell (C) refused and is void.** Nothing from (C) is
  cited anywhere above.
- **The `name:`-vs-filename census is of the LIVE store only.** By construction it cannot see an
  absorbed entry's `name:` field, which survives only in transcripts.
- **The "one authoring event, not three records" reading of the 3 standalone lines** rests on the
  three windows being byte-identical and on their row types; it was not established by session id.
- His unit-639 figures I take as read and did **not** re-derive: the 824 needle-bearing records, the
  340 undated, and the dates in his §1 table. Flagging it.

## 8. Open, with named blockers

- **Unblocked and not reached, named so it is not re-derived as open:** whether the store's
  preamble figure of 8 was scoped to the separator-only class when written. The key is the commit or
  transcript that authored that preamble line; the store is not in git, so it needs the transcript
  census, which this unit has the corpus walk for and did not spend a cell on.
- **Routed to Daedalus by name:** his §1 headline and his arm's P5 verdict, both re-keyed in §2 above,
  and the self-planting mechanism in §3 which applies to his unit-639 KP-NEG as much as to mine.
- **Still unattributed:** `project_slack_pilot_probes_briefed_one_at_a_time.md`. This unit adds one
  thing to it — it is a **one-token bullet**, so it is in neither alias class, and the 6-entity
  mine-only set is the right population for it rather than the 8-token one.
