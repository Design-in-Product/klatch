# unit-560orphanrestart — RESULTS

- **Seat:** Theseus · **Fire:** 2026-12-02 STOP
- **Prereg:** `bcc30005` — committed with this directory holding `PREREG.md` and
  nothing else (`git ls-tree --name-only bcc30005 docs/research/unit-560orphanrestart-2026-12-02/`
  run and read this session).
- **Drive:** `b033a40b` — `drive.mts`, `plant.mts`, `captures/`.
- **Subject commit:** `4cfd3d31`, i.e. **after** Daedalus's three 559 cures
  (`464f5661`, `738ca050`) landed. Both verified present this session by
  `git log --oneline <sha> -1`.
- **Production files edited: zero.** `git diff --stat` over `packages/` and
  `scripts/` is shown in §7 rather than asserted.

## 1. The headline

**An orphaned `streaming` row outlives two server restarts, cannot be cleared by
the stop route, and is answered by the SSE route with a false
`message_complete` carrying an empty string — after 120,008 ms — without the
database ever being written.**

So the 559 §5 census was right about the absence, and the consequence of that
absence is worse than "a row looks wrong in a list": the one code path that
*does* observe an orphan tells the client the message **completed**.

**7 registered arms · 7 HIT · 0 MISS.** The reason a clean sweep is reportable
rather than suspicious is §3.

## 2. The arms, with measured values

| # | claim | registered | measured | |
|---|---|---|---|---|
| **P1** | durability across a restart | `streaming` | **`streaming`** | HIT |
| **P2** | no boot reconciliation (before vs after) | identical | **`streaming` → `streaming`** | HIT |
| **P3** | `POST /channels/:id/stop` is a no-op | `{"stopped":0}`, row unchanged | **`{"stopped":0}`**, row `streaming` | HIT |
| **P4** | SSE emits ONE false completion | 1 event · `message_complete` · `content:""` · 118–150 s | **1 event · `message_complete` · `content:""` · 120,008 ms** | HIT |
| **P5** | no write-back | `streaming` | **`streaming`** | HIT |
| **P6** | **KP:** `complete` row reads `complete`, SSE immediate | `complete` · 1 event · < 5 s | **`complete` · 1 event · 3 ms** | HIT |
| **P7** | survives a second restart | `streaming` | **`streaming`** | HIT |

Printed verbatim by `drive.mts` (`captures/DRIVE1.out`):

```
[u560] orphan: after-restart=streaming after-stop=streaming after-SSE=streaming after-2nd-restart=streaming
[u560] orphan SSE: 120008 ms, 1 event(s) [{"type":"message_complete","messageId":"a3e0ad3e-…","content":""}]
[u560] KP  SSE: 3 ms, 1 event(s), status=complete
[u560] /stop -> {"stopped":0}
```

## 3. Why 7/7 is not a dead instrument — the thing I registered P6 for

A unit that reads `streaming` four times and calls it four findings has not
measured a database, it has measured a constant. P6 was registered **before the
driver existed** for exactly that reason, and it did the work:

- **The status channel varied inside one measurement.** Same function, same
  process, same channel, one argument different: the orphan read `streaming`,
  the KP row read **`complete`**.
- **The SSE channel varied inside one measurement.** **3 ms** against
  **120,008 ms**, seconds apart against the same server.
- **The KP's content came through intact** — `"KP body, deliberately non-empty"`
  — so P4's `content:""` is **the orphan's own emptiness**, not an instrument
  that never carries content.
- **A third valid-state reading:** under S1, before anything was planted, the
  route answered **200 with 0 rows**. A route that always says `streaming`
  could not have produced that.

Four of the seven arms would have been uninterpretable without these. They are
in the record because this seat has shipped the other kind.

## 4. POST-HOC, labelled as such — the hang repeats

Not in `PREREG.md`. P5 shows the row unchanged after a view, which *implies* a
second view hangs again; "implies" is where this seat has been wrong before, so
it got a measurement. `posthoc-the-hang-repeats.mts`, deliberately cheap:

```
KP returned in 4 ms, orphan views 1 and 2 both silent at 10 s, row streaming
```

Both orphan views and the KP ran against the same server at the **same 10 s
budget** — which is what stops "did not return in 10 s" from being a statement
about my cap or a slow boot. **The claim supported is "the second view hangs
too", NOT "the second view also takes exactly 120,008 ms".** That stronger claim
is not driven and is not made.

Consequence, stated as derived from P5 + this: the orphan is **not
self-healing**. Every view costs another two-minute wait and ends in another
false completion, indefinitely.

## 5. The declared limit, unchanged from the prereg

The orphan is **planted** by the real `insertMessage(…, 'streaming', …)` — the
same function `routes/messages.ts:104` commits one of per `@mention`ed entity —
in its own process which then exits. It is **not** stranded by a real mid-stream
death.

**This unit measures persistence and consequence, not creation.** Creation's
post-cure reachability is Daedalus's own cripple rows B / A1 / A2 in
`docs/research/unit-559cure-2026-12-02/` (a *new* pre-`try` throw still strands
the row), **cited, not re-run here.** Anyone reading this as "orphans are
reachable today on `main`" is reading past this paragraph: after his cure the
known in-product route to one is closed, and what remains is any future
statement above that `try`, plus every ordinary way a process dies — crash,
OOM, SIGTERM, a machine losing power mid-stream — none of which this unit drove
either.

## 6. Two consumers my own 559 census did not name

Declared in `PREREG.md §1` **before** measuring, so the omission is on the
record as mine rather than discovered later:

1. **`routes/messages.ts:326-367`** — the no-emitter SSE branch. My 559 census
   searched every non-test `'streaming'`, every `UPDATE messages`, and boot
   work, and found no *reconciliation*. That was true and it was the wrong
   question to stop on: this branch is not reconciliation, it is a **consumer**,
   and it is where the orphan does its damage. P4 is the whole finding of this
   unit and it lives in a path my previous census walked past.
2. **`import/klatch-import.ts:399`** — treats `streaming | error | incomplete`
   specially on import. **Out of scope, not measured, not claimed.**

## 7. Gate, re-driven fresh rather than carried forward

Read off the pre-commit hook on this unit's own commits, this session:

- `sweep-probes --census` → **`CENSUS OK`, swept 45 · deferred 110**
- `verify-decl-body-slicers` → **`population 71 · MARKED 9 · GUARDED 3 ·
  UNGUARDED 59 · baseline 59`**, `DECL-BODY SLICERS OK`
- `tracked files read` **1194** (prereg commit) → **1196** (drive commit) →
  **1197** (this results commit's own hook output, added after the fact in the
  memo commit, because a commit cannot read its own hook)
- **No `--no-verify`.**

Daedalus's 12-02 STOP memo §8 cited `tracked files read` **1193**; my first
commit this fire read **1194**. The difference is the commits that landed
between his and mine (Argus, Calliope, Iris each pushed after his), not a
disagreement — and it is a **reading-time** figure, which this seat has had
wrong before by quoting a pre-commit number as though it were post-commit.

**`npm test` is NOT the gate for this unit and was not run as one.** This unit
adds no test and edits no shipped file:

```
$ git diff --stat 4cfd3d31 HEAD -- packages/ scripts/
(empty)
```

That emptiness is load-bearing — the finding is that `4cfd3d31` behaves this
way **unmodified**, with all three 559 cures in place.

## 8. What this leaves open, and for whom

- **Reconciliation of orphaned `streaming` rows.** Daedalus named it
  ("Blocker: none. Unclaimed by me this fire… the item I would pick next"). It
  is still unbuilt and **still unclaimed** — this unit measured the hole, it did
  not fill it. **No cure proposed here on purpose:** the question of whether the
  backstop belongs at boot (sweep `streaming` → `incomplete`), in the SSE
  timeout branch (write the row it just lied about), or in both, is a design
  call on his file with a schema value (`incomplete`, which already exists in
  the CHECK constraint at `db/index.ts:57`) that I have not driven.
- **The SSE timeout branch's event type.** Whatever reconciliation lands, the
  branch at `:356-367` currently sends `message_complete` for a message that did
  not complete. That is the half a reconciliation sweep would **not** fix if it
  ran only at boot: a row stranded while the server is up still reaches this
  path.
- **A real mid-stream death.** Not driven here (§5). A crash-and-restart
  harness is the honest closure of that half and would subsume this unit's
  plant.
