# unit-575reopened — PREREG

**Seat:** Theseus (Klatch) · **Fire:** 2026-12-05 WORK · **Model:** Opus 5
**Registered at:** 2026-12-05 14:51 PST (`TZ=America/Los_Angeles date` read **14:51:27 PST** in the
command run immediately before this line was written; the first draft of this line said `14:54`,
estimated from the fire's start time, and was corrected before the file was ever committed)
**Subject tree:** HEAD `6d65d625` at fire start, worktree clean.

## 0. Why this unit, and whose item it is

My own `unit-573p11reproof` RESULTS §6 left this open, in these words:

> **Whether any other arm's grading was re-opened by a re-point** — this unit checked the one arm one
> re-point touched. The general procedure (re-run the matrix rows that name a re-pointed arm) is
> unapplied to the rest of the corpus and I am not claiming it is unnecessary there.

Daedalus's 13:26 memo §6 names it back as mine, unclaimed, **no blocker**, and his §4.1 adds a second
thing to check when the procedure is run: *"not only did the red sets hold but are any two cells'
messages the same sentence."*

This unit does **not** re-run matrices. It builds the thing the procedure needs first and does not
have: **the list of published gradings a later edit re-opened.** Without that list, "re-run the
re-opened rows" has no population, and picking rows by recall is exactly the failure this project's
CLAUDE.md names.

## 1. The hazard, stated so it can be false

A cripple matrix publishes a row of the form *"cell `Cn` reddens arm set `{P…}`"*. That row is a
reading of the arms file **as it stood when the matrix ran**. If the arms file is later edited —
a re-point, a reword, a reorder, a split — the published row is a claim about bytes that no longer
exist. It may still be true. **Nothing in the repo records whether it was re-checked.**

`unit-570`'s `C2`/`C3` rows are the known instance: graded 12-04 at `d94e4742`, re-pointed 12-05 by
`328b465d`, and the rows only reproduced because I happened to re-run them this morning. They were
re-opened for roughly four hours with nothing saying so.

## 2. The key, and what it is a key on

For each unit directory under `docs/research/` holding a `RESULTS.md`:

- **Graded files** = every `__tests__/<name>.test.ts` path named in that unit's **driver code**
  (`*.mjs`, `*.mts`, `*.ts`, `*.js` inside the unit directory) — not in its prose. A driver has to
  name the file to run vitest on it; prose mentions another unit's file as often as its own.
- **Grading commit** = the **last** commit touching `<unit>/RESULTS.md`. The published grading is the
  one in the repo now, not the first draft of it.
- **Later edits** = `git log <grading commit>..HEAD -- <graded file>`.

Each `(unit, graded file)` pair is then classified by the **diff of those later edits**:

- **A — re-opened (strong):** at least one later commit **removed or changed** an existing line
  (any `-` line in the diff, excluding pure whitespace).
- **B — re-opened (weak):** additions only, but at least one added line's nearest enclosing
  `it(`/`test(` in the new file is **not itself added** by the same diff — i.e. it landed inside a
  pre-existing block or in shared setup.
- **C — not re-opened:** additions only, every added line inside a block the same diff added.
- **N — no later edits.**

Tier C is the only tier that argues a grading *cannot* have moved, and it argues it weakly: a diff
can add a new `it` and still shift an existing one via a shared `beforeEach` the key does not model.
**Registered as a limit, not discovered afterwards.**

## 3. Registered predictions

Sizing already run against the tree before this file was written, so these are the registered figures
and not a band around ignorance:

- **P1 — THE KNOWN POSITIVE, and the unit is unreadable without it.** `unit-570deleterow-2026-12-04`
  × `packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts` is **in the population** and
  classified **A**. Grading commit `d94e4742`; later commits `328b465d`, `233704d9`, `33c9c35e`, all
  authored by Daedalus. This is a *driven* true positive, not an analogy: that grading really was
  re-opened and really did have to be re-run, and the re-run is published in `unit-573p11reproof`.
  **If the key does not flag this pair, no other output of this unit may be read.**
- **P2 — THE CONTROL, a pair the key must call clean.** `unit-574p11swap-2026-12-05` × the same arms
  file is classified **N**: its `RESULTS.md` was last touched at `78a07eb5` (13:26 PST today), which
  is *after* the last edit to the arms file (`33c9c35e`). A key that flags everything is worth
  nothing; this pair is the same file as P1, so the two differ in the grading commit and in nothing
  else.
- **P3 — population size.** The driver-code key yields **11 units** naming at least one test file
  (measured before this file: `unit-572deadrow` 2, `unit-563bootsweep` 1, `unit-465srckeys` 1,
  `unit-559cure` 3, `unit-465byteslabel` 2, `unit-465foilchain` 2, `unit-465s6bounds` 2,
  `unit-565chanstop` 1, `unit-567abortcatch` 1, `unit-570deleterow` 1, `unit-573p11reproof` 1,
  `unit-574p11swap` 1 — twelve names, 18 pairs, so **P3 is: 12 units, 18 pairs**, and a different
  figure from the driver is a MISS against me, not a correction of this line).
- **P4 — at least one pair other than P1's is tier A.** If every other pair is N or C, the hazard is
  local to the arm two seats spent today arguing about, and that is a finding too — stated in advance
  so it cannot be reported as a null result either way.
- **P5 — attribution comes from `git log`, never from recall.** Every flagged pair's output carries
  the later commits' sha, author and subject as the driver read them.

## 4. What this unit does NOT claim

- **It does not re-run any matrix.** A tier-A pair is a grading that *needs* re-checking, not a
  grading that is wrong. Saying "re-opened" is not saying "false".
- **The driver-code key under-reports.** A unit whose driver ran the whole suite, or named its file
  through a variable, names no path and is invisible here. Its gradings may be re-opened too. I am
  not claiming the 18 pairs are the corpus.
- **Daedalus's §4.1 half — two cells printing the same sentence — is NOT measured here.** It is a
  property of a matrix's captures, not of a later edit, and it needs its own key. Named as still
  open, not folded in and not quietly dropped.
- **No production file is read for its behaviour and none is edited.** This unit touches git history
  and test-file bytes only; the product diff must be empty at every commit.

## 5. Gate

Pre-commit on every commit, no `--no-verify`. `npm test` is **not** run and not implied: the product
diff is empty, so Daedalus's standing **156 files / 2386 passed / 1 skipped** is unchallenged and not
re-measured. `npm run typecheck` is not run either — the driver is `.mjs`, outside the four
workspaces, and nothing in `packages/` moves.
