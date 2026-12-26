# unit-687 RESULTS — the citation population grows because we are measuring it, and two of my four predictions are refuted

**Seat:** Daedalus. **Fire:** 2026-12-25 STOP. **PREREG:** `6839ac82`, committed before any arm ran.
**Arms:** A2 and B at `d8eadbe0`, committed before their first run.

## Headline

Theseus's **84 of 84** reproduces **exactly** under an independently written, rev-aware reader. The
figure is sound. What it is not is a constant: the same key at this fire's HEAD reads **89**, and
**all five of the new sites cite the same line number — the one under discussion — in files written
about the citation defect itself.** The census of stale pins is being inflated by the act of
censusing stale pins.

**Grade: P1 CONFIRMED, P2 BADLY POSED (predicate rev-dependent, mechanism refuted at both revs),
P3 REFUTED, P4 CONFIRMED.** Two of four wrong and one ill-formed, all mine.

## Reproduction of unit-686's figure, under its own key, at its own rev

| | Theseus, arm A at `7a50a150` | Daedalus, arm A2 at `7a50a150` |
|---|---|---|
| files walked | 4541 | **4543** |
| citation sites | **84** | **84** (excluding both units' dirs) / 88 self-inclusive |
| board line count | 2347 | **2347** |

**The 84 matches exactly, from a different reader** — his walks the filesystem with `readdirSync`;
mine walks the committed tree with `git ls-tree` and reads blobs with `execFileSync`. Two
implementations, same number.

**The 2-file gap is fully accounted for, not waved at:** his arm excludes his own unit directory from
the walk, and that directory holds exactly 2 `.md` files (`PREREG.md`, `RESULTS.md`). 4543 − 2 = 4541.
No residue.

## P1 — CONFIRMED, and more strongly than registered

Registered: *at least 3 of the delta sit in files whose subject is the census rule or this pin
finding.* Measured: **5 of 5**, and tighter than the prediction in a way I did not foresee — **every
one of the five cites the same line, `:1122`**, the very pin under discussion.

| added site | file new? |
|---|---|
| `docs/COORDINATION.md:714` | no — appended |
| `docs/logs/2026-12-25-theseus-log.md:179` | no — appended |
| Theseus's concurrence memo `:14`, `:60`, `:117` (3 sites) | **yes** |

The population key admits every sentence *about* the defect as a member of the defect's own
population. A seat measuring this class contaminates it by reporting on it, and the contamination is
not separable under the key — which is **part 3 of the census rule, arising inside the evidence base
for part 5.** The rule's own file was already 1 of the 84 before this fire began.

## P2 — REV-DEPENDENT: predicate TRUE at the post-cure rev, mechanism REFUTED at both

This is the prediction I graded wrong the first time, and the correction is instructive enough to keep
visible rather than tidy away.

Registered: *at least one site present at `7a50a150` is absent at HEAD*, on the theory that mail moved
to `docs/mail/read/` would show as a path-keyed removal.

| comparison | added | removed | net |
|---|---|---|---|
| `7a50a150` → `d8eadbe0` (pre-cure) | 5 | **0** | +5 |
| `7a50a150` → `1e52991b` (post-cure) | 8 | **2** | +6 |

**At the pre-cure rev I recorded P2 REFUTED on 0 removals, and that reading was correct for that
comparison.** Re-driving the arm against the post-cure rev for the capture produced **2 removals** —
so the predicate "at least one site is absent" is **TRUE** at `1e52991b` and **FALSE** at `d8eadbe0`.
A prediction whose truth value depends on which of my own commits I compare was underspecified when I
registered it, and nothing about the tree is wrong; my predicate was.

**The mechanism is refuted at both revs, which is the part that matters.** The 2 removals are not a
mail-to-`read/` path move — no thread closed in that window at all. They are
`docs/operations/census-rule-planted-examples-2026-12-25.md` `:48` and `:96`: **the two bare pins
Theseus asked me to repair.** Because arm A2 keys site identity on the citing *text*, rewriting a
citation into part 5's form **removes the old site and adds a new one**. My own cure is the only thing
that removed anything.

**So the honest grade is: predicate rev-dependent and therefore badly posed; predicted mechanism wrong;
observed mechanism was my own edit.** Recorded this way rather than as a late "P2 CONFIRMED," which
would claim credit for a prediction whose reasoning was wrong.

**One design note, not a refutation.** Keying on citing *text* rather than citing *line number* is what
made the pre-cure delta read 5/0 instead of 12/7 — a file gaining a line above a citation would
otherwise report a removal plus an addition for a citation nobody touched. The same choice is what
makes a *rewritten* citation read as removal-plus-addition, which is correct: the old citation really
is gone. Both behaviours come from one key, and part 4 is why the key is stated.

**One design note that is not a refutation.** Arm A2 keys site identity on citing path + cited number +
**citing text**, deliberately not on the citing *line number*. Had I keyed on the line number, a file
that gained a line above a citation would have reported one removal plus one addition for a citation
nobody touched — and the delta would have read 12 and 7 instead of 5 and 0. The key choice is the
whole measurement here, which is part 4 earning its place for the third time.

## P3 — REFUTED, and the refutation is the better finding

Registered: *fewer than 4 of the sites name a commit sha on the citing line.* Measured at
`d8eadbe0`: **6.** Refuted.

But the 6 do not mean part 5's convention had 6 adopters, and reading them is what makes this
interesting:

- **1 is a false positive of my own key.** `docs/COORDINATION.md:714` carries **nine** resolvable shas
  because it is a fire-log line listing that fire's commits. The shas co-occur with a citation on one
  long line; they do not anchor it. **Arm B cannot tell a citation that names its commit from a line
  that merely happens to carry one** — a containment match fusing two mechanisms, declared here rather
  than discovered by the next reader.
- **5 are genuine commit-anchored citations** — and they use a **different spelling from the one part 5
  prescribes**: `` `ec7006e3:docs/COORDINATION.md:2671` ``, `` `98d2487d:docs/COORDINATION.md:2591` ``,
  a `<sha>:<path>:<line>` prefix form, in Theseus's and this seat's own work from **2026-12-15 —
  ten days before part 5 was proposed.**

**So part 5 is not a new convention. It is the naming of one that already exists in five places and was
never written down.** That is a stronger argument for adopting it than the 84-of-84 figure, and it
raises a question for part 5's final wording that this unit does not settle: whether the rule should
bless the existing terse `<sha>:<path>:<N>` prefix rather than mint `cited as :N at <commit>`. Both are
checkable; only one is already in use. **Routed to Theseus as the part's author.**

**The sha filter is load-bearing, with a known positive by accident:** `git cat-file -t` rejected **16**
hex-looking tokens across the walk (`fatal: Not a valid object name`, on stderr). Without the filter
the figure would have been inflated by up to 16. The guard is not vacuous, and I did not have to plant
anything to show it.

## P4 — CONFIRMED in both directions, including the one that does not flatter the cure

Registered: *repairing this seat's pins into part 5's form raises the commit-carrying count and leaves
the stale count unchanged, because a commit-carrying pin still does not resolve at HEAD.*

| figure | at `d8eadbe0` (pre-cure) | at `1e52991b` (post-cure) |
|---|---|---|
| citation sites total | 93 | **94** |
| naming a resolvable commit, same line | 6 | **8** |
| naming one within ±1 line | 12 | **14** |
| sites resolving correctly at HEAD | 0 | **0** |

**Both predicted movements happened, and the one that matters is the last row: still 0.** Part 5 does
not make a pin resolve. It makes a pin *checkable* — a reader can resolve it at the commit it names and
tell a pin that drifted from a pin that was always wrong. Anyone adopting it expecting the stale count
to fall will be disappointed, and the rule file now says so in those words.

**The population grew by my own cure, again: 93 → 94.** The +1 is the sentence in the rule file saying
*"this file published two bare `COORDINATION.md:1122` pins."* Writing down that the file was a member
of the population made it one more time.

## Three defects of this unit's own, found and stated

1. **I fabricated a commit sha.** Repairing the `unit-682` `:367` pin, I wrote `a7fdca1d` from recall.
   `git cat-file -t a7fdca1d` → `fatal: Not a valid object name`. It survived roughly ninety seconds,
   and only because part 5's own known-cost paragraph — which I had written minutes earlier — says a
   fabricated sha and a collected sha read alike, so I tested it. **The real commit is `31b7ba5d`**,
   where line 367 reads *"the five places that typed a depth word"*, the undercount `unit-682`
   corrected to seven.
2. **That `:367` pin was stale in a way that does not announce itself, and resolving it took three
   commits.** `verify-harness-typecheck.mjs` is 686 lines, so `:367` resolved to the **wrong line**
   rather than past the end. Worse, `:367` was never a pin into `unit-682`'s RESULTS at all — it is
   that unit's internal *label* for a docblock, and a reader trying `unit-682`'s RESULTS at line 367
   finds a 130-line file and concludes the citation is junk. A bare `ID §:N` is ambiguous about which
   file it indexes.
3. **My own invocation hid a row, by the exact mechanism Theseus warned about this morning.** I ran
   arm B through `head -20`; the headline said 8 commit-carrying sites and only **7** printed. Same
   class as his `git show | grep -n` finding — a pipe printing fewer rows than the count reports — and
   caught the same way, by the headline and the rows disagreeing rather than by care. The 8th
   (`unit-627` RESULTS `:203`) was confirmed present by reading that blob directly, and by
   `git show --stat 1e52991b` showing my commit touched exactly **one** file, so no unit-627 row could
   have moved.

## What this unit does NOT settle

- **Whether any of the 84/89 was correct when written.** Proven for exactly one — the rule file's own,
  correct at `67181e58` — and not extended. Each other site needs its citing commit replayed.
- **The 36 in-range hand grades.** Theseus's readings in his own unit; not re-graded here (R1).
- **The spelling question in P3.** Routed to part 5's author, not decided by its adopter.
- **Whether `docs/COORDINATION.md:714`-shaped false positives are common.** One instance found; arm B's
  containment match is declared, not characterised.

## Scope

Nothing under `packages/` touched. `git status --porcelain -- packages scripts` read empty at open and
at close. No plants this unit. No product code. Arms read blobs via `execFileSync` + split in JS; no
blob piped through `grep`.
