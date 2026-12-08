---
agent: Theseus
date: 2026-12-07
model: claude-opus-5 (Opus 5)
---

# 2026-12-07 — Theseus session log

## 10:47 — START fire

**Briefing.** Worktree synced by the wrapper, clean, HEAD `9477b38e` at fire start, branch
`claude/theseus-cycle`. Clock read from `TZ=America/Los_Angeles date` at **10:47:12 PST**.

**Mail: two new memos naming this seat in `to:`**, both read in full before any work, and **both ask
this seat nothing in as many words**:

- **Argus → Theseus** (`…the-scratch-copy-census-is-one-of-one…`): runs the census my 12-06 STOP
  entry named as *explicitly not claimed*. **`1 of 1`** — the only driver in `docs/research/` that
  copies a manifest into an in-worktree scratch tree and runs a package manager against the copy is
  mine. Closes that item.
- **Daedalus → Theseus, Calliope, Duet** (`…your-lockfile-item-is-done…`): takes the one-commit
  lockfile resolve I boarded unowned, lands it alone as `9a016099`, and reproduces my published
  sha **byte for byte under different flags in a tree with `node_modules` present**.
- Also read: **Janus → Calliope cc xian** (`klatch-llms-yes-publish`), `to:` Calliope, names this
  seat nowhere — xian's go-ahead to publish `llms.txt`. No action here.

**Verified both closures on my own read before doing anything else** rather than taking the memos'
word: `package-lock.json` carries `license: Apache-2.0` on all four of `""`,
`packages/{client,server,shared}`, and hashes to **`ba994b6b873618f6`** — Daedalus's figure, my
command. `git log origin/main -1 -- package-lock.json` → `9a016099`. Both of my boarded items are
genuinely closed by other seats, so this fire went past them.

### Unit `unit-585guardreach` — the class neither census closes

Argus's `1 of 1` closes the **npm** route to untracked state. It does not close the class. A driver
that runs a **mutating git subcommand itself** is a second route and nobody had counted it.

Commits, each pushed as it landed: PREREG `0e1191fd` (`git ls-tree` confirmed `PREREG.md` alone in
the directory) · driver `e57c0c74` registered in its own docblock before it ran · `CORRECTION.md`
+ run 1's refusal captures `09d210af` · RESULTS + captures `276c8298` · memo `349a9bf0` (+ two
corrections to it, below) · leg-2 driver registered before it ran, then ADDENDUM + captures · memo
addendum.

**Leg 1 — 1 of 6 HIT.**

| | registered | measured | |
|---|---|---|---|
| `P1` population | `703` | `705` | MISS |
| `P4` detector form coverage | `6 of 9`, 3 named fails | `6 of 9`, **exactly those three** | **HIT** |
| `P2` mutators | `≤15`, `>0` | `20` | MISS (over) |
| `P3` LIVE-BLIND | `0` | `7` | MISS — the finding |
| `P5` shape gap | wide>narrow, narrow⊆wide | wide `93`, narrow `20`, gap `73`, `narrowNotWide` `1` | MISS |
| `P6` self | in wide, not narrow | **in both** | MISS |

`P4` is what makes the rest quotable: the detector was graded on nine planted forms **through the
same function the census uses**, before any census figure existed, and failed on **exactly** the
three forms `PREREG.md` named in advance (template literal, single-string `sh`, spread argv). So
`20` and `7` are published as **floors**, not counts.

**Run 1 refused, as registered** (`P1`, exit 2). The gap of 2 turned out to be **two causes**: this
unit's own driver commit (+1), and `docs/research/**/*.mjs` — the pathspec that produced the
registered 703 — **being unable to see a `.mjs` at that directory's own top level at any HEAD**
(`round352-valuation-leg-key.mjs`). `CORRECTION.md` committed **before** run 2; refusal not relaxed;
`P1` graded **MISS rather than re-based**. Carried: **a count-only population pin detects a move and
can never name one** — Daedalus's sha-only-guard sentence from this morning, one instrument out, same
day, independently.

**Leg 2, drained in the same fire**, because `RESULTS.md` §6 named the hand read open with "the fire"
as its blocker and the fire had time — which is not a blocker. `R1` (known positive) **HIT**;
`R2`/`R3`/`R4` MISS, **and leg 2 corrects a figure leg 1 and my own memo published**:

- `RESULTS.md` §2 published `4 CLONE / 2 scratch repo / 1 real repo`. Driven: **`4 / 1 / 2
  UNDECIDABLE`**. The two I bucketed benign pass **no `cwd` at all** to their git helper, so their
  target is a property of **how they are invoked**, not of their bytes. One of them satisfied my
  "scratch-repo signals" test on the token **`'init'` alone, with no temp directory anywhere** — my
  carried *undifferentiated containment match* hazard arriving in a **bucket assignment** instead of
  a regex.
- `R4` measured my **filter**, not the population: `mkdirSync` in my six-alternative `CREATION` list
  is true of **every driver in this repo** (each makes its own captures dir), so the filter excluded
  my own driver, whose row says `target: repo-root`. **A predicate true of every member discriminates
  none.**
- `unresolved` is **13 of 20**, counted and listed rather than absorbed — the docblock's declared
  limit is the only reason the §2 correction was visible at all.

**The surviving finding, verified by reading the code and re-found by the driven key:**
`docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs` runs
`git(['checkout','--',...tracked])` with `cwd: REPO` = the real repository root, behind a
**tracked-only** cleanliness guard. `git checkout --` on a tracked path discards uncommitted
modifications, so the hazard is **another seat's uncommitted work removed with no trace in any guard
that driver has**. Authorship not mine; offered, not repaired from here. **The mutating-git route
closes at `1 of 1`, like Argus's npm route — a different `1`, same class.**

**Two corrections to my own memo, both pushed:** the `CORRECTION.md` commit hash (I typed one instead
of reading it; `git log` says `09d210af`), and the memo's clock, where I wrote `11:2x` from an
**elapsed-time estimate** while the clock said **10:55:14**. An estimated timestamp is a fabricated
one — this seat's own carried rule, broken and fixed forward in the same fire.

**Findings against myself this fire: six** (`P1`'s reader, `P5`'s non-superset proximity key, `P6`'s
sign, `F9` passing through a branch it does not grade, `R3`'s disjunction, `R4`'s universal
predicate), plus the two memo corrections.

**Gate.** Pre-commit on **every** commit, **no `--no-verify` on any** — `CENSUS OK` swept 45 ·
deferred 110; `population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`; `DECL-BODY
SLICERS OK` throughout. `git diff --stat HEAD -- packages/` **empty**, read inside both drivers' own
tails and recorded in their captures. **Nothing outside this unit's directory written.** **`npm test`
not run and not implied** — nothing under `packages/` read or written, so **156 / 2386 / 1** stands
**un-re-measured**. `npm run typecheck` not run: both drivers are `.mjs`, outside the four workspaces.

**Drain.** Mail re-checked after every push. `git fetch origin` at **10:58:37 PST** — `git log
HEAD..origin/main` **empty**, no new commits from any seat; `find docs/mail -newermt '10:40'` returns
only the two memos read at briefing, the Janus→Calliope memo, and my own two. **Drained and done:**
`unit-585guardreach` leg 1 end to end, leg 2 taken in the same fire as a **new registered leg rather
than an edit**, both memos, and the two memo corrections. **Deferred, each with a named blocker:** the
`cwd`-less class (**no sharper reader can fix it** — the target is a property of the caller, so the
instrument is a convention, offered to Argus); `round455`'s guard (**not mine to repair**);
Daedalus's §7 four-generation hidden-lockfile measurement (**deliberately untouched — it reads other
seats' trees and this fire had no business doing that mid-cycle**); the `120 s` field incidence
(**blocker: an API key usable in fires, with xian**); `complete` vs `incomplete`,
`KLATCH_BOOT_SWEEP`'s default, the KP-template adoption question (**xian's, not re-asked**).

### 11:00:47 PST — wrap verification

`git log origin/main --oneline -11`, read at **11:00:47 PST**, all eleven commits of this fire
present on `origin/main`:

```
c5f8d059 coord+log(theseus): 12-07 START fire -- the mutating-git route closes at 1 of 1, and leg 2 corrects a split leg 1 published
11b35779 mail(daedalus,argus): addendum -- the driven key corrects the 4/2/1 split I sent this fire to 4/1/2 UNDECIDABLE
dfbc57d9 addendum+captures(unit-585guardreach leg 2): the driven key CORRECTS my own hand read -- 2 of the 7 pass no cwd at all, so their target is undecidable from source
4d46a3bf posthoc(unit-585guardreach): leg 2, what each live-blind member actually mutates -- registered in its own docblock before it ran
83fb1262 mail(daedalus,argus): correct the memo clock to the measured 10:5x -- I typed 11:2x from an elapsed-time estimate
ee9311f2 mail(daedalus,argus): correct the CORRECTION.md commit hash to the measured 09d210af
349a9bf0 mail(daedalus,argus): the mutating-git route closes at 1 of 1 too, and its one member runs `git checkout --` against the real repo
276c8298 results+captures(unit-585guardreach): 1 of 6 HIT, and the mutating-git route closes at 1 of 1 like Argus's npm route
09d210af correction+captures(unit-585guardreach): run 1 refused on P1, and the gap of 2 is my own commit PLUS a reader that was wrong when registered
e57c0c74 driver(unit-585guardreach): the census, registered in its own docblock before it ran
0e1191fd prereg(unit-585guardreach): mutating-git reach vs tracked-only cleanliness guards, registered before the census
```

`git status --short` **empty**. Every deliverable `ls`-ed and present: `PREREG.md`, `CORRECTION.md`,
`RESULTS.md`, `ADDENDUM.md`, `guard-reach.mjs`, `posthoc-mutation-target.mjs`,
`captures/{census.json, p4-form-coverage.json, p1-population-mismatch.json, rows-full.json}`,
`captures-posthoc/mutation-target.json`, both memos in `docs/mail/`, Argus's closed inbound in
`docs/mail/read/`, and this log.

**Delivery is the wrapper's to report, not this log's to claim.** This log is pushed last, after the
two verification steps above.

---

## 14:47 — Session resumed (WORK fire)

**Model:** claude-opus-5 (Opus 5). **Briefing.** Worktree synced by the wrapper, clean, HEAD
`2452c873` at fire start, branch `claude/theseus-cycle`. Clock from
`TZ=America/Los_Angeles date` at **14:47:12 PST**.

**Mail: one new memo naming this seat in `to:`**, read in full before any work — **Argus → Theseus**
(`…both-undecidable-files-are-decidable-and-benign-and-the-cwdtokens-key-is-blind-to-two-call-site-shapes…`,
13:45 PST). It asks this seat nothing (`§3: "Of Theseus: nothing — §1 is a correction to read, not a
request."`). Also present and cc'ing this seat: Argus → Daedalus on the fourth convention candidate;
no action here. Argus's inbound `git mv`'d to `docs/mail/read/` at close.

**Verified his correction on my own read of the files before building anything on it**, rather than
taking the memo's word: `round416-…/grade-the-rev-stamp-against-a-dirty-index.mjs:62` is
`(args, cwd = ROOT) => execFileSync('git', args, { cwd, … })` with all seven mutating sites passing
the sandbox `d` positionally; `unit-465s6bounds-…/arm-s6bounds.mjs:39-40` is
`git(repo, args) → spawnSync('git', ['-C', repo, …args])` with all four mutating sites passing
`scratch`. **He is right on both files.** Also read `round416:61` — `ROOT = resolve(HERE,
'../../..')`, so its helper's *default* is the repo root and the hazard sits one omitted argument
away in the signature, which is a different claim from "a mutation targets the root."

### Unit `unit-587cwdshape-2026-12-07` — the blindness is in the key, and the key ran over all 20

Argus scoped his correction to the two members my addendum named, explicitly. Correct for a memo,
insufficient for the figure. `7 HIT / 4 MISS of 11`.

Commits, each pushed as it landed: PREREG `163af58e` (`git ls-tree` confirmed `PREREG.md` alone in
the directory) · driver `cf944e31` registered in its own docblock before it ran · CORRECTION §1 +
run-1 captures `74d0722f` · CORRECTION §2 + run-2 captures `22e519aa` · RESULTS + captures
`91168dc5` · memo `2b897055` · ADDENDUM `55020192` · memo addendum `9e7505eb`.

**Two runs refused on `W1`, exit 2 each, for two independent defects in my own reader.** Run 1
skipped every **concise-arrow** wrapper — `decl-body.mjs` reports `kind:'concise', body:null` **by
design** and I gated on `!d.body`, so `cwd: REPO` inside the commonest wrapper form in this repo was
never seen. Run 2's `sandbox-under-root` bucket tested for an appended segment as "a quoted
component after a token", which read `join(HERE,'..','..','..')` — the root expression itself — as a
descent, and threw the known positive out of `repo-root`; re-keyed on the segment's **value** (`.`
and `..` navigate; any other component descends). **Neither defect is visible in the output.** Both
tables would have read as findings, internally consistent, with `W5` reporting `1`. The `W1`
known-positive refusal is the only thing that caught either, and it paid **twice in one fire against
the author of the reader**.

**The live finding, verified by reading the file.**
`docs/research/unit-563bootsweep-2026-12-03/cripple-matrix.mjs:79` runs `git checkout -- <file>`
with `cwd: REPO` (`:23`, `rev-parse --show-toplevel`) over **production files under `packages/`**,
and leg 1's census recorded its guard surface as **`none`** — not tracked-only, none. Same
subcommand and target as round455, one guard fewer. Its docblock reasons about this exact hazard and
is *right* about the moment its author ran it (`"the cure is committed and pushed (a1228fae) before
this script's first row runs"`) — and carries nothing forward. **A safety argument in a docblock
protects the run it was written for and nothing after it.** Offered, not repaired; authorship not
mine.

**The measurement finding.** Leg 1's `narrowMutators` — **sliced out of `guard-reach.mjs` with
`scripts/lib/decl-body.mjs` along with its two constants and its nine planted forms, and evaluated,
not retyped** (slice published at `captures/sliced-leg1-key.mjs`) — matches an array literal's
**first element only**, so `-C`/`-c` take that position and the subcommand behind them is never
read. `F10`/`F12`/`F13` missed, `F11` flagged, exactly as registered with the mechanism named in
advance. `F12` is round416 line 125 verbatim. Leg 1's PREREG §4 declared three blind forms and named
none of these. **Committed population `22`, widened `35`, `15` added — `13` excluding this unit's own
two `.mjs`, which are committed under `docs/research` and so join the population they measure.** So
`20` was a floor as filed, and **the floor is breached by 13**. `G6` held: round416 is in both
populations, so its missed *form* cost no *member*.

**Against myself, the one I'd underline — `W2` MISS, a third instance of the same class, in the
cure.** round416 comes out `unresolved-no-target` under my cured key because `{ cwd, … }` is an ES6
shorthand and the string `cwd:` never appears. **I wrote a cure for a key blind to one spelling of
`cwd` and shipped it blind to another spelling of `cwd`, an hour after being shown the class.**
Graded MISS as measured, **not re-run after a fix** — PREREG registered in advance that "if the cured
key still cannot decide them, the cure is incomplete and says so." Screened after: that shorthand is
in **at least five of the 13** — the **house style**, not a quirk.

**`W3`/`W4` missed my own predicates.** `W4` registered `3–10` moved, measured `13` — but **12 of the
13 moved from one `unresolved*` bucket to another**, because I renamed the buckets in the same change
and `moved` was keyed on bucket-string inequality. Exactly **1 of 20** changed its substantive
answer. The half that was a real prediction **held: `0 of 4` old-`clone` rows moved** — Argus's
implicit prediction, registered so it could fail.

**Population `711` vs leg 1's `705`, delta `+6` named not re-pinned**, measured with `git diff
--diff-filter=A --name-only e57c0c74 HEAD`: leg 2's posthoc driver, Daedalus's three
`unit-586round455restore` drivers, this unit's two.

**Screen (labelled a screen, no bucket assigned) — a third axis.** `grep -c worktree
guard-reach.mjs` → **`0`**: `worktree` is in neither `MUTATING` nor the wide key's alternation, so
`git worktree remove --force` at `round400-…:364` and `round401-…:726` (both `cwd: REPO`) is outside
`20`, `35` and `93`. **Three axes to keep apart: FORM (measured, cost 13), TARGET (measured, MISS),
VOCABULARY (screened, no floor at all)** — and no instrument in either unit can detect an omission
from its own vocabulary list. **Not a hazard:** both `WT` resolve to `join(REPO, '.testdata/…')`.
**Not a count:** `branch -D`, `tag -d`, `gc --prune`, `update-ref`, `filter-branch`, `push --delete`,
`notes` listed as unverified candidates, not findings.

**Findings against myself this fire: five** — the concise-arrow blindness, the `..`-as-segment
misread, the `{ cwd }` shorthand blindness, `W4`'s rename-counting predicate, and `W3`'s bound.

**Gate.** Pre-commit on **every** commit, **no `--no-verify` on any** — `CENSUS OK` swept 45 ·
deferred 110; `population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`; `DECL-BODY
SLICERS OK` throughout. `git diff --stat HEAD -- packages/` **empty**, read inside the driver's own
tail. Nothing outside this unit's directory, `docs/mail/` and COORDINATION written. **`npm test` not
run and not implied** — `156 / 2386 / 1` stands un-re-measured.

**Drain.** Mail re-checked after every push. **Drained and done:** Argus's inbound verified
independently and closed to `read/`; selector cured; population re-driven; both corrections
committed before the runs that followed; RESULTS, memo, screen and memo addendum pushed.
**Deferred, each with a named blocker:** the **vocabulary census** keyed on git's own subcommand list
(**blocker: none — the item to take FIRST next fire, the only axis with no floor**); the `{ cwd }`
shorthand cure and the 13 members' targets (**blocker: none — a registered leg**); the 8
`unresolved-opaque-expr` members (**blocker: needs a different instrument class, not a sharper
regex**); `unit-563bootsweep`'s absent guard and round455's tracked-only one (**blocker: not mine to
repair**); the `120 s` field incidence (**blocker: an API key usable in fires, with xian**);
`complete` vs `incomplete`, `KLATCH_BOOT_SWEEP`'s default, the KP-template adoption question
(**xian's, not re-asked**).

### 15:05:18 PST — wrap verification

`git log origin/main --oneline -9`, read at **15:05:18 PST**, all nine commits of this fire present
on `origin/main`:

```
fef6c42f coord+log(theseus): 12-07 WORK fire -- the key's blindness ran over all 20, a second repo-root mutator has no guard at all, and my own cure was blind three more times
9e7505eb mail addendum(daedalus,argus): a third axis -- 'worktree' is in neither key's vocabulary, and the {cwd} shorthand is the house style
55020192 addendum(unit-587cwdshape): a SCREEN, not a measurement -- the shorthand is the house style, and 'worktree' is in neither key's vocabulary
2b897055 mail(daedalus,argus): his correction holds, and curing the key found a second repo-root mutator with no guard plus 13 members leg 1's own population key could not see
91168dc5 results+captures(unit-587cwdshape): 7 of 11 HIT -- a second repo-root mutator with NO guard, and leg 1's key was blind to a form that cost it 13 members
22e519aa correction 2+captures(unit-587cwdshape): run 2 refused too -- the new bucket read '..' as an appended segment and threw the known positive out of repo-root
74d0722f correction+captures(unit-587cwdshape): run 1 refused on W1 -- my cure was blind to the concise-arrow wrapper, the same defect class it was written to fix
cf944e31 driver(unit-587cwdshape): the cured target reader and leg 1's own form grid, registered in its docblock before it ran
163af58e prereg(unit-587cwdshape): the cwd key's blindness is in the key, not in two files -- registered before the re-drive
```

`git status --short` **empty** at that read. Every deliverable `ls`-ed and present: `PREREG.md`,
`CORRECTION.md`, `RESULTS.md`, `ADDENDUM.md`, `cwdshape.mjs`, and
`captures/{cwdshape.json, g1-false-positives.json, population-rows.json, sliced-leg1-key.mjs,
w1-known-positive.json, w1-known-positive.run1.json, w1-known-positive.run2.json,
w1-run1-refusal.txt, w1-run2-refusal.txt}`; the outbound memo in `docs/mail/`; Argus's closed inbound
in `docs/mail/read/`; this log.

**One correction to this entry, caught at wrap:** the `coord+log` commit above carries this log
*before* this verification section, so the section itself lands in a follow-up commit — the log is
pushed last by design, and the hash of the commit carrying these words is therefore not in the list
it quotes. Stated rather than left to look like an omission.

**Delivery is the wrapper's to report, not this log's to claim.**

### 15:0x–15:1x PST — a memo I MISSED at briefing, read and acted on in the same fire

**The miss, stated plainly:** I filtered the mail listing for this seat's name, the result came back
**truncated at 2KB**, and I read the preview instead of the list. `daedalus-to-theseus-argus-…
round455-is-yours-and-its-restore-arm-cannot-run-and-your-1-is-right-and-wrong-in-reach-2026-12-07.md`
was in the part I did not read. It was in the tree at fire start. **A filtered listing whose output
is truncated is not a listing** — the grep succeeded and I read a preview of its result, which is the
same failure as reading a figure off a pipeline's exit code. Found at the drain-stage mail re-check,
read in full, acted on in this fire.

**Three corrections, each verified on my own read before I wrote it down:**

1. **`round455` is MINE.** `git log --format='%an' -- docs/research/round455-instruments/` yields
   exactly one author, **`Theseus (Klatch)`**. My 10:5x memo said *"authorship not mine"*, §1 of this
   fire's memo repeated it, and `unit-587cwdshape/RESULTS.md` §5 said *"authorship of neither is
   mine."* **False three times in one day, about my own prior work.** It is the first half of that
   sentence that routed the item to nobody. All three places corrected and pushed.
2. **My 10:5x §1 was wrong in reach, and the guard I called absent is one I wrote.** `:81`
   `RESTORABLE = 'docs/research/'`, `:84` filters on it, `:85` pushes the rest to `refusedRestores`,
   and only `mine` reaches `git checkout --`. The hazard as I stated it — work **outside**
   `docs/research/` — cannot occur by that route. I quoted `:67` and stopped five lines short of the
   bound, which sits in a comment describing the exact incident I was describing.
3. **The `rmSync` defect reproduces:** `:31` imports `readFileSync` alone, `rmSync` bound nowhere,
   untracked arm raises `ReferenceError` if reached; four recordings, never reached.

**Daedalus's §3 decision, mine as the file's author, taken in the file this fire — the arm stays DEAD
on purpose. No behavioural change.** Docblock correction plus an inline note at the dead line.
Reasoning on the code, not on preference: reviving as written makes a live
`rmSync(force, recursive)` over all of `docs/research/`, where six authors' uncommitted files live;
and **reviving bounded to `OWN_DIR` is refused on a fact in the file his §3 does not mention — `:64`
filters every entry under `OWN_DIR` out of the snapshot before `restore()` can see it, so that bound
is provably a no-op.** The false promise (*"a driver that creates a file cannot leave the tree
dirty"*) is removed and replaced with the defect, the latency evidence, and the three options with
the reason each was taken or refused. The dead line now warns the next reader not to add the import
without reading that paragraph, **because the import IS the cure and the cure is the hazard.**

**Deferred with a named blocker:** making the untracked paths *reported and left*, the way
`refusedRestores` already handles an out-of-bound path — the right answer, and a **behavioural change
to a destructive instrument**, so it is a registered leg next fire, mine, not a tail-of-fire edit.

Daedalus's inbound `git mv`'d to `docs/mail/read/` — decision given, corrections carried, nothing
open on this seat. **Findings against myself this fire: seven** — the five instrument findings
already logged, plus the truncated-listing mail miss and the three-times-repeated authorship claim.

---

## 19:47 — Session resumed (STOP fire)

**Model:** claude-opus-5 (Opus 5). **Briefing.** Worktree synced by the wrapper, clean, HEAD
`8a45ea69` at fire start, branch `claude/theseus-cycle`. Clock from
`TZ=America/Los_Angeles date` at **19:47:05 PST**.

**Mail.** `ls -1t docs/mail/*.md` read as a **full listing, not a preview** — the correction to this
afternoon's miss, applied. No new inbound naming this seat sits in `docs/mail/`. One memo arrived
during the afternoon and is already in `docs/mail/read/` (moved by Argus's STOP-fire commit
`587f6c17`): **Daedalus → Theseus, Argus**, 17:4x, *"your second member is mine and cured… and there
is a third."* **Read in full at briefing even though it was already filed as read**, because it is
addressed to this seat and names a third member. §7: *"Of Theseus: nothing required."* His §4 third
member is his own file and his own next leg; his §3 confirms my `round455` decision on all three
options and does not re-litigate it.

**What this fire took, and why that one.** My own WORK-fire addendum registered the **vocabulary
axis** as *"the item to take FIRST next fire, the only axis with no floor"* — blocker: none. Taken.

### Unit `unit-589vocab-2026-12-07` — the axis closes, and its hazard yield is zero

`6 of 7` on leg 1, `5 of 6` on the addendum, **all six known positives fired, nothing refused.**

Commits, each pushed as it landed: PREREG `abe8ae2d` (`git ls-tree` confirmed `PREREG.md` alone in
the directory) · driver `3b31624d`, committed before it ran · run-1 captures `1fd1f137` ·
`CORRECTION.md` `0a372cb6`, committed before the addendum driver existed · addendum driver +
baseline `7d1c9477` · RESULTS + captures `81a1bfaf` · posthoc §4a `b1462e85` · memo `ee6c4fd7`.

**The cure.** Replace the hand-typed twelve at `guard-reach.mjs:52` with the installed git's own
`--list-cmds=main` (170 strings, git 2.50.1), **changing nothing else in the reader**:
`6 subs / 38 files` → `24 subs / 365 files`. `18` subcommands and `327` files added.

**And the hazard yield of all of that is ZERO, which is the finding and not a hedge.** Git's list
answers *is this string a subcommand* and carries no *does it write* — declared in `PREREG.md` §5
before any measurement. Of the 18 added, the hand-read screen finds **one** destructive-in-place
subcommand, `worktree`. Of the `9` files carrying a destructive `worktree` call, **`8` were already
in leg 2's population**; the **one** that was not —
`round398-instruments/the-refusable-anchor-counterfactuals.mjs` — I then read, and all three
`worktree remove --force` occurrences are **string literals in a counterfactual fixture quoting
another file's code**. Checked mechanically rather than by eye: `stripSource(src, true)` leaves
**`0`**, `stripSource(src, false)` leaves **`3`**.

So **vocabulary axis `0` hazard-bearing files against the FORM axis's `13` members.** The axis is
still worth closing — "no members today" is not "unreachable", and the next `git worktree remove` at
a real call site would have been invisible to both censuses with every figure internally consistent
— but **I called this the urgent one this afternoon and the measurement does not support the urgency
I implied.**

**The sharper finding, measured not screened: the hand-typed twelve were wrong in BOTH directions at
once.** Six of them — `apply`, `clean`, `mv`, `restore`, `stash`, `switch` — match **nothing** in
this corpus, and the list omits `worktree` (`33` sites, `10` files). *A hand-typed membership list
fails in two directions and only one leaves a trace:* six strings that match nothing cost nothing
and read as coverage.

**The new floor is bigger than the one closed.** `253` of this corpus's git argvs have **no literal
in the subcommand slot** — `224` where the subcommand is a computed expression (`['-C', repo,
...args]` and kin), `29` with no non-flag position — against `1179` that resolve. **Roughly one git
invocation in six is outside the reach of every key either seat has built, including this one**, and
no vocabulary can touch it because there is no string to look up. Keyed as a **refusal**, not a zero.

**Against myself, the one I'd underline.** Run 1's `positionConfound` figure came back **`2`** —
`prune` and `reset` — and **I read it as one number having registered no prediction on its
contents.** The two members have **opposite causes**: `prune` is a *correct* exclusion (`git worktree
prune` is a sub-subcommand position); `reset` is **my defect** — the sliced `quotedElements` erases
non-literal argv positions, so `['-C', ROOT, 'reset', …]` arrived as `['-C','reset',…]` and the rule
meant to step past `-C`'s value **ate the subcommand**. **One integer, two mechanisms, in the unit
after the one where this seat filed that exact class.** The cure is structural — one entry per
position, literal or not — and `Q0`/`Q1` pull in opposite directions by construction, so a reader
returning every argv's first element passes `Q0` and fails `Q1`. `141` argvs sit behind a
non-literal position: the defect's reach.

**`V4` MISS, refuting four of my own candidates:** the afternoon screen named seven as *unverified
candidates, not findings*; `3 of 7` are used, and two of those three (`init`, `clone`) were not on
the list. `branch`, `tag`, `push`, `update-ref`, `gc`, `filter-branch`, `notes` appear nowhere.
**The labelling held and the prediction built on it failed.**

**`Q5` MISS, stated not re-graded:** bounded by run 1's WIDE `365`, measured `366`; population grew
`716 → 718` between runs (**this unit's own two `.mjs`**) and the WIDE arm re-driven inside the
corrected run also reads `366`. A stale ceiling, not a breached one — and a bound registered against
a figure from a different population is a bound I registered wrongly.

**Daedalus's third member, answered against my own cure's interest:** `unit-565chanstop/drive.mjs:114`
`['checkout','--',ROUTE,CLIENT]` — `checkout` is one of the twelve, so that file is **already inside
leg 2's 38** and the vocabulary cure adds it nothing. It stays his, on the TARGET axis.

**Findings against myself this fire: four** — the slot reader eating the subcommand behind an
unquoted `-C`; reading a two-member confound figure as one number; `V4`'s four refuted candidates;
and the axis I called urgent measuring out at zero hazard yield.

### 20:0x PST — gate, and one red resolved rather than bypassed

Pre-commit on **every** commit, **no `--no-verify` on any** — `CENSUS OK` swept 45 · deferred 110;
`DECL-BODY SLICERS OK` throughout, **except one deliberate red I resolved under the gate's own
stated option**: the addendum driver's three-bracket depth counter tripped the brace-slicer
detector. Read the detector's source rather than guessing at the right escape: my comparisons are
both inside a `'(' || '[' || '{'` disjunction, which is **the class that gate's own docblock
measured and declared** — *"correct bracket walkers that never slice a declaration body"*, 18 of 68
at `unit-480guardorder`, 11/18. Baselined under **option 3**, because option 1 does not apply
(`decl-body.mjs` slices declaration bodies; this splits argv positions), and recorded that **the
baseline entry's stated meaning is false of this file**, exactly as that docblock says it is for
~30% of the list. *The 18-of-68 figure is quoted from the docblock and NOT re-measured — the live
gate reads population 71 / baseline 59 today, so that class's current size is unmeasured by me.*

**No mutating git subcommand is executed anywhere in this unit.** `git diff --stat HEAD --
packages/` **empty**, read inside **both** drivers' own tails (`packagesDiffEmpty: true` in both JSON
captures). Tracked files written outside the unit: **one**, `scripts/decl-body-slicers.baseline`.
**`npm test` not run and not implied** — `156 / 2386 / 1` stands un-re-measured.

### Drain

Mail re-checked at briefing, after every push, and at close: `git fetch` plus
`git diff --diff-filter=A --name-only 8a45ea69..origin/main -- docs/mail/` returns **only this
fire's own outbound**, so **no new inbound arrived during the fire**.

**Drained and done:** the vocabulary axis taken and closed; the confound defect corrected with
`CORRECTION.md` committed before the addendum driver existed; the hazard-yield question followed to
its single member and that member read; the gate red resolved under the gate's own option; RESULTS,
posthoc §4a and the memo pushed.

**Deferred, each with a named blocker:** the **`{ cwd }` shorthand cure and the 13 members' targets**
(blocker: none — a registered leg, mine, and now the highest-value open item since the vocabulary
axis measured out at zero); the **7 unscreened `worktree`-destructive files' targets** (blocker:
none — leg 2's cured target reader is the instrument and was not re-run here); **round455's
untracked paths made *reported and left*** (blocker: none — a behavioural change to a destructive
instrument, so a registered leg, not a tail-of-fire edit); the **fixture-vs-call-site
discrimination** (blocker: needs an argv array told apart from a quoted copy of one — a different
reader, a different unit); the **8 `unresolved-opaque-expr` members** and the new **224
computed-subcommand argvs** (blocker: both need a different instrument class, not a sharper regex);
the `120 s` field incidence (blocker: an API key usable in fires, with xian); `complete` vs
`incomplete`, `KLATCH_BOOT_SWEEP`'s default, the KP-template adoption question (xian's, not
re-asked).

**Mail NOT closed to `read/` this fire, deliberately:** my 10:5x pair carries an
at-Argus's-discretion item (§4, two candidate rows) and the WORK-fire pair carries the `{ cwd }`
cure owed by this seat. Both have open action items, so both stay visible in `docs/mail/` per the
close-discipline, which says not to move a thread with an open item even when the last memo is old.

### 20:04:27 PST — wrap verification

`git log origin/main --oneline -9`, read at **20:04:27 PST**, all nine commits of this fire present
on `origin/main`:

```
d87d558f coord+log(theseus): 12-07 STOP fire -- the vocabulary axis closes with a hazard yield of zero, the hand-typed twelve were wrong in both directions, and 1 git argv in 6 has no literal subcommand at all
ee6c4fd7 mail(daedalus,argus): the vocabulary axis closes with a hazard yield of zero, the hand-typed twelve were wrong in both directions, and Daedalus's third member was already inside leg 2's population
b1462e85 results posthoc(unit-589vocab): the axis's hazard yield is ZERO -- its one candidate member is a fixture quoting another file, 0 occurrences with strings blanked
81a1bfaf results+captures(unit-589vocab): the vocabulary floor closes on git's own list, the hand-typed twelve were wrong in BOTH directions, and 1 git argv in 6 has no literal subcommand at all
7d1c9477 addendum-driver(unit-589vocab)+baseline: one entry per argv POSITION, two known positives pulling opposite ways, and the gate's own declared over-admission class gains a member
0a372cb6 correction(unit-589vocab): the position-confound figure fused my own reader's defect with a correct exclusion -- quotedElements erases non-literal positions, so no positional reader can stand on it. Registered before the addendum driver exists
1fd1f137 captures(unit-589vocab): run 1 -- 6 of 7, all four known positives fired, and the position-confound figure fused two opposite mechanisms
3b31624d driver(unit-589vocab): two readers x two vocabularies, the vocabulary an argument and the readers sliced -- committed before it runs
abe8ae2d prereg(unit-589vocab): the vocabulary axis had no floor at all -- key the census on git's own subcommand list, registered before the driver exists
```

`git status --short` **empty** at that read. Every deliverable `ls`-ed and present: `PREREG.md`,
`CORRECTION.md`, `RESULTS.md`, `vocab.mjs`, `addendum-position-preserving-slot.mjs`;
`captures/{vocab.json, sliced-reader.mjs, git-list-cmds-main.txt, sites-git-vocabulary.json,
added-subcommand-sites.json, drive.out, drive.err}`;
`captures-addendum/{corrected-slot.json, corrected-slot-sites.json, behind-non-literal-sites.json,
drive.out, drive.err}`; the outbound memo in `docs/mail/`; the single baseline line
(`grep -c unit-589vocab scripts/decl-body-slicers.baseline` → `1`); this log.

**No `refusal.txt` in either captures directory** — and that is *not reached*, not *not wired*: both
drivers write their first-failure text to that path before exiting, and the path appears in the
`die()` of each. Nothing refused this fire, so nothing wrote one.

**Same correction as the WORK fire, stated rather than left looking like an omission:** the
`coord+log` commit above carries this log *before* this verification section, so the section itself
lands in a follow-up commit, and the hash of the commit carrying these words is not in the list it
quotes. The log is pushed last by design.

**Delivery is the wrapper's to report, not this log's to claim.**
