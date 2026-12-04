/**
 * unit-567 B1 — capture the boot sweep's console sentence from the real server.
 *
 * `index.ts` has no vitest harness: the line under test runs between `getDb()`
 * and `serve()` in the entrypoint itself. So this arm boots the actual server
 * process, against a temp `KLATCH_DB` on a spare port, and reads the sentence
 * out of its stdout. Nothing is asserted in prose — `captures/boot.out` holds
 * the bytes and `captures/boot.json` the verdicts.
 *
 * Three cells, in order, because the sweep has to be shown firing *and* not
 * firing for the sentence's presence to mean anything:
 *
 *   A — fresh DB, no rows at all: no `Marked` line
 *   B — one planted `streaming` row: the singular branch
 *   C — three planted `streaming` rows: the plural branch
 *
 * Run: `npx tsx docs/research/unit-567abortcatch-2026-12-04/boot-capture.mts`
 */

import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import Database from 'better-sqlite3';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const REPO = path.resolve(HERE, '../../..');
const ENTRY = path.join(REPO, 'packages/server/src/index.ts');
const PORT = '54567';

const dir = mkdtempSync(path.join(tmpdir(), 'unit567-'));
const dbPath = path.join(dir, 'klatch.db');

/** Boot the real server, collect stdout until it says it is listening, stop it. */
function boot(label: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['--import', 'tsx', ENTRY], {
      cwd: REPO,
      env: { ...process.env, KLATCH_DB: dbPath, PORT, ANTHROPIC_API_KEY: 'sk-ant-unit567-not-used' },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let out = '';
    const done = (err?: Error) => {
      try {
        child.kill('SIGTERM');
      } catch {
        /* already gone */
      }
      err ? reject(err) : resolve(out);
    };
    child.stdout.on('data', (b) => {
      out += b.toString();
      if (out.includes('Klatch server running')) setTimeout(() => done(), 150);
    });
    child.stderr.on('data', (b) => {
      out += b.toString();
    });
    child.on('error', done);
    const timer = setTimeout(() => done(new Error(`${label}: server never announced itself`)), 30000);
    child.on('exit', () => clearTimeout(timer));
  });
}

function plantStreamingRows(n: number) {
  const db = new Database(dbPath);
  const channelId = `c-unit567-${n}`;
  db.prepare('INSERT OR IGNORE INTO channels (id, name) VALUES (?, ?)').run(channelId, `unit567-${n}`);
  for (let i = 0; i < n; i++) {
    db.prepare(
      "INSERT INTO messages (id, channel_id, role, content, status) VALUES (?, ?, 'assistant', '', 'streaming')"
    ).run(`m-unit567-${n}-${i}`, channelId);
  }
  const live = db
    .prepare("SELECT COUNT(*) AS c FROM messages WHERE status = 'streaming'")
    .get() as { c: number };
  db.close();
  return live.c;
}

const PRE_REWORD = 'left behind by a previous run';
const markedLine = (out: string) => out.split('\n').find((l) => l.startsWith('Marked ')) ?? null;

const cells: Array<Record<string, unknown>> = [];
let log = '';

// A — fresh database, nothing to sweep.
const outA = await boot('A');
log += `===== CELL A — fresh database =====\n${outA}\n`;
cells.push({
  cell: 'A',
  plantedStreamingRows: 0,
  markedLine: markedLine(outA),
  hasMarkedLine: markedLine(outA) !== null,
  containsPreRewordClause: outA.includes(PRE_REWORD),
});

// B — one orphan: the singular branch, which no capture has ever held.
const liveB = plantStreamingRows(1);
const outB = await boot('B');
log += `===== CELL B — ${liveB} planted streaming row =====\n${outB}\n`;
cells.push({
  cell: 'B',
  plantedStreamingRows: liveB,
  markedLine: markedLine(outB),
  containsPreRewordClause: outB.includes(PRE_REWORD),
});

// C — three orphans: the plural branch, the one Theseus has pre-reword bytes for.
const liveC = plantStreamingRows(3);
const outC = await boot('C');
log += `===== CELL C — ${liveC} planted streaming rows =====\n${outC}\n`;
cells.push({
  cell: 'C',
  plantedStreamingRows: liveC,
  markedLine: markedLine(outC),
  containsPreRewordClause: outC.includes(PRE_REWORD),
});

// The cripple matrix re-runs this driver with the sentence reverted (its C8
// row), and a published capture must not hold the last arm driven. So the
// destination is overridable and the matrix points it at a scratch directory:
// `captures/boot.out` only ever holds the uncrippled tree.
const capturesDir = process.env.UNIT567_CAPTURE_DIR ?? path.join(HERE, 'captures');
mkdirSync(capturesDir, { recursive: true });
writeFileSync(path.join(capturesDir, 'boot.out'), log);
writeFileSync(
  path.join(capturesDir, 'boot.json'),
  JSON.stringify({ when: new Date().toISOString(), dbPath, port: PORT, cells }, null, 2) + '\n'
);

for (const c of cells) console.log(JSON.stringify(c));
console.log(`captures written to ${capturesDir}`);
