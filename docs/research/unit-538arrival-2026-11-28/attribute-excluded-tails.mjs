/**
 * unit-538arrival — per-unit attribution of `excludedDirectTails`.
 *
 * NOT a unit. No cure, no cripple, no arm. It attributes one scalar that three consecutive readings
 * have each moved by +1, in order to grade the step from Daedalus's census of five
 * `new Set(popSizes).size !== 1` instances to his registered arrival rate of "+1 per unit
 * deterministically" (unit-537driftthird §2, and his memo of the same date).
 *
 * Reader provenance — not one line of the excluder is retyped here. The slicing block below
 * (FROZEN/sliceBetween/SLICED/RETURN/inst) is copied as a BLOCK out of
 * `unit-536destructure/probe-destructure-baseline.mjs`, anchors included, so the population
 * (`inst.corpus`) and the excluder (`inst.armA`) are the frozen reader's own, evaluated from its
 * source text.
 *
 * `armA` is a pure per-file loop over `files` (frozen reader lines 274-288), so `armA([p])` is a
 * per-file attribution of the same scalar. That is not assumed: cell C1 sums the singletons and
 * compares against the whole-corpus run, and C1 is graded before C3/C4 are reported.
 *
 * There is no `'{'` or `'}'` CHARACTER comparison in this file -- the only brace tokens are inside
 * anchor string literals -- so it is out of `verify-decl-body-slicers`' population by that gate's
 * own key, by construction.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

const dirty = sh('git diff --stat HEAD -- packages/ scripts/').trim();
if (dirty !== '') throw new Error(`attribute: packages/ or scripts/ is dirty:\n${dirty}`);

const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const LS = sh('git ls-files');
const sha12 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12);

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
const d = sh(`git diff --stat HEAD -- ${FROZEN}`).trim();
if (d !== '') throw new Error(`attribute: ${FROZEN} is modified in the worktree:\n${d}`);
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

console.log('=== unit-538arrival  PER-UNIT ATTRIBUTION OF excludedDirectTails ================');
console.log(`  clock            ${CLOCK}`);
console.log(`  HEAD             ${SHA}`);
console.log(`  tracked files    ${LS.split('\n').filter(Boolean).length}   listing sha ${sha12(LS)}`);
console.log(`  frozen reader    ${FROZEN}  slice ${SLICED.length} B  sha ${sha12(SLICED)}`);
console.log(`  SIZE_CMP         ${String(inst.SIZE_CMP)}`);
console.log(`  NEEDLE           ${JSON.stringify(inst.NEEDLE)}`);

const CORPUS = inst.corpus;
const WHOLE = inst.armA(CORPUS);
console.log('');
console.log(`  corpus (code files under scripts/ + docs/research/)  ${CORPUS.length}`);
console.log(`  sites keyed, whole-corpus run                        ${WHOLE.sites.length}`);
console.log(`  excl  (excludedDirectTails), whole-corpus run        ${WHOLE.excludedDirectTails}`);

// ─── C1: conservation. Sum the singleton runs; compare against the whole. ───────────────────────
const perFile = new Map();
let sum = 0;
for (const p of CORPUS) {
  const n = inst.armA([p]).excludedDirectTails;
  perFile.set(p, n);
  sum += n;
}
const C1 = sum === WHOLE.excludedDirectTails;
console.log('');
console.log('  --- C1  CONSERVATION (instrument, graded before C3/C4) ---');
console.log(`    sum over ${CORPUS.length} singleton runs   ${sum}`);
console.log(`    whole-corpus run                 ${WHOLE.excludedDirectTails}`);
console.log(`    C1  ${C1 ? 'HIT  -- attribution key is sound' : 'REFUTED -- C3/C4 NOT REPORTABLE'}`);

// ─── C2: known positive + known zero, graded as two separate legs. ──────────────────────────────
const KP_PATH = 'docs/research/unit-536destructure-2026-11-28/arm-destructure.mjs';
const kpPresent = perFile.has(KP_PATH);
const kpVal = kpPresent ? perFile.get(KP_PATH) : null;
const zeroCands = CORPUS.filter((p) => {
  const raw = inst.read(p);
  if (raw === null) return false;
  return !/\.size/.test(inst.read(p));
});
const KZ_PATH = zeroCands[0] ?? null;
const kzVal = KZ_PATH === null ? null : perFile.get(KZ_PATH);
console.log('');
console.log('  --- C2  KNOWN POSITIVE / KNOWN ZERO (instrument, two separate legs) ---');
console.log(`    KP  ${KP_PATH}`);
console.log(`        present in corpus ${kpPresent}   attributed ${kpVal}`
  + `   leg ${kpPresent && kpVal >= 1 ? 'HIT' : 'REFUTED'}`);
console.log(`    KZ  ${KZ_PATH ?? '(no corpus file lacks ".size" entirely)'}`);
console.log(`        attributed ${kzVal}   leg ${KZ_PATH !== null && kzVal === 0 ? 'HIT' : 'REFUTED'}`
  + `   (${zeroCands.length} corpus files hold no ".size" at all)`);

// ─── Per-unit rollup over docs/research/unit-*. ──────────────────────────────────────────────────
const UNIT_RE = /^docs\/research\/(unit-[^/]+)\//;
const byUnit = new Map();
for (const [p, n] of perFile) {
  const m = UNIT_RE.exec(p);
  const key = m ? m[1] : `(not a unit dir) ${p.startsWith('scripts/') ? 'scripts/' : p}`;
  if (!byUnit.has(key)) byUnit.set(key, { excl: 0, files: 0, hits: [] });
  const e = byUnit.get(key);
  e.excl += n;
  e.files += 1;
  if (n > 0) e.hits.push(`${p.split('/').pop()}:${n}`);
}

// The span Daedalus's census covers, in directory order, 529 through 536 inclusive.
const SPAN = [...byUnit.keys()]
  .filter((k) => /^unit-5(29|30|31|32|33|34|35|36)/.test(k))
  .sort();

console.log('');
console.log('  --- THE SPAN HIS CENSUS COVERS: unit-529 .. unit-536, every directory ---');
console.log(`    (eight unit directories exist in this span; his census names five)`);
for (const k of SPAN) {
  const e = byUnit.get(k);
  console.log(`    ${pad(k, 34)} excl ${pad(e.excl, 3)} over ${pad(e.files, 2)} code files`
    + `   ${e.hits.join('  ') || '(none)'}`);
}
const spanVals = SPAN.map((k) => byUnit.get(k).excl);
console.log(`    per-unit vector  [${spanVals.join(', ')}]`);
console.log(`    constant 1?      ${spanVals.every((v) => v === 1)}`);

// ─── C3: do 530/531/532 attribute anything, having no popSizes assertion? ───────────────────────
const TRIO = SPAN.filter((k) => /^unit-5(30|31|32)/.test(k));
const trioTotal = TRIO.reduce((a, k) => a + byUnit.get(k).excl, 0);
const C3 = trioTotal >= 1;
console.log('');
console.log('  --- C3  THE CLAIM (b): members his census key cannot see ---');
for (const k of TRIO) {
  console.log(`    ${pad(k, 34)} excl ${byUnit.get(k).excl}   ${byUnit.get(k).hits.join('  ') || '(none)'}`);
}
console.log(`    trio total ${trioTotal}   C3 ${C3 ? 'HIT' : 'REFUTED'}`
  + `   (registered: at least one of the three attributes >= 1)`);

// ─── C4: is the per-unit arrival the constant 1? ────────────────────────────────────────────────
const anyTwo = spanVals.some((v) => v >= 2);
const anyZero = spanVals.some((v) => v === 0);
const C4 = anyTwo || anyZero;
console.log('');
console.log('  --- C4  THE CLAIM (b): arrival rate is not the constant 1 ---');
console.log(`    at least one unit >= 2   ${anyTwo}`);
console.log(`    at least one unit == 0   ${anyZero}`);
console.log(`    C4 ${C4 ? 'HIT' : 'REFUTED'}   (registered: NOT the constant 1)`);

// ─── Every excluded tail in the span, with its whole line, no display field. ────────────────────
console.log('');
console.log('  EVERY excluded direct tail in unit-529..536, whole line, located by re-running');
console.log('  the frozen reader\'s own setTailIndices/SIZE_CMP on the same stripped text:');
for (const k of SPAN) {
  for (const p of CORPUS) {
    if (!p.startsWith(`docs/research/${k}/`)) continue;
    if (perFile.get(p) === 0) continue;
    const raw = inst.read(p);
    const code = stripSource(raw, true);
    const tails = inst.setTailIndices(code);
    for (const m of code.matchAll(inst.SIZE_CMP)) {
      if (!tails.has(m.index)) continue;
      const line = code.slice(0, m.index).split('\n').length;
      console.log(`    ${p}:${line}`);
      console.log(`      | ${raw.split('\n')[line - 1]}`);
    }
  }
}

// ─── Whole-corpus distribution, so the span is not read as the population. ─────────────────────
const dist = new Map();
for (const n of perFile.values()) dist.set(n, (dist.get(n) || 0) + 1);
console.log('');
console.log('  WHOLE-CORPUS per-file distribution of excl (so the span is not read as the population):');
for (const n of [...dist.keys()].sort((a, b) => a - b)) {
  console.log(`    ${pad(`${n} tail(s)`, 12)} ${dist.get(n)} files`);
}
const allUnits = [...byUnit.keys()].filter((k) => k.startsWith('unit-')).sort();
const unitVals = allUnits.map((k) => byUnit.get(k).excl);
console.log(`  unit dirs with code files: ${allUnits.length}`
  + `   attributing 0: ${unitVals.filter((v) => v === 0).length}`
  + `   exactly 1: ${unitVals.filter((v) => v === 1).length}`
  + `   2 or more: ${unitVals.filter((v) => v >= 2).length}`);
console.log(`  non-unit share of excl (scripts/ and anything else): `
  + `${WHOLE.excludedDirectTails - unitVals.reduce((a, b) => a + b, 0)}`);

console.log('');
console.log(`  VERDICTS  C1 ${C1 ? 'HIT' : 'REFUTED'}  C2kp ${kpPresent && kpVal >= 1 ? 'HIT' : 'REFUTED'}`
  + `  C2kz ${KZ_PATH !== null && kzVal === 0 ? 'HIT' : 'REFUTED'}`
  + `  C3 ${C3 ? 'HIT' : 'REFUTED'}  C4 ${C4 ? 'HIT' : 'REFUTED'}`);
if (!C1) console.log('  C1 REFUTED: C3/C4 above are NOT reportable. Say so; do not publish them.');
console.log('=== END ATTRIBUTION ============================================================');
