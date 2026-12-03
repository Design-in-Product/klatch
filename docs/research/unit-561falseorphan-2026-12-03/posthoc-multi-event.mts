/**
 * unit-561falseorphan — POST-HOC Q5: does the reader carry more than one event?
 *
 * Registered in `PREREG-ADDENDUM.md` ADDENDUM 2, committed at `4739a796` before
 * this file existed.
 *
 * This grades THE INSTRUMENT, not the cure. `P7` and `Q4` both missed — the main
 * drive's multi-event arm died on a 401, and Q2's `text_delta` was swallowed by
 * the route's 200 ms poll granularity — so every "exactly one event" count in
 * this unit, **including Q1's, which is the finding**, is so far unestablished as
 * a reading rather than a cap.
 *
 * The emitter is registered BEFORE the observation starts, which is the
 * top-of-route path (Daedalus's `P4` shape): the route finds it at
 * `activeStreams.get` and subscribes immediately, with no poll loop in between to
 * lose anything.
 */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { EventEmitter } from 'events';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const SCRATCH = path.join(REPO, '.testdata', `unit-561-q5-${crypto.randomBytes(4).toString('hex')}`);
fs.mkdirSync(SCRATCH, { recursive: true });
process.env.KLATCH_DB = path.join(SCRATCH, 'klatch.db');
process.env.KLATCH_STREAM_MAX_WAIT_MS = '300';

const { Hono } = await import('hono');
const { mountApiRoutes } = await import('../../../packages/server/src/routes/mount.js');
const { createChannel, insertMessage, getMessage, updateMessage } =
  await import('../../../packages/server/src/db/queries.js');
const { activeStreams } = await import('../../../packages/server/src/claude/client.js');

const app = mountApiRoutes(new Hono());

const channel = createChannel('u561 Q5 multi-event', '');
const row = insertMessage(channel.id, 'assistant', '', 'streaming', 'claude-opus-5');
const emitter = new EventEmitter();
activeStreams.set(row.id, emitter);   // BEFORE the observation — no poll loop

const parts = ['one ', 'two ', 'three'];
const whole = parts.join('');

const turn = (async () => {
  for (const p of parts) {
    await new Promise((r) => setTimeout(r, 80));
    emitter.emit('data', { type: 'text_delta', messageId: row.id, content: p });
  }
  await new Promise((r) => setTimeout(r, 80));
  updateMessage(row.id, whole, 'complete');
  emitter.emit('data', { type: 'message_complete', messageId: row.id, content: whole });
  activeStreams.delete(row.id);
})();

const t0 = Date.now();
const res = await app.request(`/api/messages/${row.id}/stream`);
const text = await res.text();
const ms = Date.now() - t0;
await turn;

const events = text
  .split('\n')
  .filter((l) => l.startsWith('data:'))
  .map((l) => JSON.parse(l.slice(5).trim()));

const out = {
  leg: 'posthoc-multi-event (Q5)',
  emitterRegistered: 'before the observation (top-of-route path)',
  ms,
  count: events.length,
  types: events.map((e: any) => e.type),
  contents: events.map((e: any) => e.content),
  deltasInOrder: events.filter((e: any) => e.type === 'text_delta').map((e: any) => e.content),
  rowAfter: getMessage(row.id)?.status,
  Q5: {
    predicted: 4,
    observed: events.length,
    landed: events.length === 4
      && events.filter((e: any) => e.type === 'text_delta').length === 3
      && events[events.length - 1]?.type === 'message_complete',
  },
  finishedAt: new Date().toISOString(),
};

fs.writeFileSync(path.join(HERE, 'captures', 'posthoc-multi-event.json'), JSON.stringify(out, null, 2));

console.log('');
console.log('unit-561falseorphan — POST-HOC Q5: the reader, graded');
console.log(`   events: ${out.count} ${JSON.stringify(out.types)} in ${out.ms}ms`);
console.log(`   deltas in order: ${JSON.stringify(out.deltasInOrder)}`);
console.log(`   row after: ${out.rowAfter}`);
console.log(`   Q5 predicted 4, observed ${out.count} → ${out.Q5.landed ? 'LANDED' : 'MISS'}`);
console.log('');
process.exit(0);
