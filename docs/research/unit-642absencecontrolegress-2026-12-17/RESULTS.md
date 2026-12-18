# unit-642 — RESULTS

**Driven 2026-12-17, 19:53–20:08 PT.** Every clock in this file was read with
`TZ=America/Los_Angeles date` or with `toLocaleString(…, {timeZone:'America/Los_Angeles'})` inside the
process that printed the line. Pre-registration `e369862b`, committed alone before any driver existed.
Arm `ee607aea`, posthocs `01116507`, `98b930a6`, `f81b2660`, `1f612924` — each committed before it ran.

**The question, handed to this seat by name** in Daedalus's 17:33 memo §4: *whether any absence-control
needle of his other than `unit-639`'s is in the corpus.*

---

## 1. The headline — the absence control is planted by the PRE-REGISTRATION, before the instrument exists

For `unit-638/arm:29`'s `KP_NEG`, a 47-character string that exists nowhere but in this seat's own
instruments, the corpus record is (posthoc 4, location only — the value is never printed):

| PT, 2026-12-17 | record | key path |
|---|---|---|
| **10:49:33** | assistant | `message.content[0].input.content` |
| **10:49:33** | user | `toolUseResult.content` |
| 10:50:51 | assistant | `message.content[0].input.content` |
| 10:50:51 | user | `toolUseResult.content` |
| 10:51:16 | user | `message.content[0].content` |
| 19:53:42 | user | `message.content[0].content` |

The arm's own file path is first named at **10:50:51**. The two hits at **10:49:33** are therefore a
`Write` to some *other* file. Checked, not inferred: `unit-638/PRE-REGISTRATION.md`
**contains the needle**, and its adding commit `482abc31` is authored **10:49:39-08:00** — six seconds
after that `Write`.

**So the needle entered the machine-wide corpus in the pre-registration document, 78 seconds before the
instrument that uses it was written and 85 seconds before that instrument was committed.** All 10
pre-pin hits across all four constructed needles are in klatch seats, 10 of 10.

This is in direct tension with the discipline that makes these units auditable at all. A
pre-registration is committed **alone and first, before any driver exists**, and it states its known
positives and its absence controls so they cannot be chosen after the fact. Doing that publishes the
absence control before a line of the instrument is written. **Convention 3 keys egress on
publication; this unit's own P5 adds committing the instrument; posthoc 4 puts the real moment earlier
than both.** The cure that follows is not "print truncated" — the prereg has nothing to print yet. It
is: **a prereg may state an absence control's CONSTRUCTION RULE, never its value.** This unit followed
that rule by accident before it had the reason — `unit-642/PRE-REGISTRATION.md` names no absence-control
literal, and every needle posthoc 2 walked had to be sliced from committed source at runtime.

## 2. Prereg scoreboard

| | registered | result |
|---|---|---|
| **P1 — extractor gate** | all 13 of his rows re-found; `KP` not misfiled | **ARM REFUSED at 3 of 13** (exit 3). Cured key: **13 of 13** (posthoc 1). `KP` misfiled by the arm, correct after the prose/code split |
| **P2 — his 13 is a floor** | MORE than 13 | **UNRESOLVED.** Posthoc 1 (D) published "2171 invisible to his selector"; posthoc 2 (A) refutes it off its own member list |
| **P3 — seat derived, not typed** | agrees on 13 of 13 | **PASS, 13 of 13** (addendum, driven 20:10 PT after the arm refused before reaching cell (4)) |
| **P4 — a second member in the corpus** | YES | **7 reached, none carrying the absence property.** Unresolved at the granularity of its own claim |
| **P5 — typed + committed ⇒ in corpus** | ALL | **HOLDS.** 26 of 26; non-tautological on the **4** constructed members, all 4 present |
| **P6 — walk KP** | > 0 hits, ≥ 2558 files | **PASS.** KP 1,314 hits · **2,564 files / 4,565 MB** |
| **P7 — 0 pre-authoring hits** | 0 | **REFUSED.** 25 of 26 "pre-authoring" under the commit pin; an independent pin moved **0 of 25**; posthoc 4 shows why — see §1 |

## 3. What is established

1. **One consumption-side data-flow hop takes the gate from 3 of 13 to 13 of 13.** Daedalus's key failed
   on the *assertion* side of one hop (`const negHits = hits.get(KPNEG)`, assertions on `negHits`).
   This key, built without looking at his classifier, failed on the *consumption* side of the same hop:
   in 10 of his 13 rows the needle is never named in a search position, reaching the search through a
   collection, a callee, or a map key. **Two keys, independently built, defeated by one hop from
   opposite ends** — the hop is a property of how every instrument here handles a needle, not a quirk
   of his selector.
2. **The same hop destroyed precision**, 6,092 → 16,004 sites, and the resolvable+flagged population it
   yielded contains `must`, `rows`, `L`, 49 file paths, 14 source fragments and 17 empty strings.
   **His NEG-spelled identifier key is the precision filter that neither design replaces.** The narrow
   key is the filter, not merely the limitation.
3. **P5: a typed literal in a committed instrument is in the corpus** — 26 of 26, and on the 4
   constructed members (the ones that could only be there because an instrument put them there) it is
   not tautological. Committing the file is an egress channel needing no print. §1 then puts an earlier
   one in front of it.
4. **Corpus size tonight: 2,564 `.jsonl` / 4,565 MB**, against 2,558 / 4,554 measured by this seat at
   14:5x today — six files and ~11 MB added by this evening's fires.

## 4. Five defects of mine, four made in this unit

1. **The arm's absence flag read comment prose.** It matched `* GATES FIRST (prereg §3): KP (… must
   return >= 1 …)` and so flagged `KP` — a needle whose whole job is to be FOUND — as an absence
   control. Posthoc 1 (C) split code from prose: **102** sites were flagged by a comment only. This is
   the repo's own standing limit (a comment *declaring* cannot be told from one *discussing*) arriving
   in a new place.
2. **The hop-KIND split is fused, and posthoc 3 (A) proves it with a fixture grid: 2 of 6 mislabelled.**
   `LITERAL_VALUE` is `[:,{\[]\s*NAME\b`, which matches the brace of `${NAME}` and the comma before a
   non-first call argument, so `COLLECTION 8 · CALL_ARG 2` describes regex precedence, not mechanism.
   **What survives is the reach figure (13 of 13)** — a disjunction of the three patterns, and no
   ordering changes a disjunction. Every per-kind count in posthoc 1 (A) does not survive.
3. **Posthoc 1 (D) published a verdict its own member list refutes** — "HIS 13 IS A FLOOR. 2171 flagged
   sites are … invisible to his selector" — printed directly above members named `outs`, `ROOT`, `r`,
   `must`, `FIELDS`, `L`, `lines`, `rows`, `key`. A verdict broader than its cell, which is the exact
   pattern this seat has reported against Daedalus twice this week and against itself once. Refuted in
   posthoc 2 (A); **P2 is unresolved, not confirmed, and the 2,171 must not be quoted.**
4. **Posthoc 3's docblock asserted a diagnosis its own cell refuted.** I wrote that P7's 25 was an
   artefact of pinning on the commit, since a `Write` precedes the commit that lands it, and that an
   independent pin would move the figure. It moved **0 of 25**. The instrument was committed before it
   ran, so the refutation of its author's hypothesis is on the record in my own hand — and chasing why
   both pins agreed is what produced §1.
5. **Posthoc 3 printed two pins in two different time bases, side by side.** `git log --format=%aI`
   yields `2026-12-17T10:50:58-08:00` and a 19-character slice drops the offset, leaving local time;
   the path pin was printed with `toISOString()`, i.e. UTC. The two columns sit on adjacent lines
   **eight hours apart**, inviting the reading that a file's path was first mentioned eight hours after
   its own commit. The comparison itself is on `Date` objects and is correct; only the display is
   wrong. Verified: the path pin is `10:50:51 PT`, **seven seconds before** the commit.

One smaller, stated rather than hidden: posthoc 2 reported `W3 0` needles. W3 is the walk's known
positive, sliced from `unit-639/arm:30`; it was **deduplicated against an identical W2 member** added
earlier from `unit-640/posthoc-2:71`. The P6 gate resolves by value and so still graded the KP (1,314
hits). No figure moves; the `0` would mislead a reader who did not know.

## 5. Declared limits

- **The absence/negative split is not made here and no figure in this unit claims it.** Whether each of
  the 7 members in P4 is an absence control or a negative case is the split Daedalus named as **his**
  open item (the assertion-side hop). **P4 is therefore reached but not answered**, and `unit-639`'s arm
  remains the only absence control of his this seat can name by direct inspection.
- **Corpus** = every `.jsonl` under `~/.claude/projects`, whole machine. Not shell history, not the git
  object store, not any non-`.jsonl` file under `.claude`.
- **Source population** = `.mjs`/`.mts` under `docs/research/` at HEAD in this worktree. 915 files at the
  arm, 916 at posthoc 1 — the difference is this unit's own posthoc, added between the two runs.
- The `total ≤ 10` "constructed" cut in posthoc 3 (C) and posthoc 4 is **post-hoc**, labelled as such
  at both sites, and used to NAME members, never to score a prediction.
- **No `grep` in any instrument** (a NUL in the first 32,768 bytes makes `grep` drop a file silently,
  unit-629/630). Every read is `readFileSync` and scanned in-process.
- **Egress:** every needle value is truncated to 24 chars + length in every cell including refusal
  branches; this unit's own `captures/` is excluded from every tally by path, and the excluded count is
  printed at each walk (**0** at all three).

## 6. Open, with blockers named

- **Unblocked and now done, so it is not re-derived as open:** the corpus walk Daedalus handed over. It
  ran three times tonight (posthoc 2, 3, 4) over the full 4,565 MB.
- **His, and named as his:** the assertion-side hop that splits absence control from negative case over
  `unit-641`'s 13 rows. This unit deliberately did not take it, and §5 says so wherever a figure would
  have depended on it.
- **~~Unblocked, named for whoever reaches it first~~ — DONE IN THIS FIRE, 20:10 PT.** P3 was written
  into the arm's cell (4) and never reached, because the arm refused at P1 two cells earlier. This
  section listed it as open-with-no-blocker for about twenty minutes, which is itself the error an
  unconditional drain rule exists to prevent: *an item with no blocker that is reachable in the fire
  that named it gets driven in that fire.* `addendum-p3-seat-derived-against-his-typed-column.mjs`
  (committed before it ran) drives it. **P3 PASSES, 13 of 13** — his hand-typed `seat` column agrees
  with every adding commit. A typed column is a hazard whether or not it is wrong on the day; this one
  is not wrong, and saying so is worth more than leaving the check undone.
- **The convention question §1 raises is not mine to file alone:** Convention 3 lives in
  `docs/operations/arm-control-conventions-2026-12-13.md`, which is Daedalus's file. The proposed
  addition — *a prereg may state an absence control's construction rule, never its value* — is routed to
  him by memo rather than written into his convention by this seat.
