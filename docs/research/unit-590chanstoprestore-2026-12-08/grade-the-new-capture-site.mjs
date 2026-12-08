/**
 * unit-590 driver — grade the third member's cure at its NEW capture site.
 *
 * Committed before it runs. Registrations in `PREREG.md` (committed alone, two commits
 * earlier, before the cure existed): `K0` control, `P1` the pre-cure form destroys an
 * uncommitted edit, `P2` the blast radius is two files per call, `P3` destruction precedes
 * every cripple (source order, own leg), `P4` the shipped cure preserves both edits across
 * two rows, `P5` clean-start byte identity. `R1`/`R2` are recorded, not predicted.
 *
 * **Both behavioural arms are slices.** Cured: `bodyOf(workingTreeSrc, 'restore')`. Pre-cure:
 * `bodyOf(gitShow(PRECURE_BLOB), 'restore')` — from git by **blob**, never from the working
 * tree, which no longer holds those bytes now that the cure is committed. A reader that fell
 * back to the working tree would grade the cure against itself and come back green for the
 * wrong reason (unit-588's addendum finding).
 *
 * `P3`'s arm is the pre-cure file's **sliced loop text**, not a re-typed summary of it.
 *
 * Usage: `node docs/research/unit-590chanstoprestore-2026-12-08/grade-the-new-capture-site.mjs`
 */

import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { bodyOf } from '../../../scripts/lib/decl-body.mjs';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const HERE = path.join(REPO, 'docs/research/unit-590chanstoprestore-2026-12-08');
const OUT = path.join(HERE, 'captures');
const SUBJECT_REL = 'docs/research/unit-565chanstop-2026-12-04/drive.mjs';
const PRECURE_BLOB = 'ea98699656443d8d0a9ad6633e3a768d980ebf79';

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

/** Capture-first-failure (Argus, 12-06): the text lands on disk before the process exits. */
const refuse = (why, text) => {
  fs.writeFileSync(path.join(OUT, 'refusal.txt'),
    `REFUSED: ${why}\n${text ? `first failure text: ${text}\n` : ''}`);
  console.error(`REFUSED: ${why}`);
  if (text) console.error(`first failure text: ${text}`);
  process.exit(2);
};

/* ------------------------------------------------------------------------ the two sliced arms */

const curedSrc = fs.readFileSync(path.join(REPO, SUBJECT_REL), 'utf8');
const precureSrc = exec('git', ['show', PRECURE_BLOB], { cwd: REPO });
const curedBody = bodyOf(curedSrc, 'restore');
const precureBody = bodyOf(precureSrc, 'restore');

if (typeof curedBody !== 'string') refuse('could not slice restore() out of the cured subject');
if (typeof precureBody !== 'string') refuse('could not slice restore() out of pre-cure blob ' + PRECURE_BLOB);
if (!precureBody.includes('checkout')) {
  refuse(`the pre-cure slice has no 'checkout' — the blob is not the pre-cure form`, JSON.stringify(precureBody));
}

/**
 * `P3`'s arm: the pre-cure file's matrix-loop region, from the loop header through the
 * `apply(c.edits);` call, taken as a plain `slice` on indices found by `indexOf`.
 *
 * Deliberately NOT a brace walker. A hand-rolled balance counter would be a new slicer of
 * exactly the kind this repo's `verify-decl-body-slicers` gate exists to catch, and `P3`'s
 * claim does not need the loop's closing brace — it needs the two call sites' order inside
 * the region that starts at the header. The region is published verbatim so a reader checks
 * the order against the subject's own bytes rather than against this file's reading of them.
 */
const LOOP_HEAD = 'for (const c of CRIPPLES) {';
const APPLY_CALL = 'apply(c.edits);';
const loopStart = precureSrc.indexOf(LOOP_HEAD);
if (loopStart === -1) refuse('could not find the matrix loop header in the pre-cure blob');
const applyAt = precureSrc.indexOf(APPLY_CALL, loopStart);
if (applyAt === -1) refuse('could not find apply(c.edits) after the matrix loop header in the pre-cure blob');
const precureLoop = precureSrc.slice(loopStart, applyAt + APPLY_CALL.length);

fs.writeFileSync(path.join(OUT, 'sliced-arms.mjs'),
  `// cured restore, sliced from the working tree's ${SUBJECT_REL}\nfunction restore() ${curedBody}\n\n`
  + `// pre-cure restore, sliced from git blob ${PRECURE_BLOB}\nfunction restorePrecure() ${precureBody}\n\n`
  + `// pre-cure matrix loop, sliced from git blob ${PRECURE_BLOB} — P3's arm\n${precureLoop}\n`);

const ROUTE_REL = 'route.ts';
const CLIENT_REL = 'client.ts';

/**
 * Both arms take their two paths and (cured only) their baseline through injected bindings,
 * so the slice's own identifiers (`ROUTE`, `CLIENT`, `BASELINE`, `writeFileSync`, `execFileSync`)
 * resolve to this scratch repository and never to the real one.
 */
const makeCured = (scratch, baseline) =>
  new Function('writeFileSync', 'BASELINE', `return function restore() ${curedBody};`)(
    (f, bytes) => fs.writeFileSync(path.join(scratch, f), bytes), baseline);
const makePrecure = (scratch) =>
  new Function('execFileSync', 'ROUTE', 'CLIENT',
    `return function restore() ${precureBody};`)(
    (cmd, args, opts) => exec(cmd, args, { ...opts, cwd: scratch, stdio: undefined }),
    ROUTE_REL, CLIENT_REL);

/* ---------------------------------------------------------------------------- the fixture repo */

const ROUTE_V1 = 'export const selector = "COMMITTED-ROUTE-V1";\n';
const CLIENT_V1 = 'export const guard = "COMMITTED-CLIENT-V1";\n';
const ROUTE_DIRTY = ROUTE_V1 + "// a seat's uncommitted in-progress edit in ROUTE, never committed anywhere\n";
const CLIENT_DIRTY = CLIENT_V1 + "// a seat's uncommitted in-progress edit in CLIENT, never committed anywhere\n";

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'unit590-'));
if (scratch === REPO || scratch.startsWith(REPO + path.sep)) refuse(`scratch ${scratch} is inside the repository`);
const absRoute = path.join(scratch, ROUTE_REL);
const absClient = path.join(scratch, CLIENT_REL);
exec('git', ['init', '-q'], { cwd: scratch });
exec('git', ['config', 'user.email', 'unit590@local'], { cwd: scratch });
exec('git', ['config', 'user.name', 'unit590'], { cwd: scratch });
fs.writeFileSync(absRoute, ROUTE_V1);
fs.writeFileSync(absClient, CLIENT_V1);
exec('git', ['add', '-A'], { cwd: scratch });
exec('git', ['commit', '-q', '-m', 'committed state V1'], { cwd: scratch });

const read = () => ({ route: fs.readFileSync(absRoute, 'utf8'), client: fs.readFileSync(absClient, 'utf8') });
const seed = (route, client) => { fs.writeFileSync(absRoute, route); fs.writeFileSync(absClient, client); };

/** The cripple this unit's rows apply: CLIENT only, so ROUTE is the uninvolved file. */
const CRIPPLE_FROM = 'COMMITTED-CLIENT-V1';
const CRIPPLE_TO = 'CRIPPLED-CLIENT';

/**
 * Plays `rows` matrix rows the way the subject's loop plays them: restore, cripple, (arms),
 * restore. `which` picks the sliced arm. The cured arm gets its `BASELINE` captured once
 * before row 1, which is the cure's whole point.
 */
function playMatrix(rows, which) {
  const baseline = new Map([[ROUTE_REL, fs.readFileSync(absRoute, 'utf8')],
    [CLIENT_REL, fs.readFileSync(absClient, 'utf8')]]);
  const restore = which === 'cured' ? makeCured(scratch, baseline) : makePrecure(scratch);
  const seen = [];
  for (let r = 0; r < rows; r += 1) {
    restore();
    seen.push({ row: r, afterTopRestore: read() });
    const src = fs.readFileSync(absClient, 'utf8');
    fs.writeFileSync(absClient, src.replace(CRIPPLE_FROM, CRIPPLE_TO));
    restore();
  }
  return { baseline: Object.fromEntries(baseline), seen, final: read() };
}

/* ------------------------------------------------------------------------------------ the legs */

const legs = [];
const red = [];
const add = (id, claim, registered, measured, ok) => {
  legs.push({ id, claim, registered, measured, verdict: ok ? 'green' : 'RED' });
  if (!ok) red.push(id);
};

// K0 — control, its own leg.
const k0 = typeof curedBody === 'string' && !curedBody.includes('checkout')
  && typeof precureBody === 'string' && precureBody.includes('checkout');
add('K0', 'both arms slice; pre-cure carries `checkout`, cured does not',
  'precure includes checkout = true, cured = false',
  `precureIncludes:${precureBody.includes('checkout')} curedIncludes:${curedBody.includes('checkout')}`, k0);
if (!k0) refuse('K0 failed — the arms are not what they must be, so every leg below is vacuous',
  JSON.stringify({ curedBody, precureBody }));

// P1 — the pre-cure form destroys an uncommitted edit (CLIENT, the crippled file).
seed(ROUTE_V1, CLIENT_DIRTY);
const p1run = playMatrix(1, 'precure');
const p1 = p1run.final.client === CLIENT_V1 && p1run.final.client !== CLIENT_DIRTY;
add('P1', 'pre-cure: the uncommitted edit in the crippled file is destroyed',
  'final.client === committed V1, !== dirty', `===V1:${p1run.final.client === CLIENT_V1} ===dirty:${p1run.final.client === CLIENT_DIRTY}`, p1);

// P2 — blast radius is two files: the UNINVOLVED file's edit dies too.
seed(ROUTE_DIRTY, CLIENT_DIRTY);
const p2run = playMatrix(1, 'precure');
const p2 = p2run.final.route === ROUTE_V1 && p2run.final.client === CLIENT_V1;
add('P2', 'pre-cure: the edit in the file the row never touched is destroyed as well',
  'final.route === committed V1 AND final.client === committed V1',
  `route===V1:${p2run.final.route === ROUTE_V1} client===V1:${p2run.final.client === CLIENT_V1} routeWasDirty:${ROUTE_DIRTY !== ROUTE_V1}`, p2);

// P3 — source order: restore() precedes apply(c.edits) in the pre-cure loop. Own leg, no behaviour.
//
// Measured on the FULL pre-cure source, with both indices searched independently from the loop
// header — NOT on the published region above, whose end is `apply(c.edits);` by construction.
// Grading an order claim inside a window one of its two members terminates is the trap where the
// row you are looking for becomes the terminator, and it would make this leg green by definition.
const idxRestore = precureSrc.indexOf('restore();', loopStart);
const idxApply = precureSrc.indexOf(APPLY_CALL, loopStart);
const p3 = idxRestore > -1 && idxApply > -1 && idxRestore < idxApply;
add('P3', 'pre-cure loop: the first restore() is BEFORE apply(c.edits), so destruction precedes every cripple',
  'idx(restore()) < idx(apply(c.edits)), both > -1, searched independently from the loop header',
  `loopStart:${loopStart} idxRestore:${idxRestore} idxApply:${idxApply} less:${idxRestore < idxApply}`, p3);

// P4 — the shipped cure preserves both edits across TWO rows.
seed(ROUTE_DIRTY, CLIENT_DIRTY);
const p4run = playMatrix(2, 'cured');
const p4 = p4run.final.route === ROUTE_DIRTY && p4run.final.client === CLIENT_DIRTY;
add('P4', 'the cure as SHIPPED: both uncommitted edits survive a two-row matrix',
  'final.route === ROUTE_DIRTY AND final.client === CLIENT_DIRTY',
  `route===dirty:${p4run.final.route === ROUTE_DIRTY} client===dirty:${p4run.final.client === CLIENT_DIRTY} rows:2`, p4);

// P5 — clean start, the two forms leave byte-identical content.
seed(ROUTE_V1, CLIENT_V1);
const p5cured = playMatrix(2, 'cured');
seed(ROUTE_V1, CLIENT_V1);
const p5precure = playMatrix(2, 'precure');
const p5 = p5cured.final.route === p5precure.final.route
  && p5cured.final.client === p5precure.final.client
  && p5cured.final.route === ROUTE_V1 && p5cured.final.client === CLIENT_V1;
add('P5', 'CLEAN start: cured and pre-cure leave byte-identical content in both files',
  'identical across both files, and === committed V1',
  `routeIdentical:${p5cured.final.route === p5precure.final.route} clientIdentical:${p5cured.final.client === p5precure.final.client} ===V1:${p5cured.final.route === ROUTE_V1 && p5cured.final.client === CLIENT_V1}`, p5);

// R2 — recorded, NOT predicted: the pre-cure subject printed no restore self-check; the cure adds one.
const r2 = { precureHasRestoredLine: /restored /.test(precureSrc) || /restored:/.test(precureSrc),
  curedHasRestoredLine: /restored /.test(curedSrc) || /restored:/.test(curedSrc) };

/* ------------------------------------------------------------------------------------- the tail */

const packagesDiff = exec('git', ['diff', '--stat', 'HEAD', '--', 'packages'], { cwd: REPO }).trim();
const porcelainPaths = exec('git', ['status', '--porcelain', '-z'], { cwd: REPO })
  .split('\0').filter(Boolean).map((rec) => rec.slice(3));
const mutatingInsideRepo = ledger.filter((l) => l.mutating && (l.cwd === REPO || l.cwd.startsWith(REPO + path.sep)));

fs.writeFileSync(path.join(OUT, 'new-capture-site.json'), JSON.stringify({
  unit: 'unit-590chanstoprestore-2026-12-08',
  when: execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim(),
  subject: SUBJECT_REL,
  precureBlob: PRECURE_BLOB,
  curedBody,
  precureBody,
  precureLoopChars: precureLoop.length,
  scratch,
  legs,
  red,
  recorded: { R2: r2 },
  runs: { p1: p1run, p2: p2run, p4: p4run, p5cured: p5cured, p5precure: p5precure },
  tail: {
    packagesDiff,
    packagesDiffEmpty: packagesDiff === '',
    porcelainPaths,
    childArgvs: ledger.length,
    nodeSpawns: ledger.filter((l) => l.cmd === 'node').length,
    argvsThatRanTheSubject: ledger.filter((l) => l.args.some((x) => typeof x === 'string' && x.includes('unit-565chanstop-2026-12-04/drive.mjs'))).length,
    mutatingArgvsInsideRepo: mutatingInsideRepo.length,
    mutatingArgvsInsideRepoThatACTUALLYRAN: mutatingInsideRepo.filter((l) => !l.refusedByGuard).length,
    ledger,
  },
}, null, 2) + '\n');

for (const l of legs) {
  console.log(`${l.verdict === 'green' ? 'ok  ' : 'RED '} ${l.id}  ${l.claim}`);
  console.log(`      registered: ${l.registered}`);
  console.log(`      measured:   ${l.measured}`);
}
console.log(`\nR2 (recorded, not predicted): precure restore-line present=${r2.precureHasRestoredLine} · cured=${r2.curedHasRestoredLine}`);
console.log(`tail: packagesDiff=${packagesDiff === '' ? 'EMPTY' : packagesDiff} · childArgvs=${ledger.length} · mutatingInsideRepo=${mutatingInsideRepo.length} (ran: ${mutatingInsideRepo.filter((l) => !l.refusedByGuard).length}) · ranTheSubject=${ledger.filter((l) => l.args.some((x) => typeof x === 'string' && x.includes('unit-565chanstop-2026-12-04/drive.mjs'))).length}`);
console.log(`porcelain: ${porcelainPaths.length === 0 ? '(clean)' : porcelainPaths.join(' · ')}`);
console.log(`\nlegs=${legs.length} red=[${red.join(',')}] refused=[] preds=5 controls=1 recorded=1`);
process.exit(red.length === 0 ? 0 : 1);
