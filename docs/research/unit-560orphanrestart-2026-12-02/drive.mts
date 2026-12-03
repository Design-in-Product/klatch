/**
 * unit-560orphanrestart — DRIVER
 *
 * Closes a limit this seat declared itself. `unit-559throwreach` §5 found that
 * no reconciliation of orphaned `streaming` rows exists anywhere in this server
 * and labelled the finding a SOURCE CENSUS under three spellings, explicitly
 * NOT a driven restart. Daedalus's 12-02 STOP memo §5/§9 leaves the item
 * unclaimed with "Blocker: none" and names it the one he would pick next.
 *
 * This drives the restart. Predictions P1–P7 are in PREREG.md, committed at
 * `bcc30005` with this directory holding PREREG.md and nothing else.
 *
 * ## Shape
 *
 *   S1  real server boots on a temp DB, channel created through the real route,
 *       messages read through the real route while empty  (instrument KP)
 *   --  S1 is SIGTERM'd and the port goes quiet: a real process boundary
 *   P   plant.mts, its own process, writes the orphan + the KP row and reads
 *       them back out of the file before it exits     (P2's "before" half)
 *   S2  a FRESH real server boots on the same DB file, and every consequence
 *       arm is driven against it: route read, /stop, SSE on the KP row, SSE on
 *       the orphan                                        (P1,P3,P4,P5,P6)
 *   --  S2 down
 *   S3  a second fresh boot, same DB                                   (P7)
 *
 * No production file is edited or crippled. The two valid-state readings (the
 * empty channel under S1, and the `complete` KP row) are what keep the arms off
 * a constant reader, which is the construction this seat used in 559 to avoid a
 * restore step that has cost it a measurement before.
 *
 * Server lifecycle uses `scripts/lib/probe-server-ownership.mts` rather than a
 * local copy: that module exists because a probe of mine once graded a
 * stranger's process, and re-implementing its readiness check here would be the
 * same mistake one directory over.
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
const PORT = 54560;
const BASE = `http://127.0.0.1:${PORT}`;
const SCRATCH = path.join(REPO, '.testdata', `unit-560-${crypto.randomBytes(4).toString('hex')}`);
const DB = path.join(SCRATCH, 'klatch.db');
fs.mkdirSync(SCRATCH, { recursive: true });

let server: ChildProcess | undefined;
reapOnExit(() => server);

function stopServer(): void {
  if (!server) return;
  try { server.kill('SIGTERM'); } catch { /* already gone */ }
  server = undefined;
}

async function startServer(tag: string): Promise<string> {
  await waitUntilPortIsQuiet(PORT);
  const logPath = path.join(SCRATCH, `server-${tag}.log`);
  const logFd = fs.openSync(logPath, 'a');
  server = spawn('npx', ['tsx', 'src/index.ts'], {
    cwd: path.join(REPO, 'packages/server'),
    env: { ...process.env, KLATCH_DB: DB, PORT: String(PORT) },
    stdio: ['ignore', logFd, logFd],
  });
  await waitUntilOurServerIsUp(server, logPath, PORT);
  return logPath;
}

const j = async (method: string, p: string, body?: unknown) => {
  const r = await fetch(`${BASE}${p}`, {
    method,
    headers: { 'content-type': 'application/json', connection: 'close' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  return { status: r.status, body: (await r.json()) as any };
};

/**
 * Read an SSE endpoint until the stream ends or `capMs` elapses, collecting
 * every `data:` payload. Returns elapsed ms and the parsed events.
 *
 * The cap is 180_000 against a `maxWait` of 120_000 read off
 * `routes/messages.ts:338` this session. A cap BELOW the route's own wait would
 * make P4 unfalsifiable — it would time out here and I would be reading my own
 * cap rather than the route's behaviour.
 */
async function readSSE(p: string, capMs = 180_000): Promise<{ ms: number; events: any[]; capped: boolean }> {
  const t0 = Date.now();
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), capMs);
  const events: any[] = [];
  let capped = false;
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
      // NO early break on the first event. P4 and P6 both claim EXACTLY ONE
      // event, and a loop that stopped at the first one would report `1` no
      // matter how many the route sent — a constant reader dressed as a
      // measurement. The route `return`s after its single `writeSSE`, which
      // closes the stream, so `done` is the honest terminator and a second
      // event would be collected before it arrived.
    }
  } catch (e: any) {
    if (e?.name === 'AbortError') capped = true;
    else throw e;
  } finally {
    clearTimeout(timer);
  }
  return { ms: Date.now() - t0, events, capped };
}

const out: Record<string, unknown> = { port: PORT, db: DB, scratch: SCRATCH };

// Pre-flight: refuse to run if anything is already answering on this port. The
// module this comes from exists because a probe of mine once reported 22/22 on
// a run where its own server never started and a leaked one answered every arm.
await requireAnUnoccupiedPort(PORT, 'unit-560orphanrestart');

// ---------------------------------------------------------------- S1
await startServer('s1');
const mk = await j('POST', '/api/channels', { name: 'unit-560 orphan restart' });
if (mk.status !== 200 && mk.status !== 201) throw new Error(`channel create ${mk.status}: ${JSON.stringify(mk.body)}`);
const channelId = mk.body.id as string;
// INSTRUMENT KP: the read channel answers, and answers EMPTY, before anything
// is planted. A green P1 later cannot be "this route always says streaming".
const emptyRead = await j('GET', `/api/channels/${channelId}/messages`);
out.s1 = { channelId, createStatus: mk.status, emptyReadStatus: emptyRead.status, emptyCount: emptyRead.body.length };
stopServer();
await waitUntilPortIsQuiet(PORT);

// ---------------------------------------------------------------- PLANT
const plantLog = path.join(SCRATCH, 'plant.out');
const plantErr = path.join(SCRATCH, 'plant.err');
await new Promise<void>((resolve, reject) => {
  const fdOut = fs.openSync(plantLog, 'a');
  const fdErr = fs.openSync(plantErr, 'a');
  const p = spawn('npx', ['tsx', path.join(HERE, 'plant.mts'), channelId], {
    cwd: REPO,
    env: { ...process.env, KLATCH_DB: DB },
    stdio: ['ignore', fdOut, fdErr],
  });
  p.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`plant exited ${code} — see ${plantErr}`))));
});
const planted = JSON.parse(fs.readFileSync(plantLog, 'utf8').trim().split('\n').pop()!);
const { orphanId, kpId } = planted;
out.plant = { ...planted, errBytes: fs.statSync(plantErr).size };

// ---------------------------------------------------------------- S2
await startServer('s2');
const afterBoot = await j('GET', `/api/channels/${channelId}/messages`);
const statusOf = (rows: any[], id: string) => rows.find((m) => m.id === id)?.status ?? '(absent)';
const contentOf = (rows: any[], id: string) => rows.find((m) => m.id === id)?.content ?? '(absent)';

const p1 = statusOf(afterBoot.body, orphanId);          // P1 durability
const p6status = statusOf(afterBoot.body, kpId);        // P6 KP status
const stop = await j('POST', `/api/channels/${channelId}/stop`);          // P3
const afterStop = await j('GET', `/api/channels/${channelId}/messages`);
const p3status = statusOf(afterStop.body, orphanId);

const kpSse = await readSSE(`/api/messages/${kpId}/stream`);              // P6 SSE
const orphanSse = await readSSE(`/api/messages/${orphanId}/stream`);      // P4
const afterSse = await j('GET', `/api/channels/${channelId}/messages`);
const p5status = statusOf(afterSse.body, orphanId);                       // P5

out.s2 = {
  p1_orphan_status_after_restart: p1,
  p2_before: planted.beforeRestart.find((m: any) => m.id === orphanId)?.status,
  p2_after: p1,
  p3_stop_body: stop.body,
  p3_orphan_status_after_stop: p3status,
  p4_orphan_sse: { ms: orphanSse.ms, capped: orphanSse.capped, events: orphanSse.events },
  p5_orphan_status_after_sse: p5status,
  p6_kp_status: p6status,
  p6_kp_content: contentOf(afterBoot.body, kpId),
  p6_kp_sse: { ms: kpSse.ms, capped: kpSse.capped, events: kpSse.events },
};
stopServer();
await waitUntilPortIsQuiet(PORT);

// ---------------------------------------------------------------- S3
await startServer('s3');
const third = await j('GET', `/api/channels/${channelId}/messages`);
out.s3 = { p7_orphan_status_after_second_restart: statusOf(third.body, orphanId) };
stopServer();

// ---------------------------------------------------------------- VERDICTS
const v = {
  P1: p1 === 'streaming',
  P2: out.s2 && (out.s2 as any).p2_before === 'streaming' && p1 === 'streaming',
  P3: stop.body?.stopped === 0 && p3status === 'streaming',
  P4:
    orphanSse.events.length === 1 &&
    orphanSse.events[0]?.type === 'message_complete' &&
    orphanSse.events[0]?.content === '' &&
    orphanSse.ms >= 118_000 &&
    orphanSse.ms <= 150_000,
  P5: p5status === 'streaming',
  P6:
    p6status === 'complete' &&
    kpSse.events.length === 1 &&
    kpSse.events[0]?.type === 'message_complete' &&
    kpSse.ms < 5_000,
  P7: (out.s3 as any).p7_orphan_status_after_second_restart === 'streaming',
};
out.verdicts = v;

for (const [k, val] of Object.entries(v)) console.log(`[u560] ${k} ${val ? 'HIT' : 'MISS'}`);
console.log(
  `[u560] orphan: after-restart=${p1} after-stop=${p3status} after-SSE=${p5status} after-2nd-restart=${(out.s3 as any).p7_orphan_status_after_second_restart}`,
);
console.log(`[u560] orphan SSE: ${orphanSse.ms} ms, ${orphanSse.events.length} event(s) ${JSON.stringify(orphanSse.events)}`);
console.log(`[u560] KP  SSE: ${kpSse.ms} ms, ${kpSse.events.length} event(s), status=${p6status}`);
console.log(`[u560] /stop -> ${JSON.stringify(stop.body)}`);

fs.writeFileSync(path.join(HERE, 'captures', 'drive.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`[u560] wrote captures/drive.json`);
