/**
 * unit-547stmtpath — grading Theseus's routed finding against my own published cure, and grading
 * the CURE HE ROUTED WITH IT separately, because a routed finding does not validate its routed fix.
 *
 * His derivation (11-30 START, §4): `guardFromStmt` cannot ever return a correct `true`, because
 * `stmtHead` is assigned only when the chain is empty, so a `true` on that path implies the tail is
 * inside no parens at all. His finding is reproduced here (C3), and his premise is measured rather
 * than read (C2) — with a CRIPPLE as the known positive, because C2a is a zero.
 *
 * Three things his fire did not measure, and they are the reason this unit exists:
 *
 *   C4 — his two offered fixes ("drop `guardFromStmt`" / "require a `(`-opener chain element") are
 *        the SAME fix on every input, by the same assignment his derivation turns on. An agreement
 *        that holds by construction is vacuous, so C4d makes them diverge under the cripple.
 *   C5 — `widerFromStmt` carries the identical defect over `['switch', 'do']`, and dropping
 *        `guardFromStmt` does not touch it. His fix is one line; if C5b fires, the defect is two.
 *   C6 — his §7 is CONCEDED (my "precision, not reach" sentence is false as written), and then
 *        BOUNDED: C6d is a tighter upper bound than his one-character lookback on how far the guard
 *        side could move toward the threshold of 10 if the object-literal brace were discriminated.
 *
 * NOTHING IS EDITED. The published cure is sliced out of `unit-545curedkey-2026-11-30/curedkey.mjs`
 * by the anchors HE named in his §0, and the variants are built AROUND that slice. His fixtures are
 * sliced out of HIS two committed files; not one is re-typed. The single exception is the cripple,
 * which is a declared textual substitution on the slice, printed with its byte delta, and one new
 * fixture (W2) that nobody has written, admitted by the frozen reader before it is graded.
 *
 * THIS FILE IS IN `verify-decl-body-slicers`'s POPULATION, declared in the pre-registration before
 * the first commit attempt. C6's brace-transparent re-walk is a backward unmatched-opener walk,
 * which IS a brace comparison. Cleared by the gate's option 2 — a site-local declared exemption —
 * because option 1 does not apply: `bodyOf`/`declBodies` slice a declaration's body FORWARD from
 * its opener and nothing here slices a declaration body. No baseline entry.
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

const GATES = [];
const gate = (id, claim, got, want) => {
  const ok = String(got) === String(want);
  GATES.push({ id, claim, got, want, ok });
  return ok;
};
const UNGRADED = [];

console.log('=== unit-547stmtpath — HIS FINDING, HIS REASON, AND HIS CURE, GRADED SEPARATELY ====');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells registered in PRE-REGISTRATION.md at a commit carrying no code file.');
console.log('  Neither published file is edited. Both keys and all fixtures are SLICED.');

// ═══ C1 — the slice is the published cure's own bytes ══════════════════════════════════════════

const UNCURED_F = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const CURED_F = 'docs/research/unit-545curedkey-2026-11-30/curedkey.mjs';
const THEIRS_F = 'docs/research/unit-546bracelessbody-2026-11-30/bracelessbody.mjs';
const THEIRS_PH = 'docs/research/unit-546bracelessbody-2026-11-30/posthoc-stmt-path-cannot-be-right.mjs';
const FROZEN_F = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';

const textOf = (p) => readFileSync(`${ROOT}${p}`, 'utf8');
const identical = (p) => textOf(p) === sh(`git show HEAD:${p}`);

console.log('');
console.log('  === C1 — every subject byte-identical to HEAD, every fixture a slice ===');
gate('C1a', 'curedkey.mjs identical to HEAD', identical(CURED_F), true);
gate('C1d', 'bracelessbody.mjs identical to HEAD', identical(THEIRS_F), true);
gate('C1d', 'his post-hoc identical to HEAD', identical(THEIRS_PH), true);
gate('C1d', 'frozen reader identical to HEAD', identical(FROZEN_F), true);
gate('C1d', 'uncured key file identical to HEAD', identical(UNCURED_F), true);
for (const p of [CURED_F, THEIRS_F, THEIRS_PH, FROZEN_F, UNCURED_F]) {
  console.log(`    ${sha256(textOf(p)).slice(0, 16)}  ${identical(p) ? 'identical' : '*** DIFFERS'}  ${p}`);
}

// his §0 anchors, named in his memo, used verbatim
const CURED_SRC = sliceBetween(
  textOf(CURED_F),
  'const GUARD_TOKENS = ',
  '// ─── C2 / C3: the twelve fixtures',
  'CURED',
);
const CURED_BYTES = Buffer.byteLength(CURED_SRC);
const CURED_HASH = sha256(CURED_SRC).slice(0, 16);
gate('C1b', 'cured span bytes (his figure, his anchors)', CURED_BYTES, 3071);
gate('C1c', 'cured span sha256 prefix', CURED_HASH, 'a22070bf2339470b');
console.log('');
console.log(`    C1b/C1c  cured span ${CURED_BYTES} B   sha256 ${CURED_HASH}`);
console.log('             (his §0 figure, from his own anchors — second reproduction, mine)');

const UNCURED_SRC = sliceBetween(
  textOf(UNCURED_F),
  'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {',
  'UNCURED',
);
gate('C1b', 'uncured span bytes', Buffer.byteLength(UNCURED_SRC), 1539);
gate('C1c', 'uncured span sha256 prefix', sha256(UNCURED_SRC).slice(0, 16), '39b9f915aa6855ab');
console.log(`             uncured span ${Buffer.byteLength(UNCURED_SRC)} B`
  + `   sha256 ${sha256(UNCURED_SRC).slice(0, 16)}   (fifth reproduction)`);

// eslint-disable-next-line no-new-func
const OLD = new Function(`${UNCURED_SRC}\nreturn { consumerOf, IDENT };`)();
const mkKey = (src) => new Function('OLD', // eslint-disable-line no-new-func
  `${src}\nreturn { chainOf, GUARD_TOKENS, WIDER_GUARDS, STMT_KW_CURED };`)(OLD);
const A = mkKey(CURED_SRC);

// his fixtures, sliced out of his own committed files
const fixFrom = (text, startLit, endLit, label, want) => {
  const raw = sliceBetween(text, startLit, endLit, label);
  const body = raw.slice(0, raw.lastIndexOf('];'));
  const arr = new Function(`return [${body}];`)(); // eslint-disable-line no-new-func
  gate('C1e', `${label} fixtures recovered by slice`, arr.length, want);
  return arr;
};
const D = fixFrom(textOf(THEIRS_F), "['D1', 'braceless if'",
  "console.log('  === C2 / C3 — eight fixtures", 'D', 8);
const B1 = fixFrom(textOf(THEIRS_PH), "['B1a', 'KP: bare tail in guard parens'",
  'for (const [id, label, src, expect] of B) {', 'B1', 5);
console.log(`    C1e  his D fixtures ${D.length} of 8 · his B1 fixtures ${B1.length} of 5`
  + '   — sliced from his files, not one re-typed');

// ═══ the frozen reader, instantiated exactly as both published drivers do ══════════════════════

const SLICED = sliceBetween(
  textOf(FROZEN_F),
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

// ═══ THE CRIPPLE — a declared textual substitution, printed, never an edit of his file ═════════

const CRIPPLE_FROM = 'const from = chain.length === 0 ? at : -1;';
const CRIPPLE_TO = 'const from = at;';
const cOcc = occ(CURED_SRC, CRIPPLE_FROM);
gate('CR', 'cripple substitution site occurs exactly once in the slice', cOcc, 1);
const CRIPPLE_SRC = CURED_SRC.replace(CRIPPLE_FROM, CRIPPLE_TO);
const CRIPPLE = mkKey(CRIPPLE_SRC);
console.log('');
console.log('  === THE CRIPPLE — the derivation\'s premise, removed on purpose ===');
console.log(`    FROM  ${CRIPPLE_FROM}`);
console.log(`    TO    ${CRIPPLE_TO}`);
console.log(`    site occurrences ${cOcc}   span ${CURED_BYTES} B -> ${Buffer.byteLength(CRIPPLE_SRC)} B`
  + `   delta ${Buffer.byteLength(CRIPPLE_SRC) - CURED_BYTES} B`);
console.log('    This is the ONE fact his derivation turns on: `stmtHead` assigned only on an empty');
console.log('    chain. With it removed, `guardFromStmt` becomes satisfiable WITH a chain, which is');
console.log('    what makes C2a\'s zero and C4c\'s identity readable instead of vacuous.');

// ═══ the three variants, built AROUND the slice ════════════════════════════════════════════════
//
// `guardFromStmt` is not returned by the published key, so it is re-derived from the returned
// `stmtHead` under the key's own `STMT_KW_CURED`. `stmtHead` is returned TRUNCATED to 90 chars; the
// regex is `^`-anchored, so a tail-side truncation cannot change the match. C2c grades the
// re-derivation against the key's own `guard`/`wider`/`via` rather than assuming it.

const derive = (K, r) => {
  const m = r.stmtHead === null ? null : K.STMT_KW_CURED.exec(r.stmtHead);
  const kw = m ? m[1] : null;
  const guardFromChain = r.chain.some((c) => c.opener === '(' && K.GUARD_TOKENS.includes(c.callee));
  const guardFromStmt = kw !== null && K.GUARD_TOKENS.includes(kw);
  const widerFromChain = r.chain.some((c) => c.opener === '(' && K.WIDER_GUARDS.includes(c.callee));
  const widerFromStmt = kw !== null && K.WIDER_GUARDS.includes(kw);
  const hasParen = r.chain.some((c) => c.opener === '(');
  return {
    kw,
    guardFromChain,
    guardFromStmt,
    widerFromStmt,
    // A = published, B = his "drop it", C = his "require a `(`-opener chain element"
    gA: guardFromChain || guardFromStmt,
    gB: guardFromChain,
    gC: guardFromChain || (guardFromStmt && hasParen),
    wA: widerFromChain || widerFromStmt,
    wB: widerFromChain || widerFromStmt, // his fix touches the guard disjunction only
  };
};

const rowsOf = (K, code, at) => { const r = K.chainOf(code, at); return { r, d: derive(K, r) }; };
const chainStr = (r) => r.chain.map((c) => `${c.opener}${c.callee || '∅'}`).join('  ←  ') || '(none)';

const admit = (src) => {
  const code = stripSource(src, true);
  const [m] = [...code.matchAll(inst.SIZE_CMP)]; // matchAll, never .exec — SIZE_CMP carries /g
  const idx = inst.setTailIndices(code);
  return m !== undefined && idx.has(m.index) ? { code, at: m.index } : null;
};

// ═══ C3 — his 4-of-8 reproduces under the published key, from his own fixture strings ══════════

console.log('');
console.log('  === C3 — his finding, reproduced: the published key on HIS eight fixtures ===');
const DEFECTS = ['D1', 'D2', 'D3', 'D4'];
let c3a = 0; let c3b = 0; let c3c = 0; let c3d = 0;
let c4a = 0; let c4b = 0;
let c5aHit = null;
const dRows = [];
for (const [id, label, src] of D) {
  const ad = admit(src);
  if (ad === null) {
    UNGRADED.push(`${id} ${label} — frozen reader does not admit it`);
    console.log(`    ${id}  ${pad(label, 18)} NOT ADMITTED — UNGRADEABLE`);
    continue;
  }
  const { r, d } = rowsOf(A, ad.code, ad.at);
  dRows.push({ id, label, src, r, d });
  const isDefect = DEFECTS.includes(id);
  if (isDefect && d.gA === true) c3a += 1;
  if (!isDefect && d.gA === false) c3b += 1;
  if (isDefect && d.gA === true && r.chain.length === 0) c3c += 1;
  if (isDefect && d.gA === true && r.blockTerminated === true) c3d += 1;
  if (d.gB === true) c4a += 1;
  if (d.gC === true) c4b += 1;
  if (id === 'D8') c5aHit = { r, d };
  console.log('');
  console.log(`    ${id}  ${pad(label, 18)} | ${src}`);
  console.log(`         A (published)  guard ${pad(d.gA, 5)} via ${pad(r.via, 14)}`
    + ` chain len ${r.chain.length}  block-terminated ${r.blockTerminated}  wider ${d.wA}`);
  console.log(`         B (drop stmt)  guard ${pad(d.gB, 5)}    C (require \`(\`)  guard ${d.gC}`
    + `    kw ${r.stmtHead === null ? '(no stmtHead)' : d.kw}`);
  console.log(`         chain  ${chainStr(r)}     stmtHead  ${JSON.stringify(r.stmtHead)}`);
}
console.log('');
console.log(`    C3a  A guard TRUE on D1–D4 (his defect rows)      : ${c3a} of 4`);
console.log(`    C3b  A guard FALSE on D5–D8 (his controls)        : ${c3b} of 4`);
console.log(`    C3c  of those trues, chain.length === 0           : ${c3c} of 4`);
console.log(`    C3d  of those trues, blockTerminated === true     : ${c3d} of 4`);
gate('C3a', 'A guard true on his four defect rows', c3a, 4);
gate('C3b', 'A guard false on his four controls', c3b, 4);
gate('C3c', 'his C2c identity: true with an empty chain', c3c, 4);
gate('C3d', 'his C2d: blockTerminated true and never read', c3d, 4);
console.log('         His four controls are load-bearing and they are HIS: without D5–D8 the 4-of-8');
console.log('         cannot be told from a key that answers "guard" for everything.');

// ═══ C4 — his two fixes are ONE fix, and the identity has teeth ═══════════════════════════════

console.log('');
console.log(`    C4a  B guard TRUE on D1–D8 : ${c4a}        C4b  C guard TRUE on D1–D8 : ${c4b}`);
gate('C4a', 'B (drop guardFromStmt) guard true on his eight', c4a, 0);
gate('C4b', 'C (require a `(`-opener) guard true on his eight', c4b, 0);

// ═══ C5 — the twin defect his one-line fix leaves standing ════════════════════════════════════

console.log('');
console.log('  === C5 — `widerFromStmt`, the twin defect his fix does not touch ===');
if (c5aHit === null) {
  UNGRADED.push('C5a/C5b — D8 was not admitted, so the wider axis has no subject');
  console.log('    D8 NOT ADMITTED — C5a and C5b are UNGRADEABLE');
} else {
  const { r, d } = c5aHit;
  console.log(`    C5a  D8 braceless \`do\`: wider ${d.wA}   chain len ${r.chain.length}`
    + `   kw ${d.kw}   widerFromStmt ${d.widerFromStmt}`);
  console.log(`    C5b  under B (his fix): wider ${d.wB}  — his one line touches the GUARD`);
  console.log('         disjunction only, so the identical over-fire on `[\'switch\', \'do\']` survives');
  console.log('         it. His memo calls the fix one line; the defect is two.');
  gate('C5a', 'published key: wider true with an empty chain on D8', d.wA && r.chain.length === 0, true);
  gate('C5b', 'his fix leaves wider true on D8', d.wB, true);
}

// W2 — the one fixture nobody has written, admitted before it is graded
const W2 = 'function f() { switch (p) { case 1: n = new Set(a).size > 1; break; } }';
const w2 = admit(W2);
if (w2 === null) {
  UNGRADED.push('C5d — W2 (switch/case) not admitted by the frozen reader');
  console.log('    C5d  W2 NOT ADMITTED — UNGRADEABLE');
} else {
  const { r, d } = rowsOf(A, w2.code, w2.at);
  console.log(`    C5d  W2 \`switch\`/\`case\` braceless body: wider ${d.wA}   kw ${d.kw}`
    + `   chain len ${r.chain.length}`);
  console.log(`         stmtHead ${JSON.stringify(r.stmtHead)} — \`case\` IS in the keyword set and`);
  console.log('         is NOT in WIDER_GUARDS, so of the two wider keywords the statement path can');
  console.log('         over-fire on exactly one. The reach of the twin defect is `do`, alone.');
  gate('C5d', 'W2 switch/case: wider false', d.wA, false);
}

// ═══ C6 — AGAINST ME: conceded, then bounded ══════════════════════════════════════════════════

console.log('');
console.log('  === C6 — his §7, CONCEDED, and then bounded rather than only conceded ===');
console.log('    My §7 said the cure\'s remaining price was "precision in the raw tally, not reach on');
console.log('    the question the key answers". That is FALSE as written and he is right: the');
console.log('    object-literal `{` terminates the walk, so a tail genuinely inside a guard\'s parens');
console.log('    reads guard FALSE — a false NEGATIVE, pointing UPWARD toward the threshold of 10.');
console.log('    I named the wrong direction and the wrong axis. Conceded without argument.');

// brace-transparent re-walk: the over-crediting instrument C6d's bound is built from
const chainTransparent = (code, at) => {
  const chain = [];
  let i = at;
  for (let hop = 0; hop < 64; hop += 1) {
    let depth = 0;
    let o = -1;
    for (let k = i; k >= 0; k -= 1) {
      // brace-slicer-deliberate: a backward unmatched-opener walk with `{` CROSSED instead of
      // terminating. Crossing it is the defect on purpose — it is the only way to put a ceiling on
      // how much the object-literal channel could move the guard side, and it over-credits by
      // construction. `bodyOf`/`declBodies` slice a declaration body FORWARD from its opener and
      // cannot stand in for a backward walk looking for an opener that is unmatched.
      const ch = code[k];
      if (ch === ')' || ch === ']' || ch === '}') depth += 1;
      else if (ch === '(' || ch === '[' || ch === '{') {
        if (depth === 0) { o = k; break; }
        depth -= 1;
      }
    }
    if (o === -1) break;
    let j = o - 1;
    while (j >= 0 && /\s/.test(code[j])) j -= 1;
    const e = j + 1;
    while (j >= 0 && OLD.IDENT.test(code[j])) j -= 1;
    chain.push({ opener: code[o], callee: code.slice(j + 1, e).trim() });
    i = o - 1;
  }
  return chain;
};
const guardT = (chain) => chain.some((c) => c.opener === '(' && A.GUARD_TOKENS.includes(c.callee));

console.log('');
let c6a = 0;
let c6b = null;
for (const [id, label, src] of B1) {
  const ad = admit(src);
  if (ad === null) {
    UNGRADED.push(`${id} ${label} — not admitted`);
    console.log(`    ${id}  ${pad(label, 32)} NOT ADMITTED — UNGRADEABLE`);
    continue;
  }
  const { r, d } = rowsOf(A, ad.code, ad.at);
  const tc = chainTransparent(ad.code, ad.at);
  const inGuardParens = ['B1b', 'B1c', 'B1e'].includes(id);
  if (['B1b', 'B1e'].includes(id) && d.gA === false) c6a += 1;
  if (id === 'B1e') c6b = guardT(tc);
  console.log(`    ${pad(id, 5)}${pad(label, 32)} A guard ${pad(d.gA, 5)}`
    + ` chain ${pad(chainStr(r), 26)} lexically-in-guard-parens ${inGuardParens}`);
  console.log(`         brace-transparent chain  ${tc.map((c) => `${c.opener}${c.callee || '∅'}`).join('  ←  ') || '(none)'}`
    + `   -> guard ${guardT(tc)}`);
}
console.log('');
console.log(`    C6a  B1b and B1e read guard FALSE with the tail inside the \`if\`'s parens : ${c6a} of 2`);
console.log(`    C6b  KNOWN POSITIVE — brace-transparent re-walk reads guard TRUE on B1e : ${c6b}`);
gate('C6a', 'his two false negatives reproduce', c6a, 2);
gate('C6b', 'known positive for the bound, before its corpus zero', c6b, true);

// ═══ the corpus — one enumeration, every key, same tails ══════════════════════════════════════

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
    tails.push({ p, line, code, at: m.index, text: (raw.split('\n')[line - 1] ?? '').trim() });
  }
}
const idOf = (t) => `${t.p}:${t.line}`;
console.log('');
console.log('  === the corpus — one enumeration, every key, the same tails ===');
console.log(`    tails ${tails.length}   whole-corpus excl ${WHOLE.excludedDirectTails}`
  + `   agree ${tails.length === WHOLE.excludedDirectTails}`);
gate('CORPUS', 'tail enumeration agrees with the whole-corpus figure',
  tails.length === WHOLE.excludedDirectTails, true);

const pub = tails.map((t) => ({ t, ...rowsOf(A, t.code, t.at) }));
const cri = tails.map((t) => ({ t, ...rowsOf(CRIPPLE, t.code, t.at) }));

// ═══ C2 — the premise, measured, with the cripple as its known positive ═══════════════════════

const allFix = [...D, ...B1].map(([, , src]) => src);
const fixAdmitted = allFix.map((src) => admit(src)).filter((x) => x !== null);
const orig12 = fixFrom(textOf(CURED_F), "['C2a', 'plain if'",
  "console.log('  === C2 / C3 — twelve fixtures", 'ORIG12', 12)
  .map(([, , src]) => src).map((src) => admit(src)).filter((x) => x !== null);
const premisePop = [...fixAdmitted, ...orig12, ...tails.map((t) => ({ code: t.code, at: t.at }))];
const countPremise = (K) => premisePop.filter((x) => {
  const r = K.chainOf(x.code, x.at);
  return r.stmtHead !== null && r.chain.length > 0;
}).length;
const c2a = countPremise(A);
const c2b = countPremise(CRIPPLE);
console.log('');
console.log('  === C2 — the derivation\'s premise, measured, with the cripple as known positive ===');
console.log(`    population: his 8 + his 5 + my original 12 + the corpus = ${premisePop.length} rows`);
console.log(`    C2a  PUBLISHED key, rows with stmtHead non-null AND chain non-empty : ${c2a}`);
console.log(`    C2b  CRIPPLE, same rows, same process                              : ${c2b}`);
gate('C2a', 'premise holds: no row has a stmtHead and a chain', c2a, 0);
gate('C2b', 'cripple produces the state the premise forbids', c2b > 0, true);
console.log('         C2a alone is a zero out of a key nobody has shown can report anything else.');
console.log('         C2b is what makes it a measurement: the SAME counter, the SAME rows, one');
console.log('         declared substitution apart.');

// C2c — the re-derivation is graded against the key's own fields, not assumed
let agreeG = 0; let agreeW = 0; let agreeV = 0;
for (const x of pub) {
  if (x.d.gA === x.r.guard) agreeG += 1;
  if (x.d.wA === x.r.wider) agreeW += 1;
  const via = x.d.guardFromChain ? 'chain' : (x.d.guardFromStmt ? 'statement-head' : null);
  if (via === x.r.via) agreeV += 1;
}
console.log(`    C2c  re-derived guard / wider / via agree with the key's own fields :`
  + ` ${agreeG} / ${agreeW} / ${agreeV} of ${pub.length}`);
gate('C2c', 're-derived guard matches the key', agreeG, tails.length);
gate('C2c', 're-derived wider matches the key', agreeW, tails.length);
gate('C2c', 're-derived via matches the key', agreeV, tails.length);
console.log('         Graded as its own cell, not conjoined with C2a: a sanity check sharing a cell');
console.log('         with the claim cannot say which of the two reddened.');

// ═══ C4c / C4d — the identity, and the cripple that gives it teeth ════════════════════════════

const diffBC = (rows) => rows.filter((x) => x.d.gB !== x.d.gC);
const fixPop = [...fixAdmitted, ...orig12];
const allPubRows = [...fixPop.map((x) => ({ t: { p: 'FIXTURE', line: 0 }, ...rowsOf(A, x.code, x.at) })), ...pub];
const allCriRows = [...fixPop.map((x) => ({ t: { p: 'FIXTURE', line: 0 }, ...rowsOf(CRIPPLE, x.code, x.at) })), ...cri];
const c4c = diffBC(allPubRows).length;
const c4d = diffBC(allCriRows).length;
console.log('');
console.log('  === C4c / C4d — his two fixes are ONE fix, and the identity has teeth ===');
console.log(`    C4c  rows where B and C disagree, PUBLISHED key : ${c4c} of ${allPubRows.length}`);
console.log(`    C4d  rows where B and C disagree, CRIPPLE       : ${c4d} of ${allCriRows.length}`);
gate('C4c', 'B and C are the same key on every row', c4c, 0);
gate('C4d', 'under the cripple they diverge', c4d > 0, true);
for (const x of diffBC(allCriRows).slice(0, 8)) {
  console.log(`           *** DIVERGES  B ${pad(x.d.gB, 5)} C ${pad(x.d.gC, 5)}`
    + ` kw ${pad(x.d.kw, 8)} chain ${chainStr(x.r)}`);
}
console.log('         `guardFromStmt` implies an empty chain implies `chain.some(c => c.opener ===');
console.log('         "(")` is false, so C\'s second disjunct is UNSATISFIABLE and C *is* B. C4c is');
console.log('         an identity, not a result; C4d is the only reason it can be read as one.');

// ═══ C5c — the wider-statement defect's live reach ════════════════════════════════════════════

const widerStmt = pub.filter((x) => x.d.widerFromStmt);
const widerEmpty = pub.filter((x) => x.r.wider && x.r.chain.length === 0);
console.log('');
console.log(`    C5c  corpus tails with wider TRUE and an empty chain : ${widerEmpty.length}`);
console.log(`         (corpus tails with widerFromStmt set at all    : ${widerStmt.length})`);
gate('C5c', 'live reach of the wider-statement over-fire', widerEmpty.length, 0);
for (const x of widerEmpty) console.log(`           ${pad(idOf(x.t), 60)} kw ${x.d.kw}`);
console.log('         This zero is readable because C5a fired four fixtures earlier in this same');
console.log('         process on this same sliced object — and for no other reason.');

// ═══ C6c / C6d — the bound ════════════════════════════════════════════════════════════════════

const chainEmpty = pub.filter((x) => x.r.chain.length === 0);
const bound = chainEmpty.filter((x) => guardT(chainTransparent(x.t.code, x.t.at)));
console.log('');
console.log(`    C6c  corpus tails with an empty chain (his C4e)   : ${chainEmpty.length}`);
console.log(`    C6d  of those, reaching a guard \`(\` under the brace-transparent re-walk : ${bound.length}`);
gate('C6c', 'his chain-empty figure, from this seat', chainEmpty.length, 28);
gate('C6d', 'UPPER BOUND on the object-literal channel\'s reach', bound.length, 0);
for (const x of bound) {
  console.log(`           *** BOUND MEMBER  ${idOf(x.t)}`);
  console.log(`               | ${x.t.text}`);
  console.log(`               transparent chain  ${chainTransparent(x.t.code, x.t.at).map((c) => `${c.opener}${c.callee || '∅'}`).join('  ←  ')}`);
}
console.log('         C6d IS AN UPPER BOUND AND CAN NEVER BE A COUNT. The transparent walk');
console.log('         over-credits TWO channels by construction: a tail inside a guard\'s BODY,');
console.log('         which my header deliberately excludes, and a tail inside a CALLBACK body');
console.log('         sitting inside a guard\'s call parens. Neither is guard-enclosure.');
if (bound.length === 0) {
  console.log('         A bound of 0 settles the margin question for the item I named and did not');
  console.log('         take: no correct discrimination of the object-literal brace can move the');
  console.log('         guard side on TODAY\'S corpus, because nothing is behind the brace to find.');
  console.log('         It says nothing about tomorrow\'s, and nothing about the item\'s worth.');
} else {
  console.log('         A bound ABOVE 0 does not decide the margin either way and I will not read');
  console.log('         it as a count. It names the files to look at and nothing more.');
}

// guard side, both keys, for the record — the margin of one
const oldGuard = tails.filter((t) => A.GUARD_TOKENS.includes(OLD.consumerOf(t.code, t.at).token));
const gA = pub.filter((x) => x.d.gA);
const gB = pub.filter((x) => x.d.gB);
console.log('');
console.log(`    guard side — UNCURED ${oldGuard.length}   A ${gA.length}   B ${gB.length}`
  + `   threshold 10   margin of one intact ${gA.length === 9 && gB.length === 9}`);
gate('MARGIN', 'uncured guard side', oldGuard.length, 9);
gate('MARGIN', 'A guard side', gA.length, 9);
gate('MARGIN', 'B guard side — his fix costs nothing live', gB.length, 9);
const viaStmt = gA.filter((x) => x.r.via === 'statement-head').length;
console.log(`    of A's guard side, via statement-head : ${viaStmt}   via chain : ${gA.length - viaStmt}`
  + '   (his C4c, reproduced)');
gate('MARGIN', 'A guard side via the loose path', viaStmt, 0);

// ═══ C7 — figures ═════════════════════════════════════════════════════════════════════════════

console.log('');
console.log('  === C7 — figures ===');
console.log(`    C7a  corpus ${CORPUS.length}   sites ${WHOLE.sites.length}   excl ${WHOLE.excludedDirectTails}`);
gate('C7a', 'corpus', CORPUS.length, 894);
gate('C7b', 'sites', WHOLE.sites.length, 132);
gate('C7c', 'excl', WHOLE.excludedDirectTails, 69);
const SELF = 'docs/research/unit-547stmtpath-2026-11-30/stmtpath.mjs';
const self = inst.armA([SELF]);
console.log(`    C7d/e  SELF excl ${self.excludedDirectTails}  sites ${self.sites.length}`
  + `  in corpus ${CORPUS.includes(SELF)}`);
for (const s of self.sites) console.log(`           SITE  ${s.path}:${s.line}  ${s.whole}`);
gate('C7d', 'self excl contribution', self.excludedDirectTails, 0);
gate('C7e', 'self sites contribution', self.sites.length, 0);
const trackedMjs = sh('git ls-files docs/research/unit-547stmtpath-2026-11-30/').trim()
  .split('\n').filter((l) => l.endsWith('.mjs')).length;
console.log(`    C7f  tracked .mjs in this directory while the driver runs : ${trackedMjs}`);
gate('C7f', 'this directory\'s .mjs tracked while driving', trackedMjs, 0);

// ═══ tally ════════════════════════════════════════════════════════════════════════════════════

console.log('');
console.log('  === REGISTERED CELLS ==========================================================');
let ok = 0;
for (const g of GATES) {
  if (g.ok) ok += 1;
  console.log(`    ${g.ok ? 'ok  ' : 'MISS'}  ${pad(g.id, 8)} ${pad(g.claim, 52)} got ${pad(g.got, 8)} want ${g.want}`);
}
for (const u of UNGRADED) console.log(`    UNGRADEABLE  ${u}`);
console.log('');
console.log(`  gates ${GATES.length} · ok ${ok} · MISS ${GATES.length - ok} · UNGRADEABLE ${UNGRADED.length}`);
console.log('=== END unit-547stmtpath =======================================================');
