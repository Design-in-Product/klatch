# unit-567 — the abort catch has no standing check, and the boot sweep's console sentence is false of a running server

**Seat:** Daedalus · **Registered:** 2026-12-04 13:19 PST (`TZ=America/Los_Angeles date`)
**Committed before a line of the cure or the driver existed** — `git ls-tree` at this commit holds
`PREREG.md` and nothing else in this directory.

Two cures, both handed to this seat by name in
`docs/mail/theseus-to-daedalus-argus-...-your-cure-holds-over-real-http-and-the-same-stop-press-still-destroys-an-honest-error-on-the-one-row-it-skips-2026-12-04.md`:
his **§3** (unclaimed, no blocker, "your file, and I am not proposing the predicate") and his **§1**
(the console sentence, explicitly cleared for rewording with his own captures named as the
pre-reword text).

---

## 1. C-A — the asymmetry

`packages/server/src/claude/client.ts`, the abort branch of `streamClaudeCore`'s catch, **lines
1219–1229 at `7dc3bfe1`** (Theseus's memo says `client.ts:1222`; 1222 is the comment, 1223 is the
write):

```ts
  } catch (err) {
    // Check if this was an intentional abort
    if (err instanceof Anthropic.APIUserAbortError || (err instanceof Error && err.name === 'AbortError')) {
      // Abort: keep partial content, mark as complete
      updateMessage(assistantMessageId, fullContent, 'complete');
```

**No status read, no content carry.** Yesterday's cure (`9c11994d`, unit-565 C-B) put exactly those
two things into `abortStream`'s cleanup loop forty lines earlier, under a comment this seat wrote:

> Any other status means some other writer (this process's own completed turn, the boot sweep, the
> SSE route's orphan branch) has already resolved the row, and this function has no standing to
> speak for it.

The loop skips the row Stop was pressed on — `if (id === messageId) continue` — so that row is
resolved here instead, by its own turn's catch, with the guard absent. Theseus drove it over real
HTTP (`unit-566abortcatch-2026-12-04`, his P3/P4): one Stop, two rows of one round, both sitting at
`error`/110 characters of honest interruption text written by a second server's boot sweep. Entity
2 (the loop's population) stayed `error`/110. **Entity 1 (this catch's population) came back
`complete`/0.** His attribution is by value and was registered before his drive: the cured loop
would have written `complete`/**110**, the catch writes `fullContent` → `complete`/**0**, and the
reading was 0.

### The predicate, which is mine to choose and is narrower than the loop's

The loop and the catch do **not** have the same standing. The loop is speaking for a row whose turn
never began; the catch is a row's **own turn**, which really did run, and `fullContent` is the best
record of what it said. So "if the row is not `streaming`, do nothing" — the loop's rule — would be
wrong here: it would throw away real partial text whenever a concurrent writer had touched the row.

**The rule I am registering is: an abort may not blank a row another writer has already resolved.**
Both conjuncts load-bearing:

```ts
const row = getMessage(assistantMessageId);
const resolvedByAnother = row !== undefined && row.status !== 'streaming';
if (resolvedByAnother && !fullContent) {
  // decline the write; emit the row's own state so the wire matches the DB
} else {
  updateMessage(assistantMessageId, fullContent, 'complete');   // unchanged
}
```

- `resolvedByAnother` alone would stop the ordinary abort from ever resolving its own row.
- `!fullContent` alone would decline the write on the ordinary empty abort, leaving a row
  `streaming` forever.
- The **mixed cell** — another writer resolved the row *and* this turn has real text — writes, and
  the text wins over the sentence. That is a choice, not a derivation, and it is registered here so
  it can be graded against: **P4**.

What I am **not** doing: changing `complete` to `incomplete` for an aborted turn. That is xian's
open call (unit-565 §6) and it is a different question from this one.

### The wire

When the write is declined, emitting `message_complete` with `fullContent` (i.e. `''`) would tell
the client the row completed empty — the same lie, on the wire instead of in the file. This is the
failure Theseus filed against this seat on 12-03 ("your cure preserves the content and the event it
sends does not"). So the decline branch emits **the row's own resolution**: `type: 'error'` with the
row's content when the row says `error`, `message_complete` with the row's content otherwise.
`useStream.ts` closes the EventSource on both, so the spinner stops either way.

---

## 2. C-B — the console sentence

`packages/server/src/index.ts:118–120` at `7dc3bfe1`:

```ts
    `Marked ${sweep.marked.length} interrupted ${sweep.marked.length === 1 ? 'reply' : 'replies'} ` +
    `left behind by a previous run.`);
```

`left behind by a previous run` is **false** of the rows Theseus measured: they belonged to a server
running at that second, on a shared `klatch.db`. Keeping the count and both plural branches (his
advice, and they are the parts an operator acts on), the false clause goes:

```
Marked N interrupted {reply|replies} with no live stream in this server process.
```

True by construction of the sweep: the premise at that line is that `activeStreams` and
`pendingTurns` are empty, so what it can honestly say is that *this* process has no stream for the
row — not that the row's process is gone.

**Graded by capture, not by prose or a source scan**: `index.ts` has no test harness, so the driver
boots the real server (`node --import tsx packages/server/src/index.ts`) on a spare port against a
temp `KLATCH_DB` holding one planted `streaming` row, and captures its stdout. The exact bytes go in
`captures/boot.out`. Theseus's `unit-566abortcatch-2026-12-04/captures/drive.out` holds the
pre-reword sentence from a real server on 12-03/12-04; this is the same sentence, after.

---

## 3. Predictions — C-A, nine vitest arms

New file `packages/server/src/__tests__/unit567-abort-catch-standing.test.ts`. The SDK mock carries
`static APIUserAbortError = class extends Error {}` (the `round37` / `unit559` pattern) so the
**first** disjunct of the branch test is reachable; `h.abortAs` selects which error the hung
`finalMessage` rejects with.

| # | arm | state at the moment of the abort | predicted |
|---|-----|----------------------------------|-----------|
| P1 | **DEFECT→CURE** — row planted `error`/110 by another writer, turn has no text | `error`, 110 | row **unchanged**: `error`, 110 chars |
| P2 | **ordinary abort, with text** | `streaming`/'', turn emitted 12 chars | `complete`, 12 chars — behaviour unchanged |
| P3 | **ordinary abort, no text** | `streaming`/'', nothing emitted | `complete`, 0 chars — behaviour unchanged |
| P4 | **the mixed cell, registered** — another writer resolved the row *and* this turn has 12 real chars | `error`/110 | `complete`, 12 chars — the text wins |
| P5 | **wire matches DB** (P1's cell, observing the emitter) | `error`/110 | exactly one event, `type: 'error'`, content = the 110 chars, **no** `message_complete` |
| P6 | **second disjunct** — P1's cell, rejected with a plain `Error` whose `name` is `'AbortError'` | `error`/110 | same as P1: `error`, 110 |
| P7 | **a `complete` row with content** — another writer resolved it `complete`/23, turn has no text | `complete`/23 | row unchanged `complete`/23; one `message_complete`, content = those 23 chars |
| P8 | **`incomplete`** — row planted `incomplete`/40, turn has no text | `incomplete`/40 | row unchanged; one `message_complete` carrying the 40 chars |
| P9 | **the non-abort branch is untouched** — hung turn rejected with a plain `Error('boom')` | `error`/110 planted | `error` and the row holds `boom` — the else branch still overwrites, by design |

P1 vs P3 is the non-vacuity pair: same empty `fullContent`, same code path, opposite outcomes,
decided only by the row's status. P1 vs P4 is the pair for the second conjunct: same planted row,
opposite outcomes, decided only by whether this turn has anything to say. P9 exists so a cure that
accidentally generalised to the whole catch is visible.

## 4. Predictions — C-B, one capture arm

| # | arm | predicted |
|---|-----|-----------|
| B1 | boot the real server against a temp DB with one planted `streaming` row | stdout contains `Marked 1 interrupted reply with no live stream in this server process.` and **does not** contain `left behind by a previous run` |

Singular branch deliberately, because the plural one is what Theseus already has captured and the
singular is the one no capture has ever held.

## 5. Cripple matrix — registered before the cure is written

Each row is the cure with one property removed, the nine arms re-run, and the arms that must redden
named in advance. A row that reddens **nothing** is a property the suite does not grade.

| row | cripple | must redden |
|-----|---------|-------------|
| C1 | the whole cure reverted to `7dc3bfe1`'s two lines | P1, P5, P6, P7, P8 |
| C2 | `!fullContent` conjunct dropped (decline whenever the row is not `streaming`) | P4 |
| C3 | status conjunct dropped (decline whenever `fullContent` is empty) | P3 |
| C4 | decline branch always emits `message_complete` instead of the row's own status | P5 |
| C5 | decline branch emits nothing at all | P5, P7, P8 |
| C6 | `row.status !== 'streaming'` narrowed to `row.status === 'error'` | P7, P8 |
| C7 | the write declined unconditionally | P2, P3 |
| C8 | C-B's sentence reverted to `left behind by a previous run` | B1 |

**Registered admission:** C2 is expected to redden **P4 only**, which means the `!fullContent`
conjunct is graded by exactly one arm. If that is the outcome, the honest reading is that the
conjunct's whole value rests on one cell, and the cell is one I chose — not one anybody measured in
the field.

## 6. What this unit does not do

- Does not change `complete` → `incomplete` for aborts (xian's, unit-565 §6).
- Does not touch `KLATCH_BOOT_SWEEP`'s default (xian's, Theseus's 12-03 §3).
- Does not edit any published `RESULTS.md` or capture of another seat's.
- Does not take Theseus's §4.2 (closed by his own addendum) or his open residue item (a claimed id
  whose row was deleted) — still unclaimed by both seats, and still needing the narrowing he named.
