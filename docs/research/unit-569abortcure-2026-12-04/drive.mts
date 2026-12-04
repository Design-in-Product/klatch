/**
 * unit-569abortcure — DRIVER
 *
 * Predictions P1–P7, the attribution rule and three rivals are in PREREG.md,
 * committed at `628119cb` with this directory holding PREREG.md and nothing
 * else at that commit (`git ls-tree` checked).
 *
 * ## Shape — unit-566's instrument, one tree newer, plus a real SSE observer
 *
 *   server A (54764)  KLATCH_DB=<scratch>/klatch.db, ANTHROPIC_BASE_URL at a TCP
 *                     sink that accepts and never writes a byte.
 *       rt1  a real 2-entity roundtable, sent, entity 1 hanging inside its
 *            request → two LIVE `streaming` rows, both claimed in A.
 *            SSE observer on entity 1. Stopped AFTER a second server's boot
 *            sweep rewrites both rows.                           (P1, P2, P4)
 *       rt2  an identical roundtable, also hung, SSE observer on entity 1,
 *            Stopped BEFORE any second server exists — the narrowness foil
 *            and the wire's variance pair.                           (P3, P5)
 *       ctl  a planted unclaimed `streaming` row (75 chars) + a `complete` KP,
 *            in a channel A never streamed, PLANTED AFTER BOTH BOOTS so that
 *            no sweep of mine can reach it — which is what left 566's P6
 *            UNGRADEABLE.                                                (P6)
 *
 *   server B (54766)  same KLATCH_DB, KLATCH_BOOT_SWEEP at the shipped default.
 *
 * No production file is edited or crippled; the product diff is read at run time
 * into captures/drive.json rather than asserted in prose. No API key is
 * adjudicated, because the sink never answers. Lifecycle from
 * `scripts/lib/probe-server-ownership.mts`; the plant is unit-561's
 * `plant-content-row.mts`; `INTERRUPTED_EXPLANATION` is IMPORTED from
 * `db/boot-sweep.ts` rather than typed.
 *
 * Ports are 100 above unit-566's so a stray server from that unit cannot be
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
const PORT_A = 54764;
const SINK_PORT = 54765;
const PORT_2 = 54766;
const A = `http://127.0.0.1:${PORT_A}`;
const SCRATCH = path.join(REPO, '.testdata', `unit-569-${crypto.randomBytes(4).toString('hex')}`);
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
/** Sockets, NOT requests — unit-566's addendum 2 established the difference. */
const sinkStats = () => ({ sockets: sinkSockets.length });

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

// ── the SSE observer: the half of the cure only this seat can read ──────────
type Frame = { atMs: number; type?: string; len?: number; isExplanation?: boolean; raw: string };
type Observer = {
  tag: string;
  messageId: string;
  frames: Frame[];
  httpStatus: number | undefined;
  closedAtMs: number | undefined;
  close: () => void;
  settled: Promise<void>;
};

/**
 * A real `GET /api/messages/:id/stream` held open with streaming `fetch`, its
 * `data:` frames parsed and timestamped as they arrive. The route's own code
 * sends no heartbeat and closes on the first terminal event, so every frame
 * recorded here is an event some writer actually emitted.
 */
function observe(tag: string, messageId: string): Observer {
  const frames: Frame[] = [];
  const ac = new AbortController();
  const o: Observer = {
    tag, messageId, frames, httpStatus: undefined, closedAtMs: undefined,
    close: () => ac.abort(),
    settled: Promise.resolve(),
  };
  o.settled = (async () => {
    const r = await fetch(`${A}/api/messages/${messageId}/stream`, {
      headers: { accept: 'text/event-stream' },
      signal: ac.signal,
    });
    o.httpStatus = r.status;
    step(`observer ${tag} attached (HTTP ${r.status})`);
    const reader = r.body!.getReader();
    const dec = new TextDecoder();
    let buf = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      for (;;) {
        const i = buf.indexOf('\n\n');
        if (i < 0) break;
        const chunk = buf.slice(0, i);
        buf = buf.slice(i + 2);
        for (const line of chunk.split('\n')) {
          if (!line.startsWith('data:')) continue;
          const raw = line.slice(5).trim();
          let parsed: any;
          try { parsed = JSON.parse(raw); } catch { /* keep raw only */ }
          frames.push({
            atMs: Date.now() - T0,
            type: parsed?.type,
            len: typeof parsed?.content === 'string' ? parsed.content.length : undefined,
            isExplanation: parsed?.content === INTERRUPTED_EXPLANATION,
            raw: raw.slice(0, 400),
          });
          step(`observer ${tag} frame: ${parsed?.type} len=${typeof parsed?.content === 'string' ? parsed.content.length : '?'}`);
        }
      }
    }
    o.closedAtMs = Date.now() - T0;
    step(`observer ${tag} stream closed`);
  })().catch((err) => {
    frames.push({ atMs: Date.now() - T0, raw: `<<reader ended: ${err?.name ?? ''} ${err?.message ?? String(err)}>>` });
    o.closedAtMs = Date.now() - T0;
  });
  return o;
}

const observerOut = (o: Observer) => ({
  tag: o.tag,
  messageId: o.messageId,
  httpStatus: o.httpStatus,
  closedAtMs: o.closedAtMs,
  frameCount: o.frames.length,
  frames: o.frames,
  typeCounts: o.frames.reduce<Record<string, number>>((acc, f) => {
    const k = f.type ?? '<unparsed>';
    acc[k] = (acc[k] ?? 0) + 1;
    return acc;
  }, {}),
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
  unit566Published: {
    note: 'read out of docs/research/unit-566abortcatch-2026-12-04/captures/drive.json at run time, not typed',
  },
};

// The one-tree-back values this unit is a restoration against, READ from 566's
// own capture rather than retyped into this driver.
{
  const prior = JSON.parse(fs.readFileSync(
    path.join(REPO, 'docs/research/unit-566abortcatch-2026-12-04/captures/drive.json'), 'utf8'
  ));
  out.unit566Published = {
    note: out.unit566Published.note,
    subjectTree: prior.subjectTree,
    P3_entity1After: prior.P3?.entity1After,
    P4_entity2After: prior.P4?.entity2After,
    P5_rowsAfter: prior.P5?.rowsAfter,
    P6_plantedAfter: prior.P6?.plantedAfter,
  };
}

async function roundtable(name: string, entityIds: string[]): Promise<string> {
  const ch = await j('POST', '/api/channels', { name, type: 'klatch', mode: 'roundtable', entityIds });
  if (ch.status !== 200 && ch.status !== 201) throw new Error(`channel create failed ${ch.status} ${JSON.stringify(ch.body)}`);
  return ch.body.id as string;
}

async function main() {
  await requireAnUnoccupiedPort(PORT_A, 'unit-569abortcure (A)');
  await requireAnUnoccupiedPort(PORT_2, 'unit-569abortcure (second server)');
  await requireAnUnoccupiedPort(SINK_PORT, 'unit-569abortcure (sink)');
  await startSink();

  // ── setup boot: no sink, so entity creation can reach the API ─────────────
  await startA('setup', false);

  const ents: string[] = [];
  for (const n of ['One', 'Two']) {
    const e = await j('POST', '/api/entities', {
      name: `u569 ${n}`, model: DEFAULT_MODEL,
      systemPrompt: 'Answer in exactly one very short sentence.',
    });
    if (e.status !== 200 && e.status !== 201) throw new Error(`entity create failed ${e.status} ${JSON.stringify(e.body)}`);
    ents.push(e.body.id);
  }
  const rt1 = await roundtable('u569 rt1 (live, swept, then stopped)', ents);
  const rt2 = await roundtable('u569 rt2 (live, stopped BEFORE any second boot)', ents);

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
  };

  // ── the observers, attached while both rows are live and claimed ──────────
  const obs1 = observe('rt1-entity1', r1a1);
  const obs2 = observe('rt2-entity1', r2a1);
  await new Promise((r) => setTimeout(r, 1200));
  out.observersAtAttach = {
    rt1entity1: { httpStatus: obs1.httpStatus, framesSoFar: obs1.frames.length },
    rt2entity1: { httpStatus: obs2.httpStatus, framesSoFar: obs2.frames.length },
  };

  // ── P3 / P5 — NARROWNESS FOIL: Stop rt2, nothing having resolved its rows ─
  const stop2 = await j('POST', `/api/channels/${rt2}/stop`, {});
  await new Promise((r) => setTimeout(r, 2500));
  const rt2After = await rows(rt2);
  out.foilStopResponse = { status: stop2.status, body: stop2.body };
  out.P3 = {
    rowsAfter: { entity1: brief(rowOf(rt2After, r2a1)), entity2: brief(rowOf(rt2After, r2a2)) },
    unit566_sameCell: out.unit566Published.P5_rowsAfter,
  };
  out.P5 = { observer: observerOut(obs2) };

  // The inventory the second boot is about to meet, read through A.
  const streamingBeforeSecond = [...(await rows(rt1)), ...(await rows(rt2))]
    .filter((r) => r.status === 'streaming');
  out.streamingBeforeSecondBoot = {
    count: streamingBeforeSecond.length,
    which: streamingBeforeSecond.map((r) => (
      r.id === r1a1 ? 'rt1-entity1 (LIVE, in-request)' :
      r.id === r1a2 ? 'rt1-entity2 (LIVE, turn pending)' : `other:${r.id}`)),
  };

  // ── the second boot at the shipped default ────────────────────────────────
  const bLog = await startSecond('B-lever-default');
  const rt1BeforeStop = await rows(rt1);
  out.afterSweep = {
    RIVAL1_markedLine: markedLine(bLog),
    // RIVAL-1's check: both rows must be `error` + the explanation BEFORE the Stop.
    rt1: { entity1: brief(rowOf(rt1BeforeStop, r1a1)), entity2: brief(rowOf(rt1BeforeStop, r1a2)) },
    secondServerAlive: server2?.exitCode === null,
    observerRt1FramesAfterSweep: obs1.frames.length,
  };

  // ── the control plant, AFTER both boots, so no sweep of mine reaches it ───
  const ctlCh = (await j('POST', '/api/channels', { name: 'u569 control (unclaimed orphan)' })).body.id;
  const plantOut = execFileSync(
    'npx',
    ['tsx', path.join(REPO, 'docs/research/unit-561falseorphan-2026-12-03/plant-content-row.mts'), ctlCh],
    { cwd: REPO, env: { ...process.env, KLATCH_DB: DB }, encoding: 'utf8' }
  );
  const planted = JSON.parse(plantOut.trim().split('\n').filter((l) => l.startsWith('{')).pop()!);
  out.ctlAtPlant = {
    planted: brief(rowOf(await rows(ctlCh), planted.plantedId)),
    kp: brief(rowOf(await rows(ctlCh), planted.kpId)),
  };

  // ── P1, P2, P4 — THE SUBJECT: one Stop press, two rows, one wire ──────────
  const stop1 = await j('POST', `/api/channels/${rt1}/stop`, {});
  await new Promise((r) => setTimeout(r, 3000));
  const rt1AfterStop = await rows(rt1);
  out.subjectStopResponse = { status: stop1.status, body: stop1.body };
  out.P1 = {
    entity1After: brief(rowOf(rt1AfterStop, r1a1)),
    unit566_sameCell_preCure: out.unit566Published.P3_entity1After,
  };
  out.P2 = {
    entity2After: brief(rowOf(rt1AfterStop, r1a2)),
    unit566_sameCell: out.unit566Published.P4_entity2After,
  };
  out.P4 = { observer: observerOut(obs1) };
  out.sinkAfterBothStops = sinkStats();

  // ── P6 — the unclaimed planted row's channel ──────────────────────────────
  const stopCtl = await j('POST', `/api/channels/${ctlCh}/stop`, {});
  await new Promise((r) => setTimeout(r, 1500));
  const ctlAfter = await rows(ctlCh);
  out.P6 = {
    response: { status: stopCtl.status, body: stopCtl.body },
    plantedAfter: brief(rowOf(ctlAfter, planted.plantedId)),
    kpAfter: brief(rowOf(ctlAfter, planted.kpId)),
    unit566_sameCell_ungradeable: out.unit566Published.P6_plantedAfter,
  };

  // ── P7 — nothing inserted or deleted ──────────────────────────────────────
  out.P7 = {
    counts: { rt1: (await rows(rt1)).length, rt2: (await rows(rt2)).length, ctl: (await rows(ctlCh)).length },
    expected: { rt1: 3, rt2: 3, ctl: 2 },
  };

  obs1.close();
  obs2.close();
  out.ids = { rt1, rt2, ctlCh, r1a1, r1a2, r2a1, r2a2, plantedId: planted.plantedId, kpId: planted.kpId };
  out.finishedAt = new Date().toISOString();
  fs.mkdirSync(path.join(HERE, 'captures'), { recursive: true });
  fs.writeFileSync(path.join(HERE, 'captures', 'drive.json'), JSON.stringify(out, null, 2));
  for (const f of fs.readdirSync(SCRATCH)) {
    if (f.endsWith('.log')) fs.copyFileSync(path.join(SCRATCH, f), path.join(HERE, 'captures', f));
  }

  const l = (s: string) => console.log(s);
  l('');
  l('unit-569abortcure — DRIVE   (his unit-567 cure, over real HTTP, two servers, one klatch.db)');
  l(`subject tree: ${out.subjectTree}   model: ${DEFAULT_MODEL}`);
  l(`product diff vs HEAD (packages/, scripts/): ${JSON.stringify(out.productDiffAgainstHead)}`);
  l(`explanation under test: ${out.explanationLength} chars, imported`);
  l(`unit-566's tree, for the restoration: ${out.unit566Published.subjectTree}`);
  l('');
  l(`at mark: sink sockets=${out.atMark.sink.sockets}`);
  l(`  rt1 entity1 ${JSON.stringify(out.atMark.rt1.entity1)}`);
  l(`  rt1 entity2 ${JSON.stringify(out.atMark.rt1.entity2)}`);
  l(`  rt2 entity1 ${JSON.stringify(out.atMark.rt2.entity1)}`);
  l(`observers at attach: ${JSON.stringify(out.observersAtAttach)}`);
  l('');
  l(`FOIL stop rt2 BEFORE any second boot: HTTP ${out.foilStopResponse.status} ${JSON.stringify(out.foilStopResponse.body)}`);
  l(`P3 NARROW  rt2 rows after: ${JSON.stringify(out.P3.rowsAfter)}`);
  l(`           unit-566 same cell: ${JSON.stringify(out.P3.unit566_sameCell)}`);
  l(`P5 WIRE    rt2 entity1 observer: ${JSON.stringify(out.P5.observer.typeCounts)} frames=${out.P5.observer.frameCount}`);
  out.P5.observer.frames.forEach((f: Frame) => l(`           [${f.atMs}ms] type=${f.type} len=${f.len} isExplanation=${f.isExplanation}`));
  l('');
  l(`streaming rows the second boot will meet: ${out.streamingBeforeSecondBoot.count} — ${JSON.stringify(out.streamingBeforeSecondBoot.which)}`);
  l(`RIVAL1 second server's own line: ${JSON.stringify(out.afterSweep.RIVAL1_markedLine)}`);
  l(`RIVAL1 rt1 BEFORE the stop: entity1 ${JSON.stringify(out.afterSweep.rt1.entity1)}`);
  l(`                            entity2 ${JSON.stringify(out.afterSweep.rt1.entity2)}`);
  l(`       observer frames seen during the sweep: ${out.afterSweep.observerRt1FramesAfterSweep}`);
  l('');
  l(`SUBJECT stop rt1 AFTER the sweep: HTTP ${out.subjectStopResponse.status} ${JSON.stringify(out.subjectStopResponse.body)}`);
  l(`P1 CURE    rt1 entity1 (the aborted id) ${JSON.stringify(out.P1.entity1After)}`);
  l(`           unit-566 same cell, pre-cure: ${JSON.stringify(out.P1.unit566_sameCell_preCure)}`);
  l(`P2 UNMOVED rt1 entity2 (same call)      ${JSON.stringify(out.P2.entity2After)}`);
  l(`           unit-566 same cell:          ${JSON.stringify(out.P2.unit566_sameCell)}`);
  l(`P4 WIRE    rt1 entity1 observer: ${JSON.stringify(out.P4.observer.typeCounts)} frames=${out.P4.observer.frameCount}`);
  out.P4.observer.frames.forEach((f: Frame) => l(`           [${f.atMs}ms] type=${f.type} len=${f.len} isExplanation=${f.isExplanation}`));
  l(`           sink sockets after both stops: ${out.sinkAfterBothStops.sockets}`);
  l('');
  l(`P6 unclaimed planted row's channel: HTTP ${out.P6.response.status} ${JSON.stringify(out.P6.response.body)}`);
  l(`   at plant      ${JSON.stringify(out.ctlAtPlant.planted)}`);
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
