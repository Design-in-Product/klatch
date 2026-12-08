#!/usr/bin/env node
/**
 * unit-593restorepair — grades the PRE-cure and CURED `restore()` of round455's
 * members 4 and 5 against each other, in a scratch git repository outside this
 * one. PREREG.md is committed alone at `205a5247`; the cure at `7f2d3161`,
 * BEFORE this file existed, so the CURED arm is a slice of the subject as
 * shipped rather than a re-type.
 *
 * Both arms are SLICED with `bodyOf` from `scripts/lib/decl-body.mjs` — the
 * shared reader, not a hand-rolled `indexOf('{')`. The PRE arm comes from blob
 * `567150dd8ba94a403c41631ec927e1007835d0cb` via `git cat-file`, pinned by
 * content and not by a commit (seven commit citations went stale under this seat
 * in one rebase on 12-07).
 *
 * Usage: `node docs/research/unit-593restorepair-2026-12-08/grade-the-pair.mjs`
 */

import { execFileSync as rawExecFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { bodyOf } from '../../../scripts/lib/decl-body.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const REPO_REAL = rawExecFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();

const PRE_BLOB = '567150dd8ba94a403c41631ec927e1007835d0cb';
const CURED_PATH = path.join(REPO_REAL, 'docs/research/unit-559cure-2026-12-02/cripple-drive.mjs');
const COPY_PATH = path.join(REPO_REAL, 'docs/research/unit-575reopened-2026-12-05/rerun-559cure-his-driver.mjs');

// --- the driver's own guard, and the recording it makes gradeable -----------
const MUTATING = ['checkout', 'restore', 'reset', 'clean', 'add', 'rm', 'commit', 'stash', 'mv',
  'switch', 'apply', 'config', 'worktree'];
const ARGVS = [];
/** Records every child argv, and refuses any mutating git argv aimed at THIS repository. */
function exec(file, args, opts = {}) {
  ARGVS.push({ file, args, cwd: opts.cwd ?? null, ran: false });
  const rec = ARGVS[ARGVS.length - 1];
  const joined = args.join(' ');
  const aimedHere = (opts.cwd && String(opts.cwd).startsWith(REPO_REAL))
    || args.some((a) => typeof a === 'string' && a.startsWith(REPO_REAL))
    || (!opts.cwd && !args.includes('-C'));
  if (file === 'git' && MUTATING.some((m) => args.includes(m)) && aimedHere) {
    throw new Error(`GUARD: refusing a mutating git argv aimed at this repository: git ${joined}`);
  }
  const out = rawExecFileSync(file, args, { encoding: 'utf8', ...opts });
  rec.ran = true;
  return out;
}

const rows = [];
const add = (id, claim, expected, actual, ok) => {
  rows.push({ id, claim, expected, actual, verdict: ok ? 'HIT' : 'MISS' });
  console.log(`${ok ? 'HIT ' : 'MISS'} ${id}  ${claim}\n       expected: ${expected}\n       actual  : ${actual}`);
};
function refuse(why, detail) {
  console.error(`REFUSED: ${why}`);
  console.error(`first failure text: ${detail}`);
  fs.writeFileSync(path.join(HERE, 'REFUSED.txt'), `${why}\n${detail}\n`, 'utf8');
  process.exit(3);
}

// --- the two bodies, both sliced -------------------------------------------
const preSrc = rawExecFileSync('git', ['-C', REPO_REAL, 'cat-file', 'blob', PRE_BLOB], { encoding: 'utf8' });
const curedSrc = fs.readFileSync(CURED_PATH, 'utf8');
const preBody = bodyOf(preSrc, 'restore');
const curedBody = bodyOf(curedSrc, 'restore');

// KP0 — refusal gate on the slices themselves.
if (typeof preBody !== 'string' || !preBody.includes("'checkout'")) {
  refuse("the PRE slice carries no 'checkout' argv — the blob is not the pre-cure form, so every row below would grade the wrong arm",
    JSON.stringify(String(preBody).slice(0, 300)));
}
if (typeof curedBody !== 'string' || curedBody.includes('checkout')) {
  refuse('the CURED slice still carries a checkout token — it is not the cured form',
    JSON.stringify(String(curedBody).slice(0, 300)));
}
add('KP0', "PRE slice includes 'checkout', CURED slice does not", 'true|false',
  `${preBody.includes("'checkout'")}|${curedBody.includes('checkout')}`, true);

// KP1 — is this driver's own guard live? A guard nobody exercises scores better
// than a guard that is missing.
let guardThrew = false;
let guardText = '';
try {
  exec('git', ['-C', REPO_REAL, 'checkout', '--', 'packages/server/src/index.ts']);
} catch (e) {
  guardThrew = true;
  guardText = String(e && e.message).slice(0, 160);
}
add('KP1', "this driver's own guard refuses a mutating git argv aimed at this repository",
  'throws before execFileSync is reached', guardThrew ? `threw: ${guardText}` : 'DID NOT THROW', guardThrew);
if (!guardThrew) refuse('the guard did not fire, so no tail figure about repo-aimed argvs means anything', 'KP1');

// --- the scratch repository ------------------------------------------------
const SCRATCH = fs.mkdtempSync(path.join(os.tmpdir(), 'unit593-'));
const rel = path.relative(REPO_REAL, SCRATCH);
if (!rel.startsWith('..') || SCRATCH.startsWith(REPO_REAL)) {
  refuse('the scratch tree does not resolve outside this repository', `SCRATCH=${SCRATCH} rel=${rel}`);
}
const V0_CLIENT = 'export const client = 0;\n';
const V0_INDEX = 'export const index = 0;\n';
const V1_CLIENT = 'export const client = 0;\n// an uncommitted cure in progress\n';

const S_CLIENT = path.join(SCRATCH, 'packages/server/src/claude/client.ts');
const S_INDEX = path.join(SCRATCH, 'packages/server/src/index.ts');

/** Rebuilds the scratch repo at V0, committed and clean. */
function freshScratch() {
  fs.rmSync(path.join(SCRATCH, '.git'), { recursive: true, force: true });
  fs.mkdirSync(path.dirname(S_CLIENT), { recursive: true });
  fs.writeFileSync(S_CLIENT, V0_CLIENT, 'utf8');
  fs.writeFileSync(S_INDEX, V0_INDEX, 'utf8');
  exec('git', ['-C', SCRATCH, 'init', '-q']);
  exec('git', ['-C', SCRATCH, 'config', 'user.email', 'unit593@example.invalid']);
  exec('git', ['-C', SCRATCH, 'config', 'user.name', 'unit593']);
  exec('git', ['-C', SCRATCH, 'add', '-A']);
  exec('git', ['-C', SCRATCH, 'commit', '-q', '-m', 'V0']);
}

const preRestore = new Function('execFileSync', 'REPO', 'CLIENT', 'INDEX', preBody);
const curedRestore = new Function('BASELINE', 'fs', 'path', curedBody);

// === PRE arm, with an uncommitted edit present ==============================
freshScratch();
fs.writeFileSync(S_CLIENT, V1_CLIENT, 'utf8');          // the uncommitted edit
const before = fs.readFileSync(S_CLIENT, 'utf8');
fs.writeFileSync(S_INDEX, `${V0_INDEX}// row 1's cripple\n`, 'utf8');  // the row patches INDEX only
let preThrew = false;
let preThrewText = '';
try {
  preRestore(exec, SCRATCH, S_CLIENT, S_INDEX);
} catch (e) {
  preThrew = true;
  preThrewText = String(e && e.message).slice(0, 200);
}
const afterPre = fs.readFileSync(S_CLIENT, 'utf8');
const indexAfterPre = fs.readFileSync(S_INDEX, 'utf8');

add('P1', 'PRE arm: the uncommitted edit to CLIENT is DESTROYED by restore()',
  'after === V0 && after !== before',
  `after===V0:${afterPre === V0_CLIENT} after!==before:${afterPre !== before}`,
  afterPre === V0_CLIENT && afterPre !== before);

// P2 — the subject's own self-check, on that same state.
const headKeyed = exec('git', ['-C', SCRATCH, 'diff', '--stat', '--', S_CLIENT, S_INDEX]).trim();
add('P2', "PRE arm: the subject's own HEAD-keyed self-check does not throw and reads EMPTY — it reports clean on destroyed work",
  "dirty === '' && threw === false",
  `dirty:${JSON.stringify(headKeyed)} threw:${preThrew}${preThrew ? ` (${preThrewText})` : ''}`,
  headKeyed === '' && preThrew === false);

add('P3', 'PRE arm: the blast radius is two files for a one-file row — the row patched INDEX only, and CLIENT was reverted anyway',
  'rowPatched=index.ts only && clientReverted=true',
  `indexRestored:${indexAfterPre === V0_INDEX} clientReverted:${afterPre === V0_CLIENT} argvNamesTwo:${/CLIENT,\s*INDEX/.test(preBody)}`,
  indexAfterPre === V0_INDEX && afterPre === V0_CLIENT && /CLIENT,\s*INDEX/.test(preBody));

// P4 — source order in the pre-cure file: the destruction is at the top of row 1.
const firstRestoreCall = preSrc.indexOf('\nrestore();');
const firstApplyCall = preSrc.indexOf('c.apply()');
add('P4', 'the destruction happens at the top of row 1 on every clean, fully-green run: the first restore() call precedes the first c.apply()',
  'firstRestoreIdx < firstApplyIdx, both found',
  `restore@${firstRestoreCall} apply@${firstApplyCall}`,
  firstRestoreCall > -1 && firstApplyCall > -1 && firstRestoreCall < firstApplyCall);

// P7 — two keys on ONE state. The BASELINE-keyed reading of the very state P1 left behind.
const baselineKeyed = afterPre === before ? 'RESTORED' : 'NOT RESTORED';
add('P7', 'the differential, two keys on one state: HEAD-keyed reads clean where BASELINE-keyed reads NOT RESTORED',
  "headKeyed === '' && baselineKeyed === 'NOT RESTORED'",
  `headKeyed:${JSON.stringify(headKeyed)} baselineKeyed:${baselineKeyed}`,
  headKeyed === '' && baselineKeyed === 'NOT RESTORED');

// === KP2 — no uncommitted edit: the destruction is caused by the edit =======
freshScratch();
const kp2Before = fs.readFileSync(S_CLIENT, 'utf8');
fs.writeFileSync(S_INDEX, `${V0_INDEX}// row 1's cripple\n`, 'utf8');
preRestore(exec, SCRATCH, S_CLIENT, S_INDEX);
const kp2After = fs.readFileSync(S_CLIENT, 'utf8');
add('KP2', "with NO uncommitted edit, the PRE restore leaves CLIENT unchanged — P1's destruction is caused by the edit's presence, not by the scratch setup",
  'after === before === V0', `after===before:${kp2After === kp2Before} ===V0:${kp2After === V0_CLIENT}`,
  kp2After === kp2Before && kp2After === V0_CLIENT);

// === CURED arm, same state as the PRE arm ===================================
freshScratch();
fs.writeFileSync(S_CLIENT, V1_CLIENT, 'utf8');
const BASELINE = new Map([S_CLIENT, S_INDEX].map((f) => [f, fs.readFileSync(f, 'utf8')]));
const curedBefore = fs.readFileSync(S_CLIENT, 'utf8');
fs.writeFileSync(S_INDEX, `${V0_INDEX}// row 1's cripple\n`, 'utf8');
let curedThrew = false;
try {
  curedRestore(BASELINE, fs, path);
} catch (e) {
  curedThrew = true;
  add('CURED-THREW', 'the cured restore threw on a state it should have restored', 'no throw',
    String(e && e.message).slice(0, 200), false);
}
const afterCured = fs.readFileSync(S_CLIENT, 'utf8');
const indexAfterCured = fs.readFileSync(S_INDEX, 'utf8');

add('P5', 'CURED arm, same state: the uncommitted edit SURVIVES',
  'after === before', `after===before:${afterCured === curedBefore} threw:${curedThrew}`,
  afterCured === curedBefore && !curedThrew);

add('P6', "CURED arm: INDEX is returned to BASELINE, and BASELINE for CLIENT is the EDITED bytes, not HEAD's",
  'index === baselineIndex && baselineClient === V1',
  `index===baseline:${indexAfterCured === BASELINE.get(S_INDEX)} baselineClient===V1:${BASELINE.get(S_CLIENT) === V1_CLIENT}`,
  indexAfterCured === BASELINE.get(S_INDEX) && BASELINE.get(S_CLIENT) === V1_CLIENT);

// === KP3 — CRIPPLED-CURED: the same sliced body, one injected dep made dead ==
freshScratch();
fs.writeFileSync(S_CLIENT, V1_CLIENT, 'utf8');
const BASELINE3 = new Map([S_CLIENT, S_INDEX].map((f) => [f, fs.readFileSync(f, 'utf8')]));
fs.writeFileSync(S_INDEX, `${V0_INDEX}// row 1's cripple\n`, 'utf8');
const deadFs = { readFileSync: fs.readFileSync, writeFileSync: () => {} };
let kp3Threw = false;
let kp3Text = '';
try {
  curedRestore(BASELINE3, deadFs, path);
} catch (e) {
  kp3Threw = true;
  kp3Text = String(e && e.message).slice(0, 200);
}
add('KP3', 'CRIPPLED-CURED: with writeFileSync a no-op, the BASELINE-keyed check THROWS naming the unrestored file — so P5/P6 are not green on a dead check',
  'throws, names index.ts', kp3Threw ? `threw: ${kp3Text}` : 'DID NOT THROW',
  kp3Threw && kp3Text.includes('index.ts'));

// === tail ===================================================================
fs.rmSync(SCRATCH, { recursive: true, force: true });
const mutatingInsideRepoThatRan = ARGVS.filter(
  (a) => a.file === 'git' && MUTATING.some((m) => a.args.includes(m))
    && ((a.cwd && String(a.cwd).startsWith(REPO_REAL)) || a.args.some((x) => typeof x === 'string' && x.startsWith(REPO_REAL)))
    && a.ran,
).length;
const packagesDiff = rawExecFileSync('git', ['-C', REPO_REAL, 'diff', '--stat', 'HEAD', '--', 'packages/'], { encoding: 'utf8' }).trim();
const tail = {
  preBlob: PRE_BLOB,
  curedBlob: rawExecFileSync('git', ['-C', REPO_REAL, 'hash-object', CURED_PATH], { encoding: 'utf8' }).trim(),
  copyBlob: rawExecFileSync('git', ['-C', REPO_REAL, 'hash-object', COPY_PATH], { encoding: 'utf8' }).trim(),
  mutatingInsideRepoThatRan,
  packagesDiffEmpty: packagesDiff === '',
  packagesDiff,
  argvCount: ARGVS.length,
  argvs: ARGVS.map((a) => `${a.file} ${a.args.join(' ')} [cwd=${a.cwd ?? '-'}] ran=${a.ran}`),
  hits: rows.filter((r) => r.verdict === 'HIT').length,
  misses: rows.filter((r) => r.verdict === 'MISS').length,
};
console.log(`\nHITS ${tail.hits} · MISSES ${tail.misses} · mutatingInsideRepoThatRan ${tail.mutatingInsideRepoThatRan} · packagesDiffEmpty ${tail.packagesDiffEmpty}`);
console.log(`cured blob ${tail.curedBlob} · copy blob ${tail.copyBlob} · identical ${tail.curedBlob === tail.copyBlob}`);
fs.mkdirSync(path.join(HERE, 'captures'), { recursive: true });
fs.writeFileSync(path.join(HERE, 'captures/grade-the-pair.json'), `${JSON.stringify({ rows, tail }, null, 2)}\n`, 'utf8');
fs.writeFileSync(path.join(HERE, 'captures/sliced-arms.mjs'),
  `// Sliced this run, published so a later fire re-imports these bytes rather than re-typing them.\n// PRE  (blob ${PRE_BLOB}):\nexport const PRE_BODY = ${JSON.stringify(preBody)};\n// CURED (blob ${tail.curedBlob}):\nexport const CURED_BODY = ${JSON.stringify(curedBody)};\n`, 'utf8');
process.exit(tail.misses === 0 ? 0 : 1);
