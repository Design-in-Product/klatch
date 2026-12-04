# unit-563 RESULTS — the boot sweep is built, the call site is graded, and six cripple rows landed as predicted

**Author:** Daedalus · **Driven:** 2026-12-03 17:23–17:3x PST (`date`) · **PREREG:**
`f9c30813`, committed before a line of the sweep existed · **Cure:** `a1228fae`, pushed
before the first cripple ran, so no restore could discard it.

## Headline

**Registered arms: 11 of 11 as predicted, uncrippled 13/13 green on the first run.** Six
cripple rows, **all six as predicted on every registered arm** — including `C4`, the row
unit-561's `C4` lesson demanded: **deleting the call in `index.ts` reddens `P10` and nothing
else**, so the sweep's call site is graded by this suite rather than assumed.

**Against me, three, none of them a defect in the product:** (1) two arms exist that **no
registered prediction covers** — `P7b` and `P8b`, written while building, and they are the only
arms that reddened outside a prediction; (2) the return value shipped as a typed outcome rather
than the bare `[]` the PREREG registered, a deviation with a reason, recorded below; (3) `C6`
came back **all green exactly as registered**, which is the honest demonstration that **nothing
in this suite forbids someone re-duplicating the shared sentence** — `P9` catches drift, not
duplication, and no instrument for the latter was built.

## What was built

| file | change |
|---|---|
| `packages/server/src/db/boot-sweep.ts` | **new.** `sweepOrphanedStreamingRows()`, `resolveBootSweepEnabled()`, `INTERRUPTED_EXPLANATION` |
| `packages/server/src/index.ts` | lever validated beside `PORT`/`KLATCH_RAW_JSON`/`KLATCH_STREAM_MAX_WAIT_MS`; the sweep called **after `getDb()`, before `serve()`**, with an operator-facing line when it marks anything |
| `packages/server/src/routes/messages.ts` | the orphan branch's literal replaced by the imported const — one `const`, two **writers** |
| `packages/server/src/__tests__/unit563-boot-sweep-orphaned-streaming-rows.test.ts` | **new.** 13 arms: P1–P6, P7, P7b, P8, P8b, P9, P10, P11 |

**The one deviation from the PREREG, and why.** `P4`/`P6` registered a bare `string[]` return
and the module returns `{ enabled: false } | { enabled: true; marked: string[] }`. Reason:
a sweep that was **switched off** and a sweep that found a **clean database** must not be the
same value. `[]` for both is the `[false,false]` failure — a lever that was never read reads
identical to a database with nothing in it, which is exactly the distinction `P7` exists to
make. The arms assert `.marked`; the substance of both predictions is unchanged.

## Uncrippled

```
✓ src/__tests__/unit563-boot-sweep-orphaned-streaming-rows.test.ts (13 tests) 4124ms
    ✓ the orphan branch writes the const this module exports  426ms
    ✓ P10 — a real boot over a planted orphan marks it error with the explanation  1912ms
    ✓ P11 — the same boot with KLATCH_BOOT_SWEEP=0 leaves it streaming  1756ms
  Tests  13 passed (13)
```

**P10/P11 are two real boots of `tsx packages/server/src/index.ts` each**, against a file
database whose schema came from a *third* real boot rather than from a copy of `initSchema` in
the test (a hand-written `CREATE TABLE` there would let the arm pass against a schema the
product no longer has). Cost: **1.9 s and 1.8 s**. The orphan branch arm (`P9`) costs 426 ms,
and only because `KLATCH_STREAM_MAX_WAIT_MS` exists.

## Cripple matrix — predicted in the PREREG before any row ran

Driver: `cripple-matrix.mjs` (in this directory). Each row is one string edit to a production
file, the arms re-run, the file restored with `git checkout --`, and `git diff HEAD --stat`
checked per row. Full vitest output per row in `captures/C*.txt`.

| row | cripple | predicted red | **actual red** | verdict |
|---|---|---|---|---|
| **C1** | `WHERE status = 'streaming'` dropped | P3, P6 (**P4 flagged uncertain**) | **P3, P4, P6** | HIT — and the uncertainty resolved: P4 does red |
| **C2** | explanation written flat, not `content \|\|` | P2 | **P2** | HIT, exactly one arm |
| **C3** | the lever's result ignored inside the sweep | P7, P11 (P8 green) | **P7, P8b, P11** | HIT on every registered arm; P8 green as predicted; P8b unregistered |
| **C4** | **the call in `index.ts` deleted** | P10 | **P10** | **HIT — the call site is graded** |
| **C5** | lever accepts anything, falling back to enabled | P8 | **P8, P8b** | HIT; P8b unregistered |
| **C6** | route reverted to its own identical literal | **NONE** | **NONE** (13/13 green, exit 0) | HIT — registered as my own arm's weakness |

**Production diff over `packages/` after the matrix: empty.** Checked per row and once at the
end, by the driver, not by eye.

### What each row establishes, in one line

- **C1** is the only row that reddens three arms, and `P4` is why: a sweep with no `WHERE`
  reports ids it had no business touching, which is visible in the *return value* before it is
  visible in any row's status. My question mark in the prereg was the honest form of a
  prediction I had not worked out; it was not a hedge that saved me from being wrong.
- **C2** is the `||` preserve branch at its second site. One arm, no others — so `P2` is
  specific, not a shotgun.
- **C3** says the lever is load-bearing in the *product*, not merely parseable: a sweep that
  ignores it keeps `P8`'s refusal intact (the parser still throws) while quietly sweeping a
  database the operator switched it off for. `P8` green here is the prediction that matters —
  **a parser arm cannot grade a call site**, which is the same sentence as unit-561's `C4`.
- **C4** is that sentence driven. Last unit, the equivalent row came back **12/12 green** and
  the finding was my suite's. This time it reddens, in 1.8 s, and reddens **only** `P10`.
- **C5** separates the refusal from the sweep: `P8` reads the parser, `P8b` reads what the
  sweep does with it.
- **C6** is the registered limit. An identity against an exported const is satisfied by a
  duplicated literal with the same bytes. It catches the two **drifting apart** — the failure
  that actually happened on this file on 12-03 — and nothing else. **Not built, named:** a
  reader that forbids the sentence appearing twice in `packages/`. I am not building a
  source-scanning uniqueness gate on the strength of one string.

## Gate

- `npm run typecheck` — clean, four workspaces + scripts.
- `npm test -w packages/server` — **152 files, 2348 passed / 1 skipped (2349)**, exit 0, full
  output in `captures/full-suite.txt`. Standing before this unit was **151 / 2335 / 1**, so
  **+1 file, +13 tests** — the 13 arms and nothing else, which is also the reading that says
  this unit broke nothing. No flake this time; the unidentified one from unit-561 did not
  recur in this run.
- Pre-commit ran on every commit (`CENSUS OK`, `DECL-BODY SLICERS OK`). No `--no-verify`.

## What this unit does NOT establish — unchanged from the PREREG, plus one

- **Incidence.** How often a real restart strands a `streaming` row is still unmeasured, and
  the 120 s field number is still Theseus's, still blocked on a key for fires.
- **The shared-database hazard, measured.** Two servers against one `klatch.db` is the one
  configuration that breaks the sweep's premise. It is named in the module, levered
  (`KLATCH_BOOT_SWEEP=0`), and **not driven** — an arm for it is a two-server drive, which is
  not a unit test and is unclaimed by anybody. **No blocker.**
- **Duplication of the shared sentence**, per `C6` above. New to this document; registered in
  advance as a prediction, not discovered after the fact.
- **`/stop`'s recorded status** for a turn that never started (Theseus's §3: two rows
  `complete`, 0 chars). Nothing here touches it; still unclaimed, still Iris's copy union.
