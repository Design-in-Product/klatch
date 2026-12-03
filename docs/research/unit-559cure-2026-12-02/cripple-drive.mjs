#!/usr/bin/env node
/**
 * unit-559cure — does each arm of the unit-559 cure actually read the thing it
 * claims to? Driven by crippling the cure one piece at a time and recording
 * which arms redden.
 *
 * **Why this exists.** The cure landed at `464f5661` and every arm is green. A
 * green arm over a cured subject is indistinguishable from a green arm over a
 * dead reader, which is the single most-filed defect on this seat's board. So
 * each cure gets a cripple, each cripple gets its own row, and there is an
 * UNCRIPPLED row at the top — a cripple table with no uncrippled row is all
 * green on a dead detector.
 *
 * **Restore discipline.** The cure is committed (`464f5661`) BEFORE this runs,
 * so `git checkout --` restores the cure rather than discarding it. That is the
 * ordering this seat has lost a measurement to before.
 *
 * Usage: `node docs/research/unit-559cure-2026-12-02/cripple-drive.mjs`
 */

import { execFileSync, spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const CLIENT = path.join(REPO, 'packages/server/src/claude/client.ts');
const INDEX = path.join(REPO, 'packages/server/src/index.ts');

const SEAM_TESTS = [
  'packages/server/src/__tests__/unit559-throw-reach.test.ts',
  'packages/server/src/__tests__/raw-json-writer.test.ts',
];
const BOOT_TESTS = ['packages/server/src/__tests__/unit559-boot-refuses-a-misconfigured-raw-json-switch.test.ts'];

/** The pre-`try` region of `streamClaudeCore` starts here. */
const EMITTER_LINE = '  const emitter = new EventEmitter();';
/** First statement inside the `try`, which is where the cure put it. */
const SET_INSIDE = '    activeStreams.set(assistantMessageId, emitter);';
/** The boot validation the cure added. */
const BOOT_CALL = '\nresolveRawJsonEnabled();';

/**
 * A pre-`try` throw that fires only in the misconfigured regime. Deliberately
 * NOT an unconditional throw: that would redden the valid regimes too, and an
 * arm that cannot run cannot be graded — it reads red without reading anything.
 */
const INJECTED = `  if (process.env.KLATCH_RAW_JSON === 'sure') throw new Error('injected pre-try throw');`;

const CRIPPLES = [
  {
    key: 'UNCRIPPLED',
    tests: [...SEAM_TESTS, ...BOOT_TESTS],
    apply: () => {},
    expect: 'all green — the subject as committed at 464f5661',
  },
  {
    key: 'B-resolve-back-pre-try',
    tests: SEAM_TESTS,
    // Reproduces the pre-cure throw POSITION with one inserted line: the switch
    // is read before the `try`, exactly as at 50ad9eec. The read inside the try
    // stays, so the only thing varied is where the throw escapes from.
    apply: () => patch(CLIENT, EMITTER_LINE, `  resolveRawJsonEnabled();\n${EMITTER_LINE}`),
    expect: 'P1(cured) + the raw-json table arm redden: the row hangs at `streaming` again',
  },
  {
    key: 'A1-future-pre-try-throw-set-inside',
    tests: SEAM_TESTS,
    apply: () => patch(CLIENT, EMITTER_LINE, `${INJECTED}\n${EMITTER_LINE}`),
    expect: 'P1(cured) reddens, P2(cured) stays GREEN — the registration is inside the try',
  },
  {
    key: 'A2-future-pre-try-throw-set-back-pre-try',
    tests: SEAM_TESTS,
    apply: () => {
      patch(CLIENT, SET_INSIDE, '');
      patch(CLIENT, EMITTER_LINE, `${EMITTER_LINE}\n  activeStreams.set(assistantMessageId, emitter);\n${INJECTED}`);
    },
    expect: 'P2(cured) ALSO reddens — this is the only row that grades the set-position cure',
  },
  {
    key: 'C-boot-validation-removed',
    tests: BOOT_TESTS,
    apply: () => patch(INDEX, BOOT_CALL, ''),
    expect: 'the boot refusal arm reddens: the server starts and creates the db',
  },
];

function patch(file, from, to) {
  const src = fs.readFileSync(file, 'utf8');
  const hits = src.split(from).length - 1;
  if (hits !== 1) throw new Error(`anchor appears ${hits}x in ${path.basename(file)}, expected exactly 1: ${JSON.stringify(from.slice(0, 60))}`);
  fs.writeFileSync(file, src.replace(from, to), 'utf8');
}

function restore() {
  execFileSync('git', ['-C', REPO, 'checkout', '--', CLIENT, INDEX]);
  const dirty = execFileSync('git', ['-C', REPO, 'diff', '--stat', '--', CLIENT, INDEX], { encoding: 'utf8' }).trim();
  if (dirty !== '') throw new Error(`restore left the subject dirty:\n${dirty}`);
}

/** Runs vitest and returns the failing arm titles, read off the FAIL lines. */
function drive(tests) {
  const r = spawnSync('npx', ['vitest', 'run', ...tests], { cwd: REPO, encoding: 'utf8', timeout: 300_000 });
  const out = `${r.stdout ?? ''}${r.stderr ?? ''}`;
  // The summary line is the measurement; an exit code off a run with no summary
  // line is a startup error, not a result.
  const summary = out.match(/Tests\s+(?:\x1b\[[0-9;]*m)*(.*)$/m);
  if (!summary) throw new Error(`no summary line — this is a startup error, not a measurement:\n${out.slice(-2000)}`);
  const strip = (s) => s.replace(/\x1b\[[0-9;]*m/g, '');
  const failed = [...out.matchAll(/FAIL\s+(?:\x1b\[[0-9;]*m)*(.*)/g)]
    .map((m) => strip(m[1]).trim())
    .map((l) => l.split('>').pop().trim())
    .filter((l) => l.length > 0);
  return { code: r.status, summary: strip(summary[1]).trim(), failed: [...new Set(failed)] };
}

restore();
const rows = [];
for (const c of CRIPPLES) {
  restore();
  c.apply();
  let row;
  try {
    row = { key: c.key, expect: c.expect, ...drive(c.tests) };
  } catch (err) {
    row = { key: c.key, expect: c.expect, code: null, summary: `DRIVE ERROR: ${err.message.split('\n')[0]}`, failed: [] };
  }
  restore();
  rows.push(row);
  console.log(`\n── ${row.key} ──────────────────────────────────────`);
  console.log(`  expected : ${row.expect}`);
  console.log(`  exit     : ${row.code}`);
  console.log(`  tests    : ${row.summary}`);
  console.log(`  reddened : ${row.failed.length === 0 ? '(none)' : ''}`);
  for (const f of row.failed) console.log(`             - ${f}`);
}

console.log('\n── subject restored ──────────────────────────────');
console.log(execFileSync('git', ['-C', REPO, 'status', '--short'], { encoding: 'utf8' }).trim() || '(clean)');
fs.writeFileSync(
  path.join(path.dirname(new URL(import.meta.url).pathname), 'cripple-drive.json'),
  JSON.stringify(rows, null, 2) + '\n',
  'utf8',
);
