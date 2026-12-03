/**
 * unit-561falseorphan — POST-HOC: the late emitter
 *
 * Labelled a post-hoc. Predictions Q1–Q4 are in `PREREG-ADDENDUM.md`, committed
 * before this file existed.
 *
 * The main drive's P1–P5 are ungradeable on a `401 invalid x-api-key`. The thing
 * they were trying to reach needs **no model**: only an emitter that appears
 * *after* the route's deadline, which is what entity *i*'s turn is in a
 * roundtable — `streamClaudeRoundtable` awaits each `streamClaudeCore` in turn
 * and `activeStreams.set` is inside it (`client.ts:1280`, `:959`), while the row
 * has read `streaming` since the send transaction committed (`:131`) and the
 * client has been observing since then (`useStreams.ts:56`).
 *
 * One process. The real route — `mountApiRoutes`, the same function `index.ts`
 * calls — over a real SQLite file. No server boot, no SDK, no API key.
 *
 *   Q1  emitter registered at 700 ms, deadline 300 ms  → after
 *   Q2  emitter registered at 120 ms, deadline 300 ms  → before  (known negative)
 *
 * One variable between them: WHEN the emitter arrives.
 *
 * `activeStreams` is imported and written directly. That is the same map
 * `routes/messages.ts:306` reads, and writing it is what the production
 * `streamClaudeCore` does one line into its own stream; no production file is
 * edited. The declared limit in PREREG-ADDENDUM stands: this grades the route's
 * decision rule against a late emitter, not whether an ordinary roundtable
 * crosses 120 s.
 */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { EventEmitter } from 'events';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const SCRATCH = path.join(REPO, '.testdata', `unit-561-posthoc-${crypto.randomBytes(4).toString('hex')}`);
fs.mkdirSync(SCRATCH, { recursive: true });

// Set BEFORE the server modules are imported: `db/index.ts` reads KLATCH_DB out
// of the environment at first `getDb()`, and `resolveStreamMaxWaitMs()` reads
// its own variable per request (which is why the lever works at all).
process.env.KLATCH_DB = path.join(SCRATCH, 'klatch.db');
process.env.KLATCH_STREAM_MAX_WAIT_MS = '300';

const { Hono } = await import('hono');
const { mountApiRoutes } = await import('../../../packages/server/src/routes/mount.js');
const { createChannel, insertMessage, getMessage, updateMessage } =
  await import('../../../packages/server/src/db/queries.js');
const { activeStreams } = await import('../../../packages/server/src/claude/client.js');

const app = mountApiRoutes(new Hono());

/** Read one SSE response to its end, collecting EVERY `data:` payload. */
async function sse(messageId: string): Promise<{ ms: number; events: any[] }> {
  const t0 = Date.now();
  const res = await app.request(`/api/messages/${messageId}/stream`);
  // `app.request` on a streamSSE handler resolves before the handler finishes —
  // Daedalus's own instrument defect, cited rather than re-discovered. The body
  // has to be read to completion for the elapsed figure to mean anything.
  const text = await res.text();
  const events = text
    .split('\n')
    .filter((l) => l.startsWith('data:'))
    .map((l) => JSON.parse(l.slice(5).trim()));
  return { ms: Date.now() - t0, events };
}

/**
 * One arm. A `streaming` row with no emitter; the observer starts; at
 * `registerAtMs` a hand-held emitter is registered and the turn runs for real.
 */
async function arm(tag: string, registerAtMs: number) {
  const channel = createChannel(`u561 posthoc ${tag}`, '');
  const row = insertMessage(channel.id, 'assistant', '', 'streaming', 'claude-opus-5');
  const body = `the real reply for ${tag}, which arrived late`;

  const emitter = new EventEmitter();
  const turn = (async () => {
    await new Promise((r) => setTimeout(r, registerAtMs));
    // What `streamClaudeCore` does when entity i's turn finally begins.
    activeStreams.set(row.id, emitter);
    const statusWhenTurnStarted = getMessage(row.id)?.status;
    await new Promise((r) => setTimeout(r, 60));
    emitter.emit('data', { type: 'text_delta', messageId: row.id, content: body });
    await new Promise((r) => setTimeout(r, 60));
    updateMessage(row.id, body, 'complete');
    emitter.emit('data', { type: 'message_complete', messageId: row.id, content: body });
    activeStreams.delete(row.id);
    return statusWhenTurnStarted;
  })();

  const observed = await sse(row.id);
  const rowAtObservation = getMessage(row.id);
  const statusWhenTurnStarted = await turn;
  // Let the route's own 500 ms emitter-removal poll settle before the final read.
  await new Promise((r) => setTimeout(r, 700));
  const rowAfterTurn = getMessage(row.id);

  return {
    registerAtMs,
    observedMs: observed.ms,
    count: observed.events.length,
    types: observed.events.map((e: any) => e.type),
    firstContent: String(observed.events[0]?.content ?? ''),
    lastContent: String(observed.events[observed.events.length - 1]?.content ?? ''),
    statusWhenTurnStarted,
    rowAtObservation: { status: rowAtObservation?.status, contentLen: rowAtObservation?.content.length },
    rowAfterTurn: { status: rowAfterTurn?.status, content: rowAfterTurn?.content },
    realBody: body,
  };
}

const Q1 = await arm('Q1-late', 700);
const Q2 = await arm('Q2-early', 120);

const out = {
  leg: 'posthoc-late-emitter',
  maxWaitMs: 300,
  Q1,
  Q2,
  Q4: {
    maxCountSeen: Math.max(Q1.count, Q2.count),
    readerSawMoreThanOne: Q1.count > 1 || Q2.count > 1,
  },
  finishedAt: new Date().toISOString(),
};

fs.mkdirSync(path.join(HERE, 'captures'), { recursive: true });
fs.writeFileSync(path.join(HERE, 'captures', 'posthoc-late-emitter.json'), JSON.stringify(out, null, 2));

const l = (s: string) => console.log(s);
l('');
l('unit-561falseorphan — POST-HOC: the late emitter   (maxWait=300ms, no API key, no server boot)');
l('');
for (const [tag, q] of [['Q1 late (700ms)', Q1], ['Q2 early (120ms)', Q2]] as const) {
  l(`${tag}`);
  l(`   observer: ${q.count} event(s) ${JSON.stringify(q.types)} in ${q.observedMs}ms`);
  l(`   first content: ${JSON.stringify(q.firstContent.slice(0, 80))}`);
  l(`   row status when the turn finally started: ${q.statusWhenTurnStarted}`);
  l(`   row at observation: status=${q.rowAtObservation.status} contentLen=${q.rowAtObservation.contentLen}`);
  l(`   row after the turn: status=${q.rowAfterTurn.status} content=${JSON.stringify(String(q.rowAfterTurn.content ?? '').slice(0, 60))}`);
  l('');
}
l(`Q4 reader: max events in one read = ${out.Q4.maxCountSeen}, >1 somewhere = ${out.Q4.readerSawMoreThanOne}`);
l('');
l(`capture: ${path.join(HERE, 'captures', 'posthoc-late-emitter.json')}`);
process.exit(0);
