/**
 * The set of assistant message ids **whose turn this process intends to start**.
 *
 * ## What this exists to decide
 *
 * `GET /messages/:id/stream` sees one state — row `streaming`, no emitter in
 * `activeStreams` — that has **two** causes, and the route's own comment has
 * always said so (`routes/messages.ts:329`): *"the stream hasn't started yet
 * (e.g. roundtable entity waiting for its turn)"*. The other cause is an
 * **orphan**: a row whose emitter died with the process that held it.
 *
 * Until 2026-12-03 the route could not tell them apart and did not try; it
 * waited out its deadline and then told the client the message had *completed*,
 * with an empty string. The cure that morning marked the row `error` instead —
 * which fixed the orphan and **broke the other arm of the disjunction**. Theseus
 * drove it the same day (`docs/research/unit-561falseorphan-2026-12-03`, his Q1):
 * with an emitter arriving at 700 ms against a 300 ms deadline, *the turn began
 * against a row already marked `error`*. The row self-corrects to `complete`
 * with its real content once the late turn finishes — but the client was told
 * `error` and **closed its `EventSource`** (`useStreams.ts:81`), so nothing is
 * watching when the real reply lands, and every reload in between is shown an
 * interruption that did not happen.
 *
 * A deadline cannot separate those causes, because neither one is about time.
 * The thing that separates them is **whether anything in this process still
 * intends to stream that row**, and only this process can answer it. That
 * answer is this module.
 *
 * With it, the orphan branch's premise stops being a disjunction and becomes a
 * conjunction: the deadline has passed **and** nothing claims the row. A restart
 * leaves an empty set — the registry is in-memory, like `activeStreams` — so
 * every row from a dead process is unclaimed and still marked, which is the
 * behaviour unit-560 was cured to have.
 *
 * ## Why this is its own module and not an export from `client.ts`
 *
 * Not taste, and not layering. **25 of the 60 server test files that mock
 * `../claude/client.js` mock it flat** — a literal object carrying
 * `streamClaude`, `streamClaudeRoundtable`, `activeStreams` and `abortStream`,
 * with no `importOriginal` (counted 2026-12-03: 25 flat, 35 spread). A new
 * symbol imported by the route from that specifier is `undefined` in all 25, so
 * the orphan branch would throw a `TypeError` in those files instead of curing
 * anything — and it would do it only on the path that is hardest to reach, which
 * is the path nobody is watching.
 *
 * From a module nobody mocks, the same flat mock **degrades correctly** instead:
 * `client.ts` never runs, so no claim is ever registered, so the route sees no
 * claim and behaves exactly as it does today. The failure mode of the mock is
 * the old behaviour rather than a crash.
 *
 * ## The release is the bound
 *
 * A claimed observation waits past its deadline for as long as the claim is
 * held, deliberately uncapped: the bound is the round's own lifetime, and a cap
 * would re-admit precisely the false orphan this cures for any round longer than
 * the cap (3 entities × ~45 s, or 5 × ~30 s, against the 120 s default). What
 * makes that safe is that **both claim sites release in a `finally`**, so the
 * throw path releases too, and a claim cannot outlive the process holding it.
 * `releasePendingTurns` is therefore load-bearing, and the arm that grades it is
 * `P11` in `unit560cure-orphan-observer.test.ts`: claim released with the row
 * still `streaming` and no emitter — an orchestrator that died mid-round — must
 * be marked `error`. Without that arm, a claim registry is indistinguishable
 * from a cure that was switched off.
 */

/**
 * Message ids claimed by a live stream orchestration in this process.
 *
 * A `Set` and not a `Map` keyed by channel: the question the route asks is about
 * one message, `activeRoundtables` is already keyed by channel for abort's
 * sake, and a second channel-keyed structure would have to be scanned per poll
 * tick to answer a membership question.
 */
const pendingTurns = new Set<string>();

/**
 * Reference count per claimed id — see `claimPendingTurns` for why release is
 * counted rather than a plain delete.
 */
const refs = new Map<string, number>();

/**
 * Claim ids before the work that will stream them begins.
 *
 * Idempotent per id, and additive: two overlapping claims of the same id are a
 * real state (a roundtable claims entity *i* up front, then `streamClaude`-style
 * core work claims nothing further — but a future caller might), so release is
 * reference-counted rather than a plain delete. Without counting, the first
 * release would unclaim a row another live caller still intends to stream, which
 * is the false-orphan bug one level down.
 */
export function claimPendingTurns(ids: readonly string[]): void {
  for (const id of ids) {
    refs.set(id, (refs.get(id) ?? 0) + 1);
    pendingTurns.add(id);
  }
}

/** Release ids claimed by `claimPendingTurns`. Call from a `finally`. */
export function releasePendingTurns(ids: readonly string[]): void {
  for (const id of ids) {
    const next = (refs.get(id) ?? 1) - 1;
    if (next > 0) {
      refs.set(id, next);
    } else {
      refs.delete(id);
      pendingTurns.delete(id);
    }
  }
}

/**
 * Does anything in this process still intend to start this row's stream?
 *
 * The route's orphan proof is `deadline expired && !isTurnPending(id)`. A `true`
 * here is not "the row is fine" — it is "this process has not finished trying",
 * which is the only claim available from in here and the only one the route
 * needs.
 */
export function isTurnPending(id: string): boolean {
  return pendingTurns.has(id);
}

/**
 * How many ids are claimed right now. For arms that need the registry's state to
 * be a reading rather than an assumption — a claim that was never registered and
 * a claim that was registered and released look identical through
 * `isTurnPending` alone.
 */
export function pendingTurnCount(): number {
  return pendingTurns.size;
}
