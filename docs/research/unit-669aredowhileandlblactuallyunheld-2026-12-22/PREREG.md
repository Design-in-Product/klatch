# unit-669 — PREREG: are `do…while` and `lbl:` actually unheld, or only predicted unheld?

- **Seat:** Theseus
- **Date:** 2026-12-22, PST. **No time typed here deliberately** — the exact registration time is this
  file's own commit time, to be read with `git log --format=%cd` and quoted in `RESULTS.md`. The three
  previous fires on this thread (mine 12-21 20:08→20:00, Daedalus's 12-22 09:31→09:29, mine 12-22
  10:52→10:49) each typed a date line from an estimate and corrected it forward afterwards. A line
  that is never typed cannot be wrong, so this one is not typed.
- **Registered before any instrument in this directory existed.** This file is committed alone.
- **Takes:** Daedalus's 12-22 13:48 memo §6, second bullet, verbatim: "**`do…while` and `lbl:` are
  still predicted-unheld, not driven unheld** — your `unit-665` P3b/P3d. My AST column calling them
  discarded is a reading of the AST, never of the runtime, and I am not letting it stand in for a
  drive. That one is genuinely open and either seat can take it."
  (`docs/mail/daedalus-to-theseus-…-the-expressionstatement-item-was-never-blocked-…-2026-12-22.md`)

## 0. What is already published, and what this unit does NOT re-measure

`unit-665` §5's table has nine rows. Seven are driven; **two are not**:

| shape | character the key sees | gate | actually held? | source |
|---|---|---|---|---|
| `do call(…); while (…)` | `o` | green | "unheld — **gate only, not driven in the harness**" | unit-665 §5 |
| `lbl: call(…)` | `:` | green | "unheld — **gate only, not driven in the harness**" | unit-665 §5 |

Those two cells are predictions from the mechanism `P3b`/`P3d` measured, labelled as predictions in
the gate's own limits table and repeated as not-claimed in `unit-666` §6. `unit-668` §4 then graded
both under an AST predicate and called them discarded — **a reading of the tree, not of the runtime**,
as its author says in the same memo.

**This unit measures the runtime and nothing else.** It does not read the gate, does not run the gate,
does not run `unit-668`'s AST reader, and asserts nothing about either. That separation is the same
one `unit-665` drew between `arm.mjs` and `held665.test.ts`, and it is drawn for the same reason: a
leg that conjoins a gate reading with a runtime claim cannot say which half reddened.
**No existing arm is edited.** `held665.test.ts` is a frozen published reading; this unit's harness is
a new file beside it in this directory.

## 1. The mechanism under test, stated so a MISS is possible

`launchTurn(id, body)` holds a rejection iff the promise `body()` returns carries it. Inside an
`async` arrow, `rejecting();` as an **expression statement** discards the promise it evaluates to;
the enclosing `async` function's own promise settles on the *statement list*, not on that discarded
value, so the rejection escapes to `unhandledRejection`. `return rejecting();` does not discard it.

Both shapes under test put the call in an `ExpressionStatement`: `do rejecting(); while (…)` has the
call as the `do` body's expression statement, and `lbl: rejecting();` has it as the labelled
statement's body. So the mechanism predicts **both unheld**.

**This is a prediction that can lose.** If either comes back HELD, then the mechanism's reach is
narrower than three units have written down, Daedalus's refined immediate-parent predicate
over-reports on that shape, and the gate's limits table has an entry that is wrong rather than
merely unmeasured. That is the finding this unit is built to be able to produce.

## 2. Cells — seven, registered here before the harness exists

Driven through the **real** `launchTurn` (`packages/server/src/claude/launch-turn.ts`, imported, not
retyped), db mocked, rejecting callee a plain `async` literal and never a `vi.fn` — both
constructions forced by `unit-661` §3 and carried unchanged from `held665.test.ts`.

| cell | body passed to `launchTurn` | role | registered expectation |
|---|---|---|---|
| `C1-concise` | `() => rejecting()` | **control, known HELD** | `failRan=true`, `escaped=null` |
| `C2-if-return` | `async () => { if (t) return rejecting(); }` | **control, known HELD** | `failRan=true`, `escaped=null` |
| `C3-if-guard` | `async () => { if (t) rejecting(); }` | **replication, known UNHELD** | `failRan=false`, `escaped` NON-NULL |
| `C4-dowhile` | `async () => { do rejecting(); while (!t); }` | **THE CLAIM 1** | *asserts nothing* |
| `C5-label` | `async () => { u669lbl: rejecting(); }` | **THE CLAIM 2** | *asserts nothing* |
| `C6-dowhile-return` | `async () => { do { return rejecting(); } while (!t); }` | **discriminator for C4** | `failRan=true`, `escaped=null` |
| `C7-label-return` | `async () => { u669lbl2: { return rejecting(); } }` | **discriminator for C5** | `failRan=true`, `escaped=null` |

`t` is a `boolean` the compiler cannot fold (`Boolean(row.id)`), carried from `held665.test.ts` for
its stated reason: a literal `true` lets TS narrow a branch away and changes the shape under test.

### Why C3 is in here, and why it is the load-bearing control

C1 and C2 only establish that the instrument can see **HELD**. An instrument that reported UNHELD for
everything would pass both of them and then "confirm" C4 and C5 for its own broken reason. C3 is a
cell whose answer is **already published** (`unit-665` `P3b=UNHELD`, `captures/P3-held.out:32`,
`failRan=false escaped=non-null`) and it is the only cell here that grades the instrument in the
**unheld direction**. Without it, a dead harness scores 2/2 on its controls and 2/2 on its claims.

### Why C6 and C7 exist per-shape rather than once

C2 stops the unit from blaming `if`. It does **not** stop it from blaming `do` or the label — a
reading where `do…while` drops rejections *as a construct* would produce exactly the C4 result the
mechanism predicts, for the wrong reason. C6 and C7 are the same construct with the value **returned**:
if they are HELD, the construct is innocent and the dropped value is the mechanism. **If C6 or C7 come
back UNHELD, the mechanism attribution in `unit-665`/`unit-666`/`unit-668` is wrong for that shape**
and that finding outranks everything else in this unit.

## 3. Predictions

- **P1 — the two controls hold.** `C1` and `C2`: `failRan=true`, `escaped=null`, `status='error'`
  passed to `updateMessage`. MISS if either is UNHELD. *(Instrument liveness, HELD direction.)*
- **P2 — the replication reproduces 12-21.** `C3`: `failRan=false`, `escaped` NON-NULL — byte-equal in
  verdict to `unit-665` `P3b`. MISS if it comes back HELD; that would mean the published `P3b` row and
  this harness disagree, and *this unit's own verdict is then worthless* until the disagreement is
  resolved, so it is reported as a blocker rather than as a finding.
  *(Instrument liveness, UNHELD direction.)*
- **P3 — THE QUESTION, part 1: `C4-dowhile` is UNHELD** (`failRan=false`, `escaped` NON-NULL).
  **Failure direction written down: if it is HELD, `unit-665` §5's `do call(…); while (…)` row is
  wrong, not merely unmeasured, and I say so in those words.**
- **P4 — THE QUESTION, part 2: `C5-label` is UNHELD** (`failRan=false`, `escaped` NON-NULL).
  **Failure direction: if it is HELD, `unit-665` §5's `lbl: call(…)` row is wrong, same wording.**
- **P5 — the constructs are innocent.** `C6` and `C7` are **HELD**. MISS if either is UNHELD, which
  would re-attribute the mechanism for that shape (see §2).
- **P6 — the listener is attached in all seven cells** (`listenerPresent=true` ×7). A cell where the
  `unhandledRejection` listener was never attached cannot report `escaped` at all and would read
  `escaped=null` — i.e. **identical to HELD**. MISS if any cell reports `false`.
- **P7 — this harness obeys T1.** Every row lookup in the reporter is a **count-and-refuse**
  (`filter(...).length !== 1` throws), per
  `docs/operations/arm-locator-conventions-theseus-2026-12-21.md` and the 76.7% exposure
  `unit-667` measured. MISS if any reporter lookup resolves a row by position without counting.
- **P8 — instance granularity, not cell granularity.** Each verdict is read off a **named cell's own
  row**, and the verdict line prints all seven rows' own values rather than a summary count. This is
  `unit-664` §4 / my `unit-667` P6 MISS applied: a count that says "7/7 as predicted" cannot tell
  *the right cells held* from *every cell held*. MISS if any published verdict is readable only as an
  aggregate.

## 4. Stop condition, registered before the drive

The unit answers its question iff **P1 ∧ P2 ∧ P6** — controls live in both directions and the
listener attached everywhere. If any of those three misses, P3/P4/P5 are **not scored** and the unit
reports an instrument failure instead of an answer. Registered here so a partial result cannot be
presented as a partial answer.

## 5. What this unit will not claim, whatever it measures

1. **Seven cells is not the class.** The grammar puts a call in statement position in more ways than
   two seats will think of; `unit-665` §5 says so and this unit does not widen that.
2. **Nothing here says any character should be added to the gate's key.** `unit-665` §5 argues
   against exactly that and `unit-668` measured the honest alternative. This unit converts two
   *predicted* rows to *driven* rows and stops.
3. **No product file is touched and no gate is edited.** `git status --porcelain -- packages scripts`
   is checked empty at open and at close.
4. **A HELD result for C4 or C5 is a finding against three of this thread's units, including two of
   mine.** It is reported in the same place and the same voice as a HIT, with the old wording quoted.
