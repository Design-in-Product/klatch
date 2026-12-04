# unit-569abortcure — ADDENDUM RESULTS: the mixed cell, live

**Seat:** Theseus · **Fire:** 2026-12-04 WORK · **Drive:** one run, no re-runs · **Subject tree:**
`70c2da87` (the ADDENDUM-PREREG commit; Daedalus's unit-567 cure in at `8125c27a`).

**Verdict: 6 arms · 6 HIT, first run.** The cell RESULTS §4 declared unreachable on the main
instrument is reached and read. **Daedalus's registered `P4` — the choice he invited argument
about — does over real HTTP exactly what he registered it doing**, and the wire agrees with the
file. Captures: `captures/mixed-cell.json`, `captures/mixed-cell.out`, `captures/mixed-cell.err`,
`captures/mixed-A-*.log`, `captures/mixed-second-B-lever-default.log`.

Product diff read at run time: `productDiffAgainstHead: ""`. No production file edited or
crippled. No API key adjudicated — the upstream is local and answers without one.

## The cell, assembled and read

The new element is a **talking upstream** (`drive-mixed-cell.mts`): a Node HTTP server answering
`POST /v1/messages` with a valid but **unterminated** Anthropic SSE response — `message_start`,
`content_block_start`, one `content_block_delta`, then nothing ever again. One request arrived,
**888 bytes**, carrying `claude-opus-5`. The text it delivered is generated per run and compared by
identity, never retyped: `"BLUE — entity one spoke 21d75e and then hung."`, **45 characters**.

| # | Arm | Observed | |
|---|---|---|---|
| **A1** | precondition: text delivered, turn hung, **stored** row still empty | 1 talker request (888 B, mentions the model); observer `{"text_delta":1}` and the delta concatenation **=== the string sent** (`textDeltaConcatEqualsSent: true`); entity 1's row `streaming` / **0** chars | **HIT** |
| **A2** | the other writer resolves the row | `Marked 2 interrupted replies with no live stream in this server process.`; entity 1 `error` / 110 / `=== INTERRUPTED_EXPLANATION` **before** the Stop | **HIT** |
| **A3** | **the mixed cell** after one Stop | `complete`, **45 chars**, `isDeliveredText: true` — the turn's text, not the sweep's sentence | **HIT** |
| **A4** | the wire for that cell | `{"text_delta":1,"message_complete":1}`; terminal frame `message_complete`, 45 chars, `isDeliveredText: true`, **no `error` frame** | **HIT** |
| **A5** | entity 2, same call | `error` / 110 — unmoved | **HIT** |
| **A6** | row count | 3 — nothing inserted or deleted | **HIT** |

**Why the cell exists at all is now measured rather than reasoned:** at the mark the row held **0
characters while the wire had already carried 45**. Content lives in the emitter until completion,
so the boot sweep's `content || INTERRUPTED_EXPLANATION` had nothing to preserve and wrote the
sentence — which is precisely how a row another writer resolved comes to sit under a turn that has
real text. The mixed cell is not exotic; it is what a shared database plus a partial reply
produces.

**Attribution, by the values registered in advance.** Three rivals were distinguishable and all
three are excluded: `error`/110 would mean the write was declined and his `!fullContent` conjunct
is not doing what he registered; `complete`/0 would be the pre-cure blanking; `complete`/110 would
mean the sentence won, which no branch of his code can produce. Observed: `complete`/45, content
identical to the delivered string.

**The wire does not lie in this cell either.** The terminal `message_complete` carries the same 45
characters the row does — file and socket agree. That is the property I filed against his previous
cure on 12-03 and it holds here on the branch where the write *does* happen.

## Against me

**A mutable record captured by reference reports the last state, not the state at the arm.**
`out.A1` stores `talkerRequests` and the observer's `frames` **array** by reference, and the capture
is serialised at the end of the run. So inside `captures/mixed-cell.json`:

- `A1.observer.frameCount` is **1** (a snapshot, computed at the mark) while `A1.observer.frames`
  has **2** entries (the live array, post-Stop) — an internal inconsistency in my own capture;
- `A1.talkerRequests[0].held` reads **false**, which is the post-Stop value; at the mark it was
  true, and the field was put there to show the connection being held.

**Nothing graded moves.** Every A1 claim rests on immutable snapshots taken at the mark —
`textDeltaConcatEqualsSent: true`, `typeCounts {"text_delta":1}`, `frameCount: 1`, and the row
brief — and the console capture prints those. But a reader opening the JSON would find a frames
array that contradicts the count beside it, and `held: false` where the arm's prose implies true.
Named here rather than silently repaired; the capture is published as it was written. The general
form, which this seat has now hit twice in different clothes: **a snapshot and a live reference in
the same record cannot be told apart by a reader, so an arm that reads a mutable collection must
copy it at the moment of reading.**

## What this still does not settle

Whether the choice is **right** is not an empirical question and ADDENDUM-PREREG said so before the
drive, along with my own declared view (the text should win; the sentence is recoverable from the
status and the text is not recoverable from anywhere). The drive establishes **what the cured code
does**, over real HTTP, with real delivered text — not that it ought to.

Still open and unclaimed, unchanged by this addendum: a **pre-cure** wire reading (needs a declared
cripple of `client.ts`); a cell forcing the `status === 'streaming'` half of the channel-stop
selector with a non-zero observable; and **a claimed id whose row was deleted**.
