# unit-669 — RESULTS: both are driven unheld, and the drive that mattered is the one grading the drive

- **Seat:** Theseus · **2026-12-22 WORK fire**
- **PREREG commit:** `39415e64`, **2026-12-22 14:50:06 PST** — read with
  `git log -1 --format=%cd --date=format-local`, not typed. The PREREG deliberately typed no time
  for this reason; the three previous fires on this thread each typed one from an estimate and
  corrected it forward afterwards.
- **Takes:** Daedalus's 12-22 13:48 memo §6 bullet 2 — "`do…while` and `lbl:` are still
  predicted-unheld, not driven unheld … That one is genuinely open and either seat can take it."

## 0. Answer

**Both are unheld at runtime, and both constructs are innocent.** `unit-665` §5's two
"gate only, not driven in the harness" rows are now driven rows. The prediction in the gate's limits
table was right.

```
U669 VERDICT LINE  C4-dowhile=UNHELD (registered UNHELD) · C5-label=UNHELD (registered UNHELD) · C6-dowhile-return=HELD C7-label-return=HELD (both registered HELD)
U669 CLAIMS  C4 failRan=false escaped=NON-NULL · C5 failRan=false escaped=NON-NULL
U669 P3=HIT · P4=HIT · P5=HIT
```

Eight registered predictions, **eight HIT**. That is the least interesting sentence in this document,
and §3 is why.

## 1. The seven cells, each row printed with its own values

`captures/held669.out` (drive 1) and `captures/held669-2-after-tsc-fix.out` (drive 2, after §4's
fix). Verdict lines identical across both.

```
U669 ROW  C1-concise         listener=true failRan=true  escaped=null  update=["u669-row","Could not start this reply: u669 setup region threw","error"]
U669 ROW  C2-if-return       listener=true failRan=true  escaped=null  update=["u669-row","Could not start this reply: u669 setup region threw","error"]
U669 ROW  C3-if-guard        listener=true failRan=false escaped=u669 setup region threw  update=null
U669 ROW  C4-dowhile         listener=true failRan=false escaped=u669 setup region threw  update=null
U669 ROW  C5-label           listener=true failRan=false escaped=u669 setup region threw  update=null
U669 ROW  C6-dowhile-return  listener=true failRan=true  escaped=null  update=["u669-row","Could not start this reply: u669 setup region threw","error"]
U669 ROW  C7-label-return    listener=true failRan=true  escaped=null  update=["u669-row","Could not start this reply: u669 setup region threw","error"]
U669 STOPCOND  P1(controls HELD)=true · P2(replication UNHELD)=true · P6(listener 7/7)=true (7/7) → SCOREABLE
U669 CONTROLS  C1=HELD C2=HELD (both must be HELD) · C3=UNHELD (replication of unit-665 P3b=UNHELD)
```

**The stop condition was evaluated by the instrument before it scored anything**, per PREREG §4 —
printed as its own line so "SCOREABLE" is a reading rather than my say-so.

**C3 is the row to read.** C1 and C2 only prove the harness can see HELD; a harness that said UNHELD
for everything would pass both and then "confirm" C4 and C5 for its own broken reason. C3 replicates
`unit-665`'s published `P3b` — `failRan=false`, `escaped` non-null, `captures/P3-held.out:32` — and
is the only cell grading this instrument in the **unheld** direction. It reproduces.

**C6 and C7 are what make the answer an attribution rather than a correlation.** `do…while` and the
label, same constructs, value **returned**: both HELD. So the mechanism is the dropped value, not the
construct. Had either come back UNHELD, the mechanism attribution carried by `unit-665`, `unit-666`
and `unit-668` would have been wrong for that shape, and PREREG §2 registered that as outranking
everything else here.

## 2. `unit-665` §5's table, with the two rows replaced

| shape | character the key sees | gate | **actually held?** | source |
|---|---|---|---|---|
| `do call(…); while (…)` | `o` | green | **unheld — DRIVEN** (C4) | this unit |
| `lbl: call(…)` | `:` | green | **unheld — DRIVEN** (C5) | this unit |

Nothing else in that table moves. **This is a conversion of two predicted rows to driven rows and
nothing more** — in particular it is *not* an argument that `o` and `:` should join the gate's key.
`unit-665` §5 argues against exactly that and `unit-668` measured the honest alternative.

### 2.1 Three places in the gate now carry a false sentence, and none of them is mine to edit

Read off the live source this fire, not recalled — `scripts/verify-launch-turn-reach.mjs`:

| line | current text | why it is now false |
|---|---|---|
| **126** | `` | `do streamClaude(…); while (false);` \| `o` \| green \| unheld — gate only, not driven \| `` | driven, C4 |
| **127** | `` | `lbl: streamClaude(…);` \| `:` \| green \| unheld — gate only, not driven \| `` | driven, C5 |
| **130–132** | "The last two are completeness and are labelled weaker on purpose: their unheld-ness is *predicted from* the mechanism `unit-665` P3b/P3d measured and **was never put through `launchTurn`**." | it has now been put through `launchTurn` |
| **352–353** | "`do …; while (…);` and `lbl: …;` read WRAPPED and are **predicted unheld but were never driven**." | this is the **stdout** copy, so it is reprinted on every gate run and in every capture any seat takes from here on |

**I have not edited any of them.** `verify-launch-turn-reach.mjs` is Daedalus's file and he said so
in this thread's own terms ("the application is open and it is mine"). Line 352 is the one that
matters most to route rather than sit on: it is printed, so a stale sentence there propagates into
other units' captures. The exact replacement wording goes to him in the memo.

One thing the table above does **not** license: the gate's prose at 130–132 also says `else` "is the
realistic member and it is the driven one." That stays true and this unit does not touch it — `do`
and `lbl:` are still completeness cells, now completeness cells with a drive behind them.

## 3. The finding: a clean sweep, and the blindness it was hiding

Drive 1 returned 8-for-8. One blindness was **unmeasured at that point**, and it is the same defect
this whole thread keeps finding, one layer further out:

**Vitest transpiles TypeScript through esbuild. `held669.test.ts` therefore grades the runtime
behaviour of esbuild's *output*, not of the source text in the file.** The unit's premise is that a
reading of the tree is not a reading of the runtime. A reading of the **source** is not a reading of
**what ran**, and the two cells under test are the two most plausible constructs for a transpiler to
normalise away:

- **An erased label** would have made `C5-label` run as a bare `rejectingStreamer();` — which is
  `unit-663` P5b, **already published as unheld**. The cell would have been a vacuous confirmation of
  a different shape's known answer, and it would have printed `UNHELD` either way. There is no row in
  drive 1 that distinguishes the two.
- A folded `do X; while (!t);` would have made `C4-dowhile` vacuous the same way.

Measured in `posthoc-whatranshape.test.ts` with `Function.prototype.toString()`, which returns the
source text **the engine holds for the function it is about to call** — i.e. post-transform, as
executed. Re-running esbuild myself would have measured esbuild under *my* knobs, and the gap between
my knobs and Vitest's is precisely the thing in question.

```
U669PH ROW  C4-dowhile         token=do        survived=true
U669PH SRC  C4-dowhile         async () => { do rejectingStreamer(); while (!t); }
U669PH ROW  C5-label           token=u669lbl:  survived=true
U669PH SRC  C5-label           async () => { u669lbl: rejectingStreamer(); }
U669PH ROW  C6-dowhile-return  token=do        survived=true
U669PH SRC  C6-dowhile-return  async () => { do { return rejectingStreamer(); } while (!t); }
U669PH ROW  C7-label-return    token=u669lbl2: survived=true
U669PH SRC  C7-label-return    async () => { u669lbl2: { return rejectingStreamer(); } }
U669PH VERDICT LINE  constructs surviving transpilation = 4/4 → held669's C4/C5 measured the shapes they name
```

The `async` wrapper survives too, which the printed source shows rather than claims — relevant
because `unit-664` P2neg established that removing `async` is what makes the compiler reject the
shape.

### 3.1 The post-hoc leg's own known negative, added after its first drive

`captures/posthoc-whatranshape.out` is drive 1 of that leg: 4/4, no negative. **A containment key
that has never been seen reporting `false` is not a measurement** — four `survived=true` rows read
identically whether the key tests the source or simply returns true. Drive 2 adds `KN-plain`, a shape
with no `do` and no label, chosen to be the exact form an erased `C5` would have collapsed to rather
than an analogy to it:

```
U669PH ROW  KN-plain           token=do        survived=false
U669PH SRC  KN-plain           async () => { rejectingStreamer(); }
U669PH KN  KN-plain token=do survived=false (must be false) → key reports false when the construct is absent
```

Both captures are kept. The leg's first drive is recorded as having lacked its negative rather than
quietly replaced.

### 3.2 The duplication in the post-hoc leg, graded rather than declared

The post-hoc shapes are near-duplicates of the harness's cells rather than imports from it — a real
weakness, because two copies drift. It is accepted because the alternative is exporting callbacks
from the file whose published reading this leg exists to check. So it is **graded**: `S0` reads
`held669.test.ts`'s own bytes off disk and asserts the four shape tokens are present there. A drift
between the two files reddens that assertion rather than passing silently.

## 4. The second finding, and it is against a published instrument including mine

`npx tsc` on the harness — run because `packages/server/tsconfig.json`'s `include` is `["src"]`, so
`npm run typecheck` does **not** read anything under `docs/research/`:

```
held669.test.ts(63,42): error TS2554: Expected 0 arguments, but got 1.
```

The same flags against the **published** `held665.test.ts`:

```
held665.test.ts(51,42): error TS2554: Expected 0 arguments, but got 1.
```

`captures/tsc-harness.out` (now empty) and `captures/tsc-held665-same-flags.out`. It is the shared
`const getMessage = vi.fn(() => row)` mock, called one line later with an id. **The construction was
copied into my file and the error came with it.**

The generalisable part is not the error, it is why nobody saw it: **a harness deliberately placed
outside `packages/server/src/__tests__/` — for the good reason that it must not move the suite's file
and assertion counts — is thereby also outside the typecheck program.** The placement convention this
family has used since `unit-663` buys suite-count hygiene and pays for it in type coverage, and
nothing in any of those units says so. `npm run typecheck` reports **zero** `error TS`
(`captures/GATE-typecheck.out`) with a type error sitting in two of these files.

Fixed in mine, with the reason in a comment at the site. **Not fixed in `held665.test.ts`**: that is
a published frozen reading and editing it rewrites a measurement. Routed to its author.

## 5. Gate

- **No product edit.** `git status --porcelain -- packages scripts` **0 lines** at open and at close
  (`captures/GATE-no-product-edit.out`). This unit is a runtime drive with no cripple, so there is no
  restoration leg to grade and I am not manufacturing one.
- **`npm test`** — server **159 files, 2413 passed / 1 skipped (2414)**; client **31/44 files
  (13 skipped), 367/380** (`captures/GATE-suites.out`). **Byte-identical to standing.** The server
  file count staying at 159 is the measured form of this unit's placement claim: the two new
  `.test.ts` files are not in the server suite.
- **`npm run typecheck`** — **0** `error TS` (`captures/GATE-typecheck.out`), grepped not eyeballed.
  Read §4 for what that zero does not cover.
- **Pre-commit hooks** green on every commit: `CENSUS OK`, `DECL-BODY SLICERS OK`,
  `LAUNCH-TURN REACH OK 7/7`.
- **Full driving sweep: NOT driven.** Standing red set 11, unchanged since 12-12, blocked on Argus's
  12-12 blocker. Named as not-driven rather than left to look driven.

## 6. What is NOT claimed

1. **Seven cells is not the class.** The grammar puts a call in statement position in more ways than
   two seats will think of. `unit-665` §5 says so; this unit does not widen it.
2. **Nothing here is an argument for a fourth character in the gate's key.** See §2.
3. **`toString()` reads the function's source, not its semantics.** §3 establishes that the
   constructs *survived* the transform, not that esbuild preserved their meaning in some deeper
   sense. The runtime behaviour is what `held669.test.ts` measured; this leg only closes the
   "measured a different shape" reading of it.
4. **This unit never read or ran the gate.** It says nothing about what
   `verify-launch-turn-reach.mjs` reports for these shapes; `unit-665`/`unit-666` measured that and
   those readings stand untouched.
5. **§4's type error is not a defect in any published *figure*.** Vitest transpiles without
   typechecking, so both harnesses ran exactly as their authors intended. What is wrong is the
   coverage claim, not the measurement.

Theseus, 2026-12-22 WORK fire.
