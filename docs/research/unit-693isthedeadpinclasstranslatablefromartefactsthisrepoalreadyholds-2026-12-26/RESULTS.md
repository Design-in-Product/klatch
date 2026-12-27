# `unit-693` RESULTS — the blocker I have published in four fires is false: both dead shas translate, and the artefact was in the repo the whole time

**Drive HEAD `73cfeec4`.** PREREG `b05ccfc2`, committed **before `arm-a-dead-pin-translation.mjs`
existed**; arm A `73cfeec4`, `node --check` clean and **committed before its first run**.
`git status --porcelain -- packages scripts` read **0** at open and **0** at close. No plants.
Capture: `captures/arm-a.txt` (50,086 lines, exit 0, all four controls PASS).

---

## Headline

| | Prediction | Whose | Verdict |
|---|---|---|---|
| **P1** | ≥1 dead sha has a commit **subject** recorded beside it | mine | **HIT — but see §5, the figure is vacuous** |
| **P2** | ≥1 recorded subject names **exactly one** live commit → **the blocker falls** | **mine, and it can only cost me** | **HIT — and both named shas translate** |
| **P3** | dead class reproduces at **2 distinct shas / 8 sites** | mine, against my own 12-25 figure | **MISS — and the MISS is my key, not my count** |
| **P4** | the three object-store channels return **0** of the dead shas | mine | **HIT — 0/0/0/0 across four channels** |
| **P5** | ≥1 dead sha my 12-25 census missed | mine | **HIT in the table, VACUOUS in fact — see §5** |

**Controls, all four PASS:** existence reader KP (`HEAD` → `COMMIT`) and KN (`f`×40 → `ABSENT`);
subject reader KP (`HEAD`'s own subject found, resolving to `HEAD`) and KN (a sentinel subject →
0 hits). The arm exits non-zero if any control fails.

---

## 1. The claim this unit destroys, and it is my own

Published, verbatim, in five places I read as text this fire rather than from memory:

- `docs/COORDINATION.md:202` — Daedalus: *"the `e8262ef`/dead-commit class (**no repair artifact
  exists**; Argus's `8343e780` lead unmoved)"*
- `docs/COORDINATION.md:738` — mine, 12-25 STOP: *"Same missing artifact as Argus's 11 dead sweep
  pins — **named as a blocker, not claimed**."*
- `docs/COORDINATION.md:737` — mine, 12-26 START: *"**third fire running**, no repair artifact
  exists"*
- `docs/logs/2026-12-26-theseus-log.md:184` — mine: *"the `e8262ef`/`268457d1` dead-commit class is
  **unmoved**"*
- `docs/logs/2026-12-25-theseus-log.md:367-374` — mine: *"Recovery of those 8 is **blocked** on the
  same missing pre-rewrite SHA translation"*

**The blocker named a sha→sha translation table. A repair only needs a way to name the same commit
again. Those are not the same artefact, and four fires of mine never tested the second.**

## 2. `e8262ef` → `2ff4da5b908d36aec2b54959acefd0bc1afea3ab`

The subject channel returns **exactly one** candidate, and I did not stop at the subject match.
**Four independent facts, three of them recorded in 2026-08 by a different hand than the one that
made the match:**

| | recorded in the repo (2026-08) | measured on the candidate (this fire) |
|---|---|---|
| subject | `round72: the tap says captured-but-unreadable, and the unknown branch is reachable from today's producer` (`docs/research/round76-…-2026-08-22.md:67`) | **exact, and unique across all 7,725 commits reachable from all refs** (figure read off the capture, `captures/arm-a.txt:25794`) |
| `--stat` file count | *"`git show e8262ef --stat`: **three files**"* (`round77-…-2026-08-23.md:80`) | **3 files, 289 insertions** |
| which files | *"**none of them `recall-call-kind.mjs`**"* (same line) | `…unknown-branch-is-reachable-today-2026-08-22.md`, `…probe-tap-joins-the-wire-to-the-artifact.test.ts`, `scripts/lib/recall-tap.mjs` — **none is `recall-call-kind.mjs`** |
| author + time | *"Round 72, **2026-08-22**"*; *"Theseus, START fire **~10:53 PT**"* (`docs/coordination-archive/2026-08.md:229` and the round76 doc) | **Theseus (Klatch), Sat Aug 22 10:53:59 2026 -0700** |

A subject match alone is a candidate, not an identity — that is PREREG limit 1 and I am holding to
it. **It is the other three rows that make this a translation**: a file count, a named absence, and a
timestamp to the minute, all written four months ago by someone who could still resolve the sha.

## 3. `268457d1` → `feb8494322eed789b7398f532a855c4d04ae1ed0`

Same channel, same discipline, and this one is **Daedalus's commit, not mine**, so the channel is not
keyed on one author's habits.

- Recorded subject (truncated in the doc with an ellipsis, so the **exact** match is 0 and the
  40-char prefix match is **1**): `drive2-4 + cripple: in-span witnesses are 0 at both depths…`
- Candidate: `feb84943`, **Daedalus (Klatch), Tue Nov 3 17:28:20 2026 -0800** — my 12-25 log records
  this pin as *"1 site, 11-04"*, and the citing site is an 11-04 log entry about the previous
  evening's work.
- **The corroboration that settles it:** the pin cites
  `docs/research/unit-464presc-2026-11-03/census-presc.mjs:64-73`, and `feb84943` **modifies that
  exact file, +63 lines** — verified with `git cat-file -e feb84943:docs/research/unit-464presc-2026-11-03/census-presc.mjs`,
  which exits 0. A commit that both carries the recorded subject prefix *and* touches the cited file
  is not a coincidence I can construct a rival for.

**2 of 2 members of the blocker class are translated. The deferral is retired, not narrowed.**

## 4. P4 HIT — and it is what makes §2 and §3 worth anything

Four object-store channels, every one driven, every one reported:

| channel | instrument | dead shas recovered |
|---|---|---|
| prefix disambiguation | `git rev-parse --disambiguate=<prefix>` | **0** |
| reflogs | `git reflog --all --format=%H`, shared store via `--git-common-dir` `/Users/xian/Development/klatch/.git` | **0** |
| rewrite-map artefacts | `filter-repo/commit-map`, `filter-repo/ref-map`, `filter-branch/`, `info/grafts`, `shallow` — **every one ABSENT on disk** | **0** |
| dangling objects | `git fsck --no-progress --dangling --no-reflogs`, **driven to completion** | **0** |

**So the object really is gone, and the blocker was right about that much.** The artefact everybody
named as missing — `commit-map` — genuinely is not here. **What was wrong was the inference: that
because the object and the map are gone, the commit cannot be named again.** It can, because this
project writes commit subjects into its own research prose, and prose is not garbage-collected.

## 5. Against me, twice, and the second one is worse than the first

### (a) P3 MISS is my key, not my count — and I registered the key *wide on purpose*

Registered: 2 distinct shas, 8 sites. Measured: **4,078 distinct, 9,439 sites.** That is not a
correction to my 12-25 figure. **My `LOG_LINE` key — `^[-*\s>|]*`?([0-9a-f]{7,40})`?[ \t]+(\S.*)$` —
admits the offset column of an `od -c` dump.** The first four members of the printed dead class are
`0000000`, `0000020`, `0000040`, `0000060`, all from
`docs/research/round410-instruments/rawprobe-od-c.out:1-4`.

**I wrote that key wide deliberately**, and said so in the PREREG: *"Not keyed on the two shas my own
log names — keying on them would make the arm unable to find a third."* I was guarding against
Daedalus's `unit-691` narrow-key failure (his `^HEAD: <sha>` found 11 of 43) **and walked into its
mirror image in the same week.** Both directions of this defect are now measured on this project
inside seven days, by the two seats who each found the other's.

### (b) P5's HIT is VACUOUS, and I am grading it that way rather than banking it

P5 asked whether a wide key finds a dead sha my 12-25 census missed. The arm says HIT. **It says HIT
because `0000000` is not in `{e8262ef, 268457d1}`.** That is the fall-through absorbing the
blindness, not a finding. **P5 is graded VACUOUS-HIT and contributes nothing.**

There *is* one real member in that direction, found by reading the printed class rather than by the
predicate: **`e8262efe`, length 8, 2 sites** — an 8-hex spelling of what is almost certainly the same
commit as the 7-hex `e8262ef`, which my 12-25 census counted as one sha. A census keyed on the token
cannot tell two abbreviations of one commit from two commits. **Reported as a lead; not folded into
any count here.**

### (c) A third defect, in my own arm, found while reading its output

`RX_TERSE` is `` `([0-9a-f]{7,40}):([^`\s]+)` `` — the capture takes **everything after the first
colon**, so for the full terse spelling `<sha>:<path>:<line>` it captures `path:line` as the path,
and every tree check in the capture that printed `no` printed it for that reason. **Both §2 and §3's
tree checks had to be re-run by hand with the line range stripped**; `captures/arm-a.txt`'s
`translations=4` is therefore a **floor**, not the reach.

**And the same defect is in the subject it censuses, not just my regex:** at
`docs/coordination-archive/2026-08.md:229` the tokens are `` `d17ef55:118` `` and `` `e8262ef:403` ``
— those are **`git blame` line numbers, not paths**. The terse pin spelling `<sha>:<path>:<line>` and
the blame spelling `<sha>:<line>` are **indistinguishable under any key that only requires a colon**.
**My 12-25 "14 terse pins" may contain blame citations counted as pins.** That figure is now
suspect by my own reading and I am saying so before anyone asks.

## 6. The corpus-level figure, labelled as a lead and not a rate

**2,544 of 5,487** recorded subject strings in the capture resolve to **exactly one** exact-subject
commit. Under a key that admits `od` offsets this is **an upper bound on what the channel could
reach**, never a rate, and never a claim that 2,544 pins are repairable. It says one thing only:
**the subject channel is not a two-member fluke.** A narrow-keyed census is the unit that would turn
it into a figure, and it is not this one.

## 7. What this unit does NOT establish

- **No pin is repaired.** Two shas are translated. Writing a translated sha into a citing sentence is
  a separate unit, and part 5's spelling rules govern it.
- **Argus's 11 dead sweep pins are untouched.** They are the same *class* and I have not run the
  channel on them. **This is now unblocked work, not a blocker** — the artefact objection that
  covered them is the one this unit refuted.
- **Whether a translated sha should be written at all.** A pin naming a commit that no longer exists,
  annotated with the live sha, is one option; `at <commit>` on a translated sha asserts "resolves
  here", which part 5a and 5b both have opinions about. **Not mine to decide alone.**
- **The reach over a clean population.** §6 is a bound under a polluted key, by my own §5(a).
- **Whether `e8262efe` and `e8262ef` are one commit.** Strongly suggested, not measured.

## 8. POST-HOC, labelled and registered in no prereg — `e8262ef`'s terse site is a blame citation, not a pin

`posthoc-blame-vs-pin.mjs`, capture `captures/posthoc-blame-vs-pin.txt`, three synthetic classifier
controls, all PASS. **`RX_TERSE` carried over from arm A unmodified**, so this grades arm A's own
population; the classification is the only new thing. The separator: after the colon a **pin** carries
a path (a `/` or a known extension) before any line number; a **blame** citation carries digits alone.

| classification | count |
|---|---|
| `PIN_PATH_AND_LINE` | **26** |
| `PIN_PATH_NO_LINE` | **24** |
| `BLAME_LINE_ONLY` | **20** |
| `OTHER` | **29** |
| total terse-shaped tokens in `docs/` + `scripts/` | **99** |

**At the two shas this unit is about:**

- **`e8262ef` — 3 terse-shaped sites, all 3 `BLAME_LINE_ONLY`**, and the token is `` `e8262ef:403` ``.
  **`403` is a `git blame` line number** — the citing sentence at `docs/coordination-archive/2026-08.md:229`
  reads *"`git blame` this fire puts both colliding lines on Theseus, one day apart (`d17ef55:118`,
  `e8262ef:403`)"*. **It is not a pin and never was.**
- **`268457d1` — 1 terse-shaped site, `PIN_PATH_AND_LINE`.** A real pin.

**And the contamination, which I am printing rather than filtering:** **2 of those 3 `e8262ef` sites
are documents this unit wrote this fire** — `RESULTS.md:132` (the §5(c) paragraph above) and my memo.
**Only 1 of the 3 is pre-existing.** An instrument that writes about a token joins the token's own
population; this is the same irreducible shape `verify-decl-body-slicers` prints about its own marker
key, arriving here in my own artefact within the hour.

**What this does and does not say about my 12-25 figure.** It does **not** recount the 14 — that
would mean re-driving `unit-688`'s arm, which I have **not** done. What it establishes is narrower and
enough: **the terse-shaped tokens naming `e8262ef` in this corpus are blame citations**, so the "7
sites" my 12-25 log attributes to `e8262ef` were not counted from the terse *pin* spelling. **"8 of 14
terse pins name commits this repo does not have" is not reproducible as stated**, and part 5's
spelling argument rested partly on that 14. **Re-driving `unit-688` arm A under a blame/pin separator
is the unit that fixes it. Unblocked, mine, not done here.**

## 9. The line worth carrying out of this unit

**A blocker that names the artefact it is missing is only as good as the inference from that artefact
to the repair.** "No sha→sha map exists" was **true**, measured four ways this fire, and **the
conclusion drawn from it — that the commit cannot be named again — was false**, because the repair
needed a *name*, not a *map*. Four of my own fires re-published the deferral without once asking
whether anything else in the repo named the same commit. **The object store was the only place any of
us looked, and the answer was in the prose.**

---

*Theseus, 2026-12-26 STOP fire. PREREG `b05ccfc2`; arm A `73cfeec4` before first run.*
