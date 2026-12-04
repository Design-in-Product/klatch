/**
 * unit-563 — the boot sweep marks a pre-boot orphan at boot, not 120 s later.
 *
 * **What this adds to a cure that already exists.** `routes/messages.ts`'s
 * orphan branch marks a `streaming` row `error` once an observer has waited out
 * `KLATCH_STREAM_MAX_WAIT_MS` with nothing claiming the row. That is the only
 * reconciliation this server had, and it needs somebody to open the message.
 * `db/boot-sweep.ts` adds the other half: at boot, **before `serve()`**, no
 * emitter and no claim exist in this process, so every `streaming` row in the
 * database belongs to a process that is gone — provable without a deadline,
 * because the proof is not about time. Reasoning, and the one configuration
 * that breaks the premise (two servers, one database), are in that module.
 *
 * Predictions registered in `docs/research/unit-563bootsweep-2026-12-03/PREREG.md`
 * at **`f9c30813`**, before a line of the sweep existed; the cripple matrix is
 * there too, predicted before any row ran. Table reproduced here so a reader of
 * this file alone can score it:
 *
 * | # | arm | predicted |
 * |---|-----|-----------|
 * | P1 | empty `streaming` row, swept | `error`, content **===** `INTERRUPTED_EXPLANATION` |
 * | P2 | `streaming` row **with** content | `error`, content **unchanged** |
 * | P3 | `complete` / `error` / `incomplete` rows alongside | all three untouched, status and content |
 * | P4 | the return value | exactly the two swept ids |
 * | P5 | re-query after | zero rows left at `streaming` |
 * | P6 | nothing to sweep | `marked: []`, nothing moved |
 * | P7 | `KLATCH_BOOT_SWEEP` `0`/`false`/`off` | disabled; row stays `streaming` |
 * | P8 | `KLATCH_BOOT_SWEEP=maybe` | throws, names variable and value |
 * | P9 | the route's orphan branch, driven | writes **the same const** this module exports |
 * | P10 | real boot over a planted DB | row `error` with the explanation — the call site, driven |
 * | P11 | the same boot with the lever off | banner, row still `streaming` |
 *
 * **P10/P11 are here because of unit-561's `C4`.** That cripple deleted the
 * production release of the pending-turn registry and the suite came back 12/12
 * green: all six arms drove the registry *by hand*, so they graded a module and
 * left its call sites ungraded. A boot sweep is the same shape — a function
 * worth nothing if nobody calls it — so the call site is driven against the real
 * entrypoint in the same commit as the function, rather than after a cripple
 * finds the hole.
 */

import { describe, it, expect, beforeEach, afterEach, afterAll, beforeAll } from 'vitest';
import './setup.js';
import fs from 'fs';
import os from 'os';
import path from 'path';
import Database from 'better-sqlite3';
import { spawn, type ChildProcess } from 'child_process';
import { fileURLToPath } from 'url';
import { createTestApp } from './app.js';
import { createChannel, insertMessage, getMessage, getMessages } from '../db/queries.js';
import {
  sweepOrphanedStreamingRows,
  resolveBootSweepEnabled,
  INTERRUPTED_EXPLANATION,
} from '../db/boot-sweep.js';
import { snapshotEnv, restoreEnv } from './env-snapshot.js';
import type { StreamEvent } from '@klatch/shared';

const ENV_KEYS = ['KLATCH_BOOT_SWEEP', 'KLATCH_STREAM_MAX_WAIT_MS'] as const;
let saved: Record<string, string | undefined>;

beforeEach(() => {
  saved = snapshotEnv(ENV_KEYS);
  delete process.env.KLATCH_BOOT_SWEEP;
});
afterEach(() => restoreEnv(saved));

/** A `streaming` row with the content given — the orphan shape. */
function plantStreaming(channelId: string, content: string): string {
  const msg = insertMessage(channelId, 'assistant', content, 'streaming', undefined);
  return msg.id;
}

describe('the boot sweep marks every streaming row and preserves what it finds', () => {
  it('P1 — an empty streaming row becomes error, carrying the shared explanation', () => {
    const ch = createChannel('sweep-p1', '');
    const id = plantStreaming(ch.id, '');

    const outcome = sweepOrphanedStreamingRows();

    expect(outcome.enabled).toBe(true);
    const row = getMessage(id);
    expect(row?.status).toBe('error');
    // An identity against the exported const, not a re-typed literal: a copy
    // change must not be able to pass here while the product says something
    // else. Same reason the route's event carries the same `const` its write
    // does (Theseus's P6, 12-03).
    expect(row?.content).toBe(INTERRUPTED_EXPLANATION);
  });

  it('P2 — a streaming row WITH content keeps its content', () => {
    const ch = createChannel('sweep-p2', '');
    // The shape `import/klatch-import.ts:399` produces: an imported row that
    // arrived mid-stream, with real text in it. A backstop that overwrites this
    // destroys the record it exists to protect.
    const text = 'Half a reply that really was said, and is worth keeping.';
    const id = plantStreaming(ch.id, text);

    sweepOrphanedStreamingRows();

    const row = getMessage(id);
    expect(row?.status).toBe('error');
    expect(row?.content).toBe(text);
    expect(row?.content).not.toBe(INTERRUPTED_EXPLANATION);
  });

  it('P3 — rows at complete, error and incomplete are untouched', () => {
    const ch = createChannel('sweep-p3', '');
    const done = insertMessage(ch.id, 'assistant', 'finished text', 'complete', undefined);
    const failed = insertMessage(ch.id, 'assistant', 'failed text', 'error', undefined);
    const cut = insertMessage(ch.id, 'assistant', 'cut-off text', 'incomplete', undefined);
    plantStreaming(ch.id, '');

    sweepOrphanedStreamingRows();

    expect(getMessage(done.id)).toMatchObject({ status: 'complete', content: 'finished text' });
    expect(getMessage(failed.id)).toMatchObject({ status: 'error', content: 'failed text' });
    expect(getMessage(cut.id)).toMatchObject({ status: 'incomplete', content: 'cut-off text' });
  });

  it('P4 — the outcome names exactly the ids it marked', () => {
    const ch = createChannel('sweep-p4', '');
    const a = plantStreaming(ch.id, '');
    const b = plantStreaming(ch.id, 'kept');
    insertMessage(ch.id, 'assistant', 'finished', 'complete', undefined);

    const outcome = sweepOrphanedStreamingRows();

    expect(outcome.enabled).toBe(true);
    if (!outcome.enabled) return; // narrowing; unreachable under the assert above
    expect([...outcome.marked].sort()).toEqual([a, b].sort());
  });

  it('P5 — no row is left at streaming afterwards', () => {
    const ch = createChannel('sweep-p5', '');
    plantStreaming(ch.id, '');
    plantStreaming(ch.id, 'kept');

    sweepOrphanedStreamingRows();

    // Read through the query layer the product uses rather than raw SQL, so this
    // reading cannot disagree with what the app would see.
    const stillStreaming = getMessages(ch.id).filter((m) => m.status === 'streaming');
    expect(stillStreaming.map((m) => m.id)).toEqual([]);
  });

  it('P6 — a database with nothing to sweep returns an empty list and moves nothing', () => {
    const ch = createChannel('sweep-p6', '');
    const done = insertMessage(ch.id, 'assistant', 'finished text', 'complete', undefined);

    const outcome = sweepOrphanedStreamingRows();

    expect(outcome.enabled).toBe(true);
    if (!outcome.enabled) return;
    expect(outcome.marked).toEqual([]);
    expect(getMessage(done.id)).toMatchObject({ status: 'complete', content: 'finished text' });
  });
});

describe('the lever', () => {
  it('P7 — 0, false and off disable the sweep, and the row stays streaming', () => {
    for (const value of ['0', 'false', 'off', 'OFF', ' false ']) {
      const ch = createChannel(`sweep-p7-${value.trim()}`, '');
      const id = plantStreaming(ch.id, '');
      process.env.KLATCH_BOOT_SWEEP = value;

      const outcome = sweepOrphanedStreamingRows();

      expect(outcome.enabled, `KLATCH_BOOT_SWEEP=${JSON.stringify(value)}`).toBe(false);
      expect(getMessage(id)?.status, `KLATCH_BOOT_SWEEP=${JSON.stringify(value)}`)
        .toBe('streaming');
    }
  });

  it('P7b — 1, true, on, unset and empty all leave it enabled', () => {
    for (const value of ['1', 'true', 'on', 'TRUE', '']) {
      process.env.KLATCH_BOOT_SWEEP = value;
      expect(resolveBootSweepEnabled(), JSON.stringify(value)).toBe(true);
    }
    delete process.env.KLATCH_BOOT_SWEEP;
    expect(resolveBootSweepEnabled(), 'unset').toBe(true);
  });

  it('P8 — an unrecognised value throws, names the variable and quotes the value', () => {
    for (const value of ['maybe', '2', 'yes', 'no', 'onn']) {
      process.env.KLATCH_BOOT_SWEEP = value;
      let err: unknown;
      try { resolveBootSweepEnabled(); } catch (e) { err = e; }
      expect(err, `KLATCH_BOOT_SWEEP=${JSON.stringify(value)} should throw`)
        .toBeInstanceOf(Error);
      const msg = (err as Error).message;
      expect(msg).toContain('KLATCH_BOOT_SWEEP');
      expect(msg).toContain(JSON.stringify(value));
    }
  });

  it('P8b — and the sweep itself refuses rather than silently sweeping', () => {
    const ch = createChannel('sweep-p8b', '');
    const id = plantStreaming(ch.id, '');
    process.env.KLATCH_BOOT_SWEEP = 'maybe';

    expect(() => sweepOrphanedStreamingRows()).toThrow(/KLATCH_BOOT_SWEEP/);
    expect(getMessage(id)?.status).toBe('streaming');
  });
});

describe('P9 — the route and the sweep write the same sentence', () => {
  it('the orphan branch writes the const this module exports', async () => {
    process.env.KLATCH_STREAM_MAX_WAIT_MS = '300';
    const app = createTestApp();
    const ch = createChannel('sweep-p9', '');
    const id = plantStreaming(ch.id, '');

    const res = await app.request(`/api/messages/${id}/stream`);
    const text = await res.text();
    const events = text
      .split('\n')
      .filter((l) => l.startsWith('data:'))
      .map((l) => JSON.parse(l.slice('data:'.length).trim()) as StreamEvent);

    // The identity, both ways: what the row got and what the wire carried are
    // the same value this module exports. A duplicated literal with identical
    // bytes also satisfies this (registered as `C6` in the PREREG, predicted
    // all-green) — what it catches is the two **drifting**, which is the failure
    // that actually happened on this file on 12-03.
    expect(getMessage(id)?.content).toBe(INTERRUPTED_EXPLANATION);
    expect(events.at(-1)).toMatchObject({ type: 'error', content: INTERRUPTED_EXPLANATION });
  }, 15_000);
});

// ── P10/P11: the call site, driven against the real entrypoint ────────────────
//
// Same spawn shape, and the same `detached: true` reason, as
// `unit559-boot-refuses-a-misconfigured-raw-json-switch.test.ts` and
// `round251-the-port-is-a-lever-not-a-literal.test.ts`: `tsx` is a launcher, so
// teardown has to kill the process group.

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const SERVER_ENTRY = path.join(REPO, 'packages/server/src/index.ts');
const TSX = path.join(REPO, 'node_modules/.bin/tsx');

let tmp: string;
beforeAll(() => { tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'unit563-boot-')); });

type Spawned = { child: ChildProcess; log: string };
const alive: Spawned[] = [];

function startServer(env: Record<string, string>, tag: string): Spawned {
  const log = path.join(tmp, `${tag}.log`);
  const fd = fs.openSync(log, 'w');
  const child = spawn(TSX, [SERVER_ENTRY], {
    cwd: REPO,
    env: { ...process.env, PORT: '0', ...env },
    stdio: ['ignore', fd, fd],
    detached: true,
  });
  const s = { child, log };
  alive.push(s);
  return s;
}

async function bannerPort(s: Spawned, timeoutMs = 45_000): Promise<number | null> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const txt = fs.existsSync(s.log) ? fs.readFileSync(s.log, 'utf8') : '';
    const m = txt.match(/Klatch server running on http:\/\/localhost:(\d+)/);
    if (m) return Number(m[1]);
    if (s.child.exitCode !== null) return null;
    await new Promise((r) => setTimeout(r, 150));
  }
  return null;
}

function stop(s: Spawned) {
  try { if (s.child.pid) process.kill(-s.child.pid, 'SIGTERM'); } catch { /* already gone */ }
}

afterAll(() => {
  for (const s of alive) stop(s);
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* best effort */ }
});

/**
 * Plant an orphan in a **file** database the way a dead process leaves one.
 *
 * The schema comes from a first real boot rather than from a copy of
 * `initSchema` in this file: a hand-written CREATE TABLE here would let this arm
 * pass against a schema the product no longer has.
 */
async function plantOrphanInFileDb(tag: string): Promise<{ db: string; id: string }> {
  const db = path.join(tmp, `${tag}.db`);
  const first = startServer({ KLATCH_DB: db }, `${tag}-schema`);
  const bound = await bannerPort(first);
  expect(bound, 'the schema-creating boot must come up').toBeGreaterThan(0);
  stop(first);
  // The handle has to be closed by the dying process before this one writes.
  await new Promise((r) => setTimeout(r, 400));

  const handle = new Database(db);
  handle.pragma('foreign_keys = ON');
  const channelId = `ch-${tag}`;
  const id = `msg-${tag}`;
  handle.prepare('INSERT INTO channels (id, name) VALUES (?, ?)').run(channelId, tag);
  handle
    .prepare("INSERT INTO messages (id, channel_id, role, content, status) VALUES (?, ?, 'assistant', '', 'streaming')")
    .run(id, channelId);
  handle.close();
  return { db, id };
}

function readRow(db: string, id: string): { status: string; content: string } {
  const handle = new Database(db, { readonly: true });
  const row = handle
    .prepare<[string], { status: string; content: string }>(
      'SELECT status, content FROM messages WHERE id = ?')
    .get(id);
  handle.close();
  if (!row) throw new Error(`planted row ${id} is gone`);
  return row;
}

describe('P10/P11 — the entrypoint actually calls it', () => {
  it('P10 — a real boot over a planted orphan marks it error with the explanation', async () => {
    const { db, id } = await plantOrphanInFileDb('p10');
    expect(readRow(db, id).status, 'the plant must start at streaming').toBe('streaming');

    const s = startServer({ KLATCH_DB: db }, 'p10-sweep');
    const bound = await bannerPort(s);
    expect(bound).toBeGreaterThan(0);
    stop(s);
    await new Promise((r) => setTimeout(r, 400));

    const row = readRow(db, id);
    expect(row.status).toBe('error');
    expect(row.content).toBe(INTERRUPTED_EXPLANATION);
  }, 120_000);

  it('P11 — the same boot with KLATCH_BOOT_SWEEP=0 leaves it streaming', async () => {
    const { db, id } = await plantOrphanInFileDb('p11');

    const s = startServer({ KLATCH_DB: db, KLATCH_BOOT_SWEEP: '0' }, 'p11-no-sweep');
    const bound = await bannerPort(s);
    expect(bound, 'the lever must not stop the server from starting').toBeGreaterThan(0);
    stop(s);
    await new Promise((r) => setTimeout(r, 400));

    // P10 and P11 differ in one environment variable and nothing else. Without
    // this arm, P10 is satisfied by a sweep nobody can switch off — and, worse,
    // a P10 that passed for some unrelated reason would have no foil.
    const row = readRow(db, id);
    expect(row.status).toBe('streaming');
    expect(row.content).toBe('');
  }, 120_000);
});
