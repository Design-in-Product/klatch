/**
 * unit-571streamhalf — DRIVER
 *
 * Claim, predictions P1–P7, three rivals and the cripple protocol are in
 * PREREG.md, committed at `3c0a29c3` with this directory holding PREREG.md and
 * nothing else at that commit (`git ls-tree` checked).
 *
 * ## Shape — unit-569's instrument, one tree newer, ports 100 above it
 *
 *   server A (54864)  KLATCH_DB=<scratch-per-state>/klatch.db, ANTHROPIC_BASE_URL
 *                     at a TCP sink that accepts and never writes a byte.
 *       rtA   2-entity roundtable, sent, entity 1 hanging inside its request
 *             (both rows `streaming` AND claimed in A) + a PLANTED unclaimed
 *             `streaming` row (75 chars) and a `complete` KP in the SAME
 *             channel.                                              (S1)
 *       orph  a channel A never streamed, one planted unclaimed `streaming`
 *             row + the `complete` KP.                               (S2)
 *       rtB   an identical live round, Stopped AFTER a second server's boot
 *             sweep rewrites both rows to `error`.                   (S3)
 *   server 2 (54866)  same KLATCH_DB, KLATCH_BOOT_SWEEP at the shipped default.
 *
 * Each of the three code states (`U`, `C1`, `C2`) gets a FRESH scratch DB and
 * its own three boots. The cripples edit ONE production file by string
 * replacement, are never committed, and are restored from
 * `git show <SUBJECT>:packages/server/src/routes/messages.ts` with sha256 before
 * and after in `captures/matrix.json`.
 *
 * No API key is adjudicated — the sink never answers, and the setup boot runs
 * without it so entity creation can fall back. Lifecycle from
 * `scripts/lib/probe-server-ownership.mts`; the plant is unit-561's
 * `plant-content-row.mts`; `INTERRUPTED_EXPLANATION` is IMPORTED, never typed.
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
const PORT_A = 54864;
const SINK_PORT = 54865;
const PORT_2 = 54866;
const A = `http://127.0.0.1:${PORT_A}`;
const SUBJECT = '6e90b0ca';
const ROUTE_REL = 'packages/server/src/routes/messages.ts';
const ROUTE_ABS = path.join(REPO, ROUTE_REL);

/** The two disjuncts, as they appear in the file. Asserted to match ONCE each. */
const STREAMING_HALF = "m.status === 'streaming' || ";
const PENDING_HALF = " || isTurnPending(m.id)";
const FILTER_ANCHOR = "(m) => m.status === 'streaming' || isTurnPending(m.id));";

const sha = (s: string) => crypto.createHash('sha256').update(s).digest('hex');
const pristine = execFileSync('git', ['show', `${SUBJECT}:${ROUTE_REL}`], { cwd: REPO, encoding: 'utf8' });
const PRISTINE_SHA = sha(pristine);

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
/** Sockets, NOT requests — unit-566's addendum 2 established the difference. */
const sinkStats = () => ({ sockets: sinkSockets.length });

async function startA(scratch: string, db: string, tag: string, useSink: boolean): Promise<void> {
  await waitUntilPortIsQuiet(PORT_A);
  const logPath = path.join(scratch, `A-${tag}.log`);
  const logFd = fs.openSync(logPath, 'a');
  serverA = spawn('npx', ['tsx', 'src/index.ts'], {
    cwd: path.join(REPO, 'packages/server'),
    env: {
      ...process.env,
      KLATCH_DB: db,
      PORT: String(PORT_A),
      KLATCH_STREAM_MAX_WAIT_MS: '300',
      ...(useSink ? { ANTHROPIC_BASE_URL: `http://127.0.0.1:${SINK_PORT}` } : {}),
    },
    stdio: ['ignore', logFd, logFd],
  });
  await waitUntilOurServerIsUp(serverA, logPath, PORT_A);
}

/** The second server, on the SAME database file as A, which is still up. */
async function startSecond(scratch: string, db: string, tag: string): Promise<string> {
  await waitUntilPortIsQuiet(PORT_2);
  const logPath = path.join(scratch, `second-${tag}.log`);
  const logFd = fs.openSync(logPath, 'a');
  const env: Record<string, string> = {
    ...(process.env as Record<string, string>),
    KLATCH_DB: db,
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
  head: r.content.slice(0, 48),
});

/** A `Marked N …` line out of a server's own log file, or null. */
const markedLine = (logPath: string): string | null =>
  fs.readFileSync(logPath, 'utf8').split('\n').find((l) => l.startsWith('Marked ')) ?? null;

const teardown = async () => {
  if (serverA) { serverA.kill('SIGTERM'); serverA = undefined; }
  if (server2) { server2.kill('SIGTERM'); server2 = undefined; }
  await waitUntilPortIsQuiet(PORT_A);
  await waitUntilPortIsQuiet(PORT_2);
};

/** P7's half: what the file on disk says, read at run time, not asserted. */
function routeSourceReading() {
  const src = fs.readFileSync(ROUTE_ABS, 'utf8');
  return {
    sha256: sha(src),
    equalsPristine: sha(src) === PRISTINE_SHA,
    streamingHalfOccurrences: src.split(STREAMING_HALF).length - 1,
    pendingHalfOccurrences: src.split(PENDING_HALF).length - 1,
    filterLine: src.split('\n').find((l) => l.includes('isTurnPending(m.id)') || l.includes("m.status === 'streaming')"))?.trim(),
  };
}

function applyState(state: 'U' | 'C1' | 'C2') {
  if (state === 'U') { fs.writeFileSync(ROUTE_ABS, pristine); return; }
  const occurrences = pristine.split(FILTER_ANCHOR).length - 1;
  if (occurrences !== 1) throw new Error(`filter anchor matched ${occurrences} times, expected 1`);
  const replacement = state === 'C1'
    ? '(m) => isTurnPending(m.id));'
    : "(m) => m.status === 'streaming');";
  fs.writeFileSync(ROUTE_ABS, pristine.replace(FILTER_ANCHOR, replacement));
}

const out: Record<string, any> = {
  startedAt: new Date().toISOString(),
  subjectTree: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: REPO, encoding: 'utf8' }).trim(),
  subjectDeclared: SUBJECT,
  routePristineSha256: PRISTINE_SHA,
  sinkPort: SINK_PORT, portA: PORT_A, portSecond: PORT_2, model: DEFAULT_MODEL,
  explanationLength: INTERRUPTED_EXPLANATION.length,
  states: {} as Record<string, any>,
};

/** One whole code state: three boots, three scenarios, three Stops. */
async function runState(state: 'U' | 'C1' | 'C2') {
  step(`──────── STATE ${state} ────────`);
  applyState(state);
  const scratch = path.join(REPO, '.testdata', `unit-571-${state}-${crypto.randomBytes(3).toString('hex')}`);
  fs.mkdirSync(scratch, { recursive: true });
  const db = path.join(scratch, 'klatch.db');
  const s: Record<string, any> = { state, scratch, sourceAtBoot: routeSourceReading() };

  // ── setup boot: no sink, so entity creation can reach (or fall back) ──────
  await startA(scratch, db, 'setup', false);
  const ents: string[] = [];
  for (const n of ['One', 'Two']) {
    const e = await j('POST', '/api/entities', {
      name: `u571 ${state} ${n}`, model: DEFAULT_MODEL,
      systemPrompt: 'Answer in exactly one very short sentence.',
    });
    if (e.status !== 200 && e.status !== 201) throw new Error(`entity create failed ${e.status}`);
    ents.push(e.body.id);
  }
  const mkRt = async (name: string) => {
    const ch = await j('POST', '/api/channels', { name, type: 'klatch', mode: 'roundtable', entityIds: ents });
    if (ch.status !== 200 && ch.status !== 201) throw new Error(`channel create failed ${ch.status}`);
    return ch.body.id as string;
  };
  const rtA = await mkRt(`u571 ${state} rtA (live + planted orphan, same channel)`);
  const rtB = await mkRt(`u571 ${state} rtB (live, swept, then stopped)`);
  const orph = (await j('POST', '/api/channels', { name: `u571 ${state} orph (planted only)` })).body.id as string;

  // ── the sink arrives between the cast and the rounds ──────────────────────
  await teardown();
  await startA(scratch, db, 'sink', true);

  const sendA = await j('POST', `/api/channels/${rtA}/messages`, { content: 'Name one colour.' });
  const a1 = sendA.body.assistants[0].assistantMessageId;
  const a2 = sendA.body.assistants[1].assistantMessageId;
  const sendB = await j('POST', `/api/channels/${rtB}/messages`, { content: 'Name one colour.' });
  const b1 = sendB.body.assistants[0].assistantMessageId;
  const b2 = sendB.body.assistants[1].assistantMessageId;
  await new Promise((r) => setTimeout(r, 2500));

  // ── the plants, while A is up: unclaimed in A by construction ────────────
  const plant = (ch: string) => {
    const o = execFileSync('npx', ['tsx',
      path.join(REPO, 'docs/research/unit-561falseorphan-2026-12-03/plant-content-row.mts'), ch],
      { cwd: REPO, env: { ...process.env, KLATCH_DB: db }, encoding: 'utf8' });
    return JSON.parse(o.trim().split('\n').filter((l) => l.startsWith('{')).pop()!);
  };
  const plantedA = plant(rtA);
  const plantedO = plant(orph);

  const rtAAtMark = await rows(rtA);
  const orphAtMark = await rows(orph);
  s.atMark = {
    sink: sinkStats(),
    rtA: {
      entity1: brief(rowOf(rtAAtMark, a1)),
      entity2: brief(rowOf(rtAAtMark, a2)),
      planted: brief(rowOf(rtAAtMark, plantedA.plantedId)),
      kp: brief(rowOf(rtAAtMark, plantedA.kpId)),
    },
    orph: {
      planted: brief(rowOf(orphAtMark, plantedO.plantedId)),
      kp: brief(rowOf(orphAtMark, plantedO.kpId)),
    },
    rtB: { entity1: brief(rowOf(await rows(rtB), b1)), entity2: brief(rowOf(await rows(rtB), b2)) },
  };

  // ── S1: one Stop, live claimed round + planted unclaimed row, one channel ─
  const stopA = await j('POST', `/api/channels/${rtA}/stop`, {});
  await new Promise((r) => setTimeout(r, 3000));
  const rtAAfter = await rows(rtA);
  s.S1 = {
    response: { status: stopA.status, body: stopA.body },
    entity1After: brief(rowOf(rtAAfter, a1)),
    entity2After: brief(rowOf(rtAAfter, a2)),
    plantedAfter: brief(rowOf(rtAAfter, plantedA.plantedId)),
    kpAfter: brief(rowOf(rtAAfter, plantedA.kpId)),
    plantedTextUnchanged: rowOf(rtAAfter, plantedA.plantedId)?.content === plantedA.plantedText,
  };

  // ── S2: the dead-process population on its own ───────────────────────────
  const stopO = await j('POST', `/api/channels/${orph}/stop`, {});
  await new Promise((r) => setTimeout(r, 1200));
  const orphAfter = await rows(orph);
  s.S2 = {
    response: { status: stopO.status, body: stopO.body },
    plantedAfter: brief(rowOf(orphAfter, plantedO.plantedId)),
    kpAfter: brief(rowOf(orphAfter, plantedO.kpId)),
    plantedTextUnchanged: rowOf(orphAfter, plantedO.plantedId)?.content === plantedO.plantedText,
  };

  // ── S3: the sensitivity cell — claimed rows the sweep moved out of `streaming`
  const secondLog = await startSecond(scratch, db, 'default');
  const rtBBeforeStop = await rows(rtB);
  s.S3 = {
    markedLine: markedLine(secondLog),
    beforeStop: { entity1: brief(rowOf(rtBBeforeStop, b1)), entity2: brief(rowOf(rtBBeforeStop, b2)) },
  };
  const stopB = await j('POST', `/api/channels/${rtB}/stop`, {});
  await new Promise((r) => setTimeout(r, 2500));
  const rtBAfter = await rows(rtB);
  s.S3.response = { status: stopB.status, body: stopB.body };
  s.S3.entity1After = brief(rowOf(rtBAfter, b1));
  s.S3.entity2After = brief(rowOf(rtBAfter, b2));
  s.sinkAtEnd = sinkStats();
  s.sourceAtEnd = routeSourceReading();

  await teardown();
  out.states[state] = s;
  step(`──────── STATE ${state} done: S1=${JSON.stringify(s.S1.response.body)} S2=${JSON.stringify(s.S2.response.body)} S3=${JSON.stringify(s.S3.response.body)} ────────`);
}

async function main() {
  await requireAnUnoccupiedPort(PORT_A, 'unit-571streamhalf (A)');
  await requireAnUnoccupiedPort(PORT_2, 'unit-571streamhalf (second server)');
  await requireAnUnoccupiedPort(SINK_PORT, 'unit-571streamhalf (sink)');
  await new Promise<void>((res, rej) => { sink.once('error', rej); sink.listen(SINK_PORT, '127.0.0.1', () => res()); });

  try {
    for (const state of ['U', 'C1', 'C2'] as const) await runState(state);
  } finally {
    // Restore FIRST, then report the restore — a crippled file must not outlive
    // this process even if an arm threw.
    fs.writeFileSync(ROUTE_ABS, pristine);
    out.restore = {
      ...routeSourceReading(),
      restoreByteIdentical: sha(fs.readFileSync(ROUTE_ABS, 'utf8')) === PRISTINE_SHA,
      productDiffAgainstHead: execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/', 'scripts/'], { cwd: REPO, encoding: 'utf8' }),
    };
    await teardown();
    sink.close();
    for (const s of sinkSockets) s.destroy();
  }

  // ── the comparison the claim stands on, computed not asserted ─────────────
  const cell = (st: string, sc: 'S1' | 'S2' | 'S3') => {
    const s = out.states[st]?.[sc];
    if (!s) return null;
    const k = (r: any) => (r ? `${r.status}/${r.len}` : 'absent');
    return {
      stopped: s.response?.body?.stopped,
      rows: sc === 'S2'
        ? { planted: k(s.plantedAfter), kp: k(s.kpAfter) }
        : sc === 'S1'
          ? { e1: k(s.entity1After), e2: k(s.entity2After), planted: k(s.plantedAfter), kp: k(s.kpAfter) }
          : { e1: k(s.entity1After), e2: k(s.entity2After) },
    };
  };
  out.matrix = {};
  for (const sc of ['S1', 'S2', 'S3'] as const) {
    out.matrix[sc] = { U: cell('U', sc), C1: cell('C1', sc), C2: cell('C2', sc) };
    out.matrix[sc].C1_identical_to_U = JSON.stringify(out.matrix[sc].C1) === JSON.stringify(out.matrix[sc].U);
    out.matrix[sc].C2_identical_to_U = JSON.stringify(out.matrix[sc].C2) === JSON.stringify(out.matrix[sc].U);
  }
  out.verdict = {
    P4_C1_vacuous_everywhere: (['S1', 'S2', 'S3'] as const).every((sc) => out.matrix[sc].C1_identical_to_U),
    P5_C2_red_in_S3: out.matrix.S3.C2_identical_to_U === false,
    P6_C2_green_in_S1_S2: out.matrix.S1.C2_identical_to_U && out.matrix.S2.C2_identical_to_U,
  };

  fs.mkdirSync(path.join(HERE, 'captures'), { recursive: true });
  fs.writeFileSync(path.join(HERE, 'captures/matrix.json'), JSON.stringify(out, null, 2));
  console.log(JSON.stringify({ matrix: out.matrix, verdict: out.verdict, restore: out.restore }, null, 2));
}

main().then(() => process.exit(0)).catch(async (err) => {
  fs.writeFileSync(ROUTE_ABS, pristine);
  out.crashed = { message: err?.message ?? String(err), restoredByteIdentical: sha(fs.readFileSync(ROUTE_ABS, 'utf8')) === PRISTINE_SHA };
  fs.mkdirSync(path.join(HERE, 'captures'), { recursive: true });
  fs.writeFileSync(path.join(HERE, 'captures/matrix.json'), JSON.stringify(out, null, 2));
  await teardown();
  console.error(err);
  process.exit(1);
});
