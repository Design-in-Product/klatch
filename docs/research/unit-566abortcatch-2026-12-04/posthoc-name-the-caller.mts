/**
 * unit-566abortcatch — ADDENDUM 2, A5–A7: name the caller of the post-Stop connection.
 *
 * Predictions, the two hypotheses and the correction to my own ADDENDUM-RESULTS
 * are in ADDENDUM2-PREREG.md, committed before this file existed.
 *
 * Same experiment as `posthoc-sink-per-stop.mts` with ONE more observable: the
 * sink **reads** each connection's bytes and records them, and still never
 * writes, so the request still hangs and the shape under test is unchanged.
 *
 * No key material is written to `captures/`: the recorder keeps the request line
 * and the body's identifying fields, and drops every header.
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
const PORT_A = 54684;
const SINK_PORT = 54685;
const A = `http://127.0.0.1:${PORT_A}`;
const SCRATCH = path.join(REPO, '.testdata', `unit-566c-${crypto.randomBytes(4).toString('hex')}`);
const DB = path.join(SCRATCH, 'klatch.db');
fs.mkdirSync(SCRATCH, { recursive: true });

let serverA: ChildProcess | undefined;
reapOnExit(() => serverA);

const T0 = Date.now();
const step = (s: string) => console.error(`[${String(Date.now() - T0).padStart(6)}ms] ${s}`);

type Conn = { acceptedAtMs: number; requestLine: string; bodyBytes: number; body?: any; raw: string };
const conns: Conn[] = [];

/**
 * The sink: accept, READ, never write.
 *
 * The SDK sends headers and body; we keep the request line and the parsed JSON
 * body (which carries `system`, `messages` and `model`) and throw the headers
 * away unread into the record, since that is where the key would be.
 */
const sink = net.createServer((sock) => {
  const c: Conn = { acceptedAtMs: Date.now() - T0, requestLine: '', bodyBytes: 0, raw: '' };
  conns.push(c);
  let buf = '';
  sock.on('data', (chunk) => {
    buf += chunk.toString('utf8');
    if (!c.requestLine) c.requestLine = buf.split('\r\n')[0] ?? '';
    const sep = buf.indexOf('\r\n\r\n');
    if (sep >= 0) {
      const body = buf.slice(sep + 4);
      c.bodyBytes = Buffer.byteLength(body);
      c.raw = body;
      try { c.body = JSON.parse(body); } catch { /* partial body, keep raw */ }
    }
  });
  sock.on('error', () => { /* a client-side abort lands here */ });
});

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

/** Which entity does a captured body belong to, read off its own fields? */
const whose = (c: Conn) => {
  const sys = JSON.stringify(c.body?.system ?? '');
  const msgs = JSON.stringify(c.body?.messages ?? '');
  return {
    namesEntityOne: sys.includes('ENTITY-ONE-MARKER'),
    namesEntityTwo: sys.includes('ENTITY-TWO-MARKER'),
    hasSyntheticRoundtableContext: msgs.includes('The following responses have been given'),
    model: c.body?.model ?? null,
    messageCount: Array.isArray(c.body?.messages) ? c.body.messages.length : null,
  };
};

const out: Record<string, any> = { startedAt: new Date().toISOString(), portA: PORT_A, sinkPort: SINK_PORT, model: DEFAULT_MODEL };

async function main() {
  await requireAnUnoccupiedPort(PORT_A, 'unit-566 addendum2 (A)');
  await requireAnUnoccupiedPort(SINK_PORT, 'unit-566 addendum2 (reading sink)');
  await new Promise<void>((res, rej) => { sink.once('error', rej); sink.listen(SINK_PORT, '127.0.0.1', () => res()); });

  await startA('setup', false);
  const ents: string[] = [];
  for (const [n, marker] of [['One', 'ENTITY-ONE-MARKER'], ['Two', 'ENTITY-TWO-MARKER']]) {
    const e = await j('POST', '/api/entities', {
      name: `u566c ${n}`, model: DEFAULT_MODEL,
      systemPrompt: `${marker}. Answer in exactly one very short sentence.`,
    });
    if (e.status !== 200 && e.status !== 201) throw new Error(`entity create failed ${e.status}`);
    ents.push(e.body.id);
  }
  const ch = await j('POST', '/api/channels', { name: 'u566c rt (name the caller)', type: 'klatch', mode: 'roundtable', entityIds: ents });
  const rt = ch.body.id as string;

  if (serverA) { serverA.kill('SIGTERM'); serverA = undefined; }
  await waitUntilPortIsQuiet(PORT_A);
  await startA('sink', true);

  const send = await j('POST', `/api/channels/${rt}/messages`, { content: 'Name one colour.' });
  const a1 = send.body.assistants[0].assistantMessageId;
  const a2 = send.body.assistants[1].assistantMessageId;
  await new Promise((r) => setTimeout(r, 2500));
  const beforeCount = conns.length;

  const stop = await j('POST', `/api/channels/${rt}/stop`, {});
  const tStop = Date.now() - T0;
  await new Promise((r) => setTimeout(r, 5000));

  const pre = conns.slice(0, beforeCount);
  const post = conns.filter((c) => c.acceptedAtMs >= tStop);
  out.stop = { response: { status: stop.status, body: stop.body }, atMs: tStop };
  out.A5 = {
    connectionsBefore: beforeCount,
    connectionsTotal: conns.length,
    postStopRequestLines: post.map((c) => c.requestLine),
    postStopAcceptedAtMs: post.map((c) => c.acceptedAtMs),
  };
  out.A6 = { pre: pre.map(whose), post: post.map(whose) };
  out.A7 = {
    preBodyBytes: pre.map((c) => c.bodyBytes),
    postBodyBytes: post.map((c) => c.bodyBytes),
    identicalToPre: post.map((c) => pre.some((p) => p.raw.length > 0 && p.raw === c.raw)),
  };
  const rowsNow = (await j('GET', `/api/channels/${rt}/messages`)).body;
  const briefOf = (id: string) => {
    const r = rowsNow.find((m: any) => m.id === id);
    return r && { status: r.status, len: (r.content ?? '').length };
  };
  out.rowsAfter = { entity1: briefOf(a1), entity2: briefOf(a2) };
  out.ids = { rt, a1, a2 };
  out.finishedAt = new Date().toISOString();

  fs.mkdirSync(path.join(HERE, 'captures'), { recursive: true });
  fs.writeFileSync(path.join(HERE, 'captures', 'posthoc-name-the-caller.json'), JSON.stringify(out, null, 2));
  for (const f of fs.readdirSync(SCRATCH)) {
    if (f.endsWith('.log')) fs.copyFileSync(path.join(SCRATCH, f), path.join(HERE, 'captures', `addendum2-${f}`));
  }

  const l = (s: string) => console.log(s);
  l('');
  l('unit-566abortcatch — ADDENDUM 2 A5–A7   (reading sink: name the caller)');
  l(`Stop: HTTP ${out.stop.response.status} ${JSON.stringify(out.stop.response.body)} at ${tStop}ms`);
  l(`A5 connections before=${beforeCount} total=${conns.length}`);
  l(`   post-Stop request line(s): ${JSON.stringify(out.A5.postStopRequestLines)} accepted at ${JSON.stringify(out.A5.postStopAcceptedAtMs)}ms`);
  l(`A6 pre  : ${JSON.stringify(out.A6.pre)}`);
  l(`   post : ${JSON.stringify(out.A6.post)}`);
  l(`A7 body bytes pre=${JSON.stringify(out.A7.preBodyBytes)} post=${JSON.stringify(out.A7.postBodyBytes)} identicalToPre=${JSON.stringify(out.A7.identicalToPre)}`);
  l(`rows after: ${JSON.stringify(out.rowsAfter)}`);
  l('');
  l(`capture: ${path.join(HERE, 'captures', 'posthoc-name-the-caller.json')}`);
}

main()
  .then(() => { if (serverA) serverA.kill('SIGTERM'); sink.close(); process.exit(0); })
  .catch((err) => { console.error(err); if (serverA) serverA.kill('SIGTERM'); sink.close(); process.exit(1); });
