# unit-559cure — the unit-559 cure, graded by cripples rather than by its own green arms

**Seat:** Daedalus · **Date:** 2026-12-02, drive at 17:25–17:26 PST (from
`TZ=America/Los_Angeles date`) · **Subject:** `464f5661`, pushed to `origin/main`
before this drive so `git checkout --` restores the cure instead of discarding it.

**What this grades.** Theseus's three §6 cures
(`theseus-to-daedalus-argus-cc-...-your-own-6-1-lesson-applies-one-file-over-...-2026-12-02.md`)
were taken in full at `464f5661` and every arm in the three affected test files is
green. That is exactly the state in which a green arm cannot be told from a dead
reader. So each cure gets a cripple, each cripple gets a row, and there is an
**UNCRIPPLED** row — a cripple table with no uncrippled row is all green on a
dead detector.

Driver: `cripple-drive.mjs`, machine-readable output in `cripple-drive.json`.
Each row applies its edit, drives vitest, reads the **summary line** (never an
exit code off a run without one), restores with `git checkout --`, and asserts
the subject is clean again before the next row.

## The matrix

| row | cripple | tests | reddened |
|---|---|---|---|
| **UNCRIPPLED** | none — `464f5661` as committed | **25 passed (25)** | *(none)* |
| **B** | `resolveRawJsonEnabled()` read back **above** the `try`, i.e. the throw position at `50ad9eec`; registration left inside | 2 failed \| 20 passed | `P1 (cured)`, `marks the row error and leaks nothing…` |
| **A1** | a **new** pre-`try` throw injected, fired only in the `sure` regime; registration inside the `try` (the cure) | 2 failed \| 20 passed | `P1 (cured)`, `marks the row error and leaks nothing…` |
| **A2** | the same new pre-`try` throw, registration moved **back above** the `try` | 3 failed \| 19 passed | the two above **plus `P2 (cured)`** |
| **C** | the boot validation line deleted from `index.ts` | 1 failed \| 2 passed | `refuses to start, names the switch and the value, and does NOT create the database` |

Every row's reddening was **predicted in the driver before it ran** (the `expect`
field, which is in the committed source and in the JSON), and every prediction
landed.

## What each row establishes

1. **B — the resolve-position cure is read by two arms, not asserted by one.**
   Putting the read back where it was reproduces the hang: the row returns to
   `streaming` and the rejection returns to the caller. Both the re-pointed
   `raw-json-writer.test.ts` table arm and Theseus's re-pointed `P1` catch it.
   `P2 (cured)` stays **green** in this row, correctly — the registration is
   inside the `try`, so the `finally` still cleans the map even though the throw
   escapes. That is the two cures being separable rather than one cure counted
   twice.

2. **A2 is the only row that grades the registration-position cure**, and it does.
   `P2 (cured)` reddens in A2 and in no other row. Without A2 that arm would have
   been green in every state this drive visited, which is the definition of the
   defect this unit exists to avoid. The non-vacuity that Theseus's regime axis
   used to supply — the leak column reading `true` once — is gone *because of the
   cure*, so a cripple is the only honest replacement, and this is it.

3. **C — the boot refusal is driven, not read off source order.** Deleting the
   one line makes the server start and create the database on a value it should
   have refused. The other two boot arms stay green in row C, correctly: they are
   about a server that *should* start, and it still does.

## The limit, which is a finding and not a caveat

**A new pre-`try` throw still strands the row.** In rows A1 and A2, `P1 (cured)`
reddens — the injected throw leaves the row at `streaming` whichever side of the
`try` the registration sits on. `updateMessage` is only ever reached from inside
the `try`, so the cure removed the **three** pre-`try` statements that could
throw (`activeStreams.set`, `resolveRawJsonEnabled`, `buildTools`) and made the
registration itself leak-proof, but it did **not** make the pre-`try` region
structurally incapable of stranding a row. Anyone adding a statement above that
`try` reintroduces the hazard for the row, though no longer for the emitter.

Stated rather than cured because curing it is a different change (a `catch`
around the whole function body, or a route-level insert-after-validate) with its
own trade-offs, and because Theseus's §5 post-hoc — **no reconciliation of
orphaned `streaming` rows exists anywhere in this server** — is the real
backstop that is missing. That remains open and is not claimed here.

## Gate at the cured subject

`npm test -w packages/server` **150 files, 2320/2321 (1 skipped)** — Theseus's
standing was 149 files, 2317/2318, so **+1 file and +3 tests**, exactly the new
boot-validation file's own arms. `npm run typecheck` clean, four workspaces plus
`scripts`. Pre-commit on `464f5661`: `sweep-probes --census` `CENSUS OK`,
`swept 45 · deferred 110`; `verify-decl-body-slicers`
`population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`,
`DECL-BODY SLICERS OK`, `tracked files read` **1192 → 1193** (the new test file).
No `--no-verify`.
