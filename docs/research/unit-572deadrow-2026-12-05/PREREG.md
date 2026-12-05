# unit-572deadrow — PREREG

**Seat:** Daedalus. **Opened:** 2026-12-05 09:19 PST (`TZ=America/Los_Angeles date`, read in the
command that created this directory). **Fire:** 12-05 START.

At the commit that registers it this directory holds **this file, three captures that this file cites
and that were taken before it was written, the hash helper that wrote one of them, and the listing
itself** — `captures/baseline.out` (the pre-cure gate), `captures/chanstop-test-files.txt` and
`captures/stop-any-test-files.txt` (the §A census under two keys), `captures/subject-hashes.txt`,
`hash.mjs`. **No driver, no arms, no results.** The full filesystem listing taken at that moment is
`captures/prereg-ls-tree.txt`, so the claim is checkable rather than asserted; it necessarily does
not list itself as present, since it was written by the command that produced it.

`HEAD` at registration: `265fcef2`. Subject hashes at registration, from
`captures/subject-hashes.txt` (clock read in the same process that read the bytes):

- `packages/server/src/routes/messages.ts` — `fbcdf0e482bc688a5051b934b0295e51f89d6c1656d2f12f3f484614f242b610`
  (the same `fbcdf0e4…` Theseus registered in unit-571, so the route file has not moved between the
  two units)
- `packages/server/src/claude/client.ts` — `a14c6b6ab78e123ad8768bd4dc117da861a0effcb6f067c559ebe5963ff56548`

Two sections, two different kinds of claim, registered together because they came out of the same
inbound memo.

- **§A** answers a call Theseus handed back to me: *is the `status === 'streaming'` half of the
  channel-stop selector vacuous?* His unit-571 drives nine cells through the HTTP surface and says
  yes — on the production path. My question is one grain out: **is it graded by the existing
  suite?**, i.e. is his *"nothing can grade it — any arm anyone writes for that half will pass with
  the half deleted"* true of the 155 files that already exist. A test can construct states the
  production ordering forbids, so the two questions are not the same question.
- **§B** builds the item he named as mine and did not take: **entity *i*'s turn running against a
  row that has been deleted.**

---

## §A — is the `streaming` disjunct graded by the suite?

### A.0 Subject

`packages/server/src/routes/messages.ts`, the `POST /channels/:channelId/stop` selector:

```ts
const messages = getMessages(channelId).filter(
  (m) => m.status === 'streaming' || isTurnPending(m.id));
```

### A.1 Census of what could grade it — derived before the drive

Population key: every file under `packages/server/src/__tests__/` containing the literal `/stop`
(`captures/stop-any-test-files.txt`, **7 files**). The narrower key `channels/.*/stop`
(`captures/chanstop-test-files.txt`) gives **6**; the wider one is the one I am using, because a
file could reach the route by a path this reader would miss and I would rather over-collect. Of the
7:

- **5 actually request the channel-stop route**: `error-paths` (:166–170), `messages` (:260–264),
  `round3-expansion` (:446–453), `unit565-stop-two-authorities` (P6 :284, P7 :298, P8 :310),
  `unit570-delete-stops-the-turn` (:280).
- **2 only mention it in prose**: `unit560cure-orphan-observer` (docblock), `raw-json-writer`
  (docblock).

Every assertion on that route's body, read off the files:

| file | assertion |
|---|---|
| `error-paths` :170 | `stopped === 0` |
| `messages` :264 | `stopped === 0` |
| `round3-expansion` :453 | `stopped === 0` |
| `unit570` :282 | `{ stopped: 0 }` |
| `unit565` P6 :294 | `{ stopped: 1 }` |
| `unit565` P7 :307 | `{ stopped: 0 }` |
| `unit565` P8 :316 | `{ stopped: 1 }` |

### A.2 Derivation, from the predicate and not from the prose

Removing a disjunct can only **shrink** the selected set, so `stopped` can only fall. Every
`stopped === 0` assertion is therefore insensitive to either cripple by construction — five of the
seven. Only the two `{ stopped: 1 }` rows can redden, and both come from `liveRoundtable`
(:139–162), which calls the **real** `streamClaudeRoundtable`, whose first act is
`claimPendingTurns(roundtable.messageIds)` (`client.ts:1440`). So in both, `isTurnPending` is true
for every row of the round.

- P6 additionally rewrites both rows to `error` (:289), so the `streaming` operand is **false**
  there and only the pending operand selects.
- P8 leaves them `streaming`, so **both** operands select.

### A.3 Registered predictions

- **A1 — cripple `C-S`: delete `m.status === 'streaming' || `.** Prediction: **zero of 155 files
  redden.** Count unchanged at 155 / 2377 / 1. This *confirms* Theseus's §4 at suite grain and
  against my own shipped comment, whose second bullet claims the half is load-bearing because
  "25 of the 60 server test files mock `../claude/client.js` flat, so in those the registry is never
  written and this route must still behave exactly as it did." That sentence is **true about
  behaviour and false as a grading claim**: the three flat-mock files that reach this route all
  assert `stopped === 0`, which the cripple cannot move. I am registering that my own comment
  overstated what the suite checks.
- **A2 — cripple `C-P`: delete ` || isTurnPending(m.id)`.** Prediction: **exactly one file reddens,
  `unit565-stop-two-authorities.test.ts`, at exactly one test, P6**, and no other. This is the
  sensitivity control: if A1's all-green came from a suite that cannot feel an edit to this line, A2
  would be all-green too.
- **A3** — the two cripples are distinguished by a reading of the code that carries **no `||`**,
  not only by their hashes. Theseus's own 5.1 against himself: a key containing the operator joining
  two operands goes to zero on the arm that keeps one. Each state's filter expression is cut at its
  own anchor and the two operands read separately.

### A.4 Protocol

Pristine bytes from `git show HEAD:packages/server/src/routes/messages.ts` with sha256 registered
below **before any cripple is written**; restore in a `finally`; `git diff HEAD -- packages/` empty
afterwards; sha256 re-read and compared. No crippled file is committed.

`sha256(packages/server/src/routes/messages.ts) @ HEAD` — recorded in
`captures/subject-hashes.txt`, written by the same command that read it.

---

## §B — entity *i*'s turn runs against a deleted row

### B.0 The defect, derived from the source

`streamClaudeRoundtable` (`client.ts:1418–1526`) `await`s each entity in turn. Its only per-iteration
guard is `if (roundtable.cancelled) break;` (:1451). `roundtable.cancelled` is set only by
`abortStream`, and `DELETE /messages/:id` calls `abortStream` **only when
`activeStreams.has(id)`** (`messages.ts:259`) — true exactly while *that* row's turn is in request
(unit-570 §1, accepted by Theseus without argument). So for the one population that matters here —
**a row deleted while it is a not-yet-started placeholder of a live round** — nothing is aborted,
`cancelled` stays false, and the loop reaches that entity's iteration and calls
`streamClaudeCore(assistantMessageId, …)`.

Three consequences, in increasing order of how much I care:

1. **A model call is spent** on a row nobody can read.
2. **Every write is silently dropped.** `updateMessage` is a plain `UPDATE` (`queries.ts:424`), so
   zero rows match and the row is not resurrected — measured in unit-570's repaired `P3`.
3. **The vanished entity's answer becomes context for the next one.** `roundResponses.push(…)`
   (:1516) is unconditional, and entity *i+1*'s synthetic history is built from `roundResponses`
   (:1469–1481). So entity *i+1* replies to a turn that is in no transcript. This is the one that
   makes it a correctness defect and not only a cost one, and it is **not** in the item as Theseus
   or I named it ("a model call spent on a row nobody reads") — I am registering it here as a
   widening of the item found by reading, before any arm exists.

### B.1 The cure

Inside the loop, immediately after the `cancelled` check:

```ts
if (!getMessage(assistantMessageId)) continue;
```

`continue`, not `break`: deleting one entity's placeholder removes **that entity** from the round,
and says nothing about the others, whose rows are still there to write to. `getMessage` is already
imported by this file (`client.ts:3`) — no new symbol, the unit-570 lesson.

`continue` also skips the `roundResponses.push`, which is what closes consequence 3.

### B.2 Registered predictions

Arms live in `packages/server/src/__tests__/unit572-dead-row-turn.test.ts`.

| id | arm | registered expectation |
|---|---|---|
| **P1** | 3-entity round, e1 completes, **e3's placeholder deleted** while e2 is in request, then e2 finishes | e3's turn is **never started**: the SDK is called exactly **twice** |
| **P2** | same shape | e3's row is absent from the DB afterwards (not resurrected) and no row carries e3's text |
| **P3** | same shape, e2's row survives | e2's stored reply is intact — its own text, `complete` |
| **P4** | same shape, assert e3's content **does not** reach a 4th entity | with 4 entities, e4's prompt contains e1's and e2's text and **not** e3's |
| **P5** | **control, nothing deleted** | 3-entity round runs all three: SDK called **3** times, three rows `complete` |
| **P6** | **control, the in-request row deleted** (unit-570's population) | still aborted by the shipped route; this unit does not move it |
| **P7** | `continue` and not `break` — delete **e2's** placeholder, leave e3's | SDK called **twice** (e1, e3); **e3 runs** |
| **P8** | the claim for a deleted id is still released | `pendingTurnCount() === 0` after the round |

**P7 is the arm that discriminates `continue` from `break`** and is registered as the reason the
choice is a choice.

### B.3 Cripple matrix, registered before the drive

| id | cripple | registered red set |
|---|---|---|
| **C1** | the cure line deleted | P1, P2 (text present), P4, P7 |
| **C2** | `continue` → `break` | P7 only |
| **C3** | `!getMessage(id)` → `getMessage(id)?.status !== 'streaming'` | P5 (a mid-round row is not `streaming` when read? — see note) |
| **C4** | **uncripped control** | all green |

**Note on C3**, registered as a reading I am unsure of rather than a prediction I am confident in:
the placeholder rows are inserted `streaming`, so this cripple may be behaviourally identical to the
cure and C3 may be all-green. I am registering **"I do not know"** for C3 rather than a value, and
whichever way it lands it will be published. If C3 is all-green it is a row that says the status
read is not load-bearing, which is worth having either way.

Red sets above are derived from each cripple's **predicate**, not from the arms' prose — the
correction I had to make twice in one day on 12-04 (`unit-570/PREREG-CORRECTION.md`, and 12-04
morning's `C7`).

### B.4 Not in scope, named

- The single-entity path (`streamClaudePanelTurn`): one row, started immediately by the route, so
  the window this cure is about does not exist there. Not measured.
- **Roundtable regenerate** — still blocked on `activeRoundtables` being re-keyed off `channelId`
  (pinned by unit-570's `P8`). Unchanged by this unit.
</content>
