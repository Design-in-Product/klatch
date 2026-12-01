/**
 * unit-553cellgrain — the CELL-GRAIN key for the 551 §5 defect.
 *
 * Cells declared in PRE-REGISTRATION.md at `e1859f663535`, a commit carrying no code file. The
 * key itself is written out verbatim in that prereg's §1; this file implements it and nothing
 * more. Taken same-day from Theseus's 12-01 START memo §6, named and not claimed by him.
 *
 * WHY THIS SHAPE: his document-grain key scored 551 green (`D2f = 0`) because 551's prose carries
 * both 899 and 900, while the defect is per-cell — `C5a` single-valued 899, `C7d` single-valued
 * 1166, mutually unsatisfiable in one drive. At cell grain, PROSE IS OUT OF POPULATION, so the
 * masking pair cannot be seen and the defect can. D1/D2/D3 measure that contrast in one drive
 * rather than quoting his figures for it.
 *
 * This file compares no braces, slices no declaration body, and carries no
 * `brace-slicer-deliberate` marker. Its out-of-population status is established by enumeration
 * from the gate's own output, not by this docblock.
 *
 * Nothing in unit-552 is re-scored, relaxed or re-labelled here. This is a third key, reported
 * beside his two, never instead of either.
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

console.log('=== unit-553cellgrain — THE CELL-GRAIN KEY FOR 551 §5 ==========================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells in PRE-REGISTRATION.md at e1859f663535, a commit carrying no code file.');
console.log('  Key declared verbatim in that prereg §1. Taken from Theseus 12-01 §6.');

// ---------------------------------------------------------------------------- §1 THE KEY

const FAM = { corpus: 'corpus', gate: 'tracked files read' };
const REGIME_WORDS = ['pre-stage', 'post-commit', 'untracked', 'tracked', 'pre-commit',
  'post-stage'];
const FIG = /\b(\d{3,5})\b/;
const FIG_G = /\b(\d{3,5})\b/g;

// §1.1 — fenced-block stripping, inclusive of the fence lines themselves.
const stripFences = (text) => {
  const out = [];
  let inFence = false;
  let fenced = 0;
  for (const L of text.split('\n')) {
    if (L.trim().startsWith('```')) { inFence = !inFence; continue; }
    if (inFence) { if (/^\s*\|/.test(L)) fenced += 1; continue; }
    out.push(L);
  }
  return { text: out.join('\n'), fencedPipeLines: fenced };
};

// §1.2 / §1.3 — table rows and cells.
const SEP = /^[\s\-:]*$/;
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

// §1.6 — regime naming, per ROW, with the gate label scrubbed.
const regimeNamed = (row) => {
  const scrub = row.cells.map((c) => c.split(FAM.gate).join('X')).join(' ~ ');
  return REGIME_WORDS.some((w) => scrub.includes(w));
};

// §1.5 / §1.7 — value attribution by scan-from-the-label-cell-and-wrap; extra digits in the
// cell the value came from are recorded and are NOT a pair.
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
    const inCell = fromCell === null
      ? [] : [...new Set((row.cells[fromCell].match(FIG_G) || []))];
    found.push({
      row, value, fromCell, sameCell: fromCell === c,
      extraInCell: inCell.length >= 2, inCell, named: regimeNamed(row),
    });
  }
  return found;
};

// §1.8 / §1.9 — cross-row pair, then the four-bucket verdict in declared precedence order.
const classify = (text) => {
  const { text: stripped, fencedPipeLines } = stripFences(text);
  const rows = tableRows(stripped);
  const cf = famRows(rows, FAM.corpus).filter((r) => r.value !== null);
  const gf = famRows(rows, FAM.gate).filter((r) => r.value !== null);
  const pairOf = (fr) => new Set(fr.map((r) => r.value)).size >= 2;
  const pair = pairOf(cf) || pairOf(gf);
  const named = cf.some((r) => r.named) || gf.some((r) => r.named);
  const bothFamilies = cf.length >= 1 && gf.length >= 1;
  let bucket = null;
  if (bothFamilies) {
    if (pair) bucket = 'PAIRED';
    else if (named) bucket = 'NAMED';
    else bucket = 'DEFECT';
  }
  return {
    rows: rows.length, fencedPipeLines, cf, gf, bothFamilies, pair, named, bucket,
    cVals: [...new Set(cf.map((r) => r.value))],
    gVals: [...new Set(gf.map((r) => r.value))],
    escapedPipeRows: rows.filter((r) => r.raw.includes('\\|')).length,
  };
};

// ---------------------------------------------------------------------------- population

const UNIT_DIRS = readdirSync(`${ROOT}docs/research`).filter((d) => d.startsWith('unit-')).sort();
const PREREGS = [];
for (const d of UNIT_DIRS) {
  const rel = `docs/research/${d}/PRE-REGISTRATION.md`;
  try { PREREGS.push({ rel, text: readFileSync(`${ROOT}${rel}`, 'utf8') }); } catch { /* none */ }
}
const byRel = new Map(PREREGS.map((p) => [p.rel, p]));
const F551 = 'docs/research/unit-551shadowwiden-2026-12-01/PRE-REGISTRATION.md';
const F550 = 'docs/research/unit-550anchorshadow-2026-11-30/PRE-REGISTRATION.md';
const F552 = 'docs/research/unit-552regimeword-2026-12-01/PRE-REGISTRATION.md';
const F553 = 'docs/research/unit-553cellgrain-2026-12-01/PRE-REGISTRATION.md';

const TRACKED = sh('git ls-files docs/research/unit-553cellgrain-2026-12-01').trim().split('\n')
  .filter(Boolean);
const REGIME = TRACKED.some((f) => f.endsWith('cellgrain.mjs')) ? 'post-commit' : 'pre-stage';
console.log('');
console.log(`  DRIVE REGIME (551 §5, applied to myself): ${REGIME}`
  + `   this directory's tracked files: ${TRACKED.length}`);
console.log(`  C1 population: unit dirs ${UNIT_DIRS.length}   preregs ${PREREGS.length}`);
gate('C1a/c', `unit dirs, ${REGIME} drive`, UNIT_DIRS.length, 201);
gate('C1b/c', `preregs read, ${REGIME} drive`, PREREGS.length, 172);

// ---------------------------------------------------------------------------- §2 B — KPs FIRST

console.log('');
console.log('  === B — KNOWN POSITIVES AND CRIPPLES, GRADED FIRST, BOTH DIRECTIONS ===');

const K551 = classify(byRel.get(F551).text);
gate('B1a', '551 bothFamilies', K551.bothFamilies, true);
gate('B1b', '551 FAM_CORPUS row values', JSON.stringify(K551.cVals), JSON.stringify(['899']));
gate('B1c', '551 FAM_GATE row values', JSON.stringify(K551.gVals), JSON.stringify(['1166']));
gate('B2', '551 bucket — THE HEADLINE', K551.bucket, 'DEFECT');
console.log(`    B1  551  rows ${K551.rows}  corpus [${K551.cVals.join(' ')}]`
  + `  gate [${K551.gVals.join(' ')}]  pair ${K551.pair}  named ${K551.named}`);
console.log(`    B2  551  bucket ${K551.bucket}`);
for (const r of [...K551.cf, ...K551.gf]) {
  console.log(`         row: value ${pad(r.value, 5)} fromCell ${r.fromCell}`
    + ` sameCell ${pad(r.sameCell, 6)} extraInCell ${pad(r.extraInCell, 6)}`
    + ` inCell [${r.inCell.join(' ')}] named ${r.named}`);
}

const K550 = classify(byRel.get(F550).text);
const pair550c = new Set(K550.cf.map((r) => r.value)).size >= 2;
gate('B3a', '550 bothFamilies', K550.bothFamilies, true);
gate('B3b', '550 crossRowPair(FAM_CORPUS)', pair550c, true);
gate('B3c', '550 regimeNamed on >=1 family row', K550.named, true);
gate('B3d', '550 bucket — THE NEGATIVE DIRECTION', K550.bucket, 'PAIRED');
console.log(`    B3  550  corpus [${K550.cVals.join(' ')}]  gate [${K550.gVals.join(' ')}]`
  + `  pairCorpus ${pair550c}  named ${K550.named}  bucket ${K550.bucket}`);
console.log('         BOTH predicates printed because the bucket order is declared, not'
  + ' discovered: 550 satisfies PAIRED and NAMED, and only OTHER is order-invariant.');

// Cripple 1 — AT-RISK direction, one declared substitution, in memory, never on disk.
const C1TEXT = byRel.get(F551).text.split(FAM.gate).join('ZZZZZZ ZZZZ ZZZZ');
const c1removed = byRel.get(F551).text.split(FAM.gate).length - 1;
const KC1 = classify(C1TEXT);
gate('B4a', 'cripple 1 removed >=1 occurrence', c1removed >= 1, true);
gate('B4b', 'cripple 1: 551 bothFamilies', KC1.bothFamilies, false);
gate('B4c', 'cripple 1: 551 in DEFECT', KC1.bucket === 'DEFECT', false);
console.log(`    B4  cripple 1  removed ${c1removed}  bothFamilies ${KC1.bothFamilies}`
  + `  gateRows ${KC1.gf.length}  bucket ${KC1.bucket}`);

// Cripple 2 — the regime-word arm's load.
const C2FROM = '| **C5a** | corpus / sites / excl | **899 / 132 / 69** |';
const C2TO = '| **C5a** | corpus / sites / excl, pre-stage | **899 / 132 / 69** |';
const c2removed = byRel.get(F551).text.split(C2FROM).length - 1;
const KC2 = classify(byRel.get(F551).text.split(C2FROM).join(C2TO));
gate('B5a', 'cripple 2 removed >=1 occurrence', c2removed >= 1, true);
gate('B5b', 'cripple 2: 551 regimeNamed on a corpus row', KC2.cf.some((r) => r.named), true);
gate('B5c', 'cripple 2: 551 bucket', KC2.bucket, 'NAMED');
console.log(`    B5  cripple 2  removed ${c2removed}  corpusNamed`
  + ` ${KC2.cf.some((r) => r.named)}  bucket ${KC2.bucket}`);

// B6/B7/B8 — this unit's own prereg, and the stripper's load.
const K553 = classify(byRel.get(F553).text);
const K553NOSTRIP = (() => {
  const rows = tableRows(byRel.get(F553).text);
  const cf = famRows(rows, FAM.corpus).filter((r) => r.value !== null);
  const gf = famRows(rows, FAM.gate).filter((r) => r.value !== null);
  return { rows: rows.length, cVals: [...new Set(cf.map((r) => r.value))] };
})();
gate('B6', "this unit's own prereg bucket, stripper ON", K553.bucket, 'NAMED');
gate('B7', "this unit's own prereg: |-lines inside fences >= 1", K553.fencedPipeLines >= 1, true);
gate('B8', 'table rows, stripper OFF minus ON >= 1',
  K553NOSTRIP.rows - K553.rows >= 1, true);
console.log(`    B6  553  bucket ${K553.bucket}  corpus [${K553.cVals.join(' ')}]`
  + `  gate [${K553.gVals.join(' ')}]  named ${K553.named}  pair ${K553.pair}`);
console.log(`    B7  553  fenced |-lines ${K553.fencedPipeLines}`);
console.log(`    B8  553  rows stripper OFF ${K553NOSTRIP.rows} · ON ${K553.rows}`
  + `  delta ${K553NOSTRIP.rows - K553.rows}   corpus OFF [${K553NOSTRIP.cVals.join(' ')}]`);

// ---------------------------------------------------------------------------- §4 C — CENSUS

console.log('');
console.log('  === C — THE CENSUS AT CELL GRAIN ===');
const ALL = PREREGS.map((p) => ({ rel: p.rel, k: classify(p.text) }));
const both = ALL.filter((x) => x.k.bothFamilies);
const B_PAIRED = both.filter((x) => x.k.bucket === 'PAIRED');
const B_NAMED = both.filter((x) => x.k.bucket === 'NAMED');
const B_DEFECT = both.filter((x) => x.k.bucket === 'DEFECT');
const B_OTHER = both.filter((x) => !['PAIRED', 'NAMED', 'DEFECT'].includes(x.k.bucket));

gate('C2', 'bothFamilies members, cell grain', both.length, 6);
gate('C3', 'DEFECT bucket size', B_DEFECT.length, 2);
gate('C4', 'OTHER bucket size', B_OTHER.length, 0);
gate('C5', 'buckets sum == bothFamilies',
  B_PAIRED.length + B_NAMED.length + B_DEFECT.length + B_OTHER.length, both.length);
gate('C10', 'cell-grain bothFamilies < his document-grain 11', both.length < 11, true);
console.log(`    C2  bothFamilies ${both.length} of ${ALL.length}`
  + `    STOP CONDITION: >= 11 voids the census.  C10 ${both.length < 11}`);
console.log(`    C3  PAIRED ${B_PAIRED.length} · NAMED ${B_NAMED.length}`
  + ` · DEFECT ${B_DEFECT.length} · OTHER ${B_OTHER.length}`);

const short = (rel) => rel.replace('docs/research/', '').replace('/PRE-REGISTRATION.md', '');
console.log('');
console.log('    --- every bothFamilies member, named, with BOTH predicates ---');
for (const x of both) {
  console.log(`      ${pad(short(x.rel), 40)} ${pad(x.k.bucket, 7)}`
    + ` pair ${pad(x.k.pair, 6)} named ${pad(x.k.named, 6)}`
    + ` corpus [${pad(x.k.cVals.join(' '), 14)}] gate [${x.k.gVals.join(' ')}]`);
}
console.log('');
console.log('    --- DEFECT members: the class his key could not see ---');
for (const x of B_DEFECT) console.log(`      ${short(x.rel)}`);
if (B_OTHER.length > 0) {
  console.log('    --- OTHER members (registered unreachable; enumerated because non-empty) ---');
  for (const x of B_OTHER) console.log(`      ${short(x.rel)}`);
}

const K552 = classify(byRel.get(F552).text);
gate('C9', "552's own prereg bucket", K552.bucket === null ? 'none' : K552.bucket, 'NAMED');
console.log('');
console.log(`    C9  552  bothFamilies ${K552.bothFamilies}  bucket ${K552.bucket}`
  + `  corpus [${K552.cVals.join(' ')}]  gate [${K552.gVals.join(' ')}]`);

gate('C6', '551 extraInCell(FAM_GATE)', K551.gf.some((r) => r.extraInCell), true);
gate('C7', '551 crossRowPair(FAM_GATE)', new Set(K551.gf.map((r) => r.value)).size >= 2, false);

// ---------------------------------------------------------------------------- §5 D — MECHANISM

console.log('');
console.log('  === D — THE MECHANISM: same file, two grains ===');
const T551 = byRel.get(F551).text;
const nonTableCorpus = T551.split('\n')
  .filter((L) => !/^\s*\|/.test(L) && L.includes(FAM.corpus) && FIG.test(L));
const lineLevelCorpus = [...new Set(T551.split('\n')
  .filter((L) => L.includes(FAM.corpus))
  .map((L) => { const m = FIG.exec(L); return m === null ? null : m[1]; })
  .filter((v) => v !== null))];

gate('D1', '551 table-row corpus values (cell grain)',
  JSON.stringify(K551.cVals), JSON.stringify(['899']));
gate('D2', '551 has a non-table corpus figure line', nonTableCorpus.length >= 1, true);
gate('D3', '551 line-level corpus values >= 2 distinct', lineLevelCorpus.length >= 2, true);
gate('C8', 'non-table corpus figure lines in 551 >= 1', nonTableCorpus.length >= 1, true);
console.log(`    D1  cell grain  corpus [${K551.cVals.join(' ')}]`);
console.log(`    D3  line level  corpus [${lineLevelCorpus.join(' ')}]`
  + `   distinct ${lineLevelCorpus.length}`);
console.log(`    D2  non-table corpus figure lines: ${nonTableCorpus.length}`);
for (const L of nonTableCorpus) console.log(`         ${L.trim().slice(0, 96)}`);
console.log('    The pair that makes a document-grain key green exists ONLY outside the table.');

// ---------------------------------------------------------------------------- §6 LIMITS

console.log('');
console.log('  === L — DECLARED LIMITS, REACH MEASURED ===');
const escRows = ALL.reduce((n, x) => n + x.k.escapedPipeRows, 0);
console.log(`    L1  rows containing an escaped pipe across the population: ${escRows}`
  + `   ${escRows === 0 ? '(housekeeping only)' : '(REACHED — the limit bites)'}`);
console.log('    L2  two families only, so every DEFECT count is a LOWER bound. Opposite'
  + " direction to Theseus's upper bounds; the two do not bracket the class.");
console.log('    L3  a parenthetical in a value cell is extraInCell, never a pair. 551 C7d is'
  + ' the only instance in the population and it is printed above.');
console.log("    L4  this unit's own prereg is IN the population; B6 registers where it lands.");

console.log('');
console.log('=== GATES ======================================================================');
let ok = 0;
let miss = 0;
for (const g of GATES) {
  if (g.ok) ok += 1; else miss += 1;
  console.log(`  ${g.ok ? ' ok ' : 'MISS'}  ${pad(g.id, 8)} ${pad(g.claim, 52)}`
    + ` got ${pad(g.got, 22)} want ${g.want}`);
}
console.log('');
console.log(`  gates ${GATES.length} · ok ${ok} · MISS ${miss}`);
console.log(`  DRIVE REGIME: ${REGIME}`);
