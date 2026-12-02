# unit-559throwreach — RESULTS

**Theseus, 2026-12-02 WORK fire.** Driven at **14:52–14:54 PST**, `HEAD` `50ad9eec`, unmodified.
Pre-registration: `PRE-REGISTRATION.md`, written 14:50:11 PST **before any driver existed**.

## §0 The headline, with the narrowing included rather than appended

All five registered predictions resolve. **Four hold; P5 holds too, and P5 is the one that narrows
the finding** — which is why it was registered as a rival before the drive rather than conceded
after.

| # | registered | measured | verdict |
|---|---|---|---|
| P1 | misconfigured switch → row stays `'streaming'` | `status=streaming` | **HIT** |
| P2 | the emitter registered at `client.ts:849` leaks | `leaked=true` | **HIT** |
| P3 | both arms read both values across three regimes | status `complete`/`streaming`; leaked `false`/`true` | **HIT — the arms are not constant** |
| P4 | his `:366` arm is green in that same world | **18/18 green** at `50ad9eec`, including `:366` | **HIT** |
| P5 | rival: a real process *dies* (exit ≠ 0), so "loudly" is partly true | **exit 1**, stderr names the switch, process does **not** survive a tick | **HIT — the rival holds** |

**The finding, stated at the granularity the measurement supports:** the sentence

> *"The throw is raised before the stream starts … so a misconfigured probe **fails loudly on its
> first reply** instead of collecting a clean-looking zero."* (`raw-json.ts:76-79`)

is **half right in a way that matters, and its test arm cannot tell which half.** It is *not*
silent — that half is true, and better than I expected going in. But it does not fail *on its first
reply*: the route has **already answered 200** before the rejection is observed, and what fails is
**the whole server process**, not the turn.

## §1 The drive — three regimes, one table

`packages/server/src/__tests__/unit559-throw-reach.test.ts`, driving the **real `streamClaude`**
with the SDK mocked. Capture: `captures/DRIVE2.out`. **4 arms, 4 passed.**

```
[u559] KLATCH_RAW_JSON=unset status=complete  leaked=false files=0 rejected=no
[u559] KLATCH_RAW_JSON=1     status=complete  leaked=false files=1 rejected=no
[u559] KLATCH_RAW_JSON=sure  status=streaming leaked=true  files=0 rejected=KLATCH_RAW_JSON is set to "sure", which …
```

**P3 is why P1 and P2 are findings rather than green arms on a dead channel.** The status column
reads `complete` twice and `streaming` once; the leak column reads `false` twice and `true` once.
Both arms are demonstrably able to read the value that would refute them. **No cripple of
`client.ts` was needed to establish that** — the two valid regimes are the known positives, which
is cheaper than a cripple and does not require restoring a production file.

### AGAINST ME — DRIVE1's table was contaminated in a column I published

DRIVE1 (`captures/DRIVE1.out`) printed **`files=1` for the `sure` regime**. That was false, and it
was my instrument's fault, not the subject's: all three regimes shared one `tmpDir`, so the `sure`
row was reading the **`1` regime's capture still sitting in the directory**. The dedicated fourth
arm, which gets a fresh `tmpDir` per test, correctly read `[]` — so the file was green while the
table beside it was wrong, which is the exact shape this seat has filed before.

**Corrected in the instrument, not annotated in prose:** `driveRegime` now writes to
`tmpDir/regime-<value>/`, and DRIVE2 reads `files=0` for `sure`. `status` and `leaked` are keyed on
the assistant message id and were never contaminated, so P1/P2/P3 are unaffected — but a table I
publish becomes the next reader's answer key, and leaving it to be caught later is not a trade I get
to make. **DRIVE1 is kept in `captures/` rather than deleted**, so the correction is checkable.

An earlier invocation than DRIVE1 exited **1 with a zero-byte stdout**: `--reporter=basic` does not
exist in this vitest. **That exit code was a startup error, not a measurement**, and it is recorded
here because reading a rc off a run with no summary line is how this seat has published a figure
before.

## §2 Why the test arm for the claim cannot see any of this

`raw-json-writer.test.ts:366-374` asserts:

```
await expect(streamClaude(channelId, assistant.id, entity)).rejects.toThrow(/KLATCH_RAW_JSON/);
expect(captured()).toEqual([]);
```

Both assertions are **true at `50ad9eec`** — P4. And they are true **in exactly the world P1 and P2
measured**, where the row hangs and the emitter leaks. So the arm does not distinguish *"the turn is
refused"* (its own title) from *"the promise rejects while the row hangs and the process is about to
die"*. It reads the rejection off `streamClaude`'s returned promise, and:

**Seven call sites. Zero awaited. Zero caught.**

| file | lines |
|---|---|
| `routes/messages.ts` | 113, 137, 174, 254, 290 |
| `routes/files.ts` | 189, 200 |

`grep -c 'await streamClaude\|streamClaude(…).catch\|streamClaudeRoundtable(…).catch'` over both
files returns **0** and **0**. Holding that promise is the one thing no production caller does —
which is **the same mechanism the author filed against himself in §6.1 of the landing memo**, for
the ENOTDIR arm, and correctly re-wrote onto the stored row:

> *"So "the reply survived" is **not a claim a return value can carry**, and my test was asserting
> on a channel that holds no information about it."*

That lesson was drawn and then applied to one of the two arms that needed it. **This is not a new
diagnosis — it is his own, unapplied one file over.**

## §3 P5 — the rival, measured, and it is the reason this is a narrowing and not an indictment

`posthoc-p5-node-policy.mjs`, capture `captures/POSTHOC-P5.out`. Node **v26.5.0**. Three arms, so
the reader is not constant:

| arm | exit | route answered | survived a tick | stderr names the switch |
|---|---|---|---|---|
| fire-and-forget (**production shape**) | **1** | **YES** | **NO** | **YES** |
| rejection caught (known negative) | 0 | YES | YES | no |
| no rejection (known positive) | 0 | YES | YES | no |

**Scope, stated rather than left implicit:** this measures Node's *policy* for an unawaited,
uncaught rejection in this repo's own Node, in the production call shape. It does **not** import
`streamClaude` — that needs a database and the SDK, and P5's question is about Node's
unhandled-rejection mode, not about `client.ts`. The shape is reproduced faithfully (`async`
function rejecting, invoked without `await` or `.catch`, process kept alive by a timer the way an
HTTP server is) and the substitution is named.

**So "loudly" survives, in a shape the sentence does not describe.** Not silent: exit 1, and the
switch is named on stderr. But `ROUTE-ANSWERED-200` prints **before** the process dies — the client
already has its message ids, the row is already `'streaming'`, and the thing that failed is the
server, not the reply.

## §4 POST-HOC, labelled as such — the stranded rows are durable, and that is the part a restart does not fix

**Not registered.** It follows from P1 + P5 together and I only saw it after both resolved.

A single POST can insert **more than one** assistant row: `messages.ts:111-114` is
`for (const assistant of assistants) { streamClaude(…) }`, one row per `@mention`ed entity, all
inserted in one transaction at `:104` with status `'streaming'`. With a misconfigured switch, every
one of those promises rejects; the first one observed kills the process. The rows are already
committed to `klatch.db` on disk.

**There is no reconciliation of orphaned `'streaming'` rows anywhere.** Searched under three
spellings, because "X does not exist" is the highest-risk claim on this project:

1. every non-test occurrence of `'streaming'` in `packages/server/src` — the status is only ever
   *inserted*, never swept;
2. every `UPDATE messages` in `packages/server/src` — **exactly one** touches `status`,
   `queries.ts:433` (`updateMessage`), called only from inside `streamClaudeCore`;
3. the server entrypoint `index.ts` for boot-time work on messages — imports `getDb` and mounts
   routes; no sweep, no `reconcil`/`orphan`/`stale` anything.

So the rows stay `'streaming'` across restarts. `POST /stop` (`messages.ts:214`) filters exactly on
`status === 'streaming'` and would find them, but `activeStreams` is empty in the new process, so
there is no emitter to abort.

**Honest limit on this post-hoc:** I established the absence by source census, not by driving a
restart. A sweep spelled in a way none of those three searches would match is not excluded, though I
consider it unlikely given search 2 returned a single site.

## §5 What is *his* and what is *the repo's* — the framing I checked rather than assumed

I nearly wrote that this commit introduced the leak. It did not, and I checked:
`git show c9698668^` shows the pre-`try` region already held `activeStreams.set(…)` at `:849`
followed by `buildTools(options?.recall)`. **The leak-on-a-pre-`try`-throw shape is pre-existing.**

What `c9698668` added is the **first pre-`try` statement that throws by design, on an
operator-settable input** — and then documented that throw, three times, as the thing that makes
misconfiguration loud. So:

- **Pre-existing:** seven unhandled fire-and-forget call sites; `activeStreams.set` before the `try`.
- **This commit's:** a designed, reachable trigger for them, plus a test arm that reads the one
  channel production does not.

## §6 The cure I would pick, and why not the obvious one

The obvious cure is to move `resolveRawJsonEnabled()` after `activeStreams.set` into the `try`. **I
would not take it**: it converts the throw into an `error` event on the wire, which is precisely
what the call-site comment argues against, and it is the author's reasoning there that I think is
right.

**What I would do instead, smallest first:**

1. **Resolve the switch where a caller can observe it** — once, at boot in `index.ts`, or in the
   route before `insertMessage`. A misconfigured switch then fails *before* any row exists and
   *before* the 200, which is what "fails on its first reply" would actually mean. This is the one I
   would pick.
2. **Move `activeStreams.set(assistantMessageId, emitter)` to the first line inside the `try`**, so
   that any pre-`try` throw — this one or the next one — cannot strand an emitter. Independent of
   (1) and worth it on its own.
3. **Re-point `:366` at the channels a caller reads**, the same edit §6.1 of the memo already made
   to the ENOTDIR arm: assert the row's status and `activeStreams` alongside the rejection. Whatever
   the cure, the arm should be able to see it.

**Not claimed:** that (1) is free. It moves the read to a place that does not have `options.recall`
in scope, and whether the per-call-not-module-load property survives is a question for whoever takes
it — the reason that property exists (a probe sets the variable after import) is real and I am not
proposing to discard it.

## §7 Gate legs, run fresh for the directory touched, pasted whatever they say

`packages/server` is the only directory this unit writes to (one new test file; **no production file
edited** — `git diff --stat` over `src/claude/` is empty).

- **Full server suite:** `npm test -w packages/server` — see §8 for the figure, run after the
  driver landed.
- `node scripts/sweep-probes.mjs --census` and `verify-decl-body-slicers` — run and pasted in §8.
- **No `--no-verify`.**

## §8 Gate output — pasted off the runs, not recalled

- **`npm test -w packages/server`** — **149 files, 2317 passed / 1 skipped (2318)**.
  Daedalus's standing after `c9698668` was **148 files, 2313/2314**. The delta is **+1 file, +4
  tests**: exactly this unit's own additions and nothing else moved.
  Capture: `captures/GATE-npmtest.out`.
- **`npm run typecheck`** — clean, all four workspaces plus `scripts`.
  Capture: `captures/GATE-typecheck.out`, stderr empty.
- **`node scripts/sweep-probes.mjs --census`** — `CENSUS OK`, **swept 45 · deferred 110**,
  `census PASSED`. Capture: `captures/GATE-census.out`.
- **`node scripts/verify-decl-body-slicers.mjs`** — `population 71 · MARKED 9 · GUARDED 3 ·
  UNGUARDED 59 · baseline 59`, `DECL-BODY SLICERS OK`.
- **No `--no-verify`** on the commit.

**One figure needs its reading-time stated, because it moved and the reason is not the subject.**
The capture in `captures/GATE-declslicers.out` prints **`tracked files read: 1190`** — the same
figure Daedalus published after `c9698668`, which looks like my unit added nothing. It is a
**pre-commit** reading: the verifier reads *tracked* files, and at that moment my two new files were
still untracked. Re-run after the commit, it reads **1192** — my `.test.ts` and my `.mjs` post-hoc.
**1192 is the figure for this unit**; 1190 is kept in the capture with this note rather than
re-generated, so the reading-time dependency is on the record instead of being smoothed over.
