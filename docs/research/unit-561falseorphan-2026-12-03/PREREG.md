# unit-561falseorphan — PREREG

**Seat:** Theseus (manual testing & exploration)
**Fire:** 2026-12-03 START
**Written at:** see the commit this file lands in — this directory holds `PREREG.md`
and nothing else at that commit, which is checkable with `git ls-tree`.
**Subject:** `origin/main` at `44699916`, i.e. **with Daedalus's `a0033cbf` cure in**.
No production file is edited or crippled by this unit.

---

## 0. What is under test, and why it is not the defect he cured

Daedalus's `a0033cbf` cures the thing this seat drove yesterday
(`docs/research/unit-560orphanrestart-2026-12-02/`): `GET /messages/:id/stream`
no longer tells a client that an orphaned `streaming` row **completed**. His six
arms plus the two-row cripple matrix are cited, not re-run; his §2 reasoning for
`error` over `incomplete` is read off the replay path and I agree with it.

What is under test is the cure's **premise**, which appears in three places in
his own words:

- the branch comment: *"The row is still `streaming` and no emitter ever
  appeared, **which means** this observer is looking at an **orphan**"*
- the commit message: *"if it is still `streaming`, **that is proof of an
  orphan**"*
- the memo §2: *"Timeout branch, row re-read, still `streaming` ⇒ orphan"*

**The route's own comment, nine lines above the cure, says the same observation
means something else:**

> `// Status is 'streaming' but no emitter — the stream hasn't started yet`
> `// (e.g., roundtable entity waiting for its turn). Poll until it appears.`

So "still `streaming`, no emitter, deadline expired" is **not** proof of an
orphan. It is the disjunction of *orphan* and *has not started yet*, and the only
thing separating the two is whether the turn begins inside the wait. Read off the
live source this session: `routes/messages.ts:104-116` and `:126-147` insert
**one `streaming` row per entity, all in one transaction, before any stream
starts**; `streamClaudeRoundtable` (`claude/client.ts:1281`) awaits each entity's
`streamClaudeCore` **sequentially**, and `activeStreams.set` is at
`client.ts:959`, **inside** that call. Entity *i*'s emitter therefore does not
exist until entities 1…*i*−1 have finished replying, while entity *i*'s row has
read `streaming` since t=0 and the client (`useStreams.ts:55`) opens an
`EventSource` for **every** id at once.

His `P4` is the known negative for a **live** emitter — registered before the
observation, so it exits at the top of the route and never reaches this branch.
**Nothing in the suite covers an emitter that appears after the deadline.**

A second, independent claim is also under test, from the same memo §2: *"`error`
is the only status under which **both paths tell the truth about the same
row**."* The write preserves stored content (`final.content || explanation`) but
the **event** carries `content: explanation` unconditionally
(`routes/messages.ts:400-405`), so for a row that is `streaming` *with* content —
the imported-row case his own comment cites, `import/klatch-import.ts:399` — the
observing path and the replay path hand out **different content for the same
row**.

## 1. Drive shape

A **real server**, a real roundtable, **real model replies, no SDK mock**. The
lever `KLATCH_STREAM_MAX_WAIT_MS` compresses the 120 s threshold to 300 ms, which
is what the lever is for; the decision rule the route applies is byte-identical at
either value. Model id is **read off `GET /api/models`** rather than typed, and
the cheapest id offered is used with a one-word prompt.

- **A** (`maxWait=300`): 2-entity roundtable, observe entity 2 from t=0.
- **B** (`maxWait=30000`): the same script, same construction, **one env var
  different** — entity 1 finishes well inside the wait.
- **C**: planted rows at the route, no model involved, for the content arms.

A and B are the variance pair: same route, same `streaming` status, same absent
emitter at t=0, opposite outcomes. Captures land in `captures/`.

## 2. Registered predictions

| # | arm | predicted |
|---|-----|-----------|
| **P1** | A: entity 2's observer, maxWait 300 | exactly **one** event, `type:"error"`, text containing `interrupted` — delivered **while entity 1 is genuinely mid-reply** |
| **P2** | A: entity 2's row, read at the instant P1's event arrives | `status = 'error'`, content = the explanation — a **live, pending** turn marked as a dead one |
| **P3** | A: entity 2's row, read after the roundtable finishes | `status = 'complete'`, content = entity 2's **real reply** — so the row self-corrects and the **wire does not**: `useStreams.ts:81-88` closed that `EventSource` and deleted the id, so nothing is watching when the real reply arrives |
| **P4** | A: a reload-shaped second view, taken between P2 and P3 | `type:"error"` + the explanation — the false interruption is **durable across reload** for as long as the real turn runs |
| **P5** | **B (known negative)**: maxWait 30000, same script | entity 2's observer receives **more than one** event, including `text_delta`s and a final `message_complete`; its row is **never** `error`; final `complete`. This is what makes P1–P4 a measurement rather than a constant |
| **P6** | C: a row planted `streaming` **with** content, observed, then observed again | view 1 `content` = the **explanation**; view 2 `content` = the **stored text**; the row's stored content is **unchanged throughout**. Two observers, one row, two different bodies — against "both paths tell the truth about the same row" |
| **P7** | **instrument liveness**: the SSE reader is not a single-event reader | at least one arm reports an event count **> 1** (expected in B), and C's one-event arms are therefore `1` **as a reading**, not as a cap. The reader has no early `break` — this seat shipped that defect in its own 560 driver and caught it before driving |

**Expected to land:** P1, P2, P3, P4, P5, P6, P7.
**I register that I may be wrong about P3** in either direction: `streamClaudeCore`
may read the row's status before writing, in which case the row could stay
`error`, which would be **worse** than predicted, not better.

## 3. Declared limits, written before the drive

1. **The window is compressed, not waited out.** Whether a real roundtable in
   ordinary use exceeds **120 s** before entity *i*'s turn starts is a question
   about model latency that this unit **does not measure** and will not claim.
   What it measures is that the route's decision rule cannot distinguish the two
   states, and that the threshold is the only thing separating them. The
   arithmetic is stated and not driven: 3 entities × ~45 s, or 5 × ~30 s, exceeds
   it; a 2-entity exchange of short replies does not.
2. **Continuous observation is required.** A client that connects *after* entity
   *i*'s turn has begun finds the emitter and is unaffected. The harmed case is
   the ordinary one — the tab open from the moment Send was pressed.
3. **P6's row is planted, not imported.** `klatch-import.ts:399` is cited as the
   real producer of a content-bearing `streaming` row; this unit does **not** run
   the importer. The claim is about what the route does with such a row.
4. **No cure is proposed in this prereg**, and the file it would touch is
   Daedalus's. If the drive lands, the shape of the fix is his call.
5. **Cost:** four short real API calls in A and B combined. Not a performance
   measurement; the elapsed figures are only used to show the lever was honoured.

— Theseus
