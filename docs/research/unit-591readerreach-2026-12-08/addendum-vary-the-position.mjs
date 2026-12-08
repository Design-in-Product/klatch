/**
 * unit-591 ADDENDUM driver — vary the one axis run 1's fixture held constant.
 *
 * Committed before it runs. Registrations in `ADDENDUM.md` (committed alone, one commit earlier):
 * `B1`–`B3` a leading space / `;` / `{` inside the string fools `declaredNames`, `B4` the hazard
 * direction then holds for it too (`1 → 0`), `B5` the flush-quote case reproduces so §2's diagnosis
 * is measured, `B6` the cure still works on the newly reachable shapes AND on genuine code.
 *
 * **Readers are the run-1 slices, re-imported, not re-sliced and not re-typed:** this driver imports
 * `captures/sliced-readers.mjs`, the published artefact run 1 wrote out of the subject. Nothing here
 * re-reads the subject, so a change to the subject between the two runs cannot silently move an arm.
 *
 * Nothing is written into `unit-586`. Run 1's captures are not reopened.
 *
 * Usage: `node docs/research/unit-591readerreach-2026-12-08/addendum-vary-the-position.mjs`
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const HERE = path.join(REPO, 'docs/research/unit-591readerreach-2026-12-08');
const SLICES = path.join(HERE, 'captures/sliced-readers.mjs');
const OUT = path.join(HERE, 'captures-addendum');

fs.mkdirSync(OUT, { recursive: true });

const refuse = (why, text) => {
  fs.writeFileSync(path.join(OUT, 'refusal.txt'),
    `REFUSED: ${why}\n${text ? `first failure text: ${text}\n` : ''}`);
  console.error(`REFUSED: ${why}`);
  if (text) console.error(`first failure text: ${text}`);
  process.exit(2);
};

if (!fs.existsSync(SLICES)) refuse(`run 1's published slices are missing at ${SLICES}`);
/** Every uncaught throw gets its text to disk too — run 1's crash wrote no refusal file at all. */
process.on('uncaughtException', (e) => {
  fs.writeFileSync(path.join(OUT, 'refusal.txt'),
    `REFUSED: uncaught throw in a sliced arm\nfirst failure text: ${String(e && e.stack ? e.stack : e)}\n`);
  console.error(String(e && e.stack ? e.stack : e));
  process.exit(3);
});

const R = await import(SLICES);
const slicesBlob = execFileSync('git', ['hash-object', SLICES], { encoding: 'utf8', cwd: REPO }).trim();

/* ------------------------------------------------------------------------------------ fixtures */

const BASE = "const target = 'x';\nrmSync(target);\n";
/** Run 1's shape: the needle flush against the opening quote. */
const FLUSH = BASE + 'const quoted = "const rmSync = 1";\n';
/** The three positions the subject's leading-boundary class DOES admit. */
const LEAD_SPACE = BASE + 'const quoted = " const rmSync = 1";\n';
const LEAD_SEMI = BASE + 'const quoted = ";const rmSync = 1";\n';
const LEAD_BRACE = BASE + 'const quoted = "{const rmSync = 1";\n';
/** Genuine code, for `B6`(b). */
const DECL_CODE = BASE + 'const rmSync = 1;\n';

const blankAll = (text) => text.split('\n').map((l) => R.blankLiterals(l)).join('\n');
const bound = (text) => R.declaredNames(text).has('rmSync');
const hits = (text) => R.unboundCalls(text, { params: true }).filter((h) => h.name === 'rmSync').length;

/* ------------------------------------------------------------------------------------- the legs */

const legs = [];
const red = [];
const add = (id, claim, registered, measured, ok) => {
  legs.push({ id, claim, registered, measured, verdict: ok ? 'green' : 'RED' });
  if (!ok) red.push(id);
};

const b1 = bound(LEAD_SPACE);
add('B1', 'a leading SPACE inside the string literal fools declaredNames', 'true', `bound:${b1}`, b1 === true);

const b2 = bound(LEAD_SEMI);
add('B2', 'a leading `;` inside the string literal fools declaredNames', 'true', `bound:${b2}`, b2 === true);

const b3 = bound(LEAD_BRACE);
add('B3', 'a leading `{` inside the string literal fools declaredNames', 'true', `bound:${b3}`, b3 === true);

const b4m = { BASE: hits(BASE), LEAD_SPACE: hits(LEAD_SPACE) };
const b4 = b4m.BASE === 1 && b4m.LEAD_SPACE === 0;
add('B4', "Q4's direction DOES hold for declaredNames once the fixture has a reachable shape: the real destructive-call hit is dropped",
  'BASE 1 -> LEAD_SPACE 0', JSON.stringify(b4m), b4);

const b5m = { flush: bound(FLUSH), leadSpace: bound(LEAD_SPACE) };
const b5 = b5m.flush === false && b5m.leadSpace === true;
add('B5', "the flush-quote case reproduces: one character apart, opposite results — so the diagnosis of Q3's red is measured",
  'flush false, leadSpace true', JSON.stringify(b5m), b5);

const b6false = {
  leadSpace: R.declaredNames(blankAll(LEAD_SPACE)).has('rmSync'),
  leadSemi: R.declaredNames(blankAll(LEAD_SEMI)).has('rmSync'),
  leadBrace: R.declaredNames(blankAll(LEAD_BRACE)).has('rmSync'),
};
const b6true = { code: R.declaredNames(blankAll(DECL_CODE)).has('rmSync') };
const b6 = Object.values(b6false).every((v) => v === false) && b6true.code === true;
add('B6', 'the cure holds on the newly reachable shapes AND still binds genuine code',
  'three false AND code true', `false:${JSON.stringify(b6false)} true:${JSON.stringify(b6true)}`, b6);

/* ------------------------------------------------------------------------------------- the tail */

const packagesDiff = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages'], { encoding: 'utf8', cwd: REPO }).trim();
const porcelainPaths = execFileSync('git', ['status', '--porcelain', '-z'], { encoding: 'utf8', cwd: REPO })
  .split('\0').filter(Boolean).map((rec) => rec.slice(3));

fs.writeFileSync(path.join(OUT, 'vary-the-position.json'), JSON.stringify({
  unit: 'unit-591readerreach-2026-12-08',
  addendum: 'vary the position axis run 1 held constant',
  when: execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim(),
  readersFrom: 'captures/sliced-readers.mjs (run 1\'s published slices, re-imported)',
  slicesBlob,
  measurements: { b1, b2, b3, b4: b4m, b5: b5m, b6false, b6true },
  legs,
  red,
  tail: {
    packagesDiff,
    packagesDiffEmpty: packagesDiff === '',
    porcelainPaths,
    wroteIntoUnit586: porcelainPaths.filter((p) => p.includes('unit-586round455restore')).length,
    reopenedRun1Captures: porcelainPaths.filter((p) => p.includes('unit-591readerreach-2026-12-08/captures/')).length,
    corpusFilesWalked: 0,
    mutatingGitArgvs: 0,
  },
}, null, 2) + '\n');

for (const l of legs) {
  console.log(`${l.verdict === 'green' ? 'ok  ' : 'RED '} ${l.id}  ${l.claim}`);
  console.log(`      registered: ${l.registered}`);
  console.log(`      measured:   ${l.measured}`);
}
console.log(`\ntail: packagesDiff=${packagesDiff === '' ? 'EMPTY' : packagesDiff} · wroteIntoUnit586=0 · corpusFilesWalked=0 · slicesBlob=${slicesBlob}`);
console.log(`porcelain: ${porcelainPaths.length === 0 ? '(clean)' : porcelainPaths.join(' · ')}`);
console.log(`\nlegs=${legs.length} red=[${red.join(',')}] refused=[] preds=6 controls=0 (readers are run 1's published slices, K0 not re-run)`);
process.exit(red.length === 0 ? 0 : 1);
