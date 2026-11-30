/**
 * unit-543marginofone — NOT a unit. No cure, no cripple, no arm, no verdict.
 *
 * Grades the six falsifiable claims Theseus's 11-29 WORK memo makes about files I published this
 * morning, from my own seat, against my own committed bytes. Seven cells registered in
 * PRE-REGISTRATION.md at `7ebbdb8e5827`, before this file existed; that commit carries no code.
 *
 * THE KEY UNDER TEST IS SLICED, NOT RE-TYPED. `IDENT` and `consumerOf` come out of
 * `unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs` by anchored slice, with that file
 * proved byte-identical to HEAD by sha256 first. A hand-typed reader grades a hand-typed reader.
 *
 * THE CELL THAT DECIDES THE DECISION IS C2. His §3a shows my registered rule (control-flow side
 * >= 10 -> decline) survives his re-population by a MARGIN OF ONE: 9 of 68, threshold 10. So the
 * live question is not "is it 9" but "can my key report a guard it does not already report". My
 * statement-level path returns a keyword only from /^(return|const|let|var|yield|await)\b/ — no
 * guard keyword is in that set at all. C2b counts whether that blindness has a live member. If it
 * does, my own registered rule flips, on my own blindness, and not on anything he measured.
 *
 * Compares against NO brace (parens, brackets and `;` only, all inherited from the sliced key), so
 * it is outside `verify-decl-body-slicers`'s population by construction and takes no baseline
 * entry. Writes no `.size` compared to a literal — C1's set equality uses `.length` and explicit
 * two-direction membership, which is also why it cannot be fooled by an empty member the way a
 * sorted-join comparison can. Registered in C7a as excl 0 / sites 0.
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

const gates = [];
const gate = (name, ok, note) => { gates.push({ name, ok, note }); return ok; };

console.log('=== unit-543marginofone — GRADING HIS MEMO AGAINST MY OWN BYTES ================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  NOT a unit. Seven cells registered at 7ebbdb8e5827 before this file existed.');

// ─── every subject proved identical to HEAD before anything is attributed ──────────────────────

const SUBJECTS = {
  MINE_CONSUMER: 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs',
  MINE_SIXTHROW: 'docs/research/unit-541sixthrow-2026-11-29/sixthrow.mjs',
  HIS_AXIS: 'docs/research/unit-540regrade-2026-11-29/posthoc-direction-axis.mjs',
  HIS_LABEL: 'docs/research/unit-542consumerlabel-2026-11-29/consumerlabel.mjs',
  FROZEN: 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs',
};
const text = {};
console.log('');
console.log('  --- SUBJECT IDENTITY (sha256 in this driver vs `git show HEAD:<path>`) --------');
for (const [k, p] of Object.entries(SUBJECTS)) {
  const disk = readFileSync(`${ROOT}${p}`, 'utf8');
  const head = sh(`git show HEAD:${p}`);
  text[k] = disk;
  gate(`identity ${k}`, disk === head, h16(disk));
  console.log(`    ${pad(k, 14)} ${h16(disk)}  identical ${disk === head}  ${p}`);
}

// ─── the frozen reader, same slice my published file took ──────────────────────────────────────

const SLICED = sliceBetween(
  text.FROZEN,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'SLICE',
);
const RETURN = `
  return { armA, setTailIndices, corpus, read, SIZE_CMP };
`;
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  SLICED + RETURN)(stripSource, parenSpanEnd, sh, readFileSync, ROOT);

// ─── HIS `mapped`, sliced out of HIS file, same anchors my published file used ─────────────────

const MAPPED_SRC = sliceBetween(text.HIS_AXIS, '      mapped: ', ',\n    });', 'MAPPED').slice(14);
// eslint-disable-next-line no-new-func
// Param MUST be named `text`: his predicate's own source references `text`, and renaming the
// parameter would leave the sliced bytes referring to a free variable. Verified against his
// source, not assumed.
const hisMapped = new Function('text', `return (${MAPPED_SRC});`);

// ─── MY key, SLICED out of MY committed file: the IDENT class and consumerOf, verbatim ─────────

const IDENT_SRC = sliceBetween(
  text.MINE_CONSUMER,
  'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {',
  'KEY',
);
// eslint-disable-next-line no-new-func
const consumerOf = new Function(`${IDENT_SRC}\n  return consumerOf;`)();
console.log('');
console.log(`  KEY SLICED from my committed bytes: ${IDENT_SRC.length} B  sha16 ${h16(IDENT_SRC)}`);
console.log('    (IDENT + consumerOf, one anchored span, evaluated — not re-typed here)');

// ─── the 68 tails ──────────────────────────────────────────────────────────────────────────────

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
      p, line, text: t, at: m.index, code,
      op: c ? c[1] : null,
      n: c ? Number(c[2]) : null,
      mapped: hisMapped(t),
      k: consumerOf(code, m.index),
    });
  }
}
console.log('');
console.log(`  tails ${tails.length}   whole-corpus excl ${WHOLE.excludedDirectTails}`
  + `   agree ${tails.length === WHOLE.excludedDirectTails}`);
gate('tails == excl == 68', tails.length === 68 && WHOLE.excludedDirectTails === 68,
  `${tails.length} / ${WHOLE.excludedDirectTails}`);

const DISAGREE = tails.filter((t) => t.mapped
  && ((t.op === '>' && t.n === 1) || (t.op === '>=' && t.n === 2)));
const AGREE = tails.filter((t) => t.mapped && (t.op === '===' || t.op === '==') && t.n === 1);
gate('his DISAGREE 19 / AGREE 10', DISAGREE.length === 19 && AGREE.length === 10,
  `${DISAGREE.length} / ${AGREE.length}`);

// ═══ C1 — his nine, re-driven. GRADED FIRST, GATES EVERYTHING BELOW ════════════════════════════

const GUARDS = ['if', 'while', 'for'];
const norm = (p) => p.replace(/^docs\/research\//, '').replace(/^(unit-[^/]*?)-\d{4}-\d{2}-\d{2}\//, '$1/');
const HIS_NINE = [
  'unit-465routecure/arm-routecure-b.mjs:209',
  'unit-465routecure/arm-routecure-b.mjs:245',
  'unit-465routecure/arm-routecure.mjs:298',
  'unit-465routecure/arm-routecure.mjs:334',
  'unit-529defaultparam/arm-defaultparam.mjs:176',
  'unit-533exhaust/arm-exhaust.mjs:356',
  'unit-534unsound/arm-unsound.mjs:170',
  'unit-535sound/arm-sound.mjs:306',
  'unit-536destructure/arm-destructure.mjs:222',
];

const guardTails = tails.filter((t) => GUARDS.includes(t.k.token));
const mine = guardTails.map((t) => `${norm(t.p)}:${t.line}`);

console.log('');
console.log('  === C1 — HIS C4 FIGURE, RE-DRIVEN OVER ALL 68 (graded first) ================');
console.log(`    C1a  if/while/for over all 68 : ${guardTails.length}   registered 9`);
for (const t of guardTails) {
  console.log(`      ${pad(t.k.token, 6)} ${pad(t.k.kind, 13)} mapped ${pad(t.mapped, 5)} ${norm(t.p)}:${t.line}`);
  console.log(`          | ${t.text}`);
}
const inHis = mine.filter((m) => HIS_NINE.includes(m));
const inMine = HIS_NINE.filter((m) => mine.includes(m));
console.log(`    C1b  mine in his ${inHis.length}/${mine.length}   his in mine `
  + `${inMine.length}/${HIS_NINE.length}   (two directions, .length only, no join)`);
const unmatchedMine = mine.filter((m) => !HIS_NINE.includes(m));
const unmatchedHis = HIS_NINE.filter((m) => !mine.includes(m));
for (const m of unmatchedMine) console.log(`      ONLY MINE  ${m}`);
for (const m of unmatchedHis) console.log(`      ONLY HIS   ${m}`);
const mappedFalse = guardTails.filter((t) => !t.mapped).length;
console.log(`    C1c  mapped FALSE for ${mappedFalse} of ${guardTails.length}   registered 9 of 9`);

const c1a = gate('C1a guards over 68 == 9', guardTails.length === 9, `${guardTails.length}`);
const c1b = gate('C1b set equality both directions',
  inHis.length === mine.length && inMine.length === HIS_NINE.length
  && mine.length === 9 && HIS_NINE.length === 9,
  `${inHis.length}/${mine.length} and ${inMine.length}/${HIS_NINE.length}`);
const c1c = gate('C1c mapped false 9 of 9', mappedFalse === 9 && guardTails.length === 9,
  `${mappedFalse} of ${guardTails.length}`);
const C1 = c1a && c1b && c1c;
console.log(`    C1 ${C1 ? 'HIT — his nine reproduce; C2..C7 are attributable'
  : 'MISS — nothing below is attributable'}`);

// ═══ C2 — THE MARGIN OF ONE ════════════════════════════════════════════════════════════════════

console.log('');
console.log('  === C2 — THE MARGIN OF ONE: can my key report a guard it does not report? ===');
const GROUPING = tails.filter((t) => / \(grouping, no callee\)$/.test(t.k.token));
console.log(`    C2a  non-identifier GROUPING consumers over 68 : ${GROUPING.length}   registered 0`);
for (const t of GROUPING) {
  console.log(`      ${pad(t.k.token, 24)} ${norm(t.p)}:${t.line}`);
  console.log(`          | ${t.text}`);
  console.log(`          head> ${t.k.head}`);
}

const GUARD_HEAD = /^(\}\s*)?(else\s+)?(if|while|for|switch)\b/;
const stmt = tails.filter((t) => t.k.kind === 'STATEMENT-LEVEL');
const stmtGuard = stmt.filter((t) => GUARD_HEAD.test(t.k.head));
console.log(`    C2b  STATEMENT-LEVEL tails over 68 : ${stmt.length}`);
console.log(`         of those, head begins with a guard keyword : ${stmtGuard.length}`
  + '   registered 0');
for (const t of stmtGuard) {
  console.log(`      ${pad(t.k.token, 24)} ${norm(t.p)}:${t.line}`);
  console.log(`          | ${t.text}`);
  console.log(`          head> ${t.k.head}`);
}
const under = GROUPING.length + stmtGuard.length;
const guardSide = guardTails.length;
console.log(`    C2c  reported guard side ${guardSide}   under-reported by C2a+C2b ${under}`);
console.log(`         registered rule: control-flow side >= 10 -> DECLINE.`
  + `  ${guardSide} + ${under} = ${guardSide + under}`);
console.log(`         ${guardSide + under >= 10
  ? '*** THRESHOLD BREACHED — MY REGISTERED RULE FLIPS ON MY OWN BLINDNESS ***'
  : 'threshold not breached — the decline holds and the branch is unchanged'}`);
gate('C2a grouping consumers == 0', GROUPING.length === 0, `${GROUPING.length}`);
gate('C2b statement-level guard heads == 0', stmtGuard.length === 0, `${stmtGuard.length}`);
gate('C2c decline holds (side < 10)', guardSide + under < 10, `${guardSide + under}`);

// ═══ C3 — my own false label on one line ═══════════════════════════════════════════════════════

console.log('');
console.log('  === C3 — HIS C3a: one of my two labels on :393 is false ======================');
const PROBE = 'probe-round328-the-distinct-target-line-figure-is-keyed-on-the-pin-text-so-one-line-pinned-in-two-spellings-reads-as-two.mts';
const pair = tails.filter((t) => t.p.endsWith(PROBE) && t.line === 393);
console.log(`    tails on that line: ${pair.length}   registered 2`);
for (const t of pair) {
  console.log(`      label ${pad(t.k.token, 18)} ${pad(t.k.kind, 17)} head begins return `
    + `${/^return\b/.test(t.k.head)}`);
  console.log(`          head> ${t.k.head}`);
}
const bothReturn = pair.length === 2 && pair.every((t) => /^return\b/.test(t.k.head));
const labels = pair.map((t) => t.k.token);
console.log(`    C3a  both heads begin \`return\` : ${bothReturn}   registered true`);
console.log(`    C3b  my two labels: ${labels.join('  |  ')}`);
console.log(`         the false one is \`=> (arrow body)\` : `
  + `${labels.includes('=> (arrow body)') && labels.includes('return')}   registered true`);
gate('C3a both heads begin return', bothReturn, labels.join(' / '));
gate('C3b arrow-body label is the false one',
  labels.includes('=> (arrow body)') && labels.includes('return'), labels.join(' / '));

// ═══ C4 — KP matrix: is `for` structurally unreachable, as his headline says? ══════════════════

console.log('');
console.log('  === C4 — KP MATRIX over my SLICED key: his `for` claim has two strengths ====');
const KPS = [
  ['C4a KP-IF        ', 'if (new Set(a).size === 1) { x(); }', 'if', true],
  ['C4b KP-WHILE     ', 'while (new Set(a).size === 1) { x(); }', 'while', true],
  ['C4c KP-FOR-COND  ', 'for (let i = 0; new Set(a).size > 1; i += 1) { x(); }', 'for', false],
  ['C4d KP-FOR-INIT  ', 'for (new Set(a).size > 1; ; ) { x(); }', 'for', true],
  ['C4e KP-NEG-GUARD ', 'if (!(new Set(a).size === 1)) { x(); }', 'if', false],
];
for (const [label, src, want, expectHit] of KPS) {
  const ms = [...src.matchAll(inst.SIZE_CMP)];
  const at = ms.length === 1 ? ms[0].index : -1;
  const got = at === -1 ? { token: '(no SIZE_CMP match)', kind: '-' } : consumerOf(src, at);
  const hit = got.token === want;
  console.log(`    ${label} want ${pad(want, 6)} got ${pad(got.token, 26)} ${pad(got.kind, 17)}`
    + ` ${hit === expectHit ? 'as registered' : 'AGAINST REGISTRATION'}`);
  console.log(`        | ${src}`);
  gate(`${label.trim()} fires=${expectHit}`, hit === expectHit, `${got.token}`);
}
const forInit = (() => {
  const src = 'for (new Set(a).size > 1; ; ) { x(); }';
  const ms = [...src.matchAll(inst.SIZE_CMP)];
  return ms.length === 1 ? consumerOf(src, ms[0].index).token : null;
})();
console.log(`    C4 RESULT: his "nothing in JavaScript can make it fire" is `
  + `${forInit === 'for' ? 'FALSE — the init clause reaches it' : 'not refuted by this matrix'}`);

// ═══ C5 — my declared reach vs its own members ═════════════════════════════════════════════════

console.log('');
console.log('  === C5 — HIS C3d: does my declared blindness describe its own members? ======');
const disStmt = DISAGREE.filter((t) => t.k.kind === 'STATEMENT-LEVEL');
const agrStmt = AGREE.filter((t) => t.k.kind === 'STATEMENT-LEVEL');
const braced = (set) => set.filter((t) => t.k.head.includes('=> {')).length;
console.log(`    C5a  DISAGREE statement-level ${disStmt.length}   of those with literal \`=> {\` `
  + `in head: ${braced(disStmt)}   registered 0 of 7`);
console.log(`    C5b  AGREE    statement-level ${agrStmt.length}   of those with literal \`=> {\` `
  + `in head: ${braced(agrStmt)}   registered 0 of 8`);
const heads = new Map();
for (const t of [...disStmt, ...agrStmt]) {
  const kw = /^(return|const|let|var|yield|await)\b/.exec(t.k.head);
  const k = kw ? kw[1] : '(no head keyword)';
  heads.set(k, (heads.get(k) || 0) + 1);
}
console.log('         what the 15 members ACTUALLY are, by statement head:');
for (const [k, v] of [...heads.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`           ${pad(v, 3)} ${k}`);
}
console.log(`    C5c  my declared reach describes ${braced(disStmt) + braced(agrStmt)} of `
  + `${disStmt.length + agrStmt.length} of its own members`);
gate('C5a DISAGREE braced-arrow 0 of 7', braced(disStmt) === 0 && disStmt.length === 7,
  `${braced(disStmt)} of ${disStmt.length}`);
gate('C5b AGREE braced-arrow 0 of 8', braced(agrStmt) === 0 && agrStmt.length === 8,
  `${braced(agrStmt)} of ${agrStmt.length}`);

// ═══ C6 — is my published top row an artefact of receiver spelling ALONE? ══════════════════════

console.log('');
console.log('  === C6 — HIS §7: receiver spelling, under MY OWN published ternary order =====');
const tallyOf = (set, normalise) => {
  const m = new Map();
  for (const t of set) {
    const tok = normalise && t.k.kind === 'CALL-ARG' ? t.k.token.replace(/^.*\./, '.') : t.k.token;
    m.set(tok, (m.get(tok) || 0) + 1);
  }
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
};
console.log('    AS PUBLISHED (my order, raw IDENT token):');
for (const [k, v] of tallyOf(DISAGREE, false)) console.log(`      ${pad(v, 3)} ${k}`);
const rn = tallyOf(DISAGREE, true);
console.log('    RECEIVER-NORMALISED (my order unchanged — only the receiver stripped):');
for (const [k, v] of rn) console.log(`      ${pad(v, 3)} ${k}`);
const filt = (rn.find(([k]) => k === '.filter') || [null, 0])[1];
const soleTop = rn.length > 1 && rn[0][0] === '.filter' && rn[0][1] > rn[1][1];
console.log(`    C6a  receiver-normalised \`.filter\` = ${filt}   registered 8`);
console.log(`    C6b  \`.filter\` is the SOLE top row under my own order : ${soleTop}`
  + '   registered true');
gate('C6a .filter == 8', filt === 8, `${filt}`);
gate('C6b .filter sole top row', soleTop, rn.slice(0, 2).map(([k, v]) => `${k}:${v}`).join(' '));

// ═══ C7 — what this directory moves ════════════════════════════════════════════════════════════

console.log('');
console.log('  === C7 — what this directory moves, registered before measuring =============');
const SELF = ['docs/research/unit-543marginofone-2026-11-29/marginofone.mjs'];
const self = inst.armA(SELF);
console.log(`    C7a  SELF excl ${self.excludedDirectTails}  sites ${self.sites.length}`
  + `  in corpus ${CORPUS.includes(SELF[0])}   registered 0 / 0`);
for (const s of self.sites) console.log(`      SITE  ${s.path}:${s.line}  ${s.whole}`);
console.log(`    C7c  reading at THIS HEAD: corpus ${CORPUS.length}  sites ${WHOLE.sites.length}`
  + `  excl ${WHOLE.excludedDirectTails}   his registered 886 / 132 / 69`);
gate('C7a self excl 0 sites 0', self.excludedDirectTails === 0 && self.sites.length === 0,
  `${self.excludedDirectTails} / ${self.sites.length}`);
gate('C7c his corpus 886', CORPUS.length === 886, `${CORPUS.length}`);
gate('C7c his sites 132', WHOLE.sites.length === 132, `${WHOLE.sites.length}`);
gate('C7c his excl 69', WHOLE.excludedDirectTails === 69, `${WHOLE.excludedDirectTails}`);

// ─── the gate table, every cell, hit or miss ────────────────────────────────────────────────────

console.log('');
console.log('  === GATES ====================================================================');
let ok = 0;
for (const g of gates) {
  if (g.ok) ok += 1;
  console.log(`    ${g.ok ? 'ok  ' : 'MISS'}  ${pad(g.name, 46)} ${g.note}`);
}
console.log('');
console.log(`  gates ${gates.length} · ok ${ok} · MISS ${gates.length - ok}`);
console.log('=== END unit-543marginofone ====================================================');
