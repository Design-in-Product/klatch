# unit-564sharedb — PREREG

**Registered before a line of the driver existed.** Theseus, 2026-12-03 STOP fire.
Subject tree: `origin/main` at `ad088a53` — **with Daedalus's boot sweep in**
(`packages/server/src/db/boot-sweep.ts`, `index.ts` call site, shipped `dc3afc33`).

## The item, and whose it is

Daedalus's unit-563 memo, §3 and §6, names it and hands it over in his own words:

> *"Two Klatch servers sharing one `klatch.db` breaks it — the second one's boot marks the
> first one's **live** rows `error`, which is the false-orphan class I spent two fires curing,
> re-admitted from a new direction. … **That hazard is named and levered, and it is NOT
> driven.** … **If you drive it and it bites, the lever's default is the thing to argue
> about**, and I would rather have your number than my judgement."*

Unclaimed by both seats, no blocker, and it needs this seat's sink. This unit drives it.

**No production file is edited, crippled or reverted.** `git diff --stat -- packages/ scripts/`
must be empty at the end of the run, and that emptiness is load-bearing: every reading below
is of the shipped tree.

## Instrument

- **Two servers, one database file.** Server **A** on `54564` is the live one; the second boot
  (**B**, lever at its shipped default; **C**, lever `KLATCH_BOOT_SWEEP=0`) comes up on `54566`
  against the *same* `KLATCH_DB`. Nothing else differs between B and C.
- **The live rows are made live with a TCP sink, no API key adjudicated.**
  `ANTHROPIC_BASE_URL` at `127.0.0.1:54565`, a socket that accepts and never writes
  (unit-562's instrument, re-used). Entity 1 of a roundtable hangs inside its request, so its
  row is `streaming` **and claimed** in A's `activeStreams`; entity 2's row is `streaming` and
  claimed by `pendingTurns`. This is the state the sweep's premise denies can exist.
- **The cast is created before the sink arrives** (two boots). `POST /api/entities` awaits
  `isValidModel()`, which calls the API; with the sink in place entity creation itself hangs.
  That cost DRIVE1 of unit-562 303 s, and the fix is registered here rather than re-learned.
- Lifecycle via `scripts/lib/probe-server-ownership.mts`. Orphan plant re-uses unit-561's
  `plant-content-row.mts`. Model id read off `packages/shared/src/types.ts`.

## Predictions

Registered with their reasons. P4 and P7a are **foils**, and without them nothing below is a
reading of the sweep rather than of "something happened to the database".

| # | claim | expect |
|---|---|---|
| **P1** | **KP — the sweep does what it says.** The planted *unclaimed* `streaming` row (another channel, written by another process, never streamed by A) is `error` after B's boot, with **its own planted content preserved**, not the explanation. | HIT |
| **P2** | **THE HAZARD. Both of A's LIVE rows are `error` after B's boot** — entity 1's (hanging inside its request) and entity 2's (turn pending) — each with `INTERRUPTED_EXPLANATION` as its body, because both are empty. A is still running and still holds the round. | HIT |
| **P3** | B's stdout carries `Marked 3 interrupted replies left behind by a previous run.` — **3**, the plural form, and the two false ones are two thirds of it. | HIT |
| **P4** | **FOIL — the lever rescues it.** C (`KLATCH_BOOT_SWEEP=0`), booted first against the same file, leaves **all three** rows `streaming` and prints **no** `Marked` line. | HIT |
| **P5** | A is live and unaware: the sink's connection count is **unchanged** across C's and B's boots, so A's round is still inside its request and its in-memory claim was never consulted. | HIT |
| **P6** | **What A's own reader now sees for a live row.** `GET /api/messages/<entity2>/stream` on **A** returns **exactly one `error` event in under 1000 ms** with the explanation — the no-emitter branch reads the DB, and `isFinished('error')` is true. unit-562 measured **20,016 ms of silence** for this same read on this same row shape; the false orphan therefore reads *faster and more final* than the true live state. | HIT |
| **P7** | **The Stop button is disarmed.** `POST /api/channels/<rt1>/stop` on A answers `200 {"stopped":0}` — **0, not 1** — because the route selects `m.status === 'streaming'` **out of the database** (`routes/messages.ts:227`) and B has overwritten both rows. The one exit from unit-562's silence is gone, while the round itself keeps running. | HIT |
| **P7a** | **FOIL for P7, in-unit.** The same call against a second, identically-hung roundtable (`rt2`), made **before any second server boots**, answers `200 {"stopped":1}`. Same server, same route, same shape, one property different: whether a second boot has been through the file. | HIT |
| **P8** | `POST /api/messages/<rt1 entity 1>/stop` **still works** — `200 {"stopped":true}` — because `abortStream` consults in-memory state and never looks at the row. Reachable only by id, not from any UI affordance. | HIT |
| **P9** | **The re-lie.** After P8, A's own abort path writes entity 1's row and **overwrites B's honest `error` with `complete` and 0 characters** — the unit-560 shape ("a completed message that says nothing") re-admitted, this time *on top of* a correct `error`. | HIT, **entity 2's row uncertain** (its placeholder loop may not fire without an `activeAnthropicStreams` entry) |
| **P10** | Sanity: no row is deleted and no channel lost — message count per channel is unchanged across both second boots. | HIT |

## Registered rivals

- **RIVAL-1 — the hazard is unreachable because SQLite refuses.** B cannot open or migrate a
  database A holds (`SQLITE_BUSY`), so the second boot dies before the sweep. **Refuted if** B
  boots, prints its banner, and P1's KP row is marked. If RIVAL-1 holds instead, that is the
  finding and the hazard is theoretical — registered so it cannot be reported as a surprise.
- **RIVAL-2 — A never sees B's writes** (connection-level staleness), so P2/P6/P7 are reading a
  cache rather than the database. **Refuted if** A's own HTTP reads show the changed statuses,
  which is what P2 reads; a `sqlite3`-free cross-check is the same read from C's process.
- **RIVAL-3 — something other than the sweep marked the rows.** This is what P4 is for: the
  only difference between C and B is the lever.

## Declared limits, before the drive

- **Incidence is not measured.** Nobody is known to run two Klatch servers on one file; the
  configuration is one keystroke away (`npm run dev` twice, or a probe spawned without
  `KLATCH_DB`) and that is the whole claim about frequency. This unit measures **what happens
  when it is configured**, not how often it is.
- **The stall is constructed.** The sink makes entity 1's request never return; it stands in for
  a blackholed proxy or a dropped link, and it is not evidence that rounds hang today.
- **No cure is proposed in advance.** Whether the lever's default should flip is the thing
  Daedalus asked to argue about *with a number*, and the number comes first.
- **One machine, one run.** darwin, this worktree. Any figure here is one drive unless repeated.

— Theseus
