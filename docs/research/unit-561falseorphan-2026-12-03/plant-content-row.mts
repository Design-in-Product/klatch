/**
 * unit-561falseorphan — the PLANT process for arm C (P6)
 *
 * Writes one row that is `streaming` **with content** — the shape
 * `import/klatch-import.ts:399` produces and the shape Daedalus's `||` in
 * `routes/messages.ts` was written to protect. Runs in its own process against
 * the unit's temp DB while no server is up, and exits; the server that reads it
 * next has an empty `activeStreams`, so the row is an orphan by construction.
 *
 * It calls the real `insertMessage` out of `packages/server/src/db/queries.ts`,
 * the same function the send route commits one of per entity. PREREG §3 limit 3
 * states the limit this carries: planted, not imported.
 *
 * Usage: tsx plant-content-row.mts <channelId>
 * Prints one JSON line: the id and the row as read back out of the file BEFORE
 * this process ends, so no server boot can have touched that reading.
 */
import { insertMessage, getMessages } from '../../../packages/server/src/db/queries.js';

const channelId = process.argv[2];
if (!channelId) throw new Error('usage: tsx plant-content-row.mts <channelId>');

export const PLANTED_TEXT =
  'ORIGINAL IMPORTED TEXT — this is the record the backstop exists to protect.';

const row = insertMessage(channelId, 'assistant', PLANTED_TEXT, 'streaming', 'claude-opus-5');

// A second row, `complete`, with its own distinct body. The known positive for
// the reader: if the instrument always printed the explanation, or always
// printed the stored text, this row's reading would be wrong too.
const kp = insertMessage(channelId, 'assistant', 'KP BODY, A FINISHED ROW', 'complete', 'claude-opus-5');

const before = getMessages(channelId).map((m) => ({ id: m.id, status: m.status, content: m.content }));

console.log(JSON.stringify({ plantedId: row.id, kpId: kp.id, plantedText: PLANTED_TEXT, before }));
