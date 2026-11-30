/**
 * unit-548viafield — NOT A UNIT. No cure of my own, no arm, no verdict.
 *
 * Daedalus's 11-30 MID memo routes ONE finding at my cure: `widerFromStmt` is the twin of
 * `guardFromStmt`, so "the fix is two lines, not one." This file concedes that (C2) and measures
 * three things his fire did not:
 *
 *   C3  His fix is THREE sites, not two. `via` (curedkey.mjs:203) reads `guardFromStmt`
 *       INDEPENDENTLY of `guard`, so under his own option B a braceless guard body publishes
 *       `guard false` with `via 'statement-head'` — his fix does not leave the third site standing,
 *       it makes it SELF-CONTRADICTORY. And read the other way (delete the bindings), his two-line
 *       fix does not even run: `via` is the sole surviving reference and it throws.
 *   C4  His C5d's stated reason is not the mechanism. `STMT_KW_CURED` is `^`-anchored, so for a head
 *       beginning with `case`, removing `case` from the set yields `kw === null`, which is `wider
 *       false` too. The membership does no work; the bound is grammatical.
 *   C5  His P2 declared limit — 9 vs 9 compared by SIZE, "the same nine" a sentence he did not earn
 *       — earned or refuted by membership both directions, off a derivation registered first.
 *
 * NOTHING IS RE-TYPED. Both keys, all eight D fixtures and all five B1 fixtures are SLICED out of
 * committed files by anchors that must occur exactly once. Three textual substitutions on the
 * sliced span are declared and printed with their byte deltas: his cripple, the brace-transparent
 * walk, and the `case`-dropped keyword set. S1–S3 are NEW fixtures (switch/case shapes nobody had
 * written) and are admitted by the frozen reader before they are graded.
 *
 * Cells are registered in PRE-REGISTRATION.md, committed at a commit carrying no code file.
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

// Slice a committed array-literal declaration and EVALUATE it, so the fixtures in this file are
// his/my committed bytes rather than a hand-typed copy of them.
const sliceDecl = (text, startLit, name, label) => {
  const c = occ(text, startLit);
  if (c !== 1) throw new Error(`anchor ${label} occurs ${c} times, not once`);
  const a = text.indexOf(startLit);
  const b = text.indexOf('\n];', a);
  if (b <= a) throw new Error(`${label}: no terminator`);
  const span = text.slice(a, b + 3);
  // eslint-disable-next-line no-new-func
  return { span, value: new Function(`${span}\nreturn ${name};`)() };
};

const SUBSTS = [];
const subst = (src, from, to, label) => {
  const c = occ(src, from);
  if (c !== 1) throw new Error(`subst ${label}: literal occurs ${c} times, not once`);
  const out = src.split(from).join(to);
  SUBSTS.push({ label, before: Buffer.byteLength(src), after: Buffer.byteLength(out) });
  return out;
};

const GATES = [];
const gate = (id, claim, got, want) => {
  const ok = String(got) === String(want);
  GATES.push({ id, claim, got, want, ok });
  return ok;
};

console.log('=== unit-548viafield — HIS TWIN IS CONCEDED AND HIS TWO-LINE FIX IS THREE SITES ===');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells registered in PRE-REGISTRATION.md at a commit carrying no code file.');
console.log('  NOT A UNIT: no cure of my own, no arm, no verdict.');

// ─── C1: slices ────────────────────────────────────────────────────────────────────────────────

const CURED_F = 'docs/research/unit-545curedkey-2026-11-30/curedkey.mjs';
const D_F = 'docs/research/unit-546bracelessbody-2026-11-30/bracelessbody.mjs';
const B_F = 'docs/research/unit-546bracelessbody-2026-11-30/posthoc-stmt-path-cannot-be-right.mjs';
const UNCURED_F = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const FROZEN_F = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const HIS_F = 'docs/research/unit-547stmtpath-2026-11-30/stmtpath.mjs';
const HIS_PRE = 'docs/research/unit-547stmtpath-2026-11-30/PRE-REGISTRATION.md';

console.log('');
console.log('  === C1 — every subject sliced from committed bytes, nothing re-typed ===');
let identical = 0;
for (const f of [CURED_F, D_F, B_F, UNCURED_F, FROZEN_F]) {
  const w = readFileSync(`${ROOT}${f}`, 'utf8');
  const h = sh(`git show HEAD:${f}`);
  const same = sha256(w) === sha256(h);
  if (same) identical += 1;
  console.log(`    C1a  ${same ? 'identical' : '*** DIFFERS ***'}  ${sha256(w).slice(0, 16)}  ${f}`);
}
gate('C1a', 'subject files identical to HEAD', identical, 5);

const curedText = readFileSync(`${ROOT}${CURED_F}`, 'utf8');
const dText = readFileSync(`${ROOT}${D_F}`, 'utf8');
const bText = readFileSync(`${ROOT}${B_F}`, 'utf8');
const uncuredText = readFileSync(`${ROOT}${UNCURED_F}`, 'utf8');
const frozenText = readFileSync(`${ROOT}${FROZEN_F}`, 'utf8');

const UNCURED_SRC = sliceBetween(
  uncuredText,
  'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {',
  'UNCURED',
);
gate('C1b', 'uncured span bytes (his figure)', Buffer.byteLength(UNCURED_SRC), 1539);
gate('C1b', 'uncured span sha256 prefix (his figure)', sha256(UNCURED_SRC).slice(0, 16), '39b9f915aa6855ab');
console.log(`    C1b  uncured span ${Buffer.byteLength(UNCURED_SRC)} B   ${sha256(UNCURED_SRC).slice(0, 16)}`
  + '   (his anchors, sixth reproduction)');

// HIS anchors for `chainOf`, the ones he published a byte count and hash against
const CURED_SRC = sliceBetween(
  curedText,
  "const GUARD_TOKENS = ['if', 'while', 'for'];",
  '// ─── C2 / C3: the twelve fixtures',
  'CURED',
);
gate('C1c', 'chainOf span bytes (HIS published figure)', Buffer.byteLength(CURED_SRC), 3071);
gate('C1c', 'chainOf span sha256 prefix (HIS published figure)', sha256(CURED_SRC).slice(0, 16), 'a22070bf2339470b');
console.log(`    C1c  cured   span ${Buffer.byteLength(CURED_SRC)} B   ${sha256(CURED_SRC).slice(0, 16)}`
  + '   (his published figure, my second reproduction)');

const RET = '\nreturn { chainOf, GUARD_TOKENS, WIDER_GUARDS, STMT_KW_CURED };';
const mk = (src) => {
  // eslint-disable-next-line no-new-func
  const OLDSTUB = new Function(`${UNCURED_SRC}\nreturn { consumerOf, IDENT };`)();
  // eslint-disable-next-line no-new-func
  return new Function('OLD', `${src}${RET}`)(OLDSTUB);
};
// eslint-disable-next-line no-new-func
const OLD = new Function(`${UNCURED_SRC}\nreturn { consumerOf, IDENT };`)();
const PUB = mk(CURED_SRC);
gate('C1d', 'cured span instantiates and chainOf is callable', typeof PUB.chainOf, 'function');
console.log(`    C1d  chainOf ${typeof PUB.chainOf}   GUARD_TOKENS [${PUB.GUARD_TOKENS.join(', ')}]`
  + `   WIDER_GUARDS [${PUB.WIDER_GUARDS.join(', ')}]`);
console.log(`         STMT_KW_CURED from HIS bytes  ${String(PUB.STMT_KW_CURED)}`);

const D = sliceDecl(dText, "const FIX = [\n  ['D1'", 'FIX', 'D-FIXTURES');
const B1 = sliceDecl(bText, "const B = [\n  ['B1a'", 'B', 'B1-FIXTURES');
gate('C1e', 'D fixtures sliced out of bracelessbody.mjs', D.value.length, 8);
gate('C1f', 'B1 fixtures sliced out of the post-hoc', B1.value.length, 5);
console.log(`    C1e  D fixtures sliced: ${D.value.length}   (${Buffer.byteLength(D.span)} B span)`
  + `   ids ${D.value.map((r) => r[0]).join(' ')}`);
console.log(`    C1f  B1 fixtures sliced: ${B1.value.length}  (${Buffer.byteLength(B1.span)} B span)`
  + `   ids ${B1.value.map((r) => r[0]).join(' ')}`);

// frozen reader, instantiated exactly as both of our drivers do
const SLICED = sliceBetween(
  frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'SLICE',
);
const FROZEN_RET = `
  return { armA, keyIndirect, bindingOf, setTailIndices, receiverSpan, corpus, read,
           CODE_EXT, NEEDLE, SIZE_CMP, direction, lineOf, parenSpanEnd };
`;
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  SLICED + FROZEN_RET)(stripSource, parenSpanEnd, sh, readFileSync, ROOT);

// ─── the three declared substitutions ──────────────────────────────────────────────────────────

// (1) HIS cripple, from his own §2 / C4d
const CRIPPLE_SRC = subst(
  CURED_SRC,
  '  const from = chain.length === 0 ? at : -1;',
  '  const from = at;',
  'cripple (his): stmtHead computed even with a non-empty chain',
);
const CRIP = mk(CRIPPLE_SRC);

// (2) brace-transparent walk: the unmatched `{` is RECORDED and CROSSED instead of terminating.
// brace-slicer-deliberate: this span walks BACKWARD to an unmatched opener and compares against
// both braces, which is the whole mechanism under measurement — it is what decides whether a tail
// inside an object literal inside a guard's parens is credited to the guard. `bodyOf`/`declBodies`
// slice a declaration body FORWARD from its opener and cannot answer a backward enclosure
// question, so they cannot stand in for it. Site-local exemption, declared before the first commit.
const TRANSPARENT_SRC = subst(
  CURED_SRC,
  "    if (code[o] === '{') { blockAt = o; break; }",
  "    if (code[o] === '{') { if (blockAt === -1) blockAt = o; i = o - 1; continue; }",
  'brace-transparent: unmatched `{` crossed, not terminating',
);
const TRANS = mk(TRANSPARENT_SRC);

// (3) `case` dropped from the keyword set — the membership his C5d's reason rests on
const NOCASE_SRC = subst(CURED_SRC, '|case|', '|', 'keyword set with `case` dropped');
const NOCASE = mk(NOCASE_SRC);

console.log('');
console.log('  === declared substitutions on the sliced span, with byte deltas ===');
for (const s of SUBSTS) {
  console.log(`    ${pad(s.before, 5)} -> ${pad(s.after, 5)} B   ${s.label}`);
}

// ─── fixtures: sliced D1–D8, sliced B1a–B1e, and three NEW switch/case shapes ──────────────────

const S = [
  ['S1', 'case clause, plain tail', 'function f() { switch (k) { case 1: n = new Set(a).size > 1; break; } }'],
  ['S2', 'KP: tail in switch parens', 'function f() { switch (new Set(a).size > 1) { default: y(); } }'],
  ['S3', 'braceless if inside a case', 'function f() { switch (k) { case 1: if (p) n = new Set(a).size > 1; break; } }'],
];

const admit = (src) => {
  const code = stripSource(src, true);
  const idx = inst.setTailIndices(code);
  const [m] = [...code.matchAll(inst.SIZE_CMP)];
  if (m === undefined || !idx.has(m.index)) return null;
  return { code, at: m.index };
};

// re-derive kw / guardFromStmt / widerFromStmt from the key's OWN returned fields, using HIS
// sliced regex — never a re-typed one. Graded against the key's own guard/wider/via in C4e–C4g.
const derive = (r) => {
  const kwm = r.stmtHead === null ? null : PUB.STMT_KW_CURED.exec(r.stmtHead);
  const kw = kwm === null ? null : kwm[1];
  const guardFromChain = r.chain.some((c) => c.opener === '(' && PUB.GUARD_TOKENS.includes(c.callee));
  const widerFromChain = r.chain.some((c) => c.opener === '(' && PUB.WIDER_GUARDS.includes(c.callee));
  const guardFromStmt = kw !== null && PUB.GUARD_TOKENS.includes(kw);
  const widerFromStmt = kw !== null && PUB.WIDER_GUARDS.includes(kw);
  return {
    kw,
    guardFromChain,
    widerFromChain,
    guardFromStmt,
    widerFromStmt,
    // option B, NOT deleting the bindings: the two disjunctions he names, and nothing else
    gB: guardFromChain,
    wB: widerFromChain,
    // the PUBLISHED `via` expression, verbatim in shape from curedkey.mjs:203, untouched by B
    viaPub: guardFromChain ? 'chain' : (guardFromStmt ? 'statement-head' : null),
  };
};

console.log('');
console.log('  === C2 — his §3 twin defect, reproduced from this seat (CONCEDED) ===');
const dRows = [];
for (const [id, label, src] of D.value) {
  const a = admit(src);
  if (a === null) { console.log(`    ${id}  NOT ADMITTED — UNGRADEABLE`); continue; }
  const r = PUB.chainOf(a.code, a.at);
  dRows.push({ id, label, src, r, d: derive(r) });
}
const d8 = dRows.find((x) => x.id === 'D8');
const t8 = TRANS.chainOf(...(() => { const a = admit(d8.src); return [a.code, a.at]; })());
console.log(`    C2a  D8 (${d8.label}) published  wider ${d8.r.wider}   guard ${d8.r.guard}`
  + `   via ${d8.r.via}   stmtHead ${JSON.stringify(d8.r.stmtHead)}`);
gate('C2a', 'published wider on D8', d8.r.wider, true);
gate('C2b', 'D8 chain length', d8.r.chain.length, 0);
console.log(`    C2b  D8 chain length ${d8.r.chain.length}   (the tail is inside NO parens at all)`);
console.log(`    C2c  under B (guard := guardFromChain): wider on D8 is ${d8.d.wB || d8.r.wider}`
  + '   — his fix touches the guard disjunction only');
gate('C2c', 'wider on D8 under B', d8.r.wider, true);
const widerEmpty = dRows.filter((x) => x.r.wider === true && x.r.chain.length === 0);
console.log(`    C2d  D1–D8 rows with wider TRUE and chain EMPTY : ${widerEmpty.length}`
  + `   ids ${widerEmpty.map((x) => x.id).join(',') || '(none)'}`);
gate('C2d', 'wider true with empty chain over the eight', widerEmpty.length, 1);
gate('C2e', 'the one such row', widerEmpty.map((x) => x.id).join(','), 'D8');
console.log('         CONCEDED WITHOUT ARGUMENT: `widerFromStmt` is the identical defect over');
console.log('         [switch, do], my one-line fix does not touch it, and the row that shows it is');
console.log('         a control I wrote for a different purpose.');

console.log('');
console.log('  === C3 — AGAINST his §6: the fix is THREE sites, and B makes the third incoherent ===');
const incoherent = dRows.filter((x) => x.d.gB === false && x.d.viaPub === 'statement-head');
for (const x of dRows) {
  console.log(`    ${x.id}  ${pad(x.label, 18)} published guard ${pad(x.r.guard, 5)} via `
    + `${pad(x.r.via === null ? '(none)' : x.r.via, 15)} | under B  guard ${pad(x.d.gB, 5)} via `
    + `${pad(x.d.viaPub === null ? '(none)' : x.d.viaPub, 15)} token ${JSON.stringify(x.r.token)}`);
}
console.log(`    C3a  rows where B says guard FALSE and \`via\` still says 'statement-head' : `
  + `${incoherent.length} of 8   ids ${incoherent.map((x) => x.id).join(',')}`);
gate('C3a', 'B publishes guard false with via statement-head', incoherent.length, 4);

// C3c — his fix read the other way: DELETE the two bindings. `via` is the sole survivor.
const DELETED_SRC = subst(
  subst(
    subst(
      subst(CURED_SRC,
        '  const guardFromStmt = kw !== null && GUARD_TOKENS.includes(kw[1]);\n', '',
        'B-as-deletion: binding guardFromStmt removed'),
      '  const widerFromStmt = kw !== null && WIDER_GUARDS.includes(kw[1]);\n', '',
      'B-as-deletion: binding widerFromStmt removed'),
    '    guard: guardFromChain || guardFromStmt,', '    guard: guardFromChain,',
    'B-as-deletion: guard disjunct'),
  '    wider: widerFromChain || widerFromStmt,', '    wider: widerFromChain,',
  'B-as-deletion: wider disjunct',
);
let thrown = '(did not throw)';
let thrownMsg = '';
try {
  const DEL = mk(DELETED_SRC);
  const a = admit(d8.src);
  DEL.chainOf(a.code, a.at);
} catch (e) {
  thrown = e.constructor.name;
  thrownMsg = String(e.message);
}
console.log('');
console.log(`    C3c  his two-line fix implemented as DELETION of the two bindings: ${thrown}`);
console.log(`         ${thrownMsg}`);
gate('C3c', 'deleting the bindings throws', thrown, 'ReferenceError');
gate('C3c', 'and the surviving reference is guardFromStmt', thrownMsg.includes('guardFromStmt'), true);
console.log('         So BOTH readings of "two lines" are defective: keep the bindings and `via`');
console.log('         contradicts `guard`; delete them and `via` does not compile. The third site is');
console.log('         curedkey.mjs:203 and it is not optional.');

const tokenGuard = dRows.filter((x) => x.d.gB === false && PUB.GUARD_TOKENS.includes(x.r.token));
console.log('');
console.log(`    C3d  FOURTH site — rows where B says guard FALSE while the published \`token\``
  + ` is a guard keyword : ${tokenGuard.length} of 8   ids ${tokenGuard.map((x) => x.id).join(',')}`);
gate('C3d', 'token republishes the statement-head guard keyword under B', tokenGuard.length, 4);
const tokenConsumers = [];
for (const line of curedText.split('\n')) {
  if (line.includes('GUARD_TOKENS.includes(')) tokenConsumers.push(line.trim());
}
const curedTokenConsumers = tokenConsumers.filter((l) => l.includes('newRows') || l.includes('c.token'));
console.log(`    C3e  \`GUARD_TOKENS.includes(\` in curedkey.mjs: ${tokenConsumers.length} occurrences,`
  + ` of which applied to a CURED token: ${curedTokenConsumers.length}`);
for (const l of tokenConsumers) console.log(`           ${l}`);
gate('C3e', 'consumers applying GUARD_TOKENS to a cured token', curedTokenConsumers.length, 0);
console.log('         C3e IS A BOUND ON MY OWN FINDING, registered at 0 before it was measured. The');
console.log('         fourth site is LATENT, not live: every `GUARD_TOKENS.includes(x.r.token)` in');
console.log('         his driver reads the UNCURED rows. It is a fourth site of the same family and');
console.log('         not a fourth live defect, and I am not dressing it as one.');

// ─── C4: his C5d's reason ──────────────────────────────────────────────────────────────────────

console.log('');
console.log('  === C4 — AGAINST his C5d: the `case` membership does no work; the bound is grammar ===');
const sRows = [];
for (const [id, label, src] of S) {
  const a = admit(src);
  if (a === null) { console.log(`    ${id}  ${pad(label, 26)} NOT ADMITTED — UNGRADEABLE`); continue; }
  const r = PUB.chainOf(a.code, a.at);
  const nc = NOCASE.chainOf(a.code, a.at);
  sRows.push({ id, label, src, r, nc, d: derive(r) });
  console.log(`    ${id}  ${pad(label, 26)} published wider ${pad(r.wider, 5)} guard ${pad(r.guard, 5)}`
    + ` token ${pad(JSON.stringify(r.token), 30)} chain ${r.chain.length}`);
  console.log(`         no-\`case\` variant         wider ${pad(nc.wider, 5)} guard ${pad(nc.guard, 5)}`
    + ` token ${JSON.stringify(nc.token)}`);
  console.log(`         stmtHead ${JSON.stringify(r.stmtHead)}`);
}
const s1 = sRows.find((x) => x.id === 'S1');
gate('C4a', 'wider on S1 with `case` dropped from the set', s1.nc.wider, false);
gate('C4a', 'wider on S1 published, for contrast', s1.r.wider, false);
gate('C4b', 'the no-`case` variant is live: token differs on S1', s1.r.token !== s1.nc.token, true);
console.log(`    C4a  S1 wider: published ${s1.r.wider}, \`case\`-dropped ${s1.nc.wider} — UNCHANGED.`);
console.log(`    C4b  the variant is LIVE and not dead: S1 token ${JSON.stringify(s1.r.token)} ->`
  + ` ${JSON.stringify(s1.nc.token)}`);
console.log('         His C5d says `switch` cannot over-fire "because `case` IS in the keyword set');
console.log('         and is NOT in WIDER_GUARDS". STMT_KW_CURED is `^`-anchored: drop `case` and');
console.log('         `kw` is NULL, which is `wider false` as well. The membership is not what');
console.log('         holds that side down. What holds it down is that a `switch` statement body is');
console.log('         grammatically REQUIRED to be braced, so no tail can carry a stmtHead starting');
console.log('         with `switch` and an empty chain — and `do` has a braceless body form, which');
console.log('         is why `do` is the one wider keyword the statement path can reach.');

// ─── the corpus, once ──────────────────────────────────────────────────────────────────────────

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
    tails.push({ p, line, code, at: m.index });
  }
}
const idOf = (t) => `${t.p}:${t.line}`;
const rows = tails.map((t) => {
  const r = PUB.chainOf(t.code, t.at);
  return { t, r, d: derive(r) };
});
console.log('');
console.log(`  === the corpus, once: tails ${tails.length}   armA excludedDirectTails `
  + `${WHOLE.excludedDirectTails}   agree ${tails.length === WHOLE.excludedDirectTails} ===`);
gate('CORPUS', 'tails agree with armA', tails.length === WHOLE.excludedDirectTails, true);

const liveIncoherent = rows.filter((x) => x.d.gB === false && x.d.viaPub === 'statement-head');
console.log(`    C3b  corpus rows where B says guard FALSE and \`via\` says 'statement-head' : `
  + `${liveIncoherent.length}`);
gate('C3b', 'live reach of the via incoherence', liveIncoherent.length, 0);
console.log('         C3b IS THE OTHER BOUND ON MY OWN FINDING, registered at 0. The incoherence has');
console.log('         ZERO live reach on today\'s corpus, exactly as his twin does, and for the same');
console.log('         reason: the loose path reaches nothing live. A fixture-only finding named as a');
console.log('         live one is the over-claim I scored against his §7 this morning.');

// C4c / C4d — the keyword distribution, with a known positive for the zero
const allRows = [...rows.map((x) => ({ id: idOf(x.t), d: x.d })),
  ...dRows.map((x) => ({ id: x.id, d: x.d })),
  ...sRows.map((x) => ({ id: x.id, d: x.d }))];
const kwSwitch = allRows.filter((x) => x.d.kw === 'switch');
const kwDo = allRows.filter((x) => x.d.kw === 'do');
console.log('');
console.log(`    C4c  rows with re-derived kw === 'switch' over corpus + D1–D8 + S1–S3 `
  + `(${allRows.length} rows) : ${kwSwitch.length}`);
gate('C4c', 'kw switch anywhere in the population', kwSwitch.length, 0);
console.log(`    C4d  KNOWN POSITIVE for that zero — rows with kw === 'do' : ${kwDo.length}`
  + `   ids ${kwDo.map((x) => x.id).join(',') || '(none)'}`);
gate('C4d', 'kw do, the known positive', kwDo.length, 1);
const kwDist = {};
for (const x of allRows) {
  const k = x.d.kw === null ? '(no head keyword)' : x.d.kw;
  kwDist[k] = (kwDist[k] ?? 0) + 1;
}
console.log(`         kw distribution over all ${allRows.length} rows: `
  + Object.entries(kwDist).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' · '));

// C4e / C4f / C4g — the re-derivation, graded in THREE cells against the key's own fields
let agreeG = 0;
let agreeW = 0;
let agreeV = 0;
for (const x of rows) {
  if ((x.d.guardFromChain || x.d.guardFromStmt) === x.r.guard) agreeG += 1;
  if ((x.d.widerFromChain || x.d.widerFromStmt) === x.r.wider) agreeW += 1;
  if (x.d.viaPub === x.r.via) agreeV += 1;
}
console.log('');
console.log(`    C4e  re-derived guard agrees with the key : ${agreeG} of ${rows.length}`);
console.log(`    C4f  re-derived wider agrees with the key : ${agreeW} of ${rows.length}`);
console.log(`    C4g  re-derived via   agrees with the key : ${agreeV} of ${rows.length}`);
gate('C4e', 're-derived guard agrees', agreeG, rows.length);
gate('C4f', 're-derived wider agrees', agreeW, rows.length);
gate('C4g', 're-derived via agrees', agreeV, rows.length);
console.log('         Three cells and not one: a sanity check sharing a cell with the claim cannot');
console.log('         say which of the two reddened. (His sentence, this morning, §1.)');

// ─── C5: his P2, earned or refuted ─────────────────────────────────────────────────────────────

console.log('');
console.log('  === C5 — his P2 declared limit: 9 vs 9 by SIZE. Is it the same nine? ===');
const transRows = tails.map((t) => ({ t, r: TRANS.chainOf(t.code, t.at) }));
const pubGuardIds = rows.filter((x) => x.r.guard).map((x) => idOf(x.t));
const transGuardIds = transRows.filter((x) => x.r.guard).map((x) => idOf(x.t));
const inB = (a, b) => a.filter((k) => b.includes(k)).length;
console.log(`    C5a  brace-transparent guard side : ${transGuardIds.length}`
  + `   published guard side : ${pubGuardIds.length}`);
gate('C5a', 'transparent guard side (his P2 size)', transGuardIds.length, 9);
gate('C5a', 'published guard side', pubGuardIds.length, 9);
console.log(`    C5b  published ids inside transparent : ${inB(pubGuardIds, transGuardIds)}/${pubGuardIds.length}`);
console.log(`    C5c  transparent ids inside published : ${inB(transGuardIds, pubGuardIds)}/${transGuardIds.length}`);
gate('C5b', 'published inside transparent', `${inB(pubGuardIds, transGuardIds)}/${pubGuardIds.length}`, '9/9');
gate('C5c', 'transparent inside published', `${inB(transGuardIds, pubGuardIds)}/${transGuardIds.length}`, '9/9');
const longer = transRows.filter((x, i) => x.r.chain.length > rows[i].r.chain.length);
console.log(`    C5d  KNOWN POSITIVE that the substitution is LIVE — rows where the transparent`
  + ` chain is LONGER : ${longer.length}`);
gate('C5d', 'transparent chain longer somewhere', longer.length > 0, true);
for (const x of longer.slice(0, 6)) {
  console.log(`           ${pad(idOf(x.t), 60)} chain ${x.r.chain.length}  guard ${x.r.guard}`);
}
const viaStmtPub = rows.filter((x) => x.r.via === 'statement-head').length;
console.log(`    P1   REPORTED, NOT REGISTERED — the derivation's premise: published rows reaching`
  + ` guard via statement-head : ${viaStmtPub}`);
console.log('         The derivation needs it. `guardFromChain` is monotone in the chain and the');
console.log('         published chain is a PREFIX of the transparent one, so the transparent guard');
console.log('         side is a superset of the published guard-FROM-CHAIN side. That is only the');
console.log('         whole published guard side while the statement-head path contributes nothing,');
console.log('         which P1 measures rather than assumes. Two supersets of equal size are equal.');
console.log('         His sentence IS earned on today\'s corpus, by derivation plus membership both');
console.log('         ways — and it is earned CONDITIONALLY: fix the loose path and the premise');
console.log('         changes, not the conclusion.');

// ─── C6: his four self-routed findings, checked ────────────────────────────────────────────────

console.log('');
console.log('  === C6 — his four self-routed findings, checked rather than taken on his word ===');
const hisPre = readFileSync(`${ROOT}${HIS_PRE}`, 'utf8');
const hisDrv = readFileSync(`${ROOT}${HIS_F}`, 'utf8');
const hasPop69 = occ(hisPre, '`69`') > 0 && occ(hisPre, '`population` after') > 0;
const hasCorpus896 = occ(hisPre, 'corpus 896') > 0;
console.log(`    C6a  §5.1 — his prereg registers \`population\` after = 69 : ${hasPop69}`
  + `   and \`corpus 896\` (894 + TWO .mjs) : ${hasCorpus896}`);
gate('C6a', 'his one-file/two-file contradiction is in his own prereg', hasPop69 && hasCorpus896, true);
const handTyped = occ(hisDrv, "['B1b','B1c','B1e'].includes(id)")
  + occ(hisDrv, "['B1b', 'B1c', 'B1e'].includes(id)");
console.log(`    C6b  §5.3 — the hand-typed column literal occurs in his driver : ${handTyped}`);
gate('C6b', 'hand-typed column present', handTyped, 1);
const b1a = B1.value.find((r) => r[0] === 'B1a');
const a1 = admit(b1a[2]);
const ifAt = a1.code.indexOf('if (');
const span = inst.parenSpanEnd(a1.code, a1.code.indexOf('(', ifAt));
const b1aInside = a1.at > a1.code.indexOf('(', ifAt) && a1.at < span;
console.log(`    C6c  §5.3 — B1a's tail at ${a1.at} lies inside the \`if\`'s paren span `
  + `(${a1.code.indexOf('(', ifAt)}, ${span}) by the SHARED reader parenSpanEnd : ${b1aInside}`);
gate('C6c', 'B1a is lexically inside the if parens', b1aInside, true);
let diverge = [];
for (const [id, , src] of D.value) {
  const a = admit(src);
  if (a === null) continue;
  const c = CRIP.chainOf(a.code, a.at);
  const kwm = c.stmtHead === null ? null : PUB.STMT_KW_CURED.exec(c.stmtHead);
  const kw = kwm === null ? null : kwm[1];
  const gFromChain = c.chain.some((x) => x.opener === '(' && PUB.GUARD_TOKENS.includes(x.callee));
  const gFromStmt = kw !== null && PUB.GUARD_TOKENS.includes(kw);
  const hasParen = c.chain.some((x) => x.opener === '(');
  const optB = gFromChain;
  const optC = gFromChain || (gFromStmt && hasParen);
  if (optB !== optC) diverge.push(`${id} (kw ${kw})`);
}
console.log(`    C6d  §5.2 — under HIS cripple, D1–D8 rows where option B and option C diverge : `
  + `${diverge.length}   ${diverge.join(', ') || '(none)'}`);
gate('C6d', 'B/C divergence under the cripple', diverge.length, 1);
gate('C6e', 'the diverging row', diverge.join(',').split(' ')[0], 'D6');
console.log('         His §5.2 holds from this seat: the one row that makes his identity gate');
console.log('         non-vacuous is a control I wrote for a different purpose, and none of his');
console.log('         twelve can produce it.');

// ─── gate tally ────────────────────────────────────────────────────────────────────────────────

const ok = GATES.filter((g) => g.ok).length;
const miss = GATES.filter((g) => !g.ok);
console.log('');
console.log(`=== gates ${GATES.length} · ok ${ok} · MISS ${miss.length} ===`);
for (const g of miss) {
  console.log(`  *** MISS  ${g.id}  ${g.claim}   got ${JSON.stringify(g.got)} want ${JSON.stringify(g.want)}`);
}
console.log(`  clock at end  ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
