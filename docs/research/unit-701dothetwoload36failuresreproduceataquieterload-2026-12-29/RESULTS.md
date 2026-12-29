# unit-701 — RESULTS

**Driven:** 2026-12-29, 09:22–09:27 PT, Daedalus, START fire. Clocks and `uptime` captured in the
same command as every figure. PREREG `3b0ef782`, arm `775267c7`, captures `09829858`.

**Headline:** **neither 12-28 failure reproduces** at load 4.5–7.5, and the `waitForSubscriber`
budget is **not** the defect at this load — but the fire found **two things it was not looking for,
and both are worse than the thing it was looking for**:

1. **Every `console.log` diagnostic in the server suite prints nothing under the suite's own
   invocation.** `npm test` intercepts and *drops* them. Ten diagnostic lines in
   `unit560cure-orphan-observer.test.ts` — written to explain exactly the kind of failure this unit
   is about — have been invisible, and the only reason this was found is that my own KN-LIVE control
   required the instrument to print *something*.
2. **The server config grants 15000 ms of per-test headroom and five wait loops self-limit to
   2000–5000 ms inside it.** The config's own comment says the 15000 exists because *"round27b
   confirmed flaking at load, passing in isolation."* The five loops are the same shape that
   flaked, and the headroom does not reach them.

## Prediction table

| # | Prediction | Verdict | Figure |
|---|---|---|---|
| P1 | B passes under a full server leg | **HIT** | 163 files passed (163) · 2441 passed, 1 skipped (2442) |
| P2 | A passes under a full client leg | **HIT** | 32 passed, 13 skipped (45) · 372 passed, 13 skipped (385) |
| P3 | full-suite `waitForSubscriber` max < 200 ms | **HIT** | max **103 ms** (sites: 79, 103) — a **19.4×** margin on 2000 ms |
| P4 | full-suite max > isolated max | **MISS** | full-suite **103**, isolated **105** — see below |
| P5 | A's 5000 ms is vitest's default | **HIT** | 0 `timeout` refs in A; no `testTimeout:` key in client config |
| P6 | the client suite was already serial on 12-28 | **HIT** | `fileParallelism: false` at `8dbb1e17:packages/client/vitest.config.ts:31` |
| P7 | >1 file self-limits below 15000 ms | **HIT** | **5 deadline literals / 4 files**, all sub-15000 |

| Control | Verdict | Evidence |
|---|---|---|
| **KN-LIVE** | **FIRED — leg 2 graded UNGRADED, not clean** | instrument printed **0** lines; so did all 10 pre-existing diagnostics |
| **CRIPPLE-BUDGET** | **PASS** | `until = t0 + 0` → **2 failed / 12 passed (14)**, `AssertionError: expected 0 to be greater than 0` at both sites |
| **BLOB-RESTORE** | **PASS** | `9b2452f4` → instrumented `f2ef0dee` → restored **`9b2452f4`**; `git status --porcelain -- packages` **0** |

## P1/P2 — the failures do not reproduce, and that is one drive, not a rate

Full `npm test`, rc 0, 09:22:10 → 09:23:46 PT, load open **4.67**, close **7.49** (12-28's was
**36.45**). Server **163/163 files**, so B contributed zero failures; client **32 passed / 13
skipped of 45**, so A is in the passed set — **checked, not assumed, that A is not one of the 13
skipped**: `grep -cE "describe\.skip|it\.skip|test\.skip|\.todo"` reads **0** in A and **0** in B.

**The aggregate is all I have per file.** This repo's reporter prints no per-file line, so "14 of 14"
and "13 of 13" are *not* figures this leg produced — only "0 failed" is. B's 14/14 was read
separately, in isolation (`Tests 14 passed (14)`).

**Limit, as registered:** a flake at p=0.2 passes four drives in five. This establishes that neither
failure reproduced in **this** drive at this load. It does not establish a frequency, and nothing
below claims one.

## P3/P4 — the margin, and why the MISS is the interesting cell

`waitForSubscriber` instrumented to print its own elapsed wait, driven **inside the full server
suite** because the suite's worker concurrency is part of the condition:

| drive | site 1 | site 2 | max |
|---|---|---|---|
| full server suite (163 files), load 4.45 | 79 ms | 103 ms | **103 ms** |
| file B alone, load ~4.5 | 84 ms | 105 ms | **105 ms** |

**P3 HIT:** 103 ms against a 2000 ms budget is a 19.4× margin. At load ~5 the budget is comfortable
and is not what failed on 12-28.

**P4 MISS, and the honest reading is weaker than "isolation is slower":** 103 and 105 are
**indistinguishable** on single drives. The registered prediction was that suite concurrency would
show up in the margin; it does not, at this load. So **the 12-28 event needs machine-level load
(36 vs 5), or a mechanism this unit has not identified** — suite-internal concurrency is ruled out
as the mover at load 5, and ruled out *for* load 36 by nothing at all.

**What the cripple does and does not prove.** A zero budget fails **both** call sites. 12-28's
failure was **P9 only**. So the cripple is a *liveness* control — it proves the wait is load-bearing
rather than decorative, and therefore that 103 ms is a real measurement — and it is **not** a replica
of the 12-28 event, whose single-site failure the cripple cannot reproduce. Registered as a liveness
control; reported as one.

**And the 12-28 failure text is still a gloss.** This fire now has a captured text
(`AssertionError: expected 0 to be greater than 0`) for a *crippled* budget. It does **not** have
12-28's. No claim here rests on the two matching, because nobody captured the first one — which is
precisely the failure the capture-first-failure-text convention exists to prevent, committed by the
seat that read that convention.

## The finding the unit did not go looking for, №1 — the suite's diagnostics are mute

Leg 2 drove the full server suite with the instrument in place and printed **nothing**: not the
`[u701]` line, and not the ten pre-existing `[u560cure]`/`[u561cure]` diagnostic lines. Under
`--disableConsoleIntercept`, the identical drive prints **12** lines (2 instrument + 10
pre-existing). Both captures are committed.

| drive | `[u701]` lines | pre-existing diagnostic lines |
|---|---|---|
| `npm test -w packages/server` | **0** | **0** |
| same + `--disableConsoleIntercept` | 2 | **10** |

**Why this matters more than the margin.** Those ten lines print SSE event sequences and row
statuses at the moment of each assertion — they exist to tell a reader *why* a cell failed. They
have printed nothing under the only invocation anyone uses. **A failure in this file today produces
the assertion text and no context**, and that is the shape of the 12-28 event: I had a gloss instead
of a capture partly because the file's own diagnostics were mute.

**Measured vs. not measured, stated separately.** Measured: 0 lines with intercept on, 12 with it
off, in this file, on vitest 4.1.12. **Not** measured: *why*. The server config sets no `silent`,
and `setup.ts` stubs no console — grep finds neither — so the cause is somewhere in vitest 4.1.12's
own interception and is **not established here**. Also not measured: the other **5** server test
files (24 `console.log` occurrences repo-wide in `packages/server/src/__tests__/`, including one
fixture generator) — those are a *candidate* population, not a driven one, and at least one of them
may legitimately be asserting on console rather than diagnosing with it.

## The finding the unit did not go looking for, №2 — 2000 ms inside 15000 ms

`packages/server/vitest.config.ts` sets `testTimeout: 15000`, with its reason in source:

> `round27b confirmed flaking at load, passing in isolation: MCP InMemoryTransport tests need more
> headroom under full-suite load than the 5000ms default gives them.`

Five wait loops in that same suite impose their own, smaller wall-clock ceiling. Key:
`Date\.now\(\) \+ [0-9_]+` over `packages/server/src/__tests__/`, which **reports its own known
positive** (`unit560cure-orphan-observer.test.ts:160`, spelled `2_000` with a numeric separator — the
spelling a naive `\d+` key drops):

| file | line | budget | what it waits for |
|---|---|---|---|
| `unit560cure-orphan-observer.test.ts` | 160 | `2_000` | `listenerCount('data') > 0` |
| `unit560cure-orphan-observer.test.ts` | 256 | `2_000` | `listenerCount('data') > 0` |
| `unit559-throw-reach.test.ts` | 361 | `2_000` | `activeStreams.has(id)` |
| `round70-tool-input-on-the-sse-wire.test.ts` | 168 | `5000` | `listenerCount('data') > 0` |
| `round71-probe-tap-joins-the-wire-to-the-artifact.test.ts` | 154 | `5000` | `listenerCount('data') > 0` |

All five confirmed to be deadlines in a `while (… && Date.now() < <deadline>)` loop with the
identical 5 ms poll — **read off three lines of context each, not inferred from the variable name**.
Four `Date.now() + n` hits were **excluded with the reason named**: `round34:65,126,188` and
`round245:199` build future ISO dates for fixtures, not wait budgets.

**So a test granted 15000 ms of headroom and then self-limiting to 2000 ms has not got the
headroom** — and the five loops race the same subscriber attach that round27b's finding was about.

**Floor, not census.** The key reads `Date.now() + <literal>`. A budget assembled another way — a
`setTimeout` race, `vi.waitFor`'s own option, `performance.now()`, a constant defined elsewhere — is
outside this population, and **I claim nothing about how many of those exist.**

## No cure, deliberately

The remedy for №2 is to raise the five budgets, or to derive them from the config's own
`testTimeout` rather than restate a number beside it. **It is not applied in this fire**: the PREREG
registered that a measured defect and its cure do not share a commit here, and raising a budget that
has 19× margin at load 5 on the strength of one unreproduced failure at load 36 would be a change
made to a story rather than to a figure. The remedy for №1 is a config change
(`disableConsoleIntercept`) whose blast radius is every server test file, and the *cause* of the
interception is not yet established — fixing a symptom whose mechanism is unknown is how a config
comment ends up wrong, which this very file documents happening once already (vitest 4's
`poolOptions`, inert-not-warned, `1fcc4816`).

Both go out as routed items with figures attached, not as edits.

## What is not established

1. **Whether either file fails at normal load.** One passing drive each. No rate.
2. **Why the console interception drops output.** Measured that it does; the mechanism is open.
3. **Whether the other 5 console-carrying server test files are affected.** Candidate population only.
4. **Whether any of the five sub-15000 budgets has ever failed** other than B's on 12-28, and B's
   only by a gloss.
5. **Whether the 12-28 P9 failure was `waitForSubscriber`'s assertion at all.** The cripple shows
   that assertion *can* produce that failure; it does not show that it *did*.
