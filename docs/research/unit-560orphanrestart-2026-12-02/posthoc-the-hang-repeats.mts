/**
 * unit-560orphanrestart — POST-HOC, and labelled as such
 *
 * NOT REGISTERED IN PREREG.md. Written after DRIVE1 resolved, and it exists
 * because P5 (`the row is still streaming after the SSE view`) *implies* that a
 * second view hangs again but does not drive it. "Implies" is where this seat
 * has been wrong before, so the implication gets a measurement.
 *
 * It is deliberately CHEAP rather than complete: it asserts only that a second
 * SSE view on the same orphan has NOT returned within 10 s. That is enough to
 * refute self-healing — the finished branch at `routes/messages.ts:311` returns
 * in 3 ms when it is taken, measured as P6 in DRIVE1 — without spending a
 * second 120 s to re-watch a timeout DRIVE1 already timed.
 *
 * So the claim this file supports is "the second view hangs too", NOT "the
 * second view also takes exactly 120,008 ms". The stronger claim is not driven
 * and is not made.
 */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { spawn, type ChildProcess } from 'child_process';
import { fileURLToPath } from 'url';
import {
  requireAnUnoccupiedPort,
  waitUntilPortIsQuiet,
  waitUntilOurServerIsUp,
  reapOnExit,
} from '../../../scripts/lib/probe-server-ownership.mts';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const PORT = 54561;
const BASE = `http://127.0.0.1:${PORT}`;
const SCRATCH = path.join(REPO, '.testdata', `unit-560-posthoc-${crypto.randomBytes(4).toString('hex')}`);
const DB = path.join(SCRATCH, 'klatch.db');
fs.mkdirSync(SCRATCH, { recursive: true });

let server: ChildProcess | undefined;
reapOnExit(() => server);
const stop = () => { if (server) { try { server.kill('SIGTERM'); } catch { /* gone */ } server = undefined; } };

async function start(tag: string): Promise<void> {
  await waitUntilPortIsQuiet(PORT);
  const logPath = path.join(SCRATCH, `server-${tag}.log`);
  const fd = fs.openSync(logPath, 'a');
  server = spawn('npx', ['tsx', 'src/index.ts'], {
    cwd: path.join(REPO, 'packages/server'),
    env: { ...process.env, KLATCH_DB: DB, PORT: String(PORT) },
    stdio: ['ignore', fd, fd],
  });
  await waitUntilOurServerIsUp(server, logPath, PORT);
}

const j = async (method: string, p: string, body?: unknown) => {
  const r = await fetch(`${BASE}${p}`, {
    method,
    headers: { 'content-type': 'application/json', connection: 'close' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  return { status: r.status, body: (await r.json()) as any };
};

/** Does this SSE endpoint deliver an event within `ms`? */
async function returnsWithin(p: string, ms: number): Promise<{ returned: boolean; ms: number; events: any[] }> {
  const t0 = Date.now();
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), ms);
  const events: any[] = [];
  try {
    const r = await fetch(`${BASE}${p}`, { headers: { connection: 'close' }, signal: ac.signal });
    const reader = r.body!.getReader();
    const dec = new TextDecoder();
    let buf = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let nl: number;
      while ((nl = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, nl).trim();
        buf = buf.slice(nl + 1);
        if (line.startsWith('data:')) events.push(JSON.parse(line.slice(5).trim()));
      }
    }
  } catch (e: any) {
    if (e?.name !== 'AbortError') throw e;
  } finally {
    clearTimeout(timer);
  }
  return { returned: events.length > 0, ms: Date.now() - t0, events };
}

await requireAnUnoccupiedPort(PORT, 'unit-560 posthoc');
await start('p1');
const mk = await j('POST', '/api/channels', { name: 'unit-560 posthoc' });
const channelId = mk.body.id as string;
stop();
await waitUntilPortIsQuiet(PORT);

// Plant, in its own process, exactly as DRIVE1 did.
const plantOut = path.join(SCRATCH, 'plant.out');
await new Promise<void>((resolve, reject) => {
  const fd = fs.openSync(plantOut, 'a');
  const fe = fs.openSync(path.join(SCRATCH, 'plant.err'), 'a');
  const p = spawn('npx', ['tsx', path.join(HERE, 'plant.mts'), channelId], {
    cwd: REPO, env: { ...process.env, KLATCH_DB: DB }, stdio: ['ignore', fd, fe],
  });
  p.on('exit', (c) => (c === 0 ? resolve() : reject(new Error(`plant exited ${c}`))));
});
const { orphanId, kpId } = JSON.parse(fs.readFileSync(plantOut, 'utf8').trim().split('\n').pop()!);

await start('p2');
// The KP first, and at the SAME 10 s budget: this is what stops "did not return
// in 10 s" from being a statement about my own cap or a slow boot. One of these
// two rows returns inside the budget and the other does not, in the same server,
// seconds apart.
const kp = await returnsWithin(`/api/messages/${kpId}/stream`, 10_000);
const first = await returnsWithin(`/api/messages/${orphanId}/stream`, 10_000);
const second = await returnsWithin(`/api/messages/${orphanId}/stream`, 10_000);
const row = await j('GET', `/api/channels/${channelId}/messages`);
const statusNow = row.body.find((m: any) => m.id === orphanId)?.status;
stop();

const result = {
  kp_returned_within_10s: kp.returned,
  kp_ms: kp.ms,
  orphan_first_view_returned_within_10s: first.returned,
  orphan_second_view_returned_within_10s: second.returned,
  orphan_status_after_two_views: statusNow,
  verdict_hang_repeats:
    kp.returned === true && first.returned === false && second.returned === false && statusNow === 'streaming',
};
console.log(`[u560-posthoc] ${JSON.stringify(result)}`);
console.log(
  `[u560-posthoc] HANG REPEATS: ${result.verdict_hang_repeats ? 'YES' : 'NO'} — KP returned in ${kp.ms} ms, orphan views 1 and 2 both silent at 10 s, row ${statusNow}`,
);
fs.writeFileSync(path.join(HERE, 'captures', 'posthoc-hang-repeats.json'), JSON.stringify(result, null, 2) + '\n');
