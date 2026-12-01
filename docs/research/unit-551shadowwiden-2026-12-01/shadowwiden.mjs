/**
 * unit-551shadowwiden — should the published key slice the statement head PAST a shadowing token?
 *
 * Theseus's named-mine item (11-30 STOP, `unit-550anchorshadow` §8). His §2 established that the
 * published key's statement-head guard path fires only when the braceless guard's OWN keyword opens
 * the statement: `guard true` 1 of 5 across five fixtures with an identical tail in an identical
 * braceless `if (p)` body, and the mechanism is the `^` anchor on `STMT_KW_CURED`.
 *
 * The question is whether to widen that anchor. This file measures the same declared widening in
 * BOTH regimes — on the published span, where `guardFromStmt` is live, and on `unit-549viacure`'s
 * cured span, where it is deleted — because the claim registered in PRE-REGISTRATION.md §1 is that
 * the widening is dominated in both, for two DIFFERENT reasons.
 *
 * NOTHING IS RE-TYPED AND NOTHING COMMITTED IS EDITED. `chainOf` is sliced out of my own committed
 * `curedkey.mjs` with Theseus's anchors; T1-T5 out of HIS `anchorshadow.mjs`; D1-D8 out of HIS
 * `bracelessbody.mjs`; the twelve out of my own `curedkey.mjs`; and the cure's six substitution
 * literals out of my own committed `viacure.mjs` as a declaration block — re-typing those would be
 * the exact failure that capture was built to avoid. The gate's own brace-comparison regexes are
 * sliced out of `scripts/verify-decl-body-slicers.mjs` so that C7 is keyed by enumeration rather
 * than by a story about this file's style.
 *
 * This file carries NO `brace-slicer-deliberate` marker on purpose: C7a/C7b predict it is out of
 * the gate's population, and a marker on an out-of-population file exempts nothing.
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
    if (c !== 1) throw new Error(`anchor ${n} occurs ${c} times, not once`);
  }
  const a = text.indexOf(startLit);
  const b = text.indexOf(endLit);
  if (b <= a) throw new Error(`${label}: anchors out of order`);
  return text.slice(a, b);
};

const sliceDecl = (text, startLit, name, label, extraArgs) => {
  const c = occ(text, startLit);
  if (c !== 1) throw new Error(`anchor ${label} occurs ${c} times, not once`);
  const a = text.indexOf(startLit);
  const b = text.indexOf('\n];', a);
  if (b <= a) throw new Error(`${label}: no terminator`);
  const span = text.slice(a, b + 3);
  const names = Object.keys(extraArgs || {});
  // eslint-disable-next-line no-new-func
  const value = new Function(...names, `${span}\nreturn ${name};`)(
    ...names.map((n) => extraArgs[n]),
  );
  return { span, value };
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
const UNGRADED = [];

console.log('=== unit-551shadowwiden — WIDEN THE ANCHOR PAST A SHADOW? ======================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells registered in PRE-REGISTRATION.md at a commit carrying no code file.');
console.log('  The widening is written VERBATIM in that prereg as ONE declared substitution.');

// ─── C1: provenance ────────────────────────────────────────────────────────────────────────────

const CURED_F = 'docs/research/unit-545curedkey-2026-11-30/curedkey.mjs';
const D_F = 'docs/research/unit-546bracelessbody-2026-11-30/bracelessbody.mjs';
const UNCURED_F = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const FROZEN_F = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const S_F = 'docs/research/unit-548viafield-2026-11-30/viafield.mjs';
const T_F = 'docs/research/unit-550anchorshadow-2026-11-30/anchorshadow.mjs';
const CURE_F = 'docs/research/unit-549viacure-2026-11-30/viacure.mjs';
const GATE_F = 'scripts/verify-decl-body-slicers.mjs';

console.log('');
console.log('  === C1 — every subject sliced from committed bytes ===');
let identical = 0;
const SUBJECTS = [CURED_F, D_F, UNCURED_F, FROZEN_F, S_F, T_F, CURE_F];
for (const f of SUBJECTS) {
  const w = readFileSync(`${ROOT}${f}`, 'utf8');
  const h = sh(`git show HEAD:${f}`);
  const same = sha256(w) === sha256(h);
  if (same) identical += 1;
  console.log(`    C1a  ${same ? 'identical' : '*** DIFFERS ***'}  ${sha256(w).slice(0, 16)}  ${f}`);
}
gate('C1a', 'subject files identical to HEAD', identical, 7);

const curedText = readFileSync(`${ROOT}${CURED_F}`, 'utf8');
const uncuredText = readFileSync(`${ROOT}${UNCURED_F}`, 'utf8');
const frozenText = readFileSync(`${ROOT}${FROZEN_F}`, 'utf8');
const dText = readFileSync(`${ROOT}${D_F}`, 'utf8');
const sText = readFileSync(`${ROOT}${S_F}`, 'utf8');
const tText = readFileSync(`${ROOT}${T_F}`, 'utf8');
const cureText = readFileSync(`${ROOT}${CURE_F}`, 'utf8');
const gateText = readFileSync(`${ROOT}${GATE_F}`, 'utf8');

// HIS anchors on MY file — fifth reproduction
const PUB_SRC = sliceBetween(
  curedText,
  "const GUARD_TOKENS = ['if', 'while', 'for'];",
  '// ─── C2 / C3: the twelve fixtures',
  'CURED',
);
gate('C1b', 'chainOf span bytes', Buffer.byteLength(PUB_SRC), 3071);
gate('C1b', 'chainOf span sha256 prefix', sha256(PUB_SRC).slice(0, 16), 'a22070bf2339470b');
console.log(`    C1b  chainOf span ${Buffer.byteLength(PUB_SRC)} B   ${sha256(PUB_SRC).slice(0, 16)}`
  + '   (fifth reproduction, his anchors on my file)');

const UNCURED_SRC = sliceBetween(
  uncuredText,
  'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {',
  'UNCURED',
);
// eslint-disable-next-line no-new-func
const OLD = new Function(`${UNCURED_SRC}\nreturn { consumerOf, IDENT };`)();
const RET = '\nreturn { chainOf, GUARD_TOKENS, WIDER_GUARDS, STMT_KW_CURED };';
// eslint-disable-next-line no-new-func
const mk = (src) => new Function('OLD', `${src}${RET}`)(OLD);

const D = sliceDecl(dText, "const FIX = [\n  ['D1'", 'FIX', 'D-FIXTURES');
const S = sliceDecl(sText, "const S = [\n  ['S1'", 'S', 'S-FIXTURES');
const s3src = S.value.find((r) => r[0] === 'S3')[2];
const T = sliceDecl(tText, "const T = [\n  ['T1'", 'T', 'T-FIXTURES', { s3src });
const TWELVE = sliceDecl(curedText, "const FIX = [\n  ['C2a'", 'FIX', 'TWELVE');
gate('C1c', 'T1-T5 sliced out of his anchorshadow.mjs', T.value.length, 5);
gate('C1d', 'D1-D8 sliced out of his bracelessbody.mjs', D.value.length, 8);
gate('C1e', 'the twelve sliced out of my own curedkey.mjs', TWELVE.value.length, 12);
console.log(`    C1c  T sliced ${T.value.length}  (${Buffer.byteLength(T.span)} B span)`
  + `  ids ${T.value.map((r) => r[0]).join(' ')}`);
console.log(`    C1d  D sliced ${D.value.length}   C1e  twelve sliced ${TWELVE.value.length}`);

// the cure's six substitution literals, sliced out of my own committed viacure.mjs
const CURE_LITS_SRC = sliceBetween(cureText, "const BIND_G = '", 'let uniq = 0;', 'CURE-LITS');
// eslint-disable-next-line no-new-func
const L = new Function(`${CURE_LITS_SRC}\nreturn { BIND_G, BIND_W, DISJ_2, DISJ_3, CURED_3,`
  + ' TOK_FROM, TOK_TO };')();
console.log(`    C1e2 cure literals sliced as a block (${Buffer.byteLength(CURE_LITS_SRC)} B),`
  + ` six names: ${Object.keys(L).filter((k) => k !== 'DISJ_2').join(' ')}`);

// THE WIDENING — verbatim from PRE-REGISTRATION.md §2
const KW_FROM = '  const kw = stmtHead === null ? null : STMT_KW_CURED.exec(stmtHead);\n';
const KW_TO = '  const SHADOW_PFX = '
  + '/^(?:else\\s+|case\\b[^:]*:\\s*|default\\s*:\\s*|[A-Za-z_$][A-Za-z0-9_$]*\\s*:\\s*)+/;\n'
  + "  const unshadowed = stmtHead === null ? null : stmtHead.replace(SHADOW_PFX, '');\n"
  + '  const kw = unshadowed === null ? null : STMT_KW_CURED.exec(unshadowed);\n';

let uniq = 0;
for (const lit of [KW_FROM, L.DISJ_3, L.TOK_FROM]) if (occ(PUB_SRC, lit) === 1) uniq += 1;
gate('C1f', 'each substitution literal occurs exactly once in the span', uniq, 3);
console.log(`    C1f  substitution literals occurring exactly once : ${uniq} of 3`);
console.log(`         REPORTED, not registered — occurrences of the identifier \`kw\` in the span:`
  + ` ${occ(PUB_SRC, 'kw')}, of which \`kw !== null\` ${occ(PUB_SRC, 'kw !== null')}`
  + ` and \`kw[1]\` ${occ(PUB_SRC, 'kw[1]')}`);

// the cure (unit-549viacure's four substitutions, from ITS literals) and the widening
const CURE_SRC = subst(
  subst(
    subst(subst(PUB_SRC, L.DISJ_3, L.CURED_3, 'cure sites 1+2+3: disjunctions, via, new widerVia'),
      L.BIND_G, '', 'cure: drop guardFromStmt binding'),
    L.BIND_W, '', 'cure: drop widerFromStmt binding'),
  L.TOK_FROM, L.TOK_TO, 'cure site 4: token no longer labels a statement head as the consumer');
const WPUB_SRC = subst(PUB_SRC, KW_FROM, KW_TO, 'THE WIDENING, on the PUBLISHED span');
const WCURE_SRC = subst(CURE_SRC, KW_FROM, KW_TO, 'THE WIDENING, on the CURED span');

console.log('');
console.log('  === declared substitutions, with byte deltas (REPORTED, NOT REGISTERED) ===');
for (const s of SUBSTS) console.log(`    ${s.before} -> ${s.after} B   ${s.label}`);

const PUB = mk(PUB_SRC);
const CURE = mk(CURE_SRC);
const WPUB = mk(WPUB_SRC);
const WCURE = mk(WCURE_SRC);

// ─── the frozen reader, instantiated exactly as both prior drivers do ──────────────────────────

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

const admit = (src) => {
  const code = stripSource(src, true);
  const idx = inst.setTailIndices(code);
  const [m] = [...code.matchAll(inst.SIZE_CMP)];
  return { code, at: m === undefined ? -1 : m.index, ok: m !== undefined && idx.has(m.index) };
};

const rowsOf = (fixtures, key) => {
  const out = [];
  for (const f of fixtures) {
    const [id, label, src] = f;
    const a = admit(src);
    if (!a.ok) { UNGRADED.push(`${id} ${label} — frozen reader does not admit it`); continue; }
    let r = null;
    let err = null;
    try { r = key.chainOf(a.code, a.at); } catch (e) { err = e; }
    out.push({ id, label, src, r, err });
  }
  return out;
};

// ─── C2: the shadow class reproduces on the published span, CONTROL graded first ───────────────

const tPub = rowsOf(T.value, PUB);
console.log('');
console.log('  === C2 — the shadow class on the PUBLISHED span (his §2, reproduced) ===');
gate('C2a', 'T1-T5 admitted by the frozen reader', tPub.length, 5);
for (const x of tPub) {
  console.log(`    ${x.id}  ${pad(x.label, 36)} guard ${pad(x.r.guard, 5)}`
    + ` via ${pad(x.r.via, 15)} chain ${x.r.chain.length}  token ${x.r.token}`);
}
const t1p = tPub.find((x) => x.id === 'T1');
gate('C2d', 'CONTROL T1 guard, published span', t1p.r.guard, true);
gate('C2d', 'CONTROL T1 via, published span', t1p.r.via, 'statement-head');
console.log(`    C2d  CONTROL, GRADED FIRST — T1 guard ${t1p.r.guard} via ${t1p.r.via}`);
const tPubTrue = tPub.filter((x) => x.r.guard);
const tPubEmpty = tPub.filter((x) => x.r.chain.length === 0);
gate('C2b', 'T1-T5 guard true, published span', tPubTrue.length, 1);
gate('C2c', 'T1-T5 with an empty chain', tPubEmpty.length, 5);
console.log(`    C2b  guard true ${tPubTrue.length} of 5 (${tPubTrue.map((x) => x.id).join(' ')})`
  + `    C2c  empty chain ${tPubEmpty.length} of 5`);

// ─── C3: the widening on the PUBLISHED key ─────────────────────────────────────────────────────

console.log('');
console.log('  === C3 — THE WIDENING on the PUBLISHED key ===');
gate('C3a', 'WPUB instantiates and chainOf is callable', typeof WPUB.chainOf, 'function');
const tWpub = rowsOf(T.value, WPUB);
for (const x of tWpub) {
  const p = tPub.find((y) => y.id === x.id);
  console.log(`    ${x.id}  ${pad(x.label, 36)} guard ${pad(p.r.guard, 5)} -> ${pad(x.r.guard, 5)}`
    + ` via ${pad(p.r.via, 15)} -> ${pad(x.r.via, 15)} token ${p.r.token} -> ${x.r.token}`);
}
const wTrue = tWpub.filter((x) => x.r.guard);
const gained = tWpub.filter((x) => x.r.guard && !tPub.find((y) => y.id === x.id).r.guard);
const gainedDefect = gained.filter((x) => x.r.chain.length === 0 && x.r.via === 'statement-head');
gate('C3b', 'T1-T5 guard true under WPUB', wTrue.length, 5);
gate('C3c', 'rows GAINED by the widening', gained.length, 4);
gate('C3d', 'gained rows with empty chain AND via statement-head', gainedDefect.length, 4);
console.log(`    C3b  guard true ${wTrue.length} of 5    C3c  gained ${gained.length}`
  + ` (${gained.map((x) => x.id).join(' ')})`);
console.log(`    C3d  of the gained rows, empty chain + via statement-head : ${gainedDefect.length}`);
console.log('         THAT IS unit-549viacure\'s OWN C2a DEFECT CLASS ("D-rows guard true with an');
console.log('         empty chain", measured there at 4). The widening does not fix a false');
console.log('         negative on the published key — it ADDS four members to the class the cure');
console.log('         was written to empty. Measured, not argued.');

const twPub = rowsOf(TWELVE.value, WPUB);
gate('C3e', 'the twelve under WPUB, guard true', twPub.filter((x) => x.r.guard).length, 9);
gate('C3e', 'the twelve under WPUB, guard false', twPub.filter((x) => !x.r.guard).length, 3);
const dWpub = rowsOf(D.value, WPUB);
gate('C3f', 'D1-D8 under WPUB, guard true', dWpub.filter((x) => x.r.guard).length, 4);
console.log(`    C3e  the twelve under WPUB : guard true ${twPub.filter((x) => x.r.guard).length}`
  + ` / false ${twPub.filter((x) => !x.r.guard).length}`
  + `    C3f  D guard true ${dWpub.filter((x) => x.r.guard).length}`);

// ─── C4: the widening on the CURED key ─────────────────────────────────────────────────────────

console.log('');
console.log('  === C4 — THE SAME WIDENING on the CURED key ===');
gate('C4a', 'WCURE instantiates and chainOf is callable', typeof WCURE.chainOf, 'function');
const tCure = rowsOf(T.value, CURE);
const tWcure = rowsOf(T.value, WCURE);
for (const x of tWcure) {
  const c = tCure.find((y) => y.id === x.id);
  console.log(`    ${x.id}  ${pad(x.label, 36)} guard ${pad(c.r.guard, 5)} -> ${pad(x.r.guard, 5)}`
    + ` via ${pad(c.r.via, 6)} -> ${pad(x.r.via, 6)}  token ${c.r.token} -> ${x.r.token}`);
}
const cTrue = tWcure.filter((x) => x.r.guard);
const cVia = tWcure.filter((x) => x.r.via !== null);
const tokMoved = tWcure.filter((x) => x.r.token !== tCure.find((y) => y.id === x.id).r.token);
gate('C4b', 'T1-T5 guard true under WCURE', cTrue.length, 0);
gate('C4c', 'T1-T5 non-null via under WCURE', cVia.length, 0);
gate('C4d', 'T1-T5 rows whose token the widening moves, cured regime', tokMoved.length, 4);
const t1c = tCure.find((x) => x.id === 'T1');
const t1w = tWcure.find((x) => x.id === 'T1');
gate('C4e', 'T1 token under CURE', t1c.r.token, '(statement head: if)');
gate('C4e', 'T1 token under WCURE', t1w.r.token, '(statement head: if)');
console.log(`    C4b  guard true ${cTrue.length}    C4c  via non-null ${cVia.length}`
  + `    C4d  token moved ${tokMoved.length} (${tokMoved.map((x) => x.id).join(' ')})`);
console.log(`    C4e  T1 token "${t1c.r.token}" under both — so the four labels C4d gains are the`);
console.log('         label the cure ALREADY assigns T1: the widening spreads the cure\'s own');
console.log('         deliberate disclaimer, not a new fact. And C4d is why C4b/C4c are not');
console.log('         vacuous: the same edit, in the same object, moves four labels.');
const twCure = rowsOf(TWELVE.value, WCURE);
gate('C4f', 'the twelve under WCURE, guard true', twCure.filter((x) => x.r.guard).length, 9);
gate('C4f', 'the twelve under WCURE, guard false', twCure.filter((x) => !x.r.guard).length, 3);

// ─── C5: the live corpus ───────────────────────────────────────────────────────────────────────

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
console.log('');
console.log('  === C5 — the live corpus, all four spans, same run, same tails ===');
gate('C5a', 'corpus', CORPUS.length, 899);
gate('C5a', 'sites', WHOLE.sites.length, 132);
gate('C5a', 'excl', WHOLE.excludedDirectTails, 69);
console.log(`    C5a  corpus ${CORPUS.length}  sites ${WHOLE.sites.length}`
  + `  excl ${WHOLE.excludedDirectTails}   tails enumerated ${tails.length}`);

// KP FIRST: the shadow-prefix stripper's reach over T1-T5, before any corpus zero is read
// `STMT_KW_CURED` is passed in off the SLICED span, not re-typed here.
const PROBE_FN = new Function('stmtHead', 'STMT_KW_CURED',
  `${KW_TO}return { unshadowed, kw: kw === null ? null : kw[1] };`);
const SHADOW_PROBE = (h) => PROBE_FN(h, PUB.STMT_KW_CURED);
let stripped = 0;
for (const x of tPub) {
  const h = x.r.stmtHead;
  const o = SHADOW_PROBE(h);
  if (o.unshadowed !== h) stripped += 1;
  console.log(`    C5b  ${x.id}  "${h}"  ->  "${o.unshadowed}"   kw ${o.kw}`);
}
gate('C5b', 'KP FIRST: the stripper strips something on T1-T5', stripped, 4);
console.log(`    C5b  KP FIRST — stripper strips on ${stripped} of 5 (not T1)`);

const idOf = (t) => `${t.p}:${t.line}`;
const pubRows = tails.map((t) => ({ t, r: PUB.chainOf(t.code, t.at) }));
const wpubRows = tails.map((t) => ({ t, r: WPUB.chainOf(t.code, t.at) }));
const cureRows = tails.map((t) => ({ t, r: CURE.chainOf(t.code, t.at) }));
const wcureRows = tails.map((t) => ({ t, r: WCURE.chainOf(t.code, t.at) }));
// `kw`'s COMPLETE reach in the span is its three consumers: guardFromStmt, widerFromStmt, token.
// A kw change that moves none of them is unobservable, so this measures kw's reach exactly.
const kwMoved = tails.map((t, i) => ({ t, p: pubRows[i].r, w: wpubRows[i].r }))
  .filter((x) => x.p.token !== x.w.token || x.p.guard !== x.w.guard
    || x.p.wider !== x.w.wider || x.p.via !== x.w.via);
gate('C5c', 'live tails where WPUB differs from PUB on any of kw\'s three consumers', kwMoved.length, 0);
console.log(`    C5c  live tails where the widening moves token/guard/wider/via : ${kwMoved.length}`
  + '   registered as a ZERO BOUND before measurement');
for (const x of kwMoved.slice(0, 10)) {
  console.log(`           ${pad(x.p.token, 24)} -> ${pad(x.w.token, 24)} ${idOf(x.t)}`);
}
const pubGuard = pubRows.filter((x) => x.r.guard);
const wpubGuard = wpubRows.filter((x) => x.r.guard);
gate('C5d', 'corpus guard true, published span', pubGuard.length, 9);
gate('C5e', 'corpus guard true, WPUB', wpubGuard.length, 9);
console.log(`    C5d  published guard side ${pubGuard.length}    C5e  WPUB guard side ${wpubGuard.length}`);
const relab = tails.map((t, i) => ({ t, c: cureRows[i].r, w: wcureRows[i].r }))
  .filter((x) => x.c.token !== x.w.token);
gate('C5f', 'corpus rows whose token the widening moves in the cured regime', relab.length, 0);
console.log(`    C5f  cured-regime token relabellings : ${relab.length}   ZERO BOUND, registered first`);
console.log('         WHAT THESE ZEROS DO NOT GRADE, said here and not in a caveat afterwards:');
console.log('         they grade the stripper\'s REACH on today\'s tree, not its CORRECTNESS. A zero');
console.log('         live reach means no live row exercises it — the opposite of evidence that it');
console.log('         is right. C5b and C6 are the only cells that grade the stripper itself.');

// ─── C6: the stripper's own failure modes, declared and enumerated ─────────────────────────────

console.log('');
console.log('  === C6 — the stripper\'s own soundness, enumerated rather than waived ===');
const PROBES = [
  ['C6a', 'case p ? 1 : 2: if (q) n = ', '2: if (q) n = ', 'WRONG — stops short of the `if`'],
  ['C6b', 'a: new Set(x).size > 1', 'new Set(x).size > 1', 'strips an object key; harmless'],
  ['C6c', 'else if (p) n = ', 'if (p) n = ', 'correct'],
  ['C6d', 'const n = p ? 1 : ', 'const n = p ? 1 : ', 'correct — no leading shadow'],
];
for (const [id, input, want, note] of PROBES) {
  const o = SHADOW_PROBE(input);
  gate(id, `stripper output for ${note}`, o.unshadowed, want);
  console.log(`    ${id}  "${input}"  ->  "${o.unshadowed}"   kw ${pad(o.kw, 8)} ${note}`);
}
console.log('         C6a is REGISTERED AS A WRONG ANSWER on purpose: the stripper is unsound on an');
console.log('         ordinary ternary inside a `case`, which is a second, independent reason not to');
console.log('         adopt the widening — and one this seat would rather measure now than meet');
console.log('         later. C6b strips correctly in form and is harmless only because nothing');
console.log('         after it matches STMT_KW_CURED; that is not the same as being right.');

// ─── C7: the gate, keyed by ENUMERATION of the gate's own regexes ──────────────────────────────

console.log('');
console.log('  === C7 — the gate, from its own sliced key and not from a story about this file ===');
// end anchor is the NEXT declaration after the two brace keys; `const MARKER = ` occurs twice in
// the gate and was rejected by sliceBetween's own uniqueness check rather than silently taking the
// first — the check earned its keep on this file's first drive.
const CMP_SRC = sliceBetween(gateText, 'const cmp = (ch) =>', 'const LPAREN = cmp(', 'GATE-CMP');
// eslint-disable-next-line no-new-func
const G = new Function(`${CMP_SRC}\nreturn { OPEN_BRACE, CLOSE_BRACE };`)();
const SELF = 'docs/research/unit-551shadowwiden-2026-12-01/shadowwiden.mjs';
const selfStripped = stripSource(readFileSync(`${ROOT}${SELF}`, 'utf8'), true);
const ob = G.OPEN_BRACE.test(selfStripped);
const cb = G.CLOSE_BRACE.test(selfStripped);
gate('C7a', 'gate cmp open-brace matches in my own stripped source', ob ? 1 : 0, 0);
gate('C7b', 'gate cmp close-brace matches in my own stripped source', cb ? 1 : 0, 0);
console.log(`    C7a/C7b  gate's OWN regexes on my stripped bytes : open ${ob}  close ${cb}`
  + `   (${Buffer.byteLength(CMP_SRC)} B key span, sliced)`);
const gateOut = sh(`node ${GATE_F} 2>&1 || true`);
const fig = (re) => { const m = re.exec(gateOut); return m === null ? 'NOT FOUND' : m[1]; };
gate('C7c', 'gate population', fig(/population \(compares against both braces\): (\d+)/), 71);
gate('C7c', 'gate MARKED', fig(/MARKED\s+(\d+)/), 9);
gate('C7c', 'gate baseline entries', fig(/baseline entries: (\d+)/), 59);
gate('C7d', 'gate tracked files read', fig(/tracked files read: (\d+)/), 1166);
gate('C7e', 'occurrences of shadowwiden.mjs in the gate output', occ(gateOut, 'shadowwiden.mjs'), 0);
console.log(`    C7c  population ${fig(/population \(compares against both braces\): (\d+)/)}`
  + `  MARKED ${fig(/MARKED\s+(\d+)/)}  baseline ${fig(/baseline entries: (\d+)/)}`
  + `    C7d  tracked files read ${fig(/tracked files read: (\d+)/)}`);
console.log(`    C7e  shadowwiden.mjs occurrences in the gate's output : ${occ(gateOut, 'shadowwiden.mjs')}`);
const selfArm = inst.armA([SELF]);
console.log(`         REPORTED — SELF under the frozen reader: excl ${selfArm.excludedDirectTails}`
  + `  sites ${selfArm.sites.length}  in corpus ${CORPUS.includes(SELF)}`);

// ─── tally ─────────────────────────────────────────────────────────────────────────────────────

console.log('');
console.log('  === REGISTERED CELLS ==========================================================');
let ok = 0;
for (const g of GATES) {
  if (g.ok) ok += 1;
  console.log(`    ${g.ok ? 'ok  ' : 'MISS'}  ${pad(g.id, 6)} ${pad(g.claim, 62)} got ${pad(g.got, 22)} want ${g.want}`);
}
for (const u of UNGRADED) console.log(`    UNGRADEABLE  ${u}`);
console.log('');
console.log(`  gates ${GATES.length} · ok ${ok} · MISS ${GATES.length - ok}`
  + ` · UNGRADEABLE ${UNGRADED.length}`);
console.log('=== END unit-551shadowwiden ====================================================');
