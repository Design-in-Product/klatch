/**
 * Reconcile orphaned `streaming` rows **at boot**, instead of 120 seconds after
 * somebody opens one.
 *
 * ## The premise, and why it needs no deadline
 *
 * At boot, before `serve()`, this process holds no emitter and no claim:
 * `activeStreams` (`claude/client.ts`) and `pendingTurns`
 * (`claude/pending-turns.ts`) are both in-memory and both empty by
 * construction. So **every row sitting at `status = 'streaming'` in the
 * database at that instant was written by a process that is gone** — an orphan
 * under the same definition `GET /messages/:id/stream` already uses, reached
 * without waiting, because the proof is not about time.
 *
 * ## What existed before this, and what it left behind
 *
 * `routes/messages.ts`'s orphan branch marks such a row `error` — but only
 * **when an observer asks**, and only after the full
 * `KLATCH_STREAM_MAX_WAIT_MS` (default 120 s) has expired with nothing claiming
 * the row. Nothing else in this server reconciled a `streaming` row;
 * `claude/client.ts:860` said so in as many words. A row orphaned by a restart
 * therefore stayed `streaming` in SQLite indefinitely, and the cost was
 * measured twice in two days: `message_complete` with an empty string after
 * 120,008 ms (Theseus, `docs/research/unit-560orphanrestart-2026-12-02/`), and
 * then, once that was cured, an honest `error` that still took two minutes to
 * arrive.
 *
 * This module is the **boot-epoch instrument** recorded-but-not-built in
 * `docs/research/unit-561cure-2026-12-03/PREREG.md`. The objection that kept it
 * out then still holds and is why it is an addition and not a replacement: a
 * boot sweep cannot mark a stream that dies **inside a live process**, which is
 * what the route's deadline-plus-claim conjunction is for. The two instruments
 * cover the two halves; neither covers both.
 *
 * ## The hazard this lever exists for: two servers, one database
 *
 * The sweep's premise is "no live process holds these rows", and this process
 * can only speak for itself. Two Klatch servers sharing one `klatch.db` breaks
 * it: the second one's boot would mark the first one's **live** rows `error` —
 * the false-orphan class cured on 2026-12-03, re-admitted from a new direction.
 *
 * That configuration is not used anywhere in this repo (every drive and probe
 * checked 2026-12-03 passes its own `KLATCH_DB`: `unit-560/drive.mts:71`,
 * `unit-562/drive.mts:106`), but it is one keystroke away — a probe spawned
 * without `KLATCH_DB` lands on the default file. There is no cross-process
 * liveness signal available here without new durable state (a pid/heartbeat
 * table), so the honest arrangement is: **on by default, hazard named, and
 * `KLATCH_BOOT_SWEEP=0` for the one caller who really does want two servers on
 * one file.** Nobody has measured how a shared-DB pair behaves; that is a drive,
 * and it is unclaimed, not blocking.
 *
 * ## Why this module and not `db/queries.ts` or `claude/client.ts`
 *
 * Same count as `claude/pending-turns.ts`, same conclusion: 25 of the 60 server
 * test files that mock `../claude/client.js` mock it **flat**, so a symbol the
 * entrypoint or the route imports from that specifier would be `undefined`
 * there. Two test files mock a `db/` module (counted 2026-12-03). A new module
 * nobody mocks is `undefined` nowhere.
 */

import { getDb } from './index.js';
import { updateMessage } from './queries.js';

/**
 * What a row that was cut off mid-stream says, once nothing is left to finish
 * it.
 *
 * **Exported, and imported by `routes/messages.ts`, so the two code paths that
 * mark an orphan cannot drift apart.** They have drifted once already, one
 * level down: on 2026-12-03 the route's write was conditional while its event
 * was flat, which Theseus drove the same morning as *one row, two observers,
 * two different bodies*. The cure there was one `const` used twice. This is
 * that cure at the next scale up — one `const` used by two *writers*, so a
 * person who restarts the server and a person who opens the message see the
 * same sentence.
 */
export const INTERRUPTED_EXPLANATION =
  'This reply was interrupted — the server stopped before it finished, ' +
  'and nothing was left running to resume it.';

/**
 * Is the boot sweep on?
 *
 * Read per call and not captured at module load, and unrecognised values
 * **throw** rather than falling back — the same two rules, for the same two
 * reasons, as `resolveStreamMaxWaitMs` and `resolveRawJsonEnabled`. A silent
 * fallback is worst for precisely the caller who sets this: somebody running a
 * second server against a shared database, who would read a sweep that still
 * fires as data loss rather than as a misconfiguration.
 *
 * Accepted (after `trim()` and `toLowerCase()`): `1` / `true` / `on` enable,
 * `0` / `false` / `off` disable, unset or empty is enabled — the state every
 * existing checkout is in. Everything else throws, `2` and `yes` included.
 */
export function resolveBootSweepEnabled(): boolean {
  const raw = process.env.KLATCH_BOOT_SWEEP?.trim().toLowerCase();
  if (raw === undefined || raw === '') return true;
  if (raw === '1' || raw === 'true' || raw === 'on') return true;
  if (raw === '0' || raw === 'false' || raw === 'off') return false;
  throw new Error(
    `KLATCH_BOOT_SWEEP is set to ${JSON.stringify(process.env.KLATCH_BOOT_SWEEP)}, which is ` +
    `not one of 1/true/on or 0/false/off. Refusing to fall back to enabled: a caller that set ` +
    `this variable is running a server against a database another process may be streaming ` +
    `into, and a sweep that silently fires anyway reads as data loss rather than as a ` +
    `misconfiguration.`);
}

/**
 * The outcome of a boot sweep.
 *
 * A disabled sweep and a sweep that found nothing are **different states and
 * must not be the same value**: `[]` for both would make a lever that was never
 * read indistinguishable from a database that was already clean, which is the
 * one reading an arm most needs to tell apart.
 */
export type BootSweepOutcome =
  | { enabled: false }
  | { enabled: true; marked: string[] };

/**
 * Mark every `streaming` row `error`, preserving whatever content it has.
 *
 * **Content is never overwritten; an empty row gets the explanation as its
 * text.** An orphan's stored content is empty — content lives in the emitter
 * and reaches SQLite only at completion — so in practice this write is what
 * makes the row say why it stopped. But an imported row can arrive `streaming`
 * *with* content (`import/klatch-import.ts:399`), and in an app whose premise is
 * that these conversations are records you keep, a backstop must not destroy the
 * thing it is protecting. Hence the `||`, exactly as in the route.
 *
 * Writes through `updateMessage` rather than one bulk `UPDATE … WHERE status =
 * 'streaming'`: `updateMessage` is this schema's single message writer and it
 * also clears `stop_reason`, which a row left `streaming` by a killed process
 * has no business keeping.
 */
export function sweepOrphanedStreamingRows(): BootSweepOutcome {
  if (!resolveBootSweepEnabled()) return { enabled: false };

  const rows = getDb()
    .prepare<[], { id: string; content: string | null }>(
      "SELECT id, content FROM messages WHERE status = 'streaming'")
    .all();

  for (const row of rows) {
    updateMessage(row.id, row.content || INTERRUPTED_EXPLANATION, 'error');
  }

  return { enabled: true, marked: rows.map((r) => r.id) };
}
