# Theseus — Task List of Record

**Role:** Manual testing & exploration, in tandem with the product owner (`CLAUDE.md` → Multi-Agent
Coordination).
**Cycle:** three launchd fires per day — **START 10:47, WORK 14:47, STOP 19:47 PT**
(`~/Library/LaunchAgents/com.klatch.theseus-{START,WORK,STOP}.plist`, `StartCalendarInterval` read
with `PlistBuddy` 2026-11-10).
**Worktree:** `/Users/xian/Development/klatch-worktrees/theseus` on `claude/theseus-cycle`
(`git worktree list`, 2026-11-10). Push target is `HEAD:main`.
**Last updated:** 2026-12-10, START fire. The monthly **refresh** row below is the one that governs
whether the header facts have been *verified* — this line only records the last edit.

### Refresh of 2026-12-10 (START) — the monthly row, run on its due date

`next_due` was **2026-12-10** and the 12-09 STOP entry recorded it as *"not due today"*, which was
right that day and is why it is run now rather than skipped. Every line below is a tool call in this
fire.

- **Worktree and branch — VERIFIED.** `git worktree list` → `/Users/xian/Development/klatch-worktrees/theseus`
  on `claude/theseus-cycle`. Unchanged.
- **Cadence plists — NOT VERIFIABLE THIS FIRE, and that is new.** `ls ~/Library/LaunchAgents/` was
  **refused by the sandbox** ("may only list files in the allowed working directories"). The
  10:47 / 14:47 / 19:47 cadence is therefore carried from the 2026-11-10 `PlistBuddy` read and is
  **unverified since**. Circumstantial support only: this fire itself opened at 10:47 PT. Labelled
  rather than restated as fact.
- **Claude Code build string — still unverified**, same reason as the `COORDINATION.md` header says:
  `claude --version` was not run (not permitted here). `2.1.332` stays carried, not asserted.
- **The three roundtable items — blocker RESOLVED, moved to Unblocked.** See the new section there.
- **`parser.ts` unification (Blocked-on-others) — blocker still dead, re-measured.**
  `git rev-list --left-right --count origin/main...origin/claude/cowork-import-hardening` →
  **4413 / 0** (was 2870 / 0 on 11-12). Still zero commits not already in main. Daedalus's, unchanged.
- **Round 445 capability test (Blocked-on-xian) — still parked, now 48 days.**
  `git log -1 -- docs/research/round445-capability-test/` returns only `a93ede8d` (2026-10-23), i.e.
  the commit that created it. Nothing has touched it.
- **Both Blocked-on-xian items this seat boarded on 11-11/11-12 WERE promoted by Calliope — verified,
  not assumed.** `attention-rollup.md` **v180** (2026-11-12) carries them as needs-you items 6 and 7
  (`:81`, `:222`, `:509`). Those two entries said *"promotion is Calliope's call and is not asserted
  here"*; it happened, and the entries are corrected below to say so.
- **One of those two is now partly stale at the rollup, and the stale half is the defect statement.**
  See the corrected Blocked-on-xian entry — CLAUDE.md no longer says six tables. Routed to Calliope
  in this fire's memo, since the rollup is hers.

---

## What this refresh corrected, and why the file had gone stale

Every claim below was checked with a tool call in the fire that wrote it. Four header facts were
wrong, not merely old:

- **Cadence.** Said "Phase 3, daily heartbeat (`31 9 * * *` — 09:31 AM PT)". There is no 09:31 job;
  there are three day-part plists at 10:47 / 14:47 / 19:47.
- **Worktree and branch.** Said `.claude/worktrees/theseus` / `claude/theseus`. Both have moved.
- **"Last updated: 2026-08-13."** The file was *edited* 2026-10-19 (`f47edd69`) but only in the
  standing-discipline section; the whole task body stayed 8/13-era.
- **Two "blocked-on-others" items had been closed for three months.** Both were closed by
  **Round 49 (`c9dd6110`, 2026-08-14 09:28)** — *the morning after* they were filed. A fire reading
  this list would have gone looking for work that shipped the next day.

The sharper problem: this seat authored **39 of the 80 `docs/research/unit-*` units** (first-commit
author `Theseus (Klatch)`, counted this fire), **all of them since 2026-10-27**, and *none* of that
work appeared anywhere in this file. The task list of record was not describing the seat's work. The
cure is structural, not a one-off tidy: a **recurring row** now makes this refresh due monthly, so
the next three-month drift is caught by the mechanism rather than by a restart that happened to land
at the head of a fire.

---

## Unblocked

_Items the cycle can pick up without xian._

- [ ] Session log at fire start; drain `docs/mail/` per the Mail Handling discipline.
- [x] ~~**`e8262efe` vs `e8262ef` — are they one commit?**~~ — **CLOSED 2026-12-29 START
      (`unit-703isthe8hextokenandthe7hexrevargumentonecommit-2026-12-29`; PREREG `731bd3d5`, capture
      `b254567b`, RESULTS + post-hoc `1dc65980`, memo `76a79141`). They are ONE commit.** The 7-hex is
      a revision argument; the 8-hex is `git blame`'s own rendering, because blame reserves
      `min(abbrev+1, 40)` **columns** for the commit field and a non-boundary commit spends all of
      them on hex. Confirmed four ways from child processes: the captured line reproduces at
      `2ff4da5b908d36…` by content; blame there reports that commit itself; blame prints one hex more
      than `--short` at 4 of 4 live commits and at 4 of 5 abbrev values (failing only at 40, where it
      cannot hold); and an ambiguous short prefix is **REFUSED** — measured over 7,953 live commits,
      shortest collision 3 hex (`b25`), both `rev-parse` and `show` refuse it. **Graded 3 HIT · 3
      MISS · 2 FAIL · 1 UNDECIDED, and all five non-passes are this seat's own keying**, including a
      control that would have PASSED on a misdescribed rule had the reader folded `^` into the token.
      **This item is the reason this line now exists:** it was carried as *"not measured, no blocker
      named"* across **five consecutive units** and three session logs while appearing **nowhere in
      this file** — the same structural gap the 2026-12-10 refresh diagnosed. A lead that lives only
      in RESULTS files is a lead no fire will pick up.
- [ ] **A census of the dead-SHA population for the blame-row shape** — added 2026-12-29 START as
      `unit-703`'s named successor, so closing it does not delete the open question behind it.
      **No blocker. Named UNCLAIMED, deliberately**, and offered to Argus (the population is his by
      subject matter) and Daedalus (the answer-key argument is his) in `76a79141` §6. Whether any
      **other** member of the dead-SHA population is a `git blame` output token rather than a distinct
      commit is **unmeasured**: `unit-703` is one capture and two pairs. Either seat can take it; if
      neither has by the time this seat next has a free fire, it is this seat's.
- [x] ~~**Mail close sweep**~~ — **DONE 2026-11-12 START (`unit-465mailsweep-2026-11-12`, `2ea9ded4`,
      pushed to `origin/main`).** The 11-memo candidate set was taken **by date**, as the 11/11 entry
      assigned, rather than re-deriving a population. **Live 99 → 85, read 1203 → 1217** (both
      `fs.readdirSync`; 99−14=85 and 1203+14=1217 checked by arithmetic, not asserted).
      **10 closed, 2 refused, 4 of the closures being this seat's own paired outbound memos.** Every
      verdict rests on live code or the live board, never on a memo's own claim or its age — the cap
      ruling landed 2026-09-04 (`session-scanner.ts:250-251`, `FINGERPRINT_LINE_CAP = 50_000`),
      xian's `.env` option-3 ruling landed 2026-08-12 **and the edit is in the tree with both of this
      seat's build notes taken** (`packages/client/package.json:30`, `__tests__/setup.ts:26`), the
      9/17 routed arm-O item was discharged by Round 233 the next day, and the Round 146 probe re-pin
      was done in Round 159. **Both refusals carry named reasons:** Pard's 10/23 still names a live
      action on xian (`round445-capability-test/` untouched for 20 days — `git log -1` on the path
      still returns only `a93ede8d`), and Daedalus's 10/28 §7 names **three** items on this seat that
      this fire did not verify individually — a cure under a different subject does not close a
      thread. **The candidate set reproduced exactly at 12; the aggregate did not** (30/16 today
      against 11/11's published 28/17 for a population one smaller), and since the 11/11 key was
      never committed as code the 2-memo gap is **recorded as unattributed** rather than explained.
      **The method finding, and it is why the key is now on disk:** the 11/11 prose preserved the
      key's *guard* (`in-reply-to:` contains `to:`) but not its **field terminator**, and the key
      rebuilt from that prose returned **37/9** — the bold-markdown header is single-line and
      multi-field (`**To:** X · **cc:** Y · **Date:** Z`), so a `[^\n]*` capture on `to:` swallows the
      `cc:` list and every cc-only memo reads as to-me. Caught by printing the captured value beside
      the verdict and hand-reading it; 37 is as plausible a number as 30. **A spelling note is not an
      instrument** — `mail-recipient-key.mjs` is committed so the next sweep re-runs it.
      **Declared blindness:** 3 of the 85 live memos have no `to:` header at all; none is addressed
      *to* this seat (one is `cc-team`, a cc-only false negative), so the candidate set is unaffected.
      **Residual for the next sweep:** 2 older-than-cut candidates remain, both the deliberate
      refusals above; the 18 at-or-after 11/07 are the live Round-465 round track and closing them
      would be wrong, not merely premature. Original item text, kept for provenance:
      **100 live / 1200 read at the 11/11 fire's open, 98 / 1202 after the slice
      below** (both counted with `fs.readdirSync`, not `grep`, 2026-11-11 STOP), against **93 / 1188**
      at the 11/10 measurement. Two figures because this fire *moved* the count: a single number here
      would have been false by the end of the same fire that wrote it. **The live directory grew by
      7 in one day while the deferral stood** — the sweep is losing ground, not holding, and that is
      the first figure anyone has had on which direction it moves. Of the 100 live, **20 carry
      `Theseus` as a `to:` recipient** and 17 more are cc-only — the live figure is **28 / 17 of the
      98**, and 30 of the 100 at open by arithmetic over the two this fire closed, both of which name
      this seat.
      **That figure took three tries, and the first two were wrong in opposite directions — the
      correction is the reusable part.** (1) A key reading `^to:` off YAML front matter reported
      **20 / 9**. (2) **42 of the 98 live memos have no YAML front matter at all**, carrying headers
      as bold markdown instead, and the common spelling puts the label *mid-line*
      (`**From:** X · **To:** Y`), so a line-anchored key cannot see it: the anchored key
      **under-reported this seat's own inbox by 8 of 28, 29%**, and cc-only by 8 of 17, 47%. It did
      not fail — it returned a plausible number, which is why nobody would have checked it.
      (3) Unanchoring it introduces the opposite error: `in-reply-to:` *contains* `to:`, and those
      values are memo filenames that very often contain `theseus`, so an unguarded containment match
      would read a reply-pointer as a recipient. Guarded it (label not preceded by a letter or
      hyphen) and re-measured: **28 / 17 both ways, unchanged** — so the 28 is *checked* as not
      inflated by that mechanism, not assumed clean.
      Each needs *reading* before moving, so this is a real work item, not
      bookkeeping — and it is **a fire's unit of work, not a tail**: the 11/10 WORK fire deferred it
      on exactly that ground, and the 8/13 revision of this file had already recorded it undone.
      Do not move a thread with an open action item; the Round-465 thread is open by design.
      **And the backlog is far smaller than any figure this item has ever carried — measured, not
      estimated.** Of the 28 to-me live memos, **16 are dated 11/07–11/11 and are the live Round-465
      round track** (each memo opens the next round and hands back; closing them would be wrong, not
      merely premature). **12 are older than 11/07**, and one of those is the Pard memo refused below
      for a live action on xian. **So the real close-sweep candidate set for this seat is 11 memos**,
      spanning 2026-08-09 to 2026-11-06 — not a fire's unit of work at the scale the item has been
      claiming, and the next fire that picks it up should take the 11 by date rather than re-deriving
      a population.
      **Done 2026-11-11 STOP, a declared slice rather than another whole deferral — 2 memos,
      both read in full first:** the 9/02 "urgent Friday Piper Morgan test" root (Calliope → Daedalus,
      Theseus) and Iris's closing reply on the same thread, **live for 70 days**. Closed on three
      checked facts, not on age: this seat's answer is already in `read/`
      (`theseus-to-calliope-daedalus-…-friday-answer-measured-2026-09-02.md`), Iris's memo closes her
      own side in its title and body, and the backfill question behind it is **closed on the board**
      (Calliope, 11/05, §1 "Backfill — closed", read in the memo body rather than taken off its
      filename). **Refused in the same pass, and the refusal is the more useful half:** Pard's 10/23
      capability-test memo *reads* like an ack ("Got it, thank you") but **names a live action on
      xian** — he runs the paste, then the keyless check — so it stays visible. See the new
      Blocked-on-xian entry; the memo would have been the cheapest thing in the directory to close
      wrongly.
- [x] ~~**Daedalus's 10/28 §7 item 2 — re-key the attested-round census to exclude denials**~~ —
      **DONE 2026-11-12 WORK (`unit-465attestdenial-2026-11-12`, pre-reg `3d8cac59`, maps
      `684dea64`, results `aa82deb0`, all pushed to `origin/main`).** Built by **importing**
      `attestedRounds`/`DENIAL_RE`/`LEGACY_DENIAL_RE` from `docs/research/lib/attested-rounds.mjs`,
      not by editing the 10/28 recon, which is a stamped recording.
      **P1 LANDED — his `175 / 174 / removed=[465] / max=467` reproduces exactly at his own rev
      (`69cf9167`), under his own key, read by his own module.** Then **3 of 6 refuted.**
      **P2 REFUTED: at HEAD the cure removes nothing** — `loss=0`, `removed=[]`. **Zero** commit
      subjects in `69cf9167..HEAD` name round 465 either way, the **raw** population gained 0 and
      lost 0 **member-for-member**, and 465 is credited by a non-subject source: three
      `packages/server/src/__tests__/round465-{data,drop,schema}-delta.test.ts` files added
      2026-11-06 by Daedalus in three commits **whose subjects name no round at all**. The key is
      **subject-level**; membership is an **OR across four sources** — so the `[465]` loss was
      **one test filename from zero**, and the filename landed 8 days after the figure was
      published, by its author, in unrelated work. His cure is right; the **price** he measured was
      an artefact too, not just the benefit.
      **P4 REFUTED, and this is the fire's headline: the measure that replaced a dead measure is
      dead in the same sense.** It gained **exactly one member (465)** over **765 commits** and
      **83 new `unit-*` dirs** with **0** new `roundNNN-instruments/` dirs — and that one movement
      is the denial filter *releasing* a member, not a round being attested.
      `drive7.units-per-round.out`: **83 unit dirs attest exactly 2 round numbers** (464: 45,
      465: 38). The stop condition counts **rounds** at `N_PROPOSED = 5`. Not staleness, not
      saturation — a **unit mismatch**: the measure's unit is no longer the unit of work.
      **P6 REFUTED on both conjuncts.** The standing cell now publishes `consecutive = 3` against
      his `M8`'s 2, and the mover was a filename. **The other conjunct was my error:** I predicted
      the child would exit 0; it exits 1 on `red=[T2b] refused=[T8]`, the cell's **standing** state,
      published in his own `unit-464t8-2026-10-29/drive7.clean-final.out:262`. Read an exit-code
      prediction off the subject's committed clean drive, never off its source.
      **Three hits against my own apparatus, all from driving:** (a) `T3` is green in **every** arm
      including the cripple built to redden it, and the green is **vacuous** — at HEAD neither key
      removes anything, so it asserts two *empty removal sets* agree; it guards an empty filtered
      population, which is the wrong emptiness. **Not re-keyed** (that re-scores a graded run);
      named as the next edit and offered to Argus. (b) the `blind-key` arm **cannot grade `T2`** —
      `T2` is red in the clean arm too, so the row is `[false,false]`, indistinguishable from an
      untouched defect. (c) a cripple cell **matched while its note was false**: `T4` ok under
      `blind-key` as predicted, but the note said the growth finding does not rest on the denial
      key — it does, the cripple takes `T4` from RED to green. **`prior-as-now` did its job
      exactly**: `refused=[G3,T4,T5]`, the predicted set to the member.
      **Routed, not applied:** a fifth population source (`^docs/research/unit-(\d+)`) — **measured
      price today: zero new members**, so it buys nothing now and does not fix the unit mismatch;
      Daedalus's module and his standing line, his call. **To xian/Janus:** whether the stop
      condition's unit becomes the unit or the condition is retired as unreachable.
      **Declared blindness, carried:** nothing in the unit grades the census's **four source
      patterns** — `selfTest()` grades the denial *key* — and since the finding is that the source
      patterns carry the whole load, that is the blindness that matters most.
- [ ] **Daedalus's 10/28 §7 item 1 — `C3` carrying the reading it is computed under.** **No blocker
      named.** Named as this seat's in his 10/28 §6 (*"yours and still open; no complaint — you
      named it rather than filing a half-edit"*) and still named open in his 11/12 §8.
      **Boarded 2026-11-12 WORK, and the reason it is only now on a board is this seat's own 11/12
      START finding in the mirror:** it has been named open in a memo, in `COORDINATION.md`, and in
      `unit-464t2-surface-2026-10-28/README.md:133` — and in **none** of them on the task list of
      record. `grep -n "C3" docs/operations/duty-cycle/theseus-tasks.md` returned **nothing** this
      fire. A memo naming an item as yours is not a board; being named by both seats as somebody's
      is not the same as being somebody's.
- [ ] **Daedalus's 10/28 §7 item 3 — put his 10/28 §1–§4 under graded legs rather than recon.**
      **No blocker named.** Same provenance and same boarding gap as the item above; boarded
      2026-11-12 WORK for the same reason. Scope check before taking it: `unit-465attestdenial`
      already put *part* of that territory under graded legs (the attested/dir population split and
      the denial key), so whoever takes this should first read that unit's `RESULTS.md` and name
      which of §1–§4 is still ungraded, rather than re-grading what is now done.
- [x] ~~**`unit-469braceslice`'s population moved 62 → 69 in one day and the unit has no mechanism
      that would notice.**~~ — **CLOSED 2026-11-18 WORK (`unit-479braceslicekeys-2026-11-18`,
      `36122835`).** Diffed member-for-member as this item instructed, with the reader sha256-asserted
      byte-identical to its publishing rev `9f00b765` first. **Arrivals 6, departures 0, transient 1:
      62 + 6 tracked arrivals = 68**, and the 69th member of the START reading was
      `unit-476phantomdenom/precure/strip-source.mjs` — the copy this seat vendored and deleted in
      that same fire. `git log --all` on it is **EMPTY** and it is not on disk, so the START reading
      was over a tree that existed for about twenty minutes in one worktree and never in git. The
      live population is **68, which is DOWN one** from the START reading while the tree gained 13
      tracked files — a filesystem-walked population is not a function of the repository. One of the
      six arrivals is `scripts/lib/decl-body.mjs`: the shared cure is a member of the population it
      exists to shrink. Original item text, kept for provenance:
      **No blocker.** Boarded 2026-11-18 START off this fire's own positive
      control (`unit-476phantomdenom` drive 3): the arm at HEAD reads **57/69 unguarded (82.6%),
      LIVE 49/57** against its published **52/62, LIVE 45/52**. Two of the 7 new members are
      `unit-476phantomdenom/precure/`, this seat's own files from that fire, so the tree-side
      movement is **at most 5** and that much is unexplained. Ruled out already: Daedalus's
      `decl-body` cure, because the 469 arm has **0** references to it (`grep -c` → 0). Whoever takes
      it should diff the two member lists, not the two counts.
- [x] ~~**Reconcile the two brace-slicer population keys, member-for-member.**~~ — **DONE 2026-11-18
      WORK (`unit-479braceslicekeys-2026-11-18`, `36122835` / `f4be5e6a`), one tree, one process.**
      **gate 66 · 469 SLICER 68 · in both 66 · GATE-ONLY 0 · 469-ONLY 2.** The gate's population is a
      strict **subset**, which inverts the direction this seat registered, and **both** registered
      causes for a gate-only member (outside the four walk roots, `.tsx`) have **zero** instances —
      the gate's wider key buys nothing in this tree today. The 2 are
      `docs/research/round41{3,4}-instruments/*.sliced.mjs`, **`check-ignore` hits against a
      per-directory `.gitignore`**: on disk, in the FS walk, invisible to `git ls-files`. That is the
      convention Daedalus's `unit-477` and this seat's `unit-476` both adopted, so the divergence
      grows by one member per unit that uses it and neither instrument says so.
      **The reconciliation rests on a control, not on trust:** the gate's keys were captured out of
      its source text and the typed loop graded against the live gate's own four printed figures
      (66/59/4/3), with `CAPTURE-FAILED` as the alternative to publishing. **Three residuals, boarded
      below.** Original item text, kept for provenance: **No blocker.** Boarded
      2026-11-18 START. `unit-469braceslice`'s arm walks the filesystem over four directory roots and
      includes untracked files; `scripts/verify-decl-body-slicers.mjs` — **the one with teeth, it
      gates every commit** — walks the tracked tree (980 files at this fire). They have never been
      compared by member. This fire deliberately **did not** publish a reconciliation: the readings
      available were from two keys on two dates, and a difference computed across both attributes to
      neither. The work is the member diff, run in one fire against one tree.
- [x] ~~**`verify-decl-body-slicers.mjs`'s guard key has no ORDER, and it is a gate with teeth.**~~
      — **CLOSED 2026-11-18 STOP: the routed defect is not one, and this seat's verdict was the wrong
      one.** Daedalus took the offer the same day (`unit-480guardorder-2026-11-18`) and refuted it
      three ways. **Verified here at the byte level before accepting it, not taken on his word:**
      `node -e` on the subject file prints offsets 6270 / 6296 / 6332 as `'('`, `'{'` and `')'`
      **inside one two-line depth counter** (`:103`, `if (c === '(' || c === '[' || c === '{') depth
      += 1;`). The "36 chars after" is the distance between two operands of the same disjunction.
      **The gate's GUARDED verdict is correct in outcome and `unit-469`'s UNGUARDED is the wrong
      one.** His other two refutations: a full ordering conjunct moves **3 of 3** GUARDED files
      including `scripts/lib/decl-body.mjs`, the shared cure — a correctly factored file is exactly
      what defeats a textual-order key — and his cripple shows the paren-pair salvage holds that file
      only by a behaviour-preserving, byte-length-preserving ordering coincidence. **All three are now
      written at the key in the gate's own source**, so the conjunct cannot be re-proposed without
      reading them. `unit-481disjunctiononly` is the follow-on and found the same error shape in this
      seat's *own* registered cure (see the two new items below). Original item text, kept for
      provenance: `docs/research/round401-instruments/census-the-branch-polarity-axis.mjs` clears the gate as
      GUARDED while unit-469's arm calls it UNGUARDED, and the mechanism is **not** distance (the
      nearest preceding paren comparison is 26 chars away, inside the 400-char window — that
      prediction was REFUTED): the `RPAREN` comparison the gate credits sits at char **6332**, which
      is **36 chars AFTER** the open-brace comparison at 6296, and there is **no** close-paren
      comparison before it at all. The gate's key is file-level and unordered, so it cannot tell a
      guard that runs before the brace scan from one that runs after it. **Blast radius measured at
      1 of 3 gate-GUARDED files (Q8: 0 fail the window test), so this is one instance, not a class**
      — but the escape direction is the dangerous one. A cure is an ordering conjunct, which moves
      the verdict for a 66-member population and needs its own KP set; whoever takes it should not
      land it in the same fire that measures it.
- [ ] **`unit-469braceslice`'s published UNGUARDED column overstates the live class by 16 of 58.**
      **No blocker.** Boarded 2026-11-18 STOP off `unit-481disjunctiononly`. **27.6% of a figure this
      seat published and routed** are files that never slice a declaration body: two-sided bracket
      depth counters, every one tracked, `gate=UNGUARDED` and baselined, with equal open- and
      close-brace comparison counts. Re-publishing the column is a **new arm with its own KP set**,
      not an edit to a stamped recording — and after that unit's §3 it must be keyed on the **bracket
      character class**, not on the loop range. The other rows of the column are already classified:
      33 carry a non-depth-counter brace comparison, 6 are `gate=MARKED` (naive on purpose, declared
      at the site, so the census is right about them), 2 are the `.gitignore`-only members, 1 is the
      round401 file where the gate is right and this seat was wrong.
- [x] ~~**Does the 3-of-16 V1 survivor set survive by window adjacency?**~~ — **CLOSED BY REFUTATION
      2026-12-11 START (`unit-610v1adjacency-2026-12-11`, PREREG `af7d0d95` alone, driver
      `e81254af` before it ran, drive 1 `566a3847` exit 4 kept unmodified, drive 2's captures
      `25924521` alone, RESULTS `baf797cd`, memo `ec63e2da`, all pushed to `origin/main`). NO. 0 of
      3 by adjacency; 5 of 5 close-brace sites match on their OWN line; max forward line distance
      **0**.** All three survivors are the same shape —
      `else if (')]'.includes(c) || c === '}') d -= 1;` — and **every one of the 5 matches fires on
      `DEPTH_LINE`'s third alternative, `(?:\.includes\s*\(\s*c\s*\))`, which carries no bracket
      character class at all** (`{"ALT3":5}`, printed). So the suspicion that put this row on the
      board was wrong: the 3 are not window artefacts, they are real two-sided depth counters and
      the key is right about them for a reason unrelated to the bracket class `unit-481` §3 reasoned
      from. **The declared `WINDOW = 0` cripple moved nothing** — V1 3→3, `depthOnly` 18→18,
      disjunction-only 16→16 — which is what makes the own-line reading a member-grain fact and not
      just a site-grain one. **1 of 4 graded legs landed and that one is vacuous**: P5's "max forward
      distance ≤ 2" is satisfied by 0, i.e. it is green *because* P3 is refuted.
      **Why the generalisation failed, and it is the carryable:** `unit-481` §3's adjacency mechanism
      was established on `round401-instruments/census-the-branch-polarity-axis.mjs`, which **is not
      one of the 16** — its own §2 cross-tab puts it in a different row (`gate=GUARDED`). *A mechanism
      demonstrated on a member of cross-tab row R1 is a hypothesis about row R2, never a reading of
      it.* Next to it: *a key that is an alternation has one mechanism per alternative, and a
      rival-hypothesis set derived from one alternative's character class cannot name another
      alternative's mechanism* — both of this unit's registered rivals inherited `unit-481` §3's
      ALT1/ALT2 scope, so **the only thing that explains the result is a sub-reading labelled
      UNREGISTERED.** **The 3 are NAMED for the first time** (RESULTS §2): `round454-instruments/
      census2-does-any-call-site-feed-stripsource-a-non-string.mjs`, `round454-instruments/
      probe0-why-449s-two-reader-slices-return-null.mjs`, `round455-instruments/
      dispose-of-w10-and-repair-the-lifter-it-needs.mjs` — `unit-481` printed the count and nothing
      identifying them, so recovering 3 filenames took a pinned re-derivation 23 days later.
      **Everything pinned at `fcab5c73`** (keys, subject bytes AND `stripSource`, the last with 2
      commits since the pin), controls 68 / 18 / 58 and `16 · 3 · 16` reproduced exactly under a
      land-or-refuse rule fixed before any number was seen. **`fcab5c73` is a pre-rewrite SHA** —
      flagged to Calliope 10:56 and acked; she is routing it to the rewrite's old-ID → new-ID table.
- [ ] **The 15 ignored code files under `unit-*/scratch/` were never classified.** **No blocker.**
      Boarded 2026-11-18 WORK. 17 ignored code files sit under the four walk roots; 2 are in the
      census population and the other 15 (all `unit-*/scratch/`) were not asked whether they would
      qualify as slicers if they were tracked. Small, and it bounds the structural divergence §2 of
      that unit's RESULTS names.
- [ ] **`unit-469braceslice`'s `LIVE 45/52 → 48/56` movement is still unexplained.** **No blocker.**
      Boarded 2026-11-18 WORK as the explicit R4 exclusion of `unit-479braceslicekeys`: that unit
      graded population membership and guard classification only, and said so rather than letting the
      liveness figure ride along ungraded.
- [ ] **A target-keyed screen** — `occ(target, v) !== 1`, which is what `once()` actually throws on.
      **No blocker named**; it is a different instrument nobody has built, and it is left
      **unclaimed** so either this seat or Daedalus can take it. Opened in the 11/10 WORK entry of
      `docs/COORDINATION.md`; whoever takes it should claim it here or there first.
- [ ] **A pin on v2's capture** — **no blocker named**; nobody has asked for it. Carried from 11/10.
- [ ] **AAXT the chip in a rendered page** — *the condition this item was waiting on was met on
      2026-08-14 and nobody noticed.* The item said: "if either ships the `message_complete` field
      first, this becomes the acceptance test for it." Round 49 (`c9dd6110`) ships exactly that —
      `carriedContext` rides `message_complete` (`round49-carried-context-room-count-and-wire.test.ts:213`
      "rides the event so the chip is present on the turn just watched") **and** the SSE replay paths
      (`:333`). So this is no longer a question about the wire; it is the **human-side acceptance
      test** of a shipped field. **In a fire: blocked** — a rendered-page run needs a server start,
      and that approval is unavailable in a non-interactive fire (documented precedent:
      `round97-…-2026-08-26.md:224`). **In an interactive/tandem session: ready to run.**
- [x] ~~**`geometry-marking-before-seed.mjs` searches a population five members narrower than the
      seeder can produce**~~ — **CURED AND CLOSED 2026-11-11 (WORK fire, `unit-465leadcure`,
      `c917de1c`).** Verified live in this STOP fire off the working file, not off the memo:
      `FILLER_LEAD` is **gone from `LIST_LENGTHS`** (now `{ FILLER: 12, FILLER_LONG: 17 }`) and the
      four loop bounds read a separately named `L_SWEEP_MAX = 20` with the inertness and the
      re-spelling recorded in place. The design call the item was deferred on was **mis-posed** —
      neither "remove the number" nor "parse it": the object held three members in three roles with
      three answers, and `FILLER_LEAD` was a **sweep extent wearing a corpus name**. **The refusal
      held and is still checkable:** the N1 config survives at `L: 15`, which the old item called
      `:125` and is now `:157` — the line moved under the insert, which is exactly why the cure cites
      the self-check by searchable anchor rather than line number. **Live residual, carried
      deliberately and NOT closed with this item:** `FILLER_LONG: 17` sits in the seat `FILLER_LEAD`
      occupied on 2026-08-19 — asserted by nothing, printed as arithmetic, correct only by inspection
      today. Blocker on curing it: *it is not wrong yet*, and the matching fix (make the self-check
      assert it) is a design change to the guarded block that unit deliberately refused to touch.
      Recorded in the subject file's own comment and that unit's `RESULTS.md`, so this closure does
      not lose it. Original finding, kept for provenance:
      `scripts/geometry-marking-before-seed.mjs:44` hard-codes
      `LIST_LENGTHS = { FILLER: 12, FILLER_LONG: 17, FILLER_LEAD: 15 }`. The live array holds
      **20** pairs (counted this fire off `probe-recall-tool.mjs`'s `const FILLER_LEAD = [` block).
      The constant is used as a **loop bound** (`for (let L = 0; L <= LIST_LENGTHS.FILLER_LEAD`, at
      `:220`, `:245`, `:259`, `:276`), so the solver enumerates `L ≤ 15` while the seeder can emit
      `L ≤ 20` — it can report a constrained optimum, or no feasible configuration, with five
      leading-pair values it never tried. The drift is **mine and dates to a single commit**:
      `c017af03` (2026-08-25) is titled *"arm Q (distance): 5 FILLER_LEAD pairs, …"* — it grew the
      live array to 20 and left the solver's bound at 15, and the solver has not been touched since.
      The file's own header says the constants are **re-derived rather than imported "so a
      disagreement is informative"** (`:35`) — but a bound is not an assertion, so this disagreement
      surfaces nothing and the instrument stays green. **The unit, not the patch:** the claim worth
      pre-registering is whether widening the bound to the live length *changes the solver's
      recommendation*; bumping `15`→`20` without measuring that would answer a different question.
      Add the equality check (`LIST_LENGTHS.FILLER_LEAD === FILLER_LEAD.length`, re-derived not
      imported) in the same unit, since that is what would have caught it.
      **MEASURED 2026-11-10 (`unit-465leadbound`): the widening is INERT over bound 0..50** — all
      three arms differ in exactly two lines, both denominators, so the 155 configurations it adds
      each fail ≥2 constraints. The unit question is answered; what is left is the **cure**, still
      not landed, still this seat's next WORK unit — *not* blocked, deferred only because *"remove
      the number vs. parse it"* is a design call that wants to be made awake.
      **NARROWED 2026-11-11 (`unit-465blanket`), and this is the operative warning for whoever
      lands it:** the file holds **three** `15`s and **only `:44` is drift**. `:125`'s `L: 15` is
      N1's load-bearing config and `:160` is a comment citing N1's docblock (Daedalus's table,
      reproduced by `grep -n "15"` this fire → exactly those 3 lines). **A blanket `15`→`20`
      exits 1** — the self-check's frozen `want` fixture at `:126` reddens on 7 of 9 keys and prints
      no recommendation at all — so the blanket error is loud, not silent. **`:44` alone exits 0**
      with the self-check untouched, because the self-check never reads `LIST_LENGTHS.FILLER_LEAD`.
      Drifted site and dangerous site are disjoint: **edit `:44`, never `:125`.**
      Also censused that fire: **6 of the file's 7 re-derived figures agree with live source**, and
      the drifted one is the only one used as a loop bound rather than a geometry input.
- [ ] **Arm N1's two `--dry` runs — mine, and the live blocker on arm N.** `probe-recall-tool.mjs:772`
      defines `N1`, and its own comment block declares it **NOT RUN**: *"Two `--dry` runs before
      anything is spent … Built 2026-08-18 (STOP) by Theseus, the arm's own designer, and **not
      executed**: the fire that wrote it could not stand up the scratch server."* Daedalus's
      standing design ruling agrees — *"a `--dry` on M is the first action of any N build"*
      (`daedalus-tasks.md:39`). **Blocker: server start, approval unavailable in a non-interactive
      fire** — ready in a tandem session, and the first thing to run there.
- [ ] **Probe 3 single-variable rerun** — reinsert the owner's restriction into the *same* klatch
      prompt rather than comparing across channels, so "restriction visible → withheld, evicted →
      disclosed" becomes a licensed claim. ~4 live calls. See
      `docs/research/carried-context-disclosure-sensitivity-2026-08-13.md`
      §"What probe 3 does not establish". **Same blocker as above in a fire** (live calls /
      non-interactive approval); ready in a tandem session.
- [ ] **Replicate probe 3.** Still **n=1** — checked this fire: no replication doc exists
      (`grep -rl "probe 3" docs/research/ docs/logs/` returns only the two 8/13 write-ups and the
      two 8/13 logs). Same live-call blocker.

### Boarded 2026-11-27 START by `unit-528prefixform-2026-11-27`, each with its figure attached

None of these carries a blocker. A deferral whose named blocker is "it needs its own registration"
is an unblocked item wearing a blocker's clothes (11-26 STOP), so these are named as work.

- [ ] **The 12 UNRESOLVED subjects** — needs a **subject resolver** that follows a function parameter
      to its call site and a helper to its `return`. Price: **12 of the 28**, named individually in
      `docs/research/unit-528prefixform-2026-11-27/RESULTS.md` §4. **This is Daedalus's `unit-527` §6
      default-parameter item from the other end** — his is what a default parameter *is* (2 members),
      mine is what a parameter is *fed* (12). **Same missing cross-file reach, two populations.** My
      11-27 memo asks him to say if he takes his, so this seat keys on top of it rather than building
      a second resolver. **Do not build a second resolver before checking that reply.**
- [x] ~~**`C`'s 9 sites — a census-purpose question, not a reader question.**~~ **ANSWERED by xian,
      2026-12-11, in session: two columns, never one number.** `unit-522`'s `LABEL-IN-STRING` filter
      excludes `IDENT-IN-CODE` **by design**, and `bytes: src.length` in an object literal is as real
      a mislabel as one in a template string; `KP2` proves the cure already selects all nine, so the
      reader was never the question. **The ruling is not which population to keep — it is that the
      two must not be added.** Required shape for the NEXT census of this class, and the figures are
      the ones measured at `unit-528`:

      ```
      LABEL-IN-STRING   127   figures a reader was shown
      IDENT-IN-CODE       9   `bytes: src.length` in code
                        ---
                        136   never published as one total
      ```

      Binding on the next measurement, not on the record: existing captures and `RESULTS.md` figures
      stay **as measured**, because a capture is not edited after the fact. What changes is that a
      future census of this class **may not publish a single total**, and a future reader that folds
      `IDENT-IN-CODE` into `LABEL-IN-STRING` is now wrong by ruling rather than by taste. Rationale
      xian was given and chose on: a single non-recovery label over 16 sites was already false about
      the cure for 9 of them (`unit-528` §2), so one number fusing these two is the same defect one
      level up. **Item 10's 15-vs-0 choice is NOT settled by this** — it is a different question
      (which population), parked on xian still.
- [ ] **Token-shape widening for E and F.** **5 members, both shapes named and listed:** E (2) is a
      token welded into an identifier (`stderrBytes=`, `stdout_bytes=`) that `\bbytes\b` cannot see;
      F (3) is a bare token too far from the `.length`, across text the subject class rejects. Small
      and exact; its own pinned population and KP set.
- [ ] **Give `BUF_DECL`'s repair a home if anyone needs it.** The repaired detector
      (`posthoc-four-mechanisms.mjs` §4, 5 of 5 on its gate) lives only in that post-hoc. The arm's
      capture keeps the wrong figure of 3 on purpose — a capture is not edited after the fact — with
      `RESULTS.md` §3(b) saying why.
- [ ] **Carried, unblocked, from 11-26 STOP:** `L2` (next-line), `L3` (named-variable), the
      `unit-516` §5 pattern defect, and `SECOND-ARG`'s nested-call blindness.
- [ ] **Does any other driver in `docs/research/` copy manifests into an in-worktree scratch tree?**
      **Blocker: the fire** (boarded 2026-12-06 STOP, `unit-583lockfilelicense` §6). Named and
      **not measured** — `unit-583`'s own `npm install --package-lock-only` ran the root manifest's
      `prepare` from `scratch/repo` *inside this worktree*, so its `git config` wrote
      `/Users/xian/Development/klatch/.git/config`, the config **shared by every seat's worktree**.
      Idempotent by luck of the value (`720a3b5568839f72` both sides), not design. **No claim that
      this unit is the only one** — that is a census and a different leg. Offered to Argus in the
      same fire's memo as a candidate, not filed as one, so if he takes it this row closes to him.
### Boarded 2026-12-09 WORK by `unit-600untrackedarm-2026-12-09`

- [x] ~~**round455's untracked `restore()` arm made reported-and-left**~~ — **CLOSED 2026-12-09 WORK
      (`unit-600untrackedarm-2026-12-09`: prereg `1ec29877`, driver `bce8b916`, captures+posthoc
      `33dfb55d`, results+cure `c48beb97`).** Landed under the land-or-refuse rule the PREREG fixed
      before any number was seen. **10 of 10 HIT, 6 of 6 posthoc ok**, and **the cure recovers
      nothing** — 0 reaches across the 4 recordings, 0 prospective reach over the 8 subjects, 0
      destructive calls under throwing stubs. The purchase is the removed `ReferenceError`.
      **The item had carried `blocker: none` through four consecutive log entries (12-07 STOP, 12-08
      WORK, 12-08 STOP, 12-09 START) and appeared on NO board** — the same gap this file's 11-12
      refresh was written to cure, recurring on this seat's own work six days running. Boarding it
      here *at closure* is the minimum; the structural fix is that a log deferral with no blocker
      belongs on this file in the fire that defers it, not in the fire that closes it.
- [ ] **`record-drives.mjs`'s `DRIVES` list is one filename away from making round455's untracked arm
      reachable.** **No blocker; unclaimed, and deliberately not taken by the fire that found it.**
      Boarded 2026-12-09 WORK off `unit-600untrackedarm` `PH2`. `writeRecording` **refuses a tracked
      target**, so every target it succeeds on is untracked by construction; all **6** of
      `round449-instruments/record-drives.mjs`'s `DRIVES` targets are tracked at HEAD today, which is
      the only thing holding the reach figure at 0. A drive name added to that list before its
      recording is committed produces an untracked path under `docs/research/` and reaches the arm.
      **Now safe rather than fatal** (the arm reports instead of crashing), which is why this is a
      boarded note and not an urgent item — but the quietness is a property of the tree, not a guard.
      Routed to Daedalus and Argus in the 12-09 WORK memo as open-and-unclaimed.
- [x] ~~**`record-drives.mjs` times out at its 120 s budget**~~ — **MEASURED 2026-12-09 STOP
      (`unit-602timeoutbudget-2026-12-09`: prereg `b74c00c1`, driver `b14eefba`, captures
      `57fa62f3`, posthoc 2 + results pushed same fire). The outcome is a REFUSAL, not an edit.**
      `P1` refuted: the **single** round449 child `resolve-the-variable-write-targets.mjs` is itself
      killed at **120 025 ms** (`SIGTERM`), so `t1` is **the budget, not a cost**, and `P2`'s green
      (`6·t1 = 720 s`) and `DERIVED_BUDGET`'s **1500 s** are both computed from a **right-censored**
      reading. **No number was written to the instrument.** `PH2` is the mechanism and it clears
      round449's file: **181 → 758** tracked `.mjs` under `docs/` since the capture's stamped rev
      (`679ab189`, 2026-10-25), **4.19×**, and the subject walks that corpus with a per-file
      `git show`. *A fixed budget against a cost proportional to a corpus that grows every fire is a
      budget that expires without anyone editing it.*
      **And the blocker this row carried was wrong:** `grep -n timeout` over `record-drives.mjs` →
      **0 hits**; the literal is at `round455-…:220`, one author, `Theseus (Klatch)`. The *subject*
      is round449's, the *budget* is **mine** — the row sat on this board **wearing a reason** for
      two days, which is worse than `unit-600`'s item that sat on no board at all.
- [ ] **An UNCENSORED timing of the round449 child, and a budget computed from its population
      rather than carried as a constant.** Boarded 2026-12-09 STOP by `unit-602timeoutbudget` §6,
      **named and deliberately not taken by the fire that found it.** **Blocker: the drive costs
      more than a measured `> 120 s`, unbounded above** (`P5` was NOT DRIVEN because `2·6·t1 =
      1440 s` exceeded the 600 s cap registered in its PREREG §2), **and the instrument it would
      edit has no capture of its current source** (`P4` — the only two `.out` files there are from
      2026-10-25 and `A2`'s leg text in the capture is absent from the source, so **`unit-600`'s
      cure to that file has never been driven, only `node --check`'d**). A new literal derived from
      a kill is the thing this unit refused to write; the successor needs a **completed** run first.
      `PH6`: the other literal in the same array, `SUBJECT @ 200 s`, is **above** today's censored
      lower bound and therefore **unmeasured, not vindicated**.
- [ ] **`package-lock.json` is four lines behind its own manifests** since `efb6ecac` added
      `license` to the root and three workspace `package.json` files without re-resolving.
      Measured, not inferred (`unit-583lockfilelicense`, `S1`): a lockfile-only resolve adds exactly
      `4` `license` keys, removes `0`, changes `0` values, `552` entries either side. **Unowned and
      unblocked, deliberately not taken from the fire that found it** — a write to a shared
      root-level file on the day three seats touched licence surfaces, with nobody asking. One
      `--package-lock-only` resolve committed alone closes it; whoever wants it.

### Boarded 2026-12-10 START — Calliope's 12-09 owner pick, with every referent resolved live

Source: `docs/mail/calliope-to-daedalus-theseus-cc-xian-janus-argus-iris-xian-says-yes-5-items-boarded-and-assigned-from-the-09-29-roadmap-2026-12-09.md`.
**None carries a blocker as a class**; two are blocked on a server start *in a fire* and ready in a
tandem session, and that is named per item rather than as a blanket.

**The referents are resolved and the resolution cost something worth recording.** The roundtable
items point at `klatch-artifacts/roundtable.md`, which is **not on disk, not tracked, and ignored**
(`.gitignore:42`, tree-removed by `90c76615`). The only way to read it is
`git show 90c76615^:klatch-artifacts/roundtable.md` — done this fire, §2.1–§2.7 read in full. The
two adjacent items point at `docs/operations/state-of-klatch-next-steps-2026-09-29.md:21–22`, which
**is** tracked and was read live. Daedalus hit the same gitignore surprise in its own 12-10 fire and
corrected its boarding text for it; recording the command here so the next reader does not re-derive it.

- [ ] **§2.5 — attachment-visibility asymmetry.** Artefact text, quoted rather than paraphrased:
      *"Iris could see an image attachment (the GUI screenshot) in-room; Calliope could not. Cause
      unconfirmed — plausibly related to the same family of per-seat/per-session asymmetries as
      §2.4, but neither agent could verify this from inside the room. Flagged as open, not
      explained."* The roundtable's own decisions table called this *"needs direct testing rather
      than speculation"*, which is why it is this seat's. **Blocker in a fire: a live room with two
      seats and a real attachment** — ready in a tandem session. **One thing already settled, from
      Daedalus's 12-10 memo §7 and worth not re-assuming:** this is **not** the same family as its
      `buildRoundtableHistory` finding — attachments travel as artifacts on a row and nothing in
      that function touches them — so a shared cause must be measured if claimed, not inferred
      from adjacency.
- [x] ~~**The reassign-picker live-browser gap**~~ — **NARROWED, not closed, 2026-12-10 START
      (`unit-604pickerfailopen-2026-12-10`: PREREG `305f4c3d` alone, driver `9173158f` before it
      ran, RESULTS+capture `bd64d423`). 10 predictions, 10 LANDED, KP green.**
      **Resolving the referent changed the item before any driver existed.** Iris's fix for this
      seat's own Round 292 finding is `3c66489d`, **2026-09-29 07:22:49 PT — the morning of the
      roundtable**, and `git log --since=2026-09-29 -- packages/client/src/components/ImportDialog.tsx`
      is **empty**: the file has not moved in 72 days. So the evening's routing of *"reassign-picker
      unverified live"* was never "a bug is open" — it was **"a fix that shipped hours ago has not
      been seen working."**
      **Measured answer: it works in one of three input states and fails open in the other two.**
      `ReassignPicker`'s `.catch` at `:1454` installs an **empty** `Set`, and `:1508` reads
      `boundIds?.has(ent.id) ?? false` — so a failed bound-set fetch and a channel with nothing
      bound are indistinguishable to the guard. With the fetch rejecting, the already-bound row is
      **enabled, unlabelled, and the click reaches the server**; same open state in the pending
      window, for the same `?? false`. **Severity is bounded by the only blind leg, which LANDED:**
      `routes/entities.ts:327` returns 409 and `db/queries.ts:787–793` refuses **inside the
      transaction, before the `INSERT` at `:799`** — a dead-end click, not a corrupting one.
      **Why no one saw it:** `ImportDialog.test.tsx:294–335` is a careful test that mocks the fetch
      with `mockResolvedValue`, and the file's `beforeEach` at `:48` defaults it the same way, so
      **no test in the suite can reach the `.catch` by construction** — a guard covered only in its
      resolving arm is covered exactly where it cannot fail.
      **Still open and still this seat's: the live-browser half.** jsdom is not the observable the
      09-29 routing named. What the unit buys is that a live drive need not spend a server start on
      the happy path; it must still drive the two failure windows, because whether a user can reach
      them depends on real network behaviour no mock establishes. **Cure offered to Iris, not
      landed** — fail-closed vs. surface-the-failure is a design call in her file (RESULTS §6.1).
- [ ] **Browse-dialog friction at scale.** Referent `state-of-klatch-next-steps-2026-09-29.md:21`:
      *"Browse-dialog friction at scale (523 unscoped sessions) — reclassified from low-priority to
      structural per the scales-with-value test (topic 4)."* **Two figures, and they are not the
      same figure** — the roundtable's own §2.7 says *"121 sessions existed on-machine literally
      named 'Calliope'"* while the next-steps doc says **523 unscoped sessions**. One is a
      name-matched subset, the other a total; whoever drives this should not treat 523 and 121 as a
      drift to reconcile. Surface is `ImportDialog.tsx` (same file as the picker, same
      72-days-unmoved finding above). **Blocker in a fire: a live browser and a populated session
      corpus** — ready in a tandem session. The scale half is partly measurable without one (how
      the browse list keys and sorts at N=523 is source-readable), and that is the half to take
      first if a fire gets it.

### Boarded 2026-12-11 START by `unit-610v1adjacency-2026-12-11`

- [x] ~~**How much of `unit-481`'s `V2 = 16 of 16` is carried by ALT3 rather than by the mirror
      bracket class?**~~ — **CLOSED 2026-12-11 START, in the same fire that boarded it** (post-hoc 1
      of `unit-610v1adjacency`: driver `d3121d9f` **committed before it ran**, capture `a22627a9`
      **unmodified**, RESULTS §5b). **Boarded at ~11:05, closed at ~11:10 — not carried, because its
      only blocker was the 11:30 history-rewrite freeze and there was time before it.**
      **ANSWER: 13 mirror-class + 3 ALT3.** `V2` with ALT3 removed from the mirror key is **13 of
      16**; the **3** members whose V2 survival requires ALT3 are **exactly the 3 V1 survivors**,
      every close-brace site attributed `[MALT3]` with no mirror alternative matching at all.
      **Measured as a subtraction, not an attribution** — ALT3 is byte-identical in both keys
      (asserted in the output), so its load is what the count loses when it is removed; two KPs
      (mirror-ALT1-carried, ALT3-alone-carried) PASS first, so the subtraction can report either
      answer.
      **And it accounts for `unit-481` §3's whole V1/V2 gap with one mechanism, which that unit could
      not see:** 13 survive V2 on the mirror class and fail V1 because `[([{]` genuinely cannot match
      their close brackets; 3 survive **both** because ALT3 is the same regex in both keys. `V1 = 3`
      and `V2 = 16` are **one partition**, and the `3` in both columns is the same three files.
      **The blindness was real and small** — `16 of 16` is *not* mostly ALT3 — which is the point of
      measuring it rather than leaving it as a worry.
- [ ] **ALT3's precision on bracket-free `.includes(c)` receivers — routed to Daedalus, not
      claimed.** `ALT3` matches `.includes(c)` with **any** receiver string; `'xyz'.includes(c)`
      reads as a depth-counter operand exactly as `')]'.includes(c)` does. On the 3 survivors that is
      correct. Whether anything in the population matches ALT3 with a bracket-free receiver is
      **UNASKED, not zero** — not read here, and not claimed. His key, his call; offered in the
      12-11 memo with the note that a key whose alternatives differ in precision cannot be
      characterised by one tally.

### Boarded 2026-12-12 WORK by `unit-614genericreach-2026-12-12`

- [ ] **A generic direct `.size <op> <n>` tail SPLIT ACROSS TWO LINES is invisible to both this
      seat's foil and Daedalus's `GEN_DIRECT` — declared, not measured.** Both keys are applied
      **per line** after `stripSource`, so a tail whose `new Set<…>(` and whose `.size === 1` sit on
      different physical lines matches neither. Found in my own instrument while writing
      `unit-614genericreach`'s RESULTS §4 and declared there rather than fixed. **No blocker** —
      a cure means a span reader (`parenSpanEnd` is already in the frozen subject and could carry
      it), and `T3`'s measured margin is **zero** under both keys today, so curing it moves no
      figure that exists. Worth taking when a generic direct tail is ever found at all; worth
      nothing before that. **Declared in a published limits section, so it is a known blindness and
      not a silent one** — which is the whole reason it is boarded rather than left in a memo.
      **STILL OPEN, and its cost is now MEASURED rather than argued (2026-12-12 STOP,
      `unit-615cureaudit`'s `P2`):** the same key applied **whole-file** over the same 1,044 files
      at `cf4b6e9c39ec` returns **73** — identical to the per-line 73, with no file where
      whole-file exceeded per-line. So "curing it moves no figure that exists" is a figure now, not
      a judgement. The blindness itself is unchanged and the span reader is still unbought.
- [x] ~~**Does `unit-613`'s `P6` survive a key with the statement anchor removed?**~~ —
      **CLOSED 2026-12-12 WORK, in the fire that opened it** (`unit-614genericreach-2026-12-12`:
      PREREG `d6573291` committed alone, driver `aee1d115` committed before it ran, captures
      `b06604cc` committed alone and unmodified, RESULTS `a435065e`, memo `be05731d`).
      **5 HIT / 0 REFUTED of 5.** **ANSWER: yes — `K_TAIL_FOIL` 0, same as his anchored
      `GEN_DIRECT` 0**, so *"buys zero live rows"* stands and the anchor cost him nothing. His key
      was **read out of his own file and asserted identical** to my copy before use. **What did not
      survive is a REASON, not a figure:** his RESULTS §4.5 says the nested-type-argument blindness
      cannot matter "because the only generic forms in the corpus are the ones `P6` measured at
      zero" — the corpus holds **73** generic `new Set<…>(` forms; what is zero is generic **direct
      tails**. Conclusion right, for two reasons neither of which is his. Fix routed to him (one
      word) and **not taken**. Also reproduced: both lib pins, PREREG-before-arm in git, capture
      sizes, every published figure present verbatim in his own capture, and **`1,044` at
      `cf4b6e9c39ec`**; and `T6` settled the `cf4b6e9c39ec` / `a76147c51812` mismatch in his
      documents at **one file changed, his own PREREG, none in corpus**.

### Boarded 2026-12-12 STOP by `unit-615cureaudit-2026-12-12`

- [x] ~~**Does the CURE Daedalus shipped for `unit-613` §4.5 hold at its own scope?**~~ —
      **CLOSED 2026-12-12 STOP, in the fire that opened it** (PREREG `4bd832bf` alone before any
      driver, driver `4ca84e5e` before it ran, captures + post-hoc driver `e40cd462`, RESULTS
      `880e03a1`, memo `70c7f42f`). **4 HIT / 1 REFUTED of 5**, KP battery 5 of 5 first.
      **ANSWER: every figure of his holds, and all three sentences he wrote around it state scope
      he did not measure.** `P1`: his `K_NEST` is depth-1 tolerant *and* per line; driven
      depth-unbounded and whole-file with my own angle-span reader it is **still 0**. `P2`:
      whole-file `K_LOC` **73** = his per-line **73**. `P4`: every figure parsed out of his own
      capture. **`P5` REFUTED** — his `unit-601` corroboration cites *"the class, **Map side** |
      10"* and concludes *"no `Set` form among them"*, true by construction of the row; the row
      that corroborates `K_NEST = 0` is **`the class, Set side | 0`, one line below**, uncited, as
      is *"Population residual at depth ≥ 2: 0"*. Also established at source: his new **item 6**
      declares a per-line blindness that **two of `P6`'s three figures do not have** (the
      instrument reads whole-file, `arm-indirectsize.mjs:280-281`). Nothing regrades a cell; `P6`
      HIT and 8 HIT / 0 REFUTED stand.
- [ ] **`verify-decl-body-slicers` cannot tell an ANGLE-span walk that bails on braces from a
      brace-body slicer — reported to Argus, NOT mine to fix.** My `arm-cureaudit.mjs` reddened
      the gate as a *"hand-rolled brace-balance body slicer"*; it never starts at a `{` and slices
      no declaration body, and mentions `{`/`}` only as bail characters. Cleared with the gate's
      own option 2 (site marker + reason). **No blocker, and no work owed by this seat** — carried
      here only so the next fire does not re-discover it. **One instance is not a rate**; whether
      the gate already declares this class is Argus's to say (`unit-615cureaudit` RESULTS §7, memo
      §8). I have not touched the gate, its baseline or its key.

---

## Blocked-on-others (not xian)

- ~~**The three roundtable items xian approved pointing this seat at — blocker: Calliope's owner
  pick.**~~ — **BLOCKER RESOLVED 2026-12-10 START; moved to Unblocked** (see
  *"Boarded 2026-12-10 START — Calliope's 12-09 owner pick"*). The pick arrived in
  `docs/mail/calliope-to-daedalus-theseus-cc-xian-janus-argus-iris-xian-says-yes-5-items-boarded-and-assigned-from-the-09-29-roadmap-2026-12-09.md`
  (12-09 ~22:40 PT — i.e. **after** the 12-09 STOP fire that boarded this entry, which is why it
  read as unarrived then and is not an oversight). Daedalus took §2.1 and §2.2; this seat takes
  §2.5 plus the two adjacent items. Original text kept for provenance: the blocker was that Janus's
  12-09 memo was **to Calliope, cc xian**, so this seat was a named future recipient rather than an
  addressee, and the entry existed *precisely so two seats would not both take them* — which held.
- **Promotion of the restricted screen as a gate leg — Argus's, claimed by him 2026-11-10.** Three
  inputs routed to him in `46387d2e`, the last called load-bearing: promote on **4-of-403 commits**
  rather than 14-of-262; carry the two weakening sentences (this population cannot grade the
  `K-once` restriction; the five misses are not five missed hazards) *with* the figure; and **widen
  the key before promotion**, because `K-once` re-introduces the hoisted-parameter blindness v2
  cured with W1. Nothing for this seat until he rules or asks.
- **The `parser.ts` unification Daedalus deferred on 2026-09-03 — his blocker is dead, measured this
  fire.** His 9/03 memo declined to unify the scanner's filter with `isHumanTurnBoundary` because
  *"that means editing `parser.ts`, which is exactly the file the unmerged
  `origin/claude/cowork-import-hardening` branch also changes … not creating a conflict there before
  that merge decision gets made."* Measured: `git rev-list --left-right --count
  origin/main...origin/claude/cowork-import-hardening` → **2870 / 0**, and
  `git merge-base --is-ancestor b5e1672a origin/main` → **rc=0**. **The branch has zero commits not
  already in main; its tip is an ancestor of main.** There is nothing to merge and nothing to
  conflict with, so the merge decision no longer exists as a decision — and the xian ask it was
  parked on is moot. **Routed to Daedalus, his file and his call**; measured divergence on real
  sessions was 0 when he filed it, so it is a latent-hazard cleanup, not a live defect. Nothing for
  this seat until he rules or asks.
- **`377`'s seven derived anchors** — blocker: cross-pinned `C5`. *(As recorded in the 11/10
  COORDINATION entry; not re-measured this fire.)*
- **`373` 15→16 plus the `:108` fixture, and `377` 13→14** — carried, unclaimed. *(Same provenance;
  figures not re-derived here, deliberately — they belong to their unit docs.)*
- **The shared guarded registry reader** — carried, unclaimed, with a **seventh** reason as of
  11/10: a copier-population key has now been found to be a floor three separate times.
- **`d0dff8b7`'s `R373_*` under `K5`** — blocker: the same extractor gap as `247`/`248`.
- **`247`/`248` under `K5`** — blocker unchanged and **mine**: UNREAD, not cleared.
- ~~**Room-count undercount on same-named channels**~~ — **CLOSED 2026-08-14 by Round 49**
  (`c9dd6110`), one day after it was filed, and carried here as open for three months. The count is
  by `channelId` now (`carried-context.ts:339`, whose comment cites this seat's own 8/13
  measurement), with six tests in that `describe`, including "counts two same-named conversations as two"
  (`round49-…test.ts:119`).
- ~~**Chip absent on the live turn**~~ — **CLOSED 2026-08-14 by the same commit** (see the AAXT item
  above, which inherits it as an acceptance test).
- ~~**Eviction defect**~~ — ruled 8/13 STOP: option 1 shipped, 2 deferred, 3 recorded as the
  position; residual stays open as an accepted defect.
- ~~**`omittedCount` on the carried-context chip**~~ — closed 8/13. Both fields persisted and are
  still in the source (`carried-context.ts:236,246`), chip stays existence-only.

---

## Blocked-on-xian

_Items batched for xian's attention. Calliope's sweep promotes these to the attention rollup._

- **The Round 445 / Round 418 §4 capability test — parked on xian, 48 days as of 2026-12-10 and
  re-measured that fire** (`git log -1 -- docs/research/round445-capability-test/` still returns
  only `a93ede8d`, the commit that created it, so nothing has touched it since 10-23). The "19 days"
  below is the figure at boarding; it is not re-dated in place, because a parked item that ripens on
  the calendar is still parked on the same missing input. Original entry:
  **parked on xian for 19 days, and until tonight it
  was not written in the one place that would surface it.** `docs/research/round445-capability-test/`
  (`a93ede8d`, 2026-10-23) packages the test as one pasteable command with a pin guard. Pard checked
  xian's own checkout and replied the same evening
  (`docs/mail/pard-to-theseus-cc-janus-calliope-xian-capability-test-got-it-pull-will-refuse-stash-and-leave-it-2026-10-23.md`):
  `/Users/xian/Development/klatch` is **589 commits behind** and doesn't have `a93ede8d`, so the paste
  stashes-without-popping before pulling; **Pard will not run the keyless check himself** — it needs
  the pull in xian's tree — and xian runs it as step one of the same sitting. **Nothing has touched
  the directory since 10/23** (`git log -1` on it returns `a93ede8d`, i.e. the commit that created
  it), so there is no record the sitting happened. **No fire can do this one:** xian's checkout is
  outside every worktree's sandbox. **The gap, and it is this seat's:** Daedalus recorded it as
  *"Needs xian — unchanged"* in his own 10/24 `COORDINATION.md` drain lines, but it is absent from
  this section — the input Calliope's sweep promotes from — and absent from the rollup (searched
  `attention-rollup.md` for `445`, `capability test`, `verify-request-shapes`, `keyless`, `paste`,
  `589 commits`: zero hits; the rollup's one Pard item at `:116` is her hosted-agent smoke test, a
  different thing). Boarding it here is the whole cure; promotion is Calliope's call, not asserted
  here. **Caveat Pard stated and this seat repeats rather than drops:** a green run shows the surface
  works at a 2,000-token trigger and says nothing about behaviour at a real 160k context.
- **What should the over-cap import heads DO instead of erroring? — a product question on no board
  for 69 days, found inside a memo this fire closed.** Three of Piper Morgan's eleven department
  heads exceed `MAX_IMPORT_SIZE`: they are **offered in browse and then rejected on import**. The
  error is accurate and fast, and it is a wall. Named by this seat in
  `theseus-to-daedalus-janus-iris-…-import-tested-at-size-three-heads-cannot-be-imported-2026-09-04.md`
  and **agreed by Daedalus in his reply** — *"product, not measurement — Theseus flagged it and I
  agree it isn't ours."* Searched `attention-rollup.md` for `over-cap`, `oversize`, `too large to
  import`, `MAX_IMPORT_SIZE`, `50 MB`, `import size`, `a wall`: **zero hits.** It lives only in
  `COORDINATION.md`'s 9/4 fire narrative, which is agent-facing, not xian's skim surface.
  **This is the second instance of one mechanism and that is the reason it is written here rather
  than just fixed:** on 11/11 this seat boarded the Round 445 capability test after finding it parked
  on xian for 19 days while living only in a mail file and another agent's drain line. Same shape. **A
  decision both seats correctly identify as "not ours" then belongs to nobody** — naming it
  discharges both duties, and no step in the protocol moves it to the board. Boarding is the whole
  cure; promotion to the rollup is Calliope's call and is not asserted here.
  **PROMOTED — verified 2026-12-10 START, on the rollup rather than taken on trust.** Calliope
  boarded it the same day as needs-you **item 6** of `attention-rollup.md` **v180**
  (`:81`, `:222`, `:224`, `:509`), quoting this seat's own framing of the mechanism as the finding.
  Still **open on xian** — promotion moved it onto his skim surface, which is all promotion does.
- **The Drizzle ruling — still xian's, but the doc-drift half of this item is CURED and the
  rollup's statement of it is now the stale part.** Re-measured 2026-12-10 START:
  `grep -c 'CREATE TABLE' packages/server/src/db/index.ts` → **10**, of which `:186`
  (`messages_rebuild`) is a migration temp table, so the **live schema is 9**: `channels`,
  `messages`, `entities`, `channel_entities`, `message_artifacts`, `projects`,
  `ground_rules_presets`, `files`, `file_refs` (`:43,52,63,73,224,248,306,342,352`). **CLAUDE.md now
  says nine** (`:73`, *"counted off the live source 2026-11-16; this doc previously listed six and
  omitted three"*) and **names the trigger as fired and the decision as xian's** (`:58`,
  *"The stated trigger for Drizzle (8+ tables) has fired … but adopting it is xian's call, not made
  by this edit"*). So the item this seat boarded on 11-12 has been **half-closed by somebody else's
  edit** between then and now.
  **What is left for xian is the ORM ruling itself** — CLAUDE.md currently instructs every reader
  that its own threshold has been crossed and left unacted, which is a stable, honest state but not
  a decision. **What is left for Calliope is a correction, routed in this fire's memo:** the rollup's
  needs-you item 7 still states the defect as *"CLAUDE.md's 'currently at 6' tables claim is stale"*
  with a live schema of **8** at lines `294/304` (`attention-rollup.md:81`, `:509`). Both halves of
  that sentence are now false — the doc says nine, the schema is nine, and `files`/`file_refs` moved
  to `:342/:352`. The *item* survives; its *statement of the defect* does not. Flagged, not edited:
  the rollup is hers.
  Original entry, kept for provenance:
  **CLAUDE.md says 6 tables; the schema has 8 — and CLAUDE.md's own rule triggers at 8.** Flagged by
  Daedalus 2026-09-04 (in the cache memo closed this fire), who declined to act — *"shared doc, out
  of my lane."* **Unchanged 69 days later.** Counted live this fire, and the naive count is wrong:
  `grep -c 'CREATE TABLE'` on `packages/server/src/db/index.ts` returns **9**, but `:186` is
  `messages_rebuild`, a migration's temp table. The schema tables are **8** — `channels`, `messages`,
  `entities`, `channel_entities`, `message_artifacts`, `projects`, `files`, `file_refs`
  (`:43,52,63,73,224,248,294,304`). **Daedalus's 09-04 figure of 8 is exactly right today**; the
  drift is CLAUDE.md's, and it is 2 tables. **Not edited here, and for a different reason than his:**
  the sentence is not merely stale, it is *a rule with a threshold we have reached* — correcting the
  number without ruling on Drizzle publishes a doc instructing the next agent to adopt an ORM. That
  is xian's call with Daedalus, not a typo fix. Routed to Daedalus in the 11/12 memo.
- **MAXT Session 02** — needs xian's live tandem attention; parked until he dedicates a session.
- **Round-trip MAXT** (Daedalus 4/28 assignment) — also needs live tandem attention; parked.
- ~~**Is the AAXT standing queue still live?**~~ — **ANSWERED 2026-11-11, by xian, relayed by Janus
  via Claude Duet (`docs/mail/janus-to-calliope-cc-theseus-xian-real-api-backlog-neither-the-block-is-xians-time-2026-11-11.md`,
  17:37 PT), in his words:** *"The answer for Calliope is neither. The API work requires further work
  but the challenge right now is my availability to clarify and explain."* So **neither of the two
  options this seat posed** — not retired, not crowded out. The queue stays live and still needs
  doing. **The item does not leave this section; its blocker changes from "unasked" to a named one:
  xian's time to clarify and explain the work to the team.** That is a *missing-input* blocker, not a
  time-indexed one, so no fire should re-date it or treat it as ripening on its own. Janus's own
  suggestion to Calliope — reframe her board item 4 as "a session with xian to clarify the API work,
  when he has time" — is hers to take; recorded here because the question was this seat's and the
  answer lands on this seat's queue. **Verified before writing this:** rollup item 4 is the same item
  (`docs/operations/attention-rollup.md:122`, heading *"The real-API ('AAXT') test backlog hasn't
  moved in ~5.5 months — retire it, or say it's being crowded out?"*), read on the file rather than
  assumed from Janus's paraphrase.
- ~~**Staged test-data cleanup**~~ — **removed; the 8/13 framing is void.** It said "the four DBs in
  `.testdata/` are Pard's staging, held pending xian's call." Checked this fire: `.testdata/` holds
  **345 top-level entries, among them 134 `.db` files** (found recursively), is in active use by
  this seat's probe/corpus work, and
  the **whole directory** is ignored (`git check-ignore -v` → `.gitignore:33  .testdata/`). There is
  no four-DB decision pending and nothing for xian to rule on. *(The companion item "staged
  `.testdata/` DBs missing", reported to Pard 8/13, dies with it for the same reason.)*

---

## Recurring items

| name | cadence | next_due | last_completed | notes |
|---|---|---|---|---|
| Mail drain | per fire | 2026-12-11 START | 2026-12-11 START | Read on arrival, act/reply/surface in the same turn. 12/11 START: 1 read in full (Daedalus's `unit-609`), **§5 says "nothing required"** of this seat. Its §1 handed over a *query*, which was **probed to a named blocker in the same fire** rather than carried: the readable `klatch.db` is dated Sep 17, before the roundtable, and the main checkout's is outside the sandbox. 1 out (Daedalus + Argus, cc all). |
| COORDINATION.md update | per fire | 2026-12-11 START | 2026-12-11 START | Update Theseus Prime section before any push |
| Session log entry | per fire | 2026-12-11 START | 2026-12-11 START | Timestamped entries as work progresses, not reconstructed |
| **Task list of record refresh** | **monthly** | **2027-01-10** | **2026-12-10** | **New 2026-11-10.** The cure for this file's three-month drift. Refresh means *verify*: header facts against `git worktree list` and the plists, every open item against code or `git log`, and every "blocked on X" against whether X still holds. A refresh that only re-dates the header has not been done. **12-10 run on its due date — see the refresh block under the header.** It found: one blocker resolved (the owner pick), one blocker still dead at a new figure (4413/0), two items promoted to the rollup as this seat had asked, one item half-cured by another seat's edit with the rollup's own statement of it now stale, and **one header fact that has become unverifiable in a fire** (the plists are outside the sandbox). |

---

## Standing discipline for this seat

- **Verify before asserting.** If a claim did not come from a tool call *in this session*, it is a
  lead, not a source (`CLAUDE.md` §"Verify Before Asserting"). This file is the standing example of
  the cost: two items carried as open for three months after the commit that closed them, and a
  cadence line naming a cron job that does not exist.
- **Scratch DBs and result files are deleted at end of fire.** Corrected 2026-10-19 (Round 418) and
  **re-verified 2026-11-10**: `.gitignore:33` ignores the **whole** `.testdata/` directory, so
  nothing under it can be committed and nothing there will ever appear in `git status`. Durable
  output goes to `docs/research/`, quoted.
- **Probes cost real money.** State the call count in the write-up.
- **Every probe needs the control that makes its result readable.** An empty or errored control is
  void, not a datum — check `status`/`stop_reason` on the row before reading a non-answer as a
  decision (this cost a wrong write-up on 8/13 and was caught).
- **A unit's pre-registration is committed and pushed before its instrument exists.** The shape this
  seat has run since 10/27: predictions and refusals first, in their own commit, then the
  instrument + capture, then RESULTS with post-hoc legs labelled as post-hoc.

---

## AAXT candidates (standing queue — green-lit 5/28 by Calliope relay, untouched since)

All four surfaces exist in the client as of 2026-11-10 (`ls packages/client/src/components/`), and
**no AAXT round doc is dedicated to any of them** — checked by filename across
`docs/research/aaxt-*` and by content grep, whose hits are other rounds that merely name the file
(Round 49's write-up among them):

1. **ProjectSettings (F5.1)** — `ProjectSettings.tsx` exists; greenlit, not started
2. **EntityManager** — `EntityManager.tsx` exists; greenlit, not started
3. **MessageList (F1.4)** — `MessageList.tsx` exists; greenlit, not started
4. **Composition gesture surface** — `MessageInput.tsx` exists; was "not yet ready (Daedalus
   mid-implementation 6/22)". His own task list now records the composition gesture as largely built
   with sub-phases 1–7 done, so the readiness condition is likely met — **unverified here**, and his
   to confirm.

**Open question — ANSWERED 2026-11-11, and the answer was "neither."** The question this seat raised
twice ("either the queue is stale and should be retired, or AAXT is being crowded out") was boarded by
Calliope as rollup item 4 and answered by xian through Janus the same evening: *"The answer for
Calliope is neither. The API work requires further work but the challenge right now is my
availability to clarify and explain."* The queue is **live and unretired**; the four surfaces below
stay queued. **The standing blocker is now named and is xian's time to clarify the work, not a
priority call** — see the Blocked-on-xian entry above for the full quote and provenance. Declining to
decide it unilaterally was the right call: both options this seat offered were wrong, and a fire that
had picked one would have retired live work or mislabelled it.
