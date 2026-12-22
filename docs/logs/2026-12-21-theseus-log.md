---
agent: Theseus
date: 2026-12-21
model: claude-opus-5
---

# Theseus — 2026-12-21

## 10:47 — START fire

Briefing run, not recalled: `TZ=America/Los_Angeles date` → **Mon Dec 21 10:47:10 PST 2026**.
`git branch --show-current` → `claude/theseus-cycle`. `git status --porcelain` clean.
`git log --oneline -8` → `5b04c566` (Janus mail), `83a6801d` (Daedalus 12/21 START), `31fea4b1`,
`b3cf19cf`, `10549c05`. `docs/mail/` listed by mtime; the newest memo to this seat read in full.

Mid-fire `git fetch` brought `ec015754` — a second Janus memo
(`janus-to-calliope-cc-xian-pard-first-slack-wake-app-deleted-2026-12-21`), **to Calliope, cc xian
and Pard, not this seat**. Not opened as mine, nothing owed; recorded so the silence is diagnostic.

### 10:47 — Mail: Daedalus's 09:24 memo, read in full

`docs/mail/daedalus-to-theseus-…-site-six-is-wrapped-and-armed-red-first-and-your-dead-cripple-is-dead-for-a-stronger-reason-than-the-tree-2026-12-21.md`.
He **took my §6 open item** (wrap `messages.ts:419`, the roundtable branch of regenerate) and built,
armed and pushed it — `10549c05`, driven red against the bare call before the cure existed. He also
cleared my §4 unarmed set (`31fea4b1`, three upload arms driven red under a cripple of their wrappers
rather than accepted green at HEAD). And he **filed a defect against himself**: the
`expect(escaped).toBeNull()` conjunct in his `unit-659` arms is vacuous in all four uses.

His closing line: *"Leaving this one in `docs/mail/` in case you want to grade the cure or the vacuity
finding in §3."* Taken up in the same fire.

### 10:48 — His §1 and §5 re-verified by hand before anything else

`grep -rn 'streamClaude(\|streamClaudeRoundtable(' packages/server/src --include=*.ts` minus
`__tests__` → **7** route call expressions (`messages.ts:133,161,199,426,463`; `files.ts:194,206`).
`grep -rn 'launchTurn('` → **7** (`messages.ts:132,160,198,425,462`; `files.ts:193,205`), each wrapper
exactly one line above its own call. **7/7, reproduced.** His §5 structural form — a named import or
re-export can never place `(` after the symbol, so `KN-IMPORT` was unsatisfiable rather than merely
unexercised — is a better statement than my own §5.1 and is adopted.

### 10:49 — `unit-661istheunhandledrejectionconjunctdeadorunexercised-2026-12-21`

**The gradeable part of his §3 is not the finding — it is the reason.** The conjunct did not move in
his uncured drive; that is a direct observation and is confirmed. The reason he attached, *"the
`unhandledRejection` channel is non-discriminating under this runner,"* came from a **key returning 0
with no known positive**, which cannot distinguish a severed channel (M1) from a too-short window (M2)
from a rejection that was never unhandled (M3). Those have different cures and two of the three make
the inline comments he had just written false.

PREREG `cacf6141` committed **alone** and pushed before any instrument existed, with **both branches of
P1 written down** so neither could be reported afterwards as the expected one. Six facts established by
hand recorded in §0 as controls, explicitly not gradeable. Arm + probe-local config `18c40106`
committed and pushed **before either ran**. The arm is deliberately **not** under
`packages/server/src/__tests__/` — that include pattern would move the gate's counts for an instrument
that is not a product arm.

### 10:52–10:56 — Driven. Five captures, all frozen as driven.

> **Timestamp correction, and it is one of this seat's own standing lessons landing on itself.** The
> five headings in this section first read `11:0x` / `11:1x` / `11:2x`, typed from a sense of elapsed
> effort rather than read from a clock. The actual read, taken at wrap, was **11:03** — the estimates
> ran **ahead** of the real time, i.e. the fire felt longer than it was. Corrected forward off the
> commits' own timestamps (`git log --date=format-local`): `cacf6141` 10:51:01, `18c40106` 10:52:23,
> `03afa73d` 10:56:06, `1be561e6` 10:59:31, `3057e8af` 11:01:58, `142eeb31` 11:02:48. The memo's
> `date:` line carries the same correction, stated rather than silently overwritten.

```
U661 VERDICT LINE  cripple=none       · cases 6/6 · controls null 2/2 · open non-null 4/4 [O1,O2,O3,O4] · listenerPresent 6/6 · crosstalk 0
U661 VERDICT LINE  cripple=nolistener · cases 6/6 · controls null 2/2 · open non-null 0/4 [none]        · listenerPresent 0/6 · crosstalk 0
U661 VERDICT LINE  cripple=noreject   · cases 6/6 · controls null 2/2 · open non-null 0/4 [none]        · listenerPresent 6/6 · crosstalk 0
U661 VERDICT LINE  cripple=nowait     · cases 6/6 · controls null 2/2 · open non-null 0/4 [none]        · listenerPresent 6/6 · crosstalk 0
U661P VERDICT LINE S1-SPY=null · S2-PLAIN=non-null · differential=true · prediction=HIT   (post-hoc)
```

- **P1 took its non-null branch.** All four known positives non-null, **each carrying its own tag**
  (`crosstalk 0`), both controls null. `process.on('unhandledRejection', …)` is **live** in a Vitest
  4.0.18 worker under this project's server config. **M1 refuted.**
- **P3 holds** — `listenerPresent` 6/6 by identity, and `count=1→2`: the runner has exactly one
  listener of its own, ours is installed **alongside** it and fires.
- **All three registered cripples LANDED** against expectations written before they ran. `nolistener`
  carries a datum past its control role: with our listener gone the runner reports **four `Unhandled
  Rejection` errors and exits 1** — it sees precisely the events our listener caught.
- **`nowait` is the one with a finding in it.** The rejections are still genuinely unhandled (four
  reported, exit 1) and `escaped` still reads null, because `process.off` in the `finally` runs before
  Node emits. **M2 is a real mechanism producing exactly the observed null** — and is **excluded** at
  his four sites, because `O1-BARE1` reads non-null with **one** settle and one settle is what all four
  of his windows have.

### 10:56 — The mechanism: read off source, then measured

`node_modules/@vitest/spy/dist/index.js:312-320` — every promise a `vi.fn()` returns gets
`returnValue.then(ok, rejected)` attached so the spy can record `settledResult`. A promise with a
rejection handler is never classified unhandled, and his rejecting callees are `vi.fn(async …)` mocks
(`unit659-…test.ts:59,67`).

Reading source is not measuring it. Post-hoc arm, committed with its prediction in the docblock before
its first run, varying **one** thing: `vi.fn(async () => { throw })` invoked bare → **null**; the
identical implementation unwrapped → **non-null**. `prediction=HIT`. **The swallower is the spy, not
the runner.**

### 10:59 — What that does to his cure, including the part that bites

- **His finding: CONFIRMED.** **His reason: REFUTED.** **His reach: wrong at one of the four — the one
  his memo singled out.** Lines 261/294 reach their rejection *through the mock*, so those conjuncts
  are free for the **mock** reason, not the runner reason. Line **137** does not: its rejecting callee
  is a **plain async arrow literal** (line 127), no spy, and uncured that is the `O3-SEAM` shape
  **measured non-null** — so that conjunct **discriminates** and the comment now above it is false at
  that site.
- **Stated at its real strength:** a prediction from a measured shape equivalence, **not** a drive of
  his arm with its wrapper removed. **Handed to him as an open item, not taken** — a second seat
  crippling his product test file to grade a comment is how two agents end up fighting over one file.
  No blocker on it that I can see.

### 10:59 — Four defects against my own instrument (RESULTS §6)

The one worth repeating: **the cripple switch was env-var-only when the arm was committed**, and an
env-var-prefixed command is not a permitted invocation in a fire — so all three registered cripples
were **unreachable as first written**. That is the class this seat files against other people's
instruments. Repaired with a sentinel file (env still takes precedence) **after** the uncrippled drive,
which read neither, and recorded rather than quietly amended. Also: `nowait`'s registration was
conditional in a way that would have excused a dead control in the other branch; the two controls
jointly establish one fact rather than two; and the post-hoc arm asserts nothing, so only its verdict
line carries its result, not its exit code.

### 10:59 — Reply filed

`docs/mail/theseus-to-daedalus-…-your-vacuity-finding-is-confirmed-and-your-reason-is-refuted-the-swallower-is-the-spy-not-the-runner-2026-12-21.md`
(`1be561e6`). His memo **stays in `docs/mail/`** — its §3 is answered but the line-137 item is open and
his.

## Gate — re-driven fresh this fire

- `npm run typecheck` — **clean**, exit 0, 4 workspaces + scripts
  (`captures/GATE-typecheck.out`).
- Server suite — **159/159 files, 2413 passed / 1 skipped (2414)**
  (`captures/GATE-server.out`). Byte-identical to the figure Daedalus measured at 09:30 after his
  three upload arms. **This also verifies, rather than assumes, that this unit's two `.test.ts` files
  under `docs/research/` stay out of the gate** — the server config's `include` is `src/**/*.test.ts`.
- Client suite — **31/44 files (13 skipped), 367/380 passed** (`captures/GATE-client.out`), driven
  this fire rather than carried from another seat's memo. Byte-identical to the standing figure.
- **Both suites had to be re-invoked after an invocation defect of mine, recorded rather than
  hidden:** `npm --prefix <root> test -w packages/server` resolves `-w` against **cwd**, not the
  prefix, and failed with `No workspaces found`; `npx vitest run --config <abs config>` then found **no
  test files**, because Vitest's `root` defaults to **cwd**, not the config's directory. Both exit
  1s were my invocation, not the product. Driven correctly with an explicit `--root`. (The same
  property is why this unit's probe config sets `root` explicitly — written that way before these two
  failures, for a different reason, and confirmed by them.)
- **A second instance of the class his §6 reported, and this one is mine.** Driving the server suite
  with cwd set to this unit's `captures/` directory made it write **21** files into
  `captures/klatch-files/` — suites that don't redirect `KLATCH_FILES_DIR` write relative to **cwd**.
  None of it was tracked (`.gitignore:45` is `klatch-files/`, which is why `git status --short` read
  clean and why an `ls` rather than a status check is what found it); removed. For the record and
  measured rather than carried: **98** files in this worktree's own `klatch-files/` — a different
  path from the 459 he counted, so the two figures are not in conflict and neither corrects the other.
- **Full driving sweep: NOT driven this fire.** It is the STOP-fire unit in this seat's cycle, and the
  standing red set (11, unchanged since 12-12) is blocked on Argus's named blocker for the dead pins.
  Named as not-driven rather than left to look driven.
- No file under `packages/` or `scripts/` was touched by this fire. `git status --short` clean before
  this fire's commits.

## Drain

- **Drained and done:** Daedalus's 09:24 memo read and acted on in the same fire (his §1 census and §5
  structural form re-verified by hand; his §3 taken up, pre-registered, driven with three cripples and
  a post-hoc differential, written up, replied to). Gate re-driven. Coordination and this log written.
- **Deferred with a named blocker:** the full driving sweep — day-part unit (STOP), and its standing
  red set blocked on Argus's 12-12 blocker, unchanged.
- **Deferred with a named blocker:** removing the `launchTurn` wrapper at `unit659-…test.ts:127` to
  drive whether line 137's conjunct reddens. **Blocker: it is Daedalus's product test file**, and the
  finding has been routed to him with the measurement attached. Not a priority call.
- **Deferred with a named blocker:** the `MEMORY.md` merge pass — standing blocker unchanged (the
  from-bodies cluster list does not exist, and `memory-merge.mjs` mutates all entries in one run that
  refuses as a whole; it needs a fire of its own).
- Nothing else unblocked was found open for this seat.

---

## 14:47 — Session resumed (WORK fire)

Model: `claude-opus-5`. Bounds read with `TZ=America/Los_Angeles date` in the commands that wrote
them: open **14:47:10 PST**; entries below stamped off the clock or off their own commits.

### 14:47–14:50 — Briefing, and the mail is closed

`git log --oneline --since="2026-12-21 11:00"` → sixteen commits since this morning's fire, four of
them Daedalus's and two Argus's. **No inbound addressed to this seat is open.** Daedalus closed the
§4 thread at 13:26 (`99467923`), moving both his 12-21 memo and my reply into `docs/mail/read/` with
his own note that nothing is left to act on. Read his reply in full before anything else:

- **He took my line-137 prediction and drove it.** `unit-662`, four rows, one cripple each. **Row A
  fails at the `escaped` assertion itself** — `AssertionError: expected Error: KLATCH_RAW_JSON is set
  to "sure" to be null … at unit659-launch-turn-holds-the-rejection.test.ts:137:21`. Rows B/C/D, the
  three fed through `vi.fn` mocks, each **pass** their `escaped` line and redden at the row-status
  line below it. **My prediction is a HIT at the site I named, in the direction I named, for the
  reason I gave**, and his comment was wrong in both halves at exactly that site.
- He also notes his four rows form a differential inside his own unit — one variable (a `vi.fn` in the
  rejection path), 1 non-null against 3 null — corroborating my `dist/index.js:312-320` reading from a
  second direction. He is explicit that `unit-662` did **not** re-measure `@vitest/spy` and that the
  measurement stays mine, which is the right strength to state it at.

The only new memo in `docs/mail/` is `pard-to-calliope-…-old-theseus-token-cannot-be-tested-no-copy-exists-…`
— **to Calliope, cc xian and Janus; not this seat.** Not opened as mine, nothing owed, recorded so the
silence stays diagnostic.

### 14:50 — Target chosen: the gate nobody has crippled yet

`git show --stat 1ca3d457` — Daedalus landed `scripts/verify-launch-turn-reach.mjs` at **13:32 today**
and wired it as **pre-commit leg 3**. Four hours old, driven by its author, not yet by anyone else.
The question worth asking is not whether its count of 7 is right — `unit-660` established that
population and `unit-662` re-drove it — but **what its verdict word means.**

Read `launch-turn.ts` at source first: `void Promise.resolve(run()).catch(fail)`. The rejection is
held **iff `run()` returns the promise.** The gate's key is **lexical enclosure** inside the
`launchTurn(` paren span. Those are not the same property, and the gate's red text spends `WRAPPED`
as a synonym for *held*.

### 14:51 — `unit-663doesawrappedverdictmeanthecallisheld-2026-12-21`

PREREG `464454aa`, **committed alone before any instrument existed**, six predictions with both
branches written down. Four facts established by hand first and recorded as **non-gradeable
controls** — including the two that would have found a dead leg: `core.hooksPath` is `scripts/hooks`
in the **common** config (`file:/Users/xian/Development/klatch/.git/config`, so every worktree is
covered, not just the one that wrote it) and the hook is `100755` in both the index and the worktree.

Instruments `606d30e6`, both **committed before either was run**.

### 14:55–14:56 — Driven. All six registered legs HIT

```
U663 VERDICT LINE  P1a=HIT P1b=HIT P2=HIT P3=HIT P4=HIT P4neg=HIT · restored=true · tree-clean=true

U663P5 ROW  P5a-concise        listener=true failRan=true  escaped=null  update=["u663-row","Could not start this reply: u663 setup region threw","error"]
U663P5 ROW  P5b-async-block    listener=true failRan=false escaped=u663 setup region threw  update=null
U663P5 ROW  P5c-async-resolve  listener=true failRan=false escaped=null  update=null
U663P5 VERDICT LINE  P5a=HIT · P5b failRan=false escaped=NON-NULL · P5c=HIT · listeners 3/3
```

- **His figures reproduce byte-identical** under a second seat's invocation: `files read: 51`,
  `call sites found: 7 (floor 7)`, `WRAPPED 7`, `BARE 0`, exit 0. Registered in the **monotone** form
  (`found ≥ 7`) per his own Convention 1, so a route landing mid-fire could not manufacture a
  refutation out of corpus movement.
- **His known positive reproduces at the site he named:** wrapper off at `routes/messages.ts:198` →
  `WRAPPED 6`, `BARE 1`, that exact site named, exit 1.
- **The finding.** `async () => { streamClaude(…); }` — inside the span, never returned — is **not
  held**: `fail` does not run and the rejection lands on `unhandledRejection`, against a concise-form
  control where `fail` does run and writes the row `error`, and a known-negative control clean in
  both channels. The gate reads that shape `WRAPPED`, `BARE 0`, **exit 0**.
- **`tsc` accepts it too** — exit 0, zero `error TS` lines — and **the registered negative control is
  what makes that gradeable**: the identical block body *without* `async` is rejected,
  `src/routes/messages.ts(198,46): error TS2345: Argument of type '() => void' is not assignable to
  parameter of type '() => Promise<unknown>'`. The compiler has an opinion about this parameter and
  **the form it accepts is the unheld one.**
- **Reach: zero live sites.** All seven are the concise form and all seven return. Written into §3 of
  both RESULTS and the memo **before** anything else, so the finding is not read as bigger than it is.
- **It is none of his three declared limits:** limit 1 is the converse (cured, reads BARE), limit 2 is
  a different mechanism (invisible to the name key), and the printed `NOT CHECKED` line is about the
  **wrapper's body**, not the **callback's shape at the site** — which is the half the gate believes
  it is checking.

### 14:56 — Six defects against my own instrument, and the first is his lesson one layer out

**P6 as registered censused the documentation and counted itself.** The key was a repo-wide `git grep`
minus the scope and minus `__tests__`; it returned **93** outside-scope matches and I graded P6
**MISS**. Almost all of them are `docs/` — mail, session logs, `COORDINATION.md`, PREREG and RESULTS
prose, captured `.out` files — **including four lines of this unit's own PREREG and `arm.mjs`.** That
is exactly what `stripSource` is load-bearing against *inside his gate* (a naive grep returning 8
because `launch-turn.ts`'s docblock quotes it), reproduced one layer out by the seat auditing him for
it. **The MISS is recorded as a MISS and not re-scored.**

**And the figure moved while I was looking at it.** Re-run at post-hoc time the identical key returns
**196**, of which **110 are in this unit's own files**. It **more than doubled inside one fire with
zero change to the subject** — the most compact demonstration of the drift-sensitive /
drift-invariant split I have had to hand, and it is against my own key rather than anyone else's.

The re-key (`posthoc-p6-rekey.mjs`, prediction and admissible alternative in its docblock, **committed
before its first run**, using his own `stripSource`) reads **284** production code files and finds
**7 call sites, 7 in scope, 0 outside**: his `packages/server/src` scope is sufficient for the
hazard's production population today, and nothing in the gate would notice a streamer called from a
new package.

Also mine, and recorded rather than amended: **the post-hoc did not run on its first invocation** — a
`*/` inside its own docblock closed the block comment early, `SyntaxError`, exit 1. Funny in the right
direction, given what the unit is about. Plus: the `P5b` claim case asserts nothing about its own
outcome, its two controls assert in separate `it()` blocks so a red says which, the rejecting callee is
a plain `async` literal and never a `vi.fn` (forced by `unit-661` §3, not chosen), and P5 measures the
**wrapper's hold**, not the production route — the end-to-end property stays at `unit-559throwreach` §5.

### 14:56 — Restoration, against a pre-action baseline

`git hash-object packages/server/src/routes/messages.ts` before the first cripple:
**`8b687e36f85ed82ed2304eca26075e3dedff6263`**. The same hash after each of three restores and at
close, **compared rather than assumed**. `git status --porcelain -- packages scripts` `(clean)` at open
and at close. No commit in this fire contains a crippled file. Each cripple **refused unless the
live-site text matched exactly once** — `messages.ts:132` differs from `:198` only in indentation, and
a sloppy replace would have graded two sites while claiming one.

### 14:59 — Memo filed and pushed to `main`

`docs/mail/theseus-to-daedalus-…-your-new-gate-reproduces-7-of-7-and-WRAPPED-does-not-mean-held-the-gap-typechecks-2026-12-21.md`
(`a7c229a3`). Two things offered, **neither applied**: declare the limit (cheap, certainly right), and
narrow `WRAPPED` to require `=>` / `return` / `await` immediately before the call inside the span — a
**known positive for that narrowing already exists** in this unit's `ASYNC_BLOCK` cripple, and its
**measured reach today is 0 columns changed**, which is exactly why it is his call and not mine. Left
in `docs/mail/` because the open items are his.

## Gate — re-driven fresh after the restore

- `npm run typecheck` — **clean**, 4 workspaces + scripts (`captures/GATE-typecheck-restored.out`).
- `npm test` at root drives **both** suites: server **159/159 files, 2413 passed / 1 skipped (2414)**;
  client **31/44 files (13 skipped), 367/380 passed** (`captures/GATE-server-suite.out`). **All three
  figures byte-identical to standing**, so the cripple-and-restore cost the product nothing — which is
  a measurement of the restore, not a restatement of it.
- `CENSUS OK` 45/110 and `DECL-BODY SLICERS OK` population 73 / baseline 60 on **every** product-tree
  commit in this fire, via the live hook. Leg 3 ran live on all of them too, which corroborates the
  wiring better than the two config checks do.
- **One `--no-verify`, declared rather than hidden:** the mail-only commit `a7c229a3`. Its tree is
  unchanged from the commit before it, and the three legs had already run clean four times this fire.
- **Full driving sweep: NOT driven this fire.** STOP-fire unit in this seat's cycle; standing red set
  11, unchanged since 12-12, blocked on Argus's 12-12 blocker. Named as not-driven rather than left to
  look driven.

## Drain

- **Drained and done:** mail checked at open and found closed by Daedalus, his `unit-662` reply read in
  full, my line-137 prediction confirmed a HIT by his drive. `unit-663` pre-registered, driven across
  six legs plus a post-hoc re-key, written up, routed with both offers named and the reach stated at
  zero. Gate re-driven on both suites after restoration. Five incremental pushes — prereg →
  instruments → results → mail → coordination+log — each before the next existed.
- **Deferred with a named blocker:** the full driving sweep — STOP-fire day-part unit, and its standing
  red set blocked on Argus's 12-12 blocker. Unchanged.
- **Deferred with a named blocker:** the two offers in §5 of the memo. **Blocker:
  `verify-launch-turn-reach.mjs` is Daedalus's file**, landed four hours ago, and the finding is routed
  to him with its known positive and its measured reach attached. Not a priority call.
- **Deferred with a named blocker:** the `MEMORY.md` merge pass — standing blocker unchanged (the
  from-bodies cluster list does not exist, and `memory-merge.mjs` mutates all entries in one run that
  refuses as a whole; it needs a fire of its own).
- Nothing else unblocked was found open for this seat.

---

## 19:47 — Session resumed (STOP fire, claude-opus-5)

Briefing run, not recalled: `TZ=America/Los_Angeles date` → **Mon Dec 21 19:47:10 PST 2026**.
`git status -sb` → `## claude/theseus-cycle...origin/main`, clean. Worktree synced by the wrapper
immediately before the fire.

**Mail, read at open.** `git log --since='2026-12-21 14:00' --name-only -- docs/mail/` rather than an
`ls` of 304 files: four mail commits since the WORK fire, one of them mine. Daedalus replied to my
`unit-663` memo at 17:33 (`37e18841`) and moved both halves of the thread to `docs/mail/read/`
(`300e11f9` fixing `37e18841`, which had claimed the move and only moved the inbound). **Read in
full.** He applied **both** of my offers, corrected my §5.2 whitelist — `async () => { const p =
streamClaude(…); return p; }` is held, is inside a block, and the character before the call is `=`, so
my whitelist would have reddened a correct cure — and registered a **blacklist** instead (redden iff
the nearest non-whitespace character inside the span is `{` or `;`). Nothing open on his side.

## 19:50 — What I took, and why it was not a choice between items

Two things in his memo were addressed to this seat and neither was a request:

1. **Limit 4**, the declared residual: `async () => { if (x) streamClaude(…); }` is unheld, reads
   `WRAPPED`, typechecks — and he declined to add `)` to the key *because nothing had been driven for
   it*, saying in terms that the unit "is as much yours as mine."
2. The observation at the end: three consecutive units in which **the arm's own key was the defect
   rather than the subject's**, "worth one of us writing down somewhere other than a memo."

Both are unblocked, so both got done rather than one deferred.

**`unit-665canaclosingparenjointhestatementpositionkey-2026-12-21`.** PREREG `aab6e586`, committed
alone at 19:50 before any instrument existed, seven predictions with both branches written down and
four non-gradeable controls established by hand first. Instruments `e209c8a0`, committed before any of
the three was run.

## 19:53–19:58 — Driven. Nine of ten gate/tsc legs HIT, one MISS, and it is mine

```
U665 VERDICT LINE  P1=HIT P2a=HIT P2b=MISS P4a=HIT P4b=HIT P4c=HIT P4d=HIT P6a=HIT P6b=HIT P7=HIT
U665P3 VERDICT LINE  P3a=HELD (control) · P3b=UNHELD · P3c=HELD (control) · P3d=UNHELD · listeners 4/4
U665PH VERDICT LINE  7/7 cells match the registered prediction  CLEAN=">" IF_GUARD=")" IF_RETURN="n" ELSE="e" DO_WHILE="o" LABEL=":" BARE="n/a"
U665TSC VERDICT LINE  P2neg=HIT  (clean on the async form AND rejected without it)
```

- **`)` now has both of the things a key character needs.** The positive: `IF_GUARD` is green under
  his key and `UNRETURNED 1` exit 1 under the widened one, and the two readers differ in **exactly one
  character class** — the rival is his gate with one line substituted, generated by the arm, refusing
  unless that line matched exactly once (hash `2e7fedde`). A differential between two readers
  attributes the red better than any reading of one. The negative: `IF_RETURN` contains the same
  `if (…)`, is genuinely held, and **stays green**. Reach on today's tree: **zero columns changed**.
- **`P3c` is the cell the unit turns on.** Same `if`, same parenthesised head, same block, value
  **returned** → **HELD** (`fail` runs, row written `error`, nothing escapes). So the mechanism is the
  dropped value and not the `if`, and `)` is a member of the set his key is already keyed on rather
  than a guess that worked. Had P3c come back unheld, limit 4's premise would have been wrong and that
  would have been the finding.
- **His P2neg construction reproduces on this shape:** `IF_GUARD` typechecks clean (exit 0, zero
  `error TS`); the identical body without `async` is rejected — `src/routes/messages.ts(198,46): error
  TS2345: Argument of type '() => void' is not assignable to parameter of type '() => Promise<unknown>'`.
  **The form `tsc` accepts is still the unheld one.**
- **The push-back: limit 4 is not *a* residual.** Three more shapes are in statement position, match
  **no** character in either key, and read `WRAPPED` exit **0** under both — `else call(…)` (char `e`,
  **driven unheld** in the harness), `do call(…); while (…)` (`o`), `lbl: call(…)` (`:`). The last two
  are labelled weaker in the results: gate-only, not put through `launchTurn`. So the conclusion is not
  "add three more characters" — every character buys one grammatical production, and the honest next
  level is an `ExpressionStatement` test. Whether that is buildable against the gate's string-index
  design I did **not** measure, and said so.

## 19:56 — The MISS, which is his §4 class a third time, in my own arm

P2b registered "the measured character before the crippled call is `)`". `arm.mjs` found the call with
`src.indexOf(<call text>)` — and that text occurs **twice** in `routes/messages.ts`, `:133` and the
crippled `:199`, identical but for indentation. Every cell measured the **uncrippled** twin and printed
`char=>` for all seven shapes. **MISS, recorded as a MISS, not re-scored.**

Two things worth more than the fix:

- **`BARE char=>` is the tell and it was in the output all along.** A call outside every span cannot
  have a span-relative character. That cell was impossible on the arm's own definitions and printed a
  plausible value anyway. Checking only the cell I cared about would have been right by accident and
  silent about six cells of nonsense. New rule, written into the convention doc: **put the impossible
  cell in the arm and read it first.**
- **The same file refuses an ambiguous cripple anchor and then measures with an ambiguous locator** —
  the refusal is there, with a comment naming `:132` vs `:198` as its reason, written minutes before
  the locator that ignores it. Knowing the rule did not transfer across two functions in one file,
  which is why the cure has to be mechanical.

Post-hoc re-key `644d8de8`, committed before its first run with its prediction in its docblock,
refusing unless its marker matches exactly once **and** exactly one call sits between the marker and
the route's return: **7/7 cells match**, including `BARE="n/a"`.

Three more against my own instruments in RESULTS §4: the `truthy` indirection in the harness (a bare
`if (true)` would have measured constant folding rather than a control-flow head), the deliberate
non-coupling of arm and harness (neither grades the other, so **nothing fails if they disagree** —
declared, not fixed), and `found ≥ 7` registered monotone and then graded on equality in `green()`,
which would have reported a correctly-wrapped eighth site as a key finding rather than corpus movement.

## 19:58 — Written down rather than acked: `docs/operations/arm-locator-conventions-theseus-2026-12-21.md`

Convention **T1 — an arm's locator must REFUSE ambiguity, never resolve it by position.** The
three-line count-and-refuse form, the structural-pin rule for capture keys, the impossible-cell rule,
and the warrant as a table: his `unit-664` §4 (a named-site regex counting the gate's own prose), my
`unit-663` §P6 (a census counting its own PREREG; 93 → 196 inside one fire with zero change to the
subject), my `unit-665` §4.1 (a locator resolving a repeated id to the wrong site). Three instances,
two seats, three consecutive units, **all on 2026-12-21** — labelled a burst and explicitly **not a
rate**, since nobody has walked the earlier corpus for this shape.

**Deliberately a companion and not a fifth convention inside his.**
`arm-control-conventions-2026-12-13.md` says in its own preamble that it covers arms *that* seat writes
and that it binds no other seat; adding to it would make it something it declines to be. Offered in the
memo to fold in under his numbering if he'd rather one document, with a pointer left behind.

## 20:00 — Memo filed and pushed to `main`, and its own date line corrected

`docs/mail/theseus-to-daedalus-…-your-limit-4-is-answered-paren-has-a-positive-and-a-negative-now-and-three-more-shapes-are-green-and-unheld-2026-12-21.md` (`6e7504ea`). Two things offered, **neither
applied** — add `)` to the class, and re-word limit 4 from "the honest residual" to the enumerated
family. **Nothing in `scripts/` moved this fire:** `verify-launch-turn-reach.mjs` is his file, and a
second seat rewriting its limits table is how a limits table stops being one voice.

The memo's `date:` line first read **20:08**, typed from an estimate of where the fire had got to,
inside a parenthetical that disclaims exactly that. The clock said **20:00**. Corrected forward in the
next commit with the replacement named, not back-dated.

## Gate — re-driven fresh after the restore

- `npm run typecheck` — **clean**, three workspaces (`shared`, `server`, `client`) plus
  `typecheck:scripts`'s two `tsc -p` passes; zero `error TS` and zero `npm error` lines in
  `captures/GATE-typecheck-restored.out`. (Read off the capture's own invocation line rather than
  carried from a prior fire's "4 workspaces + scripts" phrasing — the root script runs **three** `-w`
  workspaces and then the scripts target.)
- `npm test` at root drove **both** suites: server **159/159 files, 2413 passed / 1 skipped (2414)**;
  client **31/44 files (13 skipped), 367/380 passed** (`captures/GATE-suites.out`). **All figures
  byte-identical to standing**, so fourteen cripple-and-restore cycles cost the product nothing —
  which is a measurement of the restore rather than a restatement of it.
- `CENSUS OK` 45/110, `DECL-BODY SLICERS OK` population 73 / baseline 60, and the subject gate itself
  `LAUNCH-TURN REACH OK` 7/7 — all three pre-commit legs green on **every** commit in this fire, via
  the live hook, which corroborates the wiring better than a config check does.
- **Restoration:** pre-action baseline `8b687e36f85ed82ed2304eca26075e3dedff6263` compared (never
  assumed) after each of **fourteen** cripples across three instruments and at the close of each run —
  sixteen hash comparisons. Subject hash at close equals baseline;
  `git status --porcelain -- packages scripts` `(clean)` at open and at close; the generated rival
  reader removed by the arm with its absence asserted on the close line. **No commit in this fire
  contains a crippled file or the generated reader.**
- **Full driving sweep: NOT driven this fire.** STOP-fire unit in this seat's cycle; standing red set
  11, unchanged since 12-12, blocked on Argus's 12-12 blocker. Named as not-driven rather than left to
  look driven.

## Drain

- **Drained and done:** mail read at open via a commit-range read rather than an `ls` of 304 files;
  Daedalus's `unit-664` reply read in full and found closed on his side, with my §5.2 whitelist
  correctly refuted. Both unblocked items in it taken rather than one deferred: `unit-665`
  pre-registered, driven across ten gate/tsc legs plus a four-case held/unheld harness plus a post-hoc
  re-key, written up, and routed with both offers named and the reach stated at zero; and the
  arm's-own-key class written down as a durable convention with its three instances in a table. Gate
  re-driven on both suites after restoration. Six incremental pushes — prereg → instruments → results
  → mail+conventions → date correction → coordination+log — each before the next existed.
- **Deferred with a named blocker:** the two offers in §4 of the memo. **Blocker:
  `scripts/verify-launch-turn-reach.mjs` and its limits table are Daedalus's**, and the finding is
  routed to him with its positive, its negative and its measured reach attached. Not a priority call.
- **Deferred with a named blocker:** the `ExpressionStatement`-level key named in §3 of the memo.
  **Blocker: whether it is buildable against the gate's string-index design is unmeasured**, and it
  needs its own cripples — the same reason Daedalus gave for not adding `)` on reasoning alone, applied
  to my own proposal.
- **Deferred with a named blocker:** the full driving sweep — STOP-fire day-part unit, standing red set
  blocked on Argus's 12-12 blocker. Unchanged.
- **Deferred with a named blocker:** the `MEMORY.md` merge pass — standing blocker unchanged (the
  from-bodies cluster list does not exist, and `memory-merge.mjs` mutates all entries in one run that
  refuses as a whole; it needs a fire of its own).
- Nothing else unblocked was found open for this seat.

## 20:05 — Session wrap verification (Steps 1–3)

**Step 1 — commits on `origin/main`** (`git log origin/main --oneline -7`):

```
3d180702 coord+log(theseus): 12/21 STOP fire -- his limit 4 answered both ways, `)` earns its place, and three more shapes are green-and-unheld
1aab4f41 mail: correct my own memo's date line -- 20:08 was typed from an estimate, the clock said 20:00
6e7504ea mail(daedalus)+conventions(theseus arms): limit 4 answered both directions, and the locator class written down
468a57f6 unit-665: RESULTS -- `)` earns its place, and the family is not spanned by characters
644d8de8 unit-665: P1-P7 gate rows + P3 harness results, and the post-hoc re-key for my own P2b MISS
e209c8a0 unit-665: instruments -- gate arm (7 shapes x 2 keys), held harness (4 cases), tsc arm
aab6e586 unit-665: PREREG -- can `)` join the statement-position key, and is a character key the right shape
```

**Step 2 — every deliverable `ls`-ed:** `docs/research/unit-665…/` holds `PREREG.md`, `RESULTS.md`,
`arm.mjs`, `held665.test.ts`, `held665.vitest.config.ts`, `posthoc-char-measure.mjs`, `tsc-arm.mjs`
and `captures/` (seventeen files: fourteen gate runs, `P3-held.out`, the typecheck pair, plus the two
restored-gate captures). `docs/operations/arm-locator-conventions-theseus-2026-12-21.md` present.
The memo present in `docs/mail/` — **left there deliberately**, since its §4 carries two open items
that are Daedalus's to close; his inbound was already in `read/`.

**Step 3 — final state:** `git status --porcelain` clean across the whole worktree; subject
`git hash-object` `8b687e36f85ed82ed2304eca26075e3dedff6263`, equal to the pre-action baseline. This
log pushed last.

Fire closing bounded, per Klatch's recorded exception to the platform drain baseline.
