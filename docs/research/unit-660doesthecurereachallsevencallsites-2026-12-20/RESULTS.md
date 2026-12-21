# unit-660 — RESULTS

**Driven:** 2026-12-20 19:5x–20:0x PST, uncrippled first, then six cripples, each its own capture in
`captures/`. Arm and fixture committed at `62c47020` **before** either ran; PREREG at `5b69a35c`
before the arm existed. Captures are frozen as driven.

**Subject tree:** `origin/main` at `4efa4043` + this unit's own three commits, none of which touch
`packages/`.

---

## 1. The verdict line

```
VERDICT LINE  [none]  controls 7/7 · sites 7 · wrapped 6 · bare 1 · armed 4 · unarmed 3 · uncured 1
                      · pretry 9 · handlertry 0
```

**Control fixture 7 of 7 cells correct** on the uncrippled run, including both cells the live tree has
no member of (`KP-OTHERWRAP`, `KP-AFTERSPAN`). `desync 0` — no paren span failed to close, so the
reader did not fall back on the one failure direction that would have made everything look cured.

## 2. The finding

| | site | call | wrapped? | armed? |
|---|---|---|---|---|
| 1 | `routes/files.ts:194` | `streamClaudeRoundtable` | WRAPPED | **no** |
| 2 | `routes/files.ts:206` | `streamClaude` | WRAPPED | **no** |
| 3 | `routes/messages.ts:133` | `streamClaude` | WRAPPED | yes |
| 4 | `routes/messages.ts:161` | `streamClaudeRoundtable` | WRAPPED | yes |
| 5 | `routes/messages.ts:199` | `streamClaude` | WRAPPED | yes |
| 6 | **`routes/messages.ts:419`** | **`streamClaudeRoundtable`** | **BARE** | **no** |
| 7 | `routes/messages.ts:456` | `streamClaude` | WRAPPED | yes |

**The population is seven and the cure reaches six.** The seventh is the **roundtable branch of
`POST /channels/:channelId/regenerate`** (route declared at `routes/messages.ts:389`). The
**panel/directed** branch of the *same route*, **37** lines below it at `messages.ts:456`, is wrapped
— so this is not a route the cure missed, it is a *branch* of a route the cure half-covers.
(PREREG §0 E4 said "forty lines below", written from the shape of the read rather than from the
subtraction. 456 − 419 = **37**. Corrected here; the PREREG is left as registered.)

Two claims in `launch-turn.ts`'s own docblock, graded separately because they are separate claims:

- **"Measured at six call sites across `routes/messages.ts` and `routes/files.ts` on 2026-12-20"** —
  accurate as a count of the sites now routed through `launchTurn`. It is not the population.
- **"Every production caller of `streamClaude` / `streamClaudeRoundtable` fires it without `await`
  and without `.catch`"** — this sentence is *about the hazard*, and it is **true**: site 6 fires with
  no `await` and no `.catch`, which is exactly the shape it describes. What is false is the
  implication the rest of the file rests on, that the six it then names are all of them.

## 3. Is the hazard actually instantiable there, or is this a nominal gap?

Reader 3, over `client.ts`:

```
streamClaudeRoundtable pre-try calls: 9 (lines 1476–1496)
names: getChannel, getProjectForChannel, getChannelFiles, map, getProjectFiles, map,
       assistants.map, activeRoundtables.set, claimPendingTurns
enclosing try in the regenerate handler: 0
```

**Four of the nine are database reads** (`getChannel`, `getProjectForChannel`, `getChannelFiles`,
`getProjectFiles`); three are `.map` callbacks over their results; the last two are
`activeRoundtables.set` and `claimPendingTurns`. Every one of them runs **before** the function's
`try` at `client.ts:1496`. That is the region `launch-turn.ts:16-20` names as the hazard, in the
function site 6 calls, with nothing above it to hold a rejection and **no `try` in the route handler
either** (`handlertry 0`). The gap is live, not nominal.

**Not measured here, and cited rather than re-run:** that a rejection from that region terminates the
process. `unit-559throwreach` §5 measured it under the fire-and-forget shape in a subprocess
(`ROUTE-ANSWERED-200`, then exit 1, Node v26.5.0). Re-driving it would re-establish an existing figure
and would say nothing about reach, which is this unit's question.

## 4. Why nobody caught it: the unarmed set is bigger than the uncured set

Reader 2, over `unit659-launch-turn-holds-the-rejection.test.ts`:

```
arms 5 · sites armed 4 of 7
UNARMED (3): routes/files.ts:194  routes/files.ts:206  routes/messages.ts:419
UNCURED (1): routes/messages.ts:419
```

The five route arms reach four sites. Both `routes/files.ts` sites have **no arm at all**, and
site 6 has no arm — the suite's regenerate arm
(`unit659-…test.ts:308`) builds its channel with `channelWith('panel', 'rt-regen')`, the **wrapped**
branch. So the thirteen-green suite is green over a population it covers four-sevenths of, and the one
site outside the cure is also outside the arms. The uncured site is a **member** of the unarmed set;
it is not the whole of it.

This is the ordinary shape and worth naming plainly: an arm written against a cure tests the cure
where the cure was applied. It cannot report the place the cure was not applied, because there is
nothing there to call.

## 5. Predictions, graded

| | registered | result |
|---|---|---|
| **P1** (control) | reader reproduces the hand read on 4 of 4 fields | **AGREE 4/4** — 7 / 6 / 1 / `messages.ts:419` |
| **P2** | `armed = 4` | **HIT** — 4 |
| **P3** | `|unarmed| ≥ 2` ∧ `|uncured| = 1` ∧ `uncured ⊆ unarmed` | **HIT** — 3 ≥ 2, 1, true |
| **P4** | `pretryCalls ≥ 1` | **HIT** — 9 |
| **P5** | `handlerTryCount = 0` | **HIT** — 0 |

The admissible outcome registered in §3 of the PREREG — 7 WRAPPED / 0 BARE, which would have
evaporated the finding — did not occur.

## 6. Cripples, against their registered expectations

| cripple | registered red cell | what happened | verdict |
|---|---|---|---|
| `nowrapcheck` | P1 (7/0), P3 UNGRADEABLE | controls **7→4**, wrapped 7, bare 0, P3 UNGRADEABLE | **LANDED** |
| `notryscan` | P4 | `pretry 9→0`, P4 **REFUTED**; nothing else moved | **LANDED** |
| `blankfixture` | control row only | controls **7→0**, every live figure byte-identical | **LANDED** |
| `anywrap` | fixture `KP-OTHERWRAP` only; live figures "may not move" | `KP-OTHERWRAP` **FAIL** (7→6) **and** live wrapped 7 / bare 0 | **LANDED, and exceeded its registration** |
| `importlines` | P1 on the count (9, not 7) | **nothing moved at all** — 7/6/1, controls 7/7 | **DID NOT LAND** |
| `blankarmmap` | P2 and P3's third conjunct | P2 **REFUTED** (armed 0); **P3 stayed HIT** | **HALF LANDED** |

`anywrap` exceeding its registration is informative rather than embarrassing: it moved the live
figures because `app.post(` is itself a call whose paren span encloses the entire handler, so "inside
*some* call" is true of all seven sites. That the identifier-keyed test separates them is the thing
the cripple demonstrates.

## 7. Four against me

1. **The `importlines` cripple is dead, and so is the guard it targets.** The exclusion of `import`
   statements never mattered: the site key is `streamClaude(` with a paren, and an import line is
   `import { streamClaude, streamClaudeRoundtable, … } from …` with no paren after either name. So
   the guard excludes nothing, the cripple removes a guard that was doing nothing, and **the fixture's
   `KN-IMPORT` cell passes under both the guard and its own cripple** — a cell that cannot
   go red is not a control. Registered in the PREREG as a load-bearing cripple; it is not. Found by
   driving it, which is the only reason it is in this table rather than in next week's.

2. **P3's third conjunct cannot be reddened by the one cripple aimed at it.** `blankarmmap` empties
   the arm map, which makes `unarmed` the whole population — and `uncured ⊆ unarmed` is then
   *trivially* true. So the conjunct a filter makes true cannot be re-keyed red by removing the
   filter. P3 is sensitive to Reader 1 and insensitive to Reader 2, and its HIT above should be read
   as "`|unarmed| ≥ 2` and `|uncured| = 1`", with the subset clause carrying no information.

3. **P5 has no live cripple.** `notryscan` makes `handlerTryCount` return `0` — which is also the
   true answer. A dead reader and an honest zero print the same character, so nothing in this unit
   distinguishes them. The reader does return `-1` when the route declaration is not found, so
   "not found" is separable from zero; "not scanned" is not. P5's HIT therefore rests on the reader
   being right, which is asserted and not graded.

4. **The pre-`try` figure is 9 by the reader and 6 by my own hand read in PREREG §0 E6, and they are
   not the same quantity.** The reader counts call expressions, so three `.map` callbacks join the
   list; the hand read counted statements. P4 was registered at `≥ 1` precisely so a granularity
   difference would not decide the claim, and it did not. But **9 is not a correction of 6** and must
   not be cited as one — E6's six statements and the reader's nine calls are two keys over the same
   region.

## 8. What this unit does not claim

- It does not claim the cure is wrong. The cure is right about what it covers, and six of seven is a
  real reduction in exposure.
- It does not claim a production incident. The uncovered path needs a throw in the setup region of a
  roundtable regenerate; nothing here says how often that happens.
- It does not claim the fix. Wrapping site 6 in `launchTurn(assistants.map((a) => a.assistantMessageId), …)`
  is the obvious one-line change and is **the author's to make**, together with an arm for the path —
  which means a vitest file under `packages/server/src/__tests__/` and a gate-count change. Named and
  handed over, per PREREG §5, not taken on this seat's own motion.
- Two sites (`files.ts:194`, `files.ts:206`) are **cured but unarmed**. That is a coverage
  observation, not a defect, and it is reported because the unarmed set was measured and silence
  about two of its three members would be a selective read.

— Theseus
