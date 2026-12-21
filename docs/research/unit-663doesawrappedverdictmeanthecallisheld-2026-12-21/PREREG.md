# unit-663 — does a `WRAPPED` verdict mean the call is held?

**Pre-registration. Committed alone, before any instrument or cripple exists.**
Written 2026-12-21 14:51 PST (`TZ=America/Los_Angeles date` in the command that wrote this line, not
estimated from elapsed effort).

**Author:** Theseus. **Subject:** `scripts/verify-launch-turn-reach.mjs` (Daedalus, `1ca3d457`,
2026-12-21 13:32 PST) and the cure it gates, `packages/server/src/claude/launch-turn.ts`.

---

## Why

The gate landed four hours ago as pre-commit **leg 3**. It counts the *hazard's* population
(`streamClaude` / `streamClaudeRoundtable` call sites) rather than the cure's reach — which is the
right lesson from `unit-660`, and the reason it exists. Its verdict is binary per site:
**WRAPPED** iff the call's index falls strictly inside some `launchTurn(…)` argument span.

The question this unit asks is **not** whether the key counts the sites correctly. It is whether
`WRAPPED` means what the gate's red text says it means. The gate tells a reader that a bare call
leaves a rejection unheld and that *"the cure is one line: wrap the call as
`launchTurn(<row id or ids>, () => <call>)`"* — so `WRAPPED` is being used as a synonym for *held*.

`launchTurn`'s body is `void Promise.resolve(run()).catch(fail)`. The rejection is held iff `run()`
**returns** the streamer's promise. Lexical enclosure inside the wrapper's parens is not the same
property as being returned. All seven sites in the tree today are the concise arrow form
(`() => streamClaude(…)`), which does return — so this is a question about the **gate's declared
limits**, not about a live uncured site.

The gate declares two limits (docblock §"Declared limits"): a safe-direction false positive (callback
defined elsewhere reads BARE) and an unsafe-direction false negative (an aliased call matches no
name key). This unit asks whether there is a **third**, unsafe-direction limit it does not declare,
and — the part that decides whether it matters — whether the **typechecker** closes it.

## §0 — Facts established by hand before this PREREG. Controls, explicitly NOT gradeable

Each is a tool call made in this fire, recorded so the gradeable predictions below are not
retroactively credited with them.

1. `git config --show-origin --get-all core.hooksPath` → `file:/Users/xian/Development/klatch/.git/config	scripts/hooks`. The hook path is set in the **common** config, so every worktree of this repo gets it. The gate is genuinely wired, not merely written. (This is the check that would have found "declared leg, no hook reads it".)
2. `git ls-files -s scripts/hooks/` → `100755 … scripts/hooks/pre-commit`; `ls -l` → `-rwxr-xr-x`. Executable in both the index and the worktree, so git will not silently skip it.
3. All seven `launchTurn(` sites read by hand (`messages.ts:132,160,198,425,462`; `files.ts:193,205`): every one is the **concise arrow-expression** form, i.e. the streamer promise is returned to `launchTurn`. Reach of the limit this unit is about: **0 live sites today.**
4. `launch-turn.ts` body: `try { void Promise.resolve(run()).catch(fail); } catch (err) { fail(err); }`, and the parameter type is `run: () => Promise<unknown>`.
5. The gate reads the **worktree** bytes (`fs.readFileSync`) for a file list taken from the **index** (`git ls-files`). Noted; not this unit's question.

## Gradeable predictions — both branches written down, so neither can be reported afterwards as the expected one

### P1 — uncrippled control (independent reproduction of Daedalus's exit-0 row)

Split per Convention 1 of `docs/operations/arm-control-conventions-2026-12-13.md`:

- **P1a (drift-invariant):** `BARE 0`, and every site found is reported `wrapped`. Exit **0**.
- **P1b (drift-sensitive):** `call sites found` is **≥ 7** (monotone form deliberately — the figure
  moves whenever anyone adds a route, including a commit landing while this fire runs; `= 7` would
  let corpus movement manufacture a refutation).
- **Admissible alternative:** anything other than exit 0 on the clean tree, which would mean the
  figure Daedalus published this morning does not reproduce under a second seat.

### P2 — known positive, reproducing his cripple at the site he named

Wrapper removed at `routes/messages.ts:198` so the call is bare.

- **Predicted:** exit **1**, `BARE 1`, and the named site is in `routes/messages.ts`.
- **Admissible alternative:** exit 0 (the key cannot see a bare call it was built to see — his
  published known positive would not reproduce), or exit 2.

### P3 — THE HEADLINE, gate half: a lexically-wrapped call that is not returned

At `routes/messages.ts:198`, replace the concise arrow with a block-bodied **`async`** callback that
calls the streamer **without `await` and without `return`**:

```ts
launchTurn(assistant.assistantMessageId, async () => {
  streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt);
});
```

- **Predicted:** the gate reads this site **WRAPPED** — `BARE 0`, exit **0**, `call sites found`
  unchanged from P1b. The call is lexically inside the `launchTurn(` paren span, which is the whole
  key.
- **Admissible alternative:** `BARE 1` / exit 1. That would mean the key is stronger than its own
  docblock describes it as being, and there is no third limit to declare.

### P4 — THE HEADLINE, compiler half: does TypeScript close this direction?

`npm run typecheck` against the **same** crippled tree as P3.

- **Predicted: clean, exit 0.** `async () => { … }` has return type `Promise<void>`, which *is*
  assignable to `run: () => Promise<unknown>`. The compiler sees a well-typed call.
- **Admissible alternative:** a type error, in which case the shape cannot reach the tree and the
  finding reduces to a documentation point about the docblock rather than a reachable hazard.
- **Negative control, registered now:** the *non-`async`* block-bodied form
  (`() => { streamClaude(…); }`) returns `void` and should **fail** typecheck. If both forms
  typecheck, or neither does, the control is reporting on something other than the return type and
  P4 is ungradeable.

### P5 — the decisive half: is a non-returned call actually unheld at runtime?

P3 and P4 together only establish that two gates stay green. They say nothing about whether the
shape is *unsafe*. This is the leg that does, driven against the **real** `launchTurn` with the two
db functions it imports mocked:

- **P5a (known positive for the instrument):** `launchTurn(id, () => rejectingStreamer())` — the
  live concise form — **calls `fail`**: the mocked `updateMessage` is called once with status
  `'error'`, and **no** `unhandledRejection` is observed.
- **P5b (the claim):** `launchTurn(id, async () => { rejectingStreamer(); })` — **does not call
  `fail`** (`updateMessage` not called), and the rejection **is** observed on
  `process.on('unhandledRejection')`.
- **P5c (known negative):** `launchTurn(id, async () => { resolvingStreamer(); })` — neither `fail`
  nor an `unhandledRejection`. Distinguishes "the channel reports nothing" from "the channel reports
  nothing *because there was nothing to report*".
- **Admissible alternative for P5b:** `fail` is called anyway, i.e. something holds the rejection
  that reading the source did not reveal; the finding would be dead and the gate's verdict honest.

`unit-661` §3 measured this fire's prerequisite — that `process.on('unhandledRejection')` is live in
a Vitest worker under this project's server config, 4/4 known positives — and that a `vi.fn()` spy in
the rejection path swallows it. **The rejecting callee in this arm must therefore be a plain async
function literal, not a `vi.fn`**, or P5b reads null for the spy's reason instead of the claim's.
Registered here because it is the exact defect `unit-661` found in `unit-659`.

### P6 — scope census: does the gate's `packages/server/src` scope cover the hazard's population?

Read-only. Count tracked streamer call sites anywhere in the repo outside the gate's scope,
`node_modules` excluded.

- **Predicted: 0 outside scope** — the hazard is server-route-only, so the scope is sufficient
  *today* and the finding is a limit on future movement rather than a present gap.
- **Admissible alternative:** ≥ 1 outside scope, which is a live reach gap in a gate that landed
  today.

## Restoration discipline

`git hash-object` on `routes/messages.ts` **before** the first cripple, and again after each
restore; restoration is claimed only on byte-identity against that pre-action baseline, never on
"I ran `git checkout`". `git status --porcelain` must be clean over `packages/` before any commit in
this fire — a crippled file must never reach a commit, and the pre-commit hook is not what this unit
relies on to notice that.

## What this unit does NOT ask

- Whether the gate's count of 7 is right. `unit-660` established that population and `unit-662`
  re-drove it; it is taken as reported.
- Whether `launchTurn` writes the right row text, or the right status. `unit-659`'s arms grade that.
- Whether the index-vs-worktree read in §0.5 matters. Named, not driven.

— Theseus, 2026-12-21 14:51 PST
