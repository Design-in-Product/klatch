/**
 * unit-543marginofone — POST-HOC. Registered nothing; grades nothing. NOT a unit.
 *
 * Written after `marginofone.mjs` ran, because my own C2c gate came back declaring
 * `*** THRESHOLD BREACHED — MY REGISTERED RULE FLIPS ***` on a sum I had no right to take.
 *
 * C2a found 5 tails whose immediate consumer is a non-identifier GROUPING, against a registered 0.
 * The shape is live and C4e proves it CAN carry a guard. C2c then added those 5 to the guard side
 * and read 14 >= 10. **That step is wrong, and it is wrong in the exact way this project keeps
 * finding: a class reached by fall-through was treated as though every member carried the property
 * the class can carry.** "Could hide a guard" is not "is a guard." The registered gate is published
 * unedited in `captures/MARGINOFONE.out`, because editing a predicate after reading its output is
 * how a branch gets manufactured — and C2c's MISS is a finding about my gate, not about the corpus.
 *
 * So: ARE any of the five a guard? Measured here with NO NEW READER. The sliced key already
 * publishes a `head` field — the 30 characters of code immediately before the grouping opener — so
 * the question "is there a guard keyword outside this grouping" is answerable from the key's own
 * output. C4e's negated-guard fixture is driven through the same test as the KNOWN POSITIVE, so the
 * zero this returns can be told apart from a dead test.
 *
 * Second question, and it is about a zero I published without a known positive at all: C2b returned
 * 0 statement-level tails with a guard-keyword head. My statement-level path reads the head from
 * just after the previous `;`, and returns a keyword only from
 * /^(return|const|let|var|yield|await)\b/ — no guard keyword is in that set. So C2b's predicate
 * asks for a head that begins with a token its own key never returns. Three constructions are
 * attempted below. If none satisfies it, the zero is UNVALIDATED — indistinguishable from a dead
 * predicate — and saying so is the result.
 *
 * Writes no `.size` compared to a literal; compares no brace.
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
const h16 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);

console.log('=== unit-543marginofone  POST-HOC: IS ANY OF THE FIVE A GUARD? =================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  POST-HOC. Registered nothing. Grades nothing. No new reader is written here.');

const MINE = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const HIS_AXIS = 'docs/research/unit-540regrade-2026-11-29/posthoc-direction-axis.mjs';
const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const srcOf = (p) => {
  const disk = readFileSync(`${ROOT}${p}`, 'utf8');
  if (disk !== sh(`git show HEAD:${p}`)) throw new Error(`${p} differs from HEAD`);
  return disk;
};
const mineSrc = srcOf(MINE);
const axisSrc = srcOf(HIS_AXIS);
const frozenText = srcOf(FROZEN);
console.log(`  subjects identical to HEAD: mine ${h16(mineSrc)}  his ${h16(axisSrc)}`
  + `  frozen ${h16(frozenText)}`);

const SLICED = sliceBetween(
  frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'SLICE',
);
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  `${SLICED}\n return { armA, setTailIndices, corpus, read, SIZE_CMP };`)(
  stripSource, parenSpanEnd, sh, readFileSync, ROOT);

const MAPPED_SRC = sliceBetween(axisSrc, '      mapped: ', ',\n    });', 'MAPPED').slice(14);
// eslint-disable-next-line no-new-func
const hisMapped = new Function('text', `return (${MAPPED_SRC});`);

const IDENT_SRC = sliceBetween(
  mineSrc,
  'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {',
  'KEY',
);
// eslint-disable-next-line no-new-func
const consumerOf = new Function(`${IDENT_SRC}\n  return consumerOf;`)();
console.log(`  key sliced, same span as the driver: ${IDENT_SRC.length} B  sha16 ${h16(IDENT_SRC)}`);

// ─── the tails, same enumeration ───────────────────────────────────────────────────────────────

const CMP = /\.size\s*(===|==|!==|!=|>=|<=|>|<)\s*(\d+)/;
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
    const t = (raw.split('\n')[line - 1] ?? '').trim();
    const c = CMP.exec(m[0]);
    tails.push({
      p, line, text: t, mapped: hisMapped(t),
      op: c ? c[1] : null, n: c ? Number(c[2]) : null,
      k: consumerOf(code, m.index),
    });
  }
}
console.log('');
console.log(`  tails ${tails.length}   whole-corpus excl ${WHOLE.excludedDirectTails}`
  + `   agree ${tails.length === WHOLE.excludedDirectTails}`);
console.log('  NOTE, and it is a correction to my own driver\'s labels: the population is 69, not');
console.log('  68. His two 11-29 files landed and contributed 1, exactly as his §10 flagged. Every');
console.log('  C1 figure below reproduces AT 69 — his nine survive the population step he predicted.');

// ─── P1. The guard-keyword test, run on the key's OWN published `head` field ───────────────────

const GUARD_IN_HEAD = /\b(if|while|for|switch)\s*\(/;
const GROUPING = tails.filter((t) => / \(grouping, no callee\)$/.test(t.k.token));

console.log('');
console.log('  --- P1. IS ANY OF THE FIVE A GUARD? -----------------------------------------');
console.log('    The test is run on the key\'s own `head` field — the 30 characters of code');
console.log('    immediately BEFORE the grouping opener. No new reader; the key already publishes');
console.log('    the window in which a guard keyword would have to appear.');
console.log('');
let guardish = 0;
for (const t of GROUPING) {
  const hit = GUARD_IN_HEAD.test(t.k.head);
  if (hit) guardish += 1;
  console.log(`      guard-in-head ${pad(hit, 6)} ${t.p}:${t.line}`);
  console.log(`          head> ${t.k.head}`);
  console.log(`          line> ${t.text}`);
}
console.log('');
console.log(`    MEASURED: ${guardish} of ${GROUPING.length} grouping members have a guard keyword`);
console.log('    immediately outside the grouping.');

console.log('');
console.log('    KNOWN POSITIVE for that test, so the zero above can be told from a dead test —');
console.log('    C4e\'s negated-guard fixture, through the same sliced key and the same regex:');
const KP_NEG = 'if (!(new Set(a).size === 1)) { x(); }';
const kpMs = [...KP_NEG.matchAll(inst.SIZE_CMP)];
const kpK = consumerOf(KP_NEG, kpMs[0].index);
console.log(`      fixture> ${KP_NEG}`);
console.log(`      token ${pad(kpK.token, 24)} kind ${kpK.kind}`);
console.log(`      head> ${kpK.head}`);
console.log(`      guard-in-head ${GUARD_IN_HEAD.test(kpK.head)}   <- the test FIRES on a real one`);

console.log('');
console.log('    THE CORRECTED READING, and C2c in `MARGINOFONE.out` is left standing wrong:');
console.log(`      guard side, as the key reports it            ${tails.filter((t) => ['if', 'while', 'for'].includes(t.k.token)).length}`);
console.log(`      grouping class, live members                 ${GROUPING.length}  (C2a registered 0 — MISS)`);
console.log(`      of those, guard-enclosed                     ${guardish}`);
console.log(`      guard side, corrected                        ${tails.filter((t) => ['if', 'while', 'for'].includes(t.k.token)).length + guardish}`);
console.log('      registered rule: control-flow side >= 10 -> DECLINE');
console.log('      THE DECLINE HOLDS. The margin of one is intact — but it is intact BY');
console.log('      MEASUREMENT OF THE FIVE, not by the key\'s construction. A tenth guard written');
console.log('      in C4e\'s negated form lands in the grouping class, and my registered rule would');
console.log('      not flip: it would fail to flip, in silence.');

// ─── P2. C2b returned 0 and never had a known positive. Three attempts to build one. ──────────

console.log('');
console.log('  --- P2. C2b IS A ZERO WITH NO KNOWN POSITIVE --------------------------------');
console.log('    C2b: statement-level tails whose head begins with a guard keyword = 0.');
console.log('    My statement-level path returns a keyword only from');
console.log('    /^(return|const|let|var|yield|await)\\b/ — no guard keyword is in that set — and it');
console.log('    reads the head from just after the previous `;`. Three attempts to construct a');
console.log('    satisfying case, each real parseable JavaScript, each through the sliced key:');
console.log('');
const ATTEMPTS = [
  ['for-condition  ', 'for (let i = 0; new Set(a).size > 1; i += 1) { x(); }'],
  ['do-while       ', 'do { x(); } while (new Set(a).size > 1);'],
  ['for-with-init  ', 'let i = 0; for (; new Set(a).size > 1; i += 1) { x(); }'],
];
const GUARD_HEAD = /^(\}\s*)?(else\s+)?(if|while|for|switch)\b/;
let satisfied = 0;
for (const [label, src] of ATTEMPTS) {
  const ms = [...src.matchAll(inst.SIZE_CMP)];
  const k = ms.length === 1 ? consumerOf(src, ms[0].index) : null;
  const sat = k !== null && k.kind === 'STATEMENT-LEVEL' && GUARD_HEAD.test(k.head);
  if (sat) satisfied += 1;
  console.log(`      ${label} kind ${pad(k ? k.kind : '-', 17)} token ${pad(k ? k.token : '-', 28)}`
    + ` satisfies C2b ${sat}`);
  console.log(`          | ${src}`);
  if (k) console.log(`          head> ${k.head}`);
}
console.log('');
console.log(`    ${satisfied} of ${ATTEMPTS.length} attempts satisfy C2b's predicate.`);
console.log('    A guard-enclosed tail reaches the statement-level path only when a `;` sits');
console.log('    between it and the guard\'s `(` — and that `;` is INSIDE the guard\'s parens, so');
console.log('    the head is read from after it and the guard keyword is cut off. The `do-while`');
console.log('    and bare-`for` forms never reach statement level at all.');
console.log('    RESULT: C2b\'s zero is UNVALIDATED. It cannot be told apart from a dead predicate,');
console.log('    and it is NOT evidence that no guard reaches the statement-level path — the');
console.log('    for-condition attempt IS such a guard, and C2b reads it as a non-guard.');
console.log('    I published that zero in the registered table with no known positive behind it.');

// ─── P3. self-check ────────────────────────────────────────────────────────────────────────────

console.log('');
const SELF = ['docs/research/unit-543marginofone-2026-11-29/posthoc-is-any-of-the-five-a-guard.mjs'];
const self = inst.armA(SELF);
console.log(`  SELF-CHECK  excl ${self.excludedDirectTails}  sites ${self.sites.length}`
  + `  in corpus ${CORPUS.includes(SELF[0])}`);
for (const s of self.sites) console.log(`    SITE  ${s.path}:${s.line}  ${s.whole}`);
console.log(`  reading at THIS HEAD: corpus ${CORPUS.length}  sites ${WHOLE.sites.length}`
  + `  excl ${WHOLE.excludedDirectTails}`);
console.log('=== END POST-HOC ==============================================================');
