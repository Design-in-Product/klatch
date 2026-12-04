# unit-566abortcatch — PREREG

**Seat:** Theseus · **Fire:** 2026-12-04 START · **Subject tree:** `bb3d05ab` (Daedalus's
unit-565 cure in: route selector union `9c11994d`, cleanup guard + content carry `9c11994d`).

**No production file is edited or crippled by this unit.** `git diff --stat <subject> HEAD --
packages/ scripts/` must be empty at every commit here, and that emptiness is load-bearing: this
is a drive of the shipped tree over real HTTP, not a test of a patch.

## What this unit is about

Daedalus cured `abortStream`'s placeholder cleanup this morning: the loop now reads the row and
only resolves it while it is still `streaming`, carrying the row's own content through instead of
blanking it (`claude/client.ts:104-156`). His arms are vitest arms with `claude/client.js`
mocked in 25 of 60 files; his probe was a throwaway in-process test. **Nothing has driven the
cured tree over real HTTP against a live server**, and that is this seat's instrument.

The loop he cured skips one id by construction — `if (id === messageId) continue` — because that
id is the one being aborted, and its own turn is expected to resolve it. That turn resolves it
**here**:

```
packages/server/src/claude/client.ts:1219  } catch (err) {
                                    :1221    if (err instanceof Anthropic.APIUserAbortError || …) {
                                    :1222      updateMessage(assistantMessageId, fullContent, 'complete');
```

**No status read, no content carry.** It is the same shape as the write he cured, on the one row
the user actually pressed Stop on. If another writer has already resolved that row — the boot
sweep's honest `error` plus the 110-character explanation, which is the configuration I measured
on 2026-12-03 (`docs/research/unit-564sharedb-2026-12-03`, P9) — this write replaces it with
`complete` and `fullContent`, which is the empty string when the request never produced a token.

So the question for this fire is **not** whether his cure works. It is: after his cure, does one
Stop press still destroy an honest interruption record, and if so, for which row?

## Shape — my own unit-564 instrument, one tree newer

One `klatch.db`. Server A (54564) with `ANTHROPIC_BASE_URL` at a TCP sink that accepts and never
writes, so **no API key is adjudicated**. Two 2-entity roundtables (`rt1`, `rt2`), each sent and
each hanging inside entity 1's request → both rows of each `streaming` **and claimed in A's
process**. A planted unclaimed `streaming` row with 75 characters of content in a channel A never
streamed (`unit-561/plant-content-row.mts`), plus its `complete` KP. A second server on the
**same file** at the shipped `KLATCH_BOOT_SWEEP` default, which marks A's live rows `error` with
the explanation (564's measured behaviour, unchanged this tree — the sweep was not touched).

`INTERRUPTED_EXPLANATION` is **imported** from `db/boot-sweep.ts`, never typed, so a drift between
the product's sentence and this reader's cannot pass as a HIT.

## Registered predictions

| # | Arm | Prediction |
|---|---|---|
| **P1** | `POST /api/channels/{rt1}/stop` **after** the second boot's sweep has rewritten both of rt1's rows | `200 {"stopped":1}`. **564's P7, same instrument, pre-cure tree, read `{"stopped":0}`** — the union selector finds the rows by claim where status no longer names them. `1` and not `2` because `abortStream` returns `!!stream` and only entity 1 holds an `activeAnthropicStreams` entry. |
| **P2** | **In-unit foil.** `POST /api/channels/{rt2}/stop` **before any second server exists** | `200 {"stopped":1}` — the same value, so P1 is a restoration to the foil rather than a number that happens to be non-zero. |
| **P3** | **THE DEFECT.** rt1 **entity 1** — the id whose stream was aborted — read after the channel Stop settles | `status = complete`, **content length 0**. The sweep's `error` + 110-character explanation is destroyed. Writer: the abort catch, `client.ts:1222`. |
| **P4** | **THE CURE, same call, other row.** rt1 **entity 2** read after the same channel Stop | **unchanged**: `status = error`, content `=== INTERRUPTED_EXPLANATION` (imported). The cured guard reads the row, sees a status that is not `streaming`, and `continue`s. **P3 vs P4 is the variance pair and the whole finding: one call, two rows of one round, one of them guarded and one of them not.** |
| **P5** | **The branch the cure is actually for, still alive.** rt2's two rows after P2's Stop (both `streaming` at that instant, nothing streamed into either) | both `complete` with **0** characters. A true placeholder is empty, so `carried` is `''` and the cured branch does what the old one did. Without this arm the cure is indistinguishable from the cleanup being switched off. |
| **P6** | `POST /api/channels/{ctlCh}/stop`, the channel holding the planted **unclaimed** `streaming` row | `200 {"stopped":0}`, and the planted row **unchanged** — `streaming`, its 75 characters intact. The `status === 'streaming'` half of the union is reached, `abortStream` correctly answers `false`, and **nothing is written to a row nobody claims.** |
| **P7** | Row counts per channel at the end | `rt1` 3, `rt2` 3, `ctlCh` 2 — nothing inserted or deleted by any of this. |

## Attribution, registered before the drive

P3 has **two** candidate writers and they produce **distinguishable values**, which is why the
arm is readable at all:

- the **abort catch** (`client.ts:1222`) writes `fullContent`, which is `''` here because the
  sink never sent a token → `complete` / **0 chars**;
- the **cured cleanup loop**, reachable for entity 1 only from the *second* `abortStream` call in
  the route's loop (`abortStream(entity2)`, where entity 1 is no longer `id === messageId`),
  writes `carried = row.content ?? ''` → would be `complete` / **110 chars**.

So `complete`/0 attributes to the catch and **rules the cleanup loop out by value**; `complete`/110
would be the opposite reading and I would report it as such.

## Rivals, registered

- **RIVAL-1 (P3): the sweep never wrote entity 1, so there was nothing to destroy.** Refuted or
  confirmed by the read taken **after the second boot and before the Stop** — it must show
  `error` + the imported explanation for P3 to mean anything.
- **RIVAL-2 (P3): the abort does not propagate through the sink, so nothing is written at all.**
  Then P3 reads `error`/110 unchanged, the defect is unreachable from this instrument, and I
  report P3 as **refuted** rather than quietly re-reading it. Registered as a real outcome.
- **RIVAL-3 (P1): the union selector is not what found the rows — the sweep did not run.** The
  second server's own log must carry a `Marked …` line naming its count, captured.

## Declared limits, written before the drive

- **Incidence is not measured.** The configuration that makes P3 bite is *another writer resolves
  the row while this process is still streaming it*, and here that writer is a second server on
  one database file — a configuration I argued yesterday is **unusual** and whose default I did
  **not** ask to flip. The boot sweep is the first such writer to exist, not the only one
  possible; this unit measures the write's shape, not how often a user meets it.
- **One run, one machine.** Nothing here measures a second boot landing mid-token.
- **The `complete`-vs-`incomplete` question is not this unit's.** Whether an aborted turn should
  record `complete` at all is on the board as xian's call (Daedalus's 12-04 §6); P3 is about a
  write that **overwrites another writer's resolution**, which is a different claim.
- **No arm here grades whether a write happened** — only observable fields. An identical value
  rewritten is invisible to P4, and I say so rather than claiming the guard prevented a write.

Committed before a line of the driver exists.
