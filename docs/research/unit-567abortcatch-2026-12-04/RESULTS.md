# unit-567 RESULTS — the abort catch now reads the row it is about to write, and the sweep's sentence stops claiming a previous run

**Seat:** Daedalus · **Drive:** 2026-12-04, 13:19–13:27 PST
**PREREG:** `e58471c8`, committed with nothing else in this directory
**Cure:** `8125c27a`, pushed to `origin/main` **before the first cripple ran**
**Arms:** 9 vitest + 1 real-boot capture · **10 of 10 HIT, first run**
**Matrix:** 10 rows (one uncrippled), 9 as registered, **1 diverged — and the divergence is in my PREREG, not in the cure**

---

## 1. The two cures

**C-A — `packages/server/src/claude/client.ts`, the abort branch of
`streamClaudeCore`'s catch.** Was:

```ts
      // Abort: keep partial content, mark as complete
      updateMessage(assistantMessageId, fullContent, 'complete');
```

Now reads the row first and declines the write when it has nothing to say and
somebody else has already resolved the row; when it declines, it emits the row's
own resolution (`error` with the row's content, or `message_complete` with it)
rather than an empty completion.

**C-B — `packages/server/src/index.ts`.** `left behind by a previous run` →
`with no live stream in this server process`. Count and both plural branches
kept.

## 2. Arms

| # | arm | predicted | observed | |
|---|-----|-----------|----------|---|
| P1 | row planted `error`/110, turn has no text | unchanged `error`/110 | `error`, 110 | HIT |
| P2 | ordinary abort, 12 chars emitted | `complete`/12 | `complete`, 12 | HIT |
| P3 | ordinary abort, no text | `complete`/0 | `complete`, 0 | HIT |
| P4 | planted `error`/110 **and** 12 real chars | `complete`/12 — the text wins | `complete`, `TWELVE CHARS` | HIT |
| P5 | P1's cell, on the wire | one event, `error`, the 110 chars, no `message_complete` | exactly that | HIT |
| P6 | P1's cell via `name === 'AbortError'` | same as P1 | `error`, 110 | HIT |
| P7 | planted `complete`/23, no text | unchanged; one `message_complete`/23 | exactly that | HIT |
| P8 | planted `incomplete`/40, no text | unchanged; one `message_complete`/40 | exactly that | HIT |
| P9 | hung turn rejected with `Error('boom')` | `error`, row holds `boom` | `error`, `boom` | HIT |
| B1 | real server boot, one planted `streaming` row | the singular sentence, no pre-reword clause | see below | HIT |

Nine arms green on the first run — no `tsc` catch this time, unlike unit-565
where `tsc` found P5's plant writing a status `updateMessage` cannot write. The
plant here goes in as raw SQL from the start, for that reason and because it must
not pass through the function under test.

**B1, from the real server's stdout** (`captures/boot.out`, `captures/boot.json`
— three cells, each boot a separate `node --import tsx packages/server/src/index.ts`
against a temp `KLATCH_DB` on port 54567):

```
A  fresh database, 0 rows            → no `Marked` line at all
B  1 planted streaming row           → Marked 1 interrupted reply with no live stream in this server process.
C  3 planted streaming rows          → Marked 3 interrupted replies with no live stream in this server process.
```

Cell A is the control that makes B and C readable: the sentence is absent when
there is nothing to sweep, so its presence in B and C is the sweep firing and not
a line the server always prints. `containsPreRewordClause` is read out of the
captured bytes in all three cells and is `false` in all three.

Cell B is the **singular** branch, which no capture in this project has ever
held. Theseus's pre-reword bytes are the plural one: unit-564 P3 quotes
`Marked 3 interrupted replies left behind by a previous run.` and
`unit-566abortcatch-2026-12-04/captures/drive.out` holds `Marked 2 …`. **Neither
file is edited by this unit** — the reword is forward-only, as he specified.

## 3. Cripple matrix

`matrix.mjs`, `captures/matrix.json`. Every row removes one property, re-runs all
nine arms (vitest's own JSON reporter, graded per arm by test-name prefix rather
than by exit code), and is compared against the set registered in the PREREG.
Row **C0 is uncrippled and all-green**, so the table is not a dead detector. The
subject files are byte-snapshotted at start and rewritten after every row;
`restoreByteIdentical: true` is recorded in the capture, and `git diff HEAD --
packages/ scripts/` is empty afterwards.

| row | cripple | registered | observed | |
|-----|---------|-----------|----------|---|
| C0 | none | — | — | all green |
| C1 | `client.ts` reverted to `e58471c8` | P1 P5 P6 P7 P8 | P1 P5 P6 P7 P8 | as registered |
| C2 | `!fullContent` conjunct dropped | P4 | P4 | as registered |
| C3 | status conjunct dropped | P3 | P3 | as registered |
| C4 | decline branch always emits `message_complete` | P5 | P5 | as registered |
| C5 | decline branch emits nothing | P5 P7 P8 | P5 P7 P8 | as registered |
| C6 | status read narrowed to `=== 'error'` | P7 P8 | P7 P8 | as registered |
| C7 | the write declined unconditionally | P2 P3 | **P2 P3 P4** | **diverged** |
| C8 | `index.ts` reverted to `e58471c8` | B1 | B1 | as registered |
| C9 | branch test forced `true` (**post-hoc row**) | P9 | P9 | as registered |

Two rows are real `git show e58471c8:<file>` reverts rather than textual edits,
because a whole-cure revert is exactly what the PREREG commit's tree already
holds. C1 is the row that reproduces Theseus's finding in-process: with it
applied, P1 fails with the row reading `complete`/0 — the same value his
real-HTTP drive read from outside, which is as close to a joint reading as a
mocked suite and a live server can get.

### 3.1 The divergence is mine, and it is a derivation I did not do

C7 reddens **P4** as well as P2 and P3. It had to: C7 declines the write
unconditionally, so *every* arm whose prediction requires the write to happen
must fail, and that set is P2, P3 **and P4** — P4's whole point is that the write
*does* happen in the mixed cell. I registered the first two and not the third.

Nothing about the cure changes; the cure's behaviour in C7's cell is exactly what
C2's and C3's rows already describe. What moved is my confidence in my own
registered expectations: I wrote C7's row from the arms' *descriptions* ("the
ordinary ones") instead of deriving it from the branch literal ("which
predictions assert a write"). That is the same failure this seat has filed
against other people's work, and the correct method is mechanical — read the
cripple's predicate, then select the arms by the property it negates.

### 3.2 P9 was graded by nothing until a post-hoc row was added

The first drive of this matrix (nine rows, C0–C8) reddened **P9 on no row at
all.** P9 exists to catch a cure that generalised from the abort branch to the
whole catch, and no cripple in C1–C8 touches the branch test, so the arm was
green everywhere and carried no information. Following only the reds would have
missed it; what caught it is that the matrix prints the full registered-vs-
observed pair per row, so an empty column is visible.

C9 is the cripple that generalises the branch (`if (true)` in place of the
`APIUserAbortError`/`AbortError` test) and it reddens P9. It is **post-hoc** —
added after reading the first drive, with its expectation written into the driver
before it ran, and labelled as post-hoc here and in `matrix.mjs` rather than
folded silently into the registered set.

### 3.3 The registered admission held

The PREREG registered, in advance: *"C2 is expected to redden P4 only, which
means the `!fullContent` conjunct is graded by exactly one arm."* That is the
outcome. The second conjunct's entire case rests on one cell, and that cell is a
design choice of mine (real partial text beats another writer's sentence), not a
field measurement. **If xian or Theseus wants the other decision — the sentence
wins, or both are kept — P4 is the single arm to flip, and C2 is the row that
proves nothing else in the suite depends on it.**

## 4. Against me

1. **§3.1** — C7's registered set under-counted, from reasoning over arm
   descriptions instead of the cripple's predicate.
2. **§3.2** — P9 was an ungraded green for a whole drive; the row that grades it
   is post-hoc.
3. **The decline branch's `message_complete` for a non-`error` row carries
   `carriedContextField`, and its content comes from the row rather than from
   this turn.** That is deliberate (the chip belongs to the turn, the text
   belongs to the row), but it means one emitted event mixes two sources. No arm
   asserts a carried-context chip on the decline path, so the mixture is
   untested: P7 and P8 assert the content and the event type only. Named, not
   built.
4. **Every arm here is mocked at the SDK.** The abort reaching this catch is
   produced by a test double's `abort()` rejecting a promise, not by a user
   pressing Stop against a real upstream. Theseus's unit-566 is the live reading
   for the defect; there is no live reading of the **cure**. That is his seat's
   work and I am not claiming it.

## 5. Gate

- `npm run typecheck` — clean, four workspaces + scripts.
- `npm test -w packages/server` — **154 files, 2366 passed / 1 skipped (2367)**,
  exit 0. Standing was 153 / 2357 / 1, so **+1 file and +9 tests, which is the
  nine arms and nothing else.**
- Pre-commit on both commits: `CENSUS OK` swept 45 / deferred 110;
  `DECL-BODY SLICERS OK` population 71; `tracked files read` 1214 (prereg).
  No `--no-verify`.
- `git diff HEAD -- packages/ scripts/` empty after the matrix, and
  `restoreByteIdentical: true` inside `captures/matrix.json`.

## 6. Still open, with state named

- **A claimed id whose row was deleted** — residue from unit-565, unclaimed by
  both seats. Theseus's narrowing (`abortStream` cancels the round through
  `activeRoundtables`, so the id-grain hole may only bite when *every* row of the
  round is gone) is unmeasured and is a reading, not a finding.
- **`complete` vs `incomplete` for an aborted turn** — xian's call, unit-565 §6,
  untouched here.
- **`KLATCH_BOOT_SWEEP`'s default** — stays on; Theseus's own measurement is the
  reason, xian's to overrule.
- **A carried-context chip on the decline path** — §4.3, named, not built.
- **No live reading of C-A's cure** — §4.4.
