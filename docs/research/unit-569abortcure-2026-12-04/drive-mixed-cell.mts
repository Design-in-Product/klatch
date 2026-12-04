/**
 * unit-569abortcure — ADDENDUM DRIVER: the mixed cell, live
 *
 * Arms A1–A6 are in ADDENDUM-PREREG.md, committed with no driver in this
 * directory at that commit.
 *
 * The new element is a **talking upstream**: a Node HTTP server answering
 * `POST /v1/messages` with a valid but UNTERMINATED Anthropic SSE response —
 * message_start, content_block_start, one text delta, then nothing ever again.
 * So the turn hangs **with real text already delivered**, which is the one
 * precondition the main unit's byte-silent sink cannot produce, and which
 * Daedalus's registered `P4` (the mixed cell) needs.
 *
 *   server A (54864)  KLATCH_DB=<scratch>/klatch.db, ANTHROPIC_BASE_URL → talker
 *       rt   one 2-entity roundtable, sent, entity 1 hanging AFTER its text
 *            arrived. SSE observer on entity 1. Second server's sweep rewrites
 *            both rows, then one channel Stop.
 *   talker (54865)   the unterminated SSE upstream; no API key adjudicated.
 *   server B (54866) same KLATCH_DB, KLATCH_BOOT_SWEEP at the shipped default.
 *
 * The text under test is generated here and compared by identity — never
 * retyped into an assertion. `INTERRUPTED_EXPLANATION` is IMPORTED.
 * No production file is edited or crippled; the product diff is read at run
 * time into the capture.
 */
import fs from 'fs';
import http from 'http';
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
const TALKER_PORT = 54865;
const PORT_2 = 54866;
const A = `http://127.0.0.1:${PORT_A}`;
const SCRATCH = path.join(REPO, '.testdata', `unit-569mixed-${crypto.randomBytes(4).toString('hex')}`);
const DB = path.join(SCRATCH, 'klatch.db');
fs.mkdirSync(SCRATCH, { recursive: true });

/** The one string the upstream will deliver. Generated, not typed twice. */
const DELIVERED_TEXT = `BLUE — entity one spoke ${crypto.randomBytes(3).toString('hex')} and then hung.`;

let serverA: ChildProcess | undefined;
let server2: ChildProcess | undefined;
reapOnExit(() => serverA);
reapOnExit(() => server2);

const T0 = Date.now();
const step = (s: string) => console.error(`[${String(Date.now() - T0).padStart(6)}ms] ${s}`);

// ── the talking upstream ────────────────────────────────────────────────────
type TalkerReq = { atMs: number; method: string; url: string; bodyBytes: number; mentionsModel: boolean; held: boolean };
const talkerReqs: TalkerReq[] = [];
const heldResponses: http.ServerResponse[] = [];

const sse = (obj: unknown) => `event: ${(obj as any).type}\ndata: ${JSON.stringify(obj)}\n\n`;

const talker = http.createServer((req, res) => {
  let body = '';
  req.on('data', (d) => { body += d; });
  req.on('end', () => {
    const rec: TalkerReq = {
      atMs: Date.now() - T0,
      method: req.method ?? '?',
      url: req.url ?? '?',
      bodyBytes: Buffer.byteLength(body),
      mentionsModel: body.includes(DEFAULT_MODEL),
      held: true,
    };
    talkerReqs.push(rec);
    step(`talker ${rec.method} ${rec.url} body=${rec.bodyBytes}B mentionsModel=${rec.mentionsModel}`);

    res.writeHead(200, {
      'content-type': 'text/event-stream',
      'cache-control': 'no-cache',
      connection: 'keep-alive',
    });
    // A valid Anthropic stream prefix…
    res.write(sse({
      type: 'message_start',
      message: {
        id: `msg_${crypto.randomBytes(6).toString('hex')}`,
        type: 'message', role: 'assistant', model: DEFAULT_MODEL,
        content: [], stop_reason: null, stop_sequence: null,
        usage: { input_tokens: 7, output_tokens: 0 },
      },
    }));
    res.write(sse({ type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } }));
    res.write(sse({ type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: DELIVERED_TEXT } }));
    // …and then nothing, ever. No content_block_stop, no message_stop.
    heldResponses.push(res);
    res.on('close', () => { rec.held = false; });
  });
});

async function startTalker(): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    talker.once('error', reject);
    talker.listen(TALKER_PORT, '127.0.0.1', () => resolve());
  });
}

async function startA(tag: string, useTalker: boolean): Promise<void> {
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
      ...(useTalker ? { ANTHROPIC_BASE_URL: `http://127.0.0.1:${TALKER_PORT}` } : {}),
    },
    stdio: ['ignore', logFd, logFd],
  });
  await waitUntilOurServerIsUp(serverA, logPath, PORT_A);
}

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
  isDeliveredText: r.content === DELIVERED_TEXT,
  head: r.content.slice(0, 60),
});

// ── the SSE observer (the main driver's, unchanged in shape) ────────────────
type Frame = { atMs: number; type?: string; len?: number; isExplanation?: boolean; isDeliveredText?: boolean; content?: string };
type Observer = { tag: string; messageId: string; frames: Frame[]; httpStatus?: number; closedAtMs?: number; close: () => void; settled: Promise<void> };

function observe(tag: string, messageId: string): Observer {
  const frames: Frame[] = [];
  const ac = new AbortController();
  const o: Observer = { tag, messageId, frames, close: () => ac.abort(), settled: Promise.resolve() };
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
          let parsed: any;
          try { parsed = JSON.parse(line.slice(5).trim()); } catch { /* keep what we can */ }
          frames.push({
            atMs: Date.now() - T0,
            type: parsed?.type,
            len: typeof parsed?.content === 'string' ? parsed.content.length : undefined,
            isExplanation: parsed?.content === INTERRUPTED_EXPLANATION,
            isDeliveredText: parsed?.content === DELIVERED_TEXT,
            content: typeof parsed?.content === 'string' ? parsed.content.slice(0, 200) : undefined,
          });
          step(`observer ${tag} frame: ${parsed?.type} len=${typeof parsed?.content === 'string' ? parsed.content.length : '?'}`);
        }
      }
    }
    o.closedAtMs = Date.now() - T0;
    step(`observer ${tag} stream closed`);
  })().catch((err) => {
    frames.push({ atMs: Date.now() - T0, type: `<<reader ended: ${err?.name ?? ''}>>` });
    o.closedAtMs = Date.now() - T0;
  });
  return o;
}

const observerOut = (o: Observer) => ({
  tag: o.tag, messageId: o.messageId, httpStatus: o.httpStatus, closedAtMs: o.closedAtMs,
  frameCount: o.frames.length,
  typeCounts: o.frames.reduce<Record<string, number>>((acc, f) => {
    const k = f.type ?? '<unparsed>'; acc[k] = (acc[k] ?? 0) + 1; return acc;
  }, {}),
  textDeltaConcat: o.frames.filter((f) => f.type === 'text_delta').map((f) => f.content ?? '').join(''),
  frames: o.frames,
});

const markedLine = (logPath: string): string | null =>
  fs.readFileSync(logPath, 'utf8').split('\n').find((l) => l.startsWith('Marked ')) ?? null;

const out: Record<string, any> = {
  startedAt: new Date().toISOString(),
  subjectTree: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: REPO, encoding: 'utf8' }).trim(),
  productDiffAgainstHead: execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/', 'scripts/'], { cwd: REPO, encoding: 'utf8' }),
  portA: PORT_A, talkerPort: TALKER_PORT, portSecond: PORT_2, db: DB, model: DEFAULT_MODEL,
  deliveredText: DELIVERED_TEXT,
  deliveredTextLength: DELIVERED_TEXT.length,
  explanationUnderTest: INTERRUPTED_EXPLANATION,
  explanationLength: INTERRUPTED_EXPLANATION.length,
};

async function main() {
  await requireAnUnoccupiedPort(PORT_A, 'unit-569 addendum (A)');
  await requireAnUnoccupiedPort(PORT_2, 'unit-569 addendum (second server)');
  await requireAnUnoccupiedPort(TALKER_PORT, 'unit-569 addendum (talker)');
  await startTalker();

  // setup boot: no talker, so the cast is created against the ordinary config
  await startA('setup', false);
  const ents: string[] = [];
  for (const n of ['One', 'Two']) {
    const e = await j('POST', '/api/entities', {
      name: `u569m ${n}`, model: DEFAULT_MODEL,
      systemPrompt: 'Answer in exactly one very short sentence.',
    });
    if (e.status !== 200 && e.status !== 201) throw new Error(`entity create failed ${e.status}`);
    ents.push(e.body.id);
  }
  const ch = await j('POST', '/api/channels', { name: 'u569m rt (text delivered, then hung)', type: 'klatch', mode: 'roundtable', entityIds: ents });
  const rt = ch.body.id as string;

  // the talker arrives between the cast and the round
  if (serverA) { serverA.kill('SIGTERM'); serverA = undefined; }
  await waitUntilPortIsQuiet(PORT_A);
  await startA('talker', true);

  const send = await j('POST', `/api/channels/${rt}/messages`, { content: 'Name one colour.' });
  const a1 = send.body.assistants[0].assistantMessageId;
  const a2 = send.body.assistants[1].assistantMessageId;

  const obs = observe('rt-entity1', a1);
  await new Promise((r) => setTimeout(r, 3000));

  // ── A1 — precondition: text delivered, turn hung, row still empty ─────────
  const atMark = await rows(rt);
  out.A1 = {
    talkerRequests: talkerReqs,
    observer: observerOut(obs),
    entity1Row: brief(rowOf(atMark, a1)),
    entity2Row: brief(rowOf(atMark, a2)),
    textDeltaConcatEqualsSent: observerOut(obs).textDeltaConcat === DELIVERED_TEXT,
  };

  // ── A2 — the other writer ────────────────────────────────────────────────
  const bLog = await startSecond('B-lever-default');
  const beforeStop = await rows(rt);
  out.A2 = {
    markedLine: markedLine(bLog),
    entity1Row: brief(rowOf(beforeStop, a1)),
    entity2Row: brief(rowOf(beforeStop, a2)),
    observerFramesSoFar: obs.frames.length,
  };

  // ── A3, A4, A5 — the mixed cell, one Stop ────────────────────────────────
  const stop = await j('POST', `/api/channels/${rt}/stop`, {});
  await new Promise((r) => setTimeout(r, 3000));
  const afterStop = await rows(rt);
  out.stopResponse = { status: stop.status, body: stop.body };
  out.A3 = { entity1After: brief(rowOf(afterStop, a1)) };
  out.A4 = { observer: observerOut(obs) };
  out.A5 = { entity2After: brief(rowOf(afterStop, a2)) };
  out.A6 = { count: afterStop.length, expected: 3 };

  out.ids = { rt, a1, a2 };
  obs.close();
  out.finishedAt = new Date().toISOString();
  fs.mkdirSync(path.join(HERE, 'captures'), { recursive: true });
  fs.writeFileSync(path.join(HERE, 'captures', 'mixed-cell.json'), JSON.stringify(out, null, 2));
  for (const f of fs.readdirSync(SCRATCH)) {
    if (f.endsWith('.log')) fs.copyFileSync(path.join(SCRATCH, f), path.join(HERE, 'captures', `mixed-${f}`));
  }

  const l = (s: string) => console.log(s);
  l('');
  l('unit-569abortcure — ADDENDUM DRIVE: the mixed cell, over real HTTP, with a talking upstream');
  l(`subject tree: ${out.subjectTree}   model: ${DEFAULT_MODEL}`);
  l(`product diff vs HEAD (packages/, scripts/): ${JSON.stringify(out.productDiffAgainstHead)}`);
  l(`text the upstream delivered: ${JSON.stringify(DELIVERED_TEXT)}  (${DELIVERED_TEXT.length} chars)`);
  l(`sweep sentence: ${out.explanationLength} chars, imported`);
  l('');
  l(`A1 talker requests: ${JSON.stringify(out.A1.talkerRequests)}`);
  l(`A1 observer: ${JSON.stringify(out.A1.observer.typeCounts)}  textDeltaConcat===sent: ${out.A1.textDeltaConcatEqualsSent}`);
  l(`A1 entity1 row at mark: ${JSON.stringify(out.A1.entity1Row)}`);
  l(`A1 entity2 row at mark: ${JSON.stringify(out.A1.entity2Row)}`);
  l('');
  l(`A2 second server's own line: ${JSON.stringify(out.A2.markedLine)}`);
  l(`A2 entity1 BEFORE the stop: ${JSON.stringify(out.A2.entity1Row)}`);
  l(`A2 entity2 BEFORE the stop: ${JSON.stringify(out.A2.entity2Row)}`);
  l(`A2 observer frames so far: ${out.A2.observerFramesSoFar}`);
  l('');
  l(`stop: HTTP ${out.stopResponse.status} ${JSON.stringify(out.stopResponse.body)}`);
  l(`A3 MIXED CELL entity1 after: ${JSON.stringify(out.A3.entity1After)}`);
  l(`A5 entity2 after:            ${JSON.stringify(out.A5.entity2After)}`);
  l(`A4 wire: ${JSON.stringify(out.A4.observer.typeCounts)} frames=${out.A4.observer.frameCount}`);
  out.A4.observer.frames.forEach((f: Frame) => l(`   [${f.atMs}ms] type=${f.type} len=${f.len} isDeliveredText=${f.isDeliveredText} isExplanation=${f.isExplanation}`));
  l('');
  l(`A6 row count ${out.A6.count} expected ${out.A6.expected}`);
  l('');
  l(`capture: ${path.join(HERE, 'captures', 'mixed-cell.json')}`);
}

async function stopSecond(): Promise<void> {
  if (!server2) return;
  try { server2.kill('SIGTERM'); } catch { /* already gone */ }
  server2 = undefined;
  await waitUntilPortIsQuiet(PORT_2);
}

const teardown = async () => {
  await stopSecond();
  if (serverA) serverA.kill('SIGTERM');
  for (const r of heldResponses) { try { r.end(); } catch { /* */ } }
  talker.close();
};

main()
  .then(async () => { await teardown(); process.exit(0); })
  .catch(async (err) => { console.error(err); try { await teardown(); } catch { /* */ } process.exit(1); });
