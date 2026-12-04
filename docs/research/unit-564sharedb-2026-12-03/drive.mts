/**
 * unit-564sharedb — DRIVER
 *
 * Predictions P1–P10 (with foils P4, P7a) are in PREREG.md, committed at
 * `06831025` with this directory holding PREREG.md and nothing else at that
 * commit.
 *
 * ## Shape — ONE database file, TWO servers, one variable between the two
 * second boots
 *
 *   server A (54564)   KLATCH_DB=<scratch>/klatch.db, ANTHROPIC_BASE_URL at a
 *                      TCP sink that accepts and never writes.
 *       rt1  a real 2-entity roundtable, round sent, entity 1 hanging inside
 *            its request → two LIVE `streaming` rows, both claimed in this
 *            process.                                    (P2, P5, P6, P7, P8, P9)
 *       rt2  a second identical roundtable, also hung, STOPPED before any
 *            second server exists.                                      (P7a)
 *       ctl  a planted unclaimed `streaming` row + a `complete` KP, written by
 *            another process into a channel A never streamed.            (P1)
 *
 *   server C (54566)   same KLATCH_DB, KLATCH_BOOT_SWEEP=0     → the foil  (P4)
 *   server B (54566)   same KLATCH_DB, lever unset (shipped default) (P1,P2,P3)
 *
 * C and B differ in exactly one environment variable. Without C, "the rows went
 * to `error`" is consistent with any second process touching the file at all.
 *
 * No production file is edited or crippled; no API key is adjudicated, because
 * the sink never answers. Lifecycle from `scripts/lib/probe-server-ownership.mts`;
 * the plant is unit-561's `plant-content-row.mts`; the explanation string is
 * IMPORTED from `db/boot-sweep.ts` rather than typed, so a drift between the
 * product's sentence and this reader's cannot pass as a HIT.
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
import { INTERRUPTED_EXPLANATION } from '../../../packages/server/src/db/boot-sweep.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const PORT_A = 54564;
const SINK_PORT = 54565;
const PORT_2 = 54566;
const A = `http://127.0.0.1:${PORT_A}`;
const SCRATCH = path.join(REPO, '.testdata', `unit-564-${crypto.randomBytes(4).toString('hex')}`);
const DB = path.join(SCRATCH, 'klatch.db');
fs.mkdirSync(SCRATCH, { recursive: true });

let serverA: ChildProcess | undefined;
let server2: ChildProcess | undefined;
reapOnExit(() => serverA);
reapOnExit(() => server2);

const T0 = Date.now();
const step = (s: string) => console.error(`[${String(Date.now() - T0).padStart(6)}ms] ${s}`);

// ── the sink (unit-562's, unchanged) ────────────────────────────────────────
const sinkSockets: net.Socket[] = [];
const sink = net.createServer((sock) => {
  sinkSockets.push(sock);
  sock.on('error', () => { /* a client-side abort lands here */ });
});
const sinkStats = () => ({ connections: sinkSockets.length });

async function startSink(): Promise<void> {
  await new Promise<void>((res, rej) => {
    sink.once('error', rej);
    sink.listen(SINK_PORT, '127.0.0.1', () => res());
  });
}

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
}

/**
 * The second server, on the SAME database file as A, which is still up.
 *
 * `lever` is the only thing that differs between the C arm and the B arm. No
 * sink here on purpose: this process must not be able to send a round, and it
 * never gets the chance — the sweep runs before `serve()`.
 */
async function startSecond(tag: string, lever: string | undefined): Promise<string> {
  await waitUntilPortIsQuiet(PORT_2);
  const logPath = path.join(SCRATCH, `second-${tag}.log`);
  const logFd = fs.openSync(logPath, 'a');
  const env: Record<string, string> = {
    ...(process.env as Record<string, string>),
    KLATCH_DB: DB,
    PORT: String(PORT_2),
  };
  if (lever === undefined) delete env.KLATCH_BOOT_SWEEP; else env.KLATCH_BOOT_SWEEP = lever;
  server2 = spawn('npx', ['tsx', 'src/index.ts'], {
    cwd: path.join(REPO, 'packages/server'),
    env,
    stdio: ['ignore', logFd, logFd],
  });
  await waitUntilOurServerIsUp(server2, logPath, PORT_2);
  return logPath;
}

async function stopSecond(): Promise<void> {
  if (!server2) return;
  try { server2.kill('SIGTERM'); } catch { /* already gone */ }
  server2 = undefined;
  await waitUntilPortIsQuiet(PORT_2);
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

/** Read an SSE endpoint to its end, collecting EVERY `data:` payload. */
async function readSSE(p: string, capMs: number): Promise<{ ms: number; events: any[]; capped: boolean }> {
  step(`SSE  ${p}  (cap ${capMs}ms)`);
  const t0 = Date.now();
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), capMs);
  const events: any[] = [];
  let capped = false;
  try {
    const r = await fetch(`${A}${p}`, { headers: { connection: 'close' }, signal: ac.signal });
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
const brief = (r: Row | undefined) => r && ({ status: r.status, len: r.content.length, isExplanation: r.content === INTERRUPTED_EXPLANATION, head: r.content.slice(0, 60) });

/** A `Marked N …` line out of a server's own log file, or null. */
const markedLine = (logPath: string): string | null =>
  fs.readFileSync(logPath, 'utf8').split('\n').find((l) => l.startsWith('Marked ')) ?? null;

const out: Record<string, any> = {
  startedAt: new Date().toISOString(),
  portA: PORT_A, portSecond: PORT_2, sinkPort: SINK_PORT, db: DB, model: DEFAULT_MODEL,
  explanationUnderTest: INTERRUPTED_EXPLANATION,
};

/** A 2-entity roundtable channel, created but not yet sent to. */
async function roundtable(name: string, entityIds: string[]): Promise<string> {
  const ch = await j('POST', '/api/channels', { name, type: 'klatch', mode: 'roundtable', entityIds });
  if (ch.status !== 200 && ch.status !== 201) throw new Error(`channel create failed ${ch.status} ${JSON.stringify(ch.body)}`);
  return ch.body.id as string;
}

async function main() {
  await requireAnUnoccupiedPort(PORT_A, 'unit-564sharedb (A)');
  await requireAnUnoccupiedPort(PORT_2, 'unit-564sharedb (second server)');
  await requireAnUnoccupiedPort(SINK_PORT, 'unit-564sharedb (sink)');
  await startSink();

  // ── setup boot: no sink, so entity creation can reach the API ─────────────
  await startA('setup', false);

  const ctlCh = (await j('POST', '/api/channels', { name: 'u564 control (unclaimed orphan)' })).body.id;
  const plantOut = execFileSync(
    'npx',
    ['tsx', path.join(REPO, 'docs/research/unit-561falseorphan-2026-12-03/plant-content-row.mts'), ctlCh],
    { cwd: REPO, env: { ...process.env, KLATCH_DB: DB }, encoding: 'utf8' }
  );
  const planted = JSON.parse(plantOut.trim().split('\n').filter((l) => l.startsWith('{')).pop()!);

  const ents: string[] = [];
  for (const n of ['One', 'Two']) {
    const e = await j('POST', '/api/entities', {
      name: `u564 ${n}`, model: DEFAULT_MODEL,
      systemPrompt: 'Answer in exactly one very short sentence.',
    });
    if (e.status !== 200 && e.status !== 201) throw new Error(`entity create failed ${e.status} ${JSON.stringify(e.body)}`);
    ents.push(e.body.id);
  }
  const rt1 = await roundtable('u564 rt1 (live, swept)', ents);
  const rt2 = await roundtable('u564 rt2 (live, stopped BEFORE any second boot)', ents);

  // ── the sink arrives between the cast and the rounds ──────────────────────
  if (serverA) { serverA.kill('SIGTERM'); serverA = undefined; }
  await waitUntilPortIsQuiet(PORT_A);
  await startA('sink', true);

  const send1 = await j('POST', `/api/channels/${rt1}/messages`, { content: 'Name one colour.' });
  const r1a1 = send1.body.assistants[0].assistantMessageId;
  const r1a2 = send1.body.assistants[1].assistantMessageId;
  const send2 = await j('POST', `/api/channels/${rt2}/messages`, { content: 'Name one colour.' });
  const r2a1 = send2.body.assistants[0].assistantMessageId;
  const r2a2 = send2.body.assistants[1].assistantMessageId;

  // Both rounds need to have reached the sink before anything else happens.
  await new Promise((r) => setTimeout(r, 2500));
  out.atMark = {
    sink: sinkStats(),
    rt1: { entity1: brief(rowOf(await rows(rt1), r1a1)), entity2: brief(rowOf(await rows(rt1), r1a2)) },
    rt2: { entity1: brief(rowOf(await rows(rt2), r2a1)), entity2: brief(rowOf(await rows(rt2), r2a2)) },
    ctl: { planted: brief(rowOf(await rows(ctlCh), planted.plantedId)), kp: brief(rowOf(await rows(ctlCh), planted.kpId)) },
  };

  // ── P7a — FOIL: the Stop route against rt2, before any second server ──────
  const stop2 = await j('POST', `/api/channels/${rt2}/stop`, {});
  await new Promise((r) => setTimeout(r, 1500));
  out.P7a = {
    response: { status: stop2.status, body: stop2.body },
    rt2RowsAfter: { entity1: brief(rowOf(await rows(rt2), r2a1)), entity2: brief(rowOf(await rows(rt2), r2a2)) },
  };

  // The inventory the second boot is about to meet, read through A, so P3's
  // number is graded against what was actually there and not against a plan.
  const streamingBeforeSecond = [
    ...(await rows(rt1)), ...(await rows(rt2)), ...(await rows(ctlCh)),
  ].filter((r) => r.status === 'streaming');
  out.streamingBeforeSecondBoot = {
    count: streamingBeforeSecond.length,
    ids: streamingBeforeSecond.map((r) => r.id),
    which: streamingBeforeSecond.map((r) => (r.id === r1a1 ? 'rt1-entity1 (LIVE, in-request)' : r.id === r1a2 ? 'rt1-entity2 (LIVE, turn pending)' : r.id === planted.plantedId ? 'ctl-planted (true orphan)' : `other:${r.id}`)),
  };

  // ── P4 — FOIL: second boot with the lever OFF ─────────────────────────────
  const cLog = await startSecond('C-lever-off', '0');
  out.P4 = {
    lever: 'KLATCH_BOOT_SWEEP=0',
    markedLine: markedLine(cLog),
    sinkAfter: sinkStats(),
    rt1: { entity1: brief(rowOf(await rows(rt1), r1a1)), entity2: brief(rowOf(await rows(rt1), r1a2)) },
    ctl: { planted: brief(rowOf(await rows(ctlCh), planted.plantedId)) },
  };
  await stopSecond();

  // ── P1, P2, P3 — the subject: second boot at the shipped default ──────────
  const bLog = await startSecond('B-lever-default', undefined);
  const rt1AfterB = await rows(rt1);
  const ctlAfterB = await rows(ctlCh);
  out.subject = {
    lever: 'unset (shipped default)',
    P3_markedLine: markedLine(bLog),
    P5_sinkAfter: sinkStats(),
    P2_rt1: { entity1: brief(rowOf(rt1AfterB, r1a1)), entity2: brief(rowOf(rt1AfterB, r1a2)) },
    P1_ctl: { planted: brief(rowOf(ctlAfterB, planted.plantedId)), kp: brief(rowOf(ctlAfterB, planted.kpId)) },
    secondServerAlive: server2?.exitCode === null,
  };

  // RIVAL-2 — the same read from the SECOND process, so A's connection cannot
  // be the only witness to what the file says.
  const fromSecond = await fetch(`http://127.0.0.1:${PORT_2}/api/channels/${rt1}/messages`, { headers: { connection: 'close' } })
    .then((r) => r.json() as Promise<any[]>);
  out.subject.RIVAL2_readFromSecondProcess = fromSecond
    .filter((m) => m.id === r1a1 || m.id === r1a2)
    .map((m) => ({ id: m.id, status: m.status, len: (m.content ?? '').length }));

  // ── P6 — what A's own reader sees for a row A is still streaming ──────────
  const v = await readSSE(`/api/messages/${r1a2}/stream`, 20_000);
  out.P6 = {
    ms: v.ms, capped: v.capped, count: v.events.length,
    types: v.events.map((e: any) => e.type),
    firstContentIsExplanation: v.events[0]?.content === INTERRUPTED_EXPLANATION,
    events: v.events,
  };

  // ── P7, P8, P9 — the Stop button after the sweep has been through ─────────
  const stop1 = await j('POST', `/api/channels/${rt1}/stop`, {});
  await new Promise((r) => setTimeout(r, 1000));
  const afterChannelStop = await rows(rt1);
  const byId = await j('POST', `/api/messages/${r1a1}/stop`, {});
  await new Promise((r) => setTimeout(r, 1500));
  const afterById = await rows(rt1);
  out.P7 = { response: { status: stop1.status, body: stop1.body },
             rowsAfter: { entity1: brief(rowOf(afterChannelStop, r1a1)), entity2: brief(rowOf(afterChannelStop, r1a2)) } };
  out.P8 = { response: { status: byId.status, body: byId.body } };
  out.P9 = { rowsAfter: { entity1: brief(rowOf(afterById, r1a1)), entity2: brief(rowOf(afterById, r1a2)) },
             sinkAfter: sinkStats() };

  // ── P10 — nothing lost ────────────────────────────────────────────────────
  out.P10 = {
    counts: { rt1: (await rows(rt1)).length, rt2: (await rows(rt2)).length, ctl: (await rows(ctlCh)).length },
    expected: { rt1: 3, rt2: 3, ctl: 2 },
  };

  out.ids = { rt1, rt2, ctlCh, r1a1, r1a2, r2a1, r2a2, plantedId: planted.plantedId, kpId: planted.kpId };
  out.finishedAt = new Date().toISOString();
  fs.mkdirSync(path.join(HERE, 'captures'), { recursive: true });
  fs.writeFileSync(path.join(HERE, 'captures', 'drive.json'), JSON.stringify(out, null, 2));
  for (const f of fs.readdirSync(SCRATCH)) {
    if (f.endsWith('.log')) fs.copyFileSync(path.join(SCRATCH, f), path.join(HERE, 'captures', f));
  }

  const l = (s: string) => console.log(s);
  l('');
  l('unit-564sharedb — DRIVE   (two servers, one klatch.db)');
  l(`model: ${DEFAULT_MODEL}   db: ${DB}`);
  l('');
  l(`at mark: sink connections=${out.atMark.sink.connections}`);
  l(`  rt1 entity1 ${JSON.stringify(out.atMark.rt1.entity1)}`);
  l(`  rt1 entity2 ${JSON.stringify(out.atMark.rt1.entity2)}`);
  l(`  ctl planted ${JSON.stringify(out.atMark.ctl.planted)}`);
  l('');
  l(`P7a FOIL stop BEFORE any second boot: HTTP ${out.P7a.response.status} ${JSON.stringify(out.P7a.response.body)}`);
  l(`    rt2 rows after: ${JSON.stringify(out.P7a.rt2RowsAfter)}`);
  l(`streaming rows the second boot will meet: ${out.streamingBeforeSecondBoot.count} — ${JSON.stringify(out.streamingBeforeSecondBoot.which)}`);
  l('');
  l(`P4 FOIL lever OFF: markedLine=${JSON.stringify(out.P4.markedLine)}  sink=${out.P4.sinkAfter.connections}`);
  l(`    rt1 entity1 ${JSON.stringify(out.P4.rt1.entity1)}`);
  l(`    rt1 entity2 ${JSON.stringify(out.P4.rt1.entity2)}`);
  l(`    ctl planted ${JSON.stringify(out.P4.ctl.planted)}`);
  l('');
  l(`P3 SUBJECT lever default: markedLine=${JSON.stringify(out.subject.P3_markedLine)}`);
  l(`P2  rt1 entity1 (LIVE, in-request)  ${JSON.stringify(out.subject.P2_rt1.entity1)}`);
  l(`P2  rt1 entity2 (LIVE, turn pending) ${JSON.stringify(out.subject.P2_rt1.entity2)}`);
  l(`P1  ctl planted (true orphan)       ${JSON.stringify(out.subject.P1_ctl.planted)}`);
  l(`P1  ctl KP (complete row)           ${JSON.stringify(out.subject.P1_ctl.kp)}`);
  l(`P5  sink connections after both second boots: ${out.subject.P5_sinkAfter.connections}`);
  l(`RIVAL2 same rows read from the SECOND process: ${JSON.stringify(out.subject.RIVAL2_readFromSecondProcess)}`);
  l('');
  l(`P6 A's reader on a LIVE row the sweep marked: ${out.P6.count} event(s) ${JSON.stringify(out.P6.types)} in ${out.P6.ms}ms capped=${out.P6.capped} explanation=${out.P6.firstContentIsExplanation}`);
  l(`P7 channel stop AFTER the sweep: HTTP ${out.P7.response.status} ${JSON.stringify(out.P7.response.body)}`);
  l(`   rows after: ${JSON.stringify(out.P7.rowsAfter)}`);
  l(`P8 per-message stop by id: HTTP ${out.P8.response.status} ${JSON.stringify(out.P8.response.body)}`);
  l(`P9 rows after that: ${JSON.stringify(out.P9.rowsAfter)}`);
  l(`P10 counts ${JSON.stringify(out.P10.counts)} expected ${JSON.stringify(out.P10.expected)}`);
  l('');
  l(`capture: ${path.join(HERE, 'captures', 'drive.json')}`);
}

main()
  .then(async () => { await stopSecond(); if (serverA) serverA.kill('SIGTERM'); sink.close(); process.exit(0); })
  .catch(async (err) => { console.error(err); try { await stopSecond(); } catch { /* */ } if (serverA) serverA.kill('SIGTERM'); sink.close(); process.exit(1); });
