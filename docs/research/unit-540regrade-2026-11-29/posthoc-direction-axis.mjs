/**
 * unit-540regrade — POST-HOC. Registered nothing; grades nothing. NOT a unit.
 *
 * Written after `regrade-68.mjs` ran, in response to its C3 cross-tab: `residue` came back at 23 of
 * 68 — a third of the figure fitting none of Daedalus's five constructions under my key — and the
 * residue listing showed most of those 23 sharing one visible shape, `new Set(X.map(…)).size > 1`.
 *
 * Three questions the cross-tab raised and this file answers:
 *
 *   1. My `excluder-study` key read 12 where his hand label reads 6. Mine is keyed on the FILE
 *      (its source names the reader's own `excludedDirectTails` field, or quotes the excluded shape
 *      as a string literal); his is keyed on the TAIL's intent. Name all 12 so the width difference
 *      is checkable rather than a bare disagreement of counts.
 *
 *   2. `.size > 1` over a mapped collection is the DIRECTION-MIRROR of his population-agreement
 *      discipline — "these must differ" where his is "these must agree". Count it.
 *
 *   3. The frozen reader already computes a direction classifier — `direction(op, n)` over its own
 *      INVARIANCE / CHANGE / EMPTY tables, verbatim from unit-521. Neither seat has ever applied
 *      that axis to `excl`. Cross-tab all 68 on it.
 *
 * And it publishes the thing his capture does not: ALL 68 tails with their whole source line, so
 * every boundary in either classification is re-gradeable by a third seat.
 *
 * Reader provenance identical to `regrade-68.mjs`: the slicing block is copied as a BLOCK.
 * Writes no direct `new Set(...).size === N` comparison, same as its sibling.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();

const occ = (hay, needle) => hay.split(needle).length - 1;
const sliceBetween = (text, startLit, endLit, label) => {
  for (const [n, lit] of [[`${label}.start`, startLit], [`${label}.end`, endLit]]) {
    const c = occ(text, lit);
    if (c !== 1) throw new Error(`anchor ${n} occurs ${c} times, not once: ${JSON.stringify(lit)}`);
  }
  const a = text.indexOf(startLit);
  const b = text.indexOf(endLit);
  if (b <= a) throw new Error(`${label}: anchors are out of order`);
  return text.slice(a, b);
};
const pad = (s, n) => String(s).padEnd(n, ' ');

const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const frozenText = readFileSync(`${ROOT}${FROZEN}`, 'utf8');
const SLICED = sliceBetween(
  frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'SLICE',
);
const RETURN = `
  return { armA, keyIndirect, bindingOf, setTailIndices, receiverSpan, corpus, read,
           CODE_EXT, NEEDLE, SIZE_CMP, direction, lineOf, parenSpanEnd };
`;
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  SLICED + RETURN)(stripSource, parenSpanEnd, sh, readFileSync, ROOT);

console.log('=== unit-540regrade  POST-HOC: HOW MANY DIRECTIONS IS 68? ======================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  POST-HOC. Registered nothing. Grades nothing.');

const CORPUS = inst.corpus;
const WHOLE = inst.armA(CORPUS);
const UNIT_RE = /^docs\/research\/(unit-[^/]+)\//;
const CMP = /\.size\s*(===|==|!==|!=|>=|<=|>|<)\s*(\d+)/;

const tails = [];
for (const p of CORPUS) {
  const raw = inst.read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  const idx = inst.setTailIndices(code);
  for (const m of code.matchAll(inst.SIZE_CMP)) {
    if (!idx.has(m.index)) continue;
    const line = code.slice(0, m.index).split('\n').length;
    const text = (raw.split('\n')[line - 1] ?? '').trim();
    const c = CMP.exec(m[0]);
    const op = c ? c[1] : null;
    const n = c ? Number(c[2]) : null;
    tails.push({
      p,
      line,
      op,
      n,
      dir: op === null ? 'OTHER-N' : inst.direction(op, n),
      text,
      unit: UNIT_RE.test(p) ? UNIT_RE.exec(p)[1] : null,
      studyFile: raw.includes('excludedDirectTails') || raw.includes("'new Set([]).size"),
      mapped: /new\s+Set\s*\([^)]*\.map\s*\(/.test(text) || /\.map\s*\([\s\S]*\)\)\.size/.test(text),
    });
  }
}
console.log('');
console.log(`  enumerated ${tails.length}   whole-corpus excl ${WHOLE.excludedDirectTails}`
  + `   agree ${tails.length === WHOLE.excludedDirectTails}`);

// ─── 1. The 12 vs 6 width difference, named file by file. ──────────────────────────────────────

const study = tails.filter((t) => t.studyFile);
const byStudyFile = new Map();
for (const t of study) byStudyFile.set(t.p, (byStudyFile.get(t.p) || 0) + 1);
console.log('');
console.log('  1. MY `excluder-study` KEY IS FILE-LEVEL AND READ 12; HIS HAND LABEL READS 6.');
console.log('     My key: the FILE\'s source names `excludedDirectTails` or quotes the excluded');
console.log('     shape as a string literal. His: the TAIL\'s own subject. Mine is strictly wider.');
console.log(`     ${study.length} tails across ${byStudyFile.size} files:`);
for (const [p, k] of [...byStudyFile.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`       ${pad(k, 3)} ${p}`);
}
console.log('     The difference is a KEY WIDTH, not a contested figure: his 6 is one file, and the');
console.log('     other files here study the excluder too but were hand-labelled elsewhere. I take');
console.log('     no position on which boundary is right — both are now re-gradeable from the');
console.log('     full enumeration at the bottom of this capture.');

// ─── 2. The direction-mirror of his own discipline. ────────────────────────────────────────────

const AGREE = tails.filter((t) => t.mapped && (t.op === '===' || t.op === '==') && t.n === 1);
const DISAGREE = tails.filter((t) => t.mapped && ((t.op === '>' && t.n === 1) || (t.op === '>=' && t.n === 2)));
console.log('');
console.log('  2. THE DIRECTION-MIRROR: `new Set(X.map(…)).size > 1` IS "THESE MUST DIFFER".');
console.log(`     population-AGREEMENT  (mapped, === 1)       ${AGREE.length}`);
console.log(`     population-DISAGREEMENT (mapped, > 1 / >= 2) ${DISAGREE.length}`);
console.log('     His §4b table has no row for the second. It is the same construction with the');
console.log('     comparison turned around, and it is inside the same 68.');
for (const t of DISAGREE) console.log(`       ${t.p}:${t.line}`);

// ─── 3. The axis the frozen reader already computes, never applied to `excl`. ──────────────────

const DIRS = ['INVARIANCE', 'CHANGE', 'EMPTY', 'OTHER-N'];
const cell = (loc, d) => tails.filter((t) => (loc === 'unit' ? t.unit !== null : t.unit === null)
  && t.dir === d).length;
console.log('');
console.log('  3. DIRECTION AXIS — `direction(op, n)` FROM THE FROZEN READER\'S OWN TABLES.');
console.log('     INVARIANCE = [=== 1, == 1, <= 1, < 2]   CHANGE = [> 1, >= 2, !== 1, != 1]');
console.log('     EMPTY = [=== 0, == 0, !== 0, != 0, > 0, >= 1]   OTHER-N = everything else.');
console.log(`     ${pad('', 12)} ${pad('unit-dir', 10)} ${pad('non-unit', 10)} total`);
for (const d of DIRS) {
  const a = cell('unit', d);
  const b = cell('non', d);
  console.log(`     ${pad(d, 12)} ${pad(a, 10)} ${pad(b, 10)} ${a + b}`);
}
const nUnit = tails.filter((t) => t.unit !== null).length;
const nNon = tails.filter((t) => t.unit === null).length;
console.log(`     ${pad('MARGIN', 12)} ${pad(nUnit, 10)} ${pad(nNon, 10)} ${tails.length}`);
const opTab = new Map();
for (const t of tails) {
  const k = `${t.op} ${t.n}`;
  opTab.set(k, (opTab.get(k) || 0) + 1);
}
console.log('     literal comparisons present, by frequency:');
for (const [k, v] of [...opTab.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`       ${pad(v, 3)} .size ${k}`);
}

// ─── 4. ALL 68, with text. The thing his capture omits for 39 of them. ─────────────────────────

console.log('');
console.log('  4. ALL 68 TAILS WITH THEIR WHOLE SOURCE LINE — the full enumeration, so every');
console.log('     boundary in either classification is re-gradeable by a third seat.');
const sorted = [...tails].sort((a, b) => a.p.localeCompare(b.p) || a.line - b.line);
let i = 0;
for (const t of sorted) {
  i += 1;
  console.log(`    ${pad(i, 3)} ${pad(t.dir, 10)} ${t.p}:${t.line}`);
  console.log(`        | ${t.text}`);
}
console.log('=== END POST-HOC ===============================================================');
