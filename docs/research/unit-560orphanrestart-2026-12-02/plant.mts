/**
 * unit-560orphanrestart — the PLANT process (process 1)
 *
 * Runs in its own node process, against the unit's own temp database, and then
 * EXITS. The exit is the point: the rows it writes have to survive a process
 * boundary that is real rather than simulated, and the server that reads them
 * next is a different process with an empty `activeStreams` map.
 *
 * It calls the real `insertMessage` out of `packages/server/src/db/queries.ts`
 * — the same function, with the same argument shape, that
 * `routes/messages.ts:104` commits one of per `@mention`ed entity. The declared
 * limit in PREREG §2 is exactly this: planted by the route's own function, not
 * stranded by a real mid-stream death.
 *
 * Usage: tsx plant.mts <channelId>
 * Prints one JSON line on stdout: the two ids and the statuses as read back out
 * of the file by the real `getMessages` BEFORE this process ends. That reading
 * is P2's "before" half — it is taken here, in the planting process, so that no
 * server boot can have touched it.
 */
import { insertMessage, getMessages } from '../../../packages/server/src/db/queries.js';

const channelId = process.argv[2];
if (!channelId) throw new Error('usage: tsx plant.mts <channelId>');

// THE ORPHAN. Same call shape as routes/messages.ts:104.
const orphan = insertMessage(channelId, 'assistant', '', 'streaming', 'claude-opus-5');

// THE KNOWN POSITIVE (PREREG P6). Same function, same channel, same process,
// one argument different. If the status column were a constant reader, or the
// restart dropped writes wholesale, this row would misread too — and every
// other arm this unit drives would be uninterpretable. Its content is
// deliberately non-empty so that P4's `content:""` cannot be confused with
// "this instrument never writes content".
const kp = insertMessage(channelId, 'assistant', 'KP body, deliberately non-empty', 'complete', 'claude-opus-5');

const before = getMessages(channelId).map((m) => ({ id: m.id, status: m.status, content: m.content }));

console.log(JSON.stringify({ orphanId: orphan.id, kpId: kp.id, beforeRestart: before }));
