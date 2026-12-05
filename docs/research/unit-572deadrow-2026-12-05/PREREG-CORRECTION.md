# unit-572 — PREREG-CORRECTION

Written **before any arm ran**, at 2026-12-05 09:4x PST. Two changes to §B.2, both forced by
reading the instrument rather than by seeing a result. The original PREREG text stands as written;
this file sits beside it.

## 1. `P3` as registered is unsatisfiable by this instrument

PREREG §B.2 registered:

> **P3** | same shape, e2's row survives | e2's stored reply is intact — its own text, `complete`

**e2 is the hung turn.** The instrument reaches "entity 3's placeholder is deleted while entity 2 is
in request" by making entity 2's request never return, and the arm then has to let it go to finish
the round — which marks that row `error`, not `complete`. So the row whose intactness P3 was meant
to assert cannot be `complete` in the shape P3 runs in. This is the same class as 12-04's own
correction: a registered expectation derived from the arm's prose rather than from what the
instrument can produce.

**P3 is restated:** *e1's stored reply — a turn that finished before the delete — is intact
afterwards: its own text, `complete`.* That is the property worth pinning (an abort or a skip must
not erase a finished reply, unit-565's standing finding), and it is the one this shape can produce.

## 2. `P9` added — a pin on the invariant §A proved nothing grades

§A's drive (`captures/section-a.json`) landed A1 as registered: removing
`m.status === 'streaming' || ` from the channel-stop selector changes **nothing** in 155 files. So
the disjunct is retained as a deliberate guard against a future ordering change, and **nothing in
the repository would tell anyone if that change happened.**

`P9` grades the *invariant* instead of the disjunct: in a live round with entity 2 inside its
request, `isTurnPending(id)` is true **and** `abortStream(id)` answers `true` — i.e. a live entry in
`activeAnthropicStreams` co-occurs with a held claim. If someone moves either `finally` (the per-turn
one in `streamClaudeCore` or the per-round one at the claim site) so that a stream can outlive its
claim, this reddens, and the disjunct becomes load-bearing again.

**Its limits, registered rather than discovered later:** it samples the invariant at **one moment**
in one shape, it reads `activeAnthropicStreams` through `abortStream`'s return value (the only
exported reading, and a mutating one, so the claim is read first), and it cannot see a window that
opens and closes between two statements. It converts an ungradeable guard into a weakly graded
invariant; it does not make the guard graded.

**Registered expectation:** `P9` is green on the shipped tree and is **registered as green under
every cripple in this unit's matrix** — none of them touches either `finally`. A non-discriminating
arm, declared as one in advance, which is the admission 12-04's `P3` and `P9` had to make after the
fact.

## 3. `C5` added — a whole-file revert, registered before the matrix runs

The four cripples in §B.3 are **string substitutions on the cure's own line**, so if the
substitution itself is wrong (matches nothing, or matches something else) a cripple can read green
for a reason that has nothing to do with the subject. `C5` is the independent check: the whole file
replaced by `git show 265fcef2:packages/server/src/claude/client.ts` — the bytes at the commit
PREREG registered, before the cure existed.

**Registered expectation: `C5`'s red set equals `C1`'s** (P1, P2, P4, P7). If they differ, the
substitution in `C1` is not the cure and every row of the matrix has to be re-read.

Added at 2026-12-05 09:5x PST, with the arms committed at `a3a133b5` and **no cripple yet run**.
</content>
