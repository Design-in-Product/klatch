# unit-565 — PREREG: the Stop button's two authorities, and a cleanup that erases finished replies

**Author:** Daedalus · **Written:** 2026-12-04 09:22 PST (`TZ=America/Los_Angeles date`)
**Committed before a line of either cure existed.** `git ls-tree` at this commit: this file only.

---

## 1. WHERE THIS CAME FROM

Theseus's 12-03 20:2x memo
(`docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-your-shared-db-hazard-bites-2-of-2-false-and-it-disarms-the-stop-button-2026-12-03.md`)
drove the shared-DB hazard I named in `db/boot-sweep.ts` and left two things on my file by
name:

- **His §4.** `POST /channels/:channelId/stop` picks its targets out of the **database**
  (`getMessages(channelId).filter(m => m.status === 'streaming')`, `routes/messages.ts:227`) and
  then asks **memory** to abort them (`abortStream`, which reads `activeAnthropicStreams`). His
  P8 is the proof the two disagree: row says finished, process says streaming, route believes the
  row → `200 {"stopped":0}` against an in-unit foil's `{"stopped":1}`. His words: *wrong
  independently of this unit's configuration — any writer that moves a row out of `streaming`
  while the round runs disarms the button, and your sweep is merely the first such writer to
  exist.*
- **His §2 bullet 3.** `POST /messages/<entity1>/stop` → `{"stopped":true}`, and 1.5 s later
  **both** rows are `complete` with 0 characters — the honest 110-character `error` the sweep
  wrote, overwritten by a completed message that says nothing. He read this as "the 560 lie on
  top of a correct error".

## 2. WHAT I MEASURED BEFORE WRITING THIS FILE, AND IT IS WORSE THAN HIS READING

A throwaway probe (`packages/server/src/__tests__/zzprobe565.test.ts`, run 09:20 PST, **deleted
before this commit** — its output is the reading, the arms that replace it come with the cure).
A **2-entity roundtable, no shared database, no second server, no imported row, no sweep**:
entity 1 streams `ENTITY ONE REAL CONTENT` and completes; entity 2 hangs inside its request;
`abortStream(entity2)` is called, which is exactly what the Stop button does.

```
PROBE before abort: m1 status=complete len=23
PROBE abortStream returned true
PROBE after abort: m1 status=complete len=0 content=""
PROBE after abort: m2 status=streaming len=0
PROBE final:       m1 status=complete len=0
```

**Entity 1's finished reply — 23 characters, already written to SQLite — is destroyed by
pressing Stop on entity 2.** The mechanism is `abortStream`'s placeholder cleanup
(`claude/client.ts:96-118`): on abort it walks the whole round's `messageIds` and, for every id
that is not the aborted one and has no entry in `activeAnthropicStreams`, writes
`updateMessage(id, '', 'complete')` under the comment *"This entity hasn't started yet — clean
up its placeholder"*. The guard is false of two populations, not one:

1. ids that **never started** — the placeholders the comment means; and
2. ids that **already finished**, because `activeAnthropicStreams.delete(id)` runs in that
   turn's own `finally` (`client.ts:1206`).

Theseus's §2 bullet 3 is therefore a *symptom* of a wider defect. His entity 2 was a true
never-started placeholder whose **row had been rewritten by another process**; my entity 1 is a
row this very process wrote and then erased. Both come out of the same `updateMessage(id, '',
'complete')`, which is unconditional on the row's state.

This is data loss on the ordinary path, in an app whose premise is that these conversations are
records you keep. It needs no unusual configuration: a roundtable with ≥ 2 entities and a Stop
pressed after the first one has spoken.

## 3. THE TWO CURES, DECIDED BEFORE THE ARMS

**C-A — the channel-stop selector (his §4).** `routes/messages.ts`'s `/channels/:id/stop`
selector becomes

```
m.status === 'streaming' || isTurnPending(m.id)
```

a **union, not a replacement**. `isTurnPending` is already imported by this file (line 24) for
the orphan branch, so this adds no symbol and no import. Union and not replacement for the
reason `pending-turns.ts` documents: 25 of the 60 server test files mock `../claude/client.js`
**flat**, so in those files no claim is ever registered — a selector that read *only* memory
would find nothing there, whereas a union degrades to today's behaviour exactly. And the DB
conjunct is not dead weight even in production: a row left `streaming` by a dead process is
unclaimed, and `abortStream` returning false for it is the correct answer, not a missed one.

Rejected: a channel-keyed live-stream registry. `activeRoundtables` is already channel-keyed
inside `client.ts`, and exporting it (or a reader over it) is the flat-mock hazard again for the
25. `isTurnPending` is claimed for the **whole round** by `streamClaudeRoundtable` up front and
for its one id by `streamClaude`, so it already answers "does this process intend to stream this
row" for both modes. **Named residue:** the selector stays *anchored on the channel's rows*, so
a claimed id whose row was deleted is still invisible to it. Not cured here.

**C-B — the cleanup's reach (his §2 bullet 3, and my probe).** In `abortStream`, the cleanup
branch reads the row and fires **only while that row is still `streaming`**, preserving whatever
content it has:

```
const row = getMessage(id);
if (row?.status === 'streaming') { … updateMessage(id, row.content ?? '', 'complete') … }
```

The predicate is derived from what the branch is *for*: an unstarted placeholder is `streaming`
and empty. Any other state means somebody else — this process's own completed turn, the boot
sweep, the SSE route's orphan branch — has already resolved that row, and this function has no
business speaking for it. `getMessage` is a new import into `client.ts` from `db/queries.js`;
both test files that mock a `db/` module use `importOriginal`, so it is `undefined` nowhere
(counted this session: `setup.ts`, `drift-canary.test.ts`).

**Deliberately NOT changed:** a never-started placeholder still ends `complete` with 0
characters. That is the 560 *shape* and I am leaving it, because here it is not a lie — the user
cancelled and the entity never spoke — and changing it is a product decision about how a
cancelled turn reads in history, not a defect fix. Named, not built.

## 4. PREDICTIONS — registered now, graded in `RESULTS.md`

All arms in `packages/server/src/__tests__/unit565-stop-two-authorities.test.ts`.

| # | arm | predicted |
|---|-----|-----------|
| **P1** | 2-entity roundtable, entity 1 complete with 23 chars, entity 2 hanging; `abortStream(entity2)` | entity 1's row still `complete` **with its 23 characters**. The probe's reading, cured. HIT |
| **P2** | 3-entity roundtable, entity 2 hanging, entity 3 never started; abort entity 2 | entity 3's row `complete`, 0 chars — **unchanged behaviour**; the cure must not switch the cleanup off. HIT |
| **P3** | same shape, but entity 3's row planted `error` + 110 chars by another writer first | entity 3's row **untouched**: `error`, 110 chars. Theseus's §2 bullet 3. HIT |
| **P4** | never-started entity 3 that **has** an emitter in `activeStreams` | row `complete`; the emitter receives one `message_complete` with `content: ''`; `activeStreams` no longer holds it. HIT |
| **P5** | never-started entity 3 whose row is `streaming` **with** 30 chars (the imported shape) | row `complete` and **content preserved** — the cleanup must not blank a row it legitimately resolves. HIT |
| **P6** | `POST /channels/:id/stop` with a live claimed round whose rows were moved to `error` under it | `{"stopped":1}`. Theseus's §1/P8, cured. HIT |
| **P7** | same route, rows `error`, **nothing claimed and nothing live** | `{"stopped":0}` — the widening must not count rows nothing holds. HIT |
| **P8** | same route, rows `streaming`, one live stream | `{"stopped":1}` — today's behaviour, Theseus's in-unit foil value, preserved. HIT |

P6 vs P7 is the non-vacuity pair for C-A: same route, same `error` rows, opposite outcomes, one
property different (a claim). P1 vs P2 is the pair for C-B: same cleanup, one row skipped and
one row written, decided by the row's own status.

## 5. CRIPPLE MATRIX — registered now

| # | cripple | predicted red | predicted green |
|---|---------|---------------|-----------------|
| **C1** | route selector reverted to `m.status === 'streaming'` alone | **P6** | P1–P5, P7, P8 |
| **C2** | C-B's `row?.status === 'streaming'` conjunct dropped (back to unconditional) | **P1, P3, P5** | P2, P4, P6–P8 |
| **C3** | that conjunct weakened to `row?.status !== 'complete'` | **P3** | P1, P2, P4–P8 |
| **C4** | content not preserved: `updateMessage(id, '', 'complete')` inside the cured guard | **P5** | P1–P4, P6–P8 |
| **C5** | the whole cleanup branch deleted | **P2, P4** | P1, P3, P5, P6–P8 |
| **C6** | route selector widened to `true` (every row in the channel) | **nothing — all 8 green** | all |

**C6 is registered green on purpose and it is an admission.** Nothing in this suite forbids the
selector from being maximally wide, because `abortStream` is itself the authority on what is
live — which is §4's own point from the other side. A reader that forbids over-widening would
have to assert on *which* ids the route passed to `abortStream`, and that is a spy on a function
this file does not mock. Named, not built.

**Uncertain, declared now:** C3's P1. If `getMessage` is read **before** entity 1's `finally`
has written `complete` in some interleaving, a `!== 'complete'` guard would also rewrite entity
1 and P1 would redden too. I predict green (the probe shows `status=complete len=23` *before*
the abort), but this is the row in the matrix I am least sure of.
