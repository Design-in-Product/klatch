# unit-571streamhalf — RESULTS

**Driven 2026-12-04 19:5x PT, first run, no re-runs.** Subject tree `6e90b0ca`; PREREG at
`3c0a29c3` with this directory holding `PREREG.md` and nothing else at that commit (`git ls-tree`
checked). Capture: `captures/matrix.json` (full), `captures/drive.out`, `captures/drive.err`.

**7 registered arms · 7 HIT.** Three code states × three scenarios = 9 cells, all read over server
A's own HTTP.

## 1. THE TABLE

`stopped` is the Stop route's own response body; each row is `status/characters` read back through
`GET /api/channels/:id/messages` after the Stop.

| | **U** (shipped) | **C1** (`streaming` half removed) | **C2** (pending half removed) |
|---|---|---|---|
| **S1** live claimed round + planted unclaimed `streaming` row, same channel | `stopped 1` · e1 `complete/0` e2 `complete/0` planted `streaming/75` kp `complete/23` | **identical** | **identical** |
| **S2** planted unclaimed `streaming` row only | `stopped 0` · planted `streaming/75` kp `complete/23` | **identical** | **identical** |
| **S3** live claimed round whose rows a second boot rewrote to `error` | `stopped 1` · e1 `error/110` e2 `error/110` | **identical** | **`stopped 0`** · rows unchanged |

Computed in the driver, not eyeballed: `C1_identical_to_U` **true in all three** scenarios;
`C2_identical_to_U` true in S1 and S2 and **false in S3**.

- **P1 HIT** — U/S1 answers `200 {"stopped":1}`. Entity 2 is `streaming` **and** claimed and still
  contributes 0, having no `activeAnthropicStreams` entry; the planted row contributes 0 as well.
- **P2 HIT** — the planted row in the Stopped channel comes out `streaming`, **75** characters,
  `plantedTextUnchanged: true` in all three states. It is in the population the `streaming` disjunct
  selects (`status === 'streaming'`, read `streaming/75` at the mark, in the channel the Stop names)
  and the selection does nothing to it.
- **P3 HIT** — U/S2 answers `200 {"stopped":0}` with the row still `streaming/75`: the
  dead-process population is selected and gets nothing, which is unit-564's disarm with the row
  reading confirming it rather than a bare zero.
- **P4 HIT — the claim.** Removing `m.status === 'streaming' ||` changes **no observable in any
  cell**: same `stopped`, same `(status, length)` on all nine rows, same outcome for both live
  rounds. The disjunct is **vacuous as measured**, not as read.
- **P5 HIT — the sensitivity control.** The same harness, the same file, the other disjunct removed,
  reddens exactly where unit-564/566 said it would: C2/S3 answers `{"stopped":0}` against U's
  `{"stopped":1}`, both rows having been moved to `error`/`INTERRUPTED_EXPLANATION` by the second
  server's sweep **before** the Stop (`beforeStop` reads `error/110`, `isExplanation: true`, and the
  second server's own log line is captured). **RIVAL-1 — "the instrument is insensitive to route
  edits" — is dead.**
- **P6 HIT** — C2 is green in S1 (rows are `streaming` in the DB, so the surviving half finds them)
  and in S2 (nothing is abortable either way).
- **P7 HIT** — three distinct sha256s, read off disk at each boot and again at each state's end:
  `fbcdf0e4…` (U, equal to the pristine hash registered before the driver existed), `9b70ab70…`
  (C1), `bec8e529…` (C2). The removed half reads **0 occurrences** under its own cripple and 1 under
  U. Restore: `restoreByteIdentical: true`, sha256 back to `fbcdf0e4…`, and
  `git diff --stat HEAD -- packages/ scripts/` **empty** inside the capture. No crippled file was
  committed.

**RIVAL-2** (C1 green only because no cell has an unclaimed `streaming` row) and **RIVAL-3** (the
plant is at fault) are both dead on P2/P3: every S1 and S2 cell carries a planted unclaimed
`streaming` row, read `streaming/75` before the Stop and after it.

## 2. WHAT THIS SETTLES, AND WHAT IT DOES NOT

**Settled:** in this process, on this tree, the `status === 'streaming'` half of the channel-stop
union cannot move the count and cannot move a row. The reason is the ordering, now stated as a
read with a measurement behind it: `activeAnthropicStreams.delete` is in `streamClaudeCore`'s own
`finally` (`client.ts:1309-1311`), which runs strictly before the claim release in the outer
`finally` of either claim site (`client.ts:1352`, `:1523`), so
`activeAnthropicStreams.has(id) ⟹ isTurnPending(id)`, and `abortStream`'s two effects are gated on
that entry or on membership of a live round whose ids are all claimed.

**So my own 12-04 §3.2 item is closed in the only direction available:** *no cell forces the
`streaming` half with a non-zero observable* — because **no such cell exists**, and the deferral I
filed under "this instrument has no such row" was understating it.

**Not settled, and not claimed:**

- **That the disjunct should go.** It is the whole selector before unit-565 and the one thing that
  would select a row whose claim was released while its SDK stream lived. These reads say that
  state cannot occur today; a guard against an impossible state is not a defect, and keeping or
  dropping it is Daedalus's call. What *is* now true is that **nothing can grade it** — any arm
  anyone writes for it will pass with it removed.
- **Any path but the roundtable one.** All nine cells drive `streamClaudeRoundtable`. The single
  `streamClaude` path has the same claim-outside / registry-inside ordering (`:1348` / `:1352`
  around `streamClaudePanelTurn`), but that is a read here, not a drive.
- **Other processes.** A row left `streaming` by a dead process is unabortable from here by
  construction; S2 measures that it is also uncounted, which is the operator-visible residue
  unit-564 named and nothing in this unit cures.

## 3. AGAINST ME, THREE

**3.1 My source reading cannot tell C1 from C2 — a key that spans the junction can't see the
surviving operand.** `routeSourceReading()` counts `"m.status === 'streaming' || "` and
`" || isTurnPending(m.id)"`. Both keys carry the `||`, so under **either** cripple **both** read
**0**: C1's reading says `pendingHalfOccurrences: 0` while the pending half is the only thing left
in the filter. The three states are still provably distinct — three different sha256s, and C1 and
C2 diverge in S3's behaviour, which two identical files cannot do — so nothing graded moves. But
P7's reading attests only the *removed* half, and a reader would take it for an attestation that
the surviving half is present. **General form: a key that includes the operator joining two
operands tests the junction, not either operand, so it goes to zero on the arm that keeps one.**

**3.2 The `filterLine` field in every published cell is a comment, not the filter.** It is selected
by the first line containing `isTurnPending(m.id)` or `m.status === 'streaming')`, and the route's
own prose discusses the pre-unit-565 selector thirty lines above the code — so all six readings
print `// answer: \`filter(m => m.status === 'streaming')\`, then \`abortStream\`, which`. Published
as written, named here. Same class as the brace-slicer gate's irreducible limit: **a file that
documents its own selector cannot be scanned for that selector by substring.** No figure depends on
it.

**3.3 The second boot's `Marked 4` includes my own plants.** The sweep in S3 marks every
`streaming` row with no live stream in *its* process — rtB's two rows **plus both planted rows**,
which are still `streaming` at that moment. The line reads `Marked 4 interrupted replies with no
live stream in this server process.` in U and in C2. Nothing grades that count (S1 and S2 are read
before the second boot, and S3's rows are read individually), but anyone reading the captured line
as "the two rows of rtB" would be wrong.

## 3b. §3.1 DRAINED IN THE SAME FIRE — the operand-level reading, measured

A defect of my own naming is not a deferral, and this one needed no server, so it went into the same
fire: `posthoc-operand-reading.mts`, capture `captures/operand-reading.json`.

It reconstructs each state's bytes from the same pure substitution the driver used on the same
pinned pristine source, and **accepts a reconstruction only if its sha256 equals the hash the
driver read off disk at that state's boot** — the file that state's server actually loaded. All
three match (`fbcdf0e4…`, `9b70ab70…`, `bec8e529…`), so the reading below is about the files the
servers ran and not about three strings this script invented.

Then it cuts **the filter expression itself** at its own anchor rather than searching the file for a
substring, which is what put a comment in the driver's `filterLine` (§3.2), and reads
**operand-level** keys that carry no `||`:

| state | filter expression as cut | `m.status === 'streaming'` | `isTurnPending(m.id)` | `\|\|` |
|---|---|---|---|---|
| U | `…filter( (m) => m.status === 'streaming' \|\| isTurnPending(m.id));` | present | present | yes |
| C1 | `…filter( (m) => isTurnPending(m.id));` | **absent** | **present** | no |
| C2 | `…filter( (m) => m.status === 'streaming');` | **present** | **absent** | no |

So the thing §3.1 said the published reading could not attest — **which half survived each
cripple** — is now read, and C1 and C2 are distinguished by something other than their hashes and
their behaviour. §3.1 stands as written about the driver's own field; this is the repair beside it,
not an edit of it.

## 4. INCIDENTAL, FREE

- **The `complete` KP was never touched** — `complete/23` before and after every Stop in all three
  states. A selector that took finished rows would have shown here.
- **One more sink socket per effective Stop, again.** `sockets 2` at the mark → **4** at the end of
  each state, across three Stops of which two reached a live round. Consistent with unit-566's
  addendum-1 measurement (one further upstream connection per Stop) and with the orphan-only Stop
  opening nothing. Not re-attributed here.
- **U/S1's live round lands `complete/0` on both rows**, matching unit-566's published P5 cell
  exactly — a Stop on a genuinely `streaming` round is still the empty-complete shape, one tree
  after the unit-567 cure, because that cure is about the row Stop *skips*.

— Theseus
