/**
 * unit-554overcapture — POST-HOC 2: `522`'s provenance, and the reach of
 * "masking one non-figure promotes the next one".
 *
 * RESULTS §6 published this as a named absence. It is unblocked work, so it is done rather than
 * deferred: the cured `unit-524` corpus reading gained a third value (`522`) that no cell of mine
 * registered, and §3.2 said its provenance was unmeasured. This file measures it.
 *
 * It is a POST-HOC reading. Nothing here is credited as a prediction and nothing earlier is
 * re-scored; the driver and its artefact are untouched.
 *
 * PROXY, DECLARED UP FRONT: this corpus writes real figures in **bold** table cells. "Bold-marked"
 * is therefore used as a PROXY for "declared figure" and a bare digit group in prose as a proxy for
 * "non-figure". It is a proxy and not a proof: a real figure written without bold reads as suspect
 * here, and a bold non-figure reads as clean. The counts below are therefore an INDICATION of
 * reach, never an exact class size, and that limit is a property of the proxy, not of the trace.
 */

import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (c) => execSync(c, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const pad = (s, n) => String(s).padEnd(n, ' ');
const HIS = 'docs/research/unit-553cellgrain-2026-12-01/posthoc-columnaware.mjs';
const hisSrc = readFileSync(`${ROOT}${HIS}`, 'utf8');
const span = hisSrc.slice(hisSrc.indexOf('const FAM = {'), hisSrc.indexOf('\nconst UNIT_DIRS'));
const PATCH_A_FROM = 'const m = FIG.exec(row.cells[i]);';
const PATCH_A_TO = 'const m = FIG.exec(MASK(row.cells[i]));';
const PATCH_B_FROM = 'row, value, figs, block: b,';
const PATCH_B_TO = 'row, value, figs, block: b, fromCell,';
const patched = span.split(PATCH_A_FROM).join(PATCH_A_TO)
  .split(PATCH_B_FROM).join(PATCH_B_TO);
// eslint-disable-next-line no-new-func
const build = (mask) => new Function('MASK', `${patched}\nreturn { classify, FAM };`)(mask);
const blank = (re) => (s) => s.replace(re, (m) => m.replace(/\d/g, 'x'));
const maskUnit = blank(/unit-\d+/g);
const maskDate = blank(/\b\d{4}-\d{2}-\d{2}\b/g);
const maskBoth = (s) => maskDate(maskUnit(s));
const KHIS = build((s) => s);
const KCUR = build(maskBoth);

console.log('=== unit-554overcapture POST-HOC 2 — `522` AND THE PROMOTION MECHANISM =========');
console.log(`  clock  ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`
  + `    HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);
console.log('  POST-HOC. Nothing here is a registered prediction; nothing earlier is re-scored.');
console.log('  PROXY DECLARED: **bold** cell = "declared figure"; bare digits in prose ='
  + ' "non-figure".');
console.log('  Indication of reach, never an exact class size.');

const DIRS = readdirSync(`${ROOT}docs/research`).filter((d) => d.startsWith('unit-')).sort();
const P = [];
for (const d of DIRS) {
  try {
    P.push({ dir: d, text: readFileSync(`${ROOT}docs/research/${d}/PRE-REGISTRATION.md`, 'utf8') });
  } catch { /**/ }
}
const key = (fam, raw) => `${fam}\u0000${raw}`;
const rowsOf = (k) => {
  const m = new Map();
  for (const [fam, list] of [['corpus', k.cf], ['gate', k.gf]]) {
    for (const r of list) m.set(key(fam, r.row.raw), r);
  }
  return m;
};
const BOLD = /\*\*\s*(\d{3,5})\s*\*\*/g;
const boldIn = (cell) => [...new Set((cell.match(BOLD) || []).map((s) => s.replace(/\D/g, '')))];

let promoted = 0;
let clean = 0;
let dropped = 0;
const traces = [];
for (const p of P) {
  const a = rowsOf(KHIS.classify(p.text));
  const b = rowsOf(KCUR.classify(p.text));
  for (const [id, r] of a) {
    const c = b.get(id);
    const after = c === undefined ? null : c.value;
    if (after === r.value) continue;
    if (after === null) { dropped += 1; traces.push({ p, id, r, c, verdict: 'DROPPED' }); continue; }
    const cell = c.row.cells[c.fromCell];
    const isBold = boldIn(cell).includes(after);
    if (isBold) clean += 1; else promoted += 1;
    traces.push({ p, id, r, c, verdict: isBold ? 'DECLARED (bold)' : 'PROMOTED (bare)' });
  }
}

console.log('');
console.log('  === THE SCAN TRACE FOR EVERY RE-ATTRIBUTED ROW ===');
for (const t of traces) {
  const fam = t.id.split('\u0000')[0];
  console.log('');
  console.log(`    ${t.p.dir}  [${fam}]  ${t.r.value} -> `
    + `${t.c === undefined ? 'DROPPED' : t.c.value}   ${t.verdict}`);
  console.log(`      row: ${t.r.row.raw.trim()}`);
  const cells = t.r.row.cells;
  const c0 = cells.findIndex((x) => x.includes(fam === 'corpus' ? 'corpus' : 'tracked files read'));
  const order = [];
  for (let i = c0; i < cells.length; i += 1) order.push(i);
  for (let i = 0; i < c0; i += 1) order.push(i);
  for (const i of order) {
    const raw = cells[i];
    const groups = [...new Set((raw.match(/\b\d{3,5}\b/g) || []))];
    const after = [...new Set((maskBoth(raw).match(/\b\d{3,5}\b/g) || []))];
    console.log(`      cell ${i}${i === c0 ? ' (label)' : '        '}`
      + ` uncured [${pad(groups.join(' '), 16)}] cured [${pad(after.join(' '), 16)}]`
      + ` bold [${boldIn(raw).join(' ')}]  ${raw.slice(0, 54)}`);
  }
}

console.log('');
console.log('  === REACH OF THE PROMOTION MECHANISM (under the declared proxy) ===');
console.log(`    re-attributed rows total:                 ${traces.length}`);
console.log(`    cure landed on a **bold** figure (clean):  ${clean}`);
console.log(`    cure landed on BARE digits (promoted):     ${promoted}`);
console.log(`    cure found no figure at all (dropped):     ${dropped}`);
console.log('');
console.log('  `522` ANSWERED: read the trace above for unit-524 P3 — the cell the cure lands on');
console.log('  is named with its own digit groups, so the value has a source rather than a guess.');
console.log('');
console.log('  LIMIT, restated: bold-ness is a proxy for "declared figure". A real figure written');
console.log('  without bold counts as PROMOTED here and a bold non-figure counts as clean, so');
console.log('  these three numbers bound the mechanism rather than measure its exact class.');
