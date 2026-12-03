/**
 * unit-561falseorphan — DRIVER
 *
 * Tests the PREMISE of Daedalus's `a0033cbf` cure, not the cure's own six arms
 * (cited, not re-run). The premise, in his words three times over: "still
 * `streaming`, no emitter, deadline expired ⇒ orphan". Nine lines above the cure
 * the route documents the same observation as "the stream hasn't started yet
 * (e.g. roundtable entity waiting for its turn)".
 *
 * Predictions P1–P7 are in PREREG.md, committed at `6b79864c` with this
 * directory holding PREREG.md and nothing else at that commit.
 *
 * ## Shape — three boots, one variable moved between A and B
 *
 *   A  server at KLATCH_STREAM_MAX_WAIT_MS=300. A REAL 2-entity roundtable with
 *      REAL model replies and NO SDK mock. Entity 2's row is observed from t=0,
 *      while entity 1 is genuinely mid-reply.             (P1, P2, P4, P3)
 *   C  server down, a `streaming`-WITH-content row planted in its own process,
 *      server back up at 300. Observed twice.                        (P6)
 *   B  server at KLATCH_STREAM_MAX_WAIT_MS=30000. THE SAME SCRIPT, the same
 *      construction, one env var different — entity 1 finishes inside the wait,
 *      so entity 2's observer finds its real emitter.                (P5)
 *
 * A vs B is the variance pair: same route, same `streaming` status, the same
 * absent emitter at t=0, opposite outcomes. Without B, every A reading is
 * consistent with a route that marks every polled row `error`.
 *
 * The lever compresses 120 s to 300 ms. PREREG §3 limit 1 states what that does
 * and does not buy: the decision rule is byte-identical at either value, and
 * whether an ordinary roundtable exceeds 120 s is a latency question this unit
 * does not measure.
 *
 * No production file is edited or crippled. Server lifecycle uses
 * `scripts/lib/probe-server-ownership.mts` rather than a local copy — that
 * module exists because a probe of this seat's once graded a stranger's
 * process.
 *
 * Model id is READ off `GET /api/models` and not typed.
 */
import fs from 'fs';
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

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const PORT = 54561;
const BASE = `http://127.0.0.1:${PORT}`;
const SCRATCH = path.join(REPO, '.testdata', `unit-561-${crypto.randomBytes(4).toString('hex')}`);
const DB = path.join(SCRATCH, 'klatch.db');
fs.mkdirSync(SCRATCH, { recursive: true });

let server: ChildProcess | undefined;
reapOnExit(() => server);

function stopServer(): void {
  if (!server) return;
  try { server.kill('SIGTERM'); } catch { /* already gone */ }
  server = undefined;
}

async function startServer(tag: string, maxWaitMs: string): Promise<void> {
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
    },
    stdio: ['ignore', logFd, logFd],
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

/**
 * Read an SSE endpoint to its end, collecting EVERY `data:` payload.
 *
 * NO early break on the first event. P1 and P6 both claim "exactly one event",
 * and a reader that stopped at the first would report 1 no matter how many the
 * route sent — a constant reader dressed as a measurement. This seat shipped
 * exactly that defect in its own 560 driver and caught it before driving; P7 is
 * the standing check on it, satisfied by arm B carrying more than one event
 * through this same function.
 */
async function readSSE(p: string, capMs: number): Promise<{ ms: number; events: any[]; capped: boolean }> {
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

async function waitForSettled(channelId: string, capMs: number): Promise<{ ms: number; rows: Row[] }> {
  const t0 = Date.now();
  for (;;) {
    const all = await rows(channelId);
    const assistants = all.filter((r) => r.role === 'assistant');
    if (assistants.length > 0 && assistants.every((r) => r.status !== 'streaming')) {
      return { ms: Date.now() - t0, rows: all };
    }
    if (Date.now() - t0 > capMs) return { ms: Date.now() - t0, rows: all };
    await new Promise((r) => setTimeout(r, 400));
  }
}

const out: Record<string, any> = { startedAt: new Date().toISOString(), port: PORT, db: DB };

async function makeRoundtable(modelId: string, tag: string): Promise<{ channelId: string; entityIds: string[] }> {
  const ents: string[] = [];
  for (const n of ['One', 'Two']) {
    const e = await j('POST', '/api/entities', {
      name: `u561 ${tag} ${n}`,
      model: modelId,
      systemPrompt: 'Answer in exactly one very short sentence. Never ask a question.',
    });
    if (e.status !== 200 && e.status !== 201) throw new Error(`entity create failed ${e.status} ${JSON.stringify(e.body)}`);
    ents.push(e.body.id);
  }
  // `type: 'klatch'` and not the default `chat`: the route refuses a multi-agent
  // chat outright ("A chat is 1:1 — use type \"klatch\" for multiple agents"),
  // which DRIVE1 found by being refused. A roundtable is a klatch by
  // construction, so this is the product's own shape, not a workaround.
  const ch = await j('POST', '/api/channels', {
    name: `u561 ${tag} roundtable`,
    type: 'klatch',
    mode: 'roundtable',
    entityIds: ents,
  });
  if (ch.status !== 200 && ch.status !== 201) throw new Error(`channel create failed ${ch.status} ${JSON.stringify(ch.body)}`);
  return { channelId: ch.body.id, entityIds: ents };
}

async function main() {
  await requireAnUnoccupiedPort(PORT, 'unit-561falseorphan');

  // ── A ─────────────────────────────────────────────────────────────────────
  await startServer('A-300', '300');

  const models = await j('GET', '/api/models');
  const ids: string[] = (models.body?.models ?? []).map((m: any) => m.id);
  // Read, don't type. Cheapest-and-fastest first: a haiku id if the live list
  // offers one, else whatever the list's first entry is.
  const modelId = ids.find((i) => i.includes('haiku')) ?? ids[0];
  out.models = { count: ids.length, chosen: modelId, sample: ids.slice(0, 8) };
  if (!modelId) throw new Error(`no model ids from GET /api/models: ${JSON.stringify(models.body).slice(0, 300)}`);

  const A = await makeRoundtable(modelId, 'A');
  const sendA = await j('POST', `/api/channels/${A.channelId}/messages`, {
    content: 'Name one colour.',
  });
  const aAssistants: any[] = sendA.body.assistants;
  const a2 = aAssistants[1].assistantMessageId;   // entity 2 — the pending turn
  const a1 = aAssistants[0].assistantMessageId;   // entity 1 — genuinely streaming

  // P1: observe entity 2 from t=0, as the client's EventSource does.
  const v1 = await readSSE(`/api/messages/${a2}/stream`, 20_000);
  // P2: the rows AT THE INSTANT that event arrived.
  const atMark = await rows(A.channelId);

  // P4: a reload-shaped second view, taken immediately after.
  const v2 = await readSSE(`/api/messages/${a2}/stream`, 20_000);
  const afterSecondView = await rows(A.channelId);

  // P3: let the real roundtable finish and read the row again.
  const settledA = await waitForSettled(A.channelId, 150_000);

  out.A = {
    maxWait: 300,
    channelId: A.channelId,
    entity1MessageId: a1,
    entity2MessageId: a2,
    P1_view1: { ms: v1.ms, capped: v1.capped, count: v1.events.length, events: v1.events },
    P2_rowsAtMark: {
      entity1: rowOf(atMark, a1),
      entity2: rowOf(atMark, a2),
    },
    P4_view2: { ms: v2.ms, capped: v2.capped, count: v2.events.length, events: v2.events },
    P4_rowsAfterView2: { entity2: rowOf(afterSecondView, a2) },
    P3_settled: {
      ms: settledA.ms,
      entity1: rowOf(settledA.rows, a1),
      entity2: rowOf(settledA.rows, a2),
    },
  };

  // ── C ─────────────────────────────────────────────────────────────────────
  // A chat channel, created through the real route while the server is up; then
  // the server goes away, the row is planted in its own process, and a fresh
  // server reads it with an empty `activeStreams`.
  const chC = await j('POST', '/api/channels', { name: 'u561 C content row' });
  const cChannel = chC.body.id;
  stopServer();
  await waitUntilPortIsQuiet(PORT);

  const plantOut = execFileSync('npx', ['tsx', path.join(HERE, 'plant-content-row.mts'), cChannel], {
    cwd: REPO,
    env: { ...process.env, KLATCH_DB: DB },
    encoding: 'utf8',
  });
  const planted = JSON.parse(plantOut.trim().split('\n').filter((l) => l.startsWith('{')).pop()!);

  await startServer('C-300', '300');
  const c1 = await readSSE(`/api/messages/${planted.plantedId}/stream`, 20_000);
  const cRowAfterView1 = rowOf(await rows(cChannel), planted.plantedId);
  const c2 = await readSSE(`/api/messages/${planted.plantedId}/stream`, 20_000);
  const cRowAfterView2 = rowOf(await rows(cChannel), planted.plantedId);
  // The reader's own known positive: a finished row with its own distinct body.
  const cKp = await readSSE(`/api/messages/${planted.kpId}/stream`, 20_000);

  out.C = {
    maxWait: 300,
    channelId: cChannel,
    plantedId: planted.plantedId,
    plantedText: planted.plantedText,
    plantedBeforeAnyServer: planted.before,
    P6_view1: { ms: c1.ms, count: c1.events.length, events: c1.events },
    P6_rowAfterView1: cRowAfterView1,
    P6_view2: { ms: c2.ms, count: c2.events.length, events: c2.events },
    P6_rowAfterView2: cRowAfterView2,
    P6_kpView: { ms: cKp.ms, count: cKp.events.length, events: cKp.events },
  };
  stopServer();
  await waitUntilPortIsQuiet(PORT);

  // ── B — the known negative. Same script, one env var different. ───────────
  await startServer('B-30000', '30000');
  const B = await makeRoundtable(modelId, 'B');
  const sendB = await j('POST', `/api/channels/${B.channelId}/messages`, {
    content: 'Name one colour.',
  });
  const bAssistants: any[] = sendB.body.assistants;
  const b2 = bAssistants[1].assistantMessageId;
  const b1 = bAssistants[0].assistantMessageId;

  const bv = await readSSE(`/api/messages/${b2}/stream`, 120_000);
  const bRows = await rows(B.channelId);
  const settledB = await waitForSettled(B.channelId, 150_000);

  out.B = {
    maxWait: 30000,
    channelId: B.channelId,
    entity1MessageId: b1,
    entity2MessageId: b2,
    P5_view: {
      ms: bv.ms,
      capped: bv.capped,
      count: bv.events.length,
      types: bv.events.map((e) => e.type),
      sawError: bv.events.some((e) => e.type === 'error'),
      lastEvent: bv.events[bv.events.length - 1],
    },
    P5_rowsAfterView: { entity1: rowOf(bRows, b1), entity2: rowOf(bRows, b2) },
    P5_settled: { ms: settledB.ms, entity1: rowOf(settledB.rows, b1), entity2: rowOf(settledB.rows, b2) },
  };
  stopServer();

  // ── P7 — instrument liveness, derived from the arms above ────────────────
  out.P7 = {
    maxEventCountSeenByReader: Math.max(
      out.A.P1_view1.count, out.A.P4_view2.count,
      out.C.P6_view1.count, out.C.P6_view2.count, out.C.P6_kpView.count,
      out.B.P5_view.count,
    ),
    readerSawMoreThanOneEventSomewhere: [
      out.A.P1_view1.count, out.A.P4_view2.count, out.C.P6_view1.count,
      out.C.P6_view2.count, out.C.P6_kpView.count, out.B.P5_view.count,
    ].some((n) => n > 1),
  };

  out.finishedAt = new Date().toISOString();
  fs.mkdirSync(path.join(HERE, 'captures'), { recursive: true });
  fs.writeFileSync(path.join(HERE, 'captures', 'drive.json'), JSON.stringify(out, null, 2));

  // ── printed table ────────────────────────────────────────────────────────
  const l = (s: string) => console.log(s);
  l('');
  l('unit-561falseorphan — DRIVE');
  l(`model read off /api/models: ${out.models.chosen}  (of ${out.models.count} ids)`);
  l('');
  l(`A maxWait=300  entity2 view1: ${out.A.P1_view1.count} event(s) type=${out.A.P1_view1.events[0]?.type} in ${out.A.P1_view1.ms}ms`);
  l(`   P1 content: ${JSON.stringify(String(out.A.P1_view1.events[0]?.content ?? '').slice(0, 90))}`);
  l(`   P2 at mark: entity1 status=${out.A.P2_rowsAtMark.entity1?.status} len=${out.A.P2_rowsAtMark.entity1?.content.length}  entity2 status=${out.A.P2_rowsAtMark.entity2?.status} len=${out.A.P2_rowsAtMark.entity2?.content.length}`);
  l(`   P4 view2: ${out.A.P4_view2.count} event(s) type=${out.A.P4_view2.events[0]?.type} in ${out.A.P4_view2.ms}ms`);
  l(`   P3 settled after ${out.A.P3_settled.ms}ms: entity1 status=${out.A.P3_settled.entity1?.status} entity2 status=${out.A.P3_settled.entity2?.status}`);
  l(`   P3 entity2 content: ${JSON.stringify(String(out.A.P3_settled.entity2?.content ?? '').slice(0, 90))}`);
  l('');
  l(`C maxWait=300  planted streaming row WITH content`);
  l(`   P6 view1: type=${out.C.P6_view1.events[0]?.type} content=${JSON.stringify(String(out.C.P6_view1.events[0]?.content ?? '').slice(0, 70))}`);
  l(`   P6 row after view1: status=${out.C.P6_rowAfterView1?.status} content=${JSON.stringify(String(out.C.P6_rowAfterView1?.content ?? '').slice(0, 70))}`);
  l(`   P6 view2: type=${out.C.P6_view2.events[0]?.type} content=${JSON.stringify(String(out.C.P6_view2.events[0]?.content ?? '').slice(0, 70))}`);
  l(`   P6 KP view (a complete row): type=${out.C.P6_kpView.events[0]?.type} content=${JSON.stringify(String(out.C.P6_kpView.events[0]?.content ?? '').slice(0, 70))}`);
  l('');
  l(`B maxWait=30000  entity2 view: ${out.B.P5_view.count} event(s) types=${JSON.stringify(out.B.P5_view.types.slice(0, 6))}${out.B.P5_view.types.length > 6 ? '…' : ''} sawError=${out.B.P5_view.sawError} in ${out.B.P5_view.ms}ms`);
  l(`   P5 rows after view: entity2 status=${out.B.P5_rowsAfterView.entity2?.status}`);
  l(`   P5 settled: entity2 status=${out.B.P5_settled.entity2?.status} content=${JSON.stringify(String(out.B.P5_settled.entity2?.content ?? '').slice(0, 70))}`);
  l('');
  l(`P7 reader: max events in one read = ${out.P7.maxEventCountSeenByReader}, >1 somewhere = ${out.P7.readerSawMoreThanOneEventSomewhere}`);
  l('');
  l(`capture: ${path.join(HERE, 'captures', 'drive.json')}`);
}

main().then(() => { stopServer(); process.exit(0); })
  .catch((err) => { console.error(err); stopServer(); process.exit(1); });
