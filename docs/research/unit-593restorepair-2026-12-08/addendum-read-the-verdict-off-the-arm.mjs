#!/usr/bin/env node
/**
 * unit-593restorepair addendum — reads `P7`'s BASELINE-keyed verdict off the ARM
 * instead of hand-typing it. ADDENDUM.md is committed at `0df19d1f`, before this
 * file existed. Run 1's captures (`f62ea423`) are read, never written.
 *
 * The reader here is run 1's PUBLISHED slice re-imported from
 * `captures/sliced-arms.mjs` — not re-sliced, not re-typed.
 *
 * Usage: `node docs/research/unit-593restorepair-2026-12-08/addendum-read-the-verdict-off-the-arm.mjs`
 */

import { execFileSync as rawExecFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { bodyOf } from '../../../scripts/lib/decl-body.mjs';
import { CURED_BODY } from './captures/sliced-arms.mjs';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const REPO_REAL = rawExecFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const CURED_PATH = path.join(REPO_REAL, 'docs/research/unit-559cure-2026-12-02/cripple-drive.mjs');

const MUTATING = ['checkout', 'restore', 'reset', 'clean', 'add', 'rm', 'commit', 'stash', 'mv',
  'switch', 'apply', 'config', 'worktree'];
const ARGVS = [];
function exec(file, args, opts = {}) {
  ARGVS.push({ file, args, cwd: opts.cwd ?? null, ran: false });
  const rec = ARGVS[ARGVS.length - 1];
  const aimedHere = (opts.cwd && String(opts.cwd).startsWith(REPO_REAL))
    || args.some((a) => typeof a === 'string' && a.startsWith(REPO_REAL))
    || (!opts.cwd && !args.includes('-C'));
  if (file === 'git' && MUTATING.some((m) => args.includes(m)) && aimedHere) {
    throw new Error(`GUARD: refusing a mutating git argv aimed at this repository: git ${args.join(' ')}`);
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
  fs.writeFileSync(path.join(HERE, 'REFUSED-ADDENDUM.txt'), `${why}\n${detail}\n`, 'utf8');
  process.exit(3);
}

// --- KQ2 / A4: the imported slice IS the shipped body ----------------------
const freshSlice = bodyOf(fs.readFileSync(CURED_PATH, 'utf8'), 'restore');
if (typeof CURED_BODY !== 'string' || CURED_BODY.length === 0) {
  refuse('the published slice did not import as a non-empty string', JSON.stringify(CURED_BODY));
}
const kq2 = CURED_BODY === freshSlice;
add('KQ2', 'the imported CURED_BODY equals bodyOf() of the committed file — the reader is the shipped body',
  'identical', `identical:${kq2} importedLen:${CURED_BODY.length} freshLen:${String(freshSlice).length}`, kq2);
if (!kq2) refuse('the published slice is not the shipped body, so every row below grades a stale arm', 'KQ2');

const captureBlob = rawExecFileSync('git', ['-C', REPO_REAL, 'hash-object', path.join(HERE, 'captures/sliced-arms.mjs')], { encoding: 'utf8' }).trim();
add('A4', "A1's reader is run 1's published slice re-imported, not re-sliced and not re-typed",
  'imported from captures/sliced-arms.mjs, blob recorded',
  `imported:true blob:${captureBlob}`, true);

// --- the scratch repo, rebuilt to P1's exact post-destruction state --------
const SCRATCH = fs.mkdtempSync(path.join(os.tmpdir(), 'unit593add-'));
const rel = path.relative(REPO_REAL, SCRATCH);
if (!rel.startsWith('..') || SCRATCH.startsWith(REPO_REAL)) {
  refuse('the scratch tree does not resolve outside this repository', `SCRATCH=${SCRATCH} rel=${rel}`);
}
const V0_CLIENT = 'export const client = 0;\n';
const V0_INDEX = 'export const index = 0;\n';
const V1_CLIENT = 'export const client = 0;\n// an uncommitted cure in progress\n';
const S_CLIENT = path.join(SCRATCH, 'packages/server/src/claude/client.ts');
const S_INDEX = path.join(SCRATCH, 'packages/server/src/index.ts');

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

const curedRestore = new Function('BASELINE', 'fs', 'path', CURED_BODY);
const deadFs = { readFileSync: fs.readFileSync, writeFileSync: () => {} };

/**
 * `P1`'s state, rebuilt: BASELINE holds the edited CLIENT bytes, and the tree has
 * been reverted to HEAD by a checkout — the edit gone, CLIENT matching HEAD.
 */
function postDestructionState() {
  freshScratch();
  fs.writeFileSync(S_CLIENT, V1_CLIENT, 'utf8');
  const BASELINE = new Map([S_CLIENT, S_INDEX].map((f) => [f, fs.readFileSync(f, 'utf8')]));
  fs.writeFileSync(S_INDEX, `${V0_INDEX}// row 1's cripple\n`, 'utf8');
  exec('git', ['-C', SCRATCH, 'checkout', '--', S_CLIENT, S_INDEX]);   // the pre-cure restore
  return BASELINE;
}

// --- A1: the BASELINE-keyed verdict, read off the arm ----------------------
const B1 = postDestructionState();
let a1Threw = false;
let a1Text = '';
try {
  curedRestore(B1, deadFs, path);
} catch (e) {
  a1Threw = true;
  a1Text = String(e && e.message).slice(0, 200);
}
add('A1', "the shipped cured body with the repair crippled, over P1's exact state, THROWS naming client.ts — the verdict read off the arm, not hand-typed",
  'throws, message contains client.ts', a1Threw ? `threw: ${a1Text}` : 'DID NOT THROW',
  a1Threw && a1Text.includes('client.ts'));

// --- A2: the HEAD-keyed key on that same state ----------------------------
const headKeyed = exec('git', ['-C', SCRATCH, 'diff', '--stat', '--', S_CLIENT, S_INDEX]).trim();
add('A2', "the HEAD-keyed key on the SAME state reads empty — both halves of P7's differential now measured, neither re-typed",
  "''", JSON.stringify(headKeyed), headKeyed === '');

// --- A3: the uncrippled cured body repairs, which is why A1 must cripple ---
const B3 = postDestructionState();
let a3Threw = false;
try {
  curedRestore(B3, fs, path);
} catch (e) {
  a3Threw = true;
}
const a3After = fs.readFileSync(S_CLIENT, 'utf8');
add('A3', 'the UNCRIPPLED cured body on the same state repairs and reports RESTORED — the evidence it has no pure-reader form',
  'no throw, client.ts back to the edited bytes',
  `threw:${a3Threw} clientRestoredToEdit:${a3After === V1_CLIENT}`,
  !a3Threw && a3After === V1_CLIENT);

// --- KQ1: the crippled reader is not constant-throw -----------------------
freshScratch();
fs.writeFileSync(S_CLIENT, V1_CLIENT, 'utf8');
const B4 = new Map([S_CLIENT, S_INDEX].map((f) => [f, fs.readFileSync(f, 'utf8')]));
let kq1Threw = false;
let kq1Text = '';
try {
  curedRestore(B4, deadFs, path);        // state already matches BASELINE
} catch (e) {
  kq1Threw = true;
  kq1Text = String(e && e.message).slice(0, 160);
}
add('KQ1', 'the crippled-cured reader is NOT constant-throw: over a state that matches BASELINE it does not throw',
  'no throw', kq1Threw ? `THREW: ${kq1Text}` : 'did not throw', !kq1Threw);

// --- tail ------------------------------------------------------------------
fs.rmSync(SCRATCH, { recursive: true, force: true });
const mutatingInsideRepoThatRan = ARGVS.filter(
  (a) => a.file === 'git' && MUTATING.some((m) => a.args.includes(m))
    && ((a.cwd && String(a.cwd).startsWith(REPO_REAL)) || a.args.some((x) => typeof x === 'string' && x.startsWith(REPO_REAL)))
    && a.ran,
).length;
const packagesDiff = rawExecFileSync('git', ['-C', REPO_REAL, 'diff', '--stat', 'HEAD', '--', 'packages/'], { encoding: 'utf8' }).trim();
const run1 = JSON.parse(fs.readFileSync(path.join(HERE, 'captures/grade-the-pair.json'), 'utf8'));
const tail = {
  publishedSliceBlob: captureBlob,
  run1Hits: run1.tail.hits,
  run1Misses: run1.tail.misses,
  run1CapturesReopened: false,
  mutatingInsideRepoThatRan,
  packagesDiffEmpty: packagesDiff === '',
  argvCount: ARGVS.length,
  hits: rows.filter((r) => r.verdict === 'HIT').length,
  misses: rows.filter((r) => r.verdict === 'MISS').length,
};
console.log(`\nADDENDUM HITS ${tail.hits} · MISSES ${tail.misses} · mutatingInsideRepoThatRan ${tail.mutatingInsideRepoThatRan} · packagesDiffEmpty ${tail.packagesDiffEmpty}`);
fs.mkdirSync(path.join(HERE, 'captures-addendum'), { recursive: true });
fs.writeFileSync(path.join(HERE, 'captures-addendum/addendum.json'), `${JSON.stringify({ rows, tail }, null, 2)}\n`, 'utf8');
process.exit(tail.misses === 0 ? 0 : 1);
