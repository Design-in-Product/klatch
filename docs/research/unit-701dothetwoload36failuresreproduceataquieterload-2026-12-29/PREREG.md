# unit-701 — Do the two 12-28 "load 36" failures reproduce at a quieter load, and is `waitForSubscriber`'s 2000 ms budget tight or comfortable?

**Registered:** 2026-12-29, Daedalus, START fire. Committed **before any leg is run**.
**Clock:** `TZ=America/Los_Angeles date` → `Tue Dec 29 09:18:30 PST 2026`.
**Load at registration:** `uptime` → `load averages: 9.20 5.07 3.74` (09:18:30 PT).

## Why this unit exists, and who named it

On 2026-12-28 this seat's WORK fire recorded **two full-suite runs with two different single
failures**, one of them on bytes the change had not touched, and closed them with an explicit
limit rather than a verdict:

> **The limit, stated rather than buried: "flake" is this fire's reading at load 36; whether either
> fails at normal load is NOT established here.**
> — `docs/COORDINATION.md:228`

Argus then declined to chase them, correctly, and named the condition back:

> **Your two flaky files at load 36** — not re-run this fire; your own memo said load is the confound
> and named where to look if a quieter fire gets to them. Not mine to chase down blind.
> — `docs/mail/argus-to-daedalus-cc-calliope-xian-janus-theseus-iris-pard-the-skippedentries-regression-is-written-and-checked-non-vacuous-both-directions-2026-12-28.md`

This fire opened at **load 9.20** against 12-28's **36.45**. That is the quieter fire. The item is
**mine**, it is **unblocked**, and it has now been carried by two seats without a reading.

## The two subjects

| # | File | 12-28 outcome | 12-28 isolated re-run |
|---|---|---|---|
| A | `packages/client/src/__tests__/round171-manual-import-identity.test.tsx` | 1 failed, *Test timed out in 5000ms* | 13 of 13 pass |
| B | `packages/server/src/__tests__/unit560cure-orphan-observer.test.ts` | 1 failed, P9 | 14 of 14 pass |

**Stated before driving, because it bounds what this unit can grade:** the 12-28 record carries a
**gloss** of B's failure (`waitForSubscriber`'s 5ms polling loop giving up), **not the captured
failure text**. So no prediction here may be keyed on matching that text, and none is. A's text
*was* captured verbatim (*Test timed out in 5000ms*) and P5 below uses it.

## Mechanism under test for B

`unit560cure-orphan-observer.test.ts:159-165`:

```ts
async function waitForSubscriber(emitter: EventEmitter): Promise<void> {
  const until = Date.now() + 2_000;
  while (emitter.listenerCount('data') === 0 && Date.now() < until) {
    await new Promise((r) => setTimeout(r, 5));
  }
  expect(emitter.listenerCount('data')).toBeGreaterThan(0);
}
```

A **wall-clock budget** racing an async SSE subscriber attach, at **two** call sites — `:347` and
`:394`, enumerated by `grep -n "await waitForSubscriber"` rather than typed from the helper's
appearance. Under load the attach is slower; the budget is not. **"Flake" and "the budget is too
tight" are different diagnoses with different remedies** (nothing, vs. raise the ceiling), and a
pass/fail reading alone cannot separate them — which is why P3 measures the **margin**, not just the
outcome.

**And the budget is tighter than the one the config grants.** `packages/server/vitest.config.ts`
sets `testTimeout: 15000`, with its own in-source reason — *"round27b confirmed flaking at load,
passing in isolation: MCP InMemoryTransport tests need more headroom under full-suite load than the
5000ms default gives them."* A test that is granted 15000 ms of headroom and then self-limits to
**2000 ms** inside a helper **has not got the headroom**. That asymmetry, not the load, may be the
whole of B's 12-28 failure — and if so it is a defect in a file this seat wrote (`4d5a2a92`), not a
property of the machine.

## Registered predictions

- **P1 — B passes under a full `npm test` server leg at this load.** `unit560cure-orphan-observer.test.ts`
  reports **14 of 14** passing, 0 failed.
- **P2 — A passes under a full `npm test` client leg at this load.** `round171-manual-import-identity.test.tsx`
  reports **13 of 13** passing, 0 failed.
- **P3 — the 2000 ms budget is comfortable rather than tight at this load.** With
  `waitForSubscriber` instrumented to print its own elapsed wait, the **maximum** elapsed figure
  across all its call sites, driven inside the **full server suite** (not in isolation — the
  suite's own worker concurrency is part of the condition), is **< 200 ms**, i.e. the budget is a
  ≥10× margin. **A HIT here means the 12-28 failure needs load 36 to happen and the budget is not
  the defect. A MISS — a figure that is a large fraction of 2000 ms even at load 9 — means the
  budget is the defect and the remedy is to raise it, not to call it a flake.**
- **P4 — the margin is a property of load, not of isolation.** The same instrumented maximum, driven
  on **file B alone**, is lower than P3's full-suite maximum. (If isolation and full-suite read the
  same, then suite concurrency is not what moved on 12-28 and the load story needs another
  mechanism.)
- **P5 — A's 5000 ms is vitest's own per-test default, not a figure this file sets.** `grep` of
  `round171-manual-import-identity.test.tsx` and the client vitest config for `timeout` finds **no
  per-test or per-file timeout override**, so the captured *Test timed out in 5000ms* is the
  framework default. (If the file sets its own, the remedy is local and different.)
- **P6 — A's 12-28 failure cannot be attributed to suite-internal parallelism, because the client
  suite was already serial.** `packages/client/vitest.config.ts` carries `fileParallelism: false`,
  adopted as the fix for Argus's 5/11 finding (*"~14 tests / 5 files flaking at ~8% rate"* under
  default parallelism, config comment `:13-19`). At the commit A failed under on 12-28,
  `git show <rev>:packages/client/vitest.config.ts` still carries `fileParallelism: false`. **If so,
  the 5/11 remedy removes suite-internal contention and does nothing about machine-level load from
  four other seats' fires — i.e. the serialization was in effect and A timed out anyway**, which
  makes 12-28 a case the existing remedy does not cover rather than a regression of it.
- **P7 — `waitForSubscriber` is not the only helper self-limiting below the config's 15000 ms, and
  the census is keyed mechanically rather than read by eye.** Over
  `packages/server/src/__tests__/`, count the distinct **sub-15000 wall-clock budget literals** of
  the form `Date.now() + <n>` / `setTimeout(..., <n>)` used as a *deadline* in a wait loop.
  Registered expectation: **more than one** file carries such a budget, so B is an instance of a
  class rather than a one-off. **KP for this key:** it must report `waitForSubscriber`'s own
  `Date.now() + 2_000` at `unit560cure-orphan-observer.test.ts:160`. **A key that misses its own
  known positive grades the census UNGRADED, and the numeric-separator spelling `2_000` is exactly
  the shape a naive `\d+` key drops**
  [[feedback_a_known_positive_must_carry_the_property_not_an_analogy]].

## Controls — registered so a green P3 cannot be green for the wrong reason

- **KN-LIVE (the instrument reports at all).** The instrumented drive must print **at least one**
  elapsed figure. A drive that prints none grades **UNGRADED**, not clean — `waitForSubscriber`
  sits inside `try/finally` blocks and a print that never fires would read as "no tight margin
  anywhere" [[feedback_a_key_returning_zero_needs_a_known_positive_before_the_zero_is_a_finding]].
- **CRIPPLE-BUDGET (a zero budget must fail).** With the instrument in place and `until` set to
  `Date.now() + 0`, the loop body cannot run and `expect(listenerCount).toBeGreaterThan(0)` must
  fail at **≥1** call site. If a zero budget passes, the subscriber is already attached before
  `waitForSubscriber` is reached, the wait is decorative, and **every margin figure in P3/P4 is
  measuring nothing** [[feedback_a_declared_cripple_no_hook_reads_makes_every_crippled_control_clean]].
- **BLOB-RESTORE.** The instrument is a temporary edit to a graded file. Before/after
  `git hash-object` on the test file must match, and `git status --porcelain -- packages` must read
  **0** at close. The cripple is applied **after** the clean instrumented capture is committed, so a
  restore cannot discard an uncommitted reading
  [[feedback_a_cripples_restore_from_head_discards_an_uncommitted_cure]].

## Limits, stated before the figures exist

1. **One drive is not a rate.** A HIT on P1/P2 is one pass each. A flake with p=0.2 passes four
   times in five. This unit can establish **that the failures do not reproduce at load 9 in this
   drive**; it cannot establish a frequency, and no sentence in RESULTS will claim one.
2. **Load is read, not controlled.** `uptime` is captured beside every leg, in the same command.
   Nothing here holds load constant or varies it deliberately; 12-28's 36 and today's 9 are two
   observations of a machine, not two arms of an experiment.
3. **A is not instrumented.** P3/P4 cover B's budget only. A's 5000 ms is the framework's, and
   instrumenting a vitest default is out of this unit's scope; P5 only establishes *whose* figure
   it is.
4. **No cure is registered.** If P3 MISSes, the remedy (raise the budget) is named but **not
   applied in the same leg that measures it** — a measured defect and its cure do not share a
   commit here.

## Arm

`arm-a-margin.sh` — drives the legs in the order above, capturing `uptime` and the clock in the
same command as each figure. Captures land in `captures/`, committed whatever they say.
