/**
 * unit-562claimedhang — DRIVER
 *
 * Predictions P1–P8 are in PREREG.md, committed at `39433cb3` with this
 * directory holding PREREG.md and nothing else at that commit.
 *
 * ## Shape — ONE server boot, three rows, one variable
 *
 *   server at KLATCH_STREAM_MAX_WAIT_MS=300, ANTHROPIC_BASE_URL pointed at a
 *   local TCP sink that accepts and never answers.
 *
 *     row A  entity 2 of a REAL 2-entity roundtable — `streaming`, no emitter,
 *            CLAIMED by `streamClaudeRoundtable` while entity 1 hangs on the
 *            sink.                                            (P1, P2, P3, P6)
 *     row B  a `streaming` row planted in another channel by another process —
 *            `streaming`, no emitter, UNCLAIMED.                          (P4)
 *     row C  a `complete` row with its own body — the reader's KP.         (P5)
 *
 * A and B differ in exactly one property: whether anything in the server
 * process claims the row. Same server, same route, same 300 ms deadline, same
 * reader, seconds apart. Without B every A reading is consistent with a route
 * that has simply stopped answering.
 *
 * Then the Stop button, against the hung round.                        (P7, P8)
 *
 * No production file is edited or crippled; no API key is needed or used — the
 * sink never answers, so the key is never adjudicated. Server lifecycle uses
 * `scripts/lib/probe-server-ownership.mts` rather than a local copy. The plant
 * is unit-561's `plant-content-row.mts`, re-used rather than re-written: it
 * already plants exactly these two rows (a `streaming` row WITH content and a
 * `complete` KP with a distinct body).
 *
 * Model id is READ off `packages/shared/src/types.ts` (`DEFAULT_MODEL`) rather
 * than typed, and NOT off `GET /api/models` — with the sink in place that route
 * would hang for the SDK's own timeout, which is the very state under test.
 */
import fs from 'fs';
import net from 'net';
import path from 'path';
import crypto from 'crypto';
import { spawn, execFileSync, type ChildProcess } from 'child_process';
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
const PORT = 54562;
const SINK_PORT = 54563;
const BASE = `http://127.0.0.1:${PORT}`;
const SCRATCH = path.join(REPO, '.testdata', `unit-562-${crypto.randomBytes(4).toString('hex')}`);
const DB = path.join(SCRATCH, 'klatch.db');
fs.mkdirSync(SCRATCH, { recursive: true });

let server: ChildProcess | undefined;
reapOnExit(() => server);

function stopServer(): void {
  if (!server) return;
  try { server.kill('SIGTERM'); } catch { /* already gone */ }
  server = undefined;
}

// ── the sink ───────────────────────────────────────────────────────────────
// Accepts, holds, never writes. Sockets are kept referenced so nothing gets
// garbage-collected into a close, which would answer the request with an error
// and make every arm below a different measurement.
const sinkSockets: net.Socket[] = [];
const sink = net.createServer((sock) => {
  sinkSockets.push(sock);
  sock.on('error', () => { /* a client-side abort lands here; not our business */ });
});
const sinkStats = () => ({ connections: sinkSockets.length, bytesWritten: 0 });

async function startSink(): Promise<void> {
  await new Promise<void>((res, rej) => {
    sink.once('error', rej);
    sink.listen(SINK_PORT, '127.0.0.1', () => res());
  });
}

/**
 * `useSink: false` for the setup boot, and this is not a convenience.
 *
 * DRIVE1 failed here, kept in `captures/`: `POST /api/entities` awaits
 * `isValidModel()` (`routes/entities.ts:66`), which asks the API for the model
 * list — so with the sink in place **entity creation itself** hangs, and the
 * first run died after 303 s on undici's 300 s headers timeout having created
 * nothing. The sink has to arrive *after* the cast exists and before the round
 * is sent, which is also the honest shape of the state under test: a stall that
 * begins at the request, not at boot.
 */
async function startServer(tag: string, maxWaitMs: string, useSink: boolean): Promise<void> {
  await waitUntilPortIsQuiet(PORT);
  const logPath = path.join(SCRATCH, `server-${tag}.log`);
  const logFd = fs.openSync(logPath, 'a');
  server = spawn('npx', ['tsx', 'src/index.ts'], {
    cwd: path.join(REPO, 'packages/server'),
    env: {
      ...process.env,
      KLATCH_DB: DB,
      PORT: String(PORT),
      KLATCH_STREAM_MAX_WAIT_MS: maxWaitMs,
      ...(useSink ? { ANTHROPIC_BASE_URL: `http://127.0.0.1:${SINK_PORT}` } : {}),
    },
    stdio: ['ignore', logFd, logFd],
  });
  await waitUntilOurServerIsUp(server, logPath, PORT);
}

const T0 = Date.now();
const step = (s: string) => console.error(`[${String(Date.now() - T0).padStart(6)}ms] ${s}`);

/**
 * 25 s cap on every JSON call. DRIVE1 spent 300 s inside one `fetch` with no
 * sign of which one it was; a cap turns that into a named failure.
 */
const j = async (method: string, p: string, body?: unknown) => {
  step(`${method} ${p}`);
  const r = await fetch(`${BASE}${p}`, {
    method,
    headers: { 'content-type': 'application/json', connection: 'close' },
    signal: AbortSignal.timeout(25_000),
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  return { status: r.status, body: (await r.json()) as any };
};

/**
 * Read an SSE endpoint to its end, collecting EVERY `data:` payload. No early
 * break on the first event — this seat shipped exactly that defect in its own
 * 560 driver and caught it before driving, and three arms here claim "exactly
 * one event". `capped` distinguishes "the route is still holding the connection
 * open" from "the route closed it having sent nothing", which is this unit's
 * registered rival.
 */
async function readSSE(p: string, capMs: number): Promise<{ ms: number; events: any[]; capped: boolean }> {
  step(`SSE  ${p}  (cap ${capMs}ms)`);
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
    }
  } catch (err) {
    capped = (err as Error)?.name === 'AbortError';
    if (!capped) throw err;
  } finally {
    clearTimeout(timer);
  }
  return { ms: Date.now() - t0, events, capped };
}

type Row = { id: string; role: string; status: string; content: string };
const rows = async (channelId: string): Promise<Row[]> =>
  (await j('GET', `/api/channels/${channelId}/messages`)).body.map((m: any) => ({
    id: m.id, role: m.role, status: m.status, content: m.content,
  }));
const rowOf = (all: Row[], id: string) => all.find((r) => r.id === id);

const out: Record<string, any> = {
  startedAt: new Date().toISOString(),
  port: PORT, sinkPort: SINK_PORT, db: DB, model: DEFAULT_MODEL,
};

async function main() {
  await requireAnUnoccupiedPort(PORT, 'unit-562claimedhang');
  await requireAnUnoccupiedPort(SINK_PORT, 'unit-562claimedhang (sink)');
  await startSink();
  await startServer('setup-300', '300', false);

  // ── row B and row C: the unclaimed control and the KP ─────────────────────
  // Planted while the server is up, from another process, into a channel the
  // server never streamed. The server's `activeStreams` has no entry and the
  // registry has no claim, so the row is unclaimed by construction — which is
  // the only property that has to differ from row A.
  const chCtl = await j('POST', '/api/channels', { name: 'u562 control (unclaimed)' });
  const ctlChannel = chCtl.body.id;
  const plantOut = execFileSync(
    'npx',
    ['tsx', path.join(REPO, 'docs/research/unit-561falseorphan-2026-12-03/plant-content-row.mts'), ctlChannel],
    { cwd: REPO, env: { ...process.env, KLATCH_DB: DB }, encoding: 'utf8' }
  );
  const planted = JSON.parse(plantOut.trim().split('\n').filter((l) => l.startsWith('{')).pop()!);

  // ── row A: a real roundtable, entity 1 hanging on the sink ────────────────
  const ents: string[] = [];
  for (const n of ['One', 'Two']) {
    const e = await j('POST', '/api/entities', {
      name: `u562 ${n}`,
      model: DEFAULT_MODEL,
      systemPrompt: 'Answer in exactly one very short sentence.',
    });
    if (e.status !== 200 && e.status !== 201) throw new Error(`entity create failed ${e.status} ${JSON.stringify(e.body)}`);
    ents.push(e.body.id);
  }
  const ch = await j('POST', '/api/channels', {
    name: 'u562 roundtable (claimed)',
    type: 'klatch',
    mode: 'roundtable',
    entityIds: ents,
  });
  if (ch.status !== 200 && ch.status !== 201) throw new Error(`channel create failed ${ch.status} ${JSON.stringify(ch.body)}`);
  const rtChannel = ch.body.id;

  // ── the sink arrives here, between the cast and the round ─────────────────
  // Restart with `ANTHROPIC_BASE_URL` pointed at the sink. Rows, channels and
  // entities are in the DB and survive; `activeStreams`, `activeRoundtables`
  // and the pending-turn registry are all in-memory and start empty, which is
  // what makes the control row below unclaimed by construction.
  stopServer();
  await waitUntilPortIsQuiet(PORT);
  await startServer('sink-300', '300', true);

  const send = await j('POST', `/api/channels/${rtChannel}/messages`, { content: 'Name one colour.' });
  const assistants: any[] = send.body.assistants;
  const a1 = assistants[0].assistantMessageId;
  const a2 = assistants[1].assistantMessageId;

  // Give entity 1 time to reach the sink. 2 s against a 300 ms deadline: by the
  // time the first read below starts, row A's deadline is long gone.
  await new Promise((r) => setTimeout(r, 2000));
  out.P6_sinkAtMark = sinkStats();
  out.rowsAtMark = await rows(rtChannel).then((all) => ({ entity1: rowOf(all, a1), entity2: rowOf(all, a2) }));

  // P1 — the claimed row, observed as the client's EventSource does.
  const v1 = await readSSE(`/api/messages/${a2}/stream`, 20_000);
  const afterV1 = await rows(rtChannel);
  // P2 — a reload-shaped second view.
  const v2 = await readSSE(`/api/messages/${a2}/stream`, 20_000);
  const afterV2 = await rows(rtChannel);

  out.A = {
    channelId: rtChannel, entity1MessageId: a1, entity2MessageId: a2,
    P1_view1: { ms: v1.ms, capped: v1.capped, count: v1.events.length, events: v1.events },
    P2_view2: { ms: v2.ms, capped: v2.capped, count: v2.events.length, events: v2.events },
    P3_rowsAfterView1: { entity1: rowOf(afterV1, a1), entity2: rowOf(afterV1, a2) },
    P3_rowsAfterView2: { entity1: rowOf(afterV2, a1), entity2: rowOf(afterV2, a2) },
  };

  // P4 — the unclaimed control, same server, same route, same deadline.
  const bv = await readSSE(`/api/messages/${planted.plantedId}/stream`, 20_000);
  const ctlAfter = await rows(ctlChannel);
  // P5 — the KP.
  const kv = await readSSE(`/api/messages/${planted.kpId}/stream`, 20_000);

  out.B = {
    channelId: ctlChannel, plantedId: planted.plantedId, plantedText: planted.plantedText,
    P4_view: { ms: bv.ms, capped: bv.capped, count: bv.events.length, events: bv.events },
    P4_rowAfterView: rowOf(ctlAfter, planted.plantedId),
    P5_kpView: { ms: kv.ms, capped: kv.capped, count: kv.events.length, events: kv.events },
  };

  // P7 — the Stop button, while the round still hangs.
  const sinkBeforeStop = sinkStats();
  const stop = await j('POST', `/api/channels/${rtChannel}/stop`, {});
  const afterStop = await rows(rtChannel);
  // P8 — observe the claimed row again, after the stop.
  const v3 = await readSSE(`/api/messages/${a2}/stream`, 20_000);
  const afterV3 = await rows(rtChannel);
  await new Promise((r) => setTimeout(r, 1500));
  const settled = await rows(rtChannel);

  out.stop = {
    sinkBeforeStop,
    P7_response: { status: stop.status, body: stop.body },
    P7_rowsAfterStop: { entity1: rowOf(afterStop, a1), entity2: rowOf(afterStop, a2) },
    P8_view3: { ms: v3.ms, capped: v3.capped, count: v3.events.length, events: v3.events },
    P8_rowsAfterView3: { entity1: rowOf(afterV3, a1), entity2: rowOf(afterV3, a2) },
    rowsSettled1500msLater: { entity1: rowOf(settled, a1), entity2: rowOf(settled, a2) },
    sinkAfter: sinkStats(),
  };

  // Reader liveness, derived from the arms above rather than asserted: if no
  // read anywhere carried an event, nothing above is a reading.
  out.readerLiveness = {
    maxEventsInOneRead: Math.max(
      out.A.P1_view1.count, out.A.P2_view2.count,
      out.B.P4_view.count, out.B.P5_kpView.count, out.stop.P8_view3.count,
    ),
    distinctBodies: [
      out.B.P4_view.events[0]?.content, out.B.P5_kpView.events[0]?.content,
    ],
  };

  out.finishedAt = new Date().toISOString();
  fs.mkdirSync(path.join(HERE, 'captures'), { recursive: true });
  fs.writeFileSync(path.join(HERE, 'captures', 'drive.json'), JSON.stringify(out, null, 2));

  const l = (s: string) => console.log(s);
  l('');
  l('unit-562claimedhang — DRIVE');
  l(`model (read off shared/types.ts): ${DEFAULT_MODEL}   sink: 127.0.0.1:${SINK_PORT}`);
  l('');
  l(`P6 sink connections at mark: ${out.P6_sinkAtMark.connections}`);
  l(`   rows at mark: entity1 status=${out.rowsAtMark.entity1?.status} len=${out.rowsAtMark.entity1?.content.length}  entity2 status=${out.rowsAtMark.entity2?.status} len=${out.rowsAtMark.entity2?.content.length}`);
  l(`P1 CLAIMED row, view1: ${out.A.P1_view1.count} event(s) capped=${out.A.P1_view1.capped} in ${out.A.P1_view1.ms}ms  types=${JSON.stringify(out.A.P1_view1.events.map((e: any) => e.type))}`);
  l(`P2 CLAIMED row, view2: ${out.A.P2_view2.count} event(s) capped=${out.A.P2_view2.capped} in ${out.A.P2_view2.ms}ms`);
  l(`P3 rows after both views: entity1 status=${out.A.P3_rowsAfterView2.entity1?.status} len=${out.A.P3_rowsAfterView2.entity1?.content.length}  entity2 status=${out.A.P3_rowsAfterView2.entity2?.status} len=${out.A.P3_rowsAfterView2.entity2?.content.length}`);
  l('');
  l(`P4 UNCLAIMED row, same server: ${out.B.P4_view.count} event(s) type=${out.B.P4_view.events[0]?.type} capped=${out.B.P4_view.capped} in ${out.B.P4_view.ms}ms`);
  l(`   content: ${JSON.stringify(String(out.B.P4_view.events[0]?.content ?? '').slice(0, 90))}`);
  l(`   row after view: status=${out.B.P4_rowAfterView?.status} content=${JSON.stringify(String(out.B.P4_rowAfterView?.content ?? '').slice(0, 90))}`);
  l(`P5 KP (complete row): ${out.B.P5_kpView.count} event(s) type=${out.B.P5_kpView.events[0]?.type} in ${out.B.P5_kpView.ms}ms content=${JSON.stringify(String(out.B.P5_kpView.events[0]?.content ?? '').slice(0, 60))}`);
  l('');
  l(`P7 stop: HTTP ${out.stop.P7_response.status} ${JSON.stringify(out.stop.P7_response.body)}`);
  l(`   rows after stop: entity1 status=${out.stop.P7_rowsAfterStop.entity1?.status} len=${out.stop.P7_rowsAfterStop.entity1?.content.length}  entity2 status=${out.stop.P7_rowsAfterStop.entity2?.status} len=${out.stop.P7_rowsAfterStop.entity2?.content.length}`);
  l(`P8 view3 after stop: ${out.stop.P8_view3.count} event(s) type=${out.stop.P8_view3.events[0]?.type} capped=${out.stop.P8_view3.capped} in ${out.stop.P8_view3.ms}ms content=${JSON.stringify(String(out.stop.P8_view3.events[0]?.content ?? ''))}`);
  l(`   settled 1500ms later: entity1 status=${out.stop.rowsSettled1500msLater.entity1?.status} entity2 status=${out.stop.rowsSettled1500msLater.entity2?.status}`);
  l('');
  l(`reader: max events in one read = ${out.readerLiveness.maxEventsInOneRead}`);
  l(`capture: ${path.join(HERE, 'captures', 'drive.json')}`);
}

main()
  .then(() => { stopServer(); sink.close(); process.exit(0); })
  .catch((err) => { console.error(err); stopServer(); sink.close(); process.exit(1); });
