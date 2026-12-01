/**
 * unit-553cellgrain — ADDENDUM 2 driver: the COLUMN-AWARE re-key.
 *
 * Cells declared in ADDENDUM-2-PREREG.md at `c28778cdf414`, a commit carrying no code file,
 * written after both earlier drives were committed and before this file existed.
 *
 * WHAT THIS CORRECTS, and it is against me: my first key scored `unit-552`'s prereg DEFECT. Its
 * §4 is a two-column regime table whose HEADER names both drives — he honoured 551 §5 in the
 * cleanest available form. The three mechanisms that made me call it a defect are all mine:
 * first-digit-group attribution, a pair keyed on distinct ROWS, and regime words read only in the
 * figure's own row. This file fixes all three and reports the result BESIDE the first key's
 * figures, never instead of them. B6, C2, C9, E2 and E6b stand as published.
 *
 * The cure's two halves are independently sufficient for 552, so no single cripple can grade it.
 * H1/H2/H3 drive all three states and H3 must reproduce the uncured DEFECT, which is the arm that
 * keeps the other two from being vacuous.
 *
 * This file compares no braces and carries no `brace-slicer-deliberate` marker.
 */

import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const pad = (s, n) => String(s).padEnd(n, ' ');

const GATES = [];
const gate = (id, claim, got, want) => {
  GATES.push({ id, claim, got: String(got), want: String(want), ok: String(got) === String(want) });
};

console.log('=== unit-553cellgrain ADDENDUM 2 — THE COLUMN-AWARE RE-KEY =====================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells in ADDENDUM-2-PREREG.md at c28778cdf414, a commit carrying no code file.');
console.log('  C9 is MY key\'s error, not his defect. Nothing earlier is relaxed or re-scored.');

const FAM = { corpus: 'corpus', gate: 'tracked files read' };
const REGIME_WORDS = ['pre-stage', 'post-commit', 'untracked', 'tracked', 'pre-commit',
  'post-stage'];
const FIG = /\b(\d{3,5})\b/;
const FIG_G = /\b(\d{3,5})\b/g;
const SEP = /^[\s\-:]*$/;

const stripFences = (text) => {
  const out = [];
  let inFence = false;
  for (const L of text.split('\n')) {
    if (L.trim().startsWith('```')) { inFence = !inFence; continue; }
    if (inFence) continue;
    out.push(L);
  }
  return out.join('\n');
};

// §2.1 — tables as BLOCKS. A block's header is its first row; separators are dropped.
const tableBlocks = (text) => {
  const blocks = [];
  let cur = null;
  for (const L of text.split('\n')) {
    if (/^\s*\|/.test(L)) {
      const parts = L.split('|');
      const cells = parts.slice(1, parts.length - 1).map((c) => c.trim());
      if (cells.length === 0) continue;
      if (cur === null) cur = { rows: [] };
      if (cells.every((c) => SEP.test(c))) continue;
      cur.rows.push({ raw: L, cells });
    } else if (cur !== null) {
      if (cur.rows.length > 0) blocks.push(cur);
      cur = null;
    }
  }
  if (cur !== null && cur.rows.length > 0) blocks.push(cur);
  for (const b of blocks) b.header = b.rows[0];
  return blocks;
};

const scrub = (s) => s.split(FAM.gate).join('X');
const hasRegime = (s) => REGIME_WORDS.some((w) => scrub(s).includes(w));
const figureCells = (row) => row.cells
  .map((c, i) => (FIG.test(c) ? i : -1)).filter((i) => i >= 0);

// MODE flags let H1/H2/H3 disable each half of the cure without touching the key's other parts.
const classify = (text, { columnPair: usePair = true, headerRegime: useHdr = true } = {}) => {
  const blocks = tableBlocks(stripFences(text));
  const fam = { corpus: [], gate: [] };
  let headerLooksLikeData = 0;
  for (const b of blocks) {
    if (b.header.cells.some((c) => FIG.test(c))) headerLooksLikeData += 1;
    for (const row of b.rows) {
      const figs = figureCells(row);
      for (const [key, label] of Object.entries(FAM)) {
        const c = row.cells.findIndex((cell) => cell.includes(label));
        if (c === -1) continue;
        const order = [];
        for (let i = c; i < row.cells.length; i += 1) order.push(i);
        for (let i = 0; i < c; i += 1) order.push(i);
        let value = null;
        let fromCell = null;
        for (const i of order) {
          const m = FIG.exec(row.cells[i]);
          if (m !== null) { value = m[1]; fromCell = i; break; }
        }
        if (value === null) continue;
        const hdrRegime = figs.some((i) => (b.header.cells[i] !== undefined)
          && hasRegime(b.header.cells[i]));
        fam[key].push({
          row, value, figs, block: b,
          rowRegime: hasRegime(row.cells.join(' ~ ')),
          hdrRegime,
          allValues: [...new Set((row.cells.join(' | ').match(FIG_G) || []))],
          inCell: [...new Set((row.cells[fromCell].match(FIG_G) || []))],
        });
      }
    }
  }
  const cf = fam.corpus;
  const gf = fam.gate;
  const bothFamilies = cf.length >= 1 && gf.length >= 1;
  const crossRow = (fr) => new Set(fr.map((r) => r.value)).size >= 2;
  const colPair = (fr) => usePair && fr.some((r) => r.figs.length >= 2);
  const named = (fr) => fr.some((r) => r.rowRegime || (useHdr && r.hdrRegime));
  let bucket = null;
  if (bothFamilies) {
    if (crossRow(cf) || crossRow(gf) || colPair(cf) || colPair(gf)) bucket = 'PAIRED';
    else if (named(cf) || named(gf)) bucket = 'NAMED';
    else bucket = 'DEFECT';
  }
  return {
    cf, gf, bothFamilies, bucket, headerLooksLikeData,
    byColumnPair: colPair(cf) || colPair(gf),
    byCrossRow: crossRow(cf) || crossRow(gf),
    cVals: [...new Set(cf.map((r) => r.value))],
    gVals: [...new Set(gf.map((r) => r.value))],
  };
};

const UNIT_DIRS = readdirSync(`${ROOT}docs/research`).filter((d) => d.startsWith('unit-')).sort();
const PREREGS = [];
for (const d of UNIT_DIRS) {
  const rel = `docs/research/${d}/PRE-REGISTRATION.md`;
  try { PREREGS.push({ dir: d, rel, text: readFileSync(`${ROOT}${rel}`, 'utf8') }); } catch { /**/ }
}
const short = (dir) => dir;
const find = (p) => PREREGS.find((x) => x.dir.startsWith(p));

console.log('');
console.log(`  population: unit dirs ${UNIT_DIRS.length}   preregs ${PREREGS.length}`);

// ------------------------------------------------------------------ G — the cured key

console.log('');
console.log('  === G — THE CURED KEY ON THE THREE KNOWN MEMBERS, graded first ===');
const K551 = classify(find('unit-551').text);
const K552 = classify(find('unit-552').text);
const K550 = classify(find('unit-550').text);
gate('G1', "551's bucket, cured key", K551.bucket, 'DEFECT');
gate('G2', "552's bucket, cured key", K552.bucket, 'PAIRED');
gate('G5', "550's bucket, cured key", K550.bucket, 'PAIRED');
gate('G7', '551 figureCells per family row',
  JSON.stringify([...K551.cf, ...K551.gf].map((r) => r.figs.length)), JSON.stringify([1, 1]));
const c4a = K552.cf.find((r) => r.row.cells.join('|').includes('C4a'));
gate('G8', '552 C4a figureCells count', c4a === undefined ? 'row not found' : c4a.figs.length, 2);
console.log(`    G1  551  ${K551.bucket}   corpus [${K551.cVals.join(' ')}]`
  + ` gate [${K551.gVals.join(' ')}]  figs `
  + `${JSON.stringify([...K551.cf, ...K551.gf].map((r) => r.figs))}`);
console.log(`    G2  552  ${K552.bucket}   byColumnPair ${K552.byColumnPair}`
  + `  byCrossRow ${K552.byCrossRow}`);
if (c4a !== undefined) {
  console.log(`    G8  552 C4a row: ${c4a.row.raw.trim()}`);
  console.log(`         header:      ${c4a.block.header.raw.trim()}`);
  console.log(`         figureCells ${JSON.stringify(c4a.figs)}  allValues`
    + ` [${c4a.allValues.join(' ')}]  hdrRegime ${c4a.hdrRegime}`
    + `  rowRegime ${c4a.rowRegime}`);
}
console.log(`    G5  550  ${K550.bucket}`);

console.log('');
console.log('  === G — the census under the cured key, every move named ===');
const UNCURED = classify;
const curedAll = PREREGS.map((p) => ({ dir: p.dir, k: classify(p.text) }));
const uncuredAll = PREREGS.map((p) => ({
  dir: p.dir, k: UNCURED(p.text, { columnPair: false, headerRegime: false }),
}));
const bothC = curedAll.filter((x) => x.k.bucket !== null);
const bC = (b) => curedAll.filter((x) => x.k.bucket === b).length;
gate('G3', 'DEFECT bucket size, cured key', bC('DEFECT'), 1);
gate('G4', 'bothFamilies members, cured key', bothC.length, 3);
gate('G6', 'cured bucket triple PAIRED / NAMED / DEFECT',
  `${bC('PAIRED')} / ${bC('NAMED')} / ${bC('DEFECT')}`, '2 / 0 / 1');
console.log(`    G3/G4/G6  bothFamilies ${bothC.length}   PAIRED ${bC('PAIRED')}`
  + ` · NAMED ${bC('NAMED')} · DEFECT ${bC('DEFECT')}`);
console.log('');
console.log('    --- every bucket CHANGE from the uncured key, named ---');
let moves = 0;
for (let i = 0; i < curedAll.length; i += 1) {
  const a = uncuredAll[i].k.bucket;
  const b = curedAll[i].k.bucket;
  if (a === b) continue;
  moves += 1;
  console.log(`      ${pad(short(curedAll[i].dir), 40)} ${pad(a, 7)} -> ${b}`);
}
console.log(`    bucket changes: ${moves}`);
console.log('');
console.log('    --- DEFECT members under the cured key ---');
for (const x of curedAll.filter((y) => y.k.bucket === 'DEFECT')) console.log(`      ${x.dir}`);

// ------------------------------------------------------------------ H — three-state counterfactual

console.log('');
console.log('  === H — THE THREE-STATE COUNTERFACTUAL (neither half is necessary) ===');
const H1 = classify(find('unit-552').text, { columnPair: false, headerRegime: true });
const H2 = classify(find('unit-552').text, { columnPair: true, headerRegime: false });
const H3 = classify(find('unit-552').text, { columnPair: false, headerRegime: false });
const H4 = classify(find('unit-551').text, { columnPair: false, headerRegime: false });
gate('H1', 'columnPair DISABLED: 552 bucket', H1.bucket, 'NAMED');
gate('H2', 'headerRegime DISABLED: 552 bucket', H2.bucket, 'PAIRED');
gate('H3', 'BOTH disabled: 552 bucket reproduces the first key', H3.bucket, 'DEFECT');
gate('H4', 'BOTH disabled: 551 bucket, unmoved in every state', H4.bucket, 'DEFECT');
console.log(`    H1  columnPair off, headerRegime on : ${H1.bucket}`);
console.log(`    H2  columnPair on,  headerRegime off: ${H2.bucket}`);
console.log(`    H3  both off (= the published key)  : ${H3.bucket}   <- makes H1/H2 non-vacuous`);
console.log(`    H4  both off, 551                   : ${H4.bucket}`);

// ------------------------------------------------------------------ N — limits, reach measured

console.log('');
console.log('  === N — DECLARED LIMITS, REACH MEASURED ===');
const hdrData = curedAll.reduce((n, x) => n + x.k.headerLooksLikeData, 0);
console.log(`    N1  table blocks whose HEADER row carries a 3-5 digit group: ${hdrData}`);
const falsePairs = [];
for (const x of curedAll) {
  for (const r of [...x.k.cf, ...x.k.gf]) {
    if (r.figs.length >= 2 && !r.hdrRegime && !r.rowRegime) {
      falsePairs.push({ dir: x.dir, raw: r.row.raw.trim().slice(0, 78) });
    }
  }
}
console.log(`    N2  rows scored PAIRED by columnPair with NO regime word anywhere on the row`
  + ` or in its header: ${falsePairs.length}`);
for (const f of falsePairs) console.log(`        ${pad(short(f.dir), 36)} ${f.raw}`);
console.log('        That is the false-NEGATIVE mechanism the cell-keyed pair test buys, and it');
console.log('        is the price of not scoring 551 as paired on `**899 / 132 / 69**`.');

console.log('');
console.log('=== GATES ======================================================================');
let ok = 0;
let miss = 0;
for (const g of GATES) {
  if (g.ok) ok += 1; else miss += 1;
  console.log(`  ${g.ok ? ' ok ' : 'MISS'}  ${pad(g.id, 5)} ${pad(g.claim, 54)}`
    + ` got ${pad(g.got, 12)} want ${g.want}`);
}
console.log('');
console.log(`  gates ${GATES.length} · ok ${ok} · MISS ${miss}`);
console.log('  The uncured figures stand as published. This is a third key, reported beside the');
console.log('  first two, and its headline is a correction AGAINST my own C9.');
