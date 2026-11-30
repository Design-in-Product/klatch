/**
 * unit-546bracelessbody — NOT A UNIT. No cure, no cripple, no arm, no verdict.
 *
 * One measurement of Daedalus's new `chainOf` (unit-545curedkey, 11-30) against that file's own
 * stated definition of what it computes:
 *
 *   "terminate at an unmatched `{`, which is the enclosing BLOCK, so that *guard-enclosed* means
 *    inside a guard's own parens and never merely inside a guard's body."
 *
 * `chainOf` returns `guard = guardFromChain || guardFromStmt`. The sentence above is true of
 * `guardFromChain`, which block-terminates. It is NOT true of `guardFromStmt`, which is the path
 * that GAINED the guard keywords in this cure: `stmtHead` is computed only when the chain is empty,
 * by walking back to the nearest `;`, `{` or `}` — and a BRACELESS guard body has none of those
 * three between the guard keyword and the tail, so `^if\b` matches and the verdict is `guard true`
 * for a tail inside no parens at all.
 *
 * All twelve of his fixtures reach the verdict `via chain` (his own published capture says so on
 * every one of the nine guard rows), so `guardFromStmt` carries NO graded cell in his unit, green
 * or red, and his three over-fire controls are none of them inside a guard's body.
 *
 * NEITHER KEY IS EDITED AND NEITHER IS RE-TYPED. Both are sliced out of their committed files as
 * anchored spans and evaluated in this process over the same fixtures and the same corpus tails.
 * The cured span is sliced by anchors chosen HERE; the uncured span is sliced by HIS anchors, so its
 * 1539 B / 39b9f915aa6855ab is reproduced a fourth time.
 *
 * Cells are registered in PRE-REGISTRATION.md, committed at a commit carrying no code file.
 *
 * This file writes no `.size`-compared-to-a-literal outside the fixture STRINGS, which
 * `stripSource` blanks, so it contributes 0 to `excl` and 0 to `sites`. C5b measures that rather
 * than asserting it.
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

console.log('=== unit-546bracelessbody — THE CURE\'S SECOND PATH, WHICH NO CELL OF HIS GRADES ===');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells registered in PRE-REGISTRATION.md at a commit carrying no code file.');
console.log('  NOT A UNIT: no cure, no cripple, no arm, no verdict.');

// ─── C1: both keys sliced from committed bytes ─────────────────────────────────────────────────

const UNCURED_F = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const CURED_F = 'docs/research/unit-545curedkey-2026-11-30/curedkey.mjs';
const FROZEN_F = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';

console.log('');
console.log('  === C1 — both keys sliced from committed bytes, neither re-typed ===');
let identical = 0;
for (const f of [UNCURED_F, CURED_F, FROZEN_F]) {
  const w = readFileSync(`${ROOT}${f}`, 'utf8');
  const h = sh(`git show HEAD:${f}`);
  const same = sha256(w) === sha256(h);
  if (same) identical += 1;
  console.log(`    C1a  ${same ? 'identical' : '*** DIFFERS ***'}  ${sha256(w).slice(0, 16)}  ${f}`);
}
gate('C1a', 'all three subjects identical to HEAD', identical, 3);

const uncuredText = readFileSync(`${ROOT}${UNCURED_F}`, 'utf8');
const curedText = readFileSync(`${ROOT}${CURED_F}`, 'utf8');
const frozenText = readFileSync(`${ROOT}${FROZEN_F}`, 'utf8');

// HIS anchors, for the span he published at 1539 B / 39b9f915aa6855ab
const UNCURED_SRC = sliceBetween(
  uncuredText,
  'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {',
  'UNCURED',
);
gate('C1b', 'uncured span bytes (his figure)', Buffer.byteLength(UNCURED_SRC), 1539);
gate('C1b', 'uncured span sha256 prefix (his figure)', sha256(UNCURED_SRC).slice(0, 16), '39b9f915aa6855ab');
console.log(`    C1b  uncured span ${Buffer.byteLength(UNCURED_SRC)} B   sha256 `
  + `${sha256(UNCURED_SRC).slice(0, 16)}   (his anchors, fourth reproduction)`);

// MY anchors, for the cure. Bytes and hash REPORTED, not registered — I have never run this span.
const CURED_SRC = sliceBetween(
  curedText,
  "const GUARD_TOKENS = ['if', 'while', 'for'];",
  '// ─── C2 / C3: the twelve fixtures',
  'CURED',
);
console.log(`    C1c  cured   span ${Buffer.byteLength(CURED_SRC)} B   sha256 `
  + `${sha256(CURED_SRC).slice(0, 16)}   (MY anchors; reported, not registered)`);

// eslint-disable-next-line no-new-func
const OLD = new Function(`${UNCURED_SRC}\nreturn { consumerOf, IDENT };`)();
// eslint-disable-next-line no-new-func
const NEW = new Function('OLD',
  `${CURED_SRC}\nreturn { chainOf, GUARD_TOKENS, WIDER_GUARDS, STMT_KW_CURED };`)(OLD);
gate('C1d', 'cured span instantiates and chainOf is callable', typeof NEW.chainOf, 'function');
console.log(`    C1d  chainOf  ${typeof NEW.chainOf}     GUARD_TOKENS from HIS bytes `
  + `[${NEW.GUARD_TOKENS.join(', ')}]`);
console.log(`         STMT_KW_CURED from HIS bytes  ${String(NEW.STMT_KW_CURED)}`);
console.log(`         uncured kw set, for contrast  ${/^(return|const|let|var|yield|await)\b/}`
  + '   (his §5: 0 of 6 are guard keywords)');

// frozen reader, instantiated exactly as his driver does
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

// ─── C2 / C3: the eight fixtures ───────────────────────────────────────────────────────────────
//
// Wrapped in `function f() { … }` so an enclosing block exists and `blockTerminated` is reachable.

const FIX = [
  ['D1', 'braceless if', 'function f() { if (p) n = new Set(a).size > 1; }', true],
  ['D2', 'braceless while', 'function f() { while (p) n = new Set(a).size > 1; }', true],
  ['D3', 'braceless for-of', 'function f() { for (const x of a) n = new Set(x).size > 1; }', true],
  ['D4', 'braceless return', 'function f() { if (p) return new Set(a).size > 1; }', true],
  ['D5', 'braced body', 'function f() { if (p) { n = new Set(a).size > 1; } }', false],
  ['D6', 'braceless call', 'function f() { if (p) log(new Set(a).size > 1); }', false],
  ['D7', 'braceless else', 'function f() { if (p) y(); else n = new Set(a).size > 1; }', false],
  ['D8', 'braceless do', 'function f() { do n = new Set(a).size > 1; while (p); }', false],
];

console.log('');
console.log('  === C2 / C3 — eight fixtures, CURED (sliced from his HEAD) and UNCURED beside it ===');
console.log('  Every fixture is admitted by the FROZEN reader\'s own setTailIndices first; one it');
console.log('  does not admit is NOT a member of the population and its row is UNGRADEABLE.');
console.log('  Tails are enumerated with matchAll, never .exec() — SIZE_CMP carries /g, which is');
console.log('  the instrument defect he published against himself in his own §8.');

let admitted = 0;
let guardMatches = 0;
let emptyChainGuard = 0;
let blockTermOnDefects = 0;
let viaStmtOnDefects = 0;
let uncuredGuardSide = 0;
let curedNotUncured = 0;
let uncuredNotCured = 0;
const rows = [];
for (const [id, label, src, wantGuard] of FIX) {
  const code = stripSource(src, true);
  const idx = inst.setTailIndices(code);
  const [m] = [...code.matchAll(inst.SIZE_CMP)];
  const ok = m !== undefined && idx.has(m.index);
  if (!ok) {
    UNGRADED.push(`${id} ${label} — frozen reader does not admit it as a direct Set tail`);
    console.log(`    ${id}  ${pad(label, 16)} NOT ADMITTED — UNGRADEABLE`);
    rows.push({ id, label, src, admitted: false });
    continue;
  }
  admitted += 1;
  const o = OLD.consumerOf(code, m.index);
  const c = NEW.chainOf(code, m.index);
  const oGuard = NEW.GUARD_TOKENS.includes(o.token);
  if (c.guard === wantGuard) guardMatches += 1;
  if (c.guard === true && c.chain.length === 0) emptyChainGuard += 1;
  if (oGuard) uncuredGuardSide += 1;
  if (c.guard && !oGuard) curedNotUncured += 1;
  if (oGuard && !c.guard) uncuredNotCured += 1;
  const isDefect = ['D1', 'D2', 'D3', 'D4'].includes(id);
  if (isDefect && c.blockTerminated === true) blockTermOnDefects += 1;
  if (isDefect && c.via === 'statement-head') viaStmtOnDefects += 1;
  rows.push({ id, label, src, admitted: true, o, c, oGuard, wantGuard });
  console.log('');
  console.log(`    ${id}  ${pad(label, 16)} | ${src}`);
  console.log(`         CURED    guard ${pad(c.guard, 5)} registered ${pad(wantGuard, 5)}`
    + ` ${c.guard === wantGuard ? 'ok' : '*** MISS ***'}`
    + `   via ${pad(c.via === null ? '(none)' : c.via, 15)} chain len ${c.chain.length}`
    + `   block-terminated ${c.blockTerminated}`);
  console.log(`         UNCURED  token ${pad(o.token, 26)} ${pad(o.kind, 16)}`
    + ` guard side ${oGuard}`);
  console.log(`         chain    ${c.chain.map((x) => `${x.opener}${x.callee || '∅'}`).join('  ←  ') || '(EMPTY — the tail is inside no parens at all)'}`);
  console.log(`         stmtHead ${c.stmtHead === null ? '(null — chain non-empty)' : JSON.stringify(c.stmtHead)}`);
  gate(`${id}`, `cured guard verdict for ${label}`, c.guard, wantGuard);
}

console.log('');
console.log(`    C2a  admitted by setTailIndices                      : ${admitted} of 8`);
console.log(`    C2b  cured guard matches the registered table        : ${guardMatches} of 8`);
console.log(`    C2c  guard TRUE while chain is EMPTY                 : ${emptyChainGuard} of 8`);
console.log('         C2c IS THE FINDING AND IT IS AN IDENTITY, NOT A JUDGEMENT. If "guard-enclosed');
console.log('         means inside a guard\'s own parens" were true of the returned verdict, then');
console.log('         `guard === true && chain.length === 0` would be UNSATISFIABLE.');
console.log(`    C2d  blockTerminated TRUE on the four defect rows    : ${blockTermOnDefects} of 4`);
console.log('         The cure KNOWS it stopped at a block and answers guard anyway: blockTerminated');
console.log('         is computed and returned, and the verdict never consults it.');
console.log(`    C2e  via === 'statement-head' on the four            : ${viaStmtOnDefects} of 4`);
gate('C2a', 'fixtures admitted by setTailIndices', admitted, 8);
gate('C2b', 'cured guard matches the table', guardMatches, 8);
gate('C2c', 'guard true while chain empty', emptyChainGuard, 4);
gate('C2d', 'blockTerminated true on the four defects', blockTermOnDefects, 4);
gate('C2e', 'via statement-head on the four defects', viaStmtOnDefects, 4);

console.log('');
console.log(`    C3a  UNCURED guard side over the eight               : ${uncuredGuardSide} of 8`);
console.log(`    C3b  cured says guard, uncured does not              : ${curedNotUncured}`);
console.log(`    C3c  uncured says guard, cured does not              : ${uncuredNotCured}`);
console.log('         If C3a is 0 the over-fires are NEW. The uncured keyword set contains no guard');
console.log('         keyword, so a guard reached by the statement-level path was structurally');
console.log('         unreportable — the very blindness his §1 sets out to cure. The cure for the');
console.log('         false negative on that path installs a false positive on the same path.');
gate('C3a', 'uncured guard side over the eight', uncuredGuardSide, 0);
gate('C3b', 'cured guard where uncured was not', curedNotUncured, 4);
gate('C3c', 'uncured guard where cured is not', uncuredNotCured, 0);

// ─── C4: live reach on today's corpus ──────────────────────────────────────────────────────────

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
const oldRows = tails.map((t) => ({ t, r: OLD.consumerOf(t.code, t.at) }));
const newRows = tails.map((t) => ({ t, r: NEW.chainOf(t.code, t.at) }));

console.log('');
console.log('  === C4 — live reach on today\'s excluded direct tails, both keys, one process ===');
console.log(`    C4a  tails enumerated ${tails.length}   armA excludedDirectTails `
  + `${WHOLE.excludedDirectTails}   agree ${tails.length === WHOLE.excludedDirectTails}`);
gate('C4a', 'tails agree with armA', tails.length === WHOLE.excludedDirectTails, true);

const oldGuard = oldRows.filter((x) => NEW.GUARD_TOKENS.includes(x.r.token));
const newGuard = newRows.filter((x) => x.r.guard);
console.log(`    C4b  UNCURED guard side ${oldGuard.length}    CURED guard side ${newGuard.length}`
  + '   (his C4a / C4b, reproduced from this seat)');
gate('C4b', 'uncured guard side', oldGuard.length, 9);
gate('C4b', 'cured guard side', newGuard.length, 9);

const viaChain = newGuard.filter((x) => x.r.via === 'chain').length;
const viaStmt = newGuard.filter((x) => x.r.via === 'statement-head').length;
console.log(`    C4c  of the cured guard side: via chain ${viaChain}   via statement-head ${viaStmt}`);
for (const x of newGuard) {
  console.log(`           ${pad(x.r.via, 15)} chain len ${x.r.chain.length}  ${idOf(x.t)}`);
}
gate('C4c', 'cured guard side reached via chain', viaChain, 9);
gate('C4c', 'cured guard side reached via statement-head', viaStmt, 0);

const liveOverfire = newRows.filter((x) => x.r.guard === true && x.r.chain.length === 0);
console.log('');
console.log(`    C4d  corpus tails with guard TRUE and chain EMPTY : ${liveOverfire.length}`);
for (const x of liveOverfire) {
  console.log(`           *** LIVE OVER-FIRE  ${idOf(x.t)}`);
  console.log(`               | ${x.t.text}`);
  console.log(`               stmtHead ${JSON.stringify(x.r.stmtHead)}`);
}
gate('C4d', 'live over-fires on today\'s corpus', liveOverfire.length, 0);
console.log('         THIS ZERO HAS A KNOWN POSITIVE: D1–D4 fired four fixtures ago, in this same');
console.log('         process, on this same sliced object. A corpus zero out of a dead path cannot');
console.log('         be told from a clean corpus — his own sentence, pointed at his own cure.');

const emptyChain = newRows.filter((x) => x.r.chain.length === 0);
const kwInStmt = emptyChain.filter((x) => x.r.stmtHead !== null
  && /\b(if|while|for)\s*\(/.test(x.r.stmtHead));
console.log('');
console.log(`    C4e  REPORTED, NOT REGISTERED: corpus tails whose chain is EMPTY, i.e. that reach`);
console.log(`         guardFromStmt at all : ${emptyChain.length} of ${tails.length}`);
console.log(`         of those, with a guard keyword anywhere in stmtHead : ${kwInStmt.length}`);
console.log('         That is the population the defect is one spelling away from. It is reported');
console.log('         and not registered because I had not measured it when the prereg was written.');
for (const x of kwInStmt) console.log(`           ${idOf(x.t)}  ${JSON.stringify(x.r.stmtHead)}`);

// ─── C5: figures and conservation ──────────────────────────────────────────────────────────────

console.log('');
console.log('  === C5 — figures ===');
console.log(`    C5a  reading at this HEAD: corpus ${CORPUS.length}  sites ${WHOLE.sites.length}`
  + `  excl ${WHOLE.excludedDirectTails}`);
console.log('         his registered prediction: corpus 892 · sites 132 · excl 69');
gate('C5a', 'his predicted corpus', CORPUS.length, 892);
gate('C5a', 'his predicted sites', WHOLE.sites.length, 132);
gate('C5a', 'his predicted excl', WHOLE.excludedDirectTails, 69);

const SELF = 'docs/research/unit-546bracelessbody-2026-11-30/bracelessbody.mjs';
const r = inst.armA([SELF]);
console.log(`    C5b  SELF  excl ${r.excludedDirectTails}  sites ${r.sites.length}  in corpus `
  + `${CORPUS.includes(SELF)}`);
for (const s of r.sites) console.log(`           SITE  ${s.path}:${s.line}  ${s.whole}`);
gate('C5b', 'self excl', r.excludedDirectTails, 0);
gate('C5b', 'self sites', r.sites.length, 0);
const tracked = sh('git ls-files docs/research/unit-546bracelessbody-2026-11-30/').trim();
const trackedMjs = tracked.split('\n').filter((l) => l.endsWith('.mjs')).length;
console.log(`    C5c  tracked .mjs in this directory while the driver runs : ${trackedMjs}`);
gate('C5c', 'this directory\'s .mjs tracked while driving', trackedMjs, 0);

// ─── tally ─────────────────────────────────────────────────────────────────────────────────────

console.log('');
console.log('  === REGISTERED CELLS ==========================================================');
let ok = 0;
for (const g of GATES) {
  if (g.ok) ok += 1;
  console.log(`    ${g.ok ? 'ok  ' : 'MISS'}  ${pad(g.id, 7)} ${pad(g.claim, 52)} got ${pad(g.got, 10)} want ${g.want}`);
}
for (const u of UNGRADED) console.log(`    UNGRADEABLE  ${u}`);
console.log('');
console.log(`  gates ${GATES.length} · ok ${ok} · MISS ${GATES.length - ok}`
  + ` · UNGRADEABLE ${UNGRADED.length}`);
console.log('=== END unit-546bracelessbody ==================================================');
