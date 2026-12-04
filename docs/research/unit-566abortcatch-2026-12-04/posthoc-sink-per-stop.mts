/**
 * unit-566abortcatch — ADDENDUM A1–A4: the extra sink connection per Stop.
 *
 * Predictions and the registered wrong-outcome clause are in ADDENDUM-PREREG.md,
 * committed at `b906541a` with **no driver in this directory at that commit**
 * (`git ls-tree` checked: PREREG, ADDENDUM-PREREG, RESULTS, captures, drive.mts).
 *
 * One server, one hung 2-entity roundtable, one Stop, and the sink's own
 * accepted-socket count read immediately either side of it. No second server, no
 * sweep, no plant: the question is about the Stop alone, on the ordinary path.
 *
 * Measures count and timing only. The sink accepts and never reads a byte, so
 * nothing here identifies what the extra connection carries.
 */
import fs from 'fs';
import net from 'net';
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
import { DEFAULT_MODEL } from '../../../packages/shared/src/types.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const PORT_A = 54674;
const SINK_PORT = 54675;
const A = `http://127.0.0.1:${PORT_A}`;
const SCRATCH = path.join(REPO, '.testdata', `unit-566b-${crypto.randomBytes(4).toString('hex')}`);
const DB = path.join(SCRATCH, 'klatch.db');
fs.mkdirSync(SCRATCH, { recursive: true });

let serverA: ChildProcess | undefined;
reapOnExit(() => serverA);

const T0 = Date.now();
const step = (s: string) => console.error(`[${String(Date.now() - T0).padStart(6)}ms] ${s}`);

const sinkSockets: net.Socket[] = [];
const sinkAcceptedAt: number[] = [];
const sink = net.createServer((sock) => {
  sinkSockets.push(sock);
  sinkAcceptedAt.push(Date.now() - T0);
  sock.on('error', () => { /* a client-side abort lands here */ });
});
const count = () => sinkSockets.length;

async function startA(tag: string, useSink: boolean): Promise<void> {
  await waitUntilPortIsQuiet(PORT_A);
  const logPath = path.join(SCRATCH, `A-${tag}.log`);
  const logFd = fs.openSync(logPath, 'a');
  serverA = spawn('npx', ['tsx', 'src/index.ts'], {
    cwd: path.join(REPO, 'packages/server'),
    env: {
      ...process.env,
      KLATCH_DB: DB,
      PORT: String(PORT_A),
      KLATCH_STREAM_MAX_WAIT_MS: '300',
      ...(useSink ? { ANTHROPIC_BASE_URL: `http://127.0.0.1:${SINK_PORT}` } : {}),
    },
    stdio: ['ignore', logFd, logFd],
  });
  await waitUntilOurServerIsUp(serverA, logPath, PORT_A);
  return;
}

const j = async (method: string, p: string, body?: unknown) => {
  step(`${method} ${p}`);
  const r = await fetch(`${A}${p}`, {
    method,
    headers: { 'content-type': 'application/json', connection: 'close' },
    signal: AbortSignal.timeout(25_000),
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  return { status: r.status, body: (await r.json()) as any };
};

type Row = { id: string; status: string; content: string };
const rows = async (channelId: string): Promise<Row[]> =>
  (await j('GET', `/api/channels/${channelId}/messages`)).body.map((m: any) => ({
    id: m.id, status: m.status, content: m.content,
  }));
const brief = (all: Row[], id: string) => {
  const r = all.find((x) => x.id === id);
  return r && { status: r.status, len: r.content.length };
};

const out: Record<string, any> = {
  startedAt: new Date().toISOString(),
  subjectTree: '',
  portA: PORT_A, sinkPort: SINK_PORT, db: DB, model: DEFAULT_MODEL,
};

async function main() {
  await requireAnUnoccupiedPort(PORT_A, 'unit-566 addendum (A)');
  await requireAnUnoccupiedPort(SINK_PORT, 'unit-566 addendum (sink)');
  await new Promise<void>((res, rej) => { sink.once('error', rej); sink.listen(SINK_PORT, '127.0.0.1', () => res()); });

  await startA('setup', false);
  const ents: string[] = [];
  for (const n of ['One', 'Two']) {
    const e = await j('POST', '/api/entities', {
      name: `u566b ${n}`, model: DEFAULT_MODEL, systemPrompt: 'Answer in exactly one very short sentence.',
    });
    if (e.status !== 200 && e.status !== 201) throw new Error(`entity create failed ${e.status}`);
    ents.push(e.body.id);
  }
  const ch = await j('POST', '/api/channels', { name: 'u566b rt (one Stop)', type: 'klatch', mode: 'roundtable', entityIds: ents });
  const rt = ch.body.id as string;

  if (serverA) { serverA.kill('SIGTERM'); serverA = undefined; }
  await waitUntilPortIsQuiet(PORT_A);
  await startA('sink', true);

  const send = await j('POST', `/api/channels/${rt}/messages`, { content: 'Name one colour.' });
  const a1 = send.body.assistants[0].assistantMessageId;
  const a2 = send.body.assistants[1].assistantMessageId;
  await new Promise((r) => setTimeout(r, 2500));

  const atMark = await rows(rt);
  out.A1 = {
    connectionsBeforeStop: count(),
    acceptedAtMs: [...sinkAcceptedAt],
    entity1: brief(atMark, a1), entity2: brief(atMark, a2),
  };

  const stop = await j('POST', `/api/channels/${rt}/stop`, {});
  const tStop = Date.now() - T0;
  await new Promise((r) => setTimeout(r, 400));
  const at400 = await rows(rt);
  out.A2 = {
    stopResponse: { status: stop.status, body: stop.body },
    stopAtMs: tStop,
    connectionsAt400ms: count(),
    acceptedAtMs: [...sinkAcceptedAt],
    entity1: brief(at400, a1), entity2: brief(at400, a2),
  };

  await new Promise((r) => setTimeout(r, 4600));
  const at5000 = await rows(rt);
  out.A3 = { connectionsAt5000ms: count(), acceptedAtMs: [...sinkAcceptedAt] };
  out.A4 = { entity1: brief(at5000, a1), entity2: brief(at5000, a2) };
  out.deltas = {
    beforeStop: out.A1.connectionsBeforeStop,
    at400: out.A2.connectionsAt400ms,
    at5000: out.A3.connectionsAt5000ms,
    acceptedAfterStopAtMs: sinkAcceptedAt.filter((t) => t >= tStop),
  };

  out.ids = { rt, a1, a2 };
  out.finishedAt = new Date().toISOString();
  fs.mkdirSync(path.join(HERE, 'captures'), { recursive: true });
  fs.writeFileSync(path.join(HERE, 'captures', 'posthoc-sink-per-stop.json'), JSON.stringify(out, null, 2));
  for (const f of fs.readdirSync(SCRATCH)) {
    if (f.endsWith('.log')) fs.copyFileSync(path.join(SCRATCH, f), path.join(HERE, 'captures', `addendum-${f}`));
  }

  const l = (s: string) => console.log(s);
  l('');
  l('unit-566abortcatch — ADDENDUM A1–A4   (one server, one hung round, one Stop)');
  l(`A1 before the Stop: connections=${out.A1.connectionsBeforeStop}  accepted at ${JSON.stringify(out.A1.acceptedAtMs)}ms`);
  l(`   entity1 ${JSON.stringify(out.A1.entity1)}  entity2 ${JSON.stringify(out.A1.entity2)}`);
  l(`   Stop: HTTP ${out.A2.stopResponse.status} ${JSON.stringify(out.A2.stopResponse.body)} at ${out.A2.stopAtMs}ms`);
  l(`A2 +400ms:  connections=${out.A2.connectionsAt400ms}  entity1 ${JSON.stringify(out.A2.entity1)}  entity2 ${JSON.stringify(out.A2.entity2)}`);
  l(`A3 +5000ms: connections=${out.A3.connectionsAt5000ms}  accepted at ${JSON.stringify(out.A3.acceptedAtMs)}ms`);
  l(`A4 +5000ms: entity1 ${JSON.stringify(out.A4.entity1)}  entity2 ${JSON.stringify(out.A4.entity2)}`);
  l(`   connections accepted AT OR AFTER the Stop: ${JSON.stringify(out.deltas.acceptedAfterStopAtMs)}ms`);
  l('');
  l(`capture: ${path.join(HERE, 'captures', 'posthoc-sink-per-stop.json')}`);
}

main()
  .then(() => { if (serverA) serverA.kill('SIGTERM'); sink.close(); process.exit(0); })
  .catch((err) => { console.error(err); if (serverA) serverA.kill('SIGTERM'); sink.close(); process.exit(1); });
