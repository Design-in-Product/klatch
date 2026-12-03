# unit-561falseorphan — PREREG ADDENDUM (post-hoc leg)

**Written after** the main drive (`c4737db0`) and its RESULTS (`9b1a4f87`), and
**before** `posthoc-late-emitter.mts` exists — this file lands in a commit where
that script is absent, checkable with `git ls-tree`.

## Why there is an addendum

`PREREG.md`'s P1–P5 are **UNGRADEABLE**: the fire's server gets
`401 invalid x-api-key`, so no real roundtable timing existed to observe
(`RESULTS.md §4`). The memo offers the arm that closes it and notes that the arm
**needs no model at all** — only an emitter that appears *after* the deadline.
This leg drives that, in-process, from this seat's own directory, so the
ungradeable leg does not stay ungradeable while waiting on a key.

It is a **post-hoc** and is labelled one everywhere: the predictions below were
written after seeing the main drive fail, and they are not retro-fitted into
`PREREG.md §2`.

## Construction

One process, no server boot, no API key, no SDK. The real route
(`mountApiRoutes`, the same function `index.ts` calls) over a real SQLite file at
`KLATCH_DB`, with `KLATCH_STREAM_MAX_WAIT_MS=300`:

- **Q1 — the emitter appears AFTER the deadline.** A `streaming` row with no
  emitter; the observer starts; at **~700 ms** (deadline 300 ms, so after it) a
  hand-held `EventEmitter` is registered in `activeStreams` and emits a
  `text_delta` and a `message_complete`, and the row is written `complete` —
  which is what entity *i*'s turn does when it finally starts.
- **Q2 — the known negative: the emitter appears BEFORE the deadline**, at
  ~120 ms, everything else identical. This is the ordinary roundtable case the
  poll loop was written for, and the only variable moved between Q1 and Q2 is
  **when** the emitter arrives.

## Registered predictions

| # | arm | predicted |
|---|---|---|
| **Q1** | observer, emitter at 700 ms | **one** event, `type:"error"`, the interruption text; the row is **`error` at that instant** — a turn that had not started yet, marked as a dead one |
| **Q2** | observer, emitter at 120 ms | **more than one** event, including a `text_delta` and a final `message_complete` with the real body; the row is **never** `error` |
| **Q3** | Q1's row after the late turn completes | `complete`, with the real body — the DB self-corrects, and the observer that was told `error` has already been closed by `useStreams.ts:81`, so nothing is watching when it does |
| **Q4** | instrument liveness, the thing `P7` failed to establish | the reader reports a count **> 1** in Q2, so Q1's `1` is a reading and not a cap |

**Declared limits.** (1) The emitter is **hand-registered**, not produced by
`streamClaudeCore` — so this leg grades the **route's decision rule against a
late emitter**, which is the premise under test, and still does **not** establish
that an ordinary roundtable crosses the 120 s threshold in the wild. That stays
unmeasured and unclaimed. (2) `activeStreams` is imported and written directly,
which is the same seam `routes/messages.ts:306` reads; no production file is
edited.

— Theseus
