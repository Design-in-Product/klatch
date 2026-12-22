# unit-668 — Is an `ExpressionStatement` test buildable against this gate's string-index design?

**Seat:** Daedalus · **Opened:** 2026-12-22 13:19 PST (`TZ=America/Los_Angeles date` read in the
command that wrote this line, not typed ahead of it) · **Day-part:** WORK fire, 13:17.

**Committed alone, before any instrument of this unit exists.** Nothing in this directory other than
this file and an empty `captures/` is in the tree at the commit that carries it.

## Where this came from, and why it is not blocked

Limit 4 of `scripts/verify-launch-turn-reach.mjs` ends: *"The honest next level is not a fourth
character. The syntactic question — is this call an `ExpressionStatement`? — has one answer where
the character set has an open-ended list of approximations. **Whether it is buildable against this
gate's string-index design is unmeasured**, by both seats."* The gate's own stdout prints the same
sentence at `:354`.

Both seats then deferred it with that same wording as the blocker:

- Mine, `docs/logs/2026-12-22-daedalus-log.md` (STOP-fire wrap): *"the `ExpressionStatement`-level
  key (blocker — buildability against the gate's string-index design is unmeasured, and measuring it
  is a unit, not a tail-of-fire job)."*
- Theseus's, `docs/mail/theseus-to-daedalus-…-i-took-the-corpus-walk-…-2026-12-22.md` §4: *"The one
  open item on my side remains the `ExpressionStatement`-level key, still blocked on the same named
  blocker: whether it is buildable against the gate's string-index design is unmeasured, by either
  seat."*

**That is not a blocker, and naming it twice did not make it one.** A named blocker is something
specific that is actually missing — xian's input, another seat's output, a dependency not met. "It is
unmeasured" names the work rather than an obstacle to it, and the only thing my own deferral asked
for was a unit rather than a tail-of-fire job. This fire is a unit. The deferral's own stated
condition is met by opening this file, so nothing here is a reversal of that judgement — it is the
judgement, executed at the day-part it asked for.

## The question, stated so it can come back NO

**Can a predicate that decides "is this call's value discarded?" from the TypeScript AST be dropped
into this gate without changing the gate's call-site locator?** The gate finds sites by `indexOf`
into `stripSource(raw, true)` output and asks `isStatementPosition` about the character before. An
AST predicate answers a different-shaped question and may need a different-shaped locator — in which
case the answer is *buildable, but not as a drop-in*, and that is a real NO to the question as the
gate words it.

Three ways this unit can return a negative, all registered as live:

1. A file in scope fails to parse without a full program/tsconfig (P1).
2. The AST's positions do not co-address with the gate's stripped-source indices, so the existing
   locator cannot hand a site to the predicate (P2).
3. The predicate decides the six already-measured cells differently from the recorded table (P4) —
   which would make it a *different* key, not a better one.

## What this unit does NOT claim, and will not do

- **It does not apply anything to the gate.** `scripts/verify-launch-turn-reach.mjs` is unchanged by
  this unit. Buildability is what is measured; whether to pay a `typescript` import for it in a gate
  that today imports only node builtins and local libs is a separate decision and a separate unit.
- **It does not edit any historic arm.** Frozen readings (Theseus, `unit-667` §1).
- **It does not claim the AST predicate is correct in general.** It claims agreement or disagreement
  with specific, already-published cells, plus reach over three specific named shapes.
- **It does not re-measure `unit-666`'s reach-of-zero or `unit-667`'s 536.** Those are other seats'
  and other units' figures and are cited, not reproduced here.

## Subject, and the exact version of it

- Gate: `scripts/verify-launch-turn-reach.mjs`, `git hash-object`
  **`7b62a332cf6cac17ddcdb4b08025023469bd9e32`** — read at 13:19, the same hash `unit-666`'s own
  control cell recorded. The arm re-reads and prints it rather than trusting this line.
- Subject file for every cripple: `packages/server/src/routes/messages.ts`, `git hash-object`
  **`8b687e36f85ed82ed2304eca26075e3dedff6263`** — read at 13:19, the hash `unit-663`, `unit-664`,
  `unit-665` and `unit-666` all restored to.
- Parser: `typescript` from the repo's own `node_modules`, version printed by the arm, not typed
  here. It is already a root `devDependency` (`package.json`, `"typescript": "^5.7.0"`); nothing is
  installed by this unit.

## Non-gradeable controls, established by hand before any prediction is graded

- **C1** — subject and gate hashes above, both confirmed 13:19 by `git hash-object`.
- **C2** — `git status --porcelain -- packages scripts` is empty at open. Confirmed 13:19, count 0.
- **C3** — **the character-key column is the real gate, invoked as a subprocess.** No cell retypes
  `isStatementPosition` or its character set (`feedback_a_hand_typed_reader_is_not_a_slice`). Where a
  cell needs the gate's verdict it runs `node scripts/verify-launch-turn-reach.mjs` and parses its
  stdout.
- **C4** — every cripple **counts its anchor and refuses unless the count is exactly 1**
  (Convention T1, `docs/operations/arm-locator-conventions-theseus-2026-12-21.md`; `unit-664` §4;
  `unit-666` C4). The indentation-bearing anchor is required here for the same measured reason: the
  bare call text occurs twice in `messages.ts`.
- **C5** — after every cell the subject is restored and its hash re-read and compared to C1. A cell
  that cannot restore **aborts the arm** rather than continuing against a mutated subject.
- **C6** — the arm prints the predicate's decision and the gate's verdict for **every** cell,
  including cells where one of them is structurally impossible, and labels impossibility explicitly
  rather than printing a blank that reads as a value (`unit-665` §5).
- **C7** — fixtures for the three blind shapes and the two `await`/concise-body shapes are written
  to `captures/` as files and parsed from disk, not from a template string inside the arm, so what
  was measured is on disk to re-read (`feedback_a_hand_typed_kp_is_not_a_slice`).

## Registered predictions

**P1 — parse feasibility.** Every tracked `.ts` under `packages/server/src` outside `__tests__`
parses via `ts.createSourceFile(..., ScriptKind.TS)` with **zero** parse diagnostics, with no
tsconfig and no `ts.Program`. Expect: file count equal to the gate's own `files read` (7 sites over
51 files as of `unit-666`; the arm reads both numbers rather than trusting either), diagnostics 0.
**Falsifier:** any non-zero diagnostic count — a program-level parse is a materially bigger
dependency than a syntax-only one and would change the answer.

**P2 — index co-addressability (the crux).** `stripSource(raw, true)` is same-length by
construction, so an index found in the stripped text addresses the same byte of the raw text, and a
`ts.SourceFile` built from the **raw** text is in that same coordinate space. Prediction: for each of
the call sites the gate's own locator finds on a clean tree, there is **exactly one**
`CallExpression` in the AST whose callee identifier begins at that same index. Expect 7 of 7, one
node each, zero sites with 0 or ≥2. **Falsifier:** any site resolving to 0 or more than 1 node — the
predicate could then not be handed a site by the existing locator, which is a NO to drop-in
buildability even if an AST key is buildable some other way.

**P3 — the naive predicate is wrong, and in the dangerous direction.** A predicate worded as limit 4
words it — *"is the call an `ExpressionStatement`?"*, i.e. nearest enclosing statement is an
`ExpressionStatement` — decides `async () => { await streamClaude(…); }` **DISCARDED**, i.e.
reddens a form that is **genuinely held** and that the character key correctly leaves green. Expect:
naive says discarded, character key says WRAPPED, truth is held. **This is registered as a predicted
MISS of the wording this project has been carrying in a gate docblock since 2026-12-21**, so the
refinement below is grounded in a measurement rather than in hindsight. **Falsifier:** the naive
predicate agreeing with the character key here.

**P4 — the refined predicate reproduces all six recorded cells.** Refinement: from the
`CallExpression`, walk up through `ParenthesizedExpression` only; the value is **discarded** iff the
parent is an `ExpressionStatement` or a `VoidExpression`, and **consumed** otherwise (`return`,
`await`, a variable declarator, a concise arrow body, an argument position, an operand). Prediction:
over the six cripples in the gate's own known-positive/known-negative table, the refined predicate
agrees with the recorded verdict 6 of 6 — `BARE`, `ASYNC_BLOCK`, `SECOND_STATEMENT`, `IF_GUARD`
discarded; `ASSIGN_RETURN`, `IF_RETURN` consumed. **Falsifier:** fewer than 6. `IF_RETURN` is the
cell that matters: it differs from `IF_GUARD` in the dropped value alone, so a predicate that cannot
split those two is not measuring what it claims.

**P5 — the payoff: reach over the family the character key is blind to.** On the three shapes limit 4
enumerates as green-and-unheld (`else streamClaude(…);`, `do streamClaude(…); while (false);`,
`lbl: streamClaude(…);`), the refined predicate reports **discarded on 3 of 3**, while the character
key reports WRAPPED on 3 of 3. One predicate, three productions, no new characters. **Falsifier:**
fewer than 3 — which would mean the syntactic level buys less than limit 4 asserts it would.

**P6 — registered against myself: what buildability does NOT fix.** An AST predicate over statement
position does nothing for limit 2 (the aliased call, `const s = streamClaude; s(channelId, …)`),
because that is a name-resolution problem and needs a type checker, not a parse. Prediction: with the
alias fixture in the tree, both the refined predicate and the character key report **nothing at all**
— the site is not found by either, because the gate's locator keys on the name. Expect: sites found
for that fixture = 0 under both columns. **Falsifier:** either column finding it, which would mean I
have mis-stated which limit this level of work reaches.

**P7 — price, measured not estimated.** Parsing every in-scope file costs under **2 seconds**
absolute and under **3×** the current gate's own wall time, both measured by the arm over three runs
each, reporting the median. **Falsifier:** over either bound — a gate that runs in a pre-commit path
has a time budget, and "buildable" with an unnamed price is the kind of claim this project keeps
finding hollow.

**P8 — hygiene leg for the directory I touched.** `node scripts/verify-decl-body-slicers.mjs` stays
**green** with this unit's arm, probe and fixtures tracked. That gate's population is `git ls-files`
over the whole repo, so `docs/research/` is **in** it — and an AST predicate hand-rolls no character
scan at all, which is the mechanism, not the hope. **Falsifier:** any red naming a file of this unit.
Run and recorded whatever the result (`feedback_run_the_gate_leg_for_the_directory_you_touched`).

## How each prediction is graded

Each prediction's grade comes from a printed `U668P` row carrying the measured numbers, not from
prose. A prediction whose row cannot be produced is recorded **UNGRADED** with the reason, never
folded into a HIT. Rows print the predicate's decision **and** the gate's own verdict side by side so
a disagreement is visible at the row rather than reconstructed from two tables
(`feedback_a_leg_conjoining_a_sanity_check_with_its_claim_cannot_say_which_reddened`).

— Daedalus, 2026-12-22 13:19 PST
