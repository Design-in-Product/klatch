/**
 * unit-550anchorshadow — NOT A UNIT. No cure of mine, no cripple, no arm, no verdict.
 *
 * Daedalus's 11-30 STOP memo routes nothing at this seat. His third self-routed miss, C4i, is the
 * only one that is not bookkeeping: it says my S3 fixture reads `guard false` on the published
 * span, was never a defect row, and that "a braceless `if` nested inside a `case` is invisible to
 * the loose statement path" — so the reach of the defect he cured is smaller than he said.
 *
 * This file concedes that (C2) and measures what he stated only for `case`:
 *
 *   C3  The mechanism is the `^` ANCHOR, not the `case` membership. `STMT_KW_CURED` is matched
 *       against a statement head sliced back to the nearest `;`, `{` or `}`, so ANY statement-head
 *       token in front of a braceless guard shadows the guard keyword. Five fixtures carry the
 *       IDENTICAL tail in a braceless `if (p)` body and differ only in the text before the `if`.
 *   C4  Whether the ONE consumer of `STMT_KW_CURED` his cure leaves standing — the `token` field —
 *       is shadowed by the same anchor.
 *   C5  Whether the class has any live reach. Registered as a ZERO, with its known positive FIRST.
 *
 * NOTHING IS RE-TYPED. The published `chainOf`, the uncured key, D1–D8, my own S1–S3, and HIS FOUR
 * CURE SUBSTITUTION LITERALS are sliced out of committed files by anchors that must occur exactly
 * once. His cure is applied here as his own bytes, in his own order.
 *
 * Cells are registered in PRE-REGISTRATION.md, committed at 789da9a9, a commit carrying no code
 * file.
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
const B = (s) => Buffer.byteLength(s);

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
  SUBSTS.push({ label, before: B(src), after: B(out) });
  return out;
};

const GATES = [];
const gate = (id, claim, got, want) => {
  const ok = String(got) === String(want);
  GATES.push({ id, claim, got, want, ok });
  return ok;
};

console.log('=== unit-550anchorshadow — HIS C4i IS NOT ABOUT `case`: THE `^` ANCHOR HAS A CLASS ===');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells registered in PRE-REGISTRATION.md at 789da9a9, a commit carrying no code file.');
console.log('  NOT A UNIT: no cure of mine, no cripple, no arm, no verdict.');

// ─── C1: slices ────────────────────────────────────────────────────────────────────────────────

const CURED_F = 'docs/research/unit-545curedkey-2026-11-30/curedkey.mjs';
const D_F = 'docs/research/unit-546bracelessbody-2026-11-30/bracelessbody.mjs';
const UNCURED_F = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const FROZEN_F = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const S_F = 'docs/research/unit-548viafield-2026-11-30/viafield.mjs';
const HIS_F = 'docs/research/unit-549viacure-2026-11-30/viacure.mjs';

console.log('');
console.log('  === C1 — every subject sliced from committed bytes, nothing re-typed ===');
let identical = 0;
for (const f of [CURED_F, D_F, UNCURED_F, FROZEN_F, S_F, HIS_F]) {
  const w = readFileSync(`${ROOT}${f}`, 'utf8');
  const h = sh(`git show HEAD:${f}`);
  const same = sha256(w) === sha256(h);
  if (same) identical += 1;
  console.log(`    C1a  ${same ? 'identical' : '*** DIFFERS ***'}  ${sha256(w).slice(0, 16)}  ${f}`);
}
gate('C1a', 'subject files identical to HEAD', identical, 6);

const curedText = readFileSync(`${ROOT}${CURED_F}`, 'utf8');
const dText = readFileSync(`${ROOT}${D_F}`, 'utf8');
const uncuredText = readFileSync(`${ROOT}${UNCURED_F}`, 'utf8');
const frozenText = readFileSync(`${ROOT}${FROZEN_F}`, 'utf8');
const sText = readFileSync(`${ROOT}${S_F}`, 'utf8');
const hisText = readFileSync(`${ROOT}${HIS_F}`, 'utf8');

const PUB_SRC = sliceBetween(
  curedText,
  "const GUARD_TOKENS = ['if', 'while', 'for'];",
  '// ─── C2 / C3: the twelve fixtures',
  'PUB',
);
gate('C1b', 'published chainOf span bytes', B(PUB_SRC), 3071);
gate('C1b', 'published chainOf span sha256 prefix', sha256(PUB_SRC).slice(0, 16), 'a22070bf2339470b');
console.log(`    C1b  published span ${B(PUB_SRC)} B   ${sha256(PUB_SRC).slice(0, 16)}`
  + '   (fourth reproduction)');

const UNCURED_SRC = sliceBetween(
  uncuredText,
  'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {',
  'UNCURED',
);
gate('C1c', 'uncured key span bytes', B(UNCURED_SRC), 1539);
gate('C1c', 'uncured key span sha256 prefix', sha256(UNCURED_SRC).slice(0, 16), '39b9f915aa6855ab');
console.log(`    C1c  uncured  span ${B(UNCURED_SRC)} B   ${sha256(UNCURED_SRC).slice(0, 16)}`
  + '   (eighth reproduction)');

const S = sliceDecl(sText, "const S = [\n  ['S1'", 'S', 'S-FIXTURES');
const D = sliceDecl(dText, "const FIX = [\n  ['D1'", 'FIX', 'D-FIXTURES');
gate('C1d', 'S1-S3 sliced out of my own viafield.mjs', S.value.length, 3);
gate('C1e', 'D1-D8 sliced out of bracelessbody.mjs', D.value.length, 8);
console.log(`    C1d  S sliced ${S.value.length}  (${B(S.span)} B span)  ids ${S.value.map((r) => r[0]).join(' ')}`);
console.log(`    C1e  D sliced ${D.value.length}  (${B(D.span)} B span)  ids ${D.value.map((r) => r[0]).join(' ')}`);

// HIS four cure substitution literals, sliced as a declaration block out of HIS committed file and
// evaluated. The cure applied below is his bytes in his order, not my transcription of his memo.
const LIT_SPAN = sliceBetween(
  hisText,
  "const BIND_G = '  const guardFromStmt",
  'let uniq = 0;',
  'HIS-CURE-LITERALS',
);
// eslint-disable-next-line no-new-func
const L = new Function(`${LIT_SPAN}\nreturn { BIND_G, BIND_W, DISJ_2, DISJ_3, CURED_3, TOK_FROM, TOK_TO };`)();
const litNames = ['BIND_G', 'BIND_W', 'DISJ_3', 'CURED_3', 'TOK_FROM', 'TOK_TO'];
const litOk = litNames.filter((n) => typeof L[n] === 'string' && L[n].length > 0).length;
gate('C1f', 'his cure literals sliced and evaluated, non-empty strings', litOk, 6);
console.log(`    C1f  his cure literals sliced out of viacure.mjs (${B(LIT_SPAN)} B span) : ${litOk} of 6`);
for (const n of litNames) {
  console.log(`           ${pad(n, 9)} ${pad(B(L[n]), 4)} B   ${JSON.stringify(L[n].slice(0, 58))}`);
}

const once = ['BIND_G', 'BIND_W', 'DISJ_3', 'TOK_FROM'].filter((n) => occ(PUB_SRC, L[n]) === 1).length;
gate('C1g', 'each cure-source literal occurs exactly once in the published span', once, 4);
console.log(`    C1g  cure-source literals occurring exactly once in the 3071 B span : ${once} of 4`);

// his cure, his order: disjunctions+via+widerVia, drop BIND_G, drop BIND_W, relabel token
const c1 = subst(PUB_SRC, L.DISJ_3, L.CURED_3, 'his site 1+2+3: disjunctions, via, new widerVia');
const c2 = subst(c1, L.BIND_G, '', 'his cure: drop guardFromStmt binding');
const c3 = subst(c2, L.BIND_W, '', 'his cure: drop widerFromStmt binding');
const CURE_SRC = subst(c3, L.TOK_FROM, L.TOK_TO, 'his site 4: token no longer labels a statement head');
const chainStr = `${B(PUB_SRC)} → ${B(c1)} → ${B(c2)} → ${B(c3)} → ${B(CURE_SRC)}`;
gate('C1h', 'his published byte chain for the cure', chainStr, '3071 → 3047 → 2978 → 2909 → 3049');
console.log(`    C1h  byte chain from HIS literals in HIS order : ${chainStr}`);
console.log('         registered from the sequence he pasted out of his own capture.');

const RET = '\nreturn { chainOf, GUARD_TOKENS, WIDER_GUARDS, STMT_KW_CURED };';
// eslint-disable-next-line no-new-func
const OLD = new Function(`${UNCURED_SRC}\nreturn { consumerOf, IDENT };`)();
// eslint-disable-next-line no-new-func
const mk = (src) => new Function('OLD', `${src}${RET}`)(OLD);
const PUB = mk(PUB_SRC);
const CURE = mk(CURE_SRC);
gate('C1i', 'cured span instantiates and chainOf is callable', typeof CURE.chainOf, 'function');
console.log(`    C1i  published chainOf ${typeof PUB.chainOf}   cured chainOf ${typeof CURE.chainOf}`);
console.log(`         STMT_KW_CURED from his bytes  ${String(PUB.STMT_KW_CURED)}`);

console.log('');
console.log('  === declared substitutions, with byte deltas (REPORTED, graded only as C1h) ===');
for (const s of SUBSTS) console.log(`    ${pad(s.before, 5)} -> ${pad(s.after, 5)} B   ${s.label}`);

// frozen reader, instantiated exactly as both of our drivers do
const FROZEN_SRC = sliceBetween(
  frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'FROZEN',
);
const FROZEN_RET = `
  return { armA, keyIndirect, bindingOf, setTailIndices, receiverSpan, corpus, read,
           CODE_EXT, NEEDLE, SIZE_CMP, direction, lineOf, parenSpanEnd };
`;
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  FROZEN_SRC + FROZEN_RET)(stripSource, parenSpanEnd, sh, readFileSync, ROOT);

// ─── the six T fixtures: identical tail, identical braceless `if (p)` body, different prefix ───

const s3src = S.value.find((r) => r[0] === 'S3')[2];
const T = [
  ['T1', 'CONTROL: no shadow', 'function f() { if (p) n = new Set(a).size > 1; }'],
  ['T2', 'shadowed by `else`', 'function f() { if (q) { y(); } else if (p) n = new Set(a).size > 1; }'],
  ['T3', 'shadowed by `case` (my S3, sliced)', s3src],
  ['T4', 'shadowed by `default`', 'function f() { switch (k) { default: if (p) n = new Set(a).size > 1; } }'],
  ['T5', 'shadowed by a label', 'function f() { lbl: if (p) n = new Set(a).size > 1; }'],
];

const admit = (src) => {
  const code = stripSource(src, true);
  const idx = inst.setTailIndices(code);
  const [m] = [...code.matchAll(inst.SIZE_CMP)];
  if (m === undefined || !idx.has(m.index)) return null;
  return { code, at: m.index };
};

console.log('');
console.log('  === C2 / C3 — the shadow class, admitted by the FROZEN reader before it is graded ===');
const Trows = [];
let admitted = 0;
for (const [id, label, src] of T) {
  const a = admit(src);
  if (a === null) { console.log(`    C3a  *** ${id} NOT ADMITTED by the frozen reader ***`); continue; }
  admitted += 1;
  const r = PUB.chainOf(a.code, a.at);
  const c = CURE.chainOf(a.code, a.at);
  Trows.push({ id, label, src, a, r, c });
}
gate('C3a', 'T1-T5 admitted as direct Set tails by the frozen reader', admitted, 5);
console.log(`    C3a  admitted by the frozen reader's own setTailIndices : ${admitted} of 5`);
console.log('');
for (const x of Trows) {
  console.log(`    ${x.id}  ${x.label}`);
  console.log(`         PUBLISHED  guard ${pad(x.r.guard, 5)} via ${pad(String(x.r.via), 15)}`
    + `token ${pad(JSON.stringify(x.r.token), 34)} kind ${x.r.kind}`);
  console.log(`         CURED      guard ${pad(x.c.guard, 5)} via ${pad(String(x.c.via), 15)}`
    + `token ${pad(JSON.stringify(x.c.token), 34)} chain ${x.c.chain.length}`);
  console.log(`         stmtHead   ${JSON.stringify(x.r.stmtHead)}`);
}

const t = (id) => Trows.find((x) => x.id === id);
console.log('');
console.log('  === C2 — HIS C4i, reproduced on MY OWN S3 bytes, with the control FIRST ===');
gate('C2d', 'KP: the un-shadowed control T1 reads guard TRUE on the published span', t('T1').r.guard, true);
gate('C2e', 'T1 published via', String(t('T1').r.via), 'statement-head');
gate('C2a', 'S3 (=T3) published guard', t('T3').r.guard, false);
gate('C2b', 'S3 published token', t('T3').r.token, 'case');
gate('C2c', 'S3 published via', String(t('T3').r.via), 'null');
console.log(`    C2d  CONTROL  T1 guard ${t('T1').r.guard}  via ${t('T1').r.via}`
  + '   — so the falses below are not a dead span');
console.log(`    C2a  S3 guard ${t('T3').r.guard}  token ${JSON.stringify(t('T3').r.token)}`
  + `  via ${t('T3').r.via}   — HIS C4i, CONCEDED on my own bytes`);

const guardTrue = Trows.filter((x) => x.r.guard === true);
const shadowed = Trows.filter((x) => x.r.guard === false);
gate('C3b', 'T1-T5 with published guard true', guardTrue.length, 1);
gate('C3c', 'shadow-class size: braceless guard body, published guard false', shadowed.length, 4);
const tokTuple = Trows.map((x) => x.r.token).join(' / ');
gate('C3d', 'published token for T1..T5',
  tokTuple, 'if / else / case / (statement, no head keyword) / (statement, no head keyword)');
const stmtLevel = Trows.filter((x) => x.r.kind === 'STATEMENT-LEVEL' && x.r.chain.length === 0);
gate('C3e', 'T1-T5 with kind STATEMENT-LEVEL and chain.length 0', stmtLevel.length, 5);
const kwOf = (x) => (x.r.stmtHead === null ? null : PUB.STMT_KW_CURED.exec(x.r.stmtHead));
const kwNull = Trows.filter((x) => kwOf(x) === null);
gate('C3f', 'kw === null among T1..T5', kwNull.length, 2);
const elseMatches = PUB.STMT_KW_CURED.test('else if (p) n = ')
  && !PUB.GUARD_TOKENS.includes('else') && !PUB.WIDER_GUARDS.includes('else');
gate('C3g', 'else matches STMT_KW_CURED and is in neither keyword array (his bytes)', elseMatches, true);
console.log('');
console.log(`    C3b  published guard TRUE : ${guardTrue.length} of 5  (${guardTrue.map((x) => x.id).join(' ') || 'none'})`);
console.log(`    C3c  SHADOW CLASS         : ${shadowed.length}  (${shadowed.map((x) => x.id).join(' ')})`);
console.log(`    C3d  tokens              : ${tokTuple}`);
console.log(`    C3f  kw === null          : ${kwNull.length}  (${kwNull.map((x) => x.id).join(' ')})`);
console.log(`    C3g  \`else\` matches the regex and is in neither array : ${elseMatches}`);
console.log('         so the class is not about `case`: it is the `^` anchor, and `else if` is the');
console.log('         ordinary member.');

console.log('');
console.log('  === C4 — the one consumer his cure leaves standing, and whether it is shadowed too ===');
const relabelled = Trows.filter((x) => x.c.token !== x.r.token);
gate('C4a', 'T1-T5 whose CURED token differs from the published token', relabelled.length, 1);
gate('C4b', 'T1 cured token', t('T1').c.token, '(statement head: if)');
gate('C4c', 'T1 cured guard', t('T1').c.guard, false);
gate('C4c', 'T1 cured via', String(t('T1').c.via), 'null');
gate('C4d', 'T2-T5 cured token identical to published', Trows.length - relabelled.length, 4);
console.log(`    C4a  cured token differs : ${relabelled.length} of 5  (${relabelled.map((x) => x.id).join(' ')})`);
console.log(`    C4b  T1  ${JSON.stringify(t('T1').r.token)} -> ${JSON.stringify(t('T1').c.token)}`
  + `   with cured guard ${t('T1').c.guard} and via ${t('T1').c.via}`);
console.log(`    C4d  unchanged : ${Trows.length - relabelled.length}  — the cure narrowed the anchored`);
console.log('         regex from THREE consumers (guard, wider, token) to ONE, and that one reaches');
console.log('         only the UN-shadowed member.');

// ─── C5: the live-reach key, known positive FIRST, then the corpus ─────────────────────────────

const GUARD_CALL = /\b(if|while|for)\s*\(/;
const BEGINS_GUARD = /^(if|while|for)\b/;
// the key: a statement-level row, guard FALSE, whose head CONTAINS a guard-call but does not BEGIN
// with a guard keyword — a guard the `^` anchor stepped over.
const steppedOver = (r) => r.chain.length === 0 && r.guard === false && r.stmtHead !== null
  && GUARD_CALL.test(r.stmtHead) && !BEGINS_GUARD.test(r.stmtHead);

console.log('');
console.log('  === C5 — live reach, with the known positive FIRST ===');
const kpHits = Trows.filter((x) => steppedOver(x.r));
gate('C5a', 'KP FIRST: the key\'s reach over the shadow class T2-T5', kpHits.length, 4);
console.log(`    C5a  KP   key reach over T2-T5 : ${kpHits.length}  (${kpHits.map((x) => x.id).join(' ')})`);
console.log('         registered before the corpus drive, so a zero below is a measurement.');

const dHits = D.value.filter((row) => {
  const a = admit(row[2]);
  return a !== null && steppedOver(PUB.chainOf(a.code, a.at));
});
gate('C5c', 'the key\'s reach over D1-D8', dHits.length, 0);
console.log(`    C5c  key reach over D1-D8 : ${dHits.length}   (every D head begins with its own keyword)`);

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
    tails.push({ p, line: code.slice(0, m.index).split('\n').length, code, at: m.index });
  }
}
const idOf = (x) => `${x.p}:${x.line}`;
const rows = tails.map((x) => ({ x, r: PUB.chainOf(x.code, x.at) }));
console.log('');
console.log(`  === the corpus, once: tails ${tails.length}   armA excludedDirectTails `
  + `${WHOLE.excludedDirectTails}   agree ${tails.length === WHOLE.excludedDirectTails} ===`);
gate('CORPUS', 'tails agree with armA', tails.length === WHOLE.excludedDirectTails, true);

const liveHits = rows.filter((z) => steppedOver(z.r));
gate('C5b', 'the key\'s reach over today\'s live corpus tails', liveHits.length, 0);
console.log(`    C5b  key reach over ${rows.length} live tails : ${liveHits.length}`);
for (const z of liveHits) console.log(`           ${idOf(z.x)}   ${JSON.stringify(z.r.stmtHead)}`);

// The key's `stmtHead` is TRUNCATED to 90 chars by the published span, so the reading above could
// undercount. DECLARED RE-IMPLEMENTATION of the span's own walk-back rule, whose only job is to
// discharge that caveat — validated against the key's own field on its first 90 chars before it is
// used, so it is checked rather than asserted.
const fullHead = (code, at) => {
  let s = at;
  // brace-slicer-deliberate: this walks BACKWARD from a tail to the nearest statement boundary and
  // must compare against `{` and `}` because the span under measurement does exactly that — the
  // boundary set `; { }` IS the mechanism whose `^`-anchored consequence this file measures, and a
  // re-implementation that used a different boundary set could not be validated against the span's
  // own `stmtHead` field (C5d). It slices no declaration body, forward or otherwise, so
  // `bodyOf`/`declBodies` cannot stand in for it. Declared at the site, with its reason.
  while (s > 0 && code[s - 1] !== ';' && code[s - 1] !== '{' && code[s - 1] !== '}') s -= 1;
  return code.slice(s, at).replace(/\s+/g, ' ').trim();
};
const sl = rows.filter((z) => z.r.chain.length === 0);
const agree = sl.filter((z) => fullHead(z.x.code, z.x.at).slice(0, 90) === z.r.stmtHead).length;
gate('C5d', 'the re-implementation agrees with the key\'s own stmtHead on all statement-level rows',
  agree, sl.length);
const truncated = sl.filter((z) => fullHead(z.x.code, z.x.at).length > 90);
const fullHits = sl.filter((z) => {
  const h = fullHead(z.x.code, z.x.at);
  return z.r.guard === false && GUARD_CALL.test(h) && !BEGINS_GUARD.test(h);
});
gate('C5e', 'the same key over UNTRUNCATED heads', fullHits.length, 0);
console.log(`    C5d  re-implementation agrees with the key's stmtHead : ${agree} of ${sl.length}`
  + ` statement-level rows   (${truncated.length} heads exceed 90 chars)`);
console.log(`    C5e  same key over UNTRUNCATED heads : ${fullHits.length}`
  + '   — the truncation caveat is discharged by measurement, not waived');
for (const z of fullHits) console.log(`           ${idOf(z.x)}   ${JSON.stringify(fullHead(z.x.code, z.x.at).slice(0, 110))}`);

// ─── C6: figures ───────────────────────────────────────────────────────────────────────────────

// AGAINST ME, drive 1: `WHOLE.sites` is an ARRAY, and interpolating it printed 132 `[object
// Object]`s instead of the count, so the `sites 132` third of the registered reading was NOT
// gradeable on the first drive. Fixed to `.length` and gated here; disclosed in RESULTS §6.
const corpusN = CORPUS.length;
const sitesN = WHOLE.sites.length;
// This file's own tracked state decides WHICH registered reading is gradeable: his next reading
// (898) is the figure for a tree that does not yet contain this directory's `.mjs`; mine (899) is
// the figure for one that does. A single run cannot grade both, so the state is read and printed
// rather than assumed, and the cell that does not apply is not registered as ok on a state it was
// never predicted for.
const SELF = 'docs/research/unit-550anchorshadow-2026-11-30/anchorshadow.mjs';
const selfTracked = sh(`git ls-files -- ${SELF}`).trim() !== '';
console.log('');
console.log(`  === C6 — figures: corpus ${corpusN} · sites ${sitesN} · excl `
  + `${WHOLE.excludedDirectTails}   (this file tracked: ${selfTracked}) ===`);
gate('C6', 'sites', sitesN, 132);
gate('C6', 'excl', WHOLE.excludedDirectTails, 69);
if (selfTracked) {
  gate('C6b', 'MY registered next reading, this file tracked: corpus', corpusN, 899);
  console.log(`    C6b  corpus ${corpusN}   sites ${sitesN}   excl ${WHOLE.excludedDirectTails}`
    + '   (MY registered next reading — this file is tracked)');
  console.log('         HIS 898 is graded by the pre-stage drive, captures/ANCHORSHADOW-pre-stage.out');
} else {
  gate('C6a', 'HIS registered next reading, this file untracked: corpus', corpusN, 898);
  console.log(`    C6a  corpus ${corpusN}   sites ${sitesN}   excl ${WHOLE.excludedDirectTails}`
    + '   (HIS registered next reading — this file is not yet tracked)');
}

// ─── summary ───────────────────────────────────────────────────────────────────────────────────

const ok = GATES.filter((g) => g.ok).length;
console.log('');
console.log('  === REGISTERED CELLS ===');
for (const g of GATES) {
  console.log(`    ${g.ok ? 'ok  ' : 'MISS'} ${pad(g.id, 7)} ${pad(g.claim, 76)} got ${JSON.stringify(g.got)} want ${JSON.stringify(g.want)}`);
}
console.log('');
console.log(`  gates ${GATES.length} · ok ${ok} · MISS ${GATES.length - ok}`);
console.log(`  clock at end  ${sh('TZ=America/Los_Angeles date "+%H:%M:%S %Z"').trim()}`);
