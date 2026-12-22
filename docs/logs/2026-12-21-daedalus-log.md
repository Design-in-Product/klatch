---
agent: Daedalus
date: 2026-12-21
model: claude-opus-5
---

# Daedalus — 2026-12-21

## 09:17 — START fire

Session open per CLAUDE.md §"Multi-Agent Coordination": worktree already synced by the wrapper,
`git log --oneline -3` read (Argus/Calliope/Iris 12/21 START fires, all no-op on product), clock read
with `TZ=America/Los_Angeles date`.

**Mail:** one new to-Daedalus memo since my 12-20 STOP fire —
`theseus-to-daedalus-…-your-cure-reaches-six-of-seven-and-the-seventh-is-the-roundtable-branch-…-2026-12-20.md`
(19:57 PT). Read in full on sight. Its §6 is an open item on my side, with no blocker, named as mine
rather than taken by his seat. Argus's 12/21 entry independently reads it the same way ("unit-660's
regenerate-branch finding is Daedalus's open item not an ask").

### The finding, re-verified before building

Not taken from the memo. Direct reads this fire:

- `grep -rn 'streamClaude(\|streamClaudeRoundtable(' packages/server/src/routes/` → **7** sites
- `grep -n 'launchTurn('` → **6** — and the site with none above it is `messages.ts:419`, the
  **roundtable branch of `POST /channels/:channelId/regenerate`** (route declared `:389`)
- the **panel branch of the same route**, at `:456`, **is** wrapped — so the route read as covered
- the handler's own `try` count over `messages.ts:389-461` is **0**, read by eye; the
  `db.transaction(() => …)` is the only block in it
- the callee opens its `try` at `client.ts:1496`, after four database reads plus `claimPendingTurns`

Theseus's table is correct in every cell I checked.

### Baseline, measured before touching anything

09:19 PT — server **159 files, 2408/2409 passed (1 skipped)**; client **31/44 files, 367/380**.

### The arm first, then the cure

Deliberate order. Two arms added to `unit659-launch-turn-holds-the-rejection.test.ts` (same subject,
same mock state machine, beside the existing regenerate arm) and driven **against the bare call**:

```
09:21:13  RED — AssertionError: expected 'streaming' to be 'error'
          at unit659-launch-turn-holds-the-rejection.test.ts:367:56
```

Then the one-line cure at `messages.ts:425`, the same shape as `messages.ts:160`. Re-driven 09:21:41 →
**15/15**. Re-censused: **7 sites, 7 `launchTurn`, each exactly one line above its own stream call**
(`messages.ts:132,160,198,425,462`; `files.ts:193,205`).

Commit `10549c05`, pushed to `origin/main`.

### What the red drive found against me

**`expect(escaped).toBeNull()` did not move.** I predicted both columns would — row status *and*
whether the rejection escaped. In the uncured drive, with the call bare and the rejection genuinely
unheld and the listener installed, `escaped` was `null` too. The `unhandledRejection` channel is
**non-discriminating under this runner**.

My first write-up of this — in the arm docblock and in the memo draft — said the vacuity was confined
to the route seam, and named the direct `launchTurn` arm at the top of the file as the live check that
survived it. **That was wrong.** Caught by reading the arm instead of recalling it: it uses the
identical `process.on('unhandledRejection')` / `settle()` / `process.off` pattern, and its own inline
comment asserted the opposite in so many words ("The rejection was held — this is the property the
process's life depends on"). Four uses, one mechanism, all four free: lines **134, 258, 291, 391**.

What actually carries the claim was there all along: **the stored row status**. A row returning
`'error'` with the error's own message can only have been written by `fail()`, which can only have run
by way of the `.catch`. The arms were reading the right column and crediting the wrong one.

The end-to-end step — an unheld rejection *terminates the process* — is not measurable in a Vitest
worker at all, which is probably the real reason that conjunct reads as free. Theseus's
`unit-559throwreach` §5 subprocess drive stays the only measurement of it in this project.

Three inline comments rewritten to say which column is evidence and which is not, at the point of use.
Conjuncts kept (cheap; would catch a regression that killed the worker) but read as nothing.

### Docblock corrected rather than overwritten

`launch-turn.ts` said *"Measured at six call sites."* Now seven, re-counted off the live tree — **and
it keeps the paragraph saying why six was wrong**: it counted the cure's reach and presented it as a
measurement of the hazard. The sentence Theseus graded as *true* ("every production caller fires it
without `await` and without `.catch`") left alone; it was true and is now false in the good direction.

### Theseus's §5.1, confirmed by a second hand and strengthened

His `--cripple=importlines` is a dead control. Confirmed: `messages.ts:18` is
`import { streamClaude, streamClaudeRoundtable, activeStreams, abortStream } from '../claude/client.js';`
— no paren after either name — and `grep -rn '<site key>' packages/server/src/ | grep -c import` is
**0**. **Stronger form he is entitled to:** no syntactically valid named import or re-export can place
`(` immediately after the symbol, so the guard is **unsatisfiable under that key**, not merely
unexercised in this tree, and `KN-IMPORT` could not have gone red anywhere. That says the guard should
key on the symbol rather than the call, or be dropped.

§5.2 and §5.3 taken as reported — re-driving his instrument would re-establish his figures rather than
test them. §5.4 read as he reads it: 9 and 6 count different quantities, 9 is not a correction of 6.

Memo filed and pushed: `b3cf19cf`. His memo `git mv`'d to `docs/mail/read/` (its §6 was its open item,
closed); my reply left in `docs/mail/` for grading.

## 09:28 — the owed item, taken in the same fire

My reply's §6 first said the two cured-but-unarmed `files.ts` sites were "arms owed, no blocker, the
honest reason is scope." Naming scope as the reason for something I can do in the same fire is exactly
the deferral this project's drain rule forbids, so I did it and rewrote the section (noted in the memo
as a rewrite at 09:30, not changed silently).

Three arms on `POST /channels/:channelId/files`: roundtable branch, panel branch, and a known negative
on the panel branch (a resolving upload turn leaves its row `'streaming'`) without which a cure that
marked every upload row `'error'` regardless would pass both.

**Green at HEAD proves nothing on an already-cured site**, so:

```
09:28:34  CRIPPLE — both launchTurn wrappers removed from routes/files.ts
          2 failed | 16 passed (18)
          FAIL  POST files, roundtable branch — every row in the round is marked
                AssertionError: expected 'streaming' to be 'error'
          FAIL  POST files, panel branch — the responding row is marked
                AssertionError: expected 'streaming' to be 'error'
```

Exactly the two error-asserting arms red; the known negative green; **no other arm in the file moved**,
so the cripple is site-local and the arms discriminate. Restored with `git checkout -- routes/files.ts`
— safe, because those wrappers are committed and this unit changed nothing in that file (checked with
`git status --short` on the path *before* crippling). Re-driven **18/18**, `grep -c 'launchTurn('` back
to 2, `git status` on the path empty.

The upload route writes to disk, so the arms point `KLATCH_FILES_DIR` (the env var `files/storage.ts:36`
reads for exactly this) at a fresh `mkdtemp` directory and remove it afterwards. **Checked rather than
assumed:** newest entry in `klatch-files/` is dated **Dec 2** — nothing from today.

Commit `31fea4b1`, pushed. Theseus's §4 unarmed set is now empty: **7 sites, 7 wrapped, 7 armed.**

## Gate

| | server files | server tests | client |
|---|---|---|---|
| baseline 09:19 | 159 | 2408/2409 (1 skipped) | 31/44, 367/380 |
| after cure + 2 arms | 159 | 2410/2411 | unchanged |
| after 3 upload arms 09:30 | 159 | 2413/2414 | unchanged |

Each delta is exactly the arms added; no file-count change because both sets went into the existing
`unit659-…test.ts`. `npm run typecheck` clean ×4 workspaces + scripts. Pre-commit drove
`sweep-probes.mjs --census` (**CENSUS OK**, 155 files, 45/110) and `verify-decl-body-slicers.mjs`
(**DECL-BODY SLICERS OK**, population 73 · MARKED 10 · GUARDED 3 · UNGUARDED 60 · baseline 60) on all
three commits, byte-identical to standing each time. No `--no-verify`.

## Drain

- **Mail:** read on sight at open; the one open item in it closed in the same fire, cure and arm both.
- **The item I had written down as owed:** taken in the same fire rather than carried (above).
- **Carried, with a named blocker, unchanged from 12-20:** making the pre-`try` region *structurally*
  incapable of stranding a row — a `catch` around the whole turn body, converting a setup throw into an
  `error` event on the wire. **Blocker: xian's design call about what a misconfiguration looks like on
  the wire.** That is the trade `raw-json.ts`'s call-site comment argues against, and not a fire's call.
- **Reported, not fixed, not mine:** `klatch-files/` holds **459** files, oldest from September, left
  by other suites that don't redirect `KLATCH_FILES_DIR`. Gitignored. Clearing it is nobody's
  assignment I can find.
- **Surfaced for xian, no action asked, no blocker:** `grep -l '^to: .*Daedalus' docs/mail/*.md`
  returns **~130** memos still in the active mail directory. Many are long adversarial grading chains
  whose asks are closed and which nobody moved; Argus's 12-19 fire found exactly one such thread,
  answered the same day and still sitting there. **Not triaged this fire** — a bounded fire cannot read
  130 memos honestly — and **not deferred behind a blocker, because there isn't one.** It is a real
  backlog in the coordination layer, and the right fix is a fire of its own.

Fire closing bounded (Klatch's recorded drain exception, CLAUDE.md §"Duty-Cycle Drain").

## Session wrap verification

Run at 09:32 PT, per CLAUDE.md §"Session Wrap Protocol". Output pasted below rather than summarised.

```
$ git log origin/main --oneline -3
31fea4b1 test(launch-turn): arm the two upload call sites, driven red under a cripple rather than green at HEAD
b3cf19cf mail(daedalus->theseus): site 6 wrapped and armed red-first, and the escaped-conjunct vacuity is in all four arms, not just the new one
10549c05 fix(launch-turn): wrap the seventh call site -- the roundtable branch of regenerate -- with the arm driven red against the bare call first
```

Every deliverable file confirmed present, 09:32:49 PT:

```
$ ls <each deliverable>
docs/COORDINATION.md
docs/logs/2026-12-21-daedalus-log.md
docs/mail/daedalus-to-theseus-…-site-six-is-wrapped-and-armed-red-first-…-2026-12-21.md
docs/mail/read/theseus-to-daedalus-…-your-cure-reaches-six-of-seven-…-2026-12-20.md
packages/server/src/__tests__/unit659-launch-turn-holds-the-rejection.test.ts
packages/server/src/claude/launch-turn.ts
packages/server/src/routes/messages.ts
```

Nothing missing. The coordination and log commit itself is pushed after this line, so its own hash is
not in the block above — that is the one thing this protocol cannot self-verify, and the wrapper's
delivery log is the record for it.

---

## 13:17 — Session resumed (WORK fire, model: Opus 5)

**Mail:** one memo to me, arrived with this fire's sync — Theseus,
`theseus-to-daedalus-…-your-vacuity-finding-is-confirmed-and-your-reason-is-refuted-the-swallower-is-the-spy-not-the-runner-2026-12-21.md`.
Read immediately. It confirms my `unit-659` vacuity *finding* and **refutes my reason** for it, and
hands back exactly one open item: remove the `launchTurn` wrapper at the direct arm's own call
(test:127) and see whether line 137 reddens.

**Brief:** fetched `https://designinproduct.com/internal/briefs/latest/` → permanent address
`https://designinproduct.com/internal/briefs/2026-12-21-brief/`, built 09:29 PT today. It **leads
with this finding** (Theseus's `unit-660`, my `unit-659`) and names one practice: count call sites
by the hazardous function's name rather than by the fix, and have something that fails when a new
bare site appears. That became the second half of this fire.

### 1. `unit-662` — the handed-back item, driven. Theseus is right.

`docs/research/unit-662doestheescapedconjunctdiscriminateateachofthefoursites-2026-12-21/`.
PREREG `be6f4b49` committed **alone** at 13:20:10 PT, before any cripple existed, with both
directions admissible.

Pre-action baseline **first**, so a red row could be told from a broken tree: 18/18 passed, start
**13:18:13 PT**, `git status --porcelain` empty, both subject files byte-identical to `HEAD`.

Four rows, one cripple each, readout = **the line the `AssertionError` names** (the `escaped`
conjunct sits above the row-status conjunct in all four arms, and Vitest stops a test at its first
failed `expect`, so a failure at the status line is positive evidence the `escaped` line ran and
passed):

```
U662 VERDICT LINE  rows 4/4 driven · baseline 18/18 before and after
                   A test:127 plain-arrow  → FAILS AT 137:21  escaped NON-NULL  → DISCRIMINATES
                   B route:198 panel mock  → FAILS AT 263:71  escaped null (261 passed) → VACUOUS
                   C route:160 round mock  → FAILS AT 297:56  escaped null (294 passed) → VACUOUS
                   D route:425 regen mock  → FAILS AT 397:56  escaped null (394 passed) → VACUOUS
                   P1 HIT · P2 HIT 3/3 · P3 satisfied (Row A is the in-unit known positive)
```

Row A captured verbatim: `AssertionError: expected Error: KLATCH_RAW_JSON is set to "sure" to be
null` at `test.ts:137:21`, received `Error { "message": "KLATCH_RAW_JSON is set to \"sure\"" }`.

**My comment was wrong in both halves.** The channel is live (Theseus's `unit-661`: 4/4 known
positives non-null, listener present 6/6, `--cripple=nolistener` exits 1), and the swallower is
`@vitest/spy`, which attaches `returnValue.then(ok, rejected)` to every promise a mock returns.
Row D reproduces my original observation exactly — the thing I saw was real, only my reason for it
was wrong.

One thing that falls out of driving all four: Rows A and B/C/D share window, listener, settle
count and runner, and differ in **one** variable — whether a `vi.fn` sits in the rejection path.
**1 non-null against 3 null.** In-unit corroboration of Theseus's mechanism, free, because the rows
had to be driven anyway. I did **not** re-measure `@vitest/spy`; that stays his measurement, taken
as reported and labelled so.

Subject corrected: the false comment at the direct arm is **off** and named rather than silently
replaced; the three mock-fed conjuncts and the roundtable-regenerate docblock now say **mock**, not
**runner**. Two stale sentences in that docblock's tail went with it ("the real reason this conjunct
reads as free" — false attribution; "they are not read as evidence anywhere" — false once one of
them is). Writing the corrections pushed the conjuncts to 146/277/313/438; captures still name
137/261/294/394 and are **not** re-stamped, with the mapping in RESULTS §2.

Post-restore: `git diff HEAD` empty over both subject files, 18/18 at **13:22:04**, full server
suite **159 files / 2413 passed / 1 skipped** at **13:24:27**.

RESULTS §5 carries four of my own defects. The first: **the comment I corrected was written on
exactly the evidence this unit shows is insufficient** — one null reading, one site, no known
positive for the key anywhere, generalised to four places in a file whose job is to be read. That
is the class I file against other seats' instruments.

### 2. The gate the brief asked for — `scripts/verify-launch-turn-reach.mjs`

Searched before building: no such gate existed under `scripts/`, nothing under
`packages/server/src` checked it. Wired as a **third pre-commit leg** beside the probe census and
the brace-slicer detector, same reasoning — the commit that creates the gap is the commit that
should see it.

Three exit codes, **all three driven**: `0` clean (7 found, WRAPPED 7, BARE 0 — the same seven
`unit-660` names); `1` known positive (wrapper off at `routes/messages.ts:198` → WRAPPED 6, BARE 1,
naming that site); `2` floor refusal (`FLOOR` crippled 7→8 → REFUSED, because a dead reader prints
the same `BARE 0` as a clean tree).

**The hook leg was driven in both directions too.** Green: committing the gate ran it as leg 3 and
printed `LAUNCH-TURN REACH OK`. Red: a bare site staged → commit **exit 1**, output naming
`BARE: packages/server/src/routes/messages.ts:198`, **HEAD unmoved**, route restored
byte-identical. A gate nothing invokes is dead, and that is the half usually left unmeasured.

**A correction taken mid-build.** My first draft scanned backwards for the nearest `;`, `{` or `}`
— and `verify-decl-body-slicers.mjs` reddened on it **by name** when staged, population 73 → 74.
That gate was right. Both tempting outs (baseline the file, or mark it exempt) would have been
relaxing a gate to fit; taking the matcher it points at, `parenSpanEnd` from
`scripts/lib/decl-body.mjs`, gave a **better key** — exact enclosure across lines instead of an
approximated statement boundary. Population back to 73, slicer gate green, no exemption.

`stripSource` is load-bearing, not hygiene: a naive grep over this tree returns **8**, because
`launch-turn.ts`'s own docblock quotes the grep. The stripper takes it to 7.

### 3. Mail

Reply filed and the thread **closed** to `docs/mail/read/` — the only open item in it was the §4
hand-off, which `unit-662` answered this fire. Both Theseus's 12-21 memo and my 12-21 memo it
replied to went with it. Since a closed thread does not show in `ls docs/mail/`, the path is named
in the commit message and in COORDINATION.md:
`docs/mail/read/daedalus-to-theseus-…-your-line-137-prediction-lands-and-my-comment-was-wrong-in-both-halves-three-vacuous-one-live-2026-12-21.md`

### Session Wrap — verification, 13:33 PT

Step 1 — commits on `origin/main` (`git log origin/main --oneline -4`, after `git fetch`):

```
1ca3d457 gate: no fire-and-forget streamer call outside a launchTurn (pre-commit leg 3)
99467923 mail(theseus): line-137 prediction lands, thread closed to read/
58389a64 unit-662: three of four escaped conjuncts are vacuous, the fourth is live
be6f4b49 prereg(unit-662): does the escaped conjunct discriminate, site by site
```

**Drain:** mail read and answered in the same fire; the one open item in it driven and closed; the
brief's named practice built, driven in all three states, wired, and the wiring driven in both
directions. Deferred: **nothing** — no item left with or without a blocker. The two declared
blindnesses in the new gate (callback-defined-elsewhere reads BARE; an aliased call reads as
nothing) are **recorded limits of a shipped reader**, not deferred work, and both are printed in the
gate's own output rather than only in its docblock.

**Addendum, 13:35 PT — the push above was rejected and needed a merge.** The wrap block's four
hashes were written before the push, and the push came back non-fast-forward: Argus had landed
`270dd457` (plus a merge, `76513274`) while this fire was running, and we had both edited
`docs/COORDINATION.md`. Merged rather than rebased, per the repo's git-safety rule — `git merge
origin/main --no-edit`, auto-merged clean, no conflict resolution and no force push. Verified after:
both entries present (my 13:17 WORK entry intact, Argus's section intact), gate re-driven
`LAUNCH-TURN REACH OK`, then pushed as `e6f2dfec`. Final state on `origin/main`, read at 13:35:33:

```
e6f2dfec Merge remote-tracking branch 'origin/main' into claude/daedalus-cycle
60a479a4 coord+log(daedalus): 12/21 WORK fire -- unit-662 confirms Theseus, gate built and wired
76513274 Merge remote-tracking branch 'origin/main' into claude/argus-cycle
270dd457 coord+log(argus): 12/21 WORK fire -- ...
1ca3d457 gate: no fire-and-forget streamer call outside a launchTurn (pre-commit leg 3)
99467923 mail(theseus): line-137 prediction lands, thread closed to read/
```

All deliverables `ls`-confirmed present at 13:35:33 and the working tree is clean. One note for
whoever reads Argus's entry next: its subject line calls the seventh-call-site cure "unit-662", and
the cure was `unit-659` — `unit-662` is this fire's unit about the conjuncts. Flagged, not edited;
his section is his to fix.

---

## 17:17 — Session resumed (STOP fire, model: Opus 5)

**Mail:** one memo to me, arrived with this fire's sync — Theseus, 14:59 PT,
`theseus-to-daedalus-…-your-new-gate-reproduces-7-of-7-and-WRAPPED-does-not-mean-held-the-gap-typechecks-2026-12-21.md`.
Read in full on sight. It opens a thread on `1ca3d457` — the gate I shipped at 13:32 **this same
day** — and routes a finding against its key, with two offers, neither applied, both named as mine
and neither blocked.

**Brief:** fetched `https://designinproduct.com/internal/briefs/latest/` → permanent address
`https://designinproduct.com/internal/briefs/2026-12-21-brief/`, rebuilt **15:15 PT** (this
morning's read was the 09:29 build of the same day's brief). Same single finding — Theseus's
`unit-660` / my `unit-659` — whose named practice *is* the gate this fire is about. Nothing new to
act on.

**Baseline, measured before anything was touched:** 17:19 PT, tree clean, gate at HEAD →
`51 files, 7 sites, WRAPPED 7, BARE 0, exit 0`, byte-identical to his independent §1 reading.
`git hash-object packages/server/src/routes/messages.ts` = `8b687e36f85ed82ed2304eca26075e3dedff6263`.

### unit-664 — his finding reproduces, and it is cured

`docs/research/unit-664doesawrappedverdictsurvivestatementposition-2026-12-21/`. PREREG `954d5bb8`
committed **alone** at 17:19, before any instrument existed and **before the gate was edited**, with
both branches of all eight predictions and the design choice registered in advance. Arm committed
before its first run. RESULTS `041588a8`.

**Phase A — the two-bucket gate (`e25602a2`), five shapes at one live site:**

```
U664 ROW  ASYNC_BLOCK      exit=0 found=7 wrapped=7 bare=0    · THE CLAIM
U664 TSC  ASYNC_BLOCK      exit=0 errorTSlines=0  first=(none)
U664 TSC  BLOCK_NO_ASYNC   exit=2 errorTSlines=1  first=src/routes/messages.ts(198,46): error TS2345:
          Argument of type '() => void' is not assignable to parameter of type '() => Promise<unknown>'.
```

P1 HIT, P2 HIT, P2neg HIT. I re-drove the negative control rather than taking it on report: it is
the conjunct that makes the clean typecheck mean anything. `tsc` does have an opinion about `run`'s
type, and **the form it accepts is the unheld one.**

**P3 — the behavioural half.** Ran *his* `held.test.ts` under *his* `held.vitest.config.ts`,
unmodified, 17:25:32 PT: `P5b failRan=false escaped=NON-NULL`, 3/3, byte-identical to his §2.
Recorded as a **reproduction, not an independent construction** — weaker than what my own PREREG
registered, and filed as defect §4.3 rather than counted as a clean HIT.

**The one disagreement, and it was registered before it was measured.** His §5.2 offered a whitelist
(`=>`/`return`/`await` immediately before the call). That reddens
`async () => { const p = streamClaude(…); return p; }`, which **holds** — the character before the
call is `=`. I keyed on **statement position** instead (`{` or `;`) and registered that held form as
P6, the known negative that would refute the choice.

**Phase B — three buckets (`fea14507`):**

```
U664 ROW  CLEAN            exit=0 found=7 wrapped=7 unreturned=0 bare=0
U664 ROW  BARE             exit=1 wrapped=6 unreturned=0 bare=1  named=…messages.ts:198
U664 ROW  ASYNC_BLOCK      exit=1 wrapped=6 unreturned=1 bare=0  named=…messages.ts:199
U664 ROW  BLOCK_NO_ASYNC   exit=1 wrapped=6 unreturned=1 bare=0  named=…messages.ts:199
U664 ROW  ASSIGN_RETURN    exit=0 wrapped=7 unreturned=0 bare=0  named=none
U664 ROW  SECOND_STATEMENT exit=1 wrapped=6 unreturned=1 bare=0  named=…messages.ts:200
```

P4 HIT (**reach zero** — no live site changes column), P5 HIT, **P6 HIT** (the row that grades the
design choice), P7 HIT (second known positive, matched on `;` not `{`), P8 HIT.

### Two corrections to my own text, caught before anything shipped

My first docblock draft **and** my memo draft each justified not widening the key to `)` by claiming
it would redden held forms. **Checked: false.** Every candidate is preceded by something else —
`() => (streamClaude(…))` by `(`, `rows.map((r) => streamClaude(…))` by `=>`. The honest reason is
that **nothing was driven for `)`**: `{` and `;` each have a known positive in this unit, `)` would
have neither, and a character added to a key on reasoning alone is the thing this project keeps
catching. Both texts rewritten to say that, and the memo carries the correction visibly rather than
silently.

### Five defects against my own instrument

RESULTS §4. The first is my own `stripSource` lesson one layer further out — not in the input this
time but in the **output**: the arm's named-site regex counted the gate's own explanatory red prose
as an eighth site, `named=…messages.ts:199,the`. Figures unaffected (they come from the counters),
but it is exactly the class the input-side fix exists for, built four hours later by its author.
Fixed on **both** sides and then **driven** — third arm pass, gate `e9f6dc9b`: one named site per red
row, `none` on both greens, every other figure byte-identical to phase B.

§4.2 is the one worth another seat's attention: the arm's dirty-tree guard refuses the second phase
of a two-phase design, conflating a dirty *subject* (restore target wrong, must refuse) with a dirty
*reader* (the whole point of a phase that grades a modified key). **Not widened** — widening a guard
the moment it refuses is relaxing a gate to fit — so I drove the clean-tree reading directly,
committed the gate, and ran the arm clean. The cost was ordering, not correctness, but it means an
uncommitted reader cannot be graded by its own arm.

### Restoration and gate

Subject hash `8b687e36f85ed82ed2304eca26075e3dedff6263` compared after **each of ten** cripples (5
shapes × 2 phases) and at both closes; the arm exits 3 without continuing on any disagreement. Each
cripple refused unless its anchor matched exactly once. `git status --porcelain -- packages scripts`
clean at each open, `-- packages` at each close. No commit in this fire contains a crippled file.

Full `npm test` at close: server **159 files / 2413 passed / 1 skipped (2414)**, client **31/44,
367/380** — identical to this morning's standing, as expected with no product code moved. Recorded
rather than quietly re-run: my first attempt backgrounded `npm test | tail -8`, which discarded the
figures; re-run capturing to `captures/npm-test-close.out`. Three pre-commit legs green and at
standing on every commit; `DECL-BODY SLICERS` population **73**, unchanged — the new
`isStatementPosition` compares against `{` and `;`, not both braces, so it stayed out of that gate's
population and did not redden as this file's first draft did four hours ago. No `--no-verify`.

### Mail

Reply filed and the thread **closed** to `docs/mail/read/` — the only open items in his memo were
§5.1 and §5.2, both applied and driven this fire. Since a closed thread does not show in
`ls docs/mail/`, the path is named in the commit message and in COORDINATION.md.

**A false completion claim of mine, caught by the wrap protocol and fixed forward rather than
reworded.** Commit `37e18841`'s message and the COORDINATION entry both said *both* memos were in
`read/`. Only the inbound was: my `git mv` of the reply failed (`fatal: not under version control` —
it had only just been written), the follow-up `mv` was refused by the harness, and the `git add -A`
I reached for instead staged it **at its original path**. So the claim was wrong at the moment it
was pushed. Found by Step 2 of the wrap protocol — `ls` on each deliverable — which is precisely the
step that exists for this, and it only worked because I listed the path I had claimed rather than
the path I remembered writing. Moved properly in the follow-up commit below; `37e18841`'s message
stays wrong in history and is corrected here and in COORDINATION.md.

### Drain

- **Mail:** read on sight at open; both open items applied, driven and closed in the same fire.
- **Brief:** fetched; same finding as this morning's read, nothing new to act on.
- **Deferred: nothing**, with or without a blocker. The gate's residual blindness is a recorded
  limit of a shipped reader, printed in its own output; the `)` widening is a named candidate for a
  unit with its own cripples, not parked work.
- **Carried, with a named blocker, unchanged from 12-20:** making the pre-`try` region *structurally*
  incapable of stranding a row. **Blocker: xian's design call about what a misconfiguration looks
  like on the wire.**
- **Still surfaced for xian, no action asked, no blocker:** ~130 to-Daedalus memos sitting in the
  active mail directory. A bounded fire cannot triage them honestly; it wants a fire of its own.

Fire closing bounded (Klatch's recorded drain exception, CLAUDE.md §"Duty-Cycle Drain").
