/**
 * unit-546bracelessbody — POST-HOC. NOT A UNIT, NOT REGISTERED, and labelled so on every claim.
 *
 * Two things the registered cells of `bracelessbody.mjs` imply but do not state:
 *
 * (A) `guardFromStmt` is not a path that sometimes over-fires. It is a path on which EVERY `true`
 *     it can return is wrong under the file's own definition of guard-enclosure. Read off the
 *     sliced branch literals: `stmtHead` is non-null only when `chain.length === 0`, so
 *     `guardFromStmt === true` IMPLIES the chain is empty, which means no unmatched opener precedes
 *     the tail, which means the tail is inside no parens at all — and therefore not inside a
 *     guard's parens. This is derived from the branch literals, not from a sample
 *     (`[[feedback_derive_the_verdict_predicate_from_the_branch_literals]]`), and the four fixtures
 *     of C2c are its known positives. A1 demonstrates it by brute force rather than asserting it:
 *     every fixture in a grid is checked for `via === 'statement-head' && chain.length > 0`, which
 *     the derivation says is unsatisfiable.
 *
 * (B) The brace ambiguity he named in his §7/§8 — an object-literal `{` that his chain walk cannot
 *     tell from a block `{` — reaches the GUARD VERDICT and not only the raw label. His §7 says the
 *     cure's price is "precision in the raw tally, not reach on the question the key answers." B1
 *     tests a tail genuinely inside a guard's own parens, wrapped in an object literal. If the
 *     verdict is `false` there, that sentence is false: the object-literal brace is a FALSE
 *     NEGATIVE channel on the guard question itself, which is the direction that could move the
 *     margin of one — upward, where neither key can see it.
 *
 * Both keys are SLICED, not re-typed, by the same anchors `bracelessbody.mjs` uses.
 * Nothing here is registered. Every figure below is post-hoc and says so.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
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

console.log('=== unit-546bracelessbody POST-HOC — not a unit, not registered ==================');
console.log(`  clock  ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`
  + `    HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);

const UNCURED_F = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const CURED_F = 'docs/research/unit-545curedkey-2026-11-30/curedkey.mjs';
const FROZEN_F = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
for (const f of [UNCURED_F, CURED_F, FROZEN_F]) {
  const w = readFileSync(`${ROOT}${f}`, 'utf8');
  if (w !== sh(`git show HEAD:${f}`)) throw new Error(`${f} differs from HEAD`);
}
const UNCURED_SRC = sliceBetween(readFileSync(`${ROOT}${UNCURED_F}`, 'utf8'),
  'const IDENT = /[A-Za-z0-9_$.]/;', 'const report = (label, set) => {', 'UNCURED');
const CURED_SRC = sliceBetween(readFileSync(`${ROOT}${CURED_F}`, 'utf8'),
  "const GUARD_TOKENS = ['if', 'while', 'for'];", '// ─── C2 / C3: the twelve fixtures', 'CURED');
console.log(`  uncured span ${Buffer.byteLength(UNCURED_SRC)} B ${sha256(UNCURED_SRC).slice(0, 16)}`
  + `   cured span ${Buffer.byteLength(CURED_SRC)} B ${sha256(CURED_SRC).slice(0, 16)}`);

// eslint-disable-next-line no-new-func
const OLD = new Function(`${UNCURED_SRC}\nreturn { consumerOf, IDENT };`)();
// eslint-disable-next-line no-new-func
const NEW = new Function('OLD', `${CURED_SRC}\nreturn { chainOf, GUARD_TOKENS };`)(OLD);

const SLICED = sliceBetween(readFileSync(`${ROOT}${FROZEN_F}`, 'utf8'),
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];", '// ─── Arm B ', 'SLICE');
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  `${SLICED}\nreturn { armA, setTailIndices, corpus, read, SIZE_CMP };`)(
  stripSource, parenSpanEnd, sh, readFileSync, ROOT);

const grade = (src) => {
  const code = stripSource(src, true);
  const idx = inst.setTailIndices(code);
  const [m] = [...code.matchAll(inst.SIZE_CMP)];
  if (m === undefined || !idx.has(m.index)) return null;
  return { o: OLD.consumerOf(code, m.index), c: NEW.chainOf(code, m.index) };
};

// ─── A1: the derivation, demonstrated by brute force over a grid ───────────────────────────────

console.log('');
console.log('  === A1 (POST-HOC) — `via statement-head` with a NON-EMPTY chain: unsatisfiable? ===');
console.log('  DERIVED from the sliced branch literals, then demonstrated: `stmtHead` is assigned');
console.log('  only when `chain.length === 0`, so a statement-head guard verdict can never describe');
console.log('  a tail that is inside ANY parens, let alone a guard\'s. Every `true` this path can');
console.log('  return is therefore wrong under the file\'s own definition of guard-enclosure.');

const HEADS = ['if (p)', 'while (p)', 'for (const x of a)', 'if (p) return', 'else', 'do',
  'switch (p)', 'case 1:', 'const n =', 'let n =', 'n =', 'return'];
const BODIES = ['new Set(a).size > 1', 'log(new Set(a).size > 1)', 'f(g(new Set(a).size > 1))',
  'arr[new Set(a).size > 1]'];
let cells = 0;
let unsat = 0;
let stmtTrue = 0;
let stmtTrueEmptyChain = 0;
const stmtTrueRows = [];
for (const h of HEADS) {
  for (const b of BODIES) {
    const src = `function f() { ${h} ${b}; }`;
    const g = grade(src);
    if (g === null) continue;
    cells += 1;
    if (!(g.c.via === 'statement-head' && g.c.chain.length > 0)) unsat += 1;
    if (g.c.via === 'statement-head') {
      stmtTrue += 1;
      if (g.c.chain.length === 0) stmtTrueEmptyChain += 1;
      stmtTrueRows.push(`${pad(h, 20)} ${pad(b, 26)} chain ${g.c.chain.length}  guard ${g.c.guard}`);
    }
  }
}
console.log('');
console.log(`    A1  grid cells admitted by setTailIndices                 : ${cells}`);
console.log(`    A1  cells WITHOUT (via statement-head AND chain non-empty): ${unsat} of ${cells}`);
console.log(`    A1  cells reaching via statement-head                     : ${stmtTrue}`);
console.log(`    A1  of those, chain EMPTY                                 : ${stmtTrueEmptyChain}`
  + ` of ${stmtTrue}`);
console.log('        Every statement-head guard verdict in the grid sits on an EMPTY chain, which');
console.log('        is the derivation\'s prediction and not a sample fact. The rows:');
for (const r of stmtTrueRows) console.log(`          ${r}`);

// ─── B1: the object-literal brace, on the guard question itself ────────────────────────────────

console.log('');
console.log('  === B1 (POST-HOC) — his object-literal `{` reaches the GUARD VERDICT, not just the label ===');

const B = [
  ['B1a', 'KP: bare tail in guard parens', 'function f() { if (new Set(a).size > 1) { y(); } }', true],
  ['B1b', 'object literal in guard parens', 'function f() { if (g({ k: new Set(a).size > 1 })) { y(); } }', '?'],
  ['B1c', 'array literal in guard parens', 'function f() { if (g([new Set(a).size > 1])) { y(); } }', '?'],
  ['B1d', 'object literal, no guard', 'function f() { const o = { k: new Set(a).size > 1 }; }', false],
  ['B1e', 'object literal direct in guard', 'function f() { if ({ k: new Set(a).size > 1 }.k) { y(); } }', '?'],
];
for (const [id, label, src, expect] of B) {
  const g = grade(src);
  if (g === null) {
    console.log(`    ${id}  ${pad(label, 32)} NOT ADMITTED by setTailIndices — UNGRADEABLE`);
    continue;
  }
  const inGuardParens = /^function f\(\) \{ (if|while|for) \(/.test(src)
    && src.indexOf('new Set') < src.indexOf(') {', src.indexOf('('));
  console.log('');
  console.log(`    ${id}  ${pad(label, 32)} | ${src}`);
  console.log(`         CURED   guard ${pad(g.c.guard, 5)}  via ${pad(g.c.via === null ? '(none)' : g.c.via, 15)}`
    + `  chain len ${g.c.chain.length}  block-terminated ${g.c.blockTerminated}`
    + `${expect === '?' ? '   (expectation NOT registered)' : `   prior ${expect}`}`);
  console.log(`         UNCURED token ${pad(g.o.token, 26)} guard side ${NEW.GUARD_TOKENS.includes(g.o.token)}`);
  console.log(`         chain   ${g.c.chain.map((x) => `${x.opener}${x.callee || '∅'}`).join('  ←  ') || '(EMPTY)'}`);
  console.log(`         stmtHead ${g.c.stmtHead === null ? '(null)' : JSON.stringify(g.c.stmtHead)}`
    + `   tail lexically inside the guard's parens: ${inGuardParens}`);
}
console.log('');
console.log('        If B1b and B1e read `guard false` while the tail is lexically inside the');
console.log('        guard\'s own parens, then his §7 sentence — "the price is precision in the raw');
console.log('        tally, not reach on the question the key answers" — is false. The object-');
console.log('        literal brace is a FALSE NEGATIVE channel on the guard question, and a false');
console.log('        negative is the direction that could move the margin of one UPWARD, where');
console.log('        neither key can see it. B1c is the contrast that pins the mechanism to `{`:');
console.log('        `[` does not terminate the walk, so an array literal in the same position');
console.log('        should still reach the guard.');

// ─── B2: upper bound on the live reach, labelled an upper bound and not a count ────────────────

const tails = [];
for (const p of inst.corpus) {
  const raw = inst.read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  const idx = inst.setTailIndices(code);
  for (const m of code.matchAll(inst.SIZE_CMP)) {
    if (!idx.has(m.index)) continue;
    const line = code.slice(0, m.index).split('\n').length;
    tails.push({ p, line, code, at: m.index, text: (raw.split('\n')[line - 1] ?? '').trim() });
  }
}
console.log('');
console.log('  === B2 (POST-HOC) — UPPER BOUND, never a count, on the live reach of the `{` channel ===');
let emptyChain = 0;
const expressionBrace = [];
for (const t of tails) {
  const c = NEW.chainOf(t.code, t.at);
  if (c.chain.length !== 0) continue;
  emptyChain += 1;
  // Walk back to the terminating `{` and look at the character before it. A `{` preceded by one of
  // `( , : = ? [ &| ! return` is in EXPRESSION position, so it is an object literal rather than a
  // block. THIS IS A HEURISTIC AND AN UPPER BOUND. The sound version is the item he named and did
  // not take: telling an object-literal brace from a block brace belongs with
  // `scripts/lib/decl-body.mjs`, and this repo's own gate exists to say it cannot be hand-rolled.
  let depth = 0;
  let o = -1;
  for (let i = t.at; i >= 0; i -= 1) {
    // brace-slicer-deliberate: this reproduces the subject's OWN backward walk to the nearest
    // unmatched opener, in order to find the `{` that terminated it. It is a comparison arm whose
    // whole job is to be the same walk the cure performs, so `bodyOf`/`declBodies` cannot stand in:
    // those slice a declaration body FORWARD from its opener, and nothing here slices a decl body.
    // The gate caught this file on the same requirement it caught his cure on, and it is right both
    // times — a backward unmatched-opener walk IS a brace comparison.
    const ch = t.code[i];
    if (ch === ')' || ch === ']' || ch === '}') depth += 1;
    else if (ch === '(' || ch === '[' || ch === '{') {
      if (depth === 0) { o = i; break; }
      depth -= 1;
    }
  }
  if (o === -1 || t.code[o] !== '{') continue;
  let j = o - 1;
  while (j >= 0 && /\s/.test(t.code[j])) j -= 1;
  if (j >= 0 && '(,:=?[|&!'.includes(t.code[j])) {
    expressionBrace.push({ t, before: t.code[j] });
  }
}
console.log(`    B2  corpus tails with an EMPTY chain : ${emptyChain} of ${tails.length}`);
console.log('    B2  of those, the terminating brace is in EXPRESSION position (heuristic UPPER');
console.log(`        BOUND on the object-literal channel, NOT a count) : ${expressionBrace.length}`);
for (const x of expressionBrace) {
  console.log(`          before '{' = '${x.before}'   ${x.t.p}:${x.t.line}`);
  console.log(`            | ${x.t.text}`);
}
console.log('        Labelled an upper bound because a one-character lookback cannot tell an object');
console.log('        literal from a block, which is the entire point of the item he named. Any');
console.log('        number here is a LEAD for his cure, never a figure for a design call.');
console.log('=== END POST-HOC ================================================================');
