/**
 * unit-545curedkey — POST-HOC. Registered nothing; grades nothing. Written after `curedkey.mjs`
 * ran, because its COST line came back at **17 of 69** and I had registered no cell for it.
 *
 * `curedkey.mjs` predicted, and measured, that the cure moves NOTHING on the guard side: 9 before,
 * 9 after, set equality both directions, 0 gained. That prediction was about the GUARD SIDE and it
 * held. But the same run reported, unregistered, that the cure changes the *immediate-consumer
 * label* of **17 of 69** tails — a quarter of the published raw tally — and printed only the first
 * twelve. A cure's measured price is not a caveat on the cure; it is a second result, and I did not
 * predict it.
 *
 * `curedkey.mjs` IS NOT EDITED. Its capture is published with its own MISS and its own truncated
 * list. Widening a list in a driver whose output has already been read is how a report gets tuned
 * after the fact, so the widening happens here, in a file that grades nothing.
 *
 * THE QUESTION THIS FILE EXISTS TO SETTLE: of the 17, how many are the cure FIXING a label I
 * ALREADY CONCEDED WAS FALSE, and how many are the cure LOSING information the uncured key had?
 * Those are opposite signs and the COST line adds them together.
 *
 * On 11-29 STOP I conceded, on my own bytes, that my `=> (arrow body)` label is false on
 * `probe-round328-…:393`: the uncured key tests `head.includes('=>')` BEFORE the keyword regex, so
 * an inner `on.map((e) => e.re)` anywhere in the statement head beats a `return` that really is the
 * head. The cured key tests the keyword FIRST. So every `=> (arrow body)` → keyword relabelling in
 * that list of 17 is a conceded defect being cured, not a price being paid.
 *
 * brace-slicer-deliberate: same mechanism and same reason as `curedkey.mjs` — the chain walk treats
 * an unmatched `{` as the enclosing block, which is what keeps a guard's BODY from counting as its
 * ENCLOSURE. It slices no declaration body, so `bodyOf`/`declBodies` cannot stand in for it.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const sha256 = (s) => createHash('sha256').update(s).digest('hex');
const occ = (hay, needle) => hay.split(needle).length - 1;
const pad = (s, n) => String(s).padEnd(n, ' ');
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

console.log('=== unit-545curedkey  POST-HOC: WHAT DOES THE CURE COST? =======================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  POST-HOC. Registered nothing. Grades nothing. `curedkey.mjs` is NOT edited.');

// ─── both keys, each SLICED from its own committed file. Neither is re-typed here. ─────────────

const MINE = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const CURE = 'docs/research/unit-545curedkey-2026-11-30/curedkey.mjs';
for (const p of [MINE, CURE]) {
  const w = readFileSync(`${ROOT}${p}`, 'utf8');
  const h = sh(`git show HEAD:${p}`);
  console.log(`  subject ${sha256(w).slice(0, 16)}  ${w === h ? 'identical to HEAD' : '*** DIFFERS'
    + ' FROM HEAD — nothing here would be attributable ***'}  ${p}`);
  if (w !== h) throw new Error(`${p} differs from HEAD`);
}

const mineText = readFileSync(`${ROOT}${MINE}`, 'utf8');
const OLD_SRC = sliceBetween(mineText, 'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {', 'OLD');
// eslint-disable-next-line no-new-func
const OLD = new Function(`${OLD_SRC}\nreturn { consumerOf, IDENT };`)();
console.log(`  uncured key  ${Buffer.byteLength(OLD_SRC)} B  ${sha256(OLD_SRC).slice(0, 16)}`
  + '  (sliced, not re-typed)');

const cureText = readFileSync(`${ROOT}${CURE}`, 'utf8');
const NEW_SRC = sliceBetween(cureText, "const GUARD_TOKENS = ['if', 'while', 'for'];",
  '// ─── C2 / C3', 'NEW');
// eslint-disable-next-line no-new-func
const NEW = new Function('OLD', `${NEW_SRC}\nreturn { chainOf, GUARD_TOKENS };`)(OLD);
console.log(`  cured key    ${Buffer.byteLength(NEW_SRC)} B  ${sha256(NEW_SRC).slice(0, 16)}`
  + '  (sliced out of the file committed one commit ago, not re-typed)');

// ─── known positives BEFORE any zero below is read ─────────────────────────────────────────────

const KP = [
  ['uncured fires', 'if (new Set(a).size > 1) { x(); }', (c, i) => OLD.consumerOf(c, i).token === 'if'],
  ['cured fires', 'if (!(new Set(a).size === 1)) { x(); }', (c, i) => NEW.chainOf(c, i).guard === true],
  ['cured declines', 'log(new Set(a).size > 1);', (c, i) => NEW.chainOf(c, i).guard === false],
  ['arrow-before-keyword is the uncured defect',
    'return on.map((e) => e.re).length > 0 && new Set(a).size > 1;',
    (c, i) => OLD.consumerOf(c, i).token === '=> (arrow body)' && NEW.chainOf(c, i).token === 'return'],
];
console.log('');
console.log('  --- KNOWN POSITIVES, read before any count below ----------------------------');
let kpOk = 0;
for (const [label, src, test] of KP) {
  const code = stripSource(src, true);
  const SIZE_CMP = /\.size\s*(?:===|==|!==|!=|>=|<=|>|<)\s*\d+/g;
  const [m] = [...code.matchAll(SIZE_CMP)];
  const fired = m !== undefined && test(code, m.index);
  if (fired) kpOk += 1;
  console.log(`    ${fired ? 'FIRES   ' : '*** DEAD'}  ${pad(label, 42)} | ${src}`);
}
console.log(`    ${kpOk} of ${KP.length} known positives fire. A classification built on a dead`);
console.log('    reader would partition the 17 into buckets that mean nothing.');

// ─── the 69 tails, both keys ───────────────────────────────────────────────────────────────────

const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const frozenText = readFileSync(`${ROOT}${FROZEN}`, 'utf8');
if (frozenText !== sh(`git show HEAD:${FROZEN}`)) throw new Error('frozen reader differs from HEAD');
const SLICED = sliceBetween(frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];", '// ─── Arm B ', 'SLICE');
const RETURN = `
  return { armA, keyIndirect, bindingOf, setTailIndices, receiverSpan, corpus, read,
           CODE_EXT, NEEDLE, SIZE_CMP, direction, lineOf, parenSpanEnd };
`;
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  SLICED + RETURN)(stripSource, parenSpanEnd, sh, readFileSync, ROOT);

const CORPUS = inst.corpus;
const WHOLE = inst.armA(CORPUS);
const rows = [];
for (const p of CORPUS) {
  const raw = inst.read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  const idx = inst.setTailIndices(code);
  for (const m of code.matchAll(inst.SIZE_CMP)) {
    if (!idx.has(m.index)) continue;
    const line = code.slice(0, m.index).split('\n').length;
    rows.push({
      p, line, text: (raw.split('\n')[line - 1] ?? '').trim(),
      o: OLD.consumerOf(code, m.index), c: NEW.chainOf(code, m.index),
    });
  }
}
console.log('');
console.log(`  tails ${rows.length}   whole-corpus excl ${WHOLE.excludedDirectTails}`
  + `   agree ${rows.length === WHOLE.excludedDirectTails}`);

// ─── the classification, on the sign of the change, with every member printed ─────────────────

const KWS = ['return', 'const', 'let', 'var', 'yield', 'await'];
const classify = (r) => {
  if (r.o.token === r.c.token) return 'UNCHANGED';
  // the conceded defect: uncured said arrow body, cured reads the keyword that really heads it
  if (r.o.token === '=> (arrow body)' && KWS.includes(r.c.token)) return 'CURES-CONCEDED-ARROW';
  if (r.o.token === '=> (arrow body)' && r.c.token === '(statement, no head keyword)') return 'LOSES-ARROW-LABEL';
  if (KWS.includes(r.o.token) && r.c.token === '(statement, no head keyword)') return 'LOSES-KEYWORD';
  if (r.o.kind !== 'STATEMENT-LEVEL' && r.c.kind === 'STATEMENT-LEVEL') return 'LOSES-ENCLOSURE';
  if (r.o.kind === 'STATEMENT-LEVEL' && r.c.kind !== 'STATEMENT-LEVEL') return 'GAINS-ENCLOSURE';
  return 'OTHER';
};
const tally = new Map();
for (const r of rows) {
  const k = classify(r);
  tally.set(k, (tally.get(k) || 0) + 1);
}
console.log('');
console.log('  --- ALL 69, CLASSIFIED ON THE SIGN OF THE CHANGE ----------------------------');
for (const [k, v] of [...tally.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`      ${pad(v, 3)} ${k}`);
}
const changed = rows.filter((r) => classify(r) !== 'UNCHANGED');
console.log(`    changed ${changed.length}   unchanged ${rows.length - changed.length}`
  + `   total ${rows.length}   accounted ${changed.length + (rows.length - changed.length) === rows.length}`);

console.log('');
console.log('  --- EVERY CHANGED MEMBER, no truncation --------------------------------------');
for (const r of changed) {
  console.log(`      ${pad(classify(r), 22)} ${r.p}:${r.line}`);
  console.log(`          ${pad(r.o.token, 28)} -> ${r.c.token}`);
  console.log(`          | ${r.text.slice(0, 120)}`);
}

// ─── the three questions the sign split answers ────────────────────────────────────────────────

const cures = tally.get('CURES-CONCEDED-ARROW') || 0;
const loses = (tally.get('LOSES-KEYWORD') || 0) + (tally.get('LOSES-ARROW-LABEL') || 0)
  + (tally.get('LOSES-ENCLOSURE') || 0);
const gains = tally.get('GAINS-ENCLOSURE') || 0;
const other = tally.get('OTHER') || 0;
console.log('');
console.log('  --- THE SIGN SPLIT ----------------------------------------------------------');
console.log(`    cures a label I ALREADY CONCEDED was false : ${cures}`);
console.log(`    LOSES information the uncured key had      : ${loses}`);
console.log(`    gains an enclosure the uncured key missed  : ${gains}`);
console.log(`    unclassified                               : ${other}`);
console.log('    The COST line in `curedkey.mjs` adds these together and therefore overstates');
console.log('    the price by every member of the first row. It is published as it ran.');

// ─── and the one thing the loss could cost that matters: can it hide a guard? ──────────────────

const lost = rows.filter((r) => ['LOSES-KEYWORD', 'LOSES-ARROW-LABEL', 'LOSES-ENCLOSURE']
  .includes(classify(r)));
const lostGuard = lost.filter((r) => r.c.guard);
const oldGuardIds = rows.filter((r) => NEW.GUARD_TOKENS.includes(r.o.token)).map((r) => `${r.p}:${r.line}`);
const newGuardIds = rows.filter((r) => r.c.guard).map((r) => `${r.p}:${r.line}`);
console.log('');
console.log('  --- DOES ANY LOSS COST A GUARD? ---------------------------------------------');
console.log(`    members in the LOSES-* classes            : ${lost.length}`);
console.log(`    of those, cured key still answers guard   : ${lostGuard.length}`);
console.log(`    uncured guard side ${oldGuardIds.length}   cured guard side ${newGuardIds.length}`);
console.log('    A relabelling that loses a `const` cannot hide a guard, because `const` is not');
console.log('    on the guard side under either key. The loss is a loss of PRECISION in the raw');
console.log('    tally and not of REACH on the question the key was built to answer. That is');
console.log('    measured on the two guard-side figures above and not argued from the shape.');

// ─── the grouping class under the cure, which curedkey.mjs only measured under the OLD key ────

const oldGrouping = rows.filter((r) => r.o.token.includes('(grouping, no callee)'));
const newGrouping = rows.filter((r) => r.c.token.includes('(grouping, no callee)'));
console.log('');
console.log('  --- THE GROUPING CLASS, BOTH KEYS -------------------------------------------');
console.log(`    under the UNCURED key : ${oldGrouping.length}   under the CURED key : `
  + `${newGrouping.length}`);
for (const r of oldGrouping) {
  const stillGrouping = r.c.token.includes('(grouping, no callee)');
  console.log(`      ${r.o.token.slice(0, 1)}  ${pad(`${r.p}:${r.line}`, 60)} still grouping `
    + `${pad(stillGrouping, 6)} cured guard ${r.c.guard}`);
}
console.log('    `curedkey.mjs` C4e measured this class under the UNCURED key, which is the right');
console.log('    key for grading HIS §6 — his claim is about my published field. The cured figure');
console.log('    is reported here because the class is not invariant across the cure and a reader');
console.log('    who meets 5 in one capture and a different number in the next deserves both.');

// ─── self-check ────────────────────────────────────────────────────────────────────────────────

const SELF = 'docs/research/unit-545curedkey-2026-11-30/posthoc-what-the-cure-costs.mjs';
const r = inst.armA([SELF]);
console.log('');
console.log(`  SELF-CHECK  excl ${r.excludedDirectTails}  sites ${r.sites.length}  in corpus `
  + `${CORPUS.includes(SELF)}`);
for (const s of r.sites) console.log(`    SITE  ${s.path}:${s.line}  ${s.whole}`);
console.log(`  reading at THIS HEAD: corpus ${CORPUS.length}  sites ${WHOLE.sites.length}`
  + `  excl ${WHOLE.excludedDirectTails}`);
console.log('=== END POST-HOC ===============================================================');
