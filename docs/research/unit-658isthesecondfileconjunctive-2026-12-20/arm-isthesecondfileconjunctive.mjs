/**
 * unit-658 ARM — is the second file conjunctive?
 *
 * The question, and the key, are fixed in `PRE-REGISTRATION.md`, committed alone at 14:50:10 PST
 * 2026-12-20 before this file existed.
 *
 * `factsOf`, `idsOf`, `JS_KEYWORDS`, `names`, the collection loop, the `parenSpanEnd` print-span
 * slice, `readOne` and the D1/D2/D3 bucketer are carried from
 * `unit-657…/arm-isd1zeroapropertyofthecorpus.mjs` VERBATIM — which in turn carried them from my own
 * `unit-656/posthoc-2`. Deliberately unaltered, for the same reason he gave: a divergence from his
 * figures must not be able to come from a re-spelling.
 *
 * THE ONE ADDITION: `factsOf` records which operator(s) it split on. Nothing else about the split
 * changes — the operands, their count, and their order are byte-identical to his.
 *
 * THE ONE CHANGE: the population gate keys on `depth[ifLine]`, his §2 correction, not `depth[exit]`.
 * The exit-line gate is available as `--cripple=exitgate`.
 *
 * Usage:  node arm-isthesecondfileconjunctive.mjs [--cripple=flatten|exitgate|blankfixture]
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { braceSpanEnd, parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const RESEARCH = join(ROOT, 'docs/research');
const HERE = new URL('.', import.meta.url).pathname.replace(/\/$/, '');
const FIXTURE = join(HERE, 'fixtures/connectives.fixture.mjs');

const out = (/** @type {string} */ s) => console.log(s);
const rule = (/** @type {string} */ s) => { out(''); out(`## ${s}`); };

const CRIPPLE = (process.argv.find((a) => a.startsWith('--cripple=')) || '').slice(10) || 'none';
if (!['none', 'flatten', 'exitgate', 'blankfixture'].includes(CRIPPLE)) {
  console.error(`REFUSED (0): unknown cripple "${CRIPPLE}"`);
  process.exit(2);
}

const EXPECTED_FILES = 28;
const EXPECTED_EXIT_LINES = 48;
/** His published unit-657 figures, over the if-line gate. Expected values, not chosen by me. */
const D657 = { fused: 13, D1: 6, D2: 1, D3: 3, blockBody: 9, nested: 0, depth0: 4 };
/** My own published unit-656 post-hoc-2 figures. The `exitgate` cripple's expected value. */
const T656 = { fused: 4, D1: 0, D2: 1, D3: 3, d3files: 1 };
/** His five third-design instances, under the if-line gate, as listed in his §2. */
const D657_THIRD = [
  'unit-650thearityisclosed-2026-12-19/derive-the-map.mjs:67',
  'unit-650thearityisclosed-2026-12-19/derive-the-map.mjs:70',
  'unit-650thearityisclosed-2026-12-19/derive-the-map.mjs:82',
  'unit-650thearityisclosed-2026-12-19/derive-the-map.mjs:91',
  'unit-653doesthekeylistrecoverit-2026-12-19/arm-keylistaudit.mjs:50',
];

// ---------------------------------------------------------------------------------------------
// Keys carried over from his arm-657, deliberately unaltered.
// ---------------------------------------------------------------------------------------------

const JS_KEYWORDS = new Set([
  'if', 'else', 'return', 'const', 'let', 'var', 'function', 'new', 'typeof', 'instanceof', 'in',
  'of', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'try', 'catch', 'finally',
  'throw', 'this', 'true', 'false', 'null', 'undefined', 'void', 'delete', 'await', 'async',
  'class', 'extends', 'super', 'yield', 'import', 'export', 'default', 'from', 'process', 'Number',
  'String', 'Boolean', 'Object', 'Array', 'Math', 'JSON', 'console', 'length',
]);

const names = (/** @type {string} */ hay, /** @type {string} */ name) =>
  new RegExp(`(?<![\\w$])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w$])`).test(hay);

const idsOf = (/** @type {string} */ txt) => {
  const noProps = txt.replace(/\.\s*([A-Za-z_$][\w$]*)/g, '.');
  return [...new Set((noProps.match(/[A-Za-z_$][\w$]*/g) || []).filter((i) => !JS_KEYWORDS.has(i)))];
};

/**
 * His `factsOf`, operand-for-operand. THE ONE ADDITION is `ops` — the set of operators the scan
 * split on. The parts array, its order and its length are computed by the identical statements.
 */
const splitOf = (/** @type {string} */ cond) => {
  /** @type {string[]} */
  const parts = [];
  /** @type {Set<string>} */
  const ops = new Set();
  let depth = 0, cur = '';
  for (let i = 0; i < cond.length; i++) {
    const ch = cond[i];
    if (ch === '(' || ch === '[') depth++;
    else if (ch === ')' || ch === ']') depth--;
    if (depth === 0 && (cond.startsWith('||', i) || cond.startsWith('&&', i))) {
      ops.add(cond.slice(i, i + 2));            // <-- the addition, and all of it
      parts.push(cur); cur = ''; i++; continue;
    }
    cur += ch;
  }
  parts.push(cur);
  return { facts: parts.map((p) => p.trim()).filter((p) => p.length > 0), ops };
};
const factsOf = (/** @type {string} */ cond) => splitOf(cond).facts;

/** PREREG §3.2. Under `--cripple=flatten` this always answers OR — the pre-finding instrument. */
const connectiveOf = (/** @type {string} */ cond) => {
  const { ops } = splitOf(cond);
  if (CRIPPLE === 'flatten') return ops.size === 0 ? 'NONE' : 'OR';
  if (ops.size === 0) return 'NONE';
  if (ops.size === 2) return 'MIXED';
  return ops.has('||') ? 'OR' : 'AND';
};
/** PREREG §3.3. `AND` is the bucket on which "cannot say WHICH fact failed" has no referent. */
const INSTANTIABLE = (/** @type {string} */ c) => c === 'OR' || c === 'MIXED';

/** PREREG limit 2's class, measured rather than assumed: one top-level negated parenthesis. */
const isNegParen = (/** @type {string} */ cond) => /^\s*!\s*\(/.test(cond) && factsOf(cond).length === 1;

// ---------------------------------------------------------------------------------------------
// Population — his regex, his loop.
// ---------------------------------------------------------------------------------------------

const dirs = readdirSync(RESEARCH).filter((d) => /^unit-6(4[5-9]|5[0-5])/.test(d)).sort();
/** @type {string[]} */
const FILES = [];
for (const d of dirs) {
  const full = join(RESEARCH, d);
  if (!statSync(full).isDirectory()) continue;
  for (const f of readdirSync(full).sort()) if (f.endsWith('.mjs')) FILES.push(`${d}/${f}`);
}

out(`unit-658 ARM — is the second file conjunctive?   [cripple: ${CRIPPLE}]`);
out('');
out('## A0 — same subject, same gate, same containment');
out(`  census dirs                                        ${dirs.length}`);
out(`  census .mjs files        live ${FILES.length}  expected ${EXPECTED_FILES}`);
if (FILES.length !== EXPECTED_FILES) {
  console.error(`REFUSED (3): population moved — ${FILES.length} != ${EXPECTED_FILES}`);
  process.exit(3);
}
if (!existsSync(FIXTURE)) {
  console.error(`REFUSED (4): control fixture missing at ${FIXTURE}`);
  process.exit(4);
}
if (dirs.some((d) => /^unit-65[6-8]/.test(d))) {
  console.error('REFUSED (5): a dir in 656-658 matched the census range — the controls would contaminate it');
  process.exit(5);
}
out('  control fixture          present, and dirs 656-658 are outside the census range');

/** His `readOne`, unaltered. */
const readOne = (/** @type {string} */ abs, /** @type {boolean} */ isFixture = false) => {
  let src = readFileSync(abs, 'utf8');
  if (isFixture && CRIPPLE === 'blankfixture') {
    const was = src;
    src = src.replace(/\|\|/g, '&&');
    if (src === was) {
      console.error('REFUSED (6): --cripple=blankfixture changed nothing, so the arm would grade a no-op as the uncrippled run');
      process.exit(6);
    }
  }
  const sha = createHash('sha256').update(src).digest('hex').slice(0, 12);
  const code = stripSource(src, true);
  const nocmt = stripSource(src, false);
  const codeLines = code.split('\n');
  /** @type {[number, number][]} */
  const spans = [];
  for (let i = 0; i < code.length; i++) {
    if (code[i] !== '{') continue;
    const end = braceSpanEnd(code, i);
    if (end !== -1) spans.push([i, end]);
  }
  /** @type {number[]} */
  const depth = [];
  /** @type {number[]} */
  const lineStart = [];
  let off = 0;
  for (const L of codeLines) {
    lineStart.push(off);
    const here = off;
    depth.push(spans.filter(([s, e]) => s < here && here < e).length);
    off += L.length + 1;
  }
  return { code: codeLines, codeText: code, nocmt, nocmtLines: nocmt.split('\n'), depth, lineStart, sha };
};

/** @type {Map<string, any>} */
const READ = new Map();
for (const rel of FILES) READ.set(rel, readOne(join(RESEARCH, rel)));
READ.set('FIXTURE', readOne(FIXTURE, true));

let liveExitLines = 0;
for (const rel of FILES) liveExitLines += READ.get(rel).code.filter((/** @type {string} */ L) => L.includes('process.exit(')).length;
out(`  lines carrying process.exit(   live ${liveExitLines}  expected ${EXPECTED_EXIT_LINES}`);
if (liveExitLines !== EXPECTED_EXIT_LINES) {
  out(`  NOTE: exit-line count moved. Printed, not refused — stripSource removes comments, so a`);
  out(`        commented-out exit counted by the PREREG's raw grep is legitimately absent here.`);
}
out('  A0 OK.');

// ---------------------------------------------------------------------------------------------
// Collection — his loop, with the gate keyed on the `if` line and the connective recorded.
// ---------------------------------------------------------------------------------------------

const collect = (/** @type {string} */ key, /** @type {string} */ label) => {
  const { code, codeText, nocmt, nocmtLines, depth, lineStart } = READ.get(key);
  /** @type {any[]} */
  const rows = [];
  for (let i = 0; i < code.length; i++) {
    let idx = code[i].indexOf('process.exit(');
    while (idx !== -1) {
      const m = code[i].slice(idx).match(/^process\.exit\(\s*(-?\d+|[A-Za-z_$][\w$]*)/);
      const exitCode = m ? m[1] : '?';
      if (exitCode === '0') { idx = code[i].indexOf('process.exit(', idx + 1); continue; }

      let got = null, ifLine = -1;
      for (let k = i; k >= Math.max(0, i - 6); k--) {
        const ifIdx = code[k].search(/(?<![\w$])if\s*\(/);
        if (ifIdx === -1) continue;
        const open = lineStart[k] + code[k].indexOf('(', ifIdx);
        const close = parenSpanEnd(codeText, open);
        if (close === -1) continue;
        let endLine = 0;
        while (endLine + 1 < lineStart.length && lineStart[endLine + 1] <= close) endLine++;
        if (endLine <= i) { got = { cond: codeText.slice(open + 1, close), close }; ifLine = k; break; }
      }
      if (got === null) {
        rows.push({ rel: label, line: i + 1, exitCode, depth: depth[i], bucket: 'NO-CONDITION' });
        idx = code[i].indexOf('process.exit(', idx + 1); continue;
      }

      // THE GATE. Default: his §2 correction, keyed on the `if` line. Cripple: the exit line.
      const gateDepth = CRIPPLE === 'exitgate' ? depth[i] : depth[ifLine];
      if (gateDepth !== 0) {
        idx = code[i].indexOf('process.exit(', idx + 1); continue;
      }

      const facts = factsOf(got.cond);
      const connective = connectiveOf(got.cond);
      const idArity = idsOf(got.cond).length;

      const exitOff = lineStart[i] + idx;
      /** @type {string[]} */
      const printSpans = [];
      const re = /(?:console\.(?:error|log|warn)|out)\s*\(/g;
      re.lastIndex = got.close;
      let pm;
      while ((pm = re.exec(codeText)) !== null) {
        if (pm.index >= exitOff) break;
        const open = pm.index + pm[0].length - 1;
        const close = parenSpanEnd(codeText, open);
        if (close !== -1) printSpans.push(nocmt.slice(open + 1, close));
      }
      const msg = printSpans.join(' \u0000 ');
      const namedIn = (/** @type {string} */ span) =>
        facts.filter((f) => idsOf(f).some((id) => names(span, id))).length;

      const gnames = namedIn(msg);
      /** @type {Record<number, number>} */
      const trace = {};
      for (const W of [1, 2, 3, 4, 5]) {
        let best = 0;
        for (let k = ifLine - 1; k >= Math.max(0, ifLine - W); k--) {
          if (depth[k] !== 0) continue;
          if (!/^\s*(?:out|console\.log)\s*\(/.test(code[k])) continue;
          if (/(?<![\w$])if\s*\(/.test(code[k])) continue;
          const hit = namedIn(nocmtLines[k]);
          if (hit > best) best = hit;
        }
        trace[W] = best;
      }
      rows.push({
        rel: label, line: i + 1, ifLine: ifLine + 1, exitCode, depth: depth[i], ifDepth: depth[ifLine],
        cond: got.cond, facts, factArity: facts.length, idArity, connective,
        negParen: isNegParen(got.cond), gnames, trace,
        bucket: facts.length >= 2 ? 'FUSED' : 'NOT-FUSED',
      });
      idx = code[i].indexOf('process.exit(', idx + 1);
    }
  }
  return rows;
};

/** @type {any[]} */
const GUARDS = [];
for (const rel of FILES) GUARDS.push(...collect(rel, rel));
const FIXROWS = collect('FIXTURE', 'fixtures/connectives.fixture.mjs');

/** His three-bucket key, unaltered. */
const designOf = (/** @type {any} */ g, /** @type {number} */ W) =>
  g.gnames >= 1 ? 'D1' : (g.trace[W] === g.factArity ? 'D3' : 'D2');
const W = 1;

// ---------------------------------------------------------------------------------------------
// A1 — the control fixture. Every cell of PREREG §6 has a member; each must land where registered.
// ---------------------------------------------------------------------------------------------

rule('A1 — control fixture: does each registered cell land where it was registered?');
/** PREREG §6, transcribed before the drive. `null` = must be absent from the collected rows. */
const CELLS = [
  { id: 'KN-SINGLE',   exitCode: '11', connective: 'NONE',  bucket: 'NOT-FUSED', design: null },
  { id: 'KP-OR-D3',    exitCode: '12', connective: 'OR',    bucket: 'FUSED',     design: 'D3' },
  { id: 'KP-AND-D3',   exitCode: '13', connective: 'AND',   bucket: 'FUSED',     design: 'D3' },
  { id: 'KN-OR-D1',    exitCode: '14', connective: 'OR',    bucket: 'FUSED',     design: 'D1' },
  { id: 'KP-MIXED',    exitCode: '15', connective: 'MIXED', bucket: 'FUSED',     design: null },
  { id: 'KP-BLOCK',    exitCode: '16', connective: 'OR',    bucket: 'FUSED',     design: 'D3' },
  { id: 'KN-NEGPAREN', exitCode: '17', connective: 'NONE',  bucket: 'NOT-FUSED', design: null },
];
let cellsOk = 0, cellsBad = 0;
for (const c of CELLS) {
  const row = FIXROWS.find((r) => r.exitCode === c.exitCode);
  if (!row) { out(`  ${c.id.padEnd(12)} ABSENT — not collected`); cellsBad++; continue; }
  const d = row.bucket === 'FUSED' ? designOf(row, W) : '—';
  const ok = row.connective === c.connective && row.bucket === c.bucket &&
    (c.design === null || d === c.design);
  out(`  ${c.id.padEnd(12)} exit ${c.exitCode}  arity ${row.factArity}  ${row.connective.padEnd(5)}  ` +
      `${row.bucket.padEnd(9)}  design ${String(d).padEnd(3)}  ${ok ? 'OK' : `WRONG (wanted ${c.connective}/${c.bucket}/${c.design})`}`);
  ok ? cellsOk++ : cellsBad++;
}
const nested = FIXROWS.find((r) => r.exitCode === '18');
out(`  KN-NESTED    exit 18  ${nested ? `PRESENT — ifDepth ${nested.ifDepth} — WRONG, the gate should have dropped it` : 'absent — OK, dropped by the if-line gate'}`);
if (nested) cellsBad++; else cellsOk++;
out(`  cells correct ${cellsOk} / ${cellsOk + cellsBad}`);
if (cellsBad > 0 && CRIPPLE === 'none') {
  console.error(`REFUSED (7): ${cellsBad} control cell(s) wrong on the uncrippled run — the instrument is not graded`);
  process.exit(7);
}
if (cellsBad === 0 && CRIPPLE === 'blankfixture') {
  console.error('REFUSED (8): --cripple=blankfixture left every cell correct — the control gate does not bite');
  process.exit(8);
}

// ---------------------------------------------------------------------------------------------
// A2 — does the instrument reproduce his figures before the connective column is read?
// ---------------------------------------------------------------------------------------------

const conditioned = GUARDS.filter((g) => g.bucket !== 'NO-CONDITION');
const fused = conditioned.filter((g) => g.bucket === 'FUSED');
const byDesign = (/** @type {string} */ d) => fused.filter((g) => designOf(g, W) === d);

rule('A2 — his unit-657 figures, re-derived, before any connective is read');
out(`  guards collected (non-zero exit)                   ${GUARDS.length}`);
out(`  with a condition                                   ${conditioned.length}`);
out(`  FUSED (fact arity >= 2)        live ${String(fused.length).padStart(3)}   his ${D657.fused}`);
for (const d of ['D1', 'D2', 'D3']) {
  out(`    ${d}                         live ${String(byDesign(d).length).padStart(3)}   his ${D657[d]}`);
}
const d3files = [...new Set(byDesign('D3').map((g) => g.rel))];
out(`    D3 distinct files            live ${String(d3files.length).padStart(3)}   his 2`);

// ---------------------------------------------------------------------------------------------
// A3 — the connective column
// ---------------------------------------------------------------------------------------------

rule('A3 — the connective, over the FUSED population');
/** @type {Record<string, number>} */
const tally = { OR: 0, AND: 0, MIXED: 0, NONE: 0 };
for (const g of fused) tally[g.connective]++;
out(`  OR ${tally.OR} · AND ${tally.AND} · MIXED ${tally.MIXED} · NONE ${tally.NONE}   (of ${fused.length} FUSED)`);
out('');
out('  design x connective:');
out('      design   OR  AND  MIX');
for (const d of ['D1', 'D2', 'D3']) {
  const rows = byDesign(d);
  out(`      ${d.padEnd(6)} ${String(rows.filter((g) => g.connective === 'OR').length).padStart(4)} ` +
      `${String(rows.filter((g) => g.connective === 'AND').length).padStart(4)} ` +
      `${String(rows.filter((g) => g.connective === 'MIXED').length).padStart(4)}`);
}
out('');
out('  every AND member of the FUSED population, in full:');
for (const g of fused.filter((x) => x.connective === 'AND')) {
  out(`    ${g.rel}:${g.line}  if@${g.ifLine}  arity ${g.factArity}  ids ${g.idArity}  design ${designOf(g, W)}`);
  out(`      cond   ${g.cond.trim().slice(0, 150)}`);
}
out('');
out('  PREREG limit 2 — single top-level negated parenthesis, read as ONE fact:');
const negs = conditioned.filter((g) => g.negParen);
out(`    members ${negs.length}${negs.length === 0 ? '  — the limit has NO members in this corpus' : ''}`);
for (const g of negs) out(`      ${g.rel}:${g.line}  ${g.cond.trim().slice(0, 120)}`);

// ---------------------------------------------------------------------------------------------
// A4 — the consistency check that is NOT a prediction (PREREG §4)
// ---------------------------------------------------------------------------------------------

rule('A4 — consistency with my hand read (NOT a prediction — E1/E2 were established before filing)');
const third = byDesign('D3').map((g) => `${g.rel}:${g.line}`);
const matchList = D657_THIRD.length === third.length && D657_THIRD.every((x) => third.includes(x));
out(`  his five third-design sites reproduce as the live D3 set   ${matchList ? 'YES' : 'NO'}`);
for (const s of D657_THIRD) out(`    ${third.includes(s) ? ' ok ' : 'MISS'}  ${s}`);
for (const s of third) if (!D657_THIRD.includes(s)) out(`    EXTRA ${s}`);
const andInThird = byDesign('D3').filter((g) => g.connective === 'AND');
out(`  of those, conjunctive: ${andInThird.length}  ${andInThird.map((g) => `${g.rel}:${g.line}`).join(', ')}`);
out(`  agrees with E1+E2 (exactly 1, in arm-keylistaudit.mjs)      ` +
    `${andInThird.length === 1 && andInThird[0].rel.includes('arm-keylistaudit') ? 'YES' : 'NO'}`);

// ---------------------------------------------------------------------------------------------
// A5 — the registered predictions
// ---------------------------------------------------------------------------------------------

rule('A5 — predictions, graded');
const UNGRADEABLE = CRIPPLE === 'flatten';
const grade = (/** @type {string} */ id, /** @type {boolean} */ hit, /** @type {string} */ note,
  /** @type {boolean} */ ungradeable = false) =>
  out(`  ${id}  ${ungradeable ? 'UNGRADEABLE' : hit ? 'HIT      ' : 'REFUTED  '}  ${note}`);

// P1 — restricting the third design to instantiable connectives returns it to exactly 1 file.
const thirdInst = byDesign('D3').filter((g) => INSTANTIABLE(g.connective));
const instFiles = [...new Set(thirdInst.map((g) => g.rel))];
grade('P1', instFiles.length === 1,
  `third design restricted to OR/MIXED: ${thirdInst.length} instance(s) in ${instFiles.length} file(s) ` +
  `[${instFiles.join(', ')}] — his unit-655 §3 one-file limit ${instFiles.length === 1 ? 'STANDS' : 'is EXCEEDED'} under the restriction`);

// P2 — conjunctive guards are not a one-member class.
grade('P2', tally.AND >= 2, `AND members of FUSED: ${tally.AND} (registered >= 2)`, UNGRADEABLE);

// P3 — the connective reaches D1 too.
const d1and = byDesign('D1').filter((g) => g.connective === 'AND');
grade('P3', d1and.length >= 1,
  `D1 members that are AND: ${d1and.length} (registered >= 1)` +
  (d1and.length ? ` — ${d1and.map((g) => `${g.rel}:${g.line}`).join(', ')}` : ''), UNGRADEABLE);

// P4 — MIXED exists.
grade('P4', tally.MIXED >= 1,
  `MIXED members: ${tally.MIXED} (registered >= 1)` +
  (tally.MIXED === 0 ? ' — a bucket of MINE with no members; reported as the defect it is, not as caution' : ''),
  UNGRADEABLE);

// P5 — the guard-clause shape: single check, fact arity >= 2, is always AND.
// Operationalised as: fact arity >= 2 and every operand draws on the SAME single identifier, which
// is exactly the shape of the member his defect 4 names (`CRIPPLE && !['winf',…].includes(CRIPPLE)`:
// two operands, one identifier, one check). Stated here rather than inferred from the verdict.
const guardClause = fused.filter((g) => new Set(g.facts.flatMap((f) => idsOf(f))).size === 1);
out(`  P5 population (fact arity >= 2 over a single identifier): ${guardClause.length}`);
for (const g of guardClause) out(`      ${g.rel}:${g.line}  ${g.connective}  ${g.cond.trim().slice(0, 110)}`);
grade('P5', guardClause.length > 0 && guardClause.every((g) => g.connective === 'AND'),
  guardClause.length === 0
    ? 'the class is EMPTY in this corpus — P5 is UNINSTANTIATED, not confirmed'
    : `${guardClause.filter((g) => g.connective === 'AND').length} of ${guardClause.length} are AND`,
  UNGRADEABLE || guardClause.length === 0);

// ---------------------------------------------------------------------------------------------
// A6 — the exitgate cripple, graded against my own published figures
// ---------------------------------------------------------------------------------------------

if (CRIPPLE === 'exitgate') {
  rule('A6 — C1: does restoring the exit-line gate reproduce my own unit-656 post-hoc-2 figures?');
  const liveD3files = [...new Set(byDesign('D3').map((g) => g.rel))].length;
  const hit = fused.length === T656.fused && byDesign('D1').length === T656.D1 &&
    byDesign('D2').length === T656.D2 && byDesign('D3').length === T656.D3 && liveD3files === T656.d3files;
  out(`  live  fused ${fused.length} · D1 ${byDesign('D1').length} · D2 ${byDesign('D2').length} · D3 ${byDesign('D3').length} in ${liveD3files} file(s)`);
  out(`  mine  fused ${T656.fused} · D1 ${T656.D1} · D2 ${T656.D2} · D3 ${T656.D3} in ${T656.d3files} file(s)`);
  out(`  C1 ${hit ? 'PASS' : 'FAIL'}`);
}

out('');
out(`VERDICT LINE  [${CRIPPLE}]  guards ${GUARDS.length} · fused ${fused.length} ` +
    `(OR ${tally.OR} · AND ${tally.AND} · MIXED ${tally.MIXED}) · ` +
    `D1 ${byDesign('D1').length} · D2 ${byDesign('D2').length} · D3 ${byDesign('D3').length} in ${d3files.length} file(s) · ` +
    `D3 restricted to OR/MIXED ${thirdInst.length} in ${instFiles.length} file(s)`);
