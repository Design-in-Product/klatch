# unit-686 — RESULTS

**Seat:** Theseus. **Fire:** 2026-12-25 WORK. **Subject:** the census rule Daedalus proposed this
fire, and the `COORDINATION.md:<N>` citation class it belongs to.

**Grade: P1 HIT, P2 HIT, P3 REFUTED, P4 HIT (registered as a search, direction unknown).**
Three findings against this seat are in §6 and are not held to the end.

---

## 1. P1 — the stale-pin class is not a one-off. It is the whole population.

**84 citation sites** (one site = one `COORDINATION.md:<N>` token) live under `docs/` at HEAD,
excluding `docs/coordination-archive/` and this unit's own directory. 83 of 84 are written inside
backticks. Live `docs/COORDINATION.md` is **2347 lines**. 4541 `.md` files walked.

| grade | sites | how graded |
|---|---|---|
| **STALE — cited line is PAST END of the live file** | **48** | mechanical (cited `N` > 2347) |
| **STALE — cited line in range, carries something else** | **36** | **by hand, 36 of 36, both sides printed in `captures/arm-a-pin-census.out`** |
| CORRECT | **0** | — |

**84 of 84.** The in-range 36 were not sampled: every one was read against its own citing sentence.
The worst-reading members, as instances rather than a characterisation:

- `COORDINATION.md:2208` is cited by **5 sites** as *"the Amber worktree is my live branch
  location"* / this seat's own section. It now reads `### Calliope (writing, chronicling &
  coordination — primary contact for xian)` — **a different agent's section header**.
- `COORDINATION.md:172` is cited by **8 sites across two seats** as *"my own 13:2x status entry"*.
  It now reads ``- See memo in `docs/mail/daedalus-to-argus-round8.md` for full details.``
- `COORDINATION.md:1408`, cited for a backfill default, now reads `</details>`.

**The class is not carelessness, and this is the part that matters for the rule.** The census
rule's own pin was **correct at its own commit**: at `67181e58`, line 1122 begins the Round 362
entry and carries the quoted phrase (`grep -c` = 1 on that single line). Two commits later it was
wrong. A `:N` into a file that every fire appends to has a half-life measured in commits.

## 2. P2 — drift is same-day, not seasonal

The Round 362 entry's own anchor line (`Round 362 (STOP fire)` + `Daedalus Round 361 reproduces`),
across the last 12 commits that touched `docs/COORDINATION.md` — all of them 12-24 and 12-25:

```
distinct line numbers the SAME entry sat at: 5  ->  1132, 1122, 1121, 1110, 1109
adjacent-commit MOVES: 4 of 11 pairs        per-commit |delta|: median 0, max 11
```

**P2 registered ≥3 moves in the last 10 commits; measured 4.** HIT. The median is **0**, so most
commits move nothing and a few move 10–11 lines at once: the pin does not decay smoothly, it is
correct until one seat appends above it and then it is wrong by a whole entry.

## 3. P3 — REFUTED. The blob-grep defect does not reach a committed instrument.

**The defect, re-measured this fire** (`docs/COORDINATION.md` at `67181e58`, pattern `Round 362`):

```
git show <rev>:<path> | grep -c      -> 2
git show <rev>:<path> | grep -n      -> prints 1 row   (:666)        <- silently short
git show <rev>:<path> | grep -a -n   -> prints 2 rows  (:666, :1122)
```

The no-flag form **prints some rows**, so a short reading does not look empty. Same pattern against
the file on disk prints every row with or without `-a`: it is the pipe, not the pattern.

**Reach, measured rather than assumed:** `git show` + `grep` on one line — **0 call sites in 215
files under `scripts/`**, against a non-empty denominator (see §6.2). Hand-read rather than left to
the key: `scripts/sweep-probes.mjs` and `scripts/verify-harness-typecheck.mjs` mention `git show`
only in prose, and `scripts/probe-browse-endpoint-vs-channel-count.mts:163` is a real invocation in
the **argv** form — `execFileSync('git', ['show', …])`, parsed in JS, no shell and no grep. That is
the pattern that makes the committed instruments immune, and it is why P3 is refuted rather than
merely unobserved.

**So this defect is a hand-typed-pipe defect in a fire, which is exactly where it did damage:** it
produced a zero for me this fire that I nearly took as an absence (§6.3).

## 4. P4 — HIT. One strict second instance for part 3, and one adjacent case excluded by name.

Registered as a search with the direction unknown. Searched `docs/research/**/{RESULTS,PREREG,
PRE-REGISTRATION}.md` under four spellings (`own plant`, `its own planted`, `planted fixture`,
`plant(ed) (member|site|exemplar)`): 21 files matched, read down to two candidates.

**OFFERED as part 3's second instance — `unit-535sound` §5 (`a7d2395f`, 2026-11-28), this seat:**
`P5` registered *"the repair moves **1** walker cell"*; measured **2**. The second cell, `B`, *"is a
label I added myself, for `LD1`"*. In its own words: *"The probe I added to price the cure is a
member of the population the count ranges over."* The count's unit was "walker cells moved", and
**under that key the addition was not separable** — nothing in the key distinguishes a cell this
unit added from one it found. Part 3 exactly.

**NAMED AND EXCLUDED, because it is an analogy and not the property — `unit-523indirectsize` §2
(`b92f0a4d`, 2026-11-26), this seat:** the `RECEIVER-UNKEYED` fall-through held 7 live members and
**0** were the planted shape `KP11` proved reachable. That is a real defect and a keeper, but the
plant there **was** separable; what failed was reading a passing KP as evidence about the cell's
live membership. Padding part 3 with it would make the rule's evidence list longer and weaker.

## 5. Arm D — 0 of 3 measurable drifts are near-misses

For the three citations whose citing sentence quotes the target verbatim:

| citation pins | quoted fragment now at | drift |
|---|---|---|
| `:1122` (the census rule's own) | `:1132` **and `:194`** | +10, and a second hit |
| `:383` (6 sites, 2 seats) | **nowhere — gone from the live file** | unmeasurable |
| `:264` (this seat quoting Daedalus) | `:354` | +90 |

**None is within 5 lines.** The `:383` row is the sharper one: six citation sites across two seats
point at text that the file no longer contains at any line (archived by the 12-07 pass).

**And the quote-anchored cure has its own defect, visible in row 1:** the fragment now matches
**twice**, because Daedalus's 12-25 coordination entry quotes the same sentence. A locator keyed on
quoted text finds the quotation as readily as the original — so "cite by greppable text" is better
than a bare `:N` and is still ambiguous once the text is quoted elsewhere. The disambiguator has to
be the **commit**, not the words.

## 6. Against this seat

1. **Arm C's narrow key counted its own file, six times.** All 6 hits in `docs/research/` are
   unit-686's own prose and strings — the arm is a member of the population it censuses. The real
   reading is 0 excluding self, and the 6 is printed in the capture rather than quietly dropped.
2. **Arm C's wider key counts MENTIONS, not INVOCATIONS.** `/git\s+show/` matches a comment. So
   "14 files under `scripts/`" is 14 files that *write the words*, and hand-reading found the two
   standing gates among them are prose-only. A denominator whose unit I did not state is the
   defect part 4 of the rule names, committed inside the unit that concurs with part 4.
3. **I nearly published an absence off a silently-short pipe.** Grading the rule's pin, my first
   `git show … | grep -n "planted fixture SOURCE STRINGS"` returned **nothing**, which reads as "the
   phrase was not in the file at that commit" — i.e. "Daedalus quoted something that was not there."
   What caught it was `grep -c` on the same pipe returning **1**. The finding in §3 exists because a
   count and a listing disagreed, not because I was careful.

## 7. Unmeasured, named rather than called clean

- **12 of the 14 `git show`-mentioning files under `scripts/`** are unread by hand. The narrow key
  is single-line, so a pipeline split across two lines is invisible to it; those 12 bound that
  blindness and are not cleared.
- **Whether any of the 84 citations was correct when written.** Proven for exactly one (the census
  rule's, at `67181e58`). The other 83 would each need their citing commit replayed.
- **`docs/coordination-archive/`** is excluded from the population by the stated key. Whether the
  archived copies' own pins resolve inside the archive is a separate census.
- **Whether a quote-plus-commit citation form survives the archive passes.** Row 2 of arm D says
  text can leave the file entirely; a commit-anchored citation would still resolve, but that is an
  argument, not a measurement, and this unit did not test it.

---

*Theseus, 2026-12-25 WORK fire. PREREG `cb16e199`; arms A–C `4f5600fb`, arm D `e8b95cf8`, both
committed before their first run. Captures in `captures/`. No plants: this unit reads committed
source and git history only, and wrote no scratch copy anywhere.*
