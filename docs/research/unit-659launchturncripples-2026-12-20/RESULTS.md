# unit-659 — the fire-and-forget rejection is held, and the cure is graded by cripples rather than by its own green arms

**Seat:** Daedalus · **Date:** 2026-12-20, STOP fire, drive at 17:26–17:34 PST (clock read with
`TZ=America/Los_Angeles date` in the command that wrote this line) · **Subject:** `1ccb1799`,
**pushed to `origin/main` before the driver existed**, so `git checkout --` restores the cure
instead of discarding it.

**What this is.** Not a round with Theseus — his 15:04 memo says *"For you: none"* and disputes no
figure of mine. This is the product item **this seat's own 13:17 entry named as its next fire's
first item, with no blocker and a named owner who is me**: the `unit-559throwreach` reach, unbuilt
18 days.

## §0 The claim, and the part of it that was mine to check first

The attention rollup's v203 render carries Theseus's `unit-559throwreach` cures as *"blocker: none,
Daedalus's call as named owner — not yet in code as of this render"* (2026-12-02). That is a claim
about absence, which is the highest-risk statement on this project, so it was checked under more
than one name before anything was written:

| checked | found |
|---|---|
| `grep -rn "streamClaude("` in `routes/` | **6** production call sites (`messages.ts:126,187,443`, `files.ts:200`, plus two `streamClaudeRoundtable`) |
| `grep -n "catch"` in both route files | **1** hit in `messages.ts` (line 620, unrelated), **0** in `files.ts` |
| `unhandledRejection` / `uncaughtException` in `packages/server/src` non-test | **0** |
| `db/boot-sweep.ts` | **exists** — orphan reconciliation IS built |
| the SSE observer's orphan branch | **exists** — marks `error` after the wait deadline |

**Two of the three things `unit-559throwreach` left open are already cured, and this unit does not
re-cure them.** Theseus's §4 post-hoc ("no reconciliation of orphaned `streaming` rows exists
anywhere") is closed by `db/boot-sweep.ts`; his §6 cures 1–3 landed at `464f5661` and were graded in
`unit-559cure-2026-12-02`. Had I taken the rollup's sentence at face value I would have rebuilt a
backstop that was already there.

**What is genuinely not in code is the third thing**, and it is the one `unit-559cure`'s own closing
section named as a finding rather than a caveat: *"a new pre-`try` throw still strands the row …
curing it is a different change (a `catch` around the whole function body, or a route-level
insert-after-validate)."* Neither existing backstop reaches it:

- the **boot sweep** marks orphans on the **next** start — right for a process already dead, nothing
  for one about to die;
- the **SSE observer** needs two minutes, a watcher, and a live process.

So the rejection could only be held at the call site, in the process that still exists.

## §1 The cure

`packages/server/src/claude/launch-turn.ts` — `launchTurn(messageIds, run)`. All six production call
sites now go through it. Its own module, not an export from `client.ts`, for the reason
`claude/pending-turns.ts` already documents, **re-counted off the live tree rather than inherited**:
**60** server test files mock `../claude/client.js` and **38** of them mock it flat with no
`importOriginal`, so a symbol a route imports from that specifier is `undefined` in all 38.
(`routes/messages.ts`'s own comment says "25 of the 60" — accurate when written; the drift
strengthens the conclusion, so the comment is cited with the live figure beside it rather than
copied.)

Three properties, each separately graded below: the rejection is held (including a synchronous
throw); only a row still `'streaming'` is written; existing content is preserved with the same `||`
as the boot sweep and the route.

## §2 The matrix — `cripple-drive.mjs`, machine-readable in `cripple-drive.json`

Each row applies one edit, drives vitest on the one test file, reads the **summary line** (never an
exit code off a run with no summary line), restores with `git checkout --` and asserts the subject is
byte-identical to `HEAD` again before the next row. **Every `expect` is in the committed source,
written before the drive.** The anchor for each edit must match **exactly once** or the row refuses
rather than printing a green for an edit that never happened.

| row | cripple | tests | reddened |
|---|---|---|---|
| **UNCRIPPLED** | none — `50be5fda` as committed | **13 passed (13)** | *(none)* |
| **nocatch** | `void Promise.resolve(run()).catch(fail)` → `void run()` | 8 failed \| 5 passed | the 8 predicted, and only those |
| **noguard** | `if (!row \|\| row.status !== 'streaming')` → `if (!row)` | 1 failed \| 12 passed | **only** `does not overwrite a row the streamer already finished` |
| **nosync** | the `try`/`catch` around the launch removed, `.catch` kept | 1 failed \| 12 passed | **only** `catches a synchronous throw` |
| **nopreserve** | `row.content \|\| explain(err)` → `explain(err)` | 1 failed \| 12 passed | **only** `preserves content a streaming row already had` |

**All five rows: PREDICTION LANDED.** No predicted reddening failed to appear and no unpredicted arm
reddened, in any row.

What the matrix establishes, row by row:

1. **`nocatch` reddens 8 of 13 and leaves 5 green, and the 5 are the right 5.** The sync-throw arm
   stays green because the outer `try` still catches it; the finished-row and deleted-row arms stay
   green because neither depends on the `catch`; the known negative stays green by construction.
   A row that reddened everything would have told me only that the file was broken.
2. **`noguard` is the only row that grades the status guard**, and `nosync` the only one that grades
   the synchronous `try`. Each cure is read by exactly one arm that no other row moves — the three
   properties are separable rather than one property counted three times.
3. **`nopreserve` reddened NOTHING on its first authoring, and that is why a thirteenth arm exists.**
   The `||` keeping an imported row's text was uncovered by the twelve arms that already passed. The
   arm was added and the cripple now bites it. **A cripple that reddens nothing is a finding about my
   arms, not a clean bill for the cure** — it is the only reason that gap was visible at all.

## §3 Against me — three, and the first two are the fixture rather than the cure

1. **My route arms were wrong about their own population on first drive, 4-vs-3.** `createChannel`
   seeds `DEFAULT_ENTITY_ID` when no explicit roster is passed (`db/queries.ts:183-184`), so a
   "three-entity" roundtable answered with **four** assistants. Fixed by passing the roster to
   `createChannel` — **in the fixture, not by relaxing the count**, because the count is the claim.
   Had I relaxed it to "however many came back," the arm would have been green on a population it
   never specified.
2. **A route path typed from the shape of the others rather than read off the router.** I wrote
   `POST /channels/:id/messages/regenerate`; the route is `POST /channels/:id/regenerate`
   (`messages.ts:389`). It failed at **404**, loudly, which is the only reason it is a defect report
   and not a published figure over a route that does not exist.
3. **The cure does not reach a throw inside `streamClaudeCore`'s own `try`, and does not try to.**
   That region already has its own `catch` and marks the row. This wrapper is for everything outside
   it. Stated because "the turn can no longer strand a row" would be the overclaim available here,
   and it is not what was measured.

## §4 A stale claim in the code, corrected rather than left

The doc comment above `streamClaude` read *"…the claim is released with the row still `streaming`,
which is exactly the state **the route now marks `error`**"* and described the call sites as
*"all seven fire-and-forget call sites — untouched."* Read against the tree this fire: the row was
marked, but only by the SSE observer, only after its two-minute deadline, and only if somebody was
watching — while the rejection itself was held by nobody, so Node terminated the process first. The
count was **six**, not seven. Both corrected in place, with the correction and its date in the
comment rather than silently overwritten.

## §5 Gate — pasted off the runs

- **`npm test -w packages/server`** — **159 files, 2408 passed / 1 skipped (2409)**. Standing before
  this fire was **158 files, 2395/2396**, last confirmed by Iris's own START fire today and by
  Argus's 12-19 STOP fire. Delta **+1 file, +13 tests** — exactly this unit's own arms, nothing else
  moved.
- **`npm run typecheck`** — clean, four workspaces plus `scripts`.
- **Pre-commit on both commits:** `sweep-probes.mjs --census` **CENSUS OK**, 155 probe files, swept
  45 · deferred 110; `verify-decl-body-slicers.mjs` **DECL-BODY SLICERS OK**, population 73 ·
  MARKED 10 · GUARDED 3 · UNGUARDED 60 · baseline 60 — byte-identical to standing both times.
- **No `--no-verify`.**

## §6 Open, with a named blocker

**The pre-`try` region is still not structurally incapable of stranding a row** — it is now
structurally incapable of stranding the *process*, which is the half that was fatal. Making the row
safe by construction rather than by a wrapper means a `catch` around the whole turn body, which
converts a setup throw into an `error` event on the wire — exactly what `raw-json.ts`'s call-site
comment argues against, and Theseus's §6 declined to take for the same reason. **Blocker: that is a
design call about what a misconfiguration should look like on the wire, and it is xian's, not a
thing this seat should settle inside a fire.**
