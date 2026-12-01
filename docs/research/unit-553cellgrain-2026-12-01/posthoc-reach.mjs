/**
 * unit-553cellgrain — ADDENDUM driver: the reach of L1 and of B6's two over-capture mechanisms.
 *
 * Cells declared in ADDENDUM-PREREG.md at `27ffd060`, a commit carrying no code file, written
 * AFTER the pre-stage drive's three misses were committed at `2fef271b` and BEFORE this file ran.
 *
 * NOTHING from the first drive is relaxed, re-scored or re-labelled. B6, C2 and C9 stand. This
 * file measures reach, and E5 is the one cell that can WITHDRAW the headline: if excluding the two
 * over-capture mechanisms moves the DEFECT bucket, B2 and C9 were artefacts.
 *
 * R1/R2 are a REPRODUCTION arm, kept as separate gates from every claim cell, because a leg that
 * conjoins its sanity check with its claim cannot say which half reddened.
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

console.log('=== unit-553cellgrain ADDENDUM — REACH OF L1 AND OF B6\'S OVER-CAPTURE ==========');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells in ADDENDUM-PREREG.md at 27ffd060, a commit carrying no code file.');
console.log('  The three misses at 2fef271b STAND. This measures reach, it relaxes nothing.');

const FAM = { corpus: 'corpus', gate: 'tracked files read' };
const REGIME_WORDS = ['pre-stage', 'post-commit', 'untracked', 'tracked', 'pre-commit',
  'post-stage'];
const FIG = /\b(\d{3,5})\b/;
const FIG_G = /\b(\d{3,5})\b/g;
const IDENT = /[A-Za-z0-9_]/;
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

const tableRows = (text) => {
  const rows = [];
  for (const L of text.split('\n')) {
    if (!/^\s*\|/.test(L)) continue;
    const parts = L.split('|');
    const cells = parts.slice(1, parts.length - 1).map((c) => c.trim());
    if (cells.length === 0) continue;
    if (cells.every((c) => SEP.test(c))) continue;
    rows.push({ raw: L, cells });
  }
  return rows;
};

const regimeNamed = (cells) => {
  const scrub = cells.map((c) => c.split(FAM.gate).join('X')).join(' ~ ');
  return REGIME_WORDS.some((w) => scrub.includes(w));
};

// M1 — "identifier-like" keyed textually: the matched occurrence is flanked by [A-Za-z0-9_].
const identEmbedded = (cell, label) => {
  const i = cell.indexOf(label);
  if (i === -1) return false;
  const before = i > 0 ? cell[i - 1] : '';
  const after = i + label.length < cell.length ? cell[i + label.length] : '';
  return IDENT.test(before) || IDENT.test(after);
};

const famRows = (rows, label) => {
  const found = [];
  for (const row of rows) {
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
    found.push({
      row, value, labelCell: c, fromCell, named: regimeNamed(row.cells),
      embedded: identEmbedded(row.cells[c], label),
      inCell: [...new Set((row.cells[fromCell].match(FIG_G) || []))],
    });
  }
  return found;
};

const bucketOf = (cf, gf) => {
  if (!(cf.length >= 1 && gf.length >= 1)) return null;
  const pairOf = (fr) => new Set(fr.map((r) => r.value)).size >= 2;
  if (pairOf(cf) || pairOf(gf)) return 'PAIRED';
  if (cf.some((r) => r.named) || gf.some((r) => r.named)) return 'NAMED';
  return 'DEFECT';
};

const UNIT_DIRS = readdirSync(`${ROOT}docs/research`).filter((d) => d.startsWith('unit-')).sort();
const PREREGS = [];
for (const d of UNIT_DIRS) {
  const rel = `docs/research/${d}/PRE-REGISTRATION.md`;
  try { PREREGS.push({ dir: d, rel, text: readFileSync(`${ROOT}${rel}`, 'utf8') }); } catch { /**/ }
}

const ALL = PREREGS.map((p) => {
  const rows = tableRows(stripFences(p.text));
  const cf = famRows(rows, FAM.corpus);
  const gf = famRows(rows, FAM.gate);
  return { ...p, rows, cf, gf, bucket: bucketOf(cf, gf) };
});
const short = (rel) => rel.replace('docs/research/', '').replace('/PRE-REGISTRATION.md', '');

console.log('');
console.log('  === R — REPRODUCTION ARM, separate gates from every claim cell ===');
const both = ALL.filter((x) => x.bucket !== null);
const defect = ALL.filter((x) => x.bucket === 'DEFECT');
gate('R1', 'bothFamilies reproduces the first drive', both.length, 3);
gate('R2', 'DEFECT bucket reproduces the first drive', defect.length, 2);
console.log(`    R1  bothFamilies ${both.length}   R2  DEFECT ${defect.length}`
  + `   preregs ${ALL.length}`);

// -------------------------------------------------------------------- E1 — L1's bite
console.log('');
console.log('  === E1 — the escaped-pipe rows, and whether any carries a family label ===');
let escTotal = 0;
const escFam = [];
for (const x of ALL) {
  for (const row of x.rows) {
    if (!row.raw.includes('\\|')) continue;
    escTotal += 1;
    const hit = row.cells.some((c) => c.includes(FAM.corpus) || c.includes(FAM.gate));
    if (hit) escFam.push({ rel: x.rel, raw: row.raw });
  }
}
gate('E1', 'escaped-pipe rows carrying a family label', escFam.length, 0);
console.log(`    E1  escaped-pipe rows ${escTotal}   of those, carrying a family label`
  + ` ${escFam.length}`);
for (const e of escFam) console.log(`        ${short(e.rel)}  ${e.raw.trim().slice(0, 90)}`);
console.log('        L1 therefore bites on markdown generally and NOT on this key\'s subject,'
  + ` if that count is 0.`);

// -------------------------------------------------------------------- E2/E4 — over-capture
console.log('');
console.log('  === E2 / E4 — the two over-capture mechanisms, enumerated ===');
const embedded = [];
const ownNumber = [];
for (const x of ALL) {
  for (const r of x.cf) {
    if (r.embedded) embedded.push({ rel: x.rel, cell: r.row.cells[r.labelCell], value: r.value });
    if (x.dir.includes(r.value)) ownNumber.push({ rel: x.rel, value: r.value });
  }
  for (const r of x.gf) {
    if (r.embedded) embedded.push({ rel: x.rel, cell: r.row.cells[r.labelCell], value: r.value });
  }
}
gate('E2', 'corpus/gate matches with the label embedded in an identifier', embedded.length >= 1,
  true);
gate('E4', "captured values that are the prereg's own unit number", ownNumber.length >= 1, true);
console.log(`    E2  identifier-embedded label matches ${embedded.length}`);
for (const e of embedded) {
  console.log(`        ${pad(short(e.rel), 36)} value ${pad(e.value, 6)}`
    + ` cell: ${e.cell.slice(0, 54)}`);
}
console.log(`    E4  own-unit-number values ${ownNumber.length}`);
for (const e of ownNumber) console.log(`        ${pad(short(e.rel), 36)} value ${e.value}`);

// -------------------------------------------------------------------- E3/E7 — under-capture
console.log('');
console.log('  === E3 / E7 — the UNDER-capture: the figure named by a symbol ===');
const symbolic = ALL.filter((x) => x.text.includes('FAM_GATE') || x.text.includes('GATE_LABEL'));
gate('E3', 'preregs naming the gate figure by a symbol', symbolic.length >= 1, true);
const F553 = ALL.find((x) => x.dir.startsWith('unit-553cellgrain'));
gate('E7', "553's own gate-family rows under the literal label", F553.gf.length, 0);
console.log(`    E3  preregs using FAM_GATE / GATE_LABEL: ${symbolic.length}`);
for (const x of symbolic) {
  console.log(`        ${pad(short(x.rel), 36)} gateRows(literal) ${pad(x.gf.length, 3)}`
    + ` bucket ${x.bucket}`);
}
console.log(`    E7  553 gate-family rows, literal label: ${F553.gf.length}`
  + '   <- my prereg escapes the class by VOCABULARY, not by naming a regime');

// -------------------------------------------------------------------- E5 — the withdrawal cell
console.log('');
console.log('  === E5 — THE WITHDRAWAL CELL: DEFECT with both over-captures excluded ===');
const clean = ALL.map((x) => {
  const keep = (r) => !r.embedded && !x.dir.includes(r.value);
  const cf = x.cf.filter(keep);
  const gf = x.gf.filter(keep);
  return { ...x, cfC: cf, gfC: gf, bucketC: bucketOf(cf, gf) };
});
const bothC = clean.filter((x) => x.bucketC !== null);
const defectC = clean.filter((x) => x.bucketC === 'DEFECT');
gate('E5', 'DEFECT bucket size with both over-captures excluded', defectC.length, 2);
console.log(`    E5  bothFamilies ${bothC.length} (was ${both.length})`
  + `   DEFECT ${defectC.length} (was ${defect.length})`);
for (const x of defectC) {
  console.log(`        ${pad(short(x.rel), 36)} corpus [${[...new Set(x.cfC.map((r) => r.value))]
    .join(' ')}] gate [${[...new Set(x.gfC.map((r) => r.value))].join(' ')}]`);
}
console.log('    Any member that LEAVES or JOINS the bucket here is named above; if the two are'
  + ' 551 and 552 again, the over-captures are real and load-free on the finding.');

// -------------------------------------------------------------------- E6 — scoping the name
console.log('');
console.log('  === E6 — scoping the bucket NAME: is the regime in the document at all? ===');
const docRegime = (text) => {
  const scrub = text.split(FAM.gate).join('X');
  return REGIME_WORDS.filter((w) => scrub.includes(w));
};
const d551 = docRegime(ALL.find((x) => x.dir.startsWith('unit-551')).text);
const d552 = docRegime(ALL.find((x) => x.dir.startsWith('unit-552')).text);
gate('E6a', '552 carries a regime word somewhere in the document', d552.length >= 1, true);
gate('E6b', '551 carries a regime word somewhere in the document', d551.length >= 1, true);
console.log(`    E6b 551 document-grain regime words: [${d551.join(' ')}]`);
console.log(`    E6a 552 document-grain regime words: [${d552.join(' ')}]`);
console.log('    If both are non-empty, DEFECT is a PER-CELL REPORTABILITY class and NOT a claim');
console.log('    that either seat published mutually unsatisfiable figures. That narrowing is');
console.log('    mine, registered before measurement, and it applies to my own headline first.');

console.log('');
console.log('=== GATES ======================================================================');
let ok = 0;
let miss = 0;
for (const g of GATES) {
  if (g.ok) ok += 1; else miss += 1;
  console.log(`  ${g.ok ? ' ok ' : 'MISS'}  ${pad(g.id, 6)} ${pad(g.claim, 56)}`
    + ` got ${pad(g.got, 8)} want ${g.want}`);
}
console.log('');
console.log(`  gates ${GATES.length} · ok ${ok} · MISS ${miss}`);
