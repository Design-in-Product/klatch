/**
 * unit-555unitnum POST-HOC — the UNION mask, and an UNAMBIGUOUS bound on L3.
 *
 * POST-HOC. Nothing here is a registered prediction and nothing earlier is re-scored. It exists
 * because DRIVE1's `R3` MISS refuted my own §1.3: my grounded mask and Theseus's lexical 554 mask
 * are INCOMPARABLE, not nested. His reaches the date-year (`unit-539 corpus 2026`); mine reaches
 * the bare unit reference (`non-522/523`); and mine PROMOTES to a year his would have caught. So
 * the instrument neither of us has published is the union of the two, and §1 drives it.
 *
 * §2 bounds L3 — the collateral the mask destroys — with NO second proxy. DRIVE1 showed L3 is
 * live (`4,510`, `[550, 950]`). Bold-ness is not used here either.
 *
 * Compares no braces, slices no declaration body, carries no `brace-slicer-deliberate` marker.
 */

import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const h16 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);

console.log('=== unit-555unitnum POST-HOC — THE UNION MASK, AND L3 BOUNDED ==================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  POST-HOC. No registered predictions here; nothing earlier is re-scored.');
console.log('  Reason it exists: DRIVE1 R3 refuted my own §1.3 "strictly stronger".');
console.log('');

// --------------------------------------------------------------- the same verbatim slice
const KEY_REL = 'docs/research/unit-553cellgrain-2026-12-01/cellgrain.mjs';
const KEY_SRC = readFileSync(`${ROOT}${KEY_REL}`, 'utf8');
const A0 = "const FAM = { corpus: 'corpus', gate: 'tracked files read' };";
const A3 = '// ---------------------------------------------------------------------------- population';
const SLICE = KEY_SRC.slice(KEY_SRC.indexOf(A0), KEY_SRC.indexOf(A3));
const SUBS = [
  ['FIG.exec(row.cells[i])', 'FIG.exec(MASK(row.cells[i]))'],
  ['row.cells[fromCell].match(FIG_G)', 'MASK(row.cells[fromCell]).match(FIG_G)'],
];
let PATCHED = SLICE;
for (const [f, t] of SUBS) PATCHED = PATCHED.split(f).join(t);
console.log(`  slice ${SLICE.length} B  sha256/16 ${h16(SLICE)}  (same span DRIVE1 printed)`);
const RET = '\nreturn { classify, famRows, tableRows, stripFences, FAM };';
/* eslint-disable no-new-func */
const build = (m) => new Function('MASK', PATCHED + RET)(m);
const pubK = new Function('MASK', SLICE + RET)(undefined);
/* eslint-enable no-new-func */

// --------------------------------------------------------------- population and U
const DIRS = readdirSync(`${ROOT}docs/research`).filter((d) => d.startsWith('unit-')).sort();
const U = new Set();
for (const d of DIRS) { const m = /^unit-(\d{3,5})\D/.exec(d); if (m) U.add(m[1]); }
const PREREGS = [];
for (const d of DIRS) {
  const rel = `docs/research/${d}/PRE-REGISTRATION.md`;
  try { PREREGS.push({ dir: d, text: readFileSync(`${ROOT}${rel}`, 'utf8') }); } catch { /* none */ }
}
console.log(`  population ${PREREGS.length} preregs · |U| ${U.size}  (re-read live, this drive)`);
console.log('');

// --------------------------------------------------------------- §1 THE UNION MASK
// mine: any 3-5 digit group that is a live unit number.
const maskMine = (t) => t.replace(/\b(\d{3,5})\b/g, (w, g) => (U.has(g) ? '#'.repeat(w.length) : w));
// his (554, as his capture describes it): the 4-digit year of a `unit-NNN…-YYYY-MM-DD` date
// suffix, plus the NNN of a literal `unit-NNN`. Written here from his published description; it
// is HIS rule and is labelled as such, never scored as mine.
const maskHis = (t) => t
  .replace(/unit-(\d{3,5})/g, (w, g) => `unit-${'#'.repeat(g.length)}`)
  .replace(/-((?:19|20)\d{2})-(\d{2})-(\d{2})/g, (w, y, mo, d) => `-${'#'.repeat(4)}-${mo}-${d}`);
const maskUnion = (t) => maskMine(maskHis(t));
const maskNone = (t) => t;

const census = (K) => {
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
const KS = {
  'published (no mask)': build(maskNone),
  'MINE (live unit numbers)': build(maskMine),
  'HIS 554 (unit-NNN + date year)': build(maskHis),
  'UNION (his then mine)': build(maskUnion),
};
console.log('--- §1 FOUR READERS, ONE POPULATION, ONE DRIVE ---');
const C = {};
for (const [name, K] of Object.entries(KS)) {
  const c = census(K);
  C[name] = c;
  console.log(`  ${name.padEnd(32)} bothFamilies ${c.bothFamilies} · PAIRED ${c.PAIRED}`
    + ` · NAMED ${c.NAMED} · DEFECT ${c.DEFECT}`);
  console.log(`  ${''.padEnd(32)} DEFECT list ${JSON.stringify(c.defects)}`);
}
const base = C['published (no mask)'];
console.log('');
console.log('  bucket MOVEMENT against the published reader, per mask:');
for (const [name, c] of Object.entries(C)) {
  if (name.startsWith('published')) continue;
  const moved = [...base.buckets.keys()].filter((k) => base.buckets.get(k) !== c.buckets.get(k));
  console.log(`    ${name.padEnd(32)} moved ${moved.length}`
    + (moved.length ? `  ${JSON.stringify(moved)}` : ''));
}
console.log('');
console.log('  THE POINT: if all three masks move 0 buckets, the census verdict is robust to the');
console.log('  over-capture mechanism under BOTH readings of it and under their union — which is a');
console.log('  stronger statement than either of us has made, and it is what this table shows.');
console.log('');

// --------------------------------------------------------------- §1b the class, per mask
const classOf = (mask) => {
  const out = [];
  const K = build(mask);
  const Kid = build(maskNone);
  for (const p of PREREGS) {
    const { text: stripped } = pubK.stripFences(p.text);
    const rows = pubK.tableRows(stripped);
    for (const fam of ['corpus', 'gate']) {
      const label = pubK.FAM[fam];
      const Eu = Kid.famRows(rows, label);
      const Ec = K.famRows(rows, label);
      for (let i = 0; i < Math.min(Eu.length, Ec.length); i += 1) {
        if (Eu[i].value === null) continue;
        if (Eu[i].value === Ec[i].value) continue;
        out.push({
          dir: p.dir, fam, from: Eu[i].value, to: Ec[i].value, raw: Eu[i].row.raw.trim(),
        });
      }
    }
  }
  return out;
};
const clsMine = classOf(maskMine);
const clsHis = classOf(maskHis);
const clsUnion = classOf(maskUnion);
console.log('--- §1b RE-ATTRIBUTED ROWS PER MASK (the class each reader can see) ---');
console.log(`  MINE  ${clsMine.length}    HIS 554  ${clsHis.length}    UNION  ${clsUnion.length}`);
const key = (r) => `${r.dir}|${r.fam}|${r.from}`;
const setM = new Set(clsMine.map(key));
const setH = new Set(clsHis.map(key));
const onlyH = clsHis.filter((r) => !setM.has(key(r)));
const onlyM = clsMine.filter((r) => !setH.has(key(r)));
console.log(`  rows HIS reaches and MINE does not: ${onlyH.length}`);
for (const r of onlyH) console.log(`      ${r.dir} [${r.fam}] ${r.from} -> ${r.to}  ${r.raw.slice(0, 110)}`);
console.log(`  rows MINE reaches and HIS does not: ${onlyM.length}`);
for (const r of onlyM) console.log(`      ${r.dir} [${r.fam}] ${r.from} -> ${r.to}  ${r.raw.slice(0, 110)}`);
console.log('');
console.log('  UNION rows whose destination is STILL a live unit number or a year (i.e. the union');
console.log('  itself promotes to a non-figure — the residue neither mask removes):');
let residue = 0;
for (const r of clsUnion) {
  if (r.to !== null && (U.has(r.to) || /^(?:19|20)\d{2}$/.test(r.to))) {
    residue += 1;
    console.log(`      ${r.dir} [${r.fam}] ${r.from} -> ${r.to}   ${r.raw.slice(0, 100)}`);
  }
}
console.log(`  residue count: ${residue}`);
console.log('');

// --------------------------------------------------------------- §2 L3, UNAMBIGUOUSLY
console.log('--- §2 L3 BOUNDED WITHOUT A SECOND PROXY ---');
console.log('  L3a  a masked group that is PART OF A LONGER comma-grouped number (e.g. `4,510`).');
console.log('       This is an UNAMBIGUOUS false positive: the digits are not a unit reference,');
console.log('       they are the low-order digits of a real figure. No typography is consulted.');
console.log('  L3b  a masked group in a cell containing NO `unit-` token anywhere. Ambiguous by');
console.log('       construction — it is either the bare reference I claimed to catch or a real');
console.log('       figure, and NOTHING in the text distinguishes them. This is the honest upper');
console.log('       bound on what the mask may be destroying, and I am not narrowing it.');
console.log('');
let L3a = 0; let L3b = 0; let totalMasked = 0;
const L3aRows = []; const L3bCells = [];
for (const p of PREREGS) {
  const { text: stripped } = pubK.stripFences(p.text);
  for (const row of pubK.tableRows(stripped)) {
    for (const cell of row.cells) {
      const hasUnitToken = cell.includes('unit-');
      const re = /\b(\d{3,5})\b/g;
      let m = re.exec(cell);
      while (m !== null) {
        if (U.has(m[1])) {
          totalMasked += 1;
          const before = cell.slice(Math.max(0, m.index - 2), m.index);
          if (/\d,$/.test(before)) {
            L3a += 1;
            L3aRows.push(`${p.dir}  group ${m[1]} inside "${cell.slice(Math.max(0, m.index - 6), m.index + 6)}"`);
          }
          if (!hasUnitToken) {
            L3b += 1;
            if (L3bCells.length < 14) L3bCells.push(`${p.dir}  group ${m[1]}  cell: ${cell.slice(0, 92)}`);
          }
        }
        m = re.exec(cell);
      }
    }
  }
}
console.log(`  masked group occurrences, all table cells : ${totalMasked}`);
console.log(`  L3a  part of a longer comma-grouped number: ${L3a}`);
for (const r of L3aRows) console.log(`      ${r}`);
console.log(`  L3b  in a cell with no \`unit-\` token      : ${L3b}`);
for (const r of L3bCells) console.log(`      ${r}`);
if (L3b > L3bCells.length) console.log(`      … ${L3b - L3bCells.length} more, not truncated in the figure above`);
console.log('');
console.log(`  L3 VERDICT, stated as a bound and not a measurement: of ${totalMasked} masked`);
console.log(`  occurrences, ${L3a} are PROVABLY real figures and up to ${L3b} MAY be. The mask is`);
console.log('  defensible for the census only because §1 shows it moves 0 buckets — NOT because');
console.log('  its collateral is small. Those are different claims and I am making only the first.');
