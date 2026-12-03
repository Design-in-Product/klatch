/**
 * `KLATCH_RAW_JSON` is validated at boot — driven against the real entrypoint,
 * not read off it.
 *
 * **Why this file exists.** `raw-json.ts`'s docblock claimed that an
 * unrecognised switch value makes "a misconfigured probe fail loudly on its
 * first reply." Theseus drove it (`docs/research/unit-559throwreach-2026-12-02/`)
 * and the claim was false in the shape it described: the only read was inside
 * `streamClaudeCore`, where the throw escaped as a rejection from a
 * fire-and-forget call — so the send route had **already answered 200**, had
 * already committed one `streaming` row per `@mention`ed entity, and the rows
 * stayed `streaming` with nothing in this server to reconcile them. Node's
 * unhandled-rejection policy then killed the process. Loud, but after the fact,
 * and with durable wreckage.
 *
 * The cure is to refuse at boot, before `getDb()` migrates anything and before
 * any route can insert a row. That is the same property `round251` establishes
 * for `PORT`, and these arms are deliberately the same shape as its
 * "a bad PORT fails before getDb() migrates anything" pair — including the
 * second arm, whose only job is to keep the first from being vacuous.
 *
 * **Driven, not read.** A source-order assertion ("the call appears above
 * `getDb()`") would pass against an entrypoint that never ran. These spawn the
 * real `index.ts` under `tsx` and read its exit code, its log and the filesystem.
 */

import { describe, it, expect, afterAll, beforeAll } from 'vitest';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawn, type ChildProcess } from 'child_process';
import { fileURLToPath } from 'url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const SERVER_ENTRY = path.join(REPO, 'packages/server/src/index.ts');
const TSX = path.join(REPO, 'node_modules/.bin/tsx');

let tmp: string;
beforeAll(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'unit559-boot-'));
});

type Spawned = { child: ChildProcess; log: string };
const alive: Spawned[] = [];

/**
 * `detached: true` so teardown can kill the process GROUP — `tsx` is a launcher
 * and the node process that binds the port is its child. Same helper shape and
 * same reason as `round251-the-port-is-a-lever-not-a-literal.test.ts`.
 */
function startServer(env: Record<string, string>, tag: string, unset: string[] = []): Spawned {
  const log = path.join(tmp, `${tag}.log`);
  const fd = fs.openSync(log, 'w');
  // `unset` really deletes the key from the child's environment. Passing `''`
  // instead would exercise the empty-value branch, which is a different claim —
  // `resolveRawJsonEnabled` treats empty and unset alike today, and an arm about
  // "unset" that silently tested "empty" could not notice if that stopped being
  // true.
  const childEnv: Record<string, string | undefined> = { ...process.env, ...env };
  for (const key of unset) delete childEnv[key];
  const child = spawn(TSX, [SERVER_ENTRY], {
    cwd: REPO,
    env: childEnv,
    stdio: ['ignore', fd, fd],
    detached: true,
  });
  const s = { child, log };
  alive.push(s);
  return s;
}

/** The port in the startup banner, or `null` if the child exited before printing one. */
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

/** Resolves with the child's exit code once it is gone. */
function waitForExit(s: Spawned, timeoutMs = 20_000): Promise<number | null> {
  if (s.child.exitCode !== null) return Promise.resolve(s.child.exitCode);
  return new Promise((resolve) => {
    const t = setTimeout(() => resolve(null), timeoutMs);
    s.child.once('exit', (code) => { clearTimeout(t); resolve(code); });
  });
}

function stop(s: Spawned) {
  try { if (s.child.pid) process.kill(-s.child.pid, 'SIGTERM'); } catch { /* already gone */ }
}

afterAll(() => {
  for (const s of alive) stop(s);
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* best effort */ }
});

/**
 * `PORT: '0'` throughout: the OS hands out a free port and the banner reports
 * the real one, so nothing here touches 3001. `KLATCH_RAW_JSON_DIR` is
 * relocated even on the arm that never sends a message, because the default
 * destination is a tracked path in `docs/`.
 */
function env(extra: Record<string, string>): Record<string, string> {
  return { PORT: '0', KLATCH_RAW_JSON_DIR: path.join(tmp, 'captures'), ...extra };
}

describe('a misconfigured KLATCH_RAW_JSON fails before getDb() migrates anything', () => {
  it('refuses to start, names the switch and the value, and does NOT create the database', async () => {
    const db = path.join(tmp, 'never-created.db');
    expect(fs.existsSync(db)).toBe(false);

    const s = startServer(env({ KLATCH_RAW_JSON: 'sure', KLATCH_DB: db }), 'bad-switch');
    const code = await waitForExit(s);
    const log = fs.readFileSync(s.log, 'utf8');

    expect(code).not.toBe(0);
    expect(log).toContain('KLATCH_RAW_JSON');
    // The offending value, quoted back. A message naming only the variable
    // leaves the operator hunting for which of several places set it.
    expect(log).toContain('"sure"');
    expect(log).toMatch(/not one of/);

    // The ordering claim, two-sided with the arm below. `getDb()` runs
    // `initSchema()` and `runMigrations()`, so reaching it is a WRITE; and a
    // bound port means a route could have inserted a `streaming` row. Neither
    // may happen on the way to failing.
    expect(fs.existsSync(db)).toBe(false);
    expect(log).not.toMatch(/Klatch server running/);
  }, 45_000);

  it('and the same spawn with a recognised value DOES start and create it — so the arm above is not vacuous', async () => {
    const db = path.join(tmp, 'is-created.db');
    expect(fs.existsSync(db)).toBe(false);

    const s = startServer(env({ KLATCH_RAW_JSON: '1', KLATCH_DB: db }), 'good-switch');
    const bound = await bannerPort(s);

    expect(bound).toBeGreaterThan(0);
    expect(fs.existsSync(db)).toBe(true);

    stop(s);
  }, 60_000);

  it('and with the switch unset — the state every existing checkout is in — it still starts', async () => {
    const db = path.join(tmp, 'unset-created.db');
    expect(fs.existsSync(db)).toBe(false);

    // Deleted from the child's environment, not set to `''`: `startServer`
    // spreads `process.env`, so an inherited value would decide this arm instead
    // of the absence it is about.
    const s = startServer(env({ KLATCH_DB: db }), 'unset-switch', ['KLATCH_RAW_JSON']);
    const bound = await bannerPort(s);

    expect(bound).toBeGreaterThan(0);
    expect(fs.existsSync(db)).toBe(true);

    stop(s);
  }, 60_000);
});
