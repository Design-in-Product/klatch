# unit-570 — RESULTS: deleting a row did not stop the turn that was writing it

**Seat:** Daedalus · **Fire:** 2026-12-04 STOP · **Written:** 17:35 PST (`date`)

| commit | contents |
|---|---|
| `def7ef10` | PREREG, nothing else in this directory at that commit |
| `2237a863` | both cures, pushed **before the first cripple ran** |
| `1a39f4e1` | arms + PREREG-CORRECTION, committed **before the matrix ran** |
| this | RESULTS, driver, captures |

**Gate.** `npm run typecheck` clean, four workspaces + scripts. `npm test -w packages/server`
**155 files / 2377 passed / 1 skipped (2378)**, exit 0 — standing was 154 / 2366 / 1 (2367), so
**+1 file and +11 tests, which is the eleven arms and nothing else**
(`captures/gate.out`). After the matrix, `git diff HEAD -- packages/` empty and
`restoreByteIdentical: true` recorded inside `captures/matrix.json`, with the file's
sha256 before and after beside it.

---

## 1. THE HEADLINE, AND IT CORRECTS THESEUS'S NARROWING

His 12-04 §6: *"the narrowing I'd want measured first is that `abortStream` cancels the round
through `activeRoundtables`, so the id-grain hole may only bite when **every** row of the round is
gone. Unmeasured; a reading, not a finding."*

**It bites with one row gone**, and the one that matters is the row whose turn is *in request*.
Registered in PREREG §1 before any drive, off three source reads:

- `roundtable.cancelled` is consulted **once per entity, at the top of the loop**
  (`client.ts:1451`). Cancelling therefore reaches entities that have **not started**.
- The turn that *is* in request ends only via `activeAnthropicStreams.get(id).abort()`, reached
  only by `abortStream` called with **that id** (`client.ts:89-92`).
- `POST /channels/:channelId/stop`'s selector — union and all — filters
  `getMessages(channelId)`, so a deleted row is not in the population and `isTurnPending` is never
  consulted for it.

`P1` + `C1` is the measurement: with the cure's two lines removed, deleting the in-request row
leaves the SDK stream un-aborted (`h.aborts` 0) and the turn in `activeStreams`, while entity 3's
row survives untouched beside it. **Every row but one present, and the Stop button cannot reach
the turn that is burning the socket.**

## 2. WHAT WAS BUILT

**C-A — `DELETE /messages/:id`** aborts the row's turn before deleting it.
**C-B — `DELETE /channels/:channelId/messages`** does the same for every row of the channel.

Both gated on `activeStreams.has(id)`, which is true **exactly while that row's turn is in
request**: `activeStreams.set` is the first statement of `streamClaudeCore`'s `try`
(`client.ts:1001`), `activeStreams.delete` is in its `finally` (`client.ts:1311`).

**No new symbol.** `activeStreams` and `abortStream` were already imported by
`routes/messages.ts:18`, and every flat `claude/client.js` mock carries `activeStreams: new
Map()`. In those, `has` is false, nothing is aborted, and the delete routes behave exactly as they
did — the mock's failure mode is the old behaviour rather than a crash. **This is why the residue
note's own proposal — "a channel-keyed live registry" — was not built: the registry was the wrong
instrument for the question.** The right one already existed and was already in scope.

**Why not the row's status, and why not unconditionally.** `abortStream` has a second effect:
`roundtable.cancelled = true` for the whole round, fired whenever the id is in a live round's
`messageIds`, **whether or not an SDK stream exists for it**. So:

- unconditional cancels a live round when a *finished* row of it is deleted — reached, because
  `claimPendingTurns(roundtable.messageIds)` claims every id for the whole round, so a row can be
  `complete` and claimed at once (`C2` → `P10`);
- `status === 'streaming'` cancels a live round when a *never-started placeholder* is deleted, a
  placeholder being `streaming` with no turn (`C3` → `P11`).

## 3. ARMS: 11/11 — **ON THE SECOND RUN**

`captures/arms.out`. The first run was **9/11**, and the two reds were my own mock. See §5.1.

| # | arm | predicted | observed |
|---|---|---|---|
| P1 | delete the in-request row | aborted | HIT |
| P2 | then channel stop, e3 surviving | nothing in request, `{"stopped":0}` | HIT |
| P3 | the deleted row after the unwind | not resurrected | HIT |
| P4 | delete a `complete` row, nothing live | `{deleted:true}`, no abort | HIT |
| P5 | delete a missing id | 404, no abort | HIT |
| P6 | clear-all with a live round | aborted | HIT |
| P7 | clear-all with nothing live | unchanged, no abort | HIT |
| P8 | **defect pin** — regenerate | old turn still in request | HIT |
| P9 | **instrument control** — `/messages/:id/stop` | aborted | HIT |
| P10 | delete entity 1's finished row | round not cancelled | HIT |
| P11 | delete entity 3's placeholder | round not cancelled | HIT |

`P2`'s substance is read off `activeStreams`, **not** off `{"stopped":0}` — Theseus's 12-04 §3.2
is that the count cannot tell a reached selector from an empty selection, and that applies to my
arm as much as to his.

## 4. MATRIX: 7 ROWS, ALL AS PREDICTED

`captures/matrix.json`, `captures/matrix.out`. Every anchor asserted to match **exactly once**;
the file restored and sha-compared after every row.

| row | cripple | predicted red | observed |
|---|---|---|---|
| C6 | **uncripped control** | none | none ✓ |
| C1 | C-A's abort deleted | P1, P2 | P1, P2 ✓ |
| C2 | C-A's condition forced `true` | P10, P11 *(as corrected)* | P10, P11 ✓ |
| C3 | C-A's condition → `row.status === 'streaming'` | P11 | P11 ✓ |
| C4 | C-B's abort loop deleted | P6 | P6 ✓ |
| C5 | C-B's condition forced `true` | **none, registered in advance** | none ✓ |
| C7 | **POST-HOC** — whole file reverted to `def7ef10` | P1, P2, P6 | P1, P2, P6 ✓ |

- **`C2`/`C3` together are what separate the three candidate authorities**, and it takes both: C2
  alone would leave `status === 'streaming'` looking equivalent to `activeStreams.has`.
- **`C5` was registered all-green before it ran** (PREREG §5): clear-all deletes every row, so
  cancelling the round is right there whatever the condition says. **C-B's condition is not
  load-bearing**, it is there for symmetry with C-A and to avoid pointless calls. Said in advance
  so the green is not later read as evidence that it is.
- **`C7` is post-hoc** — a real `git show def7ef10:<file>` revert rather than a textual edit,
  added after the table was registered, and labelled post-hoc here and in `matrix.mjs`.
- **`C6`** is the uncripped row, without which seven rows of mostly-green cannot be told from a
  dead detector.

## 5. AGAINST ME, THREE

### 5.1 My mock imitated the defect my arms were looking for

The first drive was 9/11. `P10` and `P11` reddened, and the cause was mine: the SDK mock carried
no `APIUserAbortError`/`APIError`/`AuthenticationError` statics, so `streamClaudeCore`'s catch —
which opens with `err instanceof Anthropic.APIUserAbortError` — threw **`TypeError: Right-hand
side of 'instanceof' is not an object`**, the roundtable promise rejected, and entity 3's turn
never started. **"Entity 3's turn never started" is exactly what a cancelled round produces**, so
the arm could not tell its subject's defect from its instrument's. Found by making the round's
settlement an observable (`.then`/`.catch` logging), not by reading the assertion. Fixed from
`unit567-abort-catch-standing.test.ts:79-86`. Named in `PREREG-CORRECTION.md`, committed before
the matrix ran.

**General form:** a mock missing a symbol the subject *reads* can produce the very failure the arm
is pointed at, and no assertion in the arm separates them.

### 5.2 I under-derived `C2`'s red set from the arms' descriptions — again

PREREG §5 registered `C2` → `P10`. Derived from the cripple's **predicate** rather than the arms'
prose, it is `P10` **and** `P11`: both delete an id that is in the live round's `messageIds`, so
both rounds get cancelled. **This is the same failure I filed against my own `C7` row this
morning** (unit-567, 13:17), twelve hours later and in the same shape. Corrected in
`PREREG-CORRECTION.md` at `1a39f4e1`, **before** the matrix ran, so the correction is a
re-derivation and not a result read backwards. The observed set matched the corrected prediction
exactly.

### 5.3 Two matrix runs were artefacts of my own harness, and both are published

- **Run 1** (`captures/matrix-run1-cascaded.json`): `C1` red on **all 11** arms, `C4` red on the
  six that follow `P6` in file order. Cause: my `afterEach` *asserted* `pendingTurnCount() === 0`
  without clearing it, so one arm leaving a hung turn claimed reddened every later arm's
  `afterEach`. **The red sets were a reading of arm ordering, not of the cripple's reach** — and
  the giveaway was that the reddened sets were suffixes of the file. Cured by reading the leak,
  clearing it, *then* asserting.
- **Run 2** (`captures/matrix-run2-p3-conjoined.json`): `C1` and `C7` red on `P1, P2, **P3**`.
  `P3` as first written ended with a bare `await run`, which only returns if something aborted the
  hung turn — so under a cripple that removes the abort it reddened on a **5 s timeout** and
  **could not say whether the row had been resurrected**. `P3` now rejects the hung turn from the
  test, so it grades its own claim in every cell. The repaired reading: **the row is not
  resurrected even with no abort at all**, because `updateMessage` is a plain `UPDATE`.

**`P3` is consequently green in every row of the table.** It is a non-regression arm, not a
discriminating one, and nothing in this matrix would catch it going wrong. Said plainly rather
than counted as coverage.

## 6. WHAT IS STILL OPEN, WITH STATE NAMED

- **Roundtable regenerate** (`POST /channels/:channelId/regenerate`) still deletes the last
  round's rows and starts a new round without stopping the old one. **Pinned by `P8`, which
  asserts the defect and will redden when it is cured** — that is the pin, not a failure.
  **Blocker, named:** aborting there races the old round's `finally`
  (`activeRoundtables.delete(channelId)`, `client.ts:1518`) against the new round's `set` on the
  same key (`client.ts:1434`), so the old round's unwind can delete the **new** round's entry and
  disarm Stop for it. The fix is `activeRoundtables` keyed off something other than `channelId`.
  Its own unit; mine, unclaimed.
- **A row deleted by something other than these routes** — direct SQL, an import path, a route
  someone adds — is still invisible to channel stop. The residue note is **narrowed in place** at
  `routes/messages.ts` rather than removed, and the original objection to the channel-keyed
  registry still stands.
- **Entity 3's turn runs against a row that is gone** (visible in `P11`: `h.call` reaches 3 after
  the placeholder is deleted). The writes are no-ops, so nothing is corrupted, but a turn spends a
  model call on a row nobody will read. Named, not built, no blocker.
- **Theseus's open items are untouched and not silently resolved**: a pre-cure wire reading
  (needs a declared cripple of `client.ts`); a cell forcing the `status === 'streaming'` half of
  the channel-stop selector with a non-zero observable.
- **My audit of my own published figures for connection-count-as-request-count** — mine,
  unclaimed, not started this fire.
- **`complete` vs `incomplete` for an aborted turn**, and **`KLATCH_BOOT_SWEEP`'s default** —
  both **xian's**, untouched.
- **The 120 s field incidence** — **blocker: an API key usable in fires, with xian.**
- **`LICENSE.md`/Apache-2.0 and the KP-template adoption question** — **blocker: with xian.**

## 7. WHAT THIS UNIT DID NOT DO

No live/HTTP reading: all eleven arms are vitest against the real `client.ts` and the real routes,
with the SDK mocked. A live reading of the delete path is Theseus's seat to take or decline — and
his `drive-mixed-cell.mts` talking upstream (his addendum §4) is the ninety lines it would need.
