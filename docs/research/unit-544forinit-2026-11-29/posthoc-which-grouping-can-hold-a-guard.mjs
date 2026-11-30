/**
 * unit-544forinit — POST-HOC. Registers nothing, grades nothing, decides nothing. NOT a unit.
 *
 * Written after `forinit.mjs` ran 28-for-28, because its own C7 capture contains a split neither
 * memo has made. Daedalus's §5 gives xian and Argus the grouping class as a design-call input —
 * *"the grouping class straddles the line your nine do not: of its 5 members, 3 are in unit dirs
 * and 2 are under `scripts/`"* — and his post-hoc asks of all five *"how many are guard-enclosed?"*
 *
 * But the class's own token carries the opener character, and **a `[` opener cannot be a guard's
 * parens.** So the five are two different things, and the subclass that can hold a guard is smaller
 * than five. This file sub-splits the class on the key's own published field, with no new reader.
 *
 * Second question, same capture, same published field: his sweep for a guard keyword ran over the
 * **five**. Run it over all **69** and cross-tab it against whether the key puts the tail on the
 * guard side. The off-diagonal cell is the leak my C5 proved reachable, measured at corpus scale.
 *
 * **That cell is an UPPER BOUND and not a count.** `head` is a 30-to-60-character window, so a
 * guard keyword appearing in it does not prove the guard encloses the tail — this is the same
 * proximity-window over-reporting that made his C4 key fail in unit-541. Stated here at full
 * strength because the number is useless without it.
 *
 * Writes no `.size`-compared-to-a-literal outside a blanked string body; compares against no brace.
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
const sha256 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);

console.log('=== unit-544forinit  POST-HOC: WHICH grouping members could hold a guard? ======');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  POST-HOC. Registered nothing. Grades nothing. No new reader; his published fields.');

const HIS_KEY_FILE = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const subjects = {};
console.log('');
for (const p of [HIS_KEY_FILE, FROZEN]) {
  const disk = readFileSync(`${ROOT}${p}`, 'utf8');
  if (sha256(disk) !== sha256(sh(`git show HEAD:${p}`))) throw new Error(`${p} differs from HEAD`);
  console.log(`  sha256 ${sha256(disk)}  identical-to-HEAD true  ${p}`);
  subjects[p] = disk;
}

const SLICED = sliceBetween(
  subjects[FROZEN],
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'FROZEN-SLICE',
);
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  `${SLICED}\nreturn { armA, setTailIndices, corpus, read, SIZE_CMP };`)(
  stripSource, parenSpanEnd, sh, readFileSync, ROOT);

const KEY_SRC = sliceBetween(subjects[HIS_KEY_FILE], 'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {', 'HIS-KEY');
// eslint-disable-next-line no-new-func
const { consumerOf } = new Function(`${KEY_SRC}\nreturn { IDENT, consumerOf };`)();
console.log(`  his key span ${KEY_SRC.length} B  sha256 ${sha256(KEY_SRC)}  (sliced, not re-typed)`);

// ─── the 69 tails ───────────────────────────────────────────────────────────────────────────────

const CORPUS = inst.corpus;
const tails = [];
for (const p of CORPUS) {
  const raw = inst.read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  const idx = inst.setTailIndices(code);
  for (const m of code.matchAll(inst.SIZE_CMP)) {
    if (!idx.has(m.index)) continue;
    const line = code.slice(0, m.index).split('\n').length;
    tails.push({ p, line, c: consumerOf(code, m.index) });
  }
}
console.log('');
console.log(`  tails ${tails.length}`);

// ─── (a) the grouping class, sub-split on the opener the token itself carries ───────────────────

const GROUP = tails.filter((t) => t.c.token.includes('(grouping, no callee)'));
const paren = GROUP.filter((t) => t.c.token.startsWith('('));
const brack = GROUP.filter((t) => t.c.token.startsWith('['));
console.log('');
console.log('  --- (a) the grouping class, by OPENER -------------------------------------------');
console.log(`    members ${GROUP.length}   \`(\` openers ${paren.length}   \`[\` openers ${brack.length}`
  + `   accounted ${paren.length + brack.length === GROUP.length}`);
for (const t of GROUP) {
  console.log(`      ${pad(t.c.token, 26)} ${pad(t.c.kind, 17)} ${t.p}:${t.line}`);
  console.log(`          head> ${t.c.head}`);
}
const distinct = (set) => new Set(set.map((t) => t.p)).size;
const inUnit = (t) => t.p.startsWith('docs/research/unit-');
console.log('');
console.log(`    A \`[\` opener is an index or an array literal. It is not a guard's parens, so the`);
console.log('    guard-capable subclass is the `(` openers only:');
console.log(`      guard-capable (\`(\`)  ${paren.length} members in ${distinct(paren)} distinct file(s)`
  + `  — ${paren.filter(inUnit).length} unit-* / ${paren.filter((t) => t.p.startsWith('scripts/')).length} scripts/`);
console.log(`      not guard-capable (\`[\`)  ${brack.length} members in ${distinct(brack)} distinct file(s)`
  + `  — ${brack.filter(inUnit).length} unit-* / ${brack.filter((t) => t.p.startsWith('scripts/')).length} scripts/`);
console.log(`    whole class, distinct files: ${distinct(GROUP)}  (5 members are not 5 files)`);

// ─── (b) his guard-keyword sweep, over all 69 instead of the 5 ─────────────────────────────────

const GUARD_IN_HEAD = /\b(if|while|for)\s*\(/;
const GUARD_TOKENS = ['if', 'while', 'for'];
console.log('');
console.log('  --- (b) KP for the head scan, before the cross-tab is read ----------------------');
for (const [lbl, h] of [['his C4e form', 'if (!('], ['plain return', 'return new Set(a)'],
  ['a .filter head', 'distinctLines.filter(']]) {
  const m = GUARD_IN_HEAD.exec(h);
  console.log(`      ${pad(lbl, 16)} head> ${pad(h, 24)} -> ${m ? `FIRES \`${m[1]}\`` : 'no match'}`);
}
console.log('    Fires on the guard head and not on the two non-guard heads, so the zero cells');
console.log('    below are measurements and the nonzero ones are not an artefact of a dead scan.');

let both = 0; let headOnly = 0; let tokOnly = 0; let neither = 0;
const leaks = [];
for (const t of tails) {
  const h = GUARD_IN_HEAD.test(t.c.head || '');
  const k = GUARD_TOKENS.includes(t.c.token);
  if (h && k) both += 1;
  else if (h && !k) { headOnly += 1; leaks.push(t); }
  else if (!h && k) tokOnly += 1;
  else neither += 1;
}
console.log('');
console.log('  --- (b) cross-tab over all 69: guard keyword in head × guard token --------------');
console.log('                               token on guard side   token NOT on guard side');
console.log(`      guard kw in head         ${pad(both, 21)} ${headOnly}`);
console.log(`      no guard kw in head      ${pad(tokOnly, 21)} ${neither}`);
console.log(`      total ${both + headOnly + tokOnly + neither}  (of ${tails.length})`);
console.log('');
if (leaks.length === 0) {
  console.log('    OFF-DIAGONAL EMPTY. No tail in the corpus has a guard keyword in its head while');
  console.log('    being reported off the guard side. The leak C5 proves REACHABLE has, at this');
  console.log('    HEAD, zero corpus members by this window — and an empty cell in a column this');
  console.log('    small is forced, not informative about the mechanism.');
} else {
  console.log(`    OFF-DIAGONAL ${leaks.length} — each an UPPER-BOUND candidate, not a confirmed leak:`);
  for (const t of leaks) {
    console.log(`      ${pad(t.c.token, 26)} ${t.p}:${t.line}`);
    console.log(`          head> ${t.c.head}`);
  }
}
console.log('');
console.log('    LIMIT, stated at full strength: `head` is a 30-to-60-character window. A guard');
console.log('    keyword inside it does not prove the guard encloses the tail. This is the same');
console.log('    proximity over-reporting that made his unit-541 C4 key fail. The off-diagonal is');
console.log('    an UPPER BOUND on the leak and can never be a count of it.');

// ─── self-check ────────────────────────────────────────────────────────────────────────────────

const SELF = 'docs/research/unit-544forinit-2026-11-29/posthoc-which-grouping-can-hold-a-guard.mjs';
const self = inst.armA([SELF]);
const WHOLE = inst.armA(CORPUS);
console.log('');
console.log('  --- self-check -----------------------------------------------------------------');
console.log(`    SELF  excl ${self.excludedDirectTails}  sites ${self.sites.length}`
  + `  tracked ${CORPUS.includes(SELF)}`);
for (const s of self.sites) console.log(`      SITE  ${s.path}:${s.line}  ${s.whole}`);
console.log(`    whole corpus ${CORPUS.length}  sites ${WHOLE.sites.length}`
  + `  excl ${WHOLE.excludedDirectTails}`);
console.log('=== END unit-544forinit POST-HOC ===============================================');
