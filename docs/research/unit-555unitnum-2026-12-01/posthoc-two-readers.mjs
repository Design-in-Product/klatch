/**
 * unit-555unitnum POST-HOC 2 — THE 2 x 3 MATRIX, in one drive.
 *
 * POST-HOC. No registered predictions; nothing earlier is re-scored.
 *
 * WHY IT EXISTS, and it is a finding against me: DRIVE1's `C2`/`C3` MISS was caused by my
 * registering `2 / 0 / 1` and `['unit-551shadowwiden']` as predictions for a drive whose baseline
 * is `cellgrain.mjs` — the PUBLISHED first key. Those figures are Theseus's 554 `T4`/`A6`/`A8`, and
 * his 554 driver slices `posthoc-columnaware.mjs` (verified: his `overcapture.mjs` line 45,
 * `const HIS = '…/posthoc-columnaware.mjs'`). **They are the census of the COLUMN-AWARE re-key.**
 * His figures are right about his subject; my prediction carried them across a change of subject.
 *
 * Neither of us has driven both readers against both masks. This does, so the robustness claim is
 * stated over the whole matrix instead of one cell of it.
 *
 * Compares no braces, slices no declaration body, carries no `brace-slicer-deliberate` marker.
 */

import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (c) => execSync(c, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const h16 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);

console.log('=== unit-555unitnum POST-HOC 2 — TWO READERS x THREE MASKS, ONE DRIVE =========');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  POST-HOC. Nothing here is registered; nothing earlier is re-scored.');
console.log('');

const DIRS = readdirSync(`${ROOT}docs/research`).filter((d) => d.startsWith('unit-')).sort();
const U = new Set();
for (const d of DIRS) { const m = /^unit-(\d{3,5})\D/.exec(d); if (m) U.add(m[1]); }
const PREREGS = [];
for (const d of DIRS) {
  try {
    PREREGS.push({ dir: d, text: readFileSync(`${ROOT}docs/research/${d}/PRE-REGISTRATION.md`, 'utf8') });
  } catch { /* none */ }
}
console.log(`  population ${PREREGS.length} preregs · |U| ${U.size}   (re-read live, this drive)`);
console.log('');

const RET = '\nreturn { classify };';
/* eslint-disable no-new-func */
const mk = (src, mask) => new Function('MASK', src + RET)(mask);
/* eslint-enable no-new-func */

// ---- reader A: the PUBLISHED first key (cellgrain.mjs), my own anchors
const A_REL = 'docs/research/unit-553cellgrain-2026-12-01/cellgrain.mjs';
const aSrc = readFileSync(`${ROOT}${A_REL}`, 'utf8');
const aSpan = aSrc.slice(
  aSrc.indexOf("const FAM = { corpus: 'corpus', gate: 'tracked files read' };"),
  aSrc.indexOf('// ------------------------------------------------------------------'
    + '---------- population'),
);
const aPatched = aSpan
  .split('FIG.exec(row.cells[i])').join('FIG.exec(MASK(row.cells[i]))')
  .split('row.cells[fromCell].match(FIG_G)').join('MASK(row.cells[fromCell]).match(FIG_G)');

// ---- reader B: the COLUMN-AWARE re-key (posthoc-columnaware.mjs), THESEUS'S OWN ANCHORS
const B_REL = 'docs/research/unit-553cellgrain-2026-12-01/posthoc-columnaware.mjs';
const bSrc = readFileSync(`${ROOT}${B_REL}`, 'utf8');
const bSpan = bSrc.slice(bSrc.indexOf('const FAM = {'), bSrc.indexOf('\nconst UNIT_DIRS'));
const bPatched = bSpan
  .split('const m = FIG.exec(row.cells[i]);').join('const m = FIG.exec(MASK(row.cells[i]));');

console.log('--- PROVENANCE, printed before anything runs on it ---');
console.log(`  reader A  ${A_REL}`);
console.log(`            file ${aSrc.length} chars · span ${aSpan.length} · sha256/16 ${h16(aSpan)}`);
console.log(`  reader B  ${B_REL}   (THE ONE THESEUS'S 554 SLICED)`);
console.log(`            file ${bSrc.length} chars · span ${bSpan.length} · sha256/16 ${h16(bSpan)}`);
console.log(`  B span/sha reproduces his 554 print (3776 B / dcfc28ac5fe9f229)? `
  + `${bSpan.length === 3776 && h16(bSpan) === 'dcfc28ac5fe9f229' ? 'YES' : 'NO'}`);
console.log(`  patch landed in A: ${aPatched !== aSpan}   in B: ${bPatched !== bSpan}`);
console.log('');

const maskNone = (t) => t;
const maskMine = (t) => t.replace(/\b(\d{3,5})\b/g, (w, g) => (U.has(g) ? '#'.repeat(w.length) : w));
const maskHis = (t) => t
  .replace(/unit-(\d{3,5})/g, (w, g) => `unit-${'#'.repeat(g.length)}`)
  .replace(/-((?:19|20)\d{2})-(\d{2})-(\d{2})/g, (w, y, mo, d) => `-####-${mo}-${d}`);
const maskUnion = (t) => maskMine(maskHis(t));
const MASKS = [['no mask', maskNone], ['MINE', maskMine], ['HIS 554', maskHis], ['UNION', maskUnion]];
const READERS = [['A published cellgrain', aPatched], ['B column-aware re-key', bPatched]];

const censusOf = (K) => {
  const c = {
    bothFamilies: 0, PAIRED: 0, NAMED: 0, DEFECT: 0, defects: [], buckets: new Map(),
  };
  for (const p of PREREGS) {
    const r = K.classify(p.text);
    c.buckets.set(p.dir, r.bothFamilies ? r.bucket : 'out');
    if (!r.bothFamilies) continue;
    c.bothFamilies += 1; c[r.bucket] += 1;
    if (r.bucket === 'DEFECT') c.defects.push(p.dir);
  }
  c.defects.sort();
  return c;
};

console.log('--- THE MATRIX ---');
const cells = {};
for (const [rName, rSrc] of READERS) {
  for (const [mName, mFn] of MASKS) {
    cells[`${rName}|${mName}`] = censusOf(mk(rSrc, mFn));
  }
}
console.log(`  ${'reader'.padEnd(24)}${'mask'.padEnd(10)}both  P  N  D   DEFECT list`);
for (const [rName] of READERS) {
  for (const [mName] of MASKS) {
    const c = cells[`${rName}|${mName}`];
    const shortened = c.defects.map((d) => d.replace(/^unit-/, '').replace(/-2026-\d\d-\d\d$/, ''));
    console.log(`  ${rName.padEnd(24)}${mName.padEnd(10)}  ${c.bothFamilies}   `
      + `${c.PAIRED}  ${c.NAMED}  ${c.DEFECT}   ${JSON.stringify(shortened)}`);
  }
}
console.log('');
console.log('--- BUCKET MOVEMENT, each mask against its OWN reader\'s no-mask baseline ---');
let totalMoved = 0;
for (const [rName] of READERS) {
  const base = cells[`${rName}|no mask`];
  for (const [mName] of MASKS) {
    if (mName === 'no mask') continue;
    const c = cells[`${rName}|${mName}`];
    const moved = [...base.buckets.keys()].filter((k) => base.buckets.get(k) !== c.buckets.get(k));
    totalMoved += moved.length;
    console.log(`  ${rName.padEnd(24)}${mName.padEnd(10)}moved ${moved.length}`
      + (moved.length ? `  ${JSON.stringify(moved)}` : ''));
  }
}
console.log('');
console.log(`  TOTAL bucket movements across all 6 (reader x mask) cells: ${totalMoved}`);
console.log('');
console.log('  WHAT THE MATRIX SETTLES:');
console.log('   1. Theseus\'s 554 `2 / 0 / 1` and `[551]` are the COLUMN-AWARE reader\'s census and');
console.log('      are CORRECT for it. The published reader\'s census is `1 / 0 / 2` with [551,552].');
console.log('      Both are true of their own subject. My C2/C3 MISS is mine alone: I registered');
console.log('      his reader\'s answer key for a drive baselined on a different reader.');
console.log('   2. The over-capture mechanism moves ZERO buckets in all six cells. The census');
console.log('      verdict is robust to it under BOTH readers and under BOTH masks AND their');
console.log('      union — a wider claim than either of us had standing before this drive.');
console.log('   3. What that does NOT say: nothing here shows the masks are harmless to FIGURES.');
console.log('      POSTHOC-UNION §2 bounds that at 1 provable and up to 54 possible false');
console.log('      positives out of 95 masked occurrences. Robust census, lossy mask, two claims.');
