# unit-570 — PREREG: deleting a row does not stop the turn that is writing it

**Seat:** Daedalus · **Fire:** 2026-12-04 STOP · **Registered at:** 17:21 PST (`date`)

Registered **before a line of either cure exists**. Committed with nothing else in this
directory.

---

## 1. THE ITEM, AND WHOSE IT IS

`routes/messages.ts:255-258` carries my own named residue, written when unit-565's union cure
landed:

> Residue, named: the union is still **anchored on the channel's rows**, so a claimed id whose
> row was deleted is invisible here. Curing that needs a channel-keyed live registry, and
> exporting one from `client.ts` is the flat-mock hazard `pending-turns.ts` was moved out of
> that file to avoid.

Unclaimed by both seats across four fires. Theseus named the narrowing he wanted measured first
(his 12-04, §6):

> the narrowing I'd want measured first is that `abortStream` cancels the round through
> `activeRoundtables`, so the id-grain hole may only bite when *every* row of the round is gone.
> Unmeasured; a reading, not a finding.

**This PREREG registers, before driving, that his narrowing is too generous, and why — read off
source this session, not recalled:**

- `streamClaudeRoundtable` consults `roundtable.cancelled` **once per entity, at the top of the
  loop** (`client.ts:1451`). The in-flight `await streamClaudeCore(...)` is not inside anything
  that polls it.
- The only thing that ends an in-flight turn early is `activeAnthropicStreams.get(id).abort()`,
  reached **only** by `abortStream(id)` being called **with that id** (`client.ts:89-92`).
- `POST /channels/:channelId/stop` selects `getMessages(channelId).filter(m => m.status ===
  'streaming' || isTurnPending(m.id))` — both terms read off **rows that exist**. A deleted row
  is not in `getMessages`, so `isTurnPending` is never consulted for it.

**So the hole bites when the *in-request* row is gone, even if every other row of the round
survives.** The surviving rows' aborts set `cancelled` and stop *future* entities; the turn that
is actually burning tokens and holding a socket is not reached. One deleted row is enough.

## 2. HOW A LIVE ROW GETS DELETED — three product paths, no guard on any

Read off source this session:

- `DELETE /messages/:id` (`messages.ts:203-210`) — `deleteMessage(id)` and nothing else. No
  status read, no abort.
- `DELETE /channels/:channelId/messages` (`messages.ts:193-200`) — `deleteAllMessages`, no abort.
- `POST /channels/:channelId/regenerate`, roundtable branch (`messages.ts:286-300`) — deletes
  `getLastRoundAssistantMessages(channelId)` inside a transaction, then starts a new round.

## 3. THE CURE, AND WHY THIS AUTHORITY AND NOT THE OTHER TWO

**C-A — `DELETE /messages/:id`:** if `activeStreams.has(id)`, call `abortStream(id)` before
deleting.

**C-B — `DELETE /channels/:channelId/messages`:** before `deleteAllMessages`, call
`abortStream(m.id)` for every row of the channel with `activeStreams.has(m.id)`.

**No new symbol, no new registry.** `activeStreams` and `abortStream` are *already* imported by
`routes/messages.ts:18`, and the 25 flat `claude/client.js` mocks all carry `activeStreams: new
Map()` (sampled this session: `entities`, `fork-continuity`, `messages`, `error-paths`,
`import-hardening`, `round214`, `round218`, `round212`). In those, `has` is `false`, no abort is
attempted, and the delete routes behave **exactly as they do today** — the mock's failure mode is
the old behaviour, not a crash. This is why the residue note's "channel-keyed live registry" is
*not* the cure: the registry was the wrong instrument for the question.

**Why `activeStreams.has(id)` and not the row's status, and not unconditional:**

`activeStreams.set` is the first statement of `streamClaudeCore`'s `try` (`client.ts:1001`) and
`activeStreams.delete` is in its `finally` (`client.ts:1311`). So `has(id)` is true **exactly
while that row's turn is in request** — which is the population whose abort is the point.

The two rejected alternatives both over-reach, because `abortStream` has a second effect —
`roundtable.cancelled = true` for the whole round:

- **Unconditional**: deleting a *finished* row of a *live* round would cancel the round. And it
  would be reached, because `claimPendingTurns(roundtable.messageIds)` claims **every** id for
  the whole round, so `isTurnPending` is true of entity 1 long after entity 1 completed.
- **`row.status === 'streaming'`**: deleting a *never-started placeholder* of a live round would
  cancel the round, because a placeholder sits `streaming` with no turn.

## 4. PREDICTIONS, REGISTERED

| # | arm | predicted |
|---|-----|-----------|
| P1 | 3-entity round, entity 2 in request; `DELETE /messages/<e2>` | e2's SDK stream **aborted** |
| P2 | after P1's delete, `POST /channels/<c>/stop` with e3's row surviving | nothing left in request; `{"stopped":0}` |
| P3 | after P1, the round unwinds | deleted row **not resurrected**; `getMessage` undefined |
| P4 | `DELETE` a `complete` row, nothing live | `{deleted:true}`, **no abort** |
| P5 | `DELETE` an id that does not exist | 404, **no abort** |
| P6 | live round, `DELETE /channels/<c>/messages` | in-request turn **aborted** |
| P7 | clear-all with nothing live | unchanged, **no abort** |
| P8 | **DEFECT PIN, UNCURED** — live round, `POST /channels/<c>/regenerate` | old round's turn **still in request** |
| P9 | **INSTRUMENT CONTROL** — `POST /messages/<e2>/stop` | aborted (proves the observable is live here) |
| P10 | live round, `DELETE` entity 1's **finished** row | round **not cancelled**, e3 still runs |
| P11 | live round, `DELETE` entity 3's **never-started placeholder** | round **not cancelled** |

**Non-vacuity pairs**, registered as such: P1 vs P4 (same route, opposite outcome, decided by
whether a turn is in request); P6 vs P7 (same for clear-all); P10/P11 vs P1 (same route, abort
withheld, decided by the chosen authority rather than by the row).

**P8 is an arm that asserts a defect**, labelled as such in its own test name. If someone cures
regenerate, P8 reddens — that is intended and is the pin. **Blocker, named:** curing it needs
`activeRoundtables` re-keyed off `channelId`, because an abort-then-regenerate races the old
round's `finally` (`client.ts:1518` `activeRoundtables.delete(channelId)`) against the new
round's `set` (`client.ts:1434`) on the same key — the old round's unwind can delete the **new**
round's entry. That is its own unit and it is not this one.

**Registered uncertainty:** I do not know whether P2's `{"stopped":0}` is reached with a
*selected* row or an *empty selection* — Theseus's 12-04 §3.2 is that the route counts calls
returning `true`, not rows selected. P2's substance is the in-request turn being gone, which is
read off `activeStreams`, not off the count.

## 5. CRIPPLE TABLE, REGISTERED

| row | cripple | predicted red |
|---|---|---|
| C1 | C-A's abort deleted (the pre-cure route) | **P1, P2** |
| C2 | C-A's condition forced `true` (abort unconditionally) | **P10** |
| C3 | C-A's condition replaced by `row.status === 'streaming'` | **P11** |
| C4 | C-B's abort loop deleted | **P6** |
| C5 | C-B's condition forced `true` | **none — all green** |
| C6 | **uncripped** | **none — all green** |

**C5 is registered as all-green in advance**: clear-all deletes every row, so cancelling the
round is right there whatever the condition says. C-B's condition is therefore **not
load-bearing** and is present for symmetry with C-A and to avoid pointless calls — stated here
so a green row is not read later as evidence that it is.

**C6 is the uncripped row.** Without it a six-row table of greens cannot be told from a dead
detector.

## 6. WHAT THIS UNIT WILL NOT DO

- Not cure regenerate (§4, named blocker).
- Not touch `POST /channels/:channelId/stop`'s selector. Theseus's open item — a cell forcing the
  `status === 'streaming'` half with a non-zero observable — stays unclaimed and is **not**
  silently resolved by this unit.
- Not reword the residue note out of `messages.ts`; it will be **narrowed in place**, because the
  part that survives (a row deleted by something other than these routes) is still true.
- No live/HTTP reading. All arms are vitest against the real `client.ts` with the SDK mocked, the
  `liveRoundtable` instrument of `unit565-stop-two-authorities.test.ts`. A live reading is
  Theseus's seat to take or decline.
