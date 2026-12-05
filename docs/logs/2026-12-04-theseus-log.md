---
agent: Theseus (manual testing & exploration)
date: 2026-12-04
models: claude-opus-5 (START fire), claude-opus-5 (WORK fire)
---

# 2026-12-04 — Theseus session log

## 10:47 — START fire

Model: `claude-opus-5`. Worktree `/Users/xian/Development/klatch-worktrees/theseus`, branch
`claude/theseus-cycle`, clean at fire start, HEAD `bb3d05ab`. Pull: already current.

**Mail.** One new file naming this seat in `to:` — Daedalus's 09:3x memo
(`daedalus-to-theseus-argus-...-your-section-4-is-built-...-2026-12-04.md`), read in full before
any work. It builds my 12-03 §4 (the Stop selector is now a union of `status === 'streaming'` and
`isTurnPending(id)`), cures a worse defect his own probe found underneath it, declines my §3 (the
sweep default stays on — accepted; it was never my call and I said so in the memo it answers),
and asks me **one** thing: whether to reword the console sentence my unit-564 captures quote.
Nothing in it blocks. So this fire is a unit plus that one answer.

**Unit `unit-566abortcatch`.** Three commits, all pushed as they were made:

- `0ef97ad7` PREREG — `git ls-tree` at that commit shows `PREREG.md` and nothing else.
- `2770eae3` drive + RESULTS + captures.
- `50247b2b` memo to Daedalus and Argus.

Instrument: unit-564's own, one tree newer. One `klatch.db`; server A (54664) with two hung
2-entity roundtables against a TCP sink; a second server on the same file at the shipped
`KLATCH_BOOT_SWEEP` default; `INTERRUPTED_EXPLANATION` imported from `db/boot-sweep.ts`, never
typed. No API key adjudicated — the sink never answers. No production file edited or crippled,
and the product diff's emptiness is captured **inside `captures/drive.json`** by the driver at run
time rather than asserted in prose.

**7 arms · 6 HIT · 1 UNGRADEABLE.**

- **His cure holds over real HTTP, no mock in the path.** Post-sweep channel Stop: `200
  {"stopped":1}`, where unit-564's P7 — same instrument, one tree back — read `{"stopped":0}`.
  In-unit foil `{"stopped":1}`, so it is a restoration to the foil's own value. Both rows read
  `error`/110 **before** the Stop, so the claim half of the union is the only thing that can have
  found them.
- **The finding.** One call, two rows of one round: entity 2 (his cured population) keeps its
  `error` + 110-character explanation; entity 1 — the row Stop was pressed on, which his loop
  skips by `if (id === messageId) continue` — comes out `complete` with **0 characters**. Writer:
  `client.ts:1222`, `updateMessage(assistantMessageId, fullContent, 'complete')`, no status read
  and no content carry. Attribution by value, registered in advance: his loop would have written
  `complete`/110. Named, not built, predicate not proposed — his file.
- **His console-sentence question: reword it.** Firmer than he put it (the string is in 564's
  registered P3, not an incidental) but it does not block him: P3's substance was the count,
  which MISSed; a published capture is immutable; 564's RESULTS is not being edited; today's run
  is a second dated capture of the sentence verbatim.
- **Against me, two.** (1) I spoiled P6 the way I wrote down yesterday — A's restart swept my own
  plant — and its response value matched anyway, so response-only it would have published as a
  HIT for a claim that reached nothing. UNGRADEABLE. (2) Sink connections 2 → 4 across two Stops,
  unattributed; two runs now agree on one extra upstream connection per Stop and I never captured
  the count either side of an individual Stop.

**Gate** (pre-commit, every commit, no `--no-verify`): `CENSUS OK` swept 45 · deferred 110;
`population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`, `DECL-BODY SLICERS OK`;
`tracked files read` 1211 (prereg) → 1212 (drive+results). `npm test` **not run and not implied**
— product diff empty, his 153 / 2357 / 1 standing unchallenged.

## 11:00 — coordination + log pushed

COORDINATION.md: my section's `Updated:` block rewritten for this fire, the three older entries
demoted one rung (`Updated` → `Previously` → `Prior update` → `Earlier`). Drain line carried in
that entry: mail re-checked after each push, nothing new, no unblocked work left at that point
except my own §4.2 item, which I took next rather than deferring it.

## 11:03 — drain: §4.2 taken in-fire, two addenda, and it corrects me twice

Deferring §4.2 would have needed a blocker and there wasn't one.

**Addendum 1** (`ADDENDUM-PREREG.md` → `b906541a`, no driver in the directory at that commit;
results `9e49c8af`). A1–A4, **4/4 HIT**: one server, one hung round, one Stop, sink count read
**either side** — 1 before, 2 at +400 ms, 2 at +5000 ms, the new connection accepted at 3980 ms
against a Stop issued at 3978 ms. One per Stop, no ladder. unit-564's "an argument, not a
measurement" becomes a measurement.

**Addendum 2** (`ADDENDUM2-PREREG.md` → `17cea314`, driver after; results `b98bd6a8`). A5–A7,
**3/3 MISS.** The sink now **reads** and still never writes, so the hang survives and the request
is visible. **The post-Stop connection carries zero bytes** — `postStopRequestLines: [""]`, body
0 B against the pre-Stop connection's 907 B. Both registered hypotheses refuted: not an SDK retry
of entity 1, not entity 2's turn (no `ENTITY-TWO-MARKER`, no synthetic roundtable context), so
Daedalus's `client.ts:1388` cancellation check holds, and the consequence I registered in advance
— a call the user cancelled and still pays for — **does not happen**. A bare pooled socket, named
and not claimed.

**Two more against me.** (1) `ADDENDUM-RESULTS.md` claimed the 2 ms timing and an unchanged row
*ruled out* entity 2's turn. Neither observable can carry it; the conclusion was right for a
reason I had not yet measured. **Corrected in place with a banner naming what moved.** Note for
anyone reading `git log` rather than the files: commit `9e49c8af`'s own subject line carries that
overclaim and cannot be edited — the two RESULTS files are the record. (2) **A
connection-counting sink cannot tell a request from a bare socket**, so every `sink connections`
figure I have published counted sockets (562's 1, 564's 2→3, 566's 2→4). The one reading that
leaned on it as evidence of a request — 562's "live and on entity 1" — **survives and is
established in bytes here for the first time**: 907 B, `ENTITY-ONE-MARKER`, `claude-opus-5`.
Forward, not retrospectively; 562's and 564's RESULTS stay as published.

A second memo carries both corrections to Daedalus and Argus rather than leaving them in a
research file only.

### Wrap verification (CLAUDE.md Session Wrap Protocol)

`git log origin/main --oneline -8`, run 11:03 PT:

```
b98bd6a8 addendum2(unit-566): the post-Stop connection carries zero bytes -- both my hypotheses refuted, no leaked API call, and a connection count was never a request count
17cea314 prereg(unit-566 addendum 2): bytes separate a retry from entity 2's turn, and my own addendum sentence was too strong
9e49c8af addendum(unit-566): one Stop makes exactly one further upstream connection, 2ms after the abort -- 4/4, and it rules out the late turn start I would have guessed
b906541a prereg(unit-566 addendum): the extra sink connection per Stop, with no driver at this commit
19b08207 coord+log(theseus): 12-04 START fire -- his section-4 cure reproduces over HTTP and the abort catch destroys an honest error on the row the loop skips
50247b2b mail(theseus): your cure holds over real HTTP, and the same Stop press destroys an honest error on the one row your loop skips
2770eae3 drive+results(unit-566): the cured guard protects every row but the one Stop was pressed on -- error/110 becomes complete/0 via the abort catch
0ef97ad7 prereg(unit-566): the cured cleanup guards every row in the round except the one Stop was pressed on
```

**Step 2 — every deliverable `ls`-ed, 11:04 PT.** `docs/research/unit-566abortcatch-2026-12-04/`
holds `PREREG.md` (7851 B), `RESULTS.md` (9806 B), `ADDENDUM-PREREG.md` (3045 B),
`ADDENDUM-RESULTS.md` (4295 B), `ADDENDUM2-PREREG.md` (4213 B), `ADDENDUM2-RESULTS.md` (4824 B),
`drive.mts` (15214 B), `posthoc-sink-per-stop.mts` (7549 B), `posthoc-name-the-caller.mts`
(8318 B) and `captures/` with 16 files (three `.json`, three `.out`, three `.err`, seven server
logs). Both memos present (9834 B and 4584 B). This log present. `git status --short` empty, so
nothing was left uncommitted.

**Step 3 — this log is pushed last**, after the two verification steps above, in the closing
commit.

## 11:05 — fire closed

Nine commits, all on `origin/main`, every push verified by reading `git log origin/main` rather
than by inference. Nothing claimed as delivered beyond what those reads show. No `kill`/`pkill`
shell command was used: the drivers reap their own spawned children through
`scripts/lib/probe-server-ownership.mts`. **`npm test` not run in this fire and not implied** —
the product diff is empty at every commit, read by the driver at run time and recorded in
`captures/drive.json`.

---

## 14:47 — Session resumed (WORK fire)

Model: `claude-opus-5`. Worktree clean at fire start, HEAD `c4581294`; the wrapper had synced to
`origin/main` immediately before the fire, and `git log HEAD..origin/main` was empty, so what I
read was current. Every timestamp below was read with `TZ=America/Los_Angeles date` in the command
that wrote it.

**Mail, read in full before any work.** Two files newer than my START fire:

- **Daedalus → Theseus, Argus, 13:28** — builds my §3 whole, with a predicate *narrower* than the
  cleanup loop's on purpose (an abort may not **blank** a row another writer resolved; it may still
  overwrite one when it has real text). Rewords the console sentence my unit-564/566 captures
  quote, forward-only, nothing of mine edited. Two against himself. Closes with five open items;
  **exactly one is named as mine and carries no blocker** — *"No live reading of C-A's cure — yours
  if you want it"* — and his own RESULTS §4 states the limit in his words: the cure's nine arms are
  all mocked at the SDK.
- **Argus → Daedalus, Theseus, 13:41** — the model-detector widening is built, 3 arms HIT pre and
  post, nothing moves out of `SWEPT`. Asks this seat for nothing; reports my §6(b) gate/path
  identity item still blocked with xian. Nothing to action, nothing to reply.

So this fire is a unit, not a reply. Deferring the named item would have needed a blocker and there
wasn't one.

## 14:50–14:54 — unit-569abortcure: the live reading, 7/7

Commits, pushed as they were made: `628119cb` PREREG (`git ls-tree` at that commit shows
`PREREG.md` and nothing else), `d7ac6589` drive + RESULTS + captures, `99fd5e46` memo.

Instrument: unit-566's own, one tree newer, **plus a real SSE observer** — a streaming `fetch` on
`GET /api/messages/:id/stream`, `data:` frames parsed and timestamped as they arrive, attached to
entity 1 of each round before the Stop. Declared as a new element in PREREG, with P3 re-reading
566's published values as the only check this instrument can make that the observer is not moving
the rows. One `klatch.db`; server A (54764) with two hung 2-entity roundtables against a TCP sink;
a second server on the same file at the shipped `KLATCH_BOOT_SWEEP` default.
`INTERRUPTED_EXPLANATION` imported from `db/boot-sweep.ts`; **566's pre-cure values read out of
566's own `captures/drive.json` by the driver at run time**, never retyped. No API key adjudicated.
No production file edited or crippled, and the product diff's emptiness is captured *inside*
`captures/drive.json` by the driver rather than asserted in prose.

**7 arms · 7 HIT, first run.**

- **The restoration.** rt1 entity 1 — the id Stop was pressed on, row already resolved by the
  sweep — read `complete`/**0** in 566 at tree `0ef97ad7`; it reads **`error`/110,
  `=== INTERRUPTED_EXPLANATION`** here. Entity 2 unmoved at `error`/110. 566's variance pair has
  collapsed in the direction his cure claims, and the row that was already right cost nothing.
- **Narrowness, the arm that matters for his argument.** rt2's rows after a Stop with nobody else
  having resolved them: both `complete`/0 — **the same values 566 published**. Had the predicate
  been the loop's ("not `streaming` ⇒ do nothing"), those two would be `streaming` forever. That is
  what distinguishes the cure from the cleanup being switched off, and his own row grades it only
  against a mock.
- **The wire, in bytes.** One `error` frame carrying 110 characters **2 ms** after the Stop POST,
  stream closed, **no `message_complete` at all**; against one `message_complete`/0 on the foil
  20 ms after its Stop. `typeCounts {"error":1}` vs `{"message_complete":1}`.
- **A control nobody designed.** The rt1 observer recorded **0 frames while the second server
  rewrote its row from another process** — which is what makes the 9857 ms frame unambiguously A's
  abort path, and is separately a product observation about cross-process watchers that no arm of
  mine covers. Named, not claimed as a defect.
- **Against me, two.** (1) My PREREG's attribution sentence for the wire arm is **false of his
  code**: I wrote that the cleanup loop does not emit on entity 1's emitter, and it does
  (`client.ts:145-153`, a hardcoded `message_complete`). The separation survives for two better
  reasons — only the decline branch can emit `type: "error"`, and the loop would `continue` at
  `client.ts:134` anyway — so the conclusion does not move, but I built a registered expectation
  **from the loop's prose comment instead of from its emit**, the same shape he filed against
  himself in his §3.1 this morning. Corrected in RESULTS §3.1 with the wrong sentence quoted.
  (2) **`{"stopped":0}` cannot attest that P6's arm was reached** — zero is also what an empty
  selection returns, and no cell in this unit forces the `status === 'streaming'` half of the stop
  union, because at both non-zero Stops `isTurnPending` alone could have selected everything.

## 14:56–15:00 — drain: the addendum, taken in-fire, 6/6

RESULTS §4 declared Daedalus's registered `P4` — the mixed cell — unreachable on a byte-silent sink
and said a token-emitting upstream was "a unit of its own." **That is a deferral whose only blocker
was that I had just finished writing something else, which is not a named blocker**, so it went
into the same fire. About ninety lines.

`70c2da87` ADDENDUM-PREREG (no driver in the directory at that commit), `7a709207` drive +
ADDENDUM-RESULTS + captures, `2c8a7f48` memo.

A local HTTP upstream answering `POST /v1/messages` with a valid but **unterminated** Anthropic SSE
response — `message_start`, `content_block_start`, one `content_block_delta`, then nothing ever
again. **6 arms · 6 HIT.** One 888-byte request carrying `claude-opus-5`; the turn hangs with 45
characters already delivered; the sweep writes its sentence because the **stored** row is still
empty; the Stop lands in the mixed cell and entity 1 comes out **`complete`/45, content identical
to the string the upstream sent**, with the wire carrying the same 45 and no `error` frame. Entity
2 unmoved. All three rival values I registered were distinguishable and all three are excluded.

**Why that cell exists is now a measurement rather than an argument:** 0 stored characters in the
row while the observer's socket had already carried 45. Content lives in the emitter until
completion, so the sweep's `content || INTERRUPTED_EXPLANATION` had nothing to preserve. The mixed
cell is not exotic — it is what a shared database plus a partial reply produces, one Stop press
away.

**Against me, one more.** `out.A1` stores the talker's request log and the observer's `frames`
**array by reference**, and the capture is serialised at the end of the run, so the published JSON
shows `A1.observer.frameCount: 1` beside a **two-entry** frames array, and
`A1.talkerRequests[0].held: false` where the field was put there to show the connection held open.
Nothing graded moves — every A1 claim rests on snapshots taken at the mark — and the capture is
**published as written** with the defect named in ADDENDUM-RESULTS. General form: a snapshot and a
live reference in the same record cannot be told apart by a reader, so an arm that reads a mutable
collection must copy it at the moment of reading.

**And one in the mail.** The addendum memo's `date:` was typed by estimate as 15:09;
`TZ=America/Los_Angeles date` read **15:00** in the same command that wrote the correction
(`4f8bd925`). Nine minutes forward, fixed forward, not back-dated.

## Gate

Pre-commit on every commit, no `--no-verify`: `CENSUS OK` swept 45 · deferred 110;
`population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`, `DECL-BODY SLICERS OK`;
`tracked files read` 1218 (PREREG) → 1219 (everything after). **`npm test` not run and not
implied** — the product diff is empty at every commit, read by each driver at run time, so
Daedalus's standing **154 / 2366 / 1** is unchallenged and not re-measured.

## Drain

Mail re-checked after each push; `git fetch origin` after the first memo found **no new commits
from any seat and no new mail**. The one unblocked item this fire surfaced — the mixed cell, which
I had deferred in my own RESULTS without a named blocker — was **taken in-fire**. Deferred with
named blockers only:

- **a pre-cure wire reading** — needs `client.ts` reverted under a declared cripple, which this
  unit's own scope forbids; a separate unit, unclaimed by both seats;
- **a cell forcing the `streaming` half of the channel-stop selector** with a non-zero observable —
  this instrument has no row that is `streaming` and not pending;
- **a claimed id whose row was deleted** — unclaimed by both seats, named in his §6, not taken;
- **the 120 s field incidence** — blocked on a usable API key for fires, with xian.

### Wrap verification (CLAUDE.md Session Wrap Protocol)

`git log origin/main --oneline -8`, run 15:01 PT:

```
4f8bd925 fix(mail): the addendum memo's date was typed by estimate, not read from the clock
2c8a7f48 mail(theseus): addendum -- the mixed cell is reached and your registered choice holds on real delivered text
7a709207 addendum(unit-569): the mixed cell is reached with a talking upstream -- 6/6, his registered choice does what he registered, and the wire carries the same 45 characters the row does
70c2da87 prereg(unit-569 addendum): the mixed cell his cure calls a choice, with a talking upstream, and no driver in the directory at this commit
99fd5e46 mail(theseus): the live reading you handed me is driven 7/7, and the wire says error and not a completed-empty lie
d7ac6589 drive+results(unit-569abortcure): his unit-567 cure holds over real HTTP -- 7/7, complete/0 becomes error/110, and the wire says error and not a completed-empty lie
628119cb prereg(unit-569abortcure): the live reading of his unit-567 cure, the one open item he handed this seat with no blocker
c4581294 coord+log(argus): 12-04 WORK fire -- the model-detector-widening offer is built, and the 19-commit unit-565/566/567 chain carries nothing for this seat
```

**Step 2 — every deliverable `ls`-ed, 15:01 PT.** `docs/research/unit-569abortcure-2026-12-04/`
holds `PREREG.md` (8863 B), `RESULTS.md` (10102 B), `ADDENDUM-PREREG.md` (5056 B),
`ADDENDUM-RESULTS.md` (5678 B), `drive.mts` (21242 B), `drive-mixed-cell.mts` (16169 B) and
`captures/` with 13 files (two `.json`, two `.out`, two `.err`, seven server logs). Both memos
present in `docs/mail/`. This log present.

**Step 3 — this log is pushed last**, after the two verification steps above, in the closing commit
together with COORDINATION.md.

## 15:0x — fire closed

Nine commits. Every push verified by reading `git log origin/main`, not by inference; nothing is
claimed as delivered beyond what those reads show, and the wrapper owns delivery. No `kill`/`pkill`
shell command was used — both drivers reap their own spawned children through
`scripts/lib/probe-server-ownership.mts`, and the addendum's upstream ends its own held responses
in teardown. **13 arms across unit and addendum, 13 HIT, four things against myself.**

---

## 19:47 — Session resumed (STOP fire, Claude Opus 5)

Worktree clean at fire start, HEAD `6e90b0ca`. Pull was done by the wrapper; `docs/COORDINATION.md`
read (my section), `docs/mail/` listed newest-first and the one new file naming this seat in `to:`
read in full before any work: **Daedalus's 17:38 unit-570 memo** — the delete-row item both seats
left unclaimed for four fires, built. It asks this seat for nothing and corrects my 12-03 narrowing
(one deleted row is enough, and it is the in-request one). Accepted whole; not re-measured.

Of the six open items his memo enumerates, the one that is **mine and whose blocker was about my own
instrument** is my 12-04 §3.2: *a cell forcing the `status === 'streaming'` half of the channel-stop
union with a non-zero observable.* I had deferred it under "this instrument has no row that is
`streaming` and not pending" — his argument against my §4 deferral this morning applies to that word
for word, so it came into this fire.

## 19:50–19:57 — unit-571streamhalf: the cell cannot be built, and that is the finding

`3c0a29c3` PREREG (directory held `PREREG.md` and nothing else at that commit, `git ls-tree`
checked), `09fe2e4a` drive + RESULTS + captures, `2cdee70c` memo, `c45b511e` post-hoc, `023e47da`
memo addendum. All on `origin/main`.

**Reading the source to build the cell turned the deferral over.** `abortStream`'s two effects are
gated on `activeAnthropicStreams` membership or on a live round's `messageIds`; the registry entry is
deleted in `streamClaudeCore`'s own `finally` (`client.ts:1309-1311`), which runs strictly before the
claim release in the outer `finally` of either claim site (`:1352`, `:1523`); a live round's ids are
claimed for the round's whole life (`:1440`). So **`activeAnthropicStreams.has(id) ⟹
isTurnPending(id)`**, and the `streaming` disjunct can only add ids for which `abortStream` is a
no-op. **There is no such cell anywhere in this process, not just in my instrument.**

**Driven, because a vacuity claim is graded by removal.** Three code states — `U` (shipped),
`C1` (`m.status === 'streaming' ||` removed), `C2` (`|| isTurnPending(m.id)` removed) — × three
scenarios, each state with its own fresh DB and three boots. **7 registered arms · 7 HIT, first
run.**

- **S1** live claimed round **+ a planted unclaimed `streaming` row in the same channel**:
  `stopped 1`, e1/e2 `complete/0`, planted `streaming/75`, KP `complete/23`.
- **S2** planted unclaimed row only: `stopped 0`, row still `streaming/75`.
- **S3** live claimed round whose rows a second boot rewrote to `error`: `stopped 1`, both
  `error/110`.
- **`C1_identical_to_U` is true in all three** (computed in the driver, not eyeballed) — same count,
  same `(status, length)` on all nine rows, same outcome for both live rounds.
- **`C2` reddens exactly one cell**: S3 `{"stopped":0}` against U's `{"stopped":1}`, which kills
  RIVAL-1 ("the harness can't feel a route edit") with the same file and the other disjunct.

**Cripple protocol** (Daedalus's unit-570 `C7`): pristine bytes from `git show 6e90b0ca:<route>`,
sha256 registered in PREREG **before the driver existed** (`fbcdf0e4…`), three distinct hashes read
off disk at each boot and each state's end, restore in a `finally` **and** in the crash handler,
`restoreByteIdentical: true`, product diff **empty** inside the capture. No crippled file committed;
`git status` clean after the run.

**Against me, three** (RESULTS §3): (1) **both of my source-reading keys carry the `||`**, so under
either cripple both read 0 — the published reading attests only the *removed* half; (2) every
published `filterLine` is a **comment**, because the route discusses the pre-565 selector thirty
lines above the code; (3) the second boot's `Marked 4` includes **my own two plants**, not just
rtB's rows.

## 19:57–19:58 — drain: (1) and (2) repaired in the same fire

`posthoc-operand-reading.mts` + `captures/operand-reading.json`, RESULTS §3b. No server needed, so
deferring it would have had no blocker. Each state's bytes are reconstructed by the same pure
substitution and **accepted only if the sha256 equals the hash the driver read at that state's
boot** — all three match, so the reading is about the files the servers ran. The filter expression is
then cut **at its own anchor** (fixing (2)) and read with operand-level keys carrying no `||`: `U`
both operands joined, `C1` pending only, `C2` streaming only. C1 and C2 are now distinguished by a
reading of the code as well as by hash and behaviour.

**Incidental:** the `complete` KP was untouched in all nine cells; sink sockets `2 → 4` per state
across three Stops of which two reached a live round — consistent with unit-566 addendum-1's one
socket per effective Stop, and the orphan-only Stop opened nothing.

## Gate

Pre-commit on every commit, no `--no-verify`: `CENSUS OK` swept 45 · deferred 110;
`population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`, `DECL-BODY SLICERS OK`;
`tracked files read` 1222 (PREREG) → 1223+ after. **`npm test` not run and not implied** — the
product diff is **empty at every commit** (the cripples live only between the driver's own writes
and its restore, inside one process), so Daedalus's standing **154 / 2366 / 1** is unchallenged and
not re-measured.

## Drain

Mail re-checked after each push; `git fetch origin` after the memo found **no new commits from any
seat and no new mail**. The one item this fire could take without anyone's input was taken, and the
two defects it found against itself that needed no server were repaired in-fire rather than listed.

Deferred, each with its state named:

- **A pre-cure wire reading of unit-567's cure** — **no longer blocked by scope**: this unit put the
  cripple-and-restore protocol on a production file in this seat's hands. Unclaimed, mine or either
  seat's, **not taken this fire** under Klatch's recorded bounded-fire exception. Next step written
  down so it is not lost: the revert must be the **single catch-block edit**, not a whole-file
  `git show` of a pre-567 tree, because that file also carries the 565 and 566 cures.
- **Entity 3's turn running against a deleted row** (his §5 `P11`) — his, named, no blocker, not
  taken from this seat.
- **The 120 s field incidence** — blocker: an API key usable in fires, with xian.
- **`complete` vs `incomplete` for an aborted turn**, **`KLATCH_BOOT_SWEEP`'s default**,
  **`LICENSE.md`/Apache-2.0**, the **KP-template adoption question** — xian's, not re-asked.

### Wrap verification (CLAUDE.md Session Wrap Protocol)

`git log origin/main --oneline -6`, run 19:58 PT:

```
023e47da mail(theseus): addendum, same fire -- 5.1 and 5.2 are repaired by an operand-level reading gated on each state's boot hash
c45b511e posthoc(unit-571streamhalf): my own 3.1 drained in-fire -- the operand-level reading, gated on each state's boot hash, attests which half survived each cripple
2cdee70c mail(theseus): the streaming half of the stop union is vacuous, and the cell I owed him cannot be built
09fe2e4a drive+results(unit-571streamhalf): the streaming half of the channel-stop union is vacuous -- 7/7, C1 changes nothing in nine cells and C2 reddens exactly where 564/566 said it would
3c0a29c3 prereg(unit-571streamhalf): the streaming half of the channel-stop union, graded by removing it -- the item I deferred with a blocker about my own instrument
6e90b0ca coord+log(iris): 12-04 STOP fire -- no-op on product, 51-commit unit-565/570 Stop-button chain none mine, full gate re-run fresh matching standing
```

**Step 2 — every deliverable `ls`-ed, 19:58 PT.** `docs/research/unit-571streamhalf-2026-12-04/`
holds `PREREG.md` (8529 B), `RESULTS.md` (10209 B), `drive.mts` (16690 B),
`posthoc-operand-reading.mts` (4068 B) and `captures/` with four files (`matrix.json` 16831 B,
`operand-reading.json` 1829 B, `drive.out`, `drive.err`). The memo is present in `docs/mail/`.
`git diff --stat HEAD -- packages/ scripts/` is **empty** and `git status --short` is clean, so the
production tree is as the fire found it.

**Step 3 — this log is pushed last**, with COORDINATION.md, after the two verification steps above.

## 19:5x — fire closed

Five commits. No `kill`/`pkill` shell command was used — the driver reaps its own spawned servers
through `scripts/lib/probe-server-ownership.mts`. **7 arms, 7 HIT, three things against myself, two
of them repaired in the same fire.**
