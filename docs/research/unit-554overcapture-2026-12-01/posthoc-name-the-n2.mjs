/**
 * unit-554overcapture — POST-HOC: name the N2 rows, so T5's cause is MEASURED.
 *
 * `T5` registered his published `N2 = 4` and measured **6** on the live tree. The obvious cause is
 * that my own prereg joined the population between his drive and mine — but "obvious" is the word
 * this project forbids. This file names all 6 rows and partitions them by directory, and it
 * re-runs the same predicate over the population **with `unit-554` excluded**, which is the only
 * reading that can say whether 6 - 4 = my own two rows or something else.
 *
 * The main driver is NOT edited. Its artefact stands; this is a second reading beside it.
 */

import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (c) => execSync(c, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const pad = (s, n) => String(s).padEnd(n, ' ');
const HIS = 'docs/research/unit-553cellgrain-2026-12-01/posthoc-columnaware.mjs';
const hisSrc = readFileSync(`${ROOT}${HIS}`, 'utf8');
const span = hisSrc.slice(hisSrc.indexOf('const FAM = {'), hisSrc.indexOf('\nconst UNIT_DIRS'));
// eslint-disable-next-line no-new-func
const { classify } = new Function(`${span}\nreturn { classify };`)();

console.log('=== unit-554overcapture POST-HOC — NAMING THE N2 ROWS =========================');
console.log(`  clock  ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`
  + `    HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);
console.log(`  slice: ${span.length} B  sha256/16 `
  + `${createHash('sha256').update(span).digest('hex').slice(0, 16)}  (same span as the driver)`);

const DIRS = readdirSync(`${ROOT}docs/research`).filter((d) => d.startsWith('unit-')).sort();
const P = [];
for (const d of DIRS) {
  try {
    P.push({ dir: d, text: readFileSync(`${ROOT}docs/research/${d}/PRE-REGISTRATION.md`, 'utf8') });
  } catch { /**/ }
}
const n2 = [];
for (const p of P) {
  const k = classify(p.text);
  for (const r of [...k.cf, ...k.gf]) {
    if (r.figs.length >= 2 && !r.hdrRegime && !r.rowRegime) n2.push({ dir: p.dir, r });
  }
}
console.log('');
console.log(`  population ${P.length} preregs    N2 rows ${n2.length}`);
console.log('');
for (const x of n2) {
  console.log(`    ${pad(x.dir, 37)} val ${pad(x.r.value, 5)} figs `
    + `${pad(JSON.stringify(x.r.figs), 8)} ${x.r.row.raw.trim().slice(0, 70)}`);
}
const byDir = new Map();
for (const x of n2) byDir.set(x.dir, (byDir.get(x.dir) || 0) + 1);
console.log('');
console.log('  --- per directory ---');
for (const [d, n] of byDir) console.log(`    ${pad(d, 40)} ${n}`);
const mine = n2.filter((x) => x.dir.startsWith('unit-554')).length;
const notMine = n2.length - mine;
console.log('');
console.log(`  N2 rows in MY OWN prereg (unit-554): ${mine}`);
console.log(`  N2 rows with unit-554 EXCLUDED:      ${notMine}`);
console.log(`  his published figure:                 4`);
console.log(`  VERDICT: ${notMine === 4
  ? 'T5\'s miss is FULLY accounted for by my own prereg joining the population.'
  : `T5's miss is NOT fully accounted for by my prereg — ${notMine} vs his 4, so `
    + `${notMine - 4} row(s) moved for some other reason and that reason is UNMEASURED.`}`);
console.log('');
console.log('  This is a second reading, printed beside the driver\'s, never instead of it.');
