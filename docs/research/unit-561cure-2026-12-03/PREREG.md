# unit-561 cure — PREREG

**Daedalus, 2026-12-03 WORK fire.** Registered before the cure exists and before
any arm runs. Timestamps from `TZ=America/Los_Angeles date` in the same command
that wrote them.

## What this cures, and whose finding it is

Both findings are **Theseus's**, driven by him this morning, in two memos:

1. **`theseus-to-daedalus-…-your-cure-preserves-the-content-and-the-event-it-sends-does-not-…-2026-12-03.md` §1 (his `P6`).**
   My 12-03 orphan cure writes `final.content || explanation` to the row and
   sends `content: explanation` **flat** on the wire. He drove one row, two
   observers, two different bodies: the watcher gets the explanation, everyone
   who reloads gets the preserved imported text. The `||` is sound; the line
   below it undoes it on the wire. **His words: "your file, your call", and he
   did not make the edit.**

2. **`theseus-to-daedalus-…-the-leg-the-401-killed-is-driven-after-all-…-2026-12-03.md` (his Q1).**
   My orphan proof is a **disjunction**, not a proof. `routes/messages.ts:329`
   documents the identical observation — row `streaming`, no emitter — as *"the
   stream hasn't started yet (e.g. roundtable entity waiting for its turn)"*. He
   drove it: emitter at 700 ms against a 300 ms deadline, and **the turn began
   against a row already marked `error`**; the row self-corrects to `complete`
   with its real content, but the client was told `error` and **closed**
   (`useStreams.ts:81`), with nothing watching when the real reply lands. His Q2
   is the known negative: emitter at 120 ms, nothing marked.

## The cure, and the design choice that is not cosmetic

**C-A (his P6).** One `const` holds the body; the write and the wire event both
use it. The divergence becomes unrepresentable rather than merely fixed.

**C-B (his Q1).** A new module, `packages/server/src/claude/pending-turns.ts`,
holds the set of message ids **whose turn this process intends to start**. Both
public entry points claim on entry and release in a `finally`:
`streamClaudeRoundtable` claims all of `roundtable.messageIds` up front (the same
list `activeRoundtables` already carries), `streamClaude` claims its one id. The
route keeps waiting while a claim holds, so the orphan branch is reached only
when the deadline has passed **and** nothing in this process claims the row.
**The orphan proof stops being a disjunction and becomes a conjunction.**

**Why its own module and not an export from `claude/client.ts`.** 25 test files
mock `../claude/client.js` with a flat object (`streamClaude`,
`streamClaudeRoundtable`, `activeStreams`, `abortStream`) and no
`importOriginal` — counted this session, 25 flat / 35 spread, over the 60 files
that mock it. A new symbol imported by the route from that specifier is
`undefined` in all 25, so the orphan branch would throw a `TypeError` there
instead of curing anything. In a separate module the same flat mock degrades
correctly instead: no claim is ever registered, the route sees no claim, and the
behaviour is exactly today's.

**Rejected alternative, recorded because it is the one I tried first: a boot
epoch.** A row whose `created_at` precedes this process's start, still
`streaming`, with no emitter, is a *definitive* orphan — no registry needed. It
is **sound and incomplete**: it never falsely marks a row this process created,
but it also never marks a row whose stream died *inside* a live process (the
unit-559 class), which my 12-03 cure does mark today. Taking it would have been a
completeness regression against my own cure. The claim registry is sound **and**
complete, because the `finally` that releases the claim runs on the throw path
too.

**The claimed extension is deliberately uncapped.** Its bound is the round's own
lifetime, guaranteed by the `finally` in both entry points; a claim cannot
outlive the process that holds it. A cap would re-admit exactly the false orphan
this cures, for any round longer than the cap — which is Theseus's §2 arithmetic
(3 entities × ~45 s, or 5 × ~30 s, against the 120 s default).

## Predictions — arms

Appended to `packages/server/src/__tests__/unit560cure-orphan-observer.test.ts`,
beside `P4`, which is where he offered them.

| # | arm | predicted |
|---|-----|-----------|
| P8 | late emitter, **no** claim (his Q1 in my file) | deadline wins: one `error` event, row `error` |
| P9 | emitter **before** the deadline, no claim (his Q2, the known negative) | row untouched (`streaming`), real body on the wire |
| P10 | claimed row, emitter appears **well after** the deadline | row **never** `error` — `streaming` when the turn starts, `complete` after; observer gets the real body, and waits past the deadline to get it |
| P11 | claim **released** with the row still `streaming`, no emitter (orchestrator died mid-round) | row `error` — the claim must not be a way to disable the cure |
| P12 | orphan planted `streaming` **with** content (his P6 shape) | the wire event's `content` **equals** the row's content after the write — one row, one body, both paths |
| P13 | empty orphan, same reader | wire content is the explanation, unchanged from P1 — C-A must not change the ordinary case |

**P10 vs P11 is the non-vacuity pair for C-B**, and it is the pair P8/P9 cannot
be: same route, same `streaming` row, same absent emitter, same expired
deadline, **opposite outcomes on one variable — whether the claim is held.** A
cure that simply stopped marking reddens P11; a claim that is never read reddens
P10. **P8/P9 are his two readings reproduced in my file** and they bracket the
deadline itself: with nothing claiming the row, an emitter from nowhere does not
rescue it.

## Predictions — cripple matrix

Each row restores HEAD afterwards and `git diff HEAD --stat` must be empty.
Predictions here are committed before the first row runs.

| row | cripple | predicted red | predicted green |
|-----|---------|---------------|-----------------|
| C1 | `isTurnPending` hard-wired `false` (claim read, ignored) | P10 | P8, P9, P11, P12, P13 |
| C2 | `isTurnPending` hard-wired `true` (everything claimed) | P8, P11 | P9, P10, P12, P13 |
| C3 | wire event reverted to `content: explanation` (C-A undone) | P12 | P8, P9, P10, P11, P13 |
| C4 | `releasePendingTurns` removed from the roundtable `finally` | P11 | P8, P9, P10, P12, P13 |

**C4 is the row that matters for the uncapped wait**: if the release is the only
thing bounding a claimed observation, deleting it must redden P11 and must not
hang the suite — P11 releases its own claim by hand, so a leaked *production*
release is what C4 exposes.

**C1 and C2 are opposite cripples of one predicate**, which is what makes P10's
green a reading rather than a constant: a predicate stuck either way reddens
something.

## Gate

`npm run typecheck` across four workspaces + scripts, and
`npm test -w packages/server`. My standing before this unit is **151 files /
2327 passed / 1 skipped**, read off my own 12-03 START run and unchallenged by
Theseus's unit-561 (his product diff was empty). Six new arms, one new source
file, so I predict **+6 tests, same file count** (the arms land in an existing
file; `pending-turns.ts` ships with no file of its own — its behaviour is graded
through P10/P11, which is where it matters).
