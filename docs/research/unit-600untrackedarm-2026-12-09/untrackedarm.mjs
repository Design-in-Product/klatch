/**
 * unit-600untrackedarm-2026-12-09 — Theseus, 2026-12-09 WORK fire.
 *
 * Grades the behavioural change the 12-07 fire deferred: round455's `restore()` untracked arm made
 * REPORTED AND LEFT instead of a dead `rmSync`. See PREREG.md, committed alone before this file.
 *
 * The subject's `restore()` is SLICED BY ANCHOR out of the committed round455 file and driven in two
 * arms differing in exactly one line. The subject file is NEVER EXECUTED: every `git` call and every
 * snapshot read inside the slice is an injected stub. No mutating git subcommand runs; the driver
 * refuses at exit 4 if one is recorded. No scratch tree is created — every fixture is a string.
 *
 * Committed before it runs.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = dirname(fileURLToPath(new URL(import.meta.url)));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const OUT = join(HERE, 'captures');
mkdirSync(OUT, { recursive: true });

const MUTATING_SUBS = new Set(['add', 'rm', 'commit', 'checkout', 'reset', 'restore', 'clean', 'stash',
  'worktree', 'push', 'merge', 'rebase', 'apply', 'mv', 'switch', 'branch', 'tag', 'init', 'clone']);
const childArgvs = [];
const realGit = (args) => {
  childArgvs.push(args);
  return execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 });
};
const die = (code, msg) => { process.stderr.write(`REFUSED(${code}) ${msg}\n`); writeFileSync(join(OUT, 'refusal.txt'), `${msg}\n`); process.exit(code); };
const sha = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);

const SUBJECT = 'docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs';
const REC453 = 'docs/research/round453-instruments/drive1.census1.out';
const R449 = 'docs/research/round449-instruments/resolve-the-variable-write-targets.mjs';
const OWN_DIR = 'docs/research/round455-instruments/';
const REV = realGit(['rev-parse', 'HEAD']).trim();

// ── 1. the slice, both ends pinned ───────────────────────────────────────────────────────────────
const subjText = readFileSync(join(REPO, SUBJECT), 'utf8');
const START = "const RESTORABLE = 'docs/research/';";
const startOccurrences = subjText.split(START).length - 1;
const startIdx = subjText.indexOf(START);
if (startIdx < 0) die(3, `start anchor not found in ${SUBJECT}`);
const RM_LINE_ANCHOR = 'for (const p of untracked) rmSync(';
const rmIdx = subjText.indexOf(RM_LINE_ANCHOR, startIdx);
if (rmIdx < 0) die(3, 'rmSync line anchor not found after the start anchor');
const endIdx = subjText.indexOf('\n};\n', rmIdx);
if (endIdx < 0) die(3, 'end anchor `};` not found after the rmSync line');
const span = subjText.slice(startIdx, endIdx + '\n};'.length);
const spanOnce = subjText.indexOf(span) === startIdx && subjText.lastIndexOf(span) === startIdx;
const spanLines = span.split('\n');
const spanEndsRight = spanLines[0] === START && spanLines[spanLines.length - 1] === '};';

// ── 2. the two arms, built from the SAME sliced bytes ────────────────────────────────────────────
const rmLine = spanLines.find((l) => l.includes(RM_LINE_ANCHOR));
const CURED_LINE = '  for (const p of untracked) leftUntracked.push(p);';
const DEAD_TEXT = span;
const CURED_TEXT = span.replace(rmLine, CURED_LINE);
const UNTRACKED_CLASSIFIER = spanLines.find((l) => l.includes("=== '??'"));
const lineDiff = (a, b) => {
  const A = a.split('\n'); const B = b.split('\n');
  let n = 0;
  for (let i = 0; i < Math.max(A.length, B.length); i += 1) if (A[i] !== B[i]) n += 1;
  return n;
};

// `rmSync` is DELIBERATELY NOT a parameter of the DEAD arm: binding it as `undefined` would raise a
// TypeError, and the defect in the committed file is a ReferenceError on an unbound global.
const PARAMS = ['entries', 'git', 'join', 'REPO', 'leftUntracked', 'rmSync', 'unlinkSync'];
const DEAD_PARAMS = ['entries', 'git', 'join', 'REPO', 'leftUntracked'];
const mk = (text, params) =>
  // eslint-disable-next-line no-new-func
  new Function(...params, `${text}\nreturn { restore, refusedRestores };`);

const FIXTURES = {
  F1: { paths: ['docs/research/roundX/a.out'], snap: [{ path: 'docs/research/roundX/a.out', code: ' M' }] },
  F2: { paths: ['docs/research/roundX/new.out'], snap: [{ path: 'docs/research/roundX/new.out', code: '??' }] },
  F3: { paths: ['packages/server/src/db/index.ts'], snap: [{ path: 'packages/server/src/db/index.ts', code: ' M' }] },
  F4: {
    paths: ['docs/research/roundX/a.out', 'docs/research/roundX/new.out', 'packages/server/src/db/index.ts'],
    snap: [
      { path: 'docs/research/roundX/a.out', code: ' M' },
      { path: 'docs/research/roundX/new.out', code: '??' },
      { path: 'packages/server/src/db/index.ts', code: ' M' },
    ],
  },
};

const destructiveCalls = [];
const runCell = (arm, text, fxName) => {
  const fx = FIXTURES[fxName];
  const argv = [];
  const left = [];
  const stubGit = (a) => { argv.push(a); return ''; };
  const stubEntries = () => fx.snap.map((e) => ({ ...e }));
  const throwingStub = (name) => (...a) => {
    destructiveCalls.push({ arm, fixture: fxName, fn: name, args: a.map(String) });
    throw new Error(`DESTRUCTIVE STUB REACHED: ${name}`);
  };
  const params = arm === 'DEAD' ? DEAD_PARAMS : PARAMS;
  const args = arm === 'DEAD'
    ? [stubEntries, stubGit, join, REPO, left]
    : [stubEntries, stubGit, join, REPO, left, throwingStub('rmSync'), throwingStub('unlinkSync')];
  let threw = null;
  let refused = [];
  try {
    const built = mk(text, params)(...args);
    built.restore(fx.paths);
    refused = built.refusedRestores;
  } catch (e) {
    threw = { name: e.constructor.name, message: e.message };
    // `refusedRestores` is closed over inside the slice; on a throw it is unreadable from here, and
    // that is reported rather than defaulted to [] — an absent value is not an empty one.
    refused = null;
  }
  return { arm, fixture: fxName, threw, argv, left: left.slice().sort(), refused: refused === null ? null : refused.slice().sort() };
};

const cells = [];
for (const fx of Object.keys(FIXTURES)) {
  cells.push(runCell('DEAD', DEAD_TEXT, fx));
  cells.push(runCell('CURED', CURED_TEXT, fx));
}
const cell = (arm, fx) => cells.find((c) => c.arm === arm && c.fixture === fx);
const threwSet = (arm) => cells.filter((c) => c.arm === arm && c.threw !== null).map((c) => c.fixture).sort();
const refErr = cells.filter((c) => c.threw && c.threw.name === 'ReferenceError' && /rmSync/.test(c.threw.message)).map((c) => c.fixture).sort();

// ── 3. P4 — behaviour preservation, compared as sorted JSON ──────────────────────────────────────
const effects = (c) => JSON.stringify({ argv: c.argv, refused: c.refused, left: c.left });
const checkoutArgv = (c) => JSON.stringify(c.argv.filter((a) => a[0] === 'checkout'));
const p4 = {
  F1identical: effects(cell('DEAD', 'F1')) === effects(cell('CURED', 'F1')),
  F3identical: effects(cell('DEAD', 'F3')) === effects(cell('CURED', 'F3')),
  F4checkoutIdentical: checkoutArgv(cell('DEAD', 'F4')) === checkoutArgv(cell('CURED', 'F4')),
  F1effects: effects(cell('DEAD', 'F1')), F4deadCheckout: checkoutArgv(cell('DEAD', 'F4')),
};

// ── 4. cripples ──────────────────────────────────────────────────────────────────────────────────
// C1 — DESTRUCTION cripple, named as one in PREREG §4: no path is ever classified `??`.
const C1_DEAD = DEAD_TEXT.replace(UNTRACKED_CLASSIFIER, UNTRACKED_CLASSIFIER.replace("=== '??'", "=== '???'"));
const C1_CURED = CURED_TEXT.replace(UNTRACKED_CLASSIFIER, UNTRACKED_CLASSIFIER.replace("=== '??'", "=== '???'"));
const c1Cells = Object.keys(FIXTURES).flatMap((fx) => [runCell('DEAD', C1_DEAD, fx), runCell('CURED', C1_CURED, fx)]);
const c1Threw = c1Cells.filter((c) => c.arm === 'DEAD' && c.threw !== null).map((c) => c.fixture).sort();
const c1LeftTotal = c1Cells.filter((c) => c.arm === 'CURED').reduce((n, c) => n + c.left.length, 0);
const c1Applied = C1_DEAD !== DEAD_TEXT && C1_CURED !== CURED_TEXT;

// C2 — the report-removal cripple: keeps P3 from being vacuous.
const C2_CURED = CURED_TEXT.replace(CURED_LINE, '  for (const p of untracked) void p;');
const c2Cells = Object.keys(FIXTURES).map((fx) => runCell('CURED', C2_CURED, fx));
const c2LeftTotal = c2Cells.reduce((n, c) => n + c.left.length, 0);
const c2Threw = c2Cells.filter((c) => c.threw !== null).length;
const c2Applied = C2_CURED !== CURED_TEXT;

// ── 5. P6 — the latency figure, re-read rather than carried ──────────────────────────────────────
const recNames = realGit(['ls-files', OWN_DIR]).trim().split('\n')
  .filter((p) => /\.(out|err)$/.test(p));
let refErrLines = 0;
let restoreFailedLines = 0;
for (const p of recNames) {
  const t = readFileSync(join(REPO, p), 'utf8');
  refErrLines += t.split('\n').filter((l) => l.includes('ReferenceError')).length;
  restoreFailedLines += t.split('\n').filter((l) => l.includes('RESTORE FAILED')).length;
}

// ── 6. P7 — prospective reach over the population round455 actually drives ───────────────────────
const rec = readFileSync(join(REPO, REC453), 'utf8');
const m = /^runs that modified a tracked file: (\d+) (\[.*\])$/m.exec(rec);
let sliced = null;
let slicedCount = null;
if (m !== null) { slicedCount = Number(m[1]); try { sliced = JSON.parse(m[2]); } catch { sliced = null; } }
// HIS — sliced out of the round455 file's own `const HIS = [` literal, not typed here.
const hisBlockStart = subjText.indexOf('const HIS = [');
const hisBlock = hisBlockStart < 0 ? '' : subjText.slice(hisBlockStart, subjText.indexOf('];', hisBlockStart));
const HIS = [...hisBlock.matchAll(/'([^']+)'/g)].map((x) => x[1]);
const population = sliced === null ? null : [...sliced, ...HIS.filter((p) => !sliced.includes(p))];

// token list — sliced by anchor out of round449's own OTHER array, not hand-rolled
const r449 = readFileSync(join(REPO, R449), 'utf8');
const otherStart = r449.indexOf('const OTHER = CRIPPLE_TOKENONLY ? [] : [');
const otherBlock = otherStart < 0 ? '' : r449.slice(otherStart, r449.indexOf('];', otherStart));
const OTHER = [...otherBlock.matchAll(/'([^']+)'/g)].map((x) => x[1]);
// round449 keys `writeFileSync(` as its primary TOKEN (:139) and `writeRecording(` in W6 (:607);
// both are ADDED here deliberately and the addition is declared, not smuggled into "round449's list".
const TOKENS = [...new Set([...OTHER, 'writeFileSync(', 'writeRecording('])];

const LIT = /(?:join\(\s*(HERE|REPO)\s*,\s*'([^']+)'|new URL\(\s*'\.\/([^']+)'\s*,\s*import\.meta\.url)/;
const trackedAt = (p) => {
  try { realGit(['ls-files', '--error-unmatch', p]); return true; } catch { return false; }
};
const sites = [];
let lengthPreserved = true;
if (population !== null) {
  for (const f of population) {
    const raw = readFileSync(join(REPO, f), 'utf8');
    const blind = stripSource(raw, true);
    if (blind.length !== raw.length) lengthPreserved = false;
    for (const tok of TOKENS) {
      let i = blind.indexOf(tok);
      while (i >= 0) {
        const rawTail = raw.slice(i, i + 260);
        const mm = LIT.exec(rawTail);
        let target = null;
        if (mm !== null) {
          const lit = mm[2] ?? mm[3];
          target = mm[1] === 'REPO' ? lit : `${dirname(f)}/${lit}`;
        }
        sites.push({
          file: f, token: tok, offset: i,
          target, resolved: target !== null,
          inBound: target !== null && target.startsWith('docs/research/'),
          inOwnDir: target !== null && target.startsWith(OWN_DIR),
          tracked: target === null ? null : trackedAt(target),
        });
        i = blind.indexOf(tok, i + 1);
      }
    }
  }
}
const resolvedSites = sites.filter((s) => s.resolved);
const unresolvedSites = sites.filter((s) => !s.resolved);
// the arm's reachable set: resolved, in bound, outside OWN_DIR, NOT tracked at HEAD
const reach = resolvedSites.filter((s) => s.inBound && !s.inOwnDir && s.tracked === false);

// ── 7. predictions ───────────────────────────────────────────────────────────────────────────────
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const curedLeft = (fx) => cell('CURED', fx).left;
const preds = [
  { id: 'P1', claim: 'the slice is the file\'s own bytes, both ends pinned, and the arms differ in exactly 1 line', expected: 'start occurrences 1 / span unique true / first+last line true / line diff 1', measured: `start occurrences ${startOccurrences} / span unique ${spanOnce} / first+last line ${spanEndsRight} / line diff ${lineDiff(DEAD_TEXT, CURED_TEXT)}`, hit: startOccurrences === 1 && spanOnce && spanEndsRight && lineDiff(DEAD_TEXT, CURED_TEXT) === 1 },
  { id: 'P2', claim: 'the DEAD arm throws exactly where an untracked path is reached, graded as a NAME SET, each a ReferenceError naming rmSync', expected: '["F2","F4"] and ReferenceError/rmSync on both', measured: `${JSON.stringify(threwSet('DEAD'))} · ReferenceError naming rmSync ${JSON.stringify(refErr)}`, hit: eq(threwSet('DEAD'), ['F2', 'F4']) && eq(refErr, ['F2', 'F4']) },
  { id: 'P3', claim: 'the CURED arm throws nowhere and reports what it left, as sorted lists per fixture', expected: 'throws [] · F1 [] F2 [new.out] F3 [] F4 [new.out]', measured: `throws ${JSON.stringify(threwSet('CURED'))} · F1 ${JSON.stringify(curedLeft('F1'))} F2 ${JSON.stringify(curedLeft('F2'))} F3 ${JSON.stringify(curedLeft('F3'))} F4 ${JSON.stringify(curedLeft('F4'))}`, hit: eq(threwSet('CURED'), []) && eq(curedLeft('F1'), []) && eq(curedLeft('F2'), ['docs/research/roundX/new.out']) && eq(curedLeft('F3'), []) && eq(curedLeft('F4'), ['docs/research/roundX/new.out']) },
  { id: 'P4', claim: 'behaviour preservation: identical effects on F1 and F3, identical checkout argv on F4', expected: 'true / true / true', measured: `${p4.F1identical} / ${p4.F3identical} / ${p4.F4checkoutIdentical}`, hit: p4.F1identical && p4.F3identical && p4.F4checkoutIdentical },
  { id: 'P5', claim: 'the cure\'s destructive reach, measured by throwing stubs rather than read off source', expected: '0 destructive calls across all four CURED cells', measured: `${destructiveCalls.filter((d) => d.arm === 'CURED').length}`, hit: destructiveCalls.filter((d) => d.arm === 'CURED').length === 0 },
  { id: 'P6', claim: 'the latency figure re-read under this unit\'s own drive, not carried', expected: '4 recordings · ReferenceError 0 · RESTORE FAILED 0', measured: `${recNames.length} recordings · ReferenceError ${refErrLines} · RESTORE FAILED ${restoreFailedLines}`, hit: recNames.length === 4 && refErrLines === 0 && restoreFailedLines === 0 },
  { id: 'P7', claim: 'prospective reach: resolved write targets in bound, outside OWN_DIR, NOT tracked at HEAD', expected: '0, with UNRESOLVED residue reported separately', measured: `reach ${reach.length} · sites ${sites.length} · resolved ${resolvedSites.length} · UNRESOLVED ${unresolvedSites.length} · population ${population === null ? 'SLICE REFUSED' : population.length}`, hit: population !== null && reach.length === 0 },
  { id: 'C1', claim: 'DESTRUCTION cripple (declared): no path classified ?? => DEAD throws drop to [] and CURED leftUntracked drops to 0', expected: 'applied true · DEAD throws [] · CURED left total 0', measured: `applied ${c1Applied} · DEAD throws ${JSON.stringify(c1Threw)} · CURED left total ${c1LeftTotal}`, hit: c1Applied && eq(c1Threw, []) && c1LeftTotal === 0 },
  { id: 'C2', claim: 'report-removal cripple: the CURED arm goes SILENTLY LOSSY, which is what keeps P3 from being vacuous', expected: 'applied true · left total 0 · throws 0', measured: `applied ${c2Applied} · left total ${c2LeftTotal} · throws ${c2Threw}`, hit: c2Applied && c2LeftTotal === 0 && c2Threw === 0 },
  { id: 'KN', claim: 'the DEAD arm does NOT throw on F1, so P2\'s throw is attributable to the untracked arm and not to the slice', expected: 'no throw, non-empty checkout argv', measured: `threw ${JSON.stringify(cell('DEAD', 'F1').threw)} · argv ${checkoutArgv(cell('DEAD', 'F1'))}`, hit: cell('DEAD', 'F1').threw === null && cell('DEAD', 'F1').argv.length > 0 },
];

// ── 8. tail ──────────────────────────────────────────────────────────────────────────────────────
const packagesDiff = realGit(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();
const mutatingArgvs = childArgvs.filter((a) => a.some((x) => MUTATING_SUBS.has(x)));
const out = {
  unit: 'unit-600untrackedarm-2026-12-09', seat: 'Theseus', ranAt: new Date().toISOString(), rev: REV,
  subject: SUBJECT, spanSha: sha(span), subjectSha: sha(subjText), spanLines: spanLines.length,
  rmLine, curedLine: CURED_LINE, untrackedClassifier: UNTRACKED_CLASSIFIER,
  cells, c1Cells, c2Cells, p4, destructiveCalls,
  recordings: recNames, refErrLines, restoreFailedLines,
  population, slicedCount, his: HIS, tokens: TOKENS, tokenListSlicedFrom: R449,
  blindLengthPreserved: lengthPreserved,
  sites, reach, resolved: resolvedSites.length, unresolved: unresolvedSites.length,
  predictions: preds, hits: preds.filter((p) => p.hit).length, total: preds.length,
  packagesDiff, packagesDiffEmpty: packagesDiff === '', childArgvs, mutatingArgvs,
};
if (mutatingArgvs.length) die(4, `a mutating git subcommand was executed: ${JSON.stringify(mutatingArgvs)}`);
writeFileSync(join(OUT, 'untrackedarm.json'), `${JSON.stringify(out, null, 2)}\n`);
writeFileSync(join(OUT, 'sliced-restore.mjs'), `${span}\n`);

const lines = [];
const say = (s) => { lines.push(s); console.log(s); };
say(`rev            ${REV.slice(0, 8)}`);
say(`slice          ${SUBJECT} · span ${spanLines.length} lines · sha ${sha(span)} · unique ${spanOnce}`);
say(`arms           line diff ${lineDiff(DEAD_TEXT, CURED_TEXT)} · DEAD rmSync unbound · CURED push`);
say(`DEAD throws    ${JSON.stringify(threwSet('DEAD'))} (ReferenceError/rmSync ${JSON.stringify(refErr)})`);
say(`CURED throws   ${JSON.stringify(threwSet('CURED'))} · left F2 ${JSON.stringify(curedLeft('F2'))} F4 ${JSON.stringify(curedLeft('F4'))}`);
say(`P4 preserve    F1 ${p4.F1identical} · F3 ${p4.F3identical} · F4 checkout ${p4.F4checkoutIdentical}`);
say(`P4 F4 checkout ${p4.F4deadCheckout}`);
say(`destructive    ${destructiveCalls.length} call(s) ${JSON.stringify(destructiveCalls)}`);
say(`latency        ${recNames.length} recordings · ReferenceError ${refErrLines} · RESTORE FAILED ${restoreFailedLines}`);
say(`population     ${population === null ? 'SLICE REFUSED' : population.length} (sliced ${slicedCount} + HIS ${HIS.length})`);
say(`write sites    ${sites.length} · resolved ${resolvedSites.length} · UNRESOLVED ${unresolvedSites.length} · blind length preserved ${lengthPreserved}`);
say(`reach          ${reach.length} ${JSON.stringify(reach.map((s) => `${s.file} -> ${s.target}`))}`);
say(`C1 destruction DEAD throws ${JSON.stringify(c1Threw)} · CURED left total ${c1LeftTotal}`);
say(`C2 lossy       left total ${c2LeftTotal} · throws ${c2Threw}`);
for (const p of preds) say(`${p.hit ? 'HIT ' : 'MISS'} ${p.id}  expected ${p.expected}  measured ${p.measured}`);
say(`SUMMARY ${out.hits} of ${out.total} HIT; mutatingArgvs ${mutatingArgvs.length}; packagesDiffEmpty ${out.packagesDiffEmpty}`);
writeFileSync(join(OUT, 'drive.out'), `${lines.join('\n')}\n`);
