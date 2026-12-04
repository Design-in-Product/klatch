/**
 * unit-566abortcatch — DRIVER
 *
 * Predictions P1–P7, the attribution-by-value rule and three rivals are in
 * PREREG.md, committed at `0ef97ad7` with this directory holding PREREG.md and
 * nothing else at that commit (`git ls-tree` checked).
 *
 * ## Shape — unit-564's instrument, one tree newer, and the Stop is the subject
 *
 *   server A (54664)  KLATCH_DB=<scratch>/klatch.db, ANTHROPIC_BASE_URL at a TCP
 *                     sink that accepts and never writes a byte.
 *       rt1  a real 2-entity roundtable, sent, entity 1 hanging inside its
 *            request → two LIVE `streaming` rows, both claimed in A.
 *            Stopped AFTER a second server's boot sweep rewrites them. (P1,P3,P4)
 *       rt2  an identical roundtable, also hung, Stopped BEFORE any second
 *            server exists — the in-unit foil.                        (P2,P5)
 *       ctl  a planted unclaimed `streaming` row (75 chars) + a `complete` KP,
 *            in a channel A never streamed.                              (P6)
 *
 *   server B (54666)  same KLATCH_DB, KLATCH_BOOT_SWEEP at the shipped default.
 *
 * No production file is edited or crippled. No API key is adjudicated, because
 * the sink never answers. Lifecycle from `scripts/lib/probe-server-ownership.mts`;
 * the plant is unit-561's `plant-content-row.mts`; `INTERRUPTED_EXPLANATION` is
 * IMPORTED from `db/boot-sweep.ts` rather than typed.
 *
 * Ports are 100 above unit-564's so a stray server from that unit cannot be
 * mistaken for one of these.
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
const PORT_A = 54664;
const SINK_PORT = 54665;
const PORT_2 = 54666;
const A = `http://127.0.0.1:${PORT_A}`;
const SCRATCH = path.join(REPO, '.testdata', `unit-566-${crypto.randomBytes(4).toString('hex')}`);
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

/** The second server, on the SAME database file as A, which is still up. */
async function startSecond(tag: string): Promise<string> {
  await waitUntilPortIsQuiet(PORT_2);
  const logPath = path.join(SCRATCH, `second-${tag}.log`);
  const logFd = fs.openSync(logPath, 'a');
  const env: Record<string, string> = {
    ...(process.env as Record<string, string>),
    KLATCH_DB: DB,
    PORT: String(PORT_2),
  };
  delete env.KLATCH_BOOT_SWEEP; // the shipped default, explicitly not set
  server2 = spawn('npx', ['tsx', 'src/index.ts'], {
    cwd: path.join(REPO, 'packages/server'),
    env,
    stdio: ['ignore', logFd, logFd],
  });
  await waitUntilOurServerIsUp(server2, logPath, PORT_2);
  return logPath;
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

type Row = { id: string; role: string; status: string; content: string };
const rows = async (channelId: string): Promise<Row[]> =>
  (await j('GET', `/api/channels/${channelId}/messages`)).body.map((m: any) => ({
    id: m.id, role: m.role, status: m.status, content: m.content,
  }));
const rowOf = (all: Row[], id: string) => all.find((r) => r.id === id);
const brief = (r: Row | undefined) => r && ({
  status: r.status,
  len: r.content.length,
  isExplanation: r.content === INTERRUPTED_EXPLANATION,
  head: r.content.slice(0, 60),
});

/** A `Marked N …` line out of a server's own log file, or null. */
const markedLine = (logPath: string): string | null =>
  fs.readFileSync(logPath, 'utf8').split('\n').find((l) => l.startsWith('Marked ')) ?? null;

const out: Record<string, any> = {
  startedAt: new Date().toISOString(),
  subjectTree: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: REPO, encoding: 'utf8' }).trim(),
  productDiffAgainstHead: execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/', 'scripts/'], { cwd: REPO, encoding: 'utf8' }),
  portA: PORT_A, portSecond: PORT_2, sinkPort: SINK_PORT, db: DB, model: DEFAULT_MODEL,
  explanationUnderTest: INTERRUPTED_EXPLANATION,
  explanationLength: INTERRUPTED_EXPLANATION.length,
};

async function roundtable(name: string, entityIds: string[]): Promise<string> {
  const ch = await j('POST', '/api/channels', { name, type: 'klatch', mode: 'roundtable', entityIds });
  if (ch.status !== 200 && ch.status !== 201) throw new Error(`channel create failed ${ch.status} ${JSON.stringify(ch.body)}`);
  return ch.body.id as string;
}

async function main() {
  await requireAnUnoccupiedPort(PORT_A, 'unit-566abortcatch (A)');
  await requireAnUnoccupiedPort(PORT_2, 'unit-566abortcatch (second server)');
  await requireAnUnoccupiedPort(SINK_PORT, 'unit-566abortcatch (sink)');
  await startSink();

  // ── setup boot: no sink, so entity creation can reach the API ─────────────
  await startA('setup', false);

  const ctlCh = (await j('POST', '/api/channels', { name: 'u566 control (unclaimed orphan)' })).body.id;
  const plantOut = execFileSync(
    'npx',
    ['tsx', path.join(REPO, 'docs/research/unit-561falseorphan-2026-12-03/plant-content-row.mts'), ctlCh],
    { cwd: REPO, env: { ...process.env, KLATCH_DB: DB }, encoding: 'utf8' }
  );
  const planted = JSON.parse(plantOut.trim().split('\n').filter((l) => l.startsWith('{')).pop()!);

  const ents: string[] = [];
  for (const n of ['One', 'Two']) {
    const e = await j('POST', '/api/entities', {
      name: `u566 ${n}`, model: DEFAULT_MODEL,
      systemPrompt: 'Answer in exactly one very short sentence.',
    });
    if (e.status !== 200 && e.status !== 201) throw new Error(`entity create failed ${e.status} ${JSON.stringify(e.body)}`);
    ents.push(e.body.id);
  }
  const rt1 = await roundtable('u566 rt1 (live, swept, then stopped)', ents);
  const rt2 = await roundtable('u566 rt2 (live, stopped BEFORE any second boot)', ents);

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

  await new Promise((r) => setTimeout(r, 2500));
  out.atMark = {
    sink: sinkStats(),
    rt1: { entity1: brief(rowOf(await rows(rt1), r1a1)), entity2: brief(rowOf(await rows(rt1), r1a2)) },
    rt2: { entity1: brief(rowOf(await rows(rt2), r2a1)), entity2: brief(rowOf(await rows(rt2), r2a2)) },
    ctl: { planted: brief(rowOf(await rows(ctlCh), planted.plantedId)), kp: brief(rowOf(await rows(ctlCh), planted.kpId)) },
  };

  // ── P2 / P5 — FOIL: Stop against rt2, before any second server exists ─────
  const stop2 = await j('POST', `/api/channels/${rt2}/stop`, {});
  await new Promise((r) => setTimeout(r, 2000));
  const rt2After = await rows(rt2);
  out.P2 = { response: { status: stop2.status, body: stop2.body } };
  out.P5 = { rowsAfter: { entity1: brief(rowOf(rt2After, r2a1)), entity2: brief(rowOf(rt2After, r2a2)) } };

  // The inventory the second boot is about to meet, read through A.
  const streamingBeforeSecond = [
    ...(await rows(rt1)), ...(await rows(rt2)), ...(await rows(ctlCh)),
  ].filter((r) => r.status === 'streaming');
  out.streamingBeforeSecondBoot = {
    count: streamingBeforeSecond.length,
    which: streamingBeforeSecond.map((r) => (
      r.id === r1a1 ? 'rt1-entity1 (LIVE, in-request)' :
      r.id === r1a2 ? 'rt1-entity2 (LIVE, turn pending)' :
      r.id === planted.plantedId ? 'ctl-planted (true orphan)' : `other:${r.id}`)),
  };

  // ── the second boot at the shipped default (RIVAL-3's capture) ────────────
  const bLog = await startSecond('B-lever-default');
  const rt1AfterSweep = await rows(rt1);
  out.afterSweep = {
    RIVAL3_markedLine: markedLine(bLog),
    // RIVAL-1's check: entity 1 must be `error` + the explanation BEFORE the Stop.
    rt1: { entity1: brief(rowOf(rt1AfterSweep, r1a1)), entity2: brief(rowOf(rt1AfterSweep, r1a2)) },
    ctl: { planted: brief(rowOf(await rows(ctlCh), planted.plantedId)) },
    secondServerAlive: server2?.exitCode === null,
  };

  // ── P1, P3, P4 — the subject: one Stop press, two rows ────────────────────
  const stop1 = await j('POST', `/api/channels/${rt1}/stop`, {});
  await new Promise((r) => setTimeout(r, 2500));
  const rt1AfterStop = await rows(rt1);
  out.P1 = { response: { status: stop1.status, body: stop1.body }, unit564_sameInstrument_preCure: { stopped: 0 } };
  out.P3 = { entity1After: brief(rowOf(rt1AfterStop, r1a1)) };
  out.P4 = { entity2After: brief(rowOf(rt1AfterStop, r1a2)) };
  out.sinkAfterStop = sinkStats();

  // ── P6 — the unclaimed planted row's channel ──────────────────────────────
  const stopCtl = await j('POST', `/api/channels/${ctlCh}/stop`, {});
  await new Promise((r) => setTimeout(r, 1000));
  const ctlAfter = await rows(ctlCh);
  out.P6 = {
    response: { status: stopCtl.status, body: stopCtl.body },
    plantedAfter: brief(rowOf(ctlAfter, planted.plantedId)),
    kpAfter: brief(rowOf(ctlAfter, planted.kpId)),
  };

  // ── P7 — nothing inserted or deleted ──────────────────────────────────────
  out.P7 = {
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
  l('unit-566abortcatch — DRIVE   (cured tree, over HTTP, two servers, one klatch.db)');
  l(`subject tree: ${out.subjectTree}   model: ${DEFAULT_MODEL}`);
  l(`product diff vs HEAD (packages/, scripts/): ${JSON.stringify(out.productDiffAgainstHead)}`);
  l(`explanation under test: ${out.explanationLength} chars, imported`);
  l('');
  l(`at mark: sink connections=${out.atMark.sink.connections}`);
  l(`  rt1 entity1 ${JSON.stringify(out.atMark.rt1.entity1)}`);
  l(`  rt1 entity2 ${JSON.stringify(out.atMark.rt1.entity2)}`);
  l(`  ctl planted ${JSON.stringify(out.atMark.ctl.planted)}`);
  l('');
  l(`P2 FOIL  stop rt2 BEFORE any second boot: HTTP ${out.P2.response.status} ${JSON.stringify(out.P2.response.body)}`);
  l(`P5       rt2 rows after that stop: ${JSON.stringify(out.P5.rowsAfter)}`);
  l(`streaming rows the second boot will meet: ${out.streamingBeforeSecondBoot.count} — ${JSON.stringify(out.streamingBeforeSecondBoot.which)}`);
  l('');
  l(`RIVAL3   second server's own line: ${JSON.stringify(out.afterSweep.RIVAL3_markedLine)}`);
  l(`RIVAL1   rt1 BEFORE the stop: entity1 ${JSON.stringify(out.afterSweep.rt1.entity1)}`);
  l(`                              entity2 ${JSON.stringify(out.afterSweep.rt1.entity2)}`);
  l('');
  l(`P1 SUBJECT stop rt1 AFTER the sweep: HTTP ${out.P1.response.status} ${JSON.stringify(out.P1.response.body)}   (unit-564, same instrument, pre-cure: {"stopped":0})`);
  l(`P3 DEFECT  rt1 entity1 (the aborted id)  ${JSON.stringify(out.P3.entity1After)}`);
  l(`P4 CURE    rt1 entity2 (same call)       ${JSON.stringify(out.P4.entity2After)}`);
  l(`           sink connections after: ${out.sinkAfterStop.connections}`);
  l('');
  l(`P6 unclaimed planted row's channel: HTTP ${out.P6.response.status} ${JSON.stringify(out.P6.response.body)}`);
  l(`   planted after ${JSON.stringify(out.P6.plantedAfter)}`);
  l(`   KP after      ${JSON.stringify(out.P6.kpAfter)}`);
  l('');
  l(`P7 counts ${JSON.stringify(out.P7.counts)} expected ${JSON.stringify(out.P7.expected)}`);
  l('');
  l(`capture: ${path.join(HERE, 'captures', 'drive.json')}`);
}

async function stopSecond(): Promise<void> {
  if (!server2) return;
  try { server2.kill('SIGTERM'); } catch { /* already gone */ }
  server2 = undefined;
  await waitUntilPortIsQuiet(PORT_2);
}

main()
  .then(async () => { await stopSecond(); if (serverA) serverA.kill('SIGTERM'); sink.close(); process.exit(0); })
  .catch(async (err) => { console.error(err); try { await stopSecond(); } catch { /* */ } if (serverA) serverA.kill('SIGTERM'); sink.close(); process.exit(1); });
