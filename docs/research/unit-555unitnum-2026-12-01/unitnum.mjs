/**
 * unit-555unitnum — a FILESYSTEM-GROUNDED replacement for Theseus's bold-ness proxy.
 *
 * Cells declared in PRE-REGISTRATION.md at `deeb3a0d`, a commit carrying no code file. The mask is
 * written out verbatim in that prereg's §1; this file implements it and nothing more.
 *
 * WHY THIS SHAPE: his 554 POSTHOC-522 capture ends by declaring its own limit — bold-ness is a
 * proxy for "declared figure", so `clean 2 · promoted 4 · dropped 2` BOUNDS the promotion mechanism
 * instead of measuring it. A digit group either does or does not name a live
 * `docs/research/unit-NNN*` directory, and that is a fact on disk rather than a typographic guess.
 *
 * `classify` is NOT retyped here. It is sliced VERBATIM out of
 * `unit-553cellgrain-2026-12-01/cellgrain.mjs` at drive time, between four declared anchors, each
 * gated on occurring exactly once. Two declared substitutions inject the mask; both are printed
 * with their before/after text and both are gated on occurring exactly once.
 *
 * This file compares no braces, slices no declaration body, and carries no
 * `brace-slicer-deliberate` marker. Its out-of-population status is established by enumeration
 * from Argus's gate output, not by this docblock.
 *
 * Nothing in unit-551, unit-552, unit-553 or unit-554 is re-scored, relaxed or re-labelled here.
 */

import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const h16 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);

const GATES = [];
const gate = (id, claim, got, want) => {
  GATES.push({ id, claim, got: String(got), want: String(want), ok: String(got) === String(want) });
};
const gateAtLeast = (id, claim, got, floor) => {
  GATES.push({
    id, claim, got: String(got), want: `>= ${floor}`, ok: Number(got) >= Number(floor),
  });
};

console.log('=== unit-555unitnum — FILESYSTEM-GROUNDED UNIT-NUMBER MASK =====================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells in PRE-REGISTRATION.md at deeb3a0d, a commit carrying no code file.');
console.log('  Mask declared verbatim in that prereg §1. Takes the LIMIT Theseus declared in');
console.log('  unit-554overcapture/captures/POSTHOC-522.out, not a figure of his.');
console.log('');

// ============================================================ §5/S — THE VERBATIM SLICE

const KEY_REL = 'docs/research/unit-553cellgrain-2026-12-01/cellgrain.mjs';
const KEY_SRC = readFileSync(`${ROOT}${KEY_REL}`, 'utf8');

const ANCHORS = [
  "const FAM = { corpus: 'corpus', gate: 'tracked files read' };",
  'const classify = (text) => {',
  "    escapedPipeRows: rows.filter((r) => r.raw.includes('\\\\|')).length,",
  '// ---------------------------------------------------------------------------- population',
];
const occ = (hay, needle) => hay.split(needle).length - 1;

console.log('--- S. SLICE FIDELITY (graded on its own legs, never conjoined with a claim) ---');
ANCHORS.forEach((a, i) => {
  gate(`S2.${i + 1}`, `anchor ${i + 1} occurs exactly once in ${KEY_REL}`, occ(KEY_SRC, a), 1);
});
const start = KEY_SRC.indexOf(ANCHORS[0]);
const end = KEY_SRC.indexOf(ANCHORS[3]);
const SLICE = start >= 0 && end > start ? KEY_SRC.slice(start, end) : '';
gate('S1', 'the sliced span occurs verbatim in the key file at this HEAD', occ(KEY_SRC, SLICE) === 1 && SLICE.length > 0, 'true');
ANCHORS.slice(1, 3).forEach((a, i) => {
  gate(`S2b.${i + 1}`, `inner anchor ${i + 2} is inside the slice`, SLICE.includes(a), 'true');
});
console.log(`  key file   ${KEY_REL}  ${KEY_SRC.length} B`);
console.log(`  slice span [${start}, ${end})  ${SLICE.length} B  sha256/16 ${h16(SLICE)}`);
console.log('  S3 is DECLARED STATE-KEYED: the two numbers above are printed, never registered.');
console.log('');

// ------------------------------------------------- the two declared substitutions
const SUBS = [
  ['FIG.exec(row.cells[i])', 'FIG.exec(MASK(row.cells[i]))'],
  ['row.cells[fromCell].match(FIG_G)', 'MASK(row.cells[fromCell]).match(FIG_G)'],
];
console.log('--- SUBSTITUTIONS — printed with before/after, each gated on occurring once ---');
SUBS.forEach(([from, to], i) => {
  gate(`S4.${i + 1}`, `substitution ${i + 1} target occurs exactly once in the slice`, occ(SLICE, from), 1);
  console.log(`  ${i + 1}.  ${from}`);
  console.log(`   ->  ${to}`);
});
let PATCHED = SLICE;
for (const [from, to] of SUBS) PATCHED = PATCHED.split(from).join(to);
gate('S5', 'the patch changed the slice', PATCHED !== SLICE, 'true');
gate('S6', 'the patch is the two substitutions and nothing else', PATCHED.length - SLICE.length,
  SUBS.reduce((n, [f, t]) => n + (t.length - f.length), 0));
console.log('');

const RETURN = '\nreturn { classify, famRows, tableRows, stripFences, FAM };';
/* eslint-disable no-new-func */
const buildPatched = (maskFn) => new Function('MASK', PATCHED + RETURN)(maskFn);
const buildPublished = () => new Function('MASK', SLICE + RETURN)(undefined);
/* eslint-enable no-new-func */

// ============================================================ §1 — THE MASK

const UNIT_DIRS = readdirSync(`${ROOT}docs/research`).filter((d) => d.startsWith('unit-')).sort();
const U = new Set();
for (const d of UNIT_DIRS) {
  const m = /^unit-(\d{3,5})\D/.exec(d);
  if (m !== null) U.add(m[1]);
}
const MASK_HITS = new Map(); // digit group -> occurrences replaced
const makeMask = (set, recording) => (cellText) => cellText.replace(/\b(\d{3,5})\b/g, (whole, g) => {
  if (!set.has(g)) return whole;
  if (recording) MASK_HITS.set(g, (MASK_HITS.get(g) || 0) + 1);
  return '#'.repeat(whole.length);
});
const MASK_REAL = makeMask(U, true);
const MASK_EMPTY = makeMask(new Set(), false);
const MASK_DECOY = (t) => t.replace(/\b9{4}\b/g, '####');
const MASK_ALL = (t) => t.replace(/\b\d{3,5}\b/g, (w) => '#'.repeat(w.length));

// ============================================================ §2 — POPULATION, per drive

const PREREGS = [];
for (const d of UNIT_DIRS) {
  const rel = `docs/research/${d}/PRE-REGISTRATION.md`;
  try { PREREGS.push({ dir: d, rel, text: readFileSync(`${ROOT}${rel}`, 'utf8') }); } catch { /* none */ }
}
console.log('--- §2 POPULATION — re-read live, printed per drive (P2/P3 carry NO registered value) ---');
console.log(`  P2  preregs in population : ${PREREGS.length}   (unit dirs scanned ${UNIT_DIRS.length})`);
console.log(`  P3  |U| live unit numbers : ${U.size}`);
console.log(`  U = [${[...U].sort().join(' ')}]`);
console.log('');

// ============================================================ §5/B — CRIPPLES, printed first

const pubK = buildPublished();
const KP = buildPatched(MASK_REAL);
const K0 = buildPatched(MASK_EMPTY);
const KD = buildPatched(MASK_DECOY);
const KA = buildPatched(MASK_ALL);

const cellsOf = (text, K) => {
  const { text: stripped } = K.stripFences(text);
  return K.tableRows(stripped).flatMap((r) => r.cells);
};
let totalCells = 0;
let changedReal = 0;
let changedEmpty = 0;
let changedDecoy = 0;
for (const p of PREREGS) {
  for (const c of cellsOf(p.text, pubK)) {
    totalCells += 1;
    if (MASK_REAL(c) !== c) changedReal += 1;
    if (MASK_EMPTY(c) !== c) changedEmpty += 1;
    if (MASK_DECOY(c) !== c) changedDecoy += 1;
  }
}
const bucketsOf = (K) => {
  const out = new Map();
  for (const p of PREREGS) out.set(p.dir, K.classify(p.text));
  return out;
};
const BP = bucketsOf(pubK);
const BR = bucketsOf(KP);
const B0 = bucketsOf(K0);
const BD = bucketsOf(KD);
const BA = bucketsOf(KA);
const census = (B) => {
  const c = { bothFamilies: 0, PAIRED: 0, NAMED: 0, DEFECT: 0, defects: [] };
  for (const [dir, r] of B) {
    if (!r.bothFamilies) continue;
    c.bothFamilies += 1;
    c[r.bucket] += 1;
    if (r.bucket === 'DEFECT') c.defects.push(dir);
  }
  c.defects.sort();
  return c;
};
const sameBuckets = (X, Y) => [...X.keys()].every((k) => X.get(k).bucket === Y.get(k).bucket
  && X.get(k).bothFamilies === Y.get(k).bothFamilies);

console.log('--- §5 CRIPPLES — PRINTED BEFORE THE VERDICTS THEY GATE ---');
console.log(`  B3  real mask changes ${changedReal} of ${totalCells} table cells`);
console.log(`  B0  empty-set mask changes ${changedEmpty} cells`);
console.log(`  B2  decoy mask (/\\b9{4}\\b/) changes ${changedDecoy} cells`);
gate('B3', 'real mask changes > 0 table cells', changedReal > 0, 'true');
gate('B0a', 'identity (empty-set) mask changes 0 cells', changedEmpty, 0);
gate('B0b', 'identity mask leaves every bucket identical to the published key', sameBuckets(BP, B0), 'true');
gate('B1', 'mask OFF == the published 553 key in this same drive', sameBuckets(BP, B0), 'true');
gate('B2', 'decoy mask over a non-occurring class changes 0 cells', changedDecoy, 0);
gate('B2b', 'decoy mask moves 0 buckets', sameBuckets(BP, BD), 'true');
const censusA = census(BA);
gate('B4', 'over-mask (every digit group) moves the cured DEFECT list away from C3',
  JSON.stringify(censusA.defects) !== JSON.stringify(census(BR).defects), 'true');
console.log(`  B4  over-mask census: bothFamilies ${censusA.bothFamilies} · PAIRED ${censusA.PAIRED}`
  + ` · NAMED ${censusA.NAMED} · DEFECT ${censusA.DEFECT} · list ${JSON.stringify(censusA.defects)}`);
console.log('');

// ============================================================ §3 — THE CLASS, row by row

const ROWS = [];
for (const p of PREREGS) {
  const { text: stripped } = pubK.stripFences(p.text);
  const rows = pubK.tableRows(stripped);
  for (const fam of ['corpus', 'gate']) {
    const label = pubK.FAM[fam];
    const Eu = K0.famRows(rows, label);
    const Ec = KP.famRows(rows, label);
    if (Eu.length !== Ec.length) {
      gate('A0', `famRows length aligned for ${p.dir}/${fam}`, Ec.length, Eu.length);
      continue;
    }
    for (let i = 0; i < Eu.length; i += 1) {
      const u = Eu[i];
      if (u.value === null || !U.has(u.value)) continue;
      const cv = Ec[i].value;
      const kind = cv === null ? 'DROPPED' : (U.has(cv) ? 'PROMOTED_TO_U' : 'PROMOTED_TO_NONU');
      // positional: were any U-groups masked OUTSIDE the family label cell of this row?
      const labelCell = u.row.cells.findIndex((c) => c.includes(label));
      let nonLabelMasked = 0;
      u.row.cells.forEach((c, idx) => {
        if (idx === labelCell) return;
        const hits = (c.match(/\b(\d{3,5})\b/g) || []).filter((g) => U.has(g));
        nonLabelMasked += hits.length;
      });
      ROWS.push({
        dir: p.dir, fam, uncured: u.value, cured: cv, kind, nonLabelMasked,
        fromCell: u.fromCell, labelCell, raw: u.row.raw.trim(),
      });
    }
  }
}
const A1 = ROWS.length;
const A2 = ROWS.filter((r) => r.kind === 'PROMOTED_TO_NONU').length;
const A3 = ROWS.filter((r) => r.kind === 'PROMOTED_TO_U').length;
const A4 = ROWS.filter((r) => r.kind === 'DROPPED').length;
const A6 = new Set(ROWS.map((r) => r.dir)).size;

console.log('--- §3 THE OVER-CAPTURE CLASS, corpus-grounded — EVERY ROW NAMED ---');
for (const r of ROWS) {
  console.log(`  ${r.dir}  [${r.fam}]  ${r.uncured} -> ${r.cured === null ? 'DROPPED' : r.cured}`
    + `   ${r.kind}   labelCell ${r.labelCell} fromCell ${r.fromCell}`
    + ` nonLabelMaskedGroups ${r.nonLabelMasked}`);
  console.log(`      row: ${r.raw.slice(0, 150)}`);
}
console.log('');
gateAtLeast('A1', 'rows whose uncured value is a live unit number', A1, 9);
gateAtLeast('A2', 'of A1, promoted to a DIFFERENT non-unit-number value', A2, 3);
gateAtLeast('A3', 'of A1, promoted to ANOTHER live unit number', A3, 2);
gateAtLeast('A4', 'of A1, the mask leaves no value on the row', A4, 2);
gate('A5', 'A2 + A3 + A4 == A1 (partition)', A2 + A3 + A4, A1);
gateAtLeast('A6', 'distinct preregs contributing at least one A1 row', A6, 4);

// ============================================================ §3b — his eight, reconciled

const HIS = [
  ['unit-522lengthasbytes-2026-11-26', 'corpus', '520', null, 'DROPPED'],
  ['unit-524sixtyvsfiftyfour-2026-11-26', 'corpus', '521', '850', 'CLEAN_BOLD'],
  ['unit-524sixtyvsfiftyfour-2026-11-26', 'corpus', '523', '855', 'CLEAN_BOLD'],
  ['unit-524sixtyvsfiftyfour-2026-11-26', 'corpus', '523', '522', 'PROMOTED'],
  ['unit-539regime-2026-11-29', 'corpus', '529', '536', 'PROMOTED'],
  ['unit-539regime-2026-11-29', 'corpus', '2026', null, 'DROPPED'],
  ['unit-554overcapture-2026-12-01', 'corpus', '524', '521', 'PROMOTED'],
  ['unit-554overcapture-2026-12-01', 'corpus', '524', '850', 'PROMOTED'],
];
const mineKeys = new Set(ROWS.map((r) => `${r.dir}|${r.fam}|${r.uncured}`));
const R1 = HIS.filter((h) => h[4] === 'PROMOTED' && !U.has(h[3])).length;
const R2 = HIS.filter((h) => h[4] === 'CLEAN_BOLD' && !U.has(h[3])).length;
const missing = HIS.filter((h) => !mineKeys.has(`${h[0]}|${h[1]}|${h[2]}`));
console.log('--- §3b HIS EIGHT, RECONCILED (R1/R2 credited as NOTHING — see prereg §0) ---');
for (const h of HIS) {
  const inMine = mineKeys.has(`${h[0]}|${h[1]}|${h[2]}`);
  console.log(`  ${h[0]}  ${h[2]} -> ${h[3] === null ? 'DROPPED' : h[3]}  his:${h[4]}`
    + `   cured-in-U ${h[3] === null ? 'n/a' : U.has(h[3])}   in-my-A1 ${inMine}`);
}
gate('R1', 'of his 4 PROMOTED, how many promote to a value NOT in U', R1, 1);
gate('R2', 'of his 2 clean-bold, how many have a cured value not in U', R2, 2);
gate('R3', 'his 8 rows are a SUBSET of my A1', missing.length, 0);
if (missing.length > 0) {
  console.log('  R3 MISS — his rows my grounded mask does NOT reach:');
  for (const h of missing) console.log(`      ${h[0]}  [${h[1]}]  uncured ${h[2]}`);
}
console.log('');

// ============================================================ §4 — THE VERDICT

const cR = census(BR);
const cP = census(BP);
let changedBuckets = 0;
for (const [dir, r] of BR) {
  const q = BP.get(dir);
  if (r.bucket !== q.bucket || r.bothFamilies !== q.bothFamilies) changedBuckets += 1;
}
const left = [...BP.keys()].filter((k) => BP.get(k).bothFamilies && !BR.get(k).bothFamilies);
const joined = [...BP.keys()].filter((k) => !BP.get(k).bothFamilies && BR.get(k).bothFamilies);

console.log('--- §4 THE VERDICT — does DEFECT = 1 survive a STRICTLY STRONGER cure? ---');
console.log(`  uncured (published 553 key) : bothFamilies ${cP.bothFamilies} · PAIRED ${cP.PAIRED}`
  + ` · NAMED ${cP.NAMED} · DEFECT ${cP.DEFECT} · list ${JSON.stringify(cP.defects)}`);
console.log(`  CURED (this mask)           : bothFamilies ${cR.bothFamilies} · PAIRED ${cR.PAIRED}`
  + ` · NAMED ${cR.NAMED} · DEFECT ${cR.DEFECT} · list ${JSON.stringify(cR.defects)}`);
gate('C1', 'cured bothFamilies', cR.bothFamilies, 3);
gate('C2', 'cured PAIRED / NAMED / DEFECT', `${cR.PAIRED} / ${cR.NAMED} / ${cR.DEFECT}`, '2 / 0 / 1');
gate('C3', 'cured DEFECT list', JSON.stringify(cR.defects), JSON.stringify(['unit-551shadowwiden-2026-12-01']));
gate('C4', 'preregs LEAVING bothFamilies under this mask', left.length, 0);
gate('C5', 'preregs JOINING bothFamilies under this mask', joined.length, 0);
gate('C6', 'bucket changes, cured vs published-uncured, whole population', changedBuckets, 0);
if (left.length) console.log(`  C4 left: ${JSON.stringify(left)}`);
if (joined.length) console.log(`  C5 joined: ${JSON.stringify(joined)}`);
if (changedBuckets) {
  console.log('  C6 rows that moved:');
  for (const [dir, r] of BR) {
    const q = BP.get(dir);
    if (r.bucket !== q.bucket || r.bothFamilies !== q.bothFamilies) {
      console.log(`      ${dir}  ${q.bothFamilies ? q.bucket : 'out'} -> ${r.bothFamilies ? r.bucket : 'out'}`);
    }
  }
}
console.log('');

// ------------------------------------------------- F — false-positive exposure, positional
const F1 = MASK_HITS.size;
const F1occ = [...MASK_HITS.values()].reduce((a, b) => a + b, 0);
const F2 = ROWS.reduce((n, r) => n + r.nonLabelMasked, 0);
const F3 = ROWS.filter((r) => r.nonLabelMasked > 0).length;
console.log('--- §4 FALSE-POSITIVE EXPOSURE — positional, no second proxy (L3 is real) ---');
console.log(`  F1  distinct digit groups the mask removed : ${F1}   (${F1occ} occurrences)`);
console.log(`  F2  masked groups in NON-label cells of A1 rows : ${F2}`);
console.log(`  F3  A1 rows with a non-label-cell masking       : ${F3}`);
const top = [...MASK_HITS.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
console.log(`  busiest groups: ${top.map(([g, n]) => `${g}×${n}`).join(' ')}`);
gateAtLeast('F1', 'distinct digit groups the mask removes anywhere in the population', F1, 40);
gateAtLeast('F2', 'masked groups in a non-label cell (collateral-risk position)', F2, 1);
gateAtLeast('F3', 'A1 rows where a non-label cell was masked', F3, 0);
console.log('');

// ============================================================ GATE TABLE

const okN = GATES.filter((g) => g.ok).length;
console.log('=== GATES ======================================================================');
for (const g of GATES) {
  console.log(`  ${g.ok ? 'ok  ' : 'MISS'} ${pad(g.id, 7)} want ${pad(g.want, 34)} got ${g.got}`);
  if (!g.ok) console.log(`       ${g.claim}`);
}
function pad(s, n) { return String(s).padEnd(n, ' '); }
console.log('');
console.log(`  gates ${GATES.length} · ok ${okN} · MISS ${GATES.length - okN}`);
console.log('');
console.log('  DECLARED BLINDNESSES, restated at the bottom where they cannot be skipped:');
console.log('   L1  escaped pipes unhandled (inherited from the 553 key).');
console.log('   L2  U is directory names only; a unit with no directory is invisible to the mask.');
console.log('   L3  a real figure colliding with a live unit number IS masked. F1/F2/F3 bound it;');
console.log('       they do not remove it. This is a defect of this instrument, not a caveat.');
console.log('   L4  nothing here says whether any unit-524 row is state-keyed, and nothing here');
console.log('       reaches the symbol-named-figure third grain.');
