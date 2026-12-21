/**
 * Launch a fire-and-forget turn so its rejection cannot kill the server.
 *
 * ## The hazard this closes
 *
 * Every production caller of `streamClaude` / `streamClaudeRoundtable` fires it
 * without `await` and without `.catch` — deliberately, because the route must
 * answer with the message ids before the model has said anything, and the client
 * then observes the stream over SSE. **Seven call sites** across
 * `routes/messages.ts` and `routes/files.ts`, all seven now routed through this
 * helper — re-counted off the live tree with `grep -rn 'streamClaude(\|streamClaudeRoundtable('
 * packages/server/src/routes/` on 2026-12-21.
 *
 * This line said **six** when the cure first landed on 2026-12-20, and the
 * number was the honest count of the sites the cure had routed — not of the
 * sites that exist. Theseus censused the *hazard* rather than the cure
 * (`unit-660`, controls 7/7) and found `routes/messages.ts:419`, the roundtable
 * branch of `POST /channels/:channelId/regenerate`, still bare: its panel
 * branch 37 lines below it was wrapped, so `regenerate` appeared in the list
 * while half of it was uncured. Wrapped 2026-12-21 with an arm that was driven
 * red against the bare call first. The hazard's own population is what a claim
 * like this has to be counted against; counting the cure's reach and calling it
 * a measurement of the hazard is the mistake, and it is recorded here rather
 * than quietly overwritten.
 *
 * `streamClaudeCore` has its own `catch` and marks the row `error` for anything
 * that goes wrong *inside* the turn, which is why this is rare rather than
 * routine. What it does not cover is the setup region that runs before that
 * `try`: history, file lists, carried context and the system prompt are all
 * built first, and every one of them reads the database. A throw there — or in
 * `claimPendingTurns`, or in anything a later edit puts above that `try` —
 * leaves the returned promise rejected with nobody holding it.
 *
 * Node's default for an unhandled rejection is to **terminate the process**.
 * Theseus drove exactly that (`unit-559throwreach` §5, Node v26.5.0, the
 * production call shape): `ROUTE-ANSWERED-200` printed, then exit 1. The client
 * already had its ids, the rows were already committed `streaming`, and the
 * thing that failed was the server rather than the turn.
 *
 * ## Why this, and not the other two things that look like it
 *
 * Neither existing backstop reaches this case, and both were checked rather
 * than assumed (2026-12-20):
 *
 * - **The boot sweep** (`db/boot-sweep.ts`) marks orphaned `streaming` rows on
 *   the *next* start. It is the right backstop for a process that is already
 *   dead and it does nothing for the one that is about to die.
 * - **The SSE observer** (`routes/messages.ts`) marks a row `error` once the
 *   wait deadline has passed *and* nothing claims the turn — two minutes by
 *   default, and only for a row somebody is watching. If the process is gone
 *   there is no observer left to do it.
 *
 * So this is the only place the rejection can be held: at the call site, in the
 * process that still exists.
 *
 * ## Why its own module
 *
 * The same reason `claude/pending-turns.ts` is its own module, re-counted off
 * the live tree rather than copied: **60** server test files mock
 * `../claude/client.js`, and **38** of them mock it flat, with no
 * `importOriginal`. A symbol a route imports from that specifier is `undefined`
 * in all 38, so putting this helper there would make every one of those files
 * throw at the call site instead of curing anything. (The comment at
 * `routes/messages.ts` still says "25 of the 60" — accurate when written, and
 * the drift only strengthens the conclusion.)
 */

import { getMessage, updateMessage } from '../db/queries.js';

/**
 * What a row stranded by a setup throw says, when it has nothing else to say.
 *
 * Distinct from `INTERRUPTED_EXPLANATION` on purpose: that sentence is for a
 * row whose server *stopped*, and it would be a lie here. This turn failed
 * while the server went on running, and a reader who retries wants to know
 * which of those two happened.
 */
export const TURN_FAILED_EXPLANATION =
  'This reply could not be started — the server hit an error while preparing ' +
  'the turn. Nothing was sent to the model.';

/**
 * The text written to a row whose launch rejected: the error's own message,
 * because a caller who misconfigures a switch should read the switch's name
 * rather than a generic sentence.
 */
function explain(err: unknown): string {
  const detail = err instanceof Error ? err.message : String(err);
  return detail.trim() ? `Could not start this reply: ${detail}` : TURN_FAILED_EXPLANATION;
}

/**
 * Fire `run()` and hold its rejection.
 *
 * `messageIds` are the assistant rows the call is responsible for — one for a
 * panel turn, the whole round for a roundtable.
 *
 * Three properties, each of which is a thing that has gone wrong here before:
 *
 * 1. **A synchronous throw is caught too.** `run()` is invoked inside the
 *    `try`, not before it. Both subjects are `async` today, so this is
 *    defensive rather than load-bearing — but the whole point of this wrapper
 *    is to survive an edit to the function it wraps.
 * 2. **Only a row still `streaming` is written.** `streamClaudeCore` marks the
 *    row `error` itself for an in-turn failure and then rethrows nothing; a
 *    row that reached `complete`, `error` or `incomplete` has already told its
 *    story and this must not overwrite it with a second one.
 * 3. **A row that is gone stays gone.** `getMessage` returning `undefined`
 *    means the user deleted the placeholder, and `updateMessage` is a plain
 *    `UPDATE` that would match zero rows anyway. Skipping is the same call the
 *    roundtable loop already makes for the same reason — the point is that the
 *    skip is deliberate and not an accident of SQL.
 *
 * Existing content is preserved (`||`), the same way the boot sweep and the
 * route preserve it, and for the same reason: in an app whose premise is that
 * these conversations are records you keep, a backstop must not destroy the
 * thing it is protecting.
 *
 * The failure is also written to stderr. The half of the original claim worth
 * keeping is that a misconfiguration is *loud*; what this changes is that it is
 * loud without being fatal.
 */
export function launchTurn(
  messageIds: string | readonly string[],
  run: () => Promise<unknown>
): void {
  const ids = typeof messageIds === 'string' ? [messageIds] : messageIds;

  const fail = (err: unknown) => {
    console.error('[launch-turn] turn failed before or outside its own error handling:', err);
    for (const id of ids) {
      const row = getMessage(id);
      if (!row || row.status !== 'streaming') continue;
      updateMessage(id, row.content || explain(err), 'error');
    }
  };

  try {
    void Promise.resolve(run()).catch(fail);
  } catch (err) {
    fail(err);
  }
}
