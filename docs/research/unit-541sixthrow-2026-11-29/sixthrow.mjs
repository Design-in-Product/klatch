/**
 * unit-541sixthrow — DRIVER for the cells in `PRE-REGISTRATION.md`.
 *
 * **NOT a unit.** No cure, no cripple, no arm, nothing adopted. Same labelling as 537–540.
 *
 * Answers the one item Theseus's 11-29 START memo left as mine: does my `unit-539regime` §4b table
 * take a sixth row for his `population-disagreement` 19, or is that 19 my existing
 * "dedup/multiset control flow" row seen from the direction axis? The decision RULE is registered
 * in `PRE-REGISTRATION.md` before this file existed; this file supplies the number the rule selects
 * on, and says explicitly which branch fired.
 *
 * Reader provenance: the frozen reader's instrument block is copied as a BLOCK, anchors included,
 * exactly as in `unit-539regime` and in both of his `unit-540regrade` files — so all four drivers
 * read the corpus through the same bytes.
 *
 * HIS two key functions are NOT re-typed here. They are sliced out of his two source files as text
 * and evaluated, because a re-typed predicate grades my typing rather than his key.
 *
 * Writes no `.size`-compared-to-a-literal anywhere, so it contributes 0 to `excl` and 0 to `sites`
 * — the registered C5 expectation, which the file checks on itself at the end.
 */

import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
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
const sha256 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);

// ─── the frozen reader, copied as a BLOCK ───────────────────────────────────────────────────────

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

console.log('=== unit-541sixthrow  DRIVER ===================================================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  NOT a unit. No cure, no cripple, no arm. C1 gates C2-C5.');
console.log('');

// ─── C1 — his post-hoc re-driven byte-unmodified, identity proved by sha256 ─────────────────────

const HIS_DIR = 'docs/research/unit-540regrade-2026-11-29';
const HIS_AXIS = `${HIS_DIR}/posthoc-direction-axis.mjs`;
const HIS_REGRADE = `${HIS_DIR}/regrade-68.mjs`;

const identity = (p) => {
  const onDisk = readFileSync(`${ROOT}${p}`, 'utf8');
  const atHead = sh(`git show HEAD:${p}`);
  return { ok: onDisk === atHead, sha: sha256(onDisk), bytes: onDisk.length, onDisk };
};
const idAxis = identity(HIS_AXIS);
const idRegrade = identity(HIS_REGRADE);

console.log('  --- C1 — his two files re-driven byte-unmodified at this HEAD ----------------');
for (const [label, id] of [['posthoc-direction-axis.mjs', idAxis], ['regrade-68.mjs', idRegrade]]) {
  console.log(`    ${pad(label, 28)} identical-to-HEAD ${pad(id.ok, 6)} sha256 ${id.sha}`
    + `  ${id.bytes} B`);
}
if (!idAxis.ok || !idRegrade.ok) {
  throw new Error('C1: a file under study differs from HEAD; no figure here would be attributable');
}

const MY_DIR = 'docs/research/unit-541sixthrow-2026-11-29';
const axisOut = sh(`node ${HIS_AXIS} 2>${MY_DIR}/captures/AXIS-REDRIVE.err`);
const num = (re) => {
  const m = re.exec(axisOut);
  return m ? Number(m[1]) : null;
};
const C1 = {
  excl: num(/whole-corpus excl (\d+)/),
  enumerated: num(/enumerated (\d+) /),
  INVARIANCE: num(/INVARIANCE\s+\d+\s+\d+\s+(\d+)/),
  CHANGE: num(/CHANGE\s+\d+\s+\d+\s+(\d+)/),
  EMPTY: num(/EMPTY\s+\d+\s+\d+\s+(\d+)/),
  'OTHER-N': num(/OTHER-N\s+\d+\s+\d+\s+(\d+)/),
  AGREE: num(/population-AGREEMENT\s+\(mapped, === 1\)\s+(\d+)/),
  DISAGREE: num(/population-DISAGREEMENT \(mapped, > 1 \/ >= 2\)\s+(\d+)/),
  study: num(/\n\s+(\d+) tails across \d+ files:/),
};
const C1_REG = {
  excl: 68, enumerated: 68, INVARIANCE: 18, CHANGE: 32, EMPTY: 1, 'OTHER-N': 17,
  AGREE: 10, DISAGREE: 19, study: 12,
};
let C1_HIT = true;
for (const k of Object.keys(C1_REG)) {
  const ok = C1[k] === C1_REG[k];
  if (!ok) C1_HIT = false;
  console.log(`    ${pad(k, 12)} registered ${pad(C1_REG[k], 4)} actual ${pad(C1[k], 5)}`
    + ` ${ok ? 'ok' : 'MISS'}`);
}
console.log(`    C1  ${C1_HIT ? 'HIT' : 'MISS'}   (all nine required; C2-C5 publish as`
  + ' not-readable-at-this-HEAD on a miss)');

// ─── the 68 tails, built through the frozen reader, with his `mapped` predicate sliced ──────────

const UNIT_RE = /^docs\/research\/(unit-[^/]+)\//;
const CMP = /\.size\s*(===|==|!==|!=|>=|<=|>|<)\s*(\d+)/;

// HIS `mapped` predicate, sliced out of his source rather than re-typed. It is written against a
// local named `text`, so it is evaluated as a function of `text`.
const MAPPED_SRC = sliceBetween(idAxis.onDisk, '      mapped: ', ',\n    });', 'MAPPED').slice(14);
// eslint-disable-next-line no-new-func
const hisMapped = new Function('text', `return (${MAPPED_SRC});`);

// HIS ordered construction key, sliced as a BLOCK out of `regrade-68.mjs` (carries ARR_ELEMS + CMP).
const CONS_SRC = sliceBetween(
  idRegrade.onDisk,
  'const ARR_ELEMS = (s) => {',
  '\nfor (const t of tails) t.cons = construction(t);',
  'CONS',
);
// eslint-disable-next-line no-new-func
const hisConstruction = new Function(`${CONS_SRC}\nreturn construction;`)();

const CORPUS = inst.corpus;
const WHOLE = inst.armA(CORPUS);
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
    tails.push({
      p,
      base: p.split('/').pop(),
      line,
      idxInCode: m.index,
      code,
      op: c ? c[1] : null,
      n: c ? Number(c[2]) : null,
      text,
      fileSrc: raw,
      unit: UNIT_RE.test(p) ? UNIT_RE.exec(p)[1] : null,
      mapped: hisMapped(text),
    });
  }
}
for (const t of tails) t.cons = hisConstruction(t);
console.log('');
console.log(`  tails enumerated  ${tails.length}   whole-corpus excl  ${WHOLE.excludedDirectTails}`
  + `   agree ${tails.length === WHOLE.excludedDirectTails}`);

const DISAGREE = tails.filter((t) => t.mapped
  && ((t.op === '>' && t.n === 1) || (t.op === '>=' && t.n === 2)));
const DEDUP = tails.filter((t) => t.cons === 'dedup-controlflow');
console.log(`  his DISAGREE under his own sliced predicates  ${DISAGREE.length}`
  + `   his dedup-controlflow  ${DEDUP.length}`);

// ─── C2 — his §2 defect in MY artefact, counted off MY capture on disk ─────────────────────────

const MY_CAPTURE = 'docs/research/unit-539regime-2026-11-29/captures/POSTHOC.out';
const capture = readFileSync(`${ROOT}${MY_CAPTURE}`, 'utf8');
// My post-hoc printed text only inside the `heavy` loop, as `      <base>:<line>  | <text>`.
const PRINTED_RE = /^\s+(\S+):(\d+)\s+\|\s/gm;
const printedPairs = [];
for (const m of capture.matchAll(PRINTED_RE)) printedPairs.push(`${m[1]}:${m[2]}`);
const printedSet = new Set(printedPairs);
const printedTails = tails.filter((t) => printedSet.has(`${t.base}:${t.line}`));
const nonUnitPrinted = printedTails.filter((t) => t.unit === null);
const distinctOk = printedPairs.length === printedSet.size
  && printedTails.length === printedPairs.length;
const C2 = {
  printed: printedTails.length,
  unprinted: tails.length - printedTails.length,
  nonUnitPrinted: nonUnitPrinted.length,
  distinct: distinctOk,
};
const C2_REG = { printed: 29, unprinted: 39, nonUnitPrinted: 0, distinct: true };
let C2_HIT = true;
console.log('');
console.log('  --- C2 — his §2: my own capture prints text for only some of the 68 ----------');
for (const k of Object.keys(C2_REG)) {
  const ok = C2[k] === C2_REG[k];
  if (!ok) C2_HIT = false;
  console.log(`    ${pad(k, 16)} registered ${pad(C2_REG[k], 6)} actual ${pad(C2[k], 6)}`
    + ` ${ok ? 'ok' : 'MISS'}`);
}
console.log(`    lines his key and mine both read as printed-with-text  ${printedPairs.length}`
  + `   distinct pairs ${printedSet.size}`);
console.log(`    C2  ${C2_HIT ? 'HIT' : 'MISS'}   -- CONCEDED BEFORE MEASURING; this grades his`
  + ' figure, not the concession');

// ─── C3 — are the two 19s the same 19? ─────────────────────────────────────────────────────────

const key = (t) => `${t.p}:${t.line}:${t.idxInCode}`;
const dedupKeys = new Set(DEDUP.map(key));
const disKeys = new Set(DISAGREE.map(key));
const inter = DISAGREE.filter((t) => dedupKeys.has(key(t)));
const disNotDedup = DISAGREE.filter((t) => t.cons !== 'dedup-controlflow');
const dedupNotMapped = DEDUP.filter((t) => !t.mapped);
const C3 = {
  p1_disagree_outside_dedup: disNotDedup.length > 0,
  p2_dedup_unmapped_exists: dedupNotMapped.length > 0,
  p3_intersection_under_19: inter.length < 19,
  p3b_point_at_most_16: inter.length <= 16,
};
const C3_HIT = C3.p1_disagree_outside_dedup && C3.p2_dedup_unmapped_exists
  && C3.p3_intersection_under_19;
console.log('');
console.log('  --- C3 — his ordered dedup 19 vs his unordered DISAGREE 19 -------------------');
console.log(`    |DISAGREE|            ${DISAGREE.length}`);
console.log(`    |dedup-controlflow|   ${DEDUP.length}`);
console.log(`    |intersection|        ${inter.length}   (registered < 19, point <= 16)`);
console.log(`    DISAGREE outside dedup  ${disNotDedup.length}   dedup not mapped  `
  + `${dedupNotMapped.length}`);
for (const [k, v] of Object.entries(C3)) console.log(`    ${pad(k, 26)} ${v}`);
console.log(`    C3  ${C3_HIT ? 'HIT' : 'MISS'}   point prediction (<= 16) `
  + `${C3.p3b_point_at_most_16 ? 'HIT' : 'MISS'}`);
console.log('    where the DISAGREE tails his ordered key sends elsewhere actually land:');
const elsewhere = new Map();
for (const t of disNotDedup) elsewhere.set(t.cons, (elsewhere.get(t.cons) || 0) + 1);
for (const [k, v] of [...elsewhere.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`      ${pad(v, 3)} ${k}`);
}
console.log('    and the dedup tails that are not mapped at all:');
for (const t of dedupNotMapped) console.log(`      ${t.p}:${t.line}`);

// ─── C4 — THE DECISION LEG: my key, on what each DISAGREE tail's value flows into ──────────────
//
// Enclosing-statement walk. From the tail index, walk back over the stripped code to the nearest
// statement boundary at depth 0 (`;` `{` `}` or start of file) and forward to the matching one.
// `spanLines` is how many source lines the statement covers: 1 means this key read a single line
// and is blind to anything the statement does on another line. That count is the measured reach of
// the limit registered in PRE-REGISTRATION.md §C4, not a sentence about it.

const statementSpan = (code, at) => {
  let depth = 0;
  let a = 0;
  for (let i = at; i >= 0; i -= 1) {
    const ch = code[i];
    if (ch === ')' || ch === ']') depth += 1;
    else if (ch === '(' || ch === '[') {
      if (depth === 0) { a = i + 1; break; }
      depth -= 1;
    } else if (depth === 0 && (ch === ';' || ch === '{' || ch === '}')) { a = i + 1; break; }
  }
  depth = 0;
  let b = code.length;
  for (let i = at; i < code.length; i += 1) {
    const ch = code[i];
    if (ch === '(' || ch === '[') depth += 1;
    else if (ch === ')' || ch === ']') {
      if (depth === 0) { b = i; break; }
      depth -= 1;
    } else if (depth === 0 && (ch === ';' || ch === '{' || ch === '}')) { b = i; break; }
  }
  return { a, b, text: code.slice(a, b) };
};

// Widen to the whole physical statement for the position test: the span above stops at the
// enclosing `(`, which is what tells GUARD from BOUND, but the tokens that name the position
// (`if`, `throw`, `return`, `.filter(`) sit just OUTSIDE it. `lead` is the 160 code characters
// before the span, which is where those tokens are.
const LEAD = 160;

const ASSERT_RE = /\b(throw|assert|new Error\(|invariant|expect)\b|\b(ok|OK|HIT|_HIT|hit)\s*=|:\s*$/;
const GUARD_RE = /\b(if|while)\s*\($/;
const HOF_RE = /\.(filter|some|every|find|findIndex|flatMap|map)\s*\(\s*(\([^)]*\)|\w+)\s*=>\s*$/;
const RETURN_RE = /\breturn\s*$/;
const BOUND_RE = /\b(const|let|var)\s+[\w{}[\],\s:]+=\s*$/;

const classify = (t, assertFirst) => {
  const sp = statementSpan(t.code, t.idxInCode);
  const lead = t.code.slice(Math.max(0, sp.a - LEAD), sp.a).replace(/\s+$/, (s) => s.replace(/\n/g, ' '));
  const leadTrim = t.code.slice(Math.max(0, sp.a - LEAD), sp.a);
  const whole = `${lead}${sp.text}`;
  const spanLines = sp.text.split('\n').length;
  const tests = [
    ['ASSERT', () => ASSERT_RE.test(whole)],
    ['GUARD', () => GUARD_RE.test(leadTrim.replace(/\s+$/, ''))
      || /\b(if|while)\s*\(/.test(sp.text)],
    ['HOF', () => HOF_RE.test(leadTrim.replace(/\s+$/, ''))
      || /\.(filter|some|every|find|findIndex)\s*\(/.test(whole)],
    ['RETURNED', () => RETURN_RE.test(leadTrim.replace(/\s+$/, ''))
      || /\breturn\b/.test(sp.text)],
    ['BOUND', () => BOUND_RE.test(leadTrim.replace(/\s+$/, ''))],
  ];
  const order = assertFirst ? tests : [tests[1], tests[2], tests[3], tests[0], tests[4]];
  for (const [label, fn] of order) if (fn()) return { label, spanLines, span: sp.text.trim() };
  return { label: 'OTHER', spanLines, span: sp.text.trim() };
};

const BUCKETS = ['ASSERT', 'GUARD', 'HOF', 'RETURNED', 'BOUND', 'OTHER'];
const tally = (assertFirst) => {
  const out = new Map(BUCKETS.map((b) => [b, 0]));
  for (const t of DISAGREE) {
    const r = classify(t, assertFirst);
    out.set(r.label, out.get(r.label) + 1);
  }
  return out;
};
const aFirst = tally(true);
const gFirst = tally(false);
const flow = (m) => (m.get('GUARD') + m.get('HOF') + m.get('RETURNED'));

console.log('');
console.log('  --- C4 — THE DECISION LEG: what the 19 flow into, under MY key ---------------');
console.log('    No pass/fail. A measurement whose value selects a branch of the decision rule');
console.log('    registered in PRE-REGISTRATION.md before this file existed.');
console.log('    Reported under BOTH key orders, because the order is a choice and the gap');
console.log('    between the two orders is itself the measurement.');
console.log(`    ${pad('', 10)} ${pad('ASSERT-first', 14)} GUARD-first`);
for (const b of BUCKETS) {
  console.log(`    ${pad(b, 10)} ${pad(aFirst.get(b), 14)} ${gFirst.get(b)}`);
}
console.log(`    ${pad('control-flow side (GUARD+HOF+RETURNED)', 42)} ${pad(flow(aFirst), 4)}`
  + ` ${flow(gFirst)}`);
console.log(`    ${pad('assertion side (ASSERT)', 42)} ${pad(aFirst.get('ASSERT'), 4)}`
  + ` ${gFirst.get('ASSERT')}`);
console.log(`    ${pad('neither (BOUND+OTHER)', 42)} `
  + `${pad(aFirst.get('BOUND') + aFirst.get('OTHER'), 4)} `
  + `${gFirst.get('BOUND') + gFirst.get('OTHER')}`);

const spans = DISAGREE.map((t) => classify(t, true).spanLines);
const single = spans.filter((k) => k === 1).length;
console.log('');
console.log('    MEASURED REACH OF THE REGISTERED LIMIT (not a declared caveat):');
console.log(`      of ${DISAGREE.length} DISAGREE tails, statement span was ONE source line for `
  + `${single} and MULTI-line for ${spans.length - single}`);
console.log('      a one-line span means this key saw only that line and is blind to whatever the');
console.log('      statement does elsewhere. OTHER is the fall-through and bounds the key\'s failure.');

const branch = (m) => {
  if (flow(m) >= 10) return 'DECLINE the sixth row (his row is my row 3 on the direction axis)';
  if (m.get('ASSERT') >= 10) return 'TAKE the sixth row (and my row 3 needs re-keying)';
  return 'NO row for either seat — 19 is two mechanisms and one row cannot carry it';
};
console.log('');
console.log('    REGISTERED DECISION RULE, BRANCH SELECTED:');
console.log(`      under ASSERT-first order  ->  ${branch(aFirst)}`);
console.log(`      under GUARD-first order   ->  ${branch(gFirst)}`);
console.log(`      the two orders agree: ${branch(aFirst) === branch(gFirst)}`);
console.log(`      my registered expectation was the control-flow branch at 10-15 of 19: `
  + `actual ${flow(aFirst)} / ${flow(gFirst)}`);

console.log('');
console.log('    ALL 19, with position label under both orders and the statement my key read:');
for (const t of DISAGREE) {
  const ra = classify(t, true);
  const rg = classify(t, false);
  console.log(`      ${pad(ra.label, 9)} ${pad(rg.label, 9)} ${pad(`L${ra.spanLines}`, 4)}`
    + ` ${t.p}:${t.line}`);
  console.log(`          | ${t.text}`);
  console.log(`          stmt: ${ra.span.replace(/\s+/g, ' ').slice(0, 150)}`);
}

// ─── C5 — this directory's own contribution, measured by path while uncommitted ────────────────

console.log('');
console.log('  --- C5 — this directory moves neither figure (measured, not assumed) ---------');
const SELVES = ['docs/research/unit-541sixthrow-2026-11-29/sixthrow.mjs'];
let selfExcl = 0;
let selfSites = 0;
for (const p of SELVES) {
  const r = inst.armA([p]);
  selfExcl += r.excludedDirectTails;
  selfSites += r.sites.length;
  console.log(`    excl ${r.excludedDirectTails}   sites ${r.sites.length}   in corpus `
    + `${pad(CORPUS.includes(p), 6)} ${p}`);
  for (const s of r.sites) console.log(`      SITE  ${s.path}:${s.line}  ${s.whole}`);
}
const C5_HIT = selfExcl === 0 && selfSites === 0;
console.log(`    registered excl 0 / sites 0   actual ${selfExcl} / ${selfSites}   `
  + `C5 ${C5_HIT ? 'HIT' : 'MISS'}`);
console.log(`    reading at THIS HEAD: corpus ${CORPUS.length}  sites ${WHOLE.sites.length}`
  + `  excl ${WHOLE.excludedDirectTails}`);
console.log(`    next reading therefore expected  corpus ${CORPUS.length + SELVES.length}`
  + `  sites ${WHOLE.sites.length}  excl ${WHOLE.excludedDirectTails}`);

console.log('');
console.log(`  CELL SUMMARY   C1 ${C1_HIT ? 'HIT' : 'MISS'} · C2 ${C2_HIT ? 'HIT' : 'MISS'}`
  + ` · C3 ${C3_HIT ? 'HIT' : 'MISS'} · C4 measurement, no pass/fail`
  + ` · C5 ${C5_HIT ? 'HIT' : 'MISS'}`);
console.log('=== END unit-541sixthrow =======================================================');
