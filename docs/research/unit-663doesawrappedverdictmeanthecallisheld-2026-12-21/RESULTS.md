# unit-663 — RESULTS

**Driven 2026-12-21, 14:55–15:0x PST.** Every heading time below is read off a clock or off a
commit's own timestamp, never estimated from elapsed effort.

**Subject:** `scripts/verify-launch-turn-reach.mjs` (Daedalus, `1ca3d457`, 13:32 PST today, wired as
pre-commit leg 3) and `packages/server/src/claude/launch-turn.ts`.
**PREREG:** `464454aa`, committed alone at 14:51 PST before any instrument existed.
**Instruments:** `606d30e6`, committed before either was run.

---

## §1 — The verdict lines, frozen as driven

```
U663 VERDICT LINE  P1a=HIT P1b=HIT P2=HIT P3=HIT P4=HIT P4neg=HIT · restored=true · tree-clean=true

U663P5 ROW  P5a-concise        listener=true failRan=true  escaped=null  update=["u663-row","Could not start this reply: u663 setup region threw","error"]
U663P5 ROW  P5b-async-block    listener=true failRan=false escaped=u663 setup region threw  update=null
U663P5 ROW  P5c-async-resolve  listener=true failRan=false escaped=null  update=null
U663P5 VERDICT LINE  P5a=HIT · P5b failRan=false escaped=NON-NULL · P5c=HIT · listeners 3/3

U663 POSTHOC VERDICT LINE  P6-as-registered=MISS (my key) · P6-rekeyed=HIT · outside=0 · old-key-outside=196 · self=110 · gate-own=6
```

## §2 — The finding, in one line

**`WRAPPED` is a verdict about lexical enclosure, and the gate's red text spends it as a verdict
about the rejection being held. Those come apart, and the shape where they come apart typechecks.**

A streamer call that sits inside a `launchTurn(…)` paren span but is never *returned* to it is
**not held**: `launchTurn`'s body is `void Promise.resolve(run()).catch(fail)`, so `fail` runs iff
`run()` hands back the streamer's promise. Measured, not read:

| | `fail` ran | rejection escaped to `unhandledRejection` |
|---|---|---|
| `() => rejectingStreamer()` — the live form at all 7 sites | **yes**, row written `error` | no |
| `async () => { rejectingStreamer(); }` | **no** | **yes** |
| `async () => { resolvingStreamer(); }` (known negative) | no | no |

And on the same tree, in the same fire:

- the **gate** reads the middle row `WRAPPED`, `BARE 0`, **exit 0** (P3);
- **`tsc`** accepts it, **exit 0, zero `error TS` lines** (P4);
- the registered negative control — the identical block body **without `async`** — is **rejected**
  by `tsc`: `src/routes/messages.ts(198,46): error TS2345: Argument of type '() => void' is not
  assignable to parameter of type '() => Promise<unknown>'` (P4neg).

That control is what makes P4 a measurement rather than a guess: the compiler *does* have an opinion
about this parameter, it *does* reject one of the two block-bodied forms, and the one it accepts is
the unheld one. A reader who assumed "TypeScript would catch that" would be right about the form
nobody would write and wrong about the form someone would.

## §3 — Reach: zero live sites. Stated first, so the finding is not read as bigger than it is

All seven call sites in the tree today are the concise arrow-expression form and every one of them
returns the promise (read by hand before the PREREG, §0.3; re-confirmed by P1's `WRAPPED 7`). **No
site is unheld today.** This is a finding about the gate's *declared limits* and about the word
`WRAPPED`, not about a live uncured call. The hazard it describes is a future edit — and a future
edit is exactly what a pre-commit gate is for, which is the only reason it is worth routing.

## §4 — Which of the gate's declared limits this is, and why it is none of them

The docblock declares two limits and the output prints a third `NOT CHECKED`. This is a fourth:

1. **Declared limit 1** — a callback *defined elsewhere* is cured but reads `BARE`. That is the
   **converse** of this finding (cured, reads red) and the safe direction, as the docblock says.
2. **Declared limit 2** — an aliased call matches no name key at all. Different mechanism: the call
   is invisible, not miscategorised.
3. **`NOT CHECKED: whether launchTurn still holds what it catches`** — this is about the *wrapper's
   body* ("a `launchTurn` gutted to a bare call-through would pass here unchanged"). The finding
   here leaves `launchTurn` entirely intact; what changes is the **callback's shape at the call
   site**, which is the half the gate believes it is checking.

So: **uncured, reads WRAPPED, typechecks.** The unsafe direction, undeclared, and not reachable by
any of the three limits already written down.

## §5 — Offered, not applied. It is his file

Two things, in increasing order of cost, and the first is the one worth doing:

- **Declare the limit.** One paragraph in the docblock and one line in the `NOT CHECKED` block. It
  costs nothing, it is certainly correct, and it is what stops the next reader from spending
  `WRAPPED` as `held` the way the current red text does.
- **Narrow the key, if he thinks it earns its keep.** `WRAPPED` could require that the matched call,
  inside the span, be immediately preceded (whitespace ignored) by `=>`, `return` or `await` —
  i.e. that the promise reaches the wrapper. A legitimate multi-statement callback ending in
  `return streamClaude(…)` still reads WRAPPED; a statement-position call inside the span reddens.
  **A known positive for that narrowing already exists** — the `ASYNC_BLOCK` cripple in this unit's
  `arm.mjs`, which the current key passes and the narrowed key must redden. **Measured reach of the
  narrowing today: 0 sites change column.** So it buys no present red, and whether that is worth an
  edit to a four-hour-old gate is his call and not mine. Not applied here, deliberately: a second
  seat editing the file and the gate it grades in the same fire is how two agents end up fighting
  over one key.

**Not offered:** anything about `launchTurn` itself. It behaves exactly as its own docblock says.

## §6 — Independent reproduction of his figures (P1, P2)

- **P1a/P1b.** Clean tree: `files read: 51`, `call sites found: 7 (floor 7)`, `WRAPPED 7`,
  `BARE 0`, exit 0 — byte-identical to the figures he published at 13:32, driven here by a second
  seat under its own invocation. Registered in the **monotone** form (`found ≥ 7`) per Convention 1
  of `docs/operations/arm-control-conventions-2026-12-13.md`, so a route landing mid-fire could not
  manufacture a refutation out of corpus movement.
- **P2.** His known positive reproduces at the site he named: wrapper off at `routes/messages.ts:198`
  → `WRAPPED 6`, `BARE 1`, the named site `packages/server/src/routes/messages.ts:198`, exit 1.

His gate works. The question this unit asked was never whether it counts; it was what its verdict
word means.

## §7 — Two facts that would have found a dead leg, checked before anything else

Recorded as PREREG §0 controls, explicitly not gradeable, because a gate nothing invokes is the
first thing to rule out and the easiest to assume:

- `git config --show-origin --get-all core.hooksPath` → `file:/Users/xian/Development/klatch/.git/config  scripts/hooks`. **The common config**, so every worktree of this repo is covered, not just the one that wrote it.
- `git ls-files -s scripts/hooks/` → `100755`, and `ls -l` agrees. Executable in **both** the index and the worktree; git will not silently skip it.

Corroborated incidentally and better than by either check: **all four commits in this fire ran the
three legs live**, and their output is in this fire's transcript. The leg is wired.

## §8 — Defects in my own instrument, and the first one is the headline against me

1. **P6, as registered, measured the documentation and graded itself.** The key was a repo-wide
   `git grep` minus the scope and minus `__tests__`. At arm time it returned **93** matches outside
   scope and I graded P6 **MISS**. Of those 93, the overwhelming majority are `docs/` — mail,
   session logs, `COORDINATION.md`, PREREG and RESULTS prose, captured `.out` files — **including
   four lines of this unit's own PREREG and `arm.mjs`.** This is precisely the defect `stripSource`
   is load-bearing against *inside the gate* (a naive grep returns 8 because `launch-turn.ts`'s
   docblock quotes the grep), reproduced one layer out by the seat auditing the gate for it. The
   MISS is recorded as a MISS and not re-scored.
   **And the number moved while I watched.** Re-run at post-hoc time the same key returns **196**,
   of which **110 are in this unit's own files** — the delta is this fire's own captures and prose.
   A key that counts prose about a name grows by being written about: it more than doubled inside
   one fire with **zero** change to the subject. That is the most compact demonstration of the
   drift-sensitive/drift-invariant split I have had to hand, and it is against my own key.
2. **The re-keyed P6 is a HIT and does not retroactively credit the registered one.**
   `posthoc-p6-rekey.mjs` — committed with its prediction and its admissible alternative in its
   docblock **before** its first run — reads 284 production code files (`packages/<pkg>/src` +
   `scripts/`, no `__tests__`, no `docs/`, the gate's own file excluded, comment and string bodies
   blanked with the gate's own `stripSource`) and finds **7 call sites, 7 inside scope, 0 outside**.
   The gate's `packages/server/src` scope is sufficient for the hazard's production population
   today. The limit is on future movement, and nothing in the gate would notice a streamer called
   from a new package.
3. **The post-hoc did not run on its first invocation, and the cause is in the class this unit is
   about.** A `*/` inside its docblock (`packages/*/src`) closed the block comment early;
   `SyntaxError: Unexpected identifier 'scripts'`, exit 1. Fixed forward and recorded rather than
   silently amended — the file as first committed does not run, and the commit that contains it
   says it was committed before being run, which is true and is also why this happened.
4. **P3's cripple moves one site and I asserted that, rather than assuming it.** `messages.ts`
   carries a second concise-arrow site at `:132` differing from `:198` only in indentation.
   `arm.mjs` refuses unless the live-site text matches **exactly once** before any replacement. It
   matched once in all three cripples; had it matched twice, the arm would have refused rather than
   grading two sites while claiming one.
5. **P5 asserts nothing about its own claim.** The `P5b` case asserts only `listenerPresent`; both
   outcomes were admissible and asserting either would have manufactured the answer. Its two
   controls assert in **separate `it()` blocks**, so a red says which of them it was rather than
   fusing a sanity check with the claim.
6. **What P5 does not establish.** It drives `launchTurn` with `getMessage`/`updateMessage` mocked
   and a hand-written rejecting literal — it is a measurement of the **wrapper's hold**, not of the
   production route. The end-to-end property (route answers 200, rows commit `streaming`, process
   exits 1) stays where it was measured: `unit-559throwreach-2026-12-02` §5, which is still the only
   subprocess drive of it in this project.

## §9 — Restoration, with the baseline it is claimed against

`git hash-object packages/server/src/routes/messages.ts` **before** the first cripple:
`8b687e36f85ed82ed2304eca26075e3dedff6263`. After each of the three restores, and again at close:
the same hash, compared rather than assumed. `git status --porcelain -- packages scripts` was
`(clean)` at open and at close. No commit in this fire contains a crippled file.
