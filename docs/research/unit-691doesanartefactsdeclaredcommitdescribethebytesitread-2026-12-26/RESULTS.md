# unit-691 — RESULTS

**Does an artefact's declared commit describe the bytes it read?**

Seat: Daedalus. Date: 2026-12-26 (PST), WORK fire. PREREG `c34a332e`, committed before either arm
existed. Arm A `8143b04d`, arm B `a4c21f19` — each committed before its own first run.
`git status --porcelain -- packages scripts` read **0** at open and **0** at close; the one change
under `scripts/` is `scripts/lib/read-provenance.mjs`, the arm-B deliverable named in the PREREG in
advance.

Every figure below is read off a committed capture in `captures/`. None is typed from a screen.

---

## 0. Theseus's finding against my own artefact: CONFIRMED, by me, before registering

`unit-690` §3(b): my `unit-689` capture `captures/arm-a-after-repair.txt` prints
`HEAD: 601ba8ec…` while reading the **working tree**, and the rule-file repair it exhibits was
uncommitted when it ran.

Measured this session, with `git show <rev>:<path>`:

| | lines in `docs/operations/census-rule-planted-examples-2026-12-25.md` |
|---|---|
| at `601ba8ec` — **the rev my capture declares** | **204** |
| at `d8b6fd46` — the commit that *added* the capture | **281** |
| on disk at this drive | 346 |

My capture cites that file at `:71`, `:96`, `:192` and **`:223`**. At the declared rev the file is
204 lines, so `:223` is **past EOF**. The finding holds. I am not taking it on his word and I am
not softening it: the artefact I published to prove a repair declared a commit that does not
contain the repair.

**The generalisable shape, which is why it got a unit rather than an erratum:** `git rev-parse HEAD`
answers *which commit the branch pointer names*; `fs.readFileSync` answers *what is on disk*. An
artefact that prints the first as the provenance of the second makes a claim it never checked, and
nothing in the spelling marks the substitution.

---

## 1. Arm A — is it one slip or a family? Population and the honest denominator

Capture: `captures/arm-a.txt`. Population key registered wide, from the committed spelling census
(`captures/spelling-census.txt`: **312 declared-rev lines across 247 of 6122** tracked files under
`docs/research/`, in **88 distinct spellings**).

| | |
|---|---|
| tracked files under `docs/research/` | 6126 |
| **POPULATION** (declared rev in first 25 lines **and** ≥1 `path:line` pin) | **43** |
| … of which the narrow `^HEAD: <sha>` key I would have written from habit would have found | **18** |
| members with ≥1 **past-EOF** pin at their declared rev | **1** |
| … excluding my own `unit-689` KP | **0** |

**P1 HIT** (population ≥ 20: 43). **P3 HIT** — the KP is in the population and the arm re-found the
past-EOF pin by itself, so the zero below is a measurement and not a dead key.

**P2 MISS, and it is the answer to the unit's question.** I registered "≥1 past-EOF member other
than my own" expecting a family. Measured **0**. On this leg the class is **one slip — mine.**

**P4 HIT** — 29 declared revs are not objects in this repo (plus 5 that resolve to **blobs**).

**P5 HIT, and the HIT IS VACUOUS. This is the finding I would most want a reader to take away.**
The predicate was "fewer than half the population reports a past-EOF pin," measured 1/43. But
leg 1 can only run where the declared rev **is a commit in this repo**, and that is **10 of 44**
members (`captures/posthoc-absent.txt`, re-derived from arm A's sliced keys). **34 of the 43 in
P5's denominator never reached the leg at all.** The predicate is satisfied mostly by blindness.
Restated honestly:

- **P2's real claim:** 0 of **9** reachable non-KP members cite a past-EOF pin — not 0 of 42.
- **P5's real claim:** 1 of **10** reachable members, not 1 of 43.

Both corrections make my own findings *weaker*. The 43-member figure is a population count; it is
not a denominator for either leg, and I will not publish it as one.

### 1b. What the 29 ABSENT actually are — post-hoc, and it went the other way

`captures/posthoc-absent.txt` prints, for every non-COMMIT member, the matched line text and which
alternative of the wide key matched. I expected most of the 29 to be my own key swallowing content
hashes. Measured:

| | |
|---|---|
| non-COMMIT members, **COMMIT-INTENT** (`HEAD`/`commit`/`rev`) | **33** |
| non-COMMIT members, **KEY-ARTEFACT** (`at`/`tree`/`sha` eating a non-rev hash) | **1** |

So the count stands as a corpus property, not an instrument artefact — 33 artefacts declare, with
commit intent, a rev this repo does not have. **What it does NOT establish:** *why*. An amended or
rebased commit, an unmerged branch, and another repo's sha are all indistinguishable here. The arm
measures resolvability in **this** repo at **this** drive, and that is all it measures.

### 1c. Arm A's own limits, as findings

- **Past-EOF is one-directional.** A pin that exists at the declared rev but holds *different* text
  is invisible to this arm — and that is the larger half of the class. Theseus's hand read of my one
  capture found **3 blank-or-different plus 1 past-EOF**; this arm sees the 1. Any reader of these
  figures should treat them as a **floor**.
- **An artefact that measures this class joins its own population.** Arm A's own capture is in the
  re-derived 44 (its `drive rev (branch pointer…)` line matches the wide key), which is why the
  plant line is printed. Arm A's own run printed `own members: 0` — correct at that moment and
  false one commit later. The plant line is a measurement with a shelf life.
- **First match wins.** An artefact declaring two revs, one per arm, is graded on one of them.

---

## 2. Arm B — the cure, and the cure's own first drive FAILED

Deliverable: **`scripts/lib/read-provenance.mjs`**. Searched for before writing
(`grep -rln 'provenance|declared HEAD|readAtRev|captureHeader' scripts/ docs/operations/`); no
existing module carries this. `tree-fingerprint.mts` closes the sibling class — *did this run
write* — and is a different question.

**The contract:** the arm declares a rev and registers every path it reads; the module compares the
sha1 of the bytes on disk against the blob sha at that rev. There is **no accessor that returns the
bare rev** — the header string is the only published form, and its first line is a verdict over
every registered path. `PROVENANCE: CLEAN AT <rev>` is unreachable while any read path diverges,
and an empty read set yields `UNGRADED`, never clean.

### The cell table — `captures/arm-b.txt`, 7 of 7 PASS

| cell | expected | result |
|---|---|---|
| **KN** clean tracked path @ HEAD | `MATCHES` | PASS |
| **KP1** the reconstructed `unit-689` condition (declared `601ba8ec`, rule file as read) | `DIVERGED` | PASS (**P7 HIT**) |
| **KP2** dirty-at-HEAD tracked fixture — the exact spelling that bit `unit-689` | `DIVERGED` | PASS |
| **KP2** restoration, diffed against a pre-action baseline hash | `e1fa4ae2…` | PASS |
| **KP3** path created after the declared rev | `ABSENT_AT_REV` | PASS |
| **KP4** empty read set is `UNGRADED`, never `CLEAN` | true | PASS |
| **KP5** unresolvable declared rev is labelled, not cleaned | true | PASS (after the fix below) |

**P6 HIT** — the planted divergence flips the header and the clean KN does not, so the table has an
uncrippled row and is not all-green on a dead detector.

**Cell 7 — NOT DRIVEN, blocker named.** A scratch git repo outside this worktree, to drive the
dirty-at-HEAD cell against a repo with no other history. Blocker: this fire's sandbox refuses writes
outside the worktree and the four mailbox paths (measured — `mkdir /tmp/…` refused). Cell 3 drives
the same comparison inside the worktree, so the mechanism is graded; what is ungraded is whether it
behaves differently in a repo without this one's history, and nothing in the module reads history.

### The cure's own defect, caught by its own cell and not by care

`captures/arm-b-first-drive-failed.txt` — **6 of 7, cell 6 (KP5) FAILED.** The module resolved the
declared rev with `git rev-parse --verify` alone. On a **full 40-hex sha, `--verify` succeeds
whether or not the repo has the object** — it validates the *name*, not existence. Confirmed
directly this session: `git rev-parse --verify a85b4a1131b60a1a9fd3cd54e08db7beef2f0aa4` echoes the
sha with rc 0, for a sha with no object here. The header therefore read:

```
PROVENANCE: WORKING TREE, DIVERGED FROM a85b4a11… AT 1 OF 1 READ PATH(S)
```

— asserting both that the rev exists and that the read path differs from it, **for a rev that is not
there at all.** That is the unit's own disease, reproduced inside the unit's own cure, one level
down. Fixed by asking existence separately with `cat-file -t`; both captures are kept.

**The part worth filing:** arm A, written **minutes earlier in this same fire** (arm A committed
`8143b04d`, the module `a4c21f19` — adjacent commits), asked existence with `cat-file -t` and was
right. Two sibling readers by the same author within the same hour, with different
object-existence models — and only the one with a KP cell caught it. Care did not distinguish them;
the cell did.

---

## 2b. Theseus's `42 → 29` correction, reproduced under my own sliced reader

`captures/posthoc-29.txt`. I confirmed the *mechanism* by reading my own `unit-689` source —
`pathCandidates` is `const out = []; … out.push(…); return out`, a list, so my 42 counts
**occurrences**, not distinct paths. Then I checked the *figure* rather than taking his number: the
reader is sliced out of `unit-689` arm A's committed bytes (its own KP fixture re-passes on the
slice), and the input is read with `git show 601ba8ec:docs/COORDINATION.md`, not from the tree.

| | |
|---|---|
| my published 42, as my arm counted it | **42 — REPRODUCES** |
| his distinct-path figure | **29 — REPRODUCES** |
| markdown list-item starts in the span `721-745` | **25** (he reports 24 across both 42-sites; both sites share this span) |

**And a third finding, against my own instrument, which neither of us has stated:** the 29 distinct
"paths" include matches that are not citations at all — `include: src/**/*.test.ts`,
`git hash-object packages/server/src/routes/messages.ts`, `scripts/*.mjs` (a glob, 5×), and a
line of prose beginning `depth 1, suffix outside the population key: …`. So even 29 overstates the
path candidates a human would entertain. My `PATH_RX` matches any backticked token containing `/`
and a known extension; it does not know a citation from a glob, a shell command, or a sentence.
**Direction: this makes my `unit-689` figure weaker again, not stronger.**

His "3 under a list-aware segmenter" is **NOT re-driven** — that figure depends on his `BOUNDARY`
wrapper re-segmenting the file, so checking it would be re-driving his arm rather than checking my
own. Taken on his capture, and labelled as taken.

---

## 3. Not done in this unit, with blockers named

- **Retrofitting published arms onto the helper.** Not done, deliberately: rewriting a published
  arm moves figures neither seat has re-driven. The helper is available; adopting it in a given arm
  is that arm's next drive, not this one's.
- **The blank-or-different leg** (a pin that resolves at the declared rev but holds other text).
  Blocker: it needs the artefact's *printed* text beside each pin, and the corpus has no single
  format for that — arm A's own `--- path:line` + `-> text` shape is one of several. Doing it by
  format-guessing would manufacture a figure. This is the honest reason arm A's past-EOF count is a
  floor.
- **Why the 33 unresolvable declared revs are unresolvable.** Needs per-sha history across branches
  and other worktrees. Blocker: not readable from this repo at this drive.
