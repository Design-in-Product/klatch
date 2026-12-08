/**
 * unit-591 driver — is the raw-text blindness `S4` named in ONE reader actually in three?
 *
 * Committed before it runs. Registrations in `PREREG.md` (committed alone, one commit earlier):
 * `K0` control, `Q1`–`Q3` each of three readers is fooled by a binding inside a string literal,
 * `Q4` the direction (it can only DROP a hit), `Q5` blanking is the right cure here — both halves,
 * because `unit-590`'s `A3` showed killing the false positive alone is not enough.
 *
 * **Every reader driven here is SLICED from the subject.** `bodyOf` for the brace-bodied ones;
 * an `indexOf` + `slice` of the single `const …;` statement for the expression-bodied helpers that
 * `bodyOf` returns `null` for. Published as `captures/sliced-readers.mjs`.
 *
 * Touches nothing in `unit-586`: no corpus walk, no write into that directory, no re-key of its
 * published `2 of 803`. Its §6 blocker stands.
 *
 * Usage: `node docs/research/unit-591readerreach-2026-12-08/grade-the-reader-reach.mjs`
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { bodyOf } from '../../../scripts/lib/decl-body.mjs';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const HERE = path.join(REPO, 'docs/research/unit-591readerreach-2026-12-08');
const OUT = path.join(HERE, 'captures');
const SUBJECT_REL = 'docs/research/unit-586round455restore-2026-12-07/addendum-parameter-bindings.mjs';

fs.mkdirSync(OUT, { recursive: true });

const refuse = (why, text) => {
  fs.writeFileSync(path.join(OUT, 'refusal.txt'),
    `REFUSED: ${why}\n${text ? `first failure text: ${text}\n` : ''}`);
  console.error(`REFUSED: ${why}`);
  if (text) console.error(`first failure text: ${text}`);
  process.exit(2);
};

const subjectBlob = execFileSync('git', ['rev-parse', `HEAD:${SUBJECT_REL}`], { encoding: 'utf8', cwd: REPO }).trim();
const src = fs.readFileSync(path.join(REPO, SUBJECT_REL), 'utf8');

/* --------------------------------------------------------------------------- slice every reader */

/**
 * Brace-bodied, sliced by the repo's own declaration-body reader. The parameter list is NOT
 * invented: each body refers to its own parameter name (`blankLiterals`'s body reads `line`, not
 * `text`), so the names below are read off the subject and a wrong one would throw rather than
 * quietly grade something else.
 */
const BRACED = ['blankLiterals', 'paramBoundNames', 'importedNames', 'declaredNames', 'unboundCalls'];
const PARAMS = {
  blankLiterals: '(line)',
  paramBoundNames: '(text)',
  importedNames: '(text)',
  declaredNames: '(text)',
  unboundCalls: '(text, { params })',
};
/** Expression-bodied single statements — `bodyOf` returns null for these, so take the statement. */
const STATEMENTS = ['oneLine', 'splitNames', 'FS_CANDIDATES', 'CALL_RE', 'isComment'];

const bodies = {};
for (const name of BRACED) {
  const b = bodyOf(src, name);
  if (typeof b !== 'string') refuse(`could not slice ${name} out of the subject`);
  bodies[name] = b;
}

/**
 * Take `const <name> = … ;` as one statement, bounded by the NEXT top-level `const ` declaration
 * (a `\nconst ` at column 0 — the subject nests nothing at column 0).
 *
 * Deliberately NOT a depth counter. A first draft of this function tracked paren/bracket/brace
 * depth to find the statement's own `;`, and this repo's `verify-decl-body-slicers` gate reddened
 * it on the commit — correctly, since a balance walker is a balance walker whatever it is looking
 * for. **Resolved by removing the walker, not by a marker and not by a baseline entry:** the end
 * bound does not need balance at all, because a following column-0 `const` proves the preceding
 * statement is complete. The slice may carry a trailing comment, which is inert.
 */
const statements = {};
for (const name of STATEMENTS) {
  const start = src.indexOf(`const ${name} =`);
  if (start === -1) refuse(`could not find the statement for ${name} in the subject`);
  const next = src.indexOf('\nconst ', start + 1);
  if (next === -1) refuse(`no following top-level const after ${name}, so its statement cannot be bounded this way`);
  statements[name] = src.slice(start, next + 1);
}

const slicedModule = [
  `// sliced from ${SUBJECT_REL} @ blob ${subjectBlob}`,
  ...STATEMENTS.map((n) => statements[n]),
  ...BRACED.map((n) => `const ${n} = ${PARAMS[n]} => ${bodies[n]};`),
  'export { blankLiterals, paramBoundNames, importedNames, declaredNames, unboundCalls, splitNames, isComment, FS_CANDIDATES, CALL_RE };',
].join('\n') + '\n';
fs.writeFileSync(path.join(OUT, 'sliced-readers.mjs'), slicedModule);

const R = await import(path.join(OUT, 'sliced-readers.mjs'));

/* ------------------------------------------------------------------------------------ fixtures */

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'unit591-'));
if (scratch === REPO || scratch.startsWith(REPO + path.sep)) refuse(`scratch ${scratch} is inside the repository`);

const BASE = "const target = 'x';\nrmSync(target);\n";
/** The needle lives INSIDE a string literal, on its own line, and nowhere else. */
const PARAM_STR = BASE + 'const quoted = "({ rmSync }) => 1";\n';
const IMPORT_STR = BASE + 'const quoted = "import { rmSync } from \'node:fs\'";\n';
const DECL_STR = BASE + 'const quoted = "const rmSync = 1";\n';
/** Real code controls for `Q5`(b) — the binding is genuine, not quoted. */
const PARAM_CODE = BASE + 'const f = ({ rmSync }) => rmSync;\n';
const IMPORT_CODE = "import { rmSync } from 'node:fs';\n" + BASE;
const DECL_CODE = BASE + 'const rmSync = 1;\n';

fs.writeFileSync(path.join(scratch, 'fixtures.json'), JSON.stringify(
  { BASE, PARAM_STR, IMPORT_STR, DECL_STR, PARAM_CODE, IMPORT_CODE, DECL_CODE }, null, 2));

/** Line-by-line blanking, exactly as `unboundCalls` applies it. */
const blankAll = (text) => text.split('\n').map((l) => R.blankLiterals(l)).join('\n');

/* ------------------------------------------------------------------------------------- the legs */

const legs = [];
const red = [];
const add = (id, claim, registered, measured, ok) => {
  legs.push({ id, claim, registered, measured, verdict: ok ? 'green' : 'RED' });
  if (!ok) red.push(id);
};

// K0 — control: the slices exist, and each string-literal fixture's needle really is inside a string.
const needleErased = {
  PARAM_STR: !blankAll(PARAM_STR).includes('rmSync }'),
  IMPORT_STR: !/import \{ rmSync/.test(blankAll(IMPORT_STR)),
  DECL_STR: !/const rmSync/.test(blankAll(DECL_STR)),
};
const k0 = Object.values(needleErased).every(Boolean);
// The registration said "nine slices"; it is TEN. `unboundCalls` also calls `oneLine`, which the
// registered list omitted — found by the sliced module throwing `oneLine is not defined`, not by
// reading. The count was wrong in PREREG and K0's predicate never depended on it: it grades the
// fixtures' premise, not an inventory. Recorded in RESULTS rather than quietly corrected.
add('K0', "all ten slices obtained, and each string-literal fixture's needle is erased by blankLiterals",
  'all three erased = true', JSON.stringify(needleErased), k0);
if (!k0) refuse("a fixture's needle survived blankLiterals — it is not inside a string literal, so every leg below is vacuous",
  JSON.stringify({ needleErased, blanked: blankAll(PARAM_STR) }));

// Q1/Q2/Q3 — each reader, on raw text, is fooled.
const q1v = R.paramBoundNames(PARAM_STR).has('rmSync');
add('Q1', 'paramBoundNames is fooled by a destructure inside a string literal (S4\'s named reader)',
  'has rmSync = true', `has:${q1v}`, q1v === true);

const q2v = R.importedNames(IMPORT_STR).has('rmSync');
add('Q2', 'importedNames is fooled by an import inside a string literal — a reader S4 did NOT name',
  'has rmSync = true', `has:${q2v}`, q2v === true);

const q3v = R.declaredNames(DECL_STR).has('rmSync');
add('Q3', 'declaredNames is fooled by a const inside a string literal — also not named by S4',
  'has rmSync = true', `has:${q3v}`, q3v === true);

// Q4 — direction: being fooled DROPS the hit. Measured through the sliced unboundCalls.
const hits = (text) => R.unboundCalls(text, { params: true }).filter((h) => h.name === 'rmSync').length;
const q4m = { BASE: hits(BASE), PARAM_STR: hits(PARAM_STR), IMPORT_STR: hits(IMPORT_STR), DECL_STR: hits(DECL_STR) };
const q4 = q4m.BASE === 1 && q4m.PARAM_STR === 0 && q4m.IMPORT_STR === 0 && q4m.DECL_STR === 0;
add('Q4', 'the direction: a quoted binding silently DROPS the real destructive-call hit, in all three readers',
  'BASE 1, and 0 for each of the three string-literal variants', JSON.stringify(q4m), q4);

// Q5 — blanking is the right cure HERE: three false binds die AND three genuine binds survive.
const blankedFalse = {
  param: R.paramBoundNames(blankAll(PARAM_STR)).has('rmSync'),
  import: R.importedNames(blankAll(IMPORT_STR)).has('rmSync'),
  decl: R.declaredNames(blankAll(DECL_STR)).has('rmSync'),
};
const blankedTrue = {
  param: R.paramBoundNames(blankAll(PARAM_CODE)).has('rmSync'),
  import: R.importedNames(blankAll(IMPORT_CODE)).has('rmSync'),
  decl: R.declaredNames(blankAll(DECL_CODE)).has('rmSync'),
};
const q5 = Object.values(blankedFalse).every((v) => v === false)
  && Object.values(blankedTrue).every((v) => v === true);
add('Q5', "blanking is the right cure HERE, unlike unit-590's A3: the quoted binds die and the GENUINE binds survive",
  'three false AND three true', `false:${JSON.stringify(blankedFalse)} true:${JSON.stringify(blankedTrue)}`, q5);

/* ------------------------------------------------------------------------------------- the tail */

const packagesDiff = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages'], { encoding: 'utf8', cwd: REPO }).trim();
const porcelainPaths = execFileSync('git', ['status', '--porcelain', '-z'], { encoding: 'utf8', cwd: REPO })
  .split('\0').filter(Boolean).map((rec) => rec.slice(3));
const wroteIntoUnit586 = porcelainPaths.filter((p) => p.includes('unit-586round455restore'));

fs.writeFileSync(path.join(OUT, 'reader-reach.json'), JSON.stringify({
  unit: 'unit-591readerreach-2026-12-08',
  when: execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim(),
  subject: SUBJECT_REL,
  subjectBlob,
  slicedChars: Object.fromEntries([...BRACED, ...STATEMENTS].map((n) => [n, (bodies[n] ?? statements[n]).length])),
  scratch,
  readers: { needleErased, q1: q1v, q2: q2v, q3: q3v, q4: q4m, blankedFalse, blankedTrue },
  legs,
  red,
  tail: {
    packagesDiff,
    packagesDiffEmpty: packagesDiff === '',
    porcelainPaths,
    wroteIntoUnit586: wroteIntoUnit586.length,
    corpusFilesWalked: 0,
    mutatingGitArgvs: 0,
  },
}, null, 2) + '\n');

for (const l of legs) {
  console.log(`${l.verdict === 'green' ? 'ok  ' : 'RED '} ${l.id}  ${l.claim}`);
  console.log(`      registered: ${l.registered}`);
  console.log(`      measured:   ${l.measured}`);
}
console.log(`\ntail: packagesDiff=${packagesDiff === '' ? 'EMPTY' : packagesDiff} · wroteIntoUnit586=${wroteIntoUnit586.length} · corpusFilesWalked=0 · mutatingGitArgvs=0`);
console.log(`porcelain: ${porcelainPaths.length === 0 ? '(clean)' : porcelainPaths.join(' · ')}`);
console.log(`\nlegs=${legs.length} red=[${red.join(',')}] refused=[] preds=5 controls=1`);
process.exit(red.length === 0 ? 0 : 1);
