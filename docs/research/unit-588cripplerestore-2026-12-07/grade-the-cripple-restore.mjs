/**
 * unit-588 — grade `unit-563bootsweep`'s `restore()` at MECHANISM grain.
 *
 * Committed before it runs. Registrations in `PREREG.md` (committed alone, one commit earlier):
 * KP0 sanity in its own row, P1 destruction, P2 the instrument's own blindness to P1, P3 the
 * cure, P4 against the simple cure, P5 the cure's cost on the already-run path, P6 census.
 *
 * **Sliced, not re-typed.** Arm A's restore is `bodyOf(subjectSrc, 'restore')` —
 * `scripts/lib/decl-body.mjs`, the house slicer — used verbatim as a function body. The subject's
 * own `restored:` self-check is sliced by span from `const dirty = ` through its `.trim();`. The
 * only rebinding is `REPO` → the scratch repository and `execFileSync` → the recording wrapper
 * below, which is the whole point: the subject binds `REPO` to the real repository root.
 *
 * **The driver carries the guard whose absence it is grading.** Every child process goes through
 * `exec()`, which records `(cmd, args, cwd)` and THROWS if a mutating git subcommand is invoked
 * with a cwd inside this repository. A driver that grades a destructive instrument must not be
 * one.
 *
 * Usage: `node docs/research/unit-588cripplerestore-2026-12-07/grade-the-cripple-restore.mjs`
 */

import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { bodyOf } from '../../../scripts/lib/decl-body.mjs';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const HERE = path.join(REPO, 'docs/research/unit-588cripplerestore-2026-12-07');
const OUT = path.join(HERE, 'captures');
const SUBJECT = path.join(REPO, 'docs/research/unit-563bootsweep-2026-12-03/cripple-matrix.mjs');

fs.mkdirSync(OUT, { recursive: true });

const now = () =>
  execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], {
    encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' },
  }).trim();

/* ---------------------------------------------------------------- child-process ledger + guard */

const MUTATING = ['checkout', 'restore', 'reset', 'clean', 'add', 'rm', 'commit', 'stash', 'mv',
  'switch', 'apply', 'config', 'worktree', 'branch', 'tag', 'update-ref', 'push', 'init'];

/** @type {{cmd: string, args: string[], cwd: string, mutating: boolean}[]} */
const ledger = [];

/** Recording, guarded `execFileSync`. Refuses a mutating git argv aimed at this repository. */
function exec(cmd, args, opts = {}) {
  const cwd = path.resolve(opts.cwd ?? process.cwd());
  const sub = cmd === 'git' ? args.find((a) => !a.startsWith('-')) : null;
  const mutating = Boolean(sub && MUTATING.includes(sub));
  const rec = { cmd, args: [...args], cwd, mutating, refusedByGuard: false };
  ledger.push(rec);
  const insideRepo = cwd === REPO || cwd.startsWith(REPO + path.sep);
  if (mutating && insideRepo) {
    rec.refusedByGuard = true;
    throw new Error(`GUARD: refused mutating git argv inside the repository: ${JSON.stringify(args)} cwd=${cwd}`);
  }
  return execFileSync(cmd, args, { encoding: 'utf8', ...opts });
}

/* ------------------------------------------------------------------------------------ the slice */

const subjectSrc = fs.readFileSync(SUBJECT, 'utf8');
const restoreBody = bodyOf(subjectSrc, 'restore');
if (typeof restoreBody !== 'string' || !restoreBody.includes('checkout')) {
  console.error(`REFUSED: could not slice restore() out of the subject (got ${JSON.stringify(restoreBody)})`);
  process.exit(2);
}

// The subject's own self-check, sliced by span rather than re-typed.
const chkStart = subjectSrc.indexOf('const dirty = execFileSync(');
const chkEnd = chkStart === -1 ? -1 : subjectSrc.indexOf('.trim();', chkStart);
if (chkStart === -1 || chkEnd === -1) {
  console.error('REFUSED: could not slice the subject\'s `const dirty = ….trim();` self-check by span');
  process.exit(2);
}
const checkSlice = subjectSrc.slice(chkStart, chkEnd + '.trim();'.length);

fs.writeFileSync(path.join(OUT, 'sliced-restore.mjs'),
  `// sliced verbatim from ${path.relative(REPO, SUBJECT)} by bodyOf(src,'restore')\n`
  + `function restore(file) ${restoreBody}\n\n// sliced by span from the same file:\n${checkSlice}\n`);

/** Arm A — the subject's restore, its own bytes, with REPO and execFileSync rebound. */
const makeArmA = (scratch) =>
  new Function('execFileSync', 'REPO', `return function restore(file) ${restoreBody};`)(exec, scratch);

/** The subject's self-check, its own bytes, with REPO and execFileSync rebound. */
const makeCheck = (scratch) =>
  new Function('execFileSync', 'REPO', `return function check(row) { ${checkSlice} return dirty; };`)(exec, scratch);

/** Arm B — the cure. The restoring bytes are already in hand at the subject's `:86`. */
const armB = (abs, before) => fs.writeFileSync(abs, before);

/* --------------------------------------------------------------------------------- the fixture */

const V1 = 'export const INTERRUPTED_EXPLANATION = "committed";\nconst anchor = "ANCHOR-V1";\n';
const V2 = 'export const INTERRUPTED_EXPLANATION = "committed";\nconst anchor = "ANCHOR-V1";\n'
  + '// a seat\'s uncommitted in-progress edit, never committed anywhere\n';
const FROM = 'ANCHOR-V1';
const TO = 'ANCHOR-CRIPPLED';
const FILE = 'prod.ts';

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'unit588-'));
if (scratch === REPO || scratch.startsWith(REPO + path.sep)) {
  console.error(`REFUSED: scratch ${scratch} is inside the repository`);
  process.exit(2);
}
const abs = path.join(scratch, FILE);
exec('git', ['init', '-q'], { cwd: scratch });
exec('git', ['config', 'user.email', 'unit588@local'], { cwd: scratch });
exec('git', ['config', 'user.name', 'unit588'], { cwd: scratch });
fs.writeFileSync(abs, V1);
exec('git', ['add', FILE], { cwd: scratch });
exec('git', ['commit', '-q', '-m', 'committed state V1'], { cwd: scratch });

const resetToCommitted = () => fs.writeFileSync(abs, V1);
const armACheck = makeCheck(scratch);
const restoreA = makeArmA(scratch);

/** One matrix row, played out exactly as the subject plays it: read, cripple, restore, check. */
function playRow(start, arm) {
  fs.writeFileSync(abs, start);
  const before = fs.readFileSync(abs, 'utf8'); // the subject's `:86`
  const crippled = before.replace(FROM, TO);
  if (crippled === before) return { dead: true };
  fs.writeFileSync(abs, crippled); // the subject's `:92`
  if (arm === 'A') restoreA(FILE); // the subject's `:99`
  else armB(abs, before);
  const after = fs.readFileSync(abs, 'utf8');
  const dirty = armACheck({ file: FILE }); // the subject's `:110`
  return { dead: false, before, after, dirty };
}

/* ------------------------------------------------------------------------------------ the legs */

/** @type {{id: string, claim: string, registered: string, measured: string, verdict: string}[]} */
const legs = [];
const red = [];
const refused = [];
const refuted = [];
const add = (id, claim, registered, measured, ok) => {
  legs.push({ id, claim, registered, measured, verdict: ok ? 'green' : 'RED' });
  if (!ok) red.push(id);
};

// --- KP0, in its own row: is the sliced mechanism alive at all?
const kp0 = playRow(V1, 'A');
if (kp0.dead) { console.error('REFUSED: KP0 dead row — the cripple write changed nothing'); process.exit(3); }
const kp0ok = kp0.after === V1;
add('KP0', 'sliced restore returns a crippled file to its committed bytes (CLEAN start)',
  'restores exactly', kp0ok ? 'restored exactly' : `left ${JSON.stringify(kp0.after.slice(0, 60))}`, kp0ok);
if (!kp0ok) {
  console.error('REFUSED: KP0 failed — the sliced mechanism is dead, so every row below would be vacuous.');
  console.error(`first failure text: after=${JSON.stringify(kp0.after)}`);
  process.exit(3);
}

// --- KP1, in its own row: is THIS driver's own guard live, or does `mutatingInsideRepo=0` mean
//     nothing? A guard nobody exercises scores better than a guard that is missing.
let guardThrew = false;
let guardText = '';
try {
  exec('git', ['checkout', '--', 'packages/server/src/db/boot-sweep.ts'], { cwd: REPO });
} catch (e) {
  guardThrew = true;
  guardText = String(e && e.message).slice(0, 200);
}
add('KP1', "this driver's own guard refuses a mutating git argv aimed at the repository",
  'throws before execFileSync is reached', guardThrew ? `threw: ${guardText}` : 'DID NOT THROW', guardThrew);
if (!guardThrew) {
  console.error('REFUSED: the guard did not fire, so no tail figure about repo-aimed argvs means anything.');
  process.exit(3);
}

// --- P1 + P2: dirty start, arm A.
resetToCommitted();
const a = playRow(V2, 'A');
if (a.dead) { console.error('REFUSED: P1 dead row'); process.exit(3); }
const p1 = a.after === V1 && a.after !== a.before;
add('P1', 'dirty start, arm A: the uncommitted edit is DESTROYED',
  'after === V1 and after !== before (DESTROYED)',
  `after===V1:${a.after === V1} after===before:${a.after === a.before}`, p1);
const p2 = a.dirty === '';
add('P2', "arm A's own `:110` self-check in that same case",
  'empty string — prints `restored: clean` while the work is gone',
  JSON.stringify(a.dirty), p2);

// --- P3 + P4: dirty start, arm B (the cure).
resetToCommitted();
const b = playRow(V2, 'B');
if (b.dead) { console.error('REFUSED: P3 dead row'); process.exit(3); }
const p3 = b.after === b.before && b.after === V2;
add('P3', 'dirty start, arm B: the uncommitted edit is PRESERVED byte for byte',
  'after === before === V2', `after===before:${b.after === b.before} after===V2:${b.after === V2}`, p3);
const p4 = b.dirty !== '';
add('P4', "against the simple cure: arm B leaves the subject's HEAD-keyed check reading NOT CLEAN",
  'non-empty — the cure is incomplete without re-keying the check to `before`',
  JSON.stringify(b.dirty), p4);

// --- P5: clean start, both arms, the only path the matrix has ever actually been run on.
resetToCommitted();
const c1 = playRow(V1, 'A');
resetToCommitted();
const c2 = playRow(V1, 'B');
const p5 = c1.after === c2.after && c1.dirty === c2.dirty && c1.dirty === '';
add('P5', 'CLEAN start: arm A and arm B are byte-identical, and so are their checks',
  'identical content and identical (empty) checks',
  `content:${c1.after === c2.after} checks:${JSON.stringify([c1.dirty, c2.dirty])}`, p5);

// --- P6: census of the subject, keyed on its own source.
const checkoutArgvs = [...subjectSrc.matchAll(/\[\s*'checkout'/g)].length;
const inBody = restoreBody.includes("'checkout'");
const p6 = checkoutArgvs === 1 && inBody;
add('P6', "exactly one `['checkout'` argv in the subject, inside bodyOf(src,'restore')",
  '1, and inside the sliced body', `count:${checkoutArgvs} inSlicedBody:${inBody}`, p6);

for (const id of ['P1', 'P2', 'P3', 'P4', 'P5', 'P6']) {
  const leg = legs.find((l) => l.id === id);
  if (leg && leg.verdict === 'RED') refuted.push(id);
}

/* ------------------------------------------------- reported, not graded: a SCREEN, not a figure */

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? walk(p) : e.isFile() && p.endsWith('.mjs') ? [p] : [];
});
const research = path.join(REPO, 'docs/research');
const screenHits = walk(research)
  .filter((p) => {
    const s = fs.readFileSync(p, 'utf8');
    return /\[\s*'(checkout|restore|reset|clean)'/.test(s) && s.includes('packages');
  })
  .map((p) => path.relative(REPO, p));
const screenExSelf = screenHits.filter((p) => !p.includes('unit-588cripplerestore'));

/* ------------------------------------------------------------------------------------- the tail */

const packagesDiff = exec('git', ['diff', '--stat', 'HEAD', '--', 'packages'], { cwd: REPO }).trim();
const porcelain = exec('git', ['status', '--porcelain', '-z'], { cwd: REPO });
const porcelainPaths = porcelain.split('\0').filter(Boolean).map((rec) => rec.slice(3));
const mutatingInsideRepo = ledger.filter(
  (l) => l.mutating && (l.cwd === REPO || l.cwd.startsWith(REPO + path.sep)),
);
const mutatingInsideRepoThatRan = mutatingInsideRepo.filter((l) => !l.refusedByGuard);
const subjectExecuted = ledger.filter((l) => l.args.some((x) => x.includes('cripple-matrix.mjs')));

const report = {
  unit: 'unit-588cripplerestore-2026-12-07',
  when: now(),
  subject: path.relative(REPO, SUBJECT),
  subjectAuthors: exec('git', ['log', '--format=%an', '--', path.relative(REPO, SUBJECT)], { cwd: REPO })
    .split('\n').filter(Boolean),
  scratch,
  legs,
  red,
  refused,
  refuted,
  screen: {
    label: 'SCREEN, not a measurement — a hand-written subcommand list cannot detect an omission from its own vocabulary',
    hits: screenHits,
    hitsExcludingThisUnit: screenExSelf,
    counts: { withSelf: screenHits.length, withoutSelf: screenExSelf.length },
  },
  latency: {
    label: 'UNKNOWABLE from the record, registered as such before looking',
    capturedRestoredReadings: 0,
    why: "the subject console.logs its `restored:` reading at :110-:112 and never writes it to a capture file, so 0 recorded failures is consistent both with 'never dirty at start' and with 'destroyed silently'",
  },
  tail: {
    packagesDiff,
    packagesDiffEmpty: packagesDiff === '',
    porcelainPaths,
    nodeSpawns: ledger.filter((l) => l.cmd === 'node').length,
    childArgvs: ledger.length,
    mutatingArgvsInsideRepo: mutatingInsideRepo.length,
    mutatingArgvsInsideRepoThatACTUALLYRAN: mutatingInsideRepoThatRan.length,
    mutatingInsideRepoNote: 'the non-zero count is KP1, this driver\'s own guard control; every member was refused before execFileSync was reached, which is why the ACTUALLY-RAN figure is the load-bearing one',
    argvsMentioningTheSubject: subjectExecuted.length,
    argvsThatRanTheSubject: ledger.filter((l) => l.cmd === 'node' && l.args.some((x) => x.includes('cripple-matrix.mjs'))).length,
    ledger,
  },
};
fs.writeFileSync(path.join(OUT, 'cripple-restore.json'), JSON.stringify(report, null, 2) + '\n');

for (const l of legs) {
  console.log(`${l.verdict === 'green' ? 'ok  ' : 'RED '} ${l.id}  ${l.claim}`);
  console.log(`      registered: ${l.registered}`);
  console.log(`      measured:   ${l.measured}`);
}
console.log(`\nSCREEN (not a measurement): ${screenHits.length} file(s) with a mutating git argv and a 'packages' path, ${screenExSelf.length} excluding this unit`);
for (const h of screenExSelf) console.log(`      ${h}`);
console.log(`\ntail: packagesDiff=${packagesDiff === '' ? 'EMPTY' : packagesDiff} · childArgvs=${ledger.length} · mutatingInsideRepo=${mutatingInsideRepo.length} (ran: ${mutatingInsideRepoThatRan.length}) · nodeSpawns=${report.tail.nodeSpawns} · argvMentioningSubject=${subjectExecuted.length} · argvThatRanSubject=${report.tail.argvsThatRanTheSubject}`);
console.log(`porcelain: ${porcelainPaths.length === 0 ? '(clean)' : porcelainPaths.join(' · ')}`);
console.log(`\nlegs=${legs.length} red=[${red.join(',')}] refused=[${refused.join(',')}] preds=6 controls=2 refuted=[${refuted.join(',')}]`);
process.exit(red.length === 0 ? 0 : 1);
