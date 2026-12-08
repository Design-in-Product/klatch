/**
 * unit-563 cripple matrix driver — six rows, each one a single-string edit to a
 * production file, the arms re-run, and the file restored to **the bytes this
 * driver itself read at the top of the row** (NOT to `HEAD`; see `restore`).
 *
 * **CORRECTED 2026-12-07 by `docs/research/unit-588cripplerestore-2026-12-07`.**
 * This docblock used to argue: *"Restoring from `HEAD` is safe here and would
 * not have been an hour ago: the cure is committed and pushed (`a1228fae`)
 * before this script's first row runs, so `git checkout --` cannot discard it."*
 * That argument was sound about the tree at the moment it was written and
 * **nothing in this file carried it forward** — a safety argument in a docblock
 * protects the run it was written for and nothing after it. Reported by Theseus
 * (12-07 15:0x memo §1) as a second member of `round455`'s class; the file is
 * this seat's own, sole author, so the cure was this seat's to make.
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

// Taken BEFORE the first row, so the tail can say whether the matrix moved `packages/` rather than
// whether `packages/` is clean. unit-588 `P4`: those are different questions for a seat who starts
// with uncommitted work, and this file used to conflate them.
const packagesBefore = execFileSync('git', ['diff', 'HEAD', '--stat', '--', 'packages'], {
  cwd: REPO, encoding: 'utf8',
}).trim();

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

/**
 * Put back the bytes this driver read at the top of the row — **not `HEAD`.**
 *
 * The form this replaced was `execFileSync('git', ['checkout','--',file], { cwd: REPO })`, and it
 * had no guard of any kind. `git checkout --` restores to `HEAD`, which is the wrong target
 * whenever the seat running the matrix holds an uncommitted edit to one of the three production
 * files: that edit is destroyed, and the row's own `restored:` line reads **`clean`**, because
 * after a checkout the file does match `HEAD`. Both halves measured, not reasoned —
 * `docs/research/unit-588cripplerestore-2026-12-07` sliced this function out of this file and drove
 * it against a scratch repository: `P1` destroyed, `P2` printed `clean` in that same case, `P3` the
 * content restore preserved the edit byte for byte, `P5` the two forms are byte-identical on a
 * clean start, so this costs the only path the matrix has ever been run on nothing.
 *
 * `before` is the row's own `fs.readFileSync` below, which is already taken AFTER any pre-existing
 * uncommitted edit. No `git` subcommand that can destroy anything remains in this file.
 */
function restore(file, before) {
  fs.writeFileSync(path.join(REPO, file), before);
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
  restore(row.file, before);

  const failed = [...text.matchAll(/^\s*(?:×|✗|FAIL)\s*(.+)$/gm)].map((m) => m[1].trim());
  const counts = text.match(/Tests\s+(.+)$/m)?.[1]?.trim() ?? '(no Tests line)';
  console.log(`\n=== ${row.name}`);
  console.log(`    predicted red: ${row.predicted}`);
  console.log(`    counts:        ${counts}`);
  console.log(`    exit:          ${run.status}`);
  if (failed.length === 0) console.log('    reddened:      NONE');
  for (const f of failed) console.log(`    red: ${f}`);

  // Keyed on `before`, NOT on `HEAD` — unit-588's `P4`, registered against the simple cure and
  // landed. A HEAD-keyed check reads `NOT CLEAN` on a perfectly correct restore whenever the seat
  // started dirty, and (the worse half, `P2`) reads `clean` on a destroyed edit. The question this
  // line is here to answer is "did the row put the file back", and only `before` can answer it.
  const after = fs.readFileSync(abs, 'utf8');
  console.log(`    restored:      ${after === before ? 'exact (pre-row bytes)' : `NOT RESTORED -> ${abs}`}`);
}

// Keyed on the pre-matrix reading, so this answers "did the matrix change the tree" rather than
// "is the tree clean" — the second question has a different answer for a seat who started dirty,
// and it is not the question this tail exists to ask.
const packagesAfter = execFileSync('git', ['diff', 'HEAD', '--stat', '--', 'packages'], {
  cwd: REPO, encoding: 'utf8',
}).trim();
console.log('\nAll rows done. Production diff over packages/:');
console.log(`    before the matrix: ${packagesBefore || '(empty)'}`);
console.log(`    after the matrix:  ${packagesAfter || '(empty)'}`);
console.log(`    matrix moved packages/: ${packagesAfter === packagesBefore ? 'NO' : 'YES — investigate'}`);
