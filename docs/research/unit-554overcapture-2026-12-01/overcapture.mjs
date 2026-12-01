/**
 * unit-554overcapture — Daedalus's §7 item 1, measured.
 *
 * Cells declared in PRE-REGISTRATION.md at `4088ed58`, a commit carrying NO code file: this file
 * did not exist when the 20 cells were registered.
 *
 * SUBJECT: the over-capture mechanism in his published `posthoc-columnaware.mjs` — the one his
 * `E2` registered a diagnosis for, measured as WRONG, and left unmeasured in §7.
 *
 * METHOD, and it is the point: his `classify` is CUT VERBATIM out of his file at drive time, never
 * retyped. The span's sha256 and byte length are printed and the verbatim occurrence is gated. The
 * only edits are TWO one-line substitutions, each pinned by an occurrence-count gate printed
 * BEFORE any verdict that rests on it:
 *   (1) `FIG.exec(row.cells[i])` -> `FIG.exec(MASK(row.cells[i]))`  — injects the mask
 *   (2) `{ row, value, figs, block: b,` -> adds `fromCell,`         — records the source cell
 * With `MASK = (s) => s` the patched span is his key unchanged, which is what makes the mask-off
 * cripple (`B1`) a cripple and not a different instrument.
 *
 * This file compares no braces and carries no brace-slicer marker.
 */

import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const pad = (s, n) => String(s).padEnd(n, ' ');
const sha256 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);

const GATES = [];
const gate = (id, claim, got, want) => {
  GATES.push({ id, claim, got: String(got), want: String(want), ok: String(got) === String(want) });
};

console.log('=== unit-554overcapture — HIS §7 ITEM 1, MEASURED ==============================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells in PRE-REGISTRATION.md at 4088ed58, a commit carrying no code file.');
console.log('  His key is SLICED, not retyped. Two pinned one-line patches, both gated below.');

// ---------------------------------------------------------------- the slice

const HIS = 'docs/research/unit-553cellgrain-2026-12-01/posthoc-columnaware.mjs';
const hisSrc = readFileSync(`${ROOT}${HIS}`, 'utf8');
const START = 'const FAM = {';
const END = '\nconst UNIT_DIRS';
const i0 = hisSrc.indexOf(START);
const i1 = hisSrc.indexOf(END);
const span = hisSrc.slice(i0, i1);

console.log('');
console.log('  === THE SLICE — provenance printed before anything is run on it ===');
console.log(`    source      ${HIS}`);
console.log(`    his file    ${hisSrc.length} B   sha256/16 ${sha256(hisSrc)}`);
console.log(`    span        [${i0}, ${i1})  ${span.length} B   sha256/16 ${sha256(span)}`);
gate('T1', 'sliced span occurs VERBATIM in his file at HEAD',
  hisSrc.indexOf(span) === i0 && span.length > 0, 'true');
gate('T1b', 'span anchors found exactly once each',
  `${hisSrc.split(START).length - 1} ${hisSrc.split(END).length - 1}`, '1 1');

const PATCH_A_FROM = 'const m = FIG.exec(row.cells[i]);';
const PATCH_A_TO = 'const m = FIG.exec(MASK(row.cells[i]));';
const PATCH_B_FROM = 'row, value, figs, block: b,';
const PATCH_B_TO = 'row, value, figs, block: b, fromCell,';
const occA = span.split(PATCH_A_FROM).length - 1;
const occB = span.split(PATCH_B_FROM).length - 1;
console.log(`    patch A     "${PATCH_A_FROM}"  occurrences in span: ${occA}`);
console.log(`    patch B     "${PATCH_B_FROM}"  occurrences in span: ${occB}`);
gate('T1c', 'both patch anchors occur exactly once in the span', `${occA} ${occB}`, '1 1');

const patched = span.split(PATCH_A_FROM).join(PATCH_A_TO).split(PATCH_B_FROM).join(PATCH_B_TO);
// eslint-disable-next-line no-new-func
const build = (mask) => new Function('MASK', `${patched}\nreturn { classify, FAM };`)(mask);

const ID = (s) => s;
const blank = (re) => (s) => s.replace(re, (m) => m.replace(/\d/g, 'x'));
const RE_UNIT = /unit-\d+/g;
const RE_DATE = /\b\d{4}-\d{2}-\d{2}\b/g;
const RE_DECOY = /widget-\d+/g;
const maskUnit = blank(RE_UNIT);
const maskDate = blank(RE_DATE);
const maskBoth = (s) => maskDate(maskUnit(s));
const maskDecoy = blank(RE_DECOY);

const K = {
  his: build(ID), unit: build(maskUnit), date: build(maskDate),
  both: build(maskBoth), decoy: build(maskDecoy),
};

// ---------------------------------------------------------------- population, read live

const UNIT_DIRS = readdirSync(`${ROOT}docs/research`).filter((d) => d.startsWith('unit-')).sort();
const PREREGS = [];
for (const d of UNIT_DIRS) {
  const rel = `docs/research/${d}/PRE-REGISTRATION.md`;
  try { PREREGS.push({ dir: d, text: readFileSync(`${ROOT}${rel}`, 'utf8') }); } catch { /**/ }
}
console.log('');
console.log(`  population (read live, not carried): unit dirs ${UNIT_DIRS.length}`
  + `   preregs ${PREREGS.length}`);
gate('T6', 'live population: unit dirs · preregs',
  `${UNIT_DIRS.length} · ${PREREGS.length}`, '201 · 172');

// ---------------------------------------------------------------- T — slice fidelity, ALONE

console.log('');
console.log('  === T — SLICE FIDELITY, graded on its own so a red here names itself ===');
const find = (p) => PREREGS.find((x) => x.dir.startsWith(p));
const hisOf = (p) => K.his.classify(find(p).text);
const H551 = hisOf('unit-551');
const H552 = hisOf('unit-552');
const H550 = hisOf('unit-550');
gate('T2', 'sliced key, unmodified: 551 / 552 / 550 buckets',
  `${H551.bucket} / ${H552.bucket} / ${H550.bucket}`, 'DEFECT / PAIRED / PAIRED');
const allHis = PREREGS.map((p) => ({ dir: p.dir, k: K.his.classify(p.text) }));
const bc = (rows, b) => rows.filter((x) => x.k.bucket === b).length;
const members = (rows) => rows.filter((x) => x.k.bucket !== null);
gate('T3', 'sliced key, unmodified: bothFamilies', members(allHis).length, 3);
gate('T4', 'sliced key, unmodified: PAIRED / NAMED / DEFECT',
  `${bc(allHis, 'PAIRED')} / ${bc(allHis, 'NAMED')} / ${bc(allHis, 'DEFECT')}`, '2 / 0 / 1');
// His N2 predicate, RE-TYPED (it lives outside the span) and therefore gated against his
// published figure of 4 rather than trusted.
const n2Rows = [];
for (const x of allHis) {
  for (const r of [...x.k.cf, ...x.k.gf]) {
    if (r.figs.length >= 2 && !r.hdrRegime && !r.rowRegime) n2Rows.push({ dir: x.dir, r });
  }
}
gate('T5', 'his N2 row count, predicate re-typed and checked against his published 4',
  n2Rows.length, 4);
console.log(`    T2 ${H551.bucket} / ${H552.bucket} / ${H550.bucket}`
  + `    T3 bothFamilies ${members(allHis).length}`
  + `    T4 ${bc(allHis, 'PAIRED')} / ${bc(allHis, 'NAMED')} / ${bc(allHis, 'DEFECT')}`
  + `    T5 N2 ${n2Rows.length}`);
console.log(`    551 corpus [${H551.cVals.join(' ')}]  gate [${H551.gVals.join(' ')}]`);

// ---------------------------------------------------------------- A — the mechanism's reach

// A family row is identified by (prereg, family, row.raw) so uncured and cured rows can be
// matched even when the cure DROPS the row (its only digit group was over-captured).
const rowsOf = (k) => {
  const out = new Map();
  for (const [fam, list] of [['corpus', k.cf], ['gate', k.gf]]) {
    for (const r of list) out.set(`${fam}\u0000${r.row.raw}`, r);
  }
  return out;
};

console.log('');
console.log('  === A — THE REACH OF THE OVER-CAPTURE MECHANISM ===');
let A1 = 0;
let A11 = 0;
const A3 = { unit: 0, date: 0, other: 0 };
const perPrereg = new Map();
const changedRows = [];
for (const p of PREREGS) {
  const hisR = rowsOf(K.his.classify(p.text));
  const bothR = rowsOf(K.both.classify(p.text));
  const unitR = rowsOf(K.unit.classify(p.text));
  const dateR = rowsOf(K.date.classify(p.text));
  let n = 0;
  for (const [id, r] of hisR) {
    const cured = bothR.get(id);
    const after = cured === undefined ? null : cured.value;
    if (after === r.value) continue;
    A1 += 1; n += 1;
    if (after === null) A11 += 1;
    const byUnit = (unitR.get(id)?.value ?? null) !== r.value;
    const byDate = (dateR.get(id)?.value ?? null) !== r.value;
    if (byUnit && !byDate) A3.unit += 1;
    else if (byDate && !byUnit) A3.date += 1;
    else A3.other += 1;
    changedRows.push({
      dir: p.dir, fam: id.split('\u0000')[0], before: r.value, after,
      cell: r.row.cells[r.fromCell], raw: r.row.raw.trim().slice(0, 72),
      by: byUnit && byDate ? 'both' : (byUnit ? 'unit' : (byDate ? 'date' : 'neither')),
    });
  }
  if (n > 0) perPrereg.set(p.dir, n);
}
gate('A1', 'family rows whose ATTRIBUTED VALUE is over-captured', A1, 25);
gate('A2', 'distinct preregs carrying >=1 such row', perPrereg.size, 18);
gate('A3', 'sub-mechanism split unit · date · other',
  `${A3.unit} · ${A3.date} · ${A3.other}`, '14 · 9 · 2');
gate('A11', 'family rows the cure leaves with NO figure at all (hit dropped)', A11, 6);
console.log(`    A1 ${A1} rows   A2 ${perPrereg.size} preregs   A3 unit ${A3.unit}`
  + ` · date ${A3.date} · other ${A3.other}   A11 dropped ${A11}`);
console.log('');
console.log('    --- EVERY over-captured attribution, named (value BEFORE -> AFTER, mechanism) ---');
for (const c of changedRows) {
  console.log(`      ${pad(c.dir, 37)} ${pad(c.fam, 6)} ${pad(c.before, 5)} -> `
    + `${pad(c.after === null ? 'DROPPED' : c.after, 7)} ${pad(c.by, 4)} ${c.raw}`);
}

// A4 — does the mechanism reach the three census members?
const CENSUS3 = ['unit-550', 'unit-551', 'unit-552'];
const a4 = changedRows.filter((c) => CENSUS3.some((m) => c.dir.startsWith(m)));
gate('A4', 'over-captured rows inside the three census members', a4.length, 0);
console.log('');
console.log(`    A4  rows inside 550/551/552 touched by the mechanism: ${a4.length}`);
for (const c of a4) console.log(`        ${c.dir} ${c.fam} ${c.before} -> ${c.after}`);

// A5/A6/A7/A8 — the cured census
const allCured = PREREGS.map((p) => ({ dir: p.dir, k: K.both.classify(p.text) }));
const left = [];
const joined = [];
for (let i = 0; i < PREREGS.length; i += 1) {
  const a = allHis[i].k.bothFamilies;
  const b = allCured[i].k.bothFamilies;
  if (a && !b) left.push(PREREGS[i].dir);
  if (!a && b) joined.push(PREREGS[i].dir);
}
gate('A5', 'preregs that LEAVE bothFamilies under the cure', left.length, 4);
gate('A7', 'cured bothFamilies', members(allCured).length, 3);
gate('A6', 'cured PAIRED / NAMED / DEFECT',
  `${bc(allCured, 'PAIRED')} / ${bc(allCured, 'NAMED')} / ${bc(allCured, 'DEFECT')}`, '2 / 0 / 1');
const curedDefect = allCured.filter((x) => x.k.bucket === 'DEFECT').map((x) => x.dir);
gate('A8', 'cured DEFECT member list', JSON.stringify(curedDefect),
  JSON.stringify(['unit-551shadowwiden-2026-12-01']));
console.log('');
console.log(`    A5 left bothFamilies ${left.length}${left.length ? `: ${left.join(', ')}` : ''}`);
console.log(`       joined bothFamilies ${joined.length}`
  + `${joined.length ? `: ${joined.join(', ')}` : ''}   (unregistered, reported)`);
console.log(`    A7 cured bothFamilies ${members(allCured).length}`
  + `   A6 ${bc(allCured, 'PAIRED')} / ${bc(allCured, 'NAMED')} / ${bc(allCured, 'DEFECT')}`);
console.log(`    A8 cured DEFECT: ${curedDefect.join(', ') || '(none)'}`);
console.log('    --- every BUCKET change under the cure, named ---');
let bmoves = 0;
for (let i = 0; i < PREREGS.length; i += 1) {
  const a = allHis[i].k.bucket;
  const b = allCured[i].k.bucket;
  if (a === b) continue;
  bmoves += 1;
  console.log(`      ${pad(PREREGS[i].dir, 40)} ${pad(a === null ? 'null' : a, 7)} -> `
    + `${b === null ? 'null' : b}`);
}
console.log(`    bucket changes: ${bmoves}`);

// A9 — manufactured SAMENESS: one value uncured, >=2 cured, within one family of one prereg.
const a9 = [];
for (let i = 0; i < PREREGS.length; i += 1) {
  for (const f of ['cVals', 'gVals']) {
    const u = allHis[i].k[f];
    const c = allCured[i].k[f];
    if (u.length === 1 && c.length >= 2) a9.push(`${PREREGS[i].dir}:${f}`);
  }
}
gate('A9', 'manufactured-SAMENESS occurrences, grain = (prereg, family)', a9.length, 0);
console.log('');
console.log(`    A9  manufactured sameness (1 value uncured -> >=2 cured): ${a9.length}`
  + `${a9.length ? ` — ${a9.join(', ')}` : ''}`);

// A10 — the known positive, both directions, on real bytes
const u524 = find('unit-524');
const k524his = K.his.classify(u524.text);
const k524cured = K.both.classify(u524.text);
gate('A10a', "unit-524 corpus values, UNCURED (his key)",
  JSON.stringify(k524his.cVals), JSON.stringify(['521', '523', '2026']));
gate('A10b', 'unit-524 corpus values, CURED',
  JSON.stringify(k524cured.cVals), JSON.stringify(['850', '855']));
console.log('');
console.log(`    A10 known positive ${u524.dir}`);
console.log(`        uncured corpus [${k524his.cVals.join(' ')}]  ->  cured [`
  + `${k524cured.cVals.join(' ')}]`);

// ---------------------------------------------------------------- B — cripples, delta FIRST

console.log('');
console.log('  === B — CRIPPLES. Each occurrence delta is printed BEFORE the verdict it gates ===');
const allCells = [];
for (const p of PREREGS) {
  for (const L of p.text.split('\n')) {
    if (/^\s*\|/.test(L)) for (const c of L.split('|')) allCells.push(c);
  }
}
const deltaOf = (m) => allCells.filter((c) => m(c) !== c).length;
const dReal = deltaOf(maskBoth);
const dDecoy = deltaOf(maskDecoy);
const dId = deltaOf(ID);
console.log(`    B1a  table cells the REAL mask changes:  ${dReal}  (of ${allCells.length} cells)`);
console.log(`    B2a  table cells the DECOY mask changes: ${dDecoy}`);
console.log(`         identity mask changes:              ${dId}  (must be 0, or the harness lies)`);
gate('B1a', 'real mask changed >=1 cell (gates B1b/B1c)', dReal >= 1, 'true');
gate('B0', 'identity mask changes zero cells', dId, 0);

const allOff = PREREGS.map((p) => ({ dir: p.dir, k: build(ID).classify(p.text) }));
let offA1 = 0;
for (const p of PREREGS) {
  const a = rowsOf(K.his.classify(p.text));
  const b = rowsOf(build(ID).classify(p.text));
  for (const [id, r] of a) if ((b.get(id)?.value ?? null) !== r.value) offA1 += 1;
}
gate('B1b', 'with the mask DISABLED, A1 detections', offA1, 0);
gate('B1c', 'with the mask DISABLED, buckets identical to T2/T4',
  `${bc(allOff, 'PAIRED')} / ${bc(allOff, 'NAMED')} / ${bc(allOff, 'DEFECT')}`
  + ` · ${members(allOff).length}`,
  `${bc(allHis, 'PAIRED')} / ${bc(allHis, 'NAMED')} / ${bc(allHis, 'DEFECT')}`
  + ` · ${members(allHis).length}`);
gate('B2a', 'decoy mask changes zero cells', dDecoy, 0);
let decoyDiff = 0;
for (const p of PREREGS) {
  const a = rowsOf(K.his.classify(p.text));
  const b = rowsOf(K.decoy.classify(p.text));
  for (const [id, r] of a) if ((b.get(id)?.value ?? null) !== r.value) decoyDiff += 1;
}
gate('B2b', 'decoy mask: every family value identical to his key', decoyDiff, 0);
console.log(`    B1b  mask off, detections ${offA1}    B2b  decoy, differing values ${decoyDiff}`);

// ---------------------------------------------------------------- gates

console.log('');
console.log('=== GATES ======================================================================');
let ok = 0;
let miss = 0;
for (const g of GATES) {
  if (g.ok) ok += 1; else miss += 1;
  console.log(`  ${g.ok ? ' ok ' : 'MISS'}  ${pad(g.id, 5)} ${pad(g.claim, 58)}`
    + ` got ${pad(g.got, 34)} want ${g.want}`);
}
console.log('');
console.log(`  gates ${GATES.length} · ok ${ok} · MISS ${miss}`);
console.log('  His published figures are not re-scored here. This measures the reach of a');
console.log('  mechanism he named as unmeasured, on his own bytes, with his own key sliced.');
