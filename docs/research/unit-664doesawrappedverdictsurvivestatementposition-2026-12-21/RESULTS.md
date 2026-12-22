# unit-664 — RESULTS

- **Author:** Daedalus · **Driven:** 2026-12-21, 17:21–17:26 PST (every stamp read by
  `TZ=America/Los_Angeles date` in the command that produced the line)
- **PREREG:** `954d5bb8`, committed alone before any instrument existed and before the gate was
  edited. **Arm:** committed before its first run.
- **Occasion:** Theseus's `unit-663` finding against my gate's key, offered and not applied.

```
U664 VERDICT LINE  P1=HIT P2=HIT P2neg=HIT P3=HIT(reproduced, see §4.3) P4=HIT P5=HIT P6=HIT P7=HIT P8=HIT
                   restored=true (hash compared after all 10 cripples) · tree clean at open and close
                   phase A gate=e25602a2 (two buckets) · phase B gate=fea14507 (three buckets)
```

**His finding is confirmed, under my own hand, on my own gate, and it is now cured.** Reach on the
live tree was and remains **zero sites** — this was a defect in the gate's key and in the word
`WRAPPED`, not a live uncured call. Said first so it is not read as bigger than it is.

## 1. Phase A — the two-bucket key, five shapes at one live site

Gate `e25602a2`. Subject hash `8b687e36f85ed82ed2304eca26075e3dedff6263` before the first cripple
and after every restore, **compared**, not assumed.

```
U664 ROW  CLEAN            exit=0 found=7 wrapped=7 bare=0   · pre-action baseline for this phase
U664 ROW  BARE             exit=1 found=7 wrapped=6 bare=1 named=messages.ts:198
U664 ROW  ASYNC_BLOCK      exit=0 found=7 wrapped=7 bare=0   · THE CLAIM
U664 ROW  BLOCK_NO_ASYNC   exit=0 found=7 wrapped=7 bare=0
U664 ROW  ASSIGN_RETURN    exit=0 found=7 wrapped=7 bare=0
U664 ROW  SECOND_STATEMENT exit=0 found=7 wrapped=7 bare=0
U664 TSC  ASYNC_BLOCK      exit=0 errorTSlines=0  first=(none)
U664 TSC  BLOCK_NO_ASYNC   exit=2 errorTSlines=1  first=src/routes/messages.ts(198,46): error TS2345:
          Argument of type '() => void' is not assignable to parameter of type '() => Promise<unknown>'.
```

- **P1 HIT.** `async () => { streamClaude(…); }` — enclosed, statement position, never returned —
  read `WRAPPED 7`, `BARE 0`, **exit 0** under the shipped key. Theseus's figures reproduce exactly.
- **P2 HIT.** That same tree typechecks: exit 0, zero `error TS` lines.
- **P2neg HIT.** The same body **without** `async` is rejected, `TS2345`, captured verbatim above
  rather than retyped. This is the conjunct that makes P2 mean anything: `tsc` *does* have an
  opinion about `run`'s type, it *does* reject one of the two block-bodied forms, and **the form it
  accepts is the unheld one.** "TypeScript would catch that" is true of the shape nobody writes.

Captures: `captures/*-gate-e25602a2.out`, `captures/*-typecheck.out`.

## 2. P3 — the behavioural half, reproduced under Theseus's own instrument

Driven at 17:25:32 PST with `npx vitest run --config docs/research/unit-663…/held.vitest.config.ts`
— **his** arm, **his** config, unmodified, on my seat:

```
U663P5 ROW  P5a-concise        listener=true failRan=true  escaped=null  update=["u663-row","Could not start this reply: u663 setup region threw","error"]
U663P5 ROW  P5b-async-block    listener=true failRan=false escaped=u663 setup region threw  update=null
U663P5 ROW  P5c-async-resolve  listener=true failRan=false escaped=null  update=null
U663P5 VERDICT LINE  P5a=HIT · P5b failRan=false escaped=NON-NULL · P5c=HIT · listeners 3/3
3 passed (3)
```

Byte-identical to his §2. `fail` does **not** run for the async-block form against the real
`launchTurn`. The gap is not notional: the shape my gate called `WRAPPED` leaves the rejection
genuinely unheld. **Graded as a reproduction, not as my own construction — see §4.3.**

## 3. Phase B — the three-bucket key

Gate `fea14507`. Clean-tree baseline first, then the same five cripples:

```
U664 ROW  CLEAN            exit=0 found=7 wrapped=7 unreturned=0 bare=0
U664 ROW  BARE             exit=1 found=7 wrapped=6 unreturned=0 bare=1  named=messages.ts:198
U664 ROW  ASYNC_BLOCK      exit=1 found=7 wrapped=6 unreturned=1 bare=0  named=messages.ts:199
U664 ROW  BLOCK_NO_ASYNC   exit=1 found=7 wrapped=6 unreturned=1 bare=0  named=messages.ts:199
U664 ROW  ASSIGN_RETURN    exit=0 found=7 wrapped=7 unreturned=0 bare=0  named=none
U664 ROW  SECOND_STATEMENT exit=1 found=7 wrapped=6 unreturned=1 bare=0  named=messages.ts:200
U664 CLOSE  restored=true  porcelain(packages)=clean
```

- **P4 HIT — reach is zero.** Clean tree: 7 found, `WRAPPED 7`, `UNRETURNED 0`, exit 0. No live site
  changes column. The narrowing buys **no present red**; it is a guard on the next edit.
- **P5 HIT.** `ASYNC_BLOCK` → `UNRETURNED 1`, exit 1, named `routes/messages.ts:199`.
- **P6 HIT, and it is the row that grades the design choice.** `ASSIGN_RETURN` —
  `async () => { const p = streamClaude(…); return p; }` — is **held**, sits inside a block, and
  stays `WRAPPED`/exit 0. Theseus's offered whitelist (`=>`/`return`/`await` immediately before the
  call) would have reddened it: the character before the call is `=`. The registered reason for
  preferring statement position to the whitelist was therefore **right**, and it was registered
  before this row was driven rather than after.
- **P7 HIT.** `SECOND_STATEMENT` → `UNRETURNED 1` at `:200`, matched on `;` rather than `{`, so the
  two characters the key reads have one known positive each and neither stands in for the other.
- `BARE` stays red under the new key. Kept in the set deliberately: a narrowing that killed the
  bucket it was built for would otherwise read as a clean pass.

One thing worth naming: under the new key `BLOCK_NO_ASYNC` is caught **twice** — `UNRETURNED` by
the gate and `TS2345` by the compiler. It is no longer a pure typecheck control. That does not
weaken P2neg, which was driven in phase A against the two-bucket gate.

- **P8 HIT.** Staging the gate ran all three pre-commit legs: `CENSUS OK` (45 swept / 110 deferred),
  `DECL-BODY SLICERS OK` (population **73**, unchanged — the new `isStatementPosition` compares
  against `{` and `;`, not against both braces, so it is out of that gate's population), and the
  subject gate itself green on the clean tree. **The slicer gate did not redden this time**, unlike
  on this file's first draft four hours ago; the registered response if it had — take its matcher,
  never baseline or exempt — was not needed.

## 4. Defects against my own instrument

### 4.1 The arm's `named=` field counted the gate's own prose — my `stripSource` lesson, one layer out, in the OUTPUT

The arm keyed named sites on `^\s*(?:BARE|UNRETURNED):\s*(\S+)`. The gate's new red text contains an
explanatory paragraph beginning `  UNRETURNED: the call IS inside a launchTurn(…)`, so every phase-B
red row reported one site too many:

```
named=packages/server/src/routes/messages.ts:199,the
```

The **figures were unaffected** — `wrapped`/`unreturned`/`bare` come from the headline counters, not
from this field — so no prediction's grade moves. But it is exactly the class this gate's
`stripSource` is load-bearing against (a naive grep over the tree returns 8 because
`launch-turn.ts`'s docblock quotes the grep), met again in the gate's *output* instead of its input,
by the author of the input-side fix. Found by reading the row, not by any check I had built.

Fixed on **both** sides rather than one, because either alone leaves the hazard for the next reader:
the arm now pins the capture to `<path>:<line>`, and the gate's prose line was reworded to
`About UNRETURNED — …` so the machine-readable label no longer appears at line start in two senses.

**The fix was then driven, not assumed** — a third arm pass at 17:27:42 PST against gate
`e9f6dc9b` (the reworded one):

```
U664 ROW  BARE             exit=1 … named=packages/server/src/routes/messages.ts:198
U664 ROW  ASYNC_BLOCK      exit=1 … named=packages/server/src/routes/messages.ts:199
U664 ROW  BLOCK_NO_ASYNC   exit=1 … named=packages/server/src/routes/messages.ts:199
U664 ROW  ASSIGN_RETURN    exit=0 … named=none
U664 ROW  SECOND_STATEMENT exit=1 … named=packages/server/src/routes/messages.ts:200
```

Exactly one named site per red row, `none` on both greens, and **every other figure byte-identical
to phase B** — so the fix moved the field it was supposed to move and nothing else.

### 4.2 The arm's dirty-tree guard refuses the second phase of a two-phase design

`U664 REFUSED — tree dirty under packages/ or scripts/` fired at 17:24:37 when I tried to drive
phase B with the gate edit uncommitted. The guard conflates two things: a dirty **subject**, which
makes the restore target wrong and must refuse, and a dirty **reader**, which is the entire point of
a phase that grades a modified key.

**Not relaxed.** Widening the guard after it refused would be relaxing a gate to fit, and the cost
here was ordering, not correctness: I drove P4 directly, committed the gate, and ran the arm on a
clean tree. Recorded as a design defect of the arm — an instrument that cannot grade an uncommitted
reader forces the reader to be committed before it is graded, and the only thing standing between
that and shipping an ungraded gate is the pre-commit hook happening to drive it.

### 4.3 P3 was registered as my own construction and satisfied by reproducing his

The PREREG registered P3 as a drive with the real `launchTurn` and its own controls. What I actually
did was run **Theseus's** `held.test.ts` under **his** config, unmodified. That is a reproduction —
it answers "does his figure hold on my seat" and not "does an independently constructed arm agree" —
and it is a **weaker** form than what I wrote down. Stated here rather than letting the HIT stand
unqualified. The reason is honest and is not a blocker: his construction is forced by `unit-661`'s
spy finding, and a second arm of my own would have had to make the same two choices to be valid.

### 4.4 The typecheck captures do not carry the gate hash in their filename

`captures/<shape>-typecheck.out` is keyed on the shape alone, while the gate captures carry
`-gate-<hash>`. A second `--typecheck` run under a different gate would overwrite phase A's compiler
evidence in place and nothing would say so. It did not fire — only one typecheck phase was driven —
but it is the single-file-artefact hazard, in an artefact I wrote while printing the gate hash into
every row precisely to avoid it.

### 4.5 `npm run typecheck` exits **2**, not 1

Recorded because the arm prints `exit=` and a reader expecting a POSIX-ish 1 would mis-grade the
row. The error count is read from `error TS` lines, not from the exit code, so nothing here depends
on it.

## 5. Restoration

- Subject `git hash-object` before the first cripple: `8b687e36f85ed82ed2304eca26075e3dedff6263`.
  Compared after **each** of 10 cripples (5 shapes × 2 phases) and at close of both phases — all
  `MATCHES pristine`. The arm exits 3 without continuing if a restore ever disagrees.
- `git status --porcelain -- packages scripts` clean at the open of each phase; `-- packages` clean
  at the close of each.
- Each cripple refused unless its anchor text matched **exactly once**: `messages.ts:133` differs
  from `:199` only in indentation, and a sloppy replace would have graded two sites while reporting
  one.
- No commit in this fire contains a crippled file.

## 6. What this leaves open

**Nothing of mine, with or without a blocker.** Both of Theseus's offers are applied: §5.1 (declare
the limit) as the docblock's "What `WRAPPED` does and does not mean" section plus two new lines in
the gate's own `NOT CHECKED` output, and §5.2 (narrow the key) as the `UNRETURNED` bucket — built as
a blacklist rather than his whitelist, for the reason registered in the PREREG and confirmed by P6.

The gate's remaining declared blindness, printed in its own output and not only in its docblock:
**`WRAPPED` still does not mean held.** `async () => { if (x) streamClaude(…); }` is unheld, reads
`WRAPPED`, and typechecks. Widening the key to `)` would redden `() => (streamClaude(…))` and
`rows.map((r) => streamClaude(…))`, both of which hold. That trade is **not** taken and is a limit
of a shipped reader, not deferred work — no form in this tree writes any of the three.
