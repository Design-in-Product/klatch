/**
 * unit-590 ADDENDUM driver — key the self-check reader on its MECHANISM, not on a token.
 *
 * Committed before it runs. Registrations in `CORRECTION.md` (committed alone with run 1's
 * captures, one commit earlier): `K1` control, `A1` the mechanism key separates the arms,
 * `A2` the token key is constant-TRUE across both arms (the defect reproduced), `A3`
 * `stripSource` is constant-FALSE across both arms (the obvious cure, failing the other
 * way), `A4` the registered key and the driven key differ on the pre-cure arm.
 *
 * Both arms are the same two sources run 1 used: cured from the working tree, pre-cure from
 * blob `ea986996` via `git show`. Nothing here re-grades `K0` or `P1`–`P5`.
 *
 * Usage:
 *   node docs/research/unit-590chanstoprestore-2026-12-08/addendum-key-the-selfcheck-on-its-mechanism.mjs
 */

import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { bodyOf } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const HERE = path.join(REPO, 'docs/research/unit-590chanstoprestore-2026-12-08');
const OUT = path.join(HERE, 'captures-addendum');
const SUBJECT_REL = 'docs/research/unit-565chanstop-2026-12-04/drive.mjs';
const PRECURE_BLOB = 'ea98699656443d8d0a9ad6633e3a768d980ebf79';

fs.mkdirSync(OUT, { recursive: true });

const refuse = (why, text) => {
  fs.writeFileSync(path.join(OUT, 'refusal.txt'),
    `REFUSED: ${why}\n${text ? `first failure text: ${text}\n` : ''}`);
  console.error(`REFUSED: ${why}`);
  if (text) console.error(`first failure text: ${text}`);
  process.exit(2);
};

/** No mutating git argv is reachable from this driver: the only git call is `show`. */
const curedSrc = fs.readFileSync(path.join(REPO, SUBJECT_REL), 'utf8');
const precureSrc = execFileSync('git', ['show', PRECURE_BLOB], { encoding: 'utf8', cwd: REPO });

/* ----------------------------------------------------------------------------- the three readers */

const DECL = 'reportRestored';

/** The shipped key: a declaration that slices, AND a call site beyond its own declaration. */
function mechanismKey(src) {
  const body = bodyOf(src, DECL);
  const slices = typeof body === 'string';
  // Occurrences of `reportRestored(` that are not the declaration itself.
  const occurrences = [...src.matchAll(new RegExp(`${DECL}\\(`, 'g'))].map((m) => m.index);
  const declAt = src.indexOf(`function ${DECL}(`);
  const callSites = occurrences.filter((i) => i !== declAt + 'function '.length);
  return { slices, declAt, occurrences: occurrences.length, callSites: callSites.length,
    verdict: slices && callSites.length > 0 };
}

/** Run 1's key, verbatim — the defect, re-driven so its reach is measured and not described. */
const tokenKey = (src) => /restored /.test(src) || /restored:/.test(src);

/** What `PREREG.md` §5 actually registered, alone. */
const registeredKey = (src) => /restored:/.test(src);

/** The obvious cure: erase string literals first. */
const strippedKey = (src) => /restored/.test(stripSource(src, true));

/* ------------------------------------------------------------------------------------- the legs */

const legs = [];
const red = [];
const add = (id, claim, registered, measured, ok) => {
  legs.push({ id, claim, registered, measured, verdict: ok ? 'green' : 'RED' });
  if (!ok) red.push(id);
};

const curedMech = mechanismKey(curedSrc);
const precureMech = mechanismKey(precureSrc);

// K1 — control, own leg. Not pre-checked: made here or not at all.
const k1 = curedMech.slices;
add('K1', `bodyOf slices ${DECL} out of the CURED working-tree subject`,
  'slices = true', `slices:${curedMech.slices} declAt:${curedMech.declAt}`, k1);
if (!k1) refuse(`K1 failed — bodyOf cannot slice ${DECL} out of the cured subject, so every leg below is vacuous`,
  JSON.stringify({ declAt: curedMech.declAt, occurrences: curedMech.occurrences }));

// A1 — the mechanism key separates the arms.
const a1 = curedMech.verdict === true && precureMech.verdict === false;
add('A1', 'the MECHANISM key separates the arms where the token key did not',
  'cured verdict true, pre-cure verdict false',
  `cured:{slices:${curedMech.slices},callSites:${curedMech.callSites},verdict:${curedMech.verdict}} precure:{slices:${precureMech.slices},callSites:${precureMech.callSites},verdict:${precureMech.verdict}}`,
  a1);

// A2 — the token key is constant-TRUE: the defect, reproduced.
const tokenCured = tokenKey(curedSrc);
const tokenPrecure = tokenKey(precureSrc);
const a2 = tokenCured === true && tokenPrecure === true;
add('A2', "run 1's token key is constant-TRUE across both arms, so it graded nothing",
  'cured true AND pre-cure true', `cured:${tokenCured} precure:${tokenPrecure}`, a2);

// A3 — stripSource is constant-FALSE: the obvious cure, failing the other way.
const stripCured = strippedKey(curedSrc);
const stripPrecure = strippedKey(precureSrc);
const a3 = stripCured === false && stripPrecure === false;
add('A3', 'the obvious cure (stripSource) is constant-FALSE across both arms — including on the file that carries the self-check',
  'cured false AND pre-cure false', `cured:${stripCured} precure:${stripPrecure}`, a3);

// A4 — the registered key and the driven key differ on the pre-cure arm.
const regPrecure = registeredKey(precureSrc);
const a4 = regPrecure === false && tokenPrecure === true;
add('A4', "PREREG's registered key and the key the driver ran genuinely differ on the pre-cure arm",
  '/restored:/ false, /restored / || /restored:/ true', `registered:${regPrecure} driven:${tokenPrecure}`, a4);

/* ------------------------------------------------------------------------------------- the tail */

const packagesDiff = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages'], { encoding: 'utf8', cwd: REPO }).trim();
const porcelainPaths = execFileSync('git', ['status', '--porcelain', '-z'], { encoding: 'utf8', cwd: REPO })
  .split('\0').filter(Boolean).map((rec) => rec.slice(3));

fs.writeFileSync(path.join(OUT, 'mechanism-key.json'), JSON.stringify({
  unit: 'unit-590chanstoprestore-2026-12-08',
  addendum: 'key the self-check reader on its mechanism',
  when: execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim(),
  subject: SUBJECT_REL,
  precureBlob: PRECURE_BLOB,
  readers: {
    mechanism: { cured: curedMech, precure: precureMech },
    token: { cured: tokenCured, precure: tokenPrecure },
    registered: { precure: regPrecure },
    stripped: { cured: stripCured, precure: stripPrecure },
  },
  curedSelfCheckBody: bodyOf(curedSrc, DECL),
  legs,
  red,
  tail: {
    packagesDiff,
    packagesDiffEmpty: packagesDiff === '',
    porcelainPaths,
    gitArgvs: 4,
    mutatingGitArgvs: 0,
    argvsThatRanTheSubject: 0,
  },
}, null, 2) + '\n');

for (const l of legs) {
  console.log(`${l.verdict === 'green' ? 'ok  ' : 'RED '} ${l.id}  ${l.claim}`);
  console.log(`      registered: ${l.registered}`);
  console.log(`      measured:   ${l.measured}`);
}
console.log(`\ntail: packagesDiff=${packagesDiff === '' ? 'EMPTY' : packagesDiff} · mutatingGitArgvs=0 · ranTheSubject=0`);
console.log(`porcelain: ${porcelainPaths.length === 0 ? '(clean)' : porcelainPaths.join(' · ')}`);
console.log(`\nlegs=${legs.length} red=[${red.join(',')}] refused=[] preds=4 controls=1`);
process.exit(red.length === 0 ? 0 : 1);
