/**
 * unit-541sixthrow — POST-HOC. Registered nothing; grades nothing. NOT a unit.
 *
 * Written after `sixthrow.mjs` ran, because C4's key came back **fused**: 16 of the 19 read `HOF`
 * with 0 `GUARD`, 0 `ASSERT`, 0 `RETURNED`, 0 `BOUND`. A shape like that is a key failure, not a
 * finding. The cause is in the key's own source: it tested a **160-character proximity window**
 * (`whole = lead + span`) for tokens like `.filter(`, so a `.filter(` anywhere nearby — in a
 * sibling argument, in a different expression on the same `console.log` line — claimed the tail.
 * `sixthrow.mjs` is committed and its capture published unedited: a registered key that is edited
 * after its output has been read is how a branch gets manufactured, so it was not edited.
 *
 * This file replaces the proximity window with the **immediate consumer**: from the tail, walk back
 * over balanced `()`/`[]` groups to the nearest UNMATCHED `(` or `[`, and read the token
 * immediately before it. That token is what the comparison's value is actually handed to. No
 * window, no distance, no token list to tune.
 *
 * AND IT IS DELIBERATELY KEY-FREE AT THE REPORTING END. It prints the raw consumer token for every
 * one of the 19 and tallies the raw tokens. Inventing a bucket scheme after reading C4's output
 * would be choosing the buckets that give the answer; a tally of raw tokens cannot be tuned, and
 * a third seat can re-bucket it however they like from this capture.
 *
 * Contrast arm: the same key over his AGREE 10, so "disagreement is consumed differently from
 * agreement" is a comparison and not an impression.
 *
 * Compares against NO brace, so it is outside `verify-decl-body-slicers`'s population by
 * construction and carries no baseline entry. Its sibling driver needed one; this does not.
 * Writes no `.size`-compared-to-a-literal, so it contributes 0 to `excl` and 0 to `sites`.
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

console.log('=== unit-541sixthrow  POST-HOC: WHAT CONSUMES THE 19? ==========================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  POST-HOC. Registered nothing. Grades nothing. Replaces C4\'s fused proximity key.');

// ─── the 68 tails, with his `mapped` predicate sliced out of his source, not re-typed ──────────

const HIS_AXIS = 'docs/research/unit-540regrade-2026-11-29/posthoc-direction-axis.mjs';
const hisSrc = readFileSync(`${ROOT}${HIS_AXIS}`, 'utf8');
if (hisSrc !== sh(`git show HEAD:${HIS_AXIS}`)) {
  throw new Error('his file differs from HEAD; nothing here would be attributable');
}
const MAPPED_SRC = sliceBetween(hisSrc, '      mapped: ', ',\n    });', 'MAPPED').slice(14);
// eslint-disable-next-line no-new-func
const hisMapped = new Function('text', `return (${MAPPED_SRC});`);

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
    const text = (raw.split('\n')[line - 1] ?? '').trim();
    const c = CMP.exec(m[0]);
    tails.push({
      p, line, code, at: m.index, text,
      op: c ? c[1] : null,
      n: c ? Number(c[2]) : null,
      mapped: hisMapped(text),
    });
  }
}
console.log('');
console.log(`  tails enumerated  ${tails.length}   whole-corpus excl  ${WHOLE.excludedDirectTails}`
  + `   agree ${tails.length === WHOLE.excludedDirectTails}`);

const DISAGREE = tails.filter((t) => t.mapped
  && ((t.op === '>' && t.n === 1) || (t.op === '>=' && t.n === 2)));
const AGREE = tails.filter((t) => t.mapped && (t.op === '===' || t.op === '==') && t.n === 1);
console.log(`  his DISAGREE  ${DISAGREE.length}   his AGREE  ${AGREE.length}`
  + '   (both under his own sliced predicate)');

// ─── THE KEY: the immediate consumer. Parens and brackets only; no brace is compared. ──────────
//
// Walk back from the tail. A `)` or `]` deepens; a `(` or `[` at depth 0 is the UNMATCHED opener
// the tail sits inside, and the identifier chain immediately before it is what receives the
// comparison's value. A `;` at depth 0 means the tail is at statement level with no enclosing
// call, and then the statement head is what receives it.
//
// Reach of the key, stated and then MEASURED below rather than asserted: an arrow body with braces
// puts a `;` between the tail and its enclosing `.filter(`, so such a tail reads as STATEMENT-LEVEL
// and its `=>` is reported instead. That is a real blindness and the driver counts its members.

const IDENT = /[A-Za-z0-9_$.]/;
const consumerOf = (code, at) => {
  let depth = 0;
  let o = -1;
  for (let i = at; i >= 0; i -= 1) {
    const ch = code[i];
    if (ch === ')' || ch === ']') depth += 1;
    else if (ch === '(' || ch === '[') {
      if (depth === 0) { o = i; break; }
      depth -= 1;
    } else if (ch === ';' && depth === 0) break;
  }
  if (o === -1) {
    // Statement level: read the head of the statement the tail sits in.
    let s = at;
    while (s > 0 && code[s - 1] !== ';') s -= 1;
    const head = code.slice(s, at).replace(/\s+/g, ' ').trim();
    const arrow = head.includes('=>');
    const kw = /^(return|const|let|var|yield|await)\b/.exec(head);
    return {
      token: arrow ? '=> (arrow body)' : (kw ? kw[1] : '(statement, no head keyword)'),
      kind: 'STATEMENT-LEVEL',
      head: head.slice(0, 90),
    };
  }
  let j = o - 1;
  while (j >= 0 && /\s/.test(code[j])) j -= 1;
  let e = j + 1;
  while (j >= 0 && IDENT.test(code[j])) j -= 1;
  const token = code.slice(j + 1, e).trim();
  // An `=>` or `=` directly before the opener means the opener is a parameter list or a grouping,
  // not a call: the tail is inside an arrow's own parameter parens, which cannot happen for a
  // comparison, so this path is reported rather than silently bucketed.
  return {
    token: token === '' ? `${code[o]} (grouping, no callee)` : token,
    kind: code[o] === '[' ? 'INDEX-OR-LITERAL' : 'CALL-ARG',
    head: code.slice(Math.max(0, j - 30), o + 1).replace(/\s+/g, ' ').trim().slice(-60),
  };
};

const report = (label, set) => {
  console.log('');
  console.log(`  --- ${label} (${set.length}) — immediate consumer, raw token ----------------`);
  const tal = new Map();
  const rows = [];
  for (const t of set) {
    const c = consumerOf(t.code, t.at);
    rows.push({ t, c });
    tal.set(c.token, (tal.get(c.token) || 0) + 1);
  }
  console.log('    RAW TALLY (no bucket scheme — this is the key-free result):');
  for (const [k, v] of [...tal.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))) {
    console.log(`      ${pad(v, 3)} ${k}`);
  }
  const stmt = rows.filter((r) => r.c.kind === 'STATEMENT-LEVEL');
  console.log(`    statement-level (no enclosing call): ${stmt.length} of ${set.length}`
    + '  -- the key\'s measured blindness: a braced arrow body reads here, not at its .filter(');
  console.log('    EVERY MEMBER:');
  for (const { t, c } of rows) {
    console.log(`      ${pad(c.token, 22)} ${pad(c.kind, 17)} ${t.p}:${t.line}`);
    console.log(`          | ${t.text}`);
  }
  return tal;
};

const disTal = report('HIS DISAGREE 19', DISAGREE);
const agrTal = report('HIS AGREE 10 — contrast arm, same key', AGREE);

// ─── the one comparison this file exists to make ───────────────────────────────────────────────

const GUARDS = ['if', 'while', 'for'];
const g = (tal) => GUARDS.reduce((a, k) => a + (tal.get(k) || 0), 0);
console.log('');
console.log('  --- THE COMPARISON ----------------------------------------------------------');
console.log(`    DISAGREE tails whose immediate consumer is if/while/for : ${g(disTal)} of `
  + `${DISAGREE.length}`);
console.log(`    AGREE    tails whose immediate consumer is if/while/for : ${g(agrTal)} of `
  + `${AGREE.length}`);
console.log('    `if`/`while`/`for` is the only token set named here, and it is named because');
console.log('    "control flow" is the LABEL ON MY OWN ROW 3 — the claim under test. Every other');
console.log('    token is reported raw and bucketed by nobody.');

// ─── self-check: this file moves neither figure ────────────────────────────────────────────────

console.log('');
const SELF = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const r = inst.armA([SELF]);
console.log(`  SELF-CHECK  excl ${r.excludedDirectTails}  sites ${r.sites.length}  in corpus `
  + `${CORPUS.includes(SELF)}  ${SELF}`);
for (const s of r.sites) console.log(`    SITE  ${s.path}:${s.line}  ${s.whole}`);
console.log(`  reading at THIS HEAD: corpus ${CORPUS.length}  sites ${WHOLE.sites.length}`
  + `  excl ${WHOLE.excludedDirectTails}`);
console.log('=== END POST-HOC ===============================================================');
