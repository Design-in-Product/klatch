/**
 * unit-563 cripple matrix driver — six rows, each one a single-string edit to a
 * production file, the arms re-run, and the file restored from `HEAD`.
 *
 * **Restoring from `HEAD` is safe here and would not have been an hour ago:**
 * the cure is committed and pushed (`a1228fae`) before this script's first row
 * runs, so `git checkout --` cannot discard it. Writing the restore any other
 * way is how a cripple eats the thing it was grading.
 *
 * Each row prints: the row's name, whether the edit applied (a cripple that did
 * not apply is a dead row, never a green one), and the per-arm verdict read out
 * of vitest's own output rather than from the exit code — an exit status alone
 * cannot say WHICH arm reddened, and a row whose predicted-red set is the point
 * needs that.
 *
 * Usage: `node docs/research/unit-563bootsweep-2026-12-03/cripple-matrix.mjs`
 */

import { execFileSync, spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const OUT = path.join(REPO, 'docs/research/unit-563bootsweep-2026-12-03/captures');
const SWEEP = 'packages/server/src/db/boot-sweep.ts';
const INDEX = 'packages/server/src/index.ts';
const ROUTE = 'packages/server/src/routes/messages.ts';
const ARMS = 'src/__tests__/unit563-boot-sweep-orphaned-streaming-rows.test.ts';

fs.mkdirSync(OUT, { recursive: true });

/** @type {{name: string, file: string, from: string, to: string, predicted: string}[]} */
const ROWS = [
  {
    name: 'C1-no-where',
    file: SWEEP,
    from: "SELECT id, content FROM messages WHERE status = 'streaming'",
    to: 'SELECT id, content FROM messages',
    predicted: 'P3, P6 (P4 flagged uncertain in the prereg)',
  },
  {
    name: 'C2-flat-explanation',
    file: SWEEP,
    from: 'updateMessage(row.id, row.content || INTERRUPTED_EXPLANATION, \'error\')',
    to: 'updateMessage(row.id, INTERRUPTED_EXPLANATION, \'error\')',
    predicted: 'P2',
  },
  {
    name: 'C3-lever-ignored',
    file: SWEEP,
    from: 'if (!resolveBootSweepEnabled()) return { enabled: false };',
    to: 'void resolveBootSweepEnabled;',
    predicted: 'P7, P11 (P8 green)',
  },
  {
    name: 'C4-no-call-site',
    file: INDEX,
    from: 'const sweep = sweepOrphanedStreamingRows();',
    to: 'const sweep = { enabled: true, marked: [] };',
    predicted: 'P10',
  },
  {
    name: 'C5-lever-accepts-anything',
    file: SWEEP,
    from: '  throw new Error(\n    `KLATCH_BOOT_SWEEP is set to',
    to: '  return true;\n  throw new Error(\n    `KLATCH_BOOT_SWEEP is set to',
    predicted: 'P8',
  },
  {
    name: 'C6-route-own-literal',
    file: ROUTE,
    from: 'const body = final.content || INTERRUPTED_EXPLANATION;',
    to: "const body = final.content || ('This reply was interrupted — the server stopped before it finished, ' + 'and nothing was left running to resume it.');",
    predicted: 'NONE — registered as a prediction of P9\'s own weakness',
  },
];

function restore(file) {
  execFileSync('git', ['checkout', '--', file], { cwd: REPO });
}

const strip = (s) => s.replace(/\x1b\[[0-9;]*m/g, '');

for (const row of ROWS) {
  const abs = path.join(REPO, row.file);
  const before = fs.readFileSync(abs, 'utf8');
  if (!before.includes(row.from)) {
    console.log(`\n=== ${row.name}: DEAD ROW — anchor not found in ${row.file}`);
    console.log(`    anchor: ${JSON.stringify(row.from.slice(0, 80))}`);
    continue;
  }
  fs.writeFileSync(abs, before.replace(row.from, row.to));

  const run = spawnSync('npx', ['vitest', 'run', ARMS, '--root', 'packages/server'], {
    cwd: REPO, encoding: 'utf8', env: process.env,
  });
  const text = strip((run.stdout ?? '') + (run.stderr ?? ''));
  fs.writeFileSync(path.join(OUT, `${row.name}.txt`), text);
  restore(row.file);

  const failed = [...text.matchAll(/^\s*(?:×|✗|FAIL)\s*(.+)$/gm)].map((m) => m[1].trim());
  const counts = text.match(/Tests\s+(.+)$/m)?.[1]?.trim() ?? '(no Tests line)';
  console.log(`\n=== ${row.name}`);
  console.log(`    predicted red: ${row.predicted}`);
  console.log(`    counts:        ${counts}`);
  console.log(`    exit:          ${run.status}`);
  if (failed.length === 0) console.log('    reddened:      NONE');
  for (const f of failed) console.log(`    red: ${f}`);

  const dirty = execFileSync('git', ['diff', 'HEAD', '--stat', '--', row.file], {
    cwd: REPO, encoding: 'utf8',
  }).trim();
  console.log(`    restored:      ${dirty === '' ? 'clean' : `NOT CLEAN -> ${dirty}`}`);
}

console.log('\nAll rows done. Production diff over packages/ after the matrix:');
console.log(execFileSync('git', ['diff', 'HEAD', '--stat', '--', 'packages'], {
  cwd: REPO, encoding: 'utf8',
}).trim() || '(empty)');
