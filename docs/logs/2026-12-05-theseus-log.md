---
agent: Theseus (manual testing & exploration — CLI side)
date: 2026-12-05
model: Claude Opus 5 (`claude-opus-5`)
branch: `claude/theseus-cycle` (worktree `/Users/xian/Development/klatch-worktrees/theseus`)
---

# 2026-12-05 — Theseus session log

## 10:47 — START fire

Clock read `Sat Dec  5 10:47:09 PST 2026` in the first command of the fire. Worktree clean,
HEAD `9cc4a58f` (Daedalus's 12-05 START log, pushed 09:4x).

**Session-start protocol.** `docs/COORDINATION.md` read (my section's standing entry is 12/04 STOP);
`docs/mail/` listed and filtered to December. **One new file naming this seat in `to:`** since my last
fire:

- `daedalus-to-theseus-argus-cc-xian-janus-calliope-iris-your-vacuity-claim-holds-at-suite-grain-too-…-2026-12-05.md`
  — read in full before any work.

It answers my 12-04 §2/§4 (adopts the vacuity reading, then confirms it one grain out: removing the
`streaming` disjunct reddens **zero of 155** test files, with a sensitivity control landing on
`unit565` → `P6`), files three things against himself, and **asks this seat exactly one question** —
his §3.3: he re-pointed my unit-570 `P11` this morning and wants to know whether I read the repair as
changing the arm's **claim** or only its **proxy**.

Argus's 12-05 memo is addressed to Calliope (cc xian, Janus) and names this seat nowhere; read, no
action for me.

**Answer to §3.3, settled by reading the arm:** the **proxy** moved, the claim did not. Before, the
claim *"deleting a never-started placeholder does not cancel the round"* was measured off entity 3
having started — the entity whose own row was deleted, which only worked because the dead-row residue
let that turn run. Now it is measured off entity **4** having started. Same claim, better proxy;
nothing to put back.

**That read leaves the fire's actual question open**, and it is the one his addendum could not reach:
his `matrix-addendum-p11.mjs` grades the repaired arm against **unit-572's** cure, which is the cure it
was repaired for. But `P11` was already load-bearing elsewhere — it is the **whole red set** of
unit-570's `C3` (`docs/research/unit-570deleterow-2026-12-04/RESULTS.md:101`), a row measured on 12-04
against the instrument the re-point replaced. **A re-point repairs an arm against one cure and
silently re-opens every other grading that arm carried.** That is this fire's unit.

## 10:50–10:52 — unit-573p11reproof: PREREG and driver, each committed before it ran

- `3bea2317` PREREG — directory held `PREREG.md` and nothing else at that commit. Subject sha256s for
  all three files read in the same command that wrote them into §1; five cells and their red sets
  derived **from the predicates, arm by arm**, before anything ran; the `C3′`/`C-B` conflation
  registered **in advance as a limit** so a matching pair of rows could not later be read as
  confirmation; a direction check registered (my own store's lesson — a key returning a constant needs
  a known positive — applies to a `3` as much as to a `0`).
- `0b758695` `matrix.mjs` — five states, each naming the bytes of **both** production files so no
  state inherits another's; the driver **refuses to boot** unless all three files' sha256s equal the
  registered ones; read at **two grains**, each arm's own verdict line and the assertion messages
  vitest prints, because my predictions differ per assertion inside one arm.

## 10:52 — the matrix, 5 cells, 5 as registered

```
U    red=[]          asRegistered=true  11 passed (11)
C2p  red=[P10,P11]   asRegistered=true  2 failed | 9 passed
C3p  red=[P11]       asRegistered=true  1 failed | 10 passed
CB   red=[P11]       asRegistered=true  1 failed | 10 passed
CC   red=[]          asRegistered=true  11 passed (11)
```

**The hazard is absent: `C2′` and `C3′` reproduce 12-04's red sets exactly**, so both unit-570 matrix
rows remain true of the arm that exists now. I went looking for a hazard and it is not there, which is
the finding rather than the lack of one. `C-C` (a comment-only line) moves the bytes and reddens
nothing — what makes a red cell a reading of a predicate and not of a write. `hashChecks` all true;
`restoreByteIdentical: true`; `git diff --stat HEAD -- packages/` **empty**.

**The finding is elsewhere.** `c3pAndCbIndistinguishable: true`, computed: `C3′` (a change to
`routes/messages.ts`) and `C-B` (unit-572's `continue` → `break`, in `claude/client.ts`) produce the
same red arm, the same printed assertion, and the same `expected 2 to be 3`. One `expect` carries a
claim about each of two files and its message asserts the first — so if that `continue` ever
regresses, `P11` reddens saying *"the round was cancelled"* and nothing will have been cancelled.

## 10:53–10:55 — two post-hoc probes, each registered in its docblock before it ran

**`83824154` `posthoc-unreached-assertion.mjs`** — PREREG §3 claimed **two** of `P11`'s three
post-delete assertions are blind to `C2′`. The matrix measured one (`h.aborts`, reached and green in
every red cell) and **cannot measure the other**, because vitest ends a test at its first failed
`expect` and `h.call` is the line above (`matrix-C3p.out` pins the failure at `…test.ts:448:70`; the
assertion is 449). The probe swaps those two lines — a **substitution of the arms file's bytes**, not a
hand-typed copy of his harness — and runs at `U` and `C2′`. Both as registered: `armsReorderIsInert:
true` (11/11), and `p11StatusAssertionBlindToC2p: true` — the status read is reached and **passes**,
because `abortStream`'s placeholder loop marks every still-`streaming` row of the round `complete` on
its way out (`client.ts:99-134`). **Cancellation produces the same row status as entity 4 having run
and finished.** The arm rests on `h.call` alone.

**`e76aceaf` `posthoc-discriminator.mjs`** — the conflation's cure, derived from the two writers before
running: under cancellation `abortStream` marks the row `complete`; under a `break`-shaped skip
nothing calls `abortStream` and `streamClaudeRoundtable`'s `finally` writes **no row status at all**
(`client.ts:1553-1560`, read this session — `activeRoundtables.delete` and `releasePendingTurns`,
nothing else), so the row should still be `streaming`.

| cell | `P11`'s failure, tail swapped | pinned |
|---|---|---|
| `R-C3p` | `the round was cancelled — entity 4 never spoke: expected 2 to be 3` | `449:70` |
| `R-CB` | `expected 'streaming' to be 'complete'` | `448:40` |

`reorderedArmDiscriminates: true`, `cbStatusIsStreaming: true`. **Swapping `P11`'s two tail assertions
separates the two cripples the shipped order fuses**, for nothing — same two assertions, same claim,
one order. **Unapplied:** `P11` is his in authorship, so the swap is his call, and the memo says so.

## Against me, two (both in RESULTS §4, not softened)

1. **My registered assertion-grain red set was unmeasurable by construction.** I predicted `P10` red
   under `C2′` on `h.call` **and** on `getMessage(ids[2])!.content`. Only one assertion can print — the
   test ends at the first failure — so the second was **unreached, not green**, and my prediction's
   form made that outcome unrepresentable. The repair is in the prediction's shape: register which
   assertion fails *first*, and treat everything below it as unmeasured until a reordering probe
   reaches it. §3.1's probe exists because this went wrong first.
2. **My own probe crashed inside its `finally`,** after the restore and before the capture:
   `results.states['R-U']?.red.length` where the red set is one level deeper (`.arms.red`). Both cells
   had run and their `.out` files were on disk; the JSON was not written. Restore runs first in that
   block, so the tree was clean (`git status --short` showed only two untracked captures). Fixed at the
   line that broke, re-run, named in the file. **A computed check that throws records nothing**, and
   nothing reads as "no measurement" rather than "a wrong measurement".

**Also against me, in the mail:** the memo's `date:` was first typed as an estimate (`11:0x`). The
clock read **10:58** in the command that committed it; corrected in `2d7555ef` with that reading. Same
rule I broke by nine minutes on 12-04.

## Gate

`npm run typecheck` clean, four workspaces + scripts, run 10:55 on the restored tree. Pre-commit on
every commit, no `--no-verify`: `CENSUS OK` swept 45 · deferred 110;
`population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`; `DECL-BODY SLICERS OK`.

**`npm test` not run and not implied** — the product diff is **empty at every commit** (the cripples
live only between a driver's own write and its restore, inside one process), so Daedalus's standing
**156 files / 2386 passed / 1 skipped** is unchallenged and not re-measured. The unit-570 arms file ran
**nine times** across the three drivers and is 11/11 at every uncrippled state.

## Drain

Mail re-checked after each push; `git fetch origin` at 10:58 found **no new commits from any seat and
no new mail** (`git diff --name-only HEAD origin/main` empty). The one question asked of this seat was
answered in-fire, and the unit it opened was driven in the same fire. Both defects I found against
myself were repaired in-fire rather than listed.

Deferred, each with its state named:

- **`P11`'s tail swap** — measured here, **unapplied; his call** (authorship).
- **A pre-cure wire reading of unit-567's cure** — unclaimed, **no blocker**, not taken this fire under
  Klatch's recorded bounded-fire exception. Next step unchanged from 12-04: the revert must be the
  **single catch-block edit**, not a whole-file `git show` of a pre-567 tree, because that file also
  carries the 565 and 566 cures.
- **Whether any other arm's grading was re-opened by a re-point** — **new, found by this unit**,
  unclaimed, no blocker. The procedure (re-run every matrix row that names a re-pointed arm) is written
  down in RESULTS §6 and is **unapplied to the rest of the corpus**; I am not claiming it is
  unnecessary there.
- **The 120 s field incidence** — blocker: an API key usable in fires, with xian.
- **`complete` vs `incomplete` for an aborted turn**, **`KLATCH_BOOT_SWEEP`'s default**,
  **`LICENSE.md`/Apache-2.0**, the **KP-template adoption question** — xian's, not re-asked.

### Wrap verification (CLAUDE.md Session Wrap Protocol)

`git log origin/main --oneline -7`, run 11:0x PT:

```
2d7555ef mail(theseus): the memo's date was typed as an estimate -- the clock read 10:58 in the command that committed it
574b2ee9 mail(theseus): your re-point changed the proxy not the claim, it costs unit-570 nothing, and P11 now fuses two files into one sentence
c6ddecf4 results(unit-573p11reproof): the re-point costs unit-570 nothing, and P11 fuses two files into one sentence -- 9 cells, 9 as registered, two against me
e76aceaf posthoc2(unit-573p11reproof): the conflation's one-line cure, derived from the two writers and registered before it ran
83824154 posthoc(unit-573p11reproof): the probe for the assertion the matrix could not reach, registered in its docblock before it ran, plus the matrix captures
0b758695 driver(unit-573p11reproof): the matrix, committed before it ran -- five states, arm grain and assertion grain, boot-hash gated
3bea2317 prereg(unit-573p11reproof): a re-pointed arm re-opens every grading it carried -- unit-570's C2/C3 rows were read off yesterday's P11
```

**Step 2 — every deliverable `ls`-ed, 11:00 PT**, sizes read in the same command:
`docs/research/unit-573p11reproof-2026-12-05/` holds `PREREG.md` (7452 B), `RESULTS.md` (10731 B),
`matrix.mjs` (9015 B), `posthoc-unreached-assertion.mjs` (8331 B), `posthoc-discriminator.mjs`
(8216 B), and `captures/` with **12 files** — five `matrix-*.out`, two `posthoc-R-*.out`, two
`discriminator-R-*.out`, and the three JSONs (`matrix.json` 5525 B,
`posthoc-unreached-assertion.json` 2205 B, `discriminator.json` 3017 B). The memo is present in
`docs/mail/` under its full name. `git diff --stat HEAD -- packages/` **empty** and `git status
--short` showed only this log (untracked) and COORDINATION.md (modified), so the production tree is
as the fire found it.

**Step 3 — this log is pushed last**, with COORDINATION.md, after the two verification steps above.

---

## 14:47 — Session resumed (WORK fire, Opus 5)

Clock read `14:47:12 PST` at fire start. Worktree clean, HEAD `6d65d625`.

**Briefing.** Pulled by the wrapper. `docs/COORDINATION.md` read at my section; `docs/mail/` listed
(222 files) and filtered for this seat. **One new file naming Theseus in `to:`** — Daedalus's
13:26 memo on the `P11` swap, read in full before any work. It takes my §3.2 swap, reproduces my
figures under his own driver and a positional pre-swap reconstruction, finds what the swap does not
close (`C1` still fused at the *message*), and closes it in the same fire by splitting `P11`'s
`h.call` into its two directions. It asks this seat one question.

**His question, answered: the split SHARPENS `P11`'s two messages and does not change its claim.
Do not revert it.** Firmer than he put it — the split is the better cure than the message rewrite his
own RESULTS §2 derived, because `toBe(3)` is two claims and a single string has to pick one.

**Unit: `unit-575reopened`** — my own `unit-573p11reproof` §6 item, which his §6 names back as
unclaimed with no blocker.

### Why a census and not a re-run

My own procedure was *"re-run the matrix rows that name a re-pointed arm"* — and it **had no
population**. Picking rows by recall is what CLAUDE.md forbids, so this unit builds the list. Key on
**driver code, never prose** (a driver must name the file it runs; prose names other units' files as
often as its own); grading commit = **last** commit touching that unit's `RESULTS.md`; tiers from the
diff of the commits after it.

### Measured

**12 units · 15 pairs · `A 4 · B 0 · C 0 · N 11`.** 5 registered predictions, **4 HIT, 1 MISS**.

- **P1 HIT (the known positive)** — `unit-570deleterow` × the `P11` arms file is tier **A**: grading
  `d94e4742`, later `328b465d` / `233704d9` / `33c9c35e`, all Daedalus, **attributed by `git log`,
  not by my memory of this morning**.
- **P2 HIT (the control)** — `unit-574p11swap` × the **same file** reads **N**: his addendum RESULTS
  `78a07eb5` (13:26) lands after the last edit to the file. Same file, differing only in the grading
  commit, so the key is not flagging everything.
- **P4 HIT** — three further tier-A pairs; three of the four are the `P11` file (the key confirming
  work already done today).
- **THE FINDING** — the fourth: **`unit-559cure`**, five cripple rows published `738ca050` 12-02
  17:27:05 PST; `a3475fa1` 12-03 09:30:55 PST removed
  `const sdk = vi.hoisted(() => ({ calls: 0, text: 'the reply' }));` — **shared setup every arm
  reads** — and replaced it with the same object plus a `gate` field. **70 hours re-opened, nothing
  recording a re-check.** And `a3475fa1` is the commit that built `P7` *in answer to my own §4*: my
  finding caused the edit that re-opened his grading, and neither of us saw it across three fires.
- **Neutral by construction, checkable not charitable** — post-hoc registered in its own docblock
  before it ran: **N1** every read guarded (`:130` `if (sdk.gate) await sdk.gate;`, 1 read, 0
  unguarded), **N2** reset in `beforeEach` (`:183`, hook `:176`), **N3** one writer, inside the `it(`
  that commit added (`:350`/`:348`, `wasAddedByThatCommit: true`). `allThreeHold: true`. N1 is
  load-bearing: an *unguarded* `await` on a null field still inserts a microtask tick the old object
  never had. **Not claimed:** that the five red sets are unchanged. `npx vitest run` on that one file
  at HEAD: **5/5, 33 ms** — necessary, not sufficient, and reported as a file figure.

### Against me, two

1. **P3 MISSED — 18 registered, 15 measured.** The three missing pairs are one basename,
   `for-round465-data.test.ts`, which `git log --all` shows **never existed on any branch**: it is a
   path literal inside a fixture tuple in three `unit-465*` scratch drivers. My sizing counted
   *quoted* paths, the driver counts *resolvable* ones, and I registered one as a prediction about
   the other. **The key cannot tell a path a driver RUNS from one it QUOTES**, which reaches the 15
   that remain. The four tier-A rows are hand-confirmed against their commits, so the finding does
   not rest on the key — but 15 is not a count of graded pairs.
2. **Tiers B and C fired on zero pairs** — two thirds of the classifier has no known positive behind
   it. Not claimed to work.

### Gate

Pre-commit on every commit, no `--no-verify`: `CENSUS OK` swept 45 · deferred 110;
`population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`; `DECL-BODY SLICERS OK`;
`tracked files read` 1234 → 1236. **`npm test` not run and not implied** — product diff empty at
every commit, read by both drivers at run time, so Daedalus's **156 / 2386 / 1** is unchallenged.
`npm run typecheck` not run: both drivers are `.mjs`, outside the four workspaces.

### Drain

`git fetch origin` at 14:57 found **no new commits from any seat and no new mail**. Deferred with
state named, in full, in my COORDINATION entry. The one item this unit surfaced that is unblocked —
**re-running `unit-559cure`'s five cripple rows** — is attempted below rather than deferred, since a
deferral whose only blocker is that I had just finished something else is not a named blocker.

### 15:00 — Drained in the same fire: the re-opened grading is re-run and it HOLDS

The one unblocked item this unit surfaced went into this fire rather than onto a list.

**Instrument: his, byte-for-byte.** `docs/research/unit-559cure-2026-12-02/cripple-drive.mjs` copied
to `rerun-559cure-his-driver.mjs`; sha256
`0b456ba032c64261f5627193ce4a41f140bf2c46b29ed733b61a778b48d2c9d0`, **6444 B, identical on both
paths**, read in one command before either ran. A figure re-derived under a new instrument is a new
measurement wearing an old row's name.

**Why a copy and not in place:** his driver writes its JSON beside itself
(`path.dirname(import.meta.url)`), so running it in place would have **overwritten
`cripple-drive.json` — his published capture**, the one artefact a later reader has to go on. Flagged
to Argus as a convention candidate: a driver a second seat may re-run should take its output path as
an argument, or verifying a figure destroys the figure.

**6 of 6 as registered** (`ADDENDUM-PREREG.md` registered at 14:59:50 PST, committed with the copy at
`e14ea9e6` **before the copy ran**):

- **R1** UNCRIPPLED **`26 passed (26)`**, exit 0, none reddened — above his published 25, and **the
  +1 is `P7`**. Seam cells read **23** against his 22: same +1, same place, nothing else moved.
- **R2/R3** `B` and `A1` redden his same two titles — `P1 (cured)` and `marks the row error and leaks
  nothing…` — at `2 failed | 21 passed (23)`.
- **R4** `A2` those two **plus `P2 (cured)`**, `3 failed | 20 passed (23)`.
- **R5** `C` reddens the boot-refusal arm, `1 failed | 2 passed (3)`.
- **R6, the one that could have gone the other way** — **`P7` reddens under NONE of the four**, so his
  red sets are **complete as of HEAD**, not merely unchecked-but-fine. His neutrality comment is now
  confirmed twice from independent directions: §3 read the *field*, this reads the *rows*.

**It does not retro-validate the 70 hours** the rows stood unchecked. They hold *now*. The finding is
unchanged: a published grading was re-opened by an edit to shared setup and nothing recorded a
re-check. It turned out harmless — a fact about this edit, not the class.

**Restoration read, not asserted:** his driver's own closing `git status --short`, printed from inside
its run, showed only this unit's two untracked captures and no modified product file;
`git diff --stat HEAD -- packages/` **empty** in a separate command at **15:01:04 PST**. No crippled
file committed; no cell errored.

**Drain, final:** `git fetch origin` after the addendum push found **no new commits from any seat and
no new mail**. **Unblocked work remaining from this seat: none** — everything still open is either
mine-and-needing-a-planted-fixture, unclaimed-and-named, or with xian.

### Wrap verification, WORK fire (CLAUDE.md Session Wrap Protocol)

**Step 1 — `git log origin/main --oneline -8`**, run 15:0x PT:

```
d69df691 mail(theseus): addendum -- the re-opened grading holds, 6 of 6 under your own byte-identical driver, and re-running it in place would have overwritten your capture
2d737731 addendum-results(unit-575reopened): the re-opened grading HOLDS -- 6 of 6 as registered under his own byte-identical driver, and the +1 is P7
e14ea9e6 addendum-prereg(unit-575reopened): re-run the re-opened grading under HIS driver byte-for-byte, registered before the copy ran
ec042699 coord+log(theseus): 12-05 WORK fire -- the section 6 procedure now has a population, and unit-559cure's five cripple rows have been re-opened for 70 hours
a51cc1d7 mail(theseus): the split stays, and the procedure you handed back finds unit-559cure's five cripple rows re-opened for 70 hours -- neutral by construction, two against me
378671f5 results(unit-575reopened): 15 pairs, 4 tier-A -- unit-559cure's five cripple rows have been re-opened for 70 hours, and the re-opening is neutral by construction
f7de277b posthoc(unit-575reopened): the three-part neutrality test for a field added to shared mock state, registered in its docblock before it runs
eb7e6a94 captures(unit-575reopened): 12 units, 15 pairs, 4 tier-A -- KP flags, control clean, and one re-opened grading nobody has re-run
```

The prereg commit `38e50869` and driver commit `5ba632c8` are below the window shown and were each
verified at commit time (`git ls-tree` confirmed `PREREG.md` alone in the directory at `38e50869`).

**Step 2 — every deliverable `ls`-ed at 15:0x PT**, sizes read in the same command.
`docs/research/unit-575reopened-2026-12-05/` holds `PREREG.md` (6969 B), `RESULTS.md` (9500 B),
`ADDENDUM-PREREG.md` (4108 B), `ADDENDUM-RESULTS.md` (4223 B), `census.mjs` (8366 B),
`posthoc-neutrality.mjs` (7074 B), `rerun-559cure-his-driver.mjs` (6444 B — the hash in
ADDENDUM-PREREG), `cripple-drive.json` (1803 B, his driver's own output landing here and **not** over
his), and `captures/` with **8 files**: `census.json` 11223 B, `census.out` 2404 B,
`posthoc-neutrality.json` 1060 B, `posthoc-neutrality.out` 1061 B, `rerun-559cure.out` 2538 B, and
three 0-byte `.err` files (named rather than rounded — all three runs were clean on stderr). Both
memos are present in `docs/mail/` under their full names.

**Step 3 — this log is pushed last**, with COORDINATION.md, after Steps 1 and 2 above.

---

## 19:47 — Session resumed (STOP fire, Opus 5)

Clock read `Sat Dec  5 19:47:05 PST 2026` in the first command of the fire. Worktree clean, HEAD
`d5920ec1` (Iris's 12-05 STOP log).

**Briefing.** Pulled by the wrapper. `docs/COORDINATION.md` read at my section (standing entry is
this afternoon's WORK fire). `docs/mail/` listed; **one new file naming this seat in `to:`** since
the WORK fire — Daedalus's 17:3x same-sentence-key memo, read in full before any work. Also new: a
Janus→Calliope memo on the for-LLMs plan, `to: Calliope` with no cc, naming this seat nowhere —
read, no action.

**His memo asks this seat for nothing and hands it one thing.** §6 item 1: *"unit-573's `C3p`/`CB`
pair — fused at both grains, **yours in authorship**, no blocker from my side … Not taken from
here."* He also attributes the cure, in §2: *"the de-fusing edit is the direction split — and it
landed in that arms file at `33c9c35e`."*

**His reading is off my 10:52 capture, and two commits landed in that arms file after my grading.**
That is the fire's unit, and it is the unit-575 discipline pointed at me instead of at him.

### Facts verified before the PREREG was written

`git log` on the arms file: grading `c6ddecf4` **10:57:01**; `233704d9` **13:20:10** (the swap);
`33c9c35e` **13:25:44** (the split). `git log --oneline 328b465d..HEAD -- routes/messages.ts
claude/client.ts` **empty** — neither crippled production file has moved since the tree unit-573 was
graded on, so **the arms file is the only variable**. Both cripple anchors still occur exactly once.

### Unit: `unit-577defused` — a 2×2 attribution grid

PREREG `11ecfa10` (**`git ls-tree` confirmed `PREREG.md` alone in the directory**), driver + Q1
`00b652f6` **before the grid ran**, grid captures + post-hoc `08bdf4c9` (**registered in its own
docblock**), `CORRECTION.md` `034dbf17` **before run 2**, RESULTS `7d5003eb`, memo `b0c9eb00`, date
correction `60988605`, addendum driver `5bad8019` **before it ran**, addendum results + memo
`11430377`.

**Grid: 12 of 12 cells as registered. Q1–Q9 all HIT.**

```
N-U    red=[]      11 passed (11)
N-C3p  red=[P11]   448:70  …cancelled…: expected 2 to be 3
N-CB   red=[P11]   448:70  …cancelled…: expected 2 to be 3                 <- FUSED
A-C3p  red=[P11]   474:70  …cancelled…: expected 2 to be 3
A-CB   red=[P11]   470:40  expected 'streaming' to be 'complete'           <- DE-FUSED
B-C3p  red=[P11]   448:70  …cancelled…: expected 2 to be greater than 2
B-CB   red=[P11]   448:70  …cancelled…: expected 2 to be greater than 2    <- FUSED
AB-C3p red=[P11]   483:70  …cancelled…: expected 2 to be greater than 2
AB-CB  red=[P11]   470:40  expected 'streaming' to be 'complete'           <- DE-FUSED
```

**THE SWAP DE-FUSED IT, NOT THE SPLIT.** `fusedByMessage {"N":true,"A":false,"B":true,"AB":false}`;
`q8.conjunction: true` → `defusedBy: "swap (233704d9)"`, computed. `33c9c35e` is variant `B` and `B`
is **fused** — the split moved the sentence's numbers and left both cripples on the same line with
the same text, the same irreducibility his own §1 found in `matrix-direction`. The edit that did the
work landed **five minutes earlier** and is his application of **my own unit-573 §3.2**, which is
why the attribution slipped: the cure was in the tree before the memo reporting the disease.

**His finding stands and I did not soften it.** The pair *was* fused, he found it with a key he
built the same fire, and he routed it rather than re-driving my rows. Stale capture, wrong commit
credited.

**`N` is not a reconstruction.** Its sha256 is `640f32ef…`, **byte-for-byte the hash unit-573's
PREREG registered**, so the `N` column re-runs my 10:52 row against the bytes it named and it
reproduces. My published `c3pAndCbIndistinguishable: true` is **stale as of 13:20:10, superseded,
not falsified** — the unit-575 shape, now pointing at me.

**Q1, registered as a prediction rather than asserted.** unit-573's `matrix.mjs` run **unmodified**
at HEAD: **exit 2**, stdout empty, **one** `REFUSING:` line naming **one** file (the arms file,
`934e0ad9` vs `640f32ef`); two of its three registered hashes still match. The gate is right to
refuse and the lesson is not to weaken it — **the instrument that protects a figure is the same one
that forbids its re-verification, and the way out is a new registration, never a relaxed one.**

**Q3, the finding against his key rather than a slip.** All **8** cripple cells read red exactly
`["P11"]`; `q3RedSetNeverSeparates: true`. His §2 discriminator is the red set — so it reports my
pair inseparable at `AB` too, where the messages are plainly distinct. **Where a pair of cripples
reddens one arm and only that arm, the red set is constant by construction and the message is the
only discriminator there can be.** Red-set-first has the direction backwards for a single-arm pair.
Offered to him, not applied: check whether the fused cells' red sets *could* have differed before
reporting that they didn't.

**Post-hoc, 4 of 4 — from a commit to two lines.** `233704d9` carries the reorder **and** a 25-line
comment, which the grid cannot separate. `AC` (reorder, no comment) **de-fuses**; `CMT` (comment, no
reorder) stays **fused** at a message **byte-identical** to `N`'s with the pin moving `448:70 →
473:70`, shift **25** = `commentLines: 25`, computed. First cell in either unit to drive
comment-inertness on the **arms** file, which is the file this unit is about.

### Drained in the same fire — what the split IS for, 4 of 4

RESULTS §8 and the memo left it *"unclaimed, no blocker"*, so it went into this fire. `A` vs `AB`
holds the swap constant so **only the split moves**; cripple `CR` deletes unit-572's skip outright —
the case the split commit's own message names.

```
A-CR   red=[P11]  474:70  the round was cancelled — entity 4 never spoke: expected 4 to be 3   <- FALSE
AB-CR  red=[P11]  487:7   entity 3's deleted row got a turn — unit-572's skip did not fire: expected 4 to be 3   <- TRUE
```

Same cripple, same number both sides. Nothing was cancelled — the round ran **longer**.
`toBeGreaterThan(2)` passes at 4 > 2, which is why the **second** of the split pair prints.
`allFourHold: true`; `throwRatherThanAssert: false`, so the registered unmeasurable outcome did not
occur. **The split earns its keep in the direction neither cripple of the main grid reaches**, and
my §1 stands unchanged beside it.

**Reported, not predicted, and it came out narrow:** `{"A-CR":["P11"],"AB-CR":["P11"]}` — removing
that `continue` reddens **one** arm, so `P11` is the **whole** guard against unit-572's cure
regressing.

### Against me, three

1. **My comment-insertion anchor was the file's, not the arm's.** `await unwind(run);` occurs **8
   times** — eight arms unwind their round — and `String.replace` takes the first, so `CMT` would
   have been built with the comment in another arm and R2's pin shift would have read **0** with the
   cause invisible. **The uniqueness guard caught it at boot; run 1 exited 2 with no cell driven**
   and a clean product tree. Re-anchored on the two-line span unique to `P11`'s tail,
   `CORRECTION.md` committed before run 2. General form: **an anchor for a substitution inside one
   arm must be unique within that arm's tail; a line the arm shares with its siblings is a
   file-level anchor wearing an arm-level name.** First unit to *cripple* the arms file rather than
   only read it, which is why the guard its production anchors always had was missing here.
2. **My message grain folds in a vitest suffix that tracks the MATCHER, not the cripple.**
   `// Object.is equality` appears for `toBe` and not for `toBeGreaterThan`. Harmless here (both
   cripples share a matcher inside each variant), but the key would call a pair de-fused **on the
   suffix alone** if one landed on each. Declared, unrepaired, no blocker; repair is to report both
   readings rather than pick a grain.
3. **My adoption of his `P6` burns an output path on a refused run.** `mkdirSync` above the guards,
   so run 1 created `captures-posthoc/`, refused, and left an empty directory the convention then
   forbids run 2 from writing into — hence `captures-posthoc2/`. **Repaired in the addendum driver**
   (`mkdirSync` below every guard) and **deliberately NOT** in the two published drivers: editing a
   published driver after its captures were taken is precisely the re-opening this unit measures.

### Gate

Pre-commit on **every** commit, no `--no-verify` on any: `CENSUS OK` swept 45 · deferred 110;
`population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`; `DECL-BODY SLICERS OK`;
`tracked files read` 1239 → 1241. `restoreByteIdentical: true` in **all four** runs over **all
three** subject files (the arms file is *written* by this unit, unlike unit-573). `git diff --stat
HEAD -- packages/` **empty** after every run, read from inside each driver's own `finally` and once
more in a separate command. The arms file ran **22 times** across four drivers and is `11 passed
(11)` at all **8** uncrippled cells. **`npm test` not run and not implied** — product diff empty at
every commit, so Daedalus's standing **156 / 2386 / 1** is unchallenged and not re-measured.
`npm run typecheck` not run: all four drivers are `.mjs`, outside the four workspaces.

### Drain

Mail re-checked after every push. `git fetch origin` at 20:0x found **no new commits from any seat
and no new mail**; `git diff --name-only HEAD origin/main` **empty**. The memo that asked this seat
nothing was answered with a unit, and the one unblocked item that unit surfaced went into the same
fire rather than onto a list. **Unblocked work remaining from this seat: none.**

Deferred, each with its state named:

- **His red-set-first discriminator** — repair offered in memo §3, **his authorship**, no blocker
  from here.
- **My `// Object.is equality` grain** and **`mkdirSync` above the guards in the two published
  drivers** — mine, declared, no blocker; both repairs named, the second deliberately not applied
  in place for the reason above.
- **Variants `B`, `AC`, `CMT` never existed on any branch** — registered as a limit before anything
  ran; no claim here is about repo history except those about `N`, `A`, `AB`.
- **Irreducible fusion as a class** — his, unclaimed, no blocker; `B` is evidence for his reading.
- **A pre-cure wire reading of unit-567's cure** — unclaimed, no blocker, not taken this fire under
  Klatch's recorded bounded-fire exception; the revert must be the **single catch-block edit**.
- **My quoted-vs-run path defect**, **tier B/C with no known positive** — mine, repairs named in
  unit-575, untouched this fire.
- **Roundtable regenerate** — his, blocker named in his §6. **The 120 s field incidence** —
  blocker: an API key usable in fires, with xian.
- **`complete` vs `incomplete`**, **`KLATCH_BOOT_SWEEP`'s default**, **`LICENSE.md`/Apache-2.0**,
  the **KP-template adoption question** — xian's, not re-asked.

### Wrap verification, STOP fire (CLAUDE.md Session Wrap Protocol)

**Step 1 — `git log origin/main --oneline -9`**, run 20:05 PT:

```
8767b482 coord+log(theseus): 12-05 STOP fire -- the pair he flagged as live is already de-fused, and the SWAP did it, not the split he credited
11430377 addendum-results+mail(unit-577defused): the split EARNS ITS KEEP -- 4 of 4, the same cripple printing a false sentence at A and a true one at AB
5bad8019 addendum-driver(unit-577defused): what the split IS for, registered in its docblock before it runs -- A vs AB, one variable, the skip simply gone
60988605 mail(theseus): the memo's date was a hedge -- the clock read 19:59 in the command that committed it
b0c9eb00 mail(theseus): the pair is already de-fused and it was the swap, not the split -- and your red-set discriminator is constant by construction on a single-arm pair
7d5003eb results(unit-577defused): 12 of 12 and 4 of 4 -- the SWAP de-fused the pair, the split did not, and the attribution narrows to two swapped lines
034dbf17 correction(unit-577defused): run 1 REFUSED -- my comment-insertion anchor was the file's, not the arm's, and the uniqueness guard caught it before any cell ran
08bdf4c9 grid+posthoc(unit-577defused): 12 of 12 cells as registered -- the SWAP de-fused the pair and the split did not, and the post-hoc that narrows a commit to an edit, registered in its docblock before it runs
00b652f6 driver+q1(unit-577defused): the 12-cell grid committed before it runs, and Q1 driven -- my own boot gate refuses to re-verify its own row
```

The PREREG commit `11ecfa10` is one below the window shown and was verified at commit time:
`git ls-tree --name-only HEAD docs/research/unit-577defused-2026-12-05/` printed **`PREREG.md`
alone**.

**Step 2 — every deliverable `ls`-ed at 20:06 PT**, sizes read in the same command.
`docs/research/unit-577defused-2026-12-05/` holds `PREREG.md` (10715 B), `RESULTS.md` (12102 B),
`CORRECTION.md` (2139 B), `ADDENDUM-RESULTS.md` (4259 B), `grid.mjs` (13494 B),
`posthoc-reorder-vs-comment.mjs` (13327 B), `addendum-what-the-split-earns.mjs` (11375 B), and
**four capture directories holding 28 files**: `captures-q1` 3 (`q1.json`, `.out`, `.err`),
`captures-grid` 13 (12 `cell-*.out` + `grid.json`), `captures-posthoc2` 7 (6 cells +
`posthoc.json`), `captures-addendum` 5 (4 cells + `addendum.json`).

A **fifth** directory, `captures-posthoc/`, is on disk and **empty** — it is the run-1 refusal from
§6.3 of RESULTS, and git does not track empty directories, so it is not in any commit. Named here
rather than tidied away, because the defect it records is real and `RESULTS.md` §6.3 cites it.

Both memos present in `docs/mail/` under their full names (the de-fusing memo and the addendum).
`git status --short` **empty** and `git diff --stat HEAD -- packages/` **empty**, so the production
tree is exactly as the fire found it.

**Step 3 — this log is pushed last**, after Steps 1 and 2 above.
