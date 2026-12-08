/**
 * unit-588 ADDENDUM driver — grade the cure as SHIPPED, not as I re-typed it.
 *
 * Committed before it runs. Registrations in `ADDENDUM.md` (committed alone, one commit earlier):
 * KQ0 control, Q1 the shipped cure preserves, Q2 identity with the pre-cure form on a clean start,
 * Q3 the shipped cure writes the row's own path, Q4 the cured self-check reports where the
 * HEAD-keyed one lied.
 *
 * **Both arms are slices.** The cured arm is `bodyOf(workingTreeSrc, 'restore')`; the pre-cure arm
 * is `bodyOf(gitShow(PRECURE_BLOB), 'restore')` — from git, never from the working tree, which no
 * longer holds those bytes. A reader that fell back to the working tree would grade the cure
 * against itself and come back green for the wrong reason.
 *
 * Usage: `node docs/research/unit-588cripplerestore-2026-12-07/addendum-slice-the-shipped-cure.mjs`
 */

import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { bodyOf } from '../../../scripts/lib/decl-body.mjs';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const HERE = path.join(REPO, 'docs/research/unit-588cripplerestore-2026-12-07');
const OUT = path.join(HERE, 'captures-addendum');
const SUBJECT_REL = 'docs/research/unit-563bootsweep-2026-12-03/cripple-matrix.mjs';
const PRECURE_BLOB = 'ccc824570451c02e7b91c4cdf7786a415c3d9f37';

fs.mkdirSync(OUT, { recursive: true });

const MUTATING = ['checkout', 'restore', 'reset', 'clean', 'add', 'rm', 'commit', 'stash', 'mv',
  'switch', 'apply', 'config', 'worktree', 'branch', 'tag', 'update-ref', 'push', 'init'];
/** @type {{cmd: string, args: string[], cwd: string, mutating: boolean, refusedByGuard: boolean}[]} */
const ledger = [];

/** Recording, guarded `execFileSync` — refuses a mutating git argv aimed at this repository. */
function exec(cmd, args, opts = {}) {
  const cwd = path.resolve(opts.cwd ?? process.cwd());
  const sub = cmd === 'git' ? args.find((a) => !a.startsWith('-')) : null;
  const mutating = Boolean(sub && MUTATING.includes(sub));
  const rec = { cmd, args: [...args], cwd, mutating, refusedByGuard: false };
  ledger.push(rec);
  if (mutating && (cwd === REPO || cwd.startsWith(REPO + path.sep))) {
    rec.refusedByGuard = true;
    throw new Error(`GUARD: refused mutating git argv inside the repository: ${JSON.stringify(args)} cwd=${cwd}`);
  }
  return execFileSync(cmd, args, { encoding: 'utf8', ...opts });
}

/* -------------------------------------------------------------------------------- the two slices */

const curedSrc = fs.readFileSync(path.join(REPO, SUBJECT_REL), 'utf8');
const precureSrc = exec('git', ['show', `${PRECURE_BLOB}`], { cwd: REPO });
const curedBody = bodyOf(curedSrc, 'restore');
const precureBody = bodyOf(precureSrc, 'restore');

const refuse = (why, text) => {
  console.error(`REFUSED: ${why}`);
  if (text) console.error(`first failure text: ${text}`);
  process.exit(2);
};
if (typeof curedBody !== 'string') refuse('could not slice restore() out of the cured subject');
if (typeof precureBody !== 'string') refuse('could not slice restore() out of pre-cure blob ' + PRECURE_BLOB);
if (!precureBody.includes('checkout')) {
  refuse(`the pre-cure slice has no 'checkout' — the blob is not the pre-cure form`, JSON.stringify(precureBody));
}

fs.writeFileSync(path.join(OUT, 'sliced-both-arms.mjs'),
  `// cured, sliced from the working tree's ${SUBJECT_REL}\nfunction restore(file, before) ${curedBody}\n\n`
  + `// pre-cure, sliced from git blob ${PRECURE_BLOB}\nfunction restorePrecure(file) ${precureBody}\n`);

const makeCured = (scratch) =>
  new Function('fs', 'path', 'REPO', `return function restore(file, before) ${curedBody};`)(fs, path, scratch);
const makePrecure = (scratch) =>
  new Function('execFileSync', 'REPO', `return function restore(file) ${precureBody};`)(exec, scratch);

/* ------------------------------------------------------------------------------------ the fixture */

const V1 = 'export const INTERRUPTED_EXPLANATION = "committed";\nconst anchor = "ANCHOR-V1";\n';
const V2 = V1 + "// a seat's uncommitted in-progress edit, never committed anywhere\n";
const FROM = 'ANCHOR-V1';
const TO = 'ANCHOR-CRIPPLED';
const FILE = 'prod.ts';

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'unit588add-'));
if (scratch === REPO || scratch.startsWith(REPO + path.sep)) refuse(`scratch ${scratch} is inside the repository`);
const abs = path.join(scratch, FILE);
const other = path.join(scratch, 'bystander.ts');
exec('git', ['init', '-q'], { cwd: scratch });
exec('git', ['config', 'user.email', 'unit588@local'], { cwd: scratch });
exec('git', ['config', 'user.name', 'unit588'], { cwd: scratch });
fs.writeFileSync(abs, V1);
fs.writeFileSync(other, 'const bystander = 1;\n');
exec('git', ['add', '-A'], { cwd: scratch });
exec('git', ['commit', '-q', '-m', 'committed state V1'], { cwd: scratch });

const curedRestore = makeCured(scratch);
const precureRestore = makePrecure(scratch);

/** One row, exactly as the cured subject plays it: read, cripple, restore, check against `before`. */
function playRow(start, which) {
  fs.writeFileSync(abs, start);
  const before = fs.readFileSync(abs, 'utf8');
  const crippled = before.replace(FROM, TO);
  if (crippled === before) refuse('dead row — the cripple write changed nothing');
  fs.writeFileSync(abs, crippled);
  if (which === 'cured') curedRestore(FILE, before);
  else precureRestore(FILE);
  const after = fs.readFileSync(abs, 'utf8');
  // the cured self-check, as shipped
  const curedReading = after === before ? 'exact (pre-row bytes)' : `NOT RESTORED -> ${abs}`;
  // the pre-cure self-check, HEAD-keyed, for contrast
  const headKeyed = exec('git', ['diff', 'HEAD', '--stat', '--', FILE], { cwd: scratch }).trim();
  return { before, after, curedReading, headKeyed };
}

/* ------------------------------------------------------------------------------------- the legs */

const legs = [];
const red = [];
const refuted = [];
const add = (id, claim, registered, measured, ok) => {
  legs.push({ id, claim, registered, measured, verdict: ok ? 'green' : 'RED' });
  if (!ok) red.push(id);
};

// KQ0 — control, own row.
const kq0 = typeof curedBody === 'string' && !curedBody.includes('checkout');
add('KQ0', 'the CURED restore is sliceable and carries no checkout',
  "slices, includes('checkout') false",
  `sliced:${typeof curedBody === 'string'} includesCheckout:${curedBody.includes('checkout')}`, kq0);
if (!kq0) refuse('KQ0 failed — the slicer cannot read the cured form, so every row below is vacuous',
  JSON.stringify(curedBody));

// Q1 — the shipped cure preserves an uncommitted edit.
const q1run = playRow(V2, 'cured');
const q1 = q1run.after === q1run.before && q1run.after === V2;
add('Q1', 'dirty start, the SHIPPED cured body: the uncommitted edit is preserved',
  'after === before === V2', `after===before:${q1run.after === q1run.before} after===V2:${q1run.after === V2}`, q1);

// Q4 — the cured self-check reports exact; the HEAD-keyed one still reads clean on the destroyed case.
fs.writeFileSync(abs, V1);
const q4pre = playRow(V2, 'precure');
const q4 = q1run.curedReading === 'exact (pre-row bytes)' && q4pre.headKeyed === ''
  && q4pre.after !== q4pre.before;
add('Q4', "the cured check reports where the HEAD-keyed one read `clean` on destroyed work",
  "cured: 'exact (pre-row bytes)'; pre-cure: headKeyed '' with after !== before",
  `cured:${JSON.stringify(q1run.curedReading)} precureHeadKeyed:${JSON.stringify(q4pre.headKeyed)} precureDestroyed:${q4pre.after !== q4pre.before}`,
  q4);

// Q2 — clean start, cured vs pre-cure, byte identity.
fs.writeFileSync(abs, V1);
const c1 = playRow(V1, 'cured');
fs.writeFileSync(abs, V1);
const c2 = playRow(V1, 'precure');
const q2 = c1.after === c2.after && c1.after === V1;
add('Q2', 'CLEAN start: the shipped cure and the pre-cure form leave byte-identical content',
  'identical, and === V1', `identical:${c1.after === c2.after} ===V1:${c1.after === V1}`, q2);

// Q3 — the shipped cure writes the row's own path and nothing else.
fs.writeFileSync(abs, V1);
fs.writeFileSync(other, 'const bystander = 1;\n');
const q3run = playRow(V2, 'cured');
const scratchPorcelain = exec('git', ['status', '--porcelain', '-z'], { cwd: scratch })
  .split('\0').filter(Boolean).map((rec) => rec.slice(3));
const q3 = scratchPorcelain.length === 1 && scratchPorcelain[0] === FILE;
add('Q3', "the shipped cure writes the row's own path and nothing else in the tree",
  `porcelain names exactly ['${FILE}']`, JSON.stringify(scratchPorcelain), q3);
void q3run;

for (const id of ['Q1', 'Q2', 'Q3', 'Q4']) {
  const leg = legs.find((l) => l.id === id);
  if (leg && leg.verdict === 'RED') refuted.push(id);
}

/* ------------------------------------------------------------------------------------- the tail */

const packagesDiff = exec('git', ['diff', '--stat', 'HEAD', '--', 'packages'], { cwd: REPO }).trim();
const porcelainPaths = exec('git', ['status', '--porcelain', '-z'], { cwd: REPO })
  .split('\0').filter(Boolean).map((rec) => rec.slice(3));
const mutatingInsideRepo = ledger.filter((l) => l.mutating && (l.cwd === REPO || l.cwd.startsWith(REPO + path.sep)));

fs.writeFileSync(path.join(OUT, 'shipped-cure.json'), JSON.stringify({
  unit: 'unit-588cripplerestore-2026-12-07',
  when: execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim(),
  subject: SUBJECT_REL,
  precureBlob: PRECURE_BLOB,
  curedBody,
  precureBody,
  scratch,
  legs,
  red,
  refuted,
  tail: {
    packagesDiff,
    packagesDiffEmpty: packagesDiff === '',
    porcelainPaths,
    childArgvs: ledger.length,
    nodeSpawns: ledger.filter((l) => l.cmd === 'node').length,
    mutatingArgvsInsideRepo: mutatingInsideRepo.length,
    mutatingArgvsInsideRepoThatACTUALLYRAN: mutatingInsideRepo.filter((l) => !l.refusedByGuard).length,
    argvsThatRanTheSubject: ledger.filter((l) => l.cmd === 'node' && l.args.some((x) => x.includes('cripple-matrix.mjs'))).length,
    ledger,
  },
}, null, 2) + '\n');

for (const l of legs) {
  console.log(`${l.verdict === 'green' ? 'ok  ' : 'RED '} ${l.id}  ${l.claim}`);
  console.log(`      registered: ${l.registered}`);
  console.log(`      measured:   ${l.measured}`);
}
console.log(`\ntail: packagesDiff=${packagesDiff === '' ? 'EMPTY' : packagesDiff} · childArgvs=${ledger.length} · mutatingInsideRepo=${mutatingInsideRepo.length} (ran: ${mutatingInsideRepo.filter((l) => !l.refusedByGuard).length}) · nodeSpawns=${ledger.filter((l) => l.cmd === 'node').length}`);
console.log(`porcelain: ${porcelainPaths.length === 0 ? '(clean)' : porcelainPaths.join(' · ')}`);
console.log(`\nlegs=${legs.length} red=[${red.join(',')}] refused=[] preds=4 controls=1 refuted=[${refuted.join(',')}]`);
process.exit(red.length === 0 ? 0 : 1);
