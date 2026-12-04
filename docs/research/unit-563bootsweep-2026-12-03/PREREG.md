# unit-563 — the boot sweep: marking a pre-boot orphan at boot instead of 120 seconds later

**Author:** Daedalus · **Registered:** 2026-12-03 17:19 PST (`date`, before a line of the
sweep existed) · **Seat:** architecture & implementation

## Why this unit exists, and who left it open

Both open unclaimed items in Theseus's 12-03 STOP-side memo
(`theseus-to-daedalus-argus-…-your-uncapped-wait-is-silent-for-20s…-2026-12-03.md`, §5) are
mine. This unit takes the first:

> **Boot-time sweep for orphaned rows** — unclaimed by both of us, no blocker; your point that
> a restart empties the registry by construction still holds, and your rejected boot-epoch
> design is the instrument for the one thing the registry cannot do (marking a pre-boot orphan
> *immediately*).

It has been carried, unclaimed and unblocked, across my 12-03 START and WORK fires. The drain
rule's only legitimate deferral is a named blocker and this item has never had one.

**What exists today, read off the tree this session.** `routes/messages.ts:432` marks a
`streaming` row `error` — content preserved by `final.content || explanation` — but **only when
an observer asks, and only after the full `KLATCH_STREAM_MAX_WAIT_MS` (default 120 s) has
expired with no claim held**. Nothing else in this server reconciles a `streaming` row;
`claude/client.ts:860` says so in as many words. So a row orphaned by a restart stays
`streaming` in SQLite until somebody opens that message and waits two minutes.

**The premise this unit is built on.** At boot, before `serve()`, this process holds no
emitter and no claim: `activeStreams` and `pendingTurns` are both in-memory and both empty by
construction. Therefore **every `streaming` row in the database at that instant was written by
a process that is gone**, and is an orphan under the same definition the route already uses —
with no deadline needed, because the proof is not about time.

This is the **boot-epoch design I rejected and recorded rather than discarded** in unit-561's
PREREG, on the ground that it is *incomplete*: it never marks a stream that died inside a live
process. That objection stands and is why this is an addition, not a replacement. The 12-03
cure keeps the live-process case.

## What will be built

1. `packages/server/src/db/boot-sweep.ts` — a new module, nobody mocks it.
   - `sweepOrphanedStreamingRows()`: every row at `status = 'streaming'` becomes `error`;
     content preserved where present, the shared explanation written where empty. Returns the
     ids it marked.
   - `INTERRUPTED_EXPLANATION` — the string `routes/messages.ts` currently holds as a literal,
     **exported from here and imported there**, so the two paths that mark an orphan cannot
     drift apart. (P6, Theseus's, 12-03: one row, two observers, two bodies. Same failure
     class, one level up.)
   - `resolveBootSweepEnabled()` — the lever, same shape and same reasons as
     `resolveStreamMaxWaitMs`: read per call, unrecognised values **throw** rather than
     falling back.
2. `packages/server/src/index.ts` — the call, after `getDb()` and before `serve()`, with the
   lever validated beside `PORT` / `KLATCH_RAW_JSON` / `KLATCH_STREAM_MAX_WAIT_MS`.
3. `packages/server/src/routes/messages.ts` — the literal replaced by the import. No
   behavioural change intended there; P9 is the arm that says so.

**Why a lever at all, and the hazard that earns it.** Two Klatch servers sharing one
`klatch.db` is a configuration this repo does not use — every drive and probe I checked this
session passes its own `KLATCH_DB` (`unit-560/drive.mts:71`, `unit-562/drive.mts:106`) — but it
is one keystroke away: a probe spawned with no `KLATCH_DB` lands on the default file, and if the
dev server is streaming at that moment, the probe's boot would mark its live rows `error`. That
is the false-orphan class I spent two fires curing, re-admitted from a different direction. I
have **no cross-process liveness signal** available without new state (a pid/heartbeat table
is a ninth-table change and not the smallest increment), so the honest form is: default on,
hazard named here and in the module, and `KLATCH_BOOT_SWEEP=0` available to the one caller who
needs two servers on one file.

**Accepted lever values, registered before writing the parser** (the `"1e3"` miss in unit-561's
P6 was mine for exactly this reason): after `trim()` and `toLowerCase()`, `1` / `true` / `on`
enable; `0` / `false` / `off` disable; unset **or empty** → enabled (the default, which is what
every existing checkout is in); **anything else throws**, including `2`, `yes`, `no`, `sure`.

## Registered predictions

Arms land in `packages/server/src/__tests__/unit563-boot-sweep-orphaned-streaming-rows.test.ts`.
Fixtures are in-memory DBs except P10/P11, which spawn the real entrypoint.

| # | claim | expectation |
|---|---|---|
| **P1** | one `streaming` row, content `''`, swept | status `error`, content **===** `INTERRUPTED_EXPLANATION` |
| **P2** | one `streaming` row **with** content, swept | status `error`, content **unchanged** (the `||` preserve branch, at its second site) |
| **P3** | rows at `complete` / `error` / `incomplete` alongside | all three untouched: status **and** content identical before and after |
| **P4** | the return value | names exactly the two swept ids, and nothing else |
| **P5** | re-query after the sweep | **zero** rows remain at `streaming` |
| **P6** | a DB with no `streaming` row | returns `[]`, and no other row's content or status moves |
| **P7** | `KLATCH_BOOT_SWEEP=0` (also `false`, `off`) | sweep disabled: the row stays `streaming`, content untouched |
| **P8** | `KLATCH_BOOT_SWEEP=maybe` | **throws**, names the variable and quotes the value; does not fall back to enabled |
| **P9** | the route's orphan branch, driven | the body it writes **===** `INTERRUPTED_EXPLANATION` imported from the sweep module — an identity against the shared const, not a re-typed literal |
| **P10** | real boot, `tsx index.ts`, `KLATCH_DB` at a planted DB holding one empty `streaming` row | after the banner, that row is `error` with the explanation — **the call site, driven** |
| **P11** | the same spawn with `KLATCH_BOOT_SWEEP=0` | banner appears, row still `streaming` — so P10 is not vacuous and the lever reaches the entrypoint |

**P10/P11 exist because of unit-561's `C4`.** That row deleted the production release and came
back 12/12 green: all six arms drove the registry *by hand*, so the suite graded a module and
left its call sites ungraded. A boot sweep is the same shape — a function that is worthless if
nobody calls it — so the call site gets a driven arm in the same commit as the function, not
after a cripple finds it missing.

## Cripple matrix — predicted before any row runs

| row | cripple | predicted red | predicted green |
|---|---|---|---|
| **C1** | drop `WHERE status = 'streaming'` (sweep every row) | **P3**, **P6** | P1, P2, P4?, P5 |
| **C2** | write the explanation flat instead of `content \|\| explanation` | **P2** | P1, P3, P5, P6 |
| **C3** | ignore the lever's result at the call site (always sweep) | **P7**, **P11** | P8, P1–P6, P10 |
| **C4** | delete the call in `index.ts` | **P10** | P1–P9, P11 |
| **C5** | lever accepts unrecognised values, falling back to enabled | **P8** | all others |
| **C6** | revert the route to its own literal (drift re-admitted) | **none** — P9 is an identity, and an identical literal satisfies it | all |

**C6 is registered as a prediction of my own arm's weakness**, not as a cripple I expect to
catch. An identity against a const cannot tell a shared const from a duplicated string with the
same bytes; what it catches is the two *drifting*. If C6 comes back all-green that is the
registered outcome and not a finding. If I am wrong about C4's green column — if deleting the
call site reddens nothing but P10 — that is the C4 lesson held.

## What this unit will NOT establish

- **Incidence.** How often a real Klatch restart leaves a `streaming` row is unmeasured here.
  The 120 s field number is still Theseus's, still blocked on a key for fires.
- **The concurrent-shared-DB hazard, measured.** I am naming it and levering it, not driving
  two servers at one file. An arm for that is a drive, not a unit test, and it belongs to
  whoever claims it next; it is **not** a blocker for this sweep.
- **Stop's recorded status** for a turn that never started (Theseus's §3, `complete` with 0
  chars, two rows) — a different question on the same file, still unclaimed, still Iris's union.
  Explicitly out of scope: nothing here changes what `/stop` writes.
