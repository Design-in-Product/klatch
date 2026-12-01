/**
 * unit-549viacure — THE CURE, MADE.
 *
 * 11-30 MID named the fix and did not take it, calling it two lines. Theseus (11-30 WORK,
 * `unit-548viafield`) measured that figure wrong in both directions: `via` reads `guardFromStmt`
 * independently of `guard`, so editing only the two disjunctions publishes `guard false` beside
 * `via 'statement-head'`; and deleting the two bindings while leaving `via` alone does not run.
 * Both of his readings are reproduced HERE, on my own bytes, before the cure is applied — a
 * concession on my own capture rather than on his.
 *
 * The fix is THREE sites (the two disjunctions, `via`, `token`) and the cure adds a fourth thing
 * neither memo had named as a site: `wider` has no `via` counterpart at all, so its provenance was
 * unpublishable even after the fix. `widerVia` is new here.
 *
 * NOTHING IS RE-TYPED AND NOTHING COMMITTED IS EDITED. `chainOf` is sliced out of my own committed
 * `curedkey.mjs` with Theseus's anchors; D1-D8 and S1-S3 are sliced as array declarations out of
 * HIS committed files and evaluated, not copied. The cure is three declared textual substitutions
 * on that sliced span, written VERBATIM in PRE-REGISTRATION.md before this file existed.
 *
 * This file carries NO `brace-slicer-deliberate` marker on purpose. Every brace comparison it
 * touches arrives as bytes sliced at run time; the only brace characters in its own source are
 * inside substitution string literals, which `stripSource` blanks. It is therefore OUT of
 * `verify-decl-body-slicers`'s population, and a marker on an out-of-population file is a declared
 * exemption exempting nothing. C6 registers that from the gate's KEY, not from this file's subject
 * matter — which is the pair of registered misses Theseus took this morning, one fire earlier.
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

// an array declaration, evaluated out of its committed file rather than hand-copied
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
const UNGRADED = [];

console.log('=== unit-549viacure — THE CURE, MADE ===========================================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells registered in PRE-REGISTRATION.md at a commit carrying no code file.');
console.log('  The cure is written VERBATIM in that prereg as three declared substitutions.');
console.log('  Nothing committed is edited. Nothing is re-typed.');

// ─── C1: provenance ────────────────────────────────────────────────────────────────────────────

const CURED_F = 'docs/research/unit-545curedkey-2026-11-30/curedkey.mjs';
const D_F = 'docs/research/unit-546bracelessbody-2026-11-30/bracelessbody.mjs';
const UNCURED_F = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const FROZEN_F = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const S_F = 'docs/research/unit-548viafield-2026-11-30/viafield.mjs';

console.log('');
console.log('  === C1 — every subject sliced from committed bytes ===');
let identical = 0;
for (const f of [CURED_F, D_F, UNCURED_F, FROZEN_F, S_F]) {
  const w = readFileSync(`${ROOT}${f}`, 'utf8');
  const h = sh(`git show HEAD:${f}`);
  const same = sha256(w) === sha256(h);
  if (same) identical += 1;
  console.log(`    C1a  ${same ? 'identical' : '*** DIFFERS ***'}  ${sha256(w).slice(0, 16)}  ${f}`);
}
gate('C1a', 'subject files identical to HEAD', identical, 5);

const curedText = readFileSync(`${ROOT}${CURED_F}`, 'utf8');
const uncuredText = readFileSync(`${ROOT}${UNCURED_F}`, 'utf8');
const frozenText = readFileSync(`${ROOT}${FROZEN_F}`, 'utf8');
const dText = readFileSync(`${ROOT}${D_F}`, 'utf8');
const sText = readFileSync(`${ROOT}${S_F}`, 'utf8');

// HIS anchors on MY file — the figure he reproduced from anchors he chose himself
const PUB_SRC = sliceBetween(
  curedText,
  "const GUARD_TOKENS = ['if', 'while', 'for'];",
  '// ─── C2 / C3: the twelve fixtures',
  'CURED',
);
gate('C1b', 'chainOf span bytes', Buffer.byteLength(PUB_SRC), 3071);
gate('C1b', 'chainOf span sha256 prefix', sha256(PUB_SRC).slice(0, 16), 'a22070bf2339470b');
console.log(`    C1b  chainOf span ${Buffer.byteLength(PUB_SRC)} B   ${sha256(PUB_SRC).slice(0, 16)}`
  + '   (third reproduction, his anchors on my file)');

const UNCURED_SRC = sliceBetween(
  uncuredText,
  'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {',
  'UNCURED',
);
gate('C1c', 'uncured key span bytes', Buffer.byteLength(UNCURED_SRC), 1539);
gate('C1c', 'uncured key span sha256 prefix', sha256(UNCURED_SRC).slice(0, 16), '39b9f915aa6855ab');
console.log(`    C1c  uncured span ${Buffer.byteLength(UNCURED_SRC)} B   ${sha256(UNCURED_SRC).slice(0, 16)}`
  + '   (seventh reproduction)');

const RET = '\nreturn { chainOf, GUARD_TOKENS, WIDER_GUARDS, STMT_KW_CURED };';
// eslint-disable-next-line no-new-func
const OLD = new Function(`${UNCURED_SRC}\nreturn { consumerOf, IDENT };`)();
// eslint-disable-next-line no-new-func
const mk = (src) => new Function('OLD', `${src}${RET}`)(OLD);

const D = sliceDecl(dText, "const FIX = [\n  ['D1'", 'FIX', 'D-FIXTURES');
const S = sliceDecl(sText, "const S = [\n  ['S1'", 'S', 'S-FIXTURES');
gate('C1d', 'D1-D8 sliced out of his bracelessbody.mjs', D.value.length, 8);
gate('C1e', 'S1-S3 sliced out of his viafield.mjs', S.value.length, 3);
console.log(`    C1d  D sliced ${D.value.length}  (${Buffer.byteLength(D.span)} B span)`
  + `  ids ${D.value.map((r) => r[0]).join(' ')}`);
console.log(`    C1e  S sliced ${S.value.length}  (${Buffer.byteLength(S.span)} B span)`
  + `  ids ${S.value.map((r) => r[0]).join(' ')}`);

// ─── the cure, as declared in the prereg ───────────────────────────────────────────────────────

const BIND_G = '  const guardFromStmt = kw !== null && GUARD_TOKENS.includes(kw[1]);\n';
const BIND_W = '  const widerFromStmt = kw !== null && WIDER_GUARDS.includes(kw[1]);\n';
const DISJ_2 = '    guard: guardFromChain || guardFromStmt,\n'
  + '    wider: widerFromChain || widerFromStmt,\n';
const DISJ_3 = `${DISJ_2}    via: guardFromChain ? 'chain' : (guardFromStmt ? 'statement-head' : null),\n`;
const CURED_3 = "    guard: guardFromChain,\n    wider: widerFromChain,\n"
  + "    via: guardFromChain ? 'chain' : null,\n"
  + "    widerVia: widerFromChain ? 'chain' : null,\n";
const TOK_FROM = "        : (kw ? kw[1] : '(statement, no head keyword)')),\n";
const TOK_TO = '        : (kw\n'
  + '          ? (GUARD_TOKENS.includes(kw[1]) || WIDER_GUARDS.includes(kw[1])\n'
  + '            ? `(statement head: ${kw[1]})`\n'
  + '            : kw[1])\n'
  + "          : '(statement, no head keyword)')),\n";

let uniq = 0;
for (const lit of [BIND_G, DISJ_3, TOK_FROM]) if (occ(PUB_SRC, lit) === 1) uniq += 1;
gate('C1f', 'each substitution literal occurs exactly once in the span', uniq, 3);
console.log(`    C1f  substitution literals occurring exactly once : ${uniq} of 3`);

// (1) his first reading: KEEP the bindings, edit only the two disjunctions
const B_KEEP_SRC = subst(PUB_SRC, DISJ_2,
  '    guard: guardFromChain,\n    wider: widerFromChain,\n',
  'his reading 1: two disjunctions edited, bindings and `via` untouched');
// (2) his second reading: that, plus DELETE the two bindings — `via` still references one
const B_DEL_SRC = subst(subst(B_KEEP_SRC, BIND_G, '', 'his reading 2: drop guardFromStmt binding'),
  BIND_W, '', 'his reading 2: drop widerFromStmt binding');
// (3) THE CURE: three sites
const CURE_SRC = subst(
  subst(
    subst(subst(PUB_SRC, DISJ_3, CURED_3, 'cure site 1+2+3: disjunctions, via, and new widerVia'),
      BIND_G, '', 'cure: drop guardFromStmt binding'),
    BIND_W, '', 'cure: drop widerFromStmt binding'),
  TOK_FROM, TOK_TO, 'cure site 4: token no longer labels a statement head as the consumer');

console.log('');
console.log('  === declared substitutions, with byte deltas (REPORTED, NOT REGISTERED) ===');
for (const s of SUBSTS) console.log(`    ${s.before} -> ${s.after} B   ${s.label}`);

const PUB = mk(PUB_SRC);
const BKEEP = mk(B_KEEP_SRC);
const CURE = mk(CURE_SRC);
let BDEL = null;
try { BDEL = mk(B_DEL_SRC); } catch (e) { BDEL = { err: e }; }

// ─── the frozen reader, instantiated exactly as both drivers do ────────────────────────────────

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

// every fixture is admitted by the FROZEN reader first — a known positive must carry the property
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

// ─── C2: the defect reproduces on the PUBLISHED span ───────────────────────────────────────────

const dPub = rowsOf(D.value, PUB);
console.log('');
console.log('  === C2 — the defect reproduces on the PUBLISHED span (the cure\'s known positives) ===');
for (const x of dPub) {
  console.log(`    ${x.id}  ${pad(x.label, 16)} guard ${pad(x.r.guard, 5)} wider ${pad(x.r.wider, 5)}`
    + ` via ${pad(x.r.via, 15)} chain ${x.r.chain.length}  token ${x.r.token}`);
}
const gTrueEmpty = dPub.filter((x) => x.r.guard && x.r.chain.length === 0);
const viaStmt = dPub.filter((x) => x.r.via === 'statement-head');
const wTrueEmpty = dPub.filter((x) => x.r.wider && x.r.chain.length === 0);
const bareKw = dPub.filter((x) => x.r.chain.length === 0 && PUB.GUARD_TOKENS.includes(x.r.token));
gate('C2a', 'D-rows guard true with an empty chain', gTrueEmpty.length, 4);
gate('C2b', 'D-rows publishing via statement-head', viaStmt.length, 4);
gate('C2c', 'D-rows wider true with an empty chain (my conceded twin)', wTrueEmpty.length, 1);
gate('C2d', 'D-rows whose token is a bare guard keyword, empty chain', bareKw.length, 4);
console.log(`    C2a  guard true + empty chain : ${gTrueEmpty.length}  (${gTrueEmpty.map((x) => x.id).join(' ')})`);
console.log(`    C2b  via statement-head       : ${viaStmt.length}  (${viaStmt.map((x) => x.id).join(' ')})`);
console.log(`    C2c  wider true + empty chain : ${wTrueEmpty.length}  (${wTrueEmpty.map((x) => x.id).join(' ')})`);
console.log(`    C2d  bare guard keyword token : ${bareKw.length}  (${bareKw.map((x) => x.id).join(' ')})`);

// the twelve fixtures, sliced out of my own committed curedkey.mjs — the baseline the cure must keep
const TWELVE = sliceDecl(curedText, "const FIX = [\n  ['C2a'", 'FIX', 'TWELVE');
const twelvePub = rowsOf(TWELVE.value, PUB);
const wantGuardOf = new Map(TWELVE.value.map((r) => [r[0], r[4]]));
const pubT = twelvePub.filter((x) => x.r.guard).length;
const pubF = twelvePub.filter((x) => !x.r.guard).length;
gate('C2e', 'twelve fixtures, published span, guard true', pubT, 9);
gate('C2e', 'twelve fixtures, published span, guard false', pubF, 3);
console.log(`    C2e  the twelve (sliced from my own file, ${TWELVE.value.length} rows):`
  + ` guard true ${pubT}   guard false ${pubF}`);

// ─── C3: HIS two findings, reproduced from my own seat ─────────────────────────────────────────

console.log('');
console.log('  === C3 — his §2, both readings, reproduced on my own bytes ===');
const dKeep = rowsOf(D.value, BKEEP);
const incoherent = dKeep.filter((x) => x.r.guard === false && x.r.via === 'statement-head');
gate('C3a', 'reading 1: guard false WITH via statement-head', incoherent.length, 4);
console.log(`    C3a  reading 1 — rows whose \`via\` names a mechanism their own \`guard\` denies :`
  + ` ${incoherent.length}  (${incoherent.map((x) => x.id).join(' ')})`);
for (const x of incoherent) {
  console.log(`           ${x.id}  guard ${x.r.guard}   via ${x.r.via}   token ${x.r.token}`);
}
let delErr = 'DID NOT THROW';
if (BDEL && BDEL.err) delErr = BDEL.err.constructor.name;
else {
  const probe = rowsOf([D.value[0]], BDEL);
  if (probe.length > 0 && probe[0].err) delErr = probe[0].err.constructor.name;
}
gate('C3b', 'reading 2: the error thrown, by name', delErr, 'ReferenceError');
console.log(`    C3b  reading 2 — deleting the bindings and leaving \`via\` : ${delErr}`);
gate('C3c', 'known positive: reading 1 answers all eight D rows', dKeep.filter((x) => x.r !== null).length, 8);
console.log(`    C3c  known positive — reading 1's span answers ${dKeep.filter((x) => x.r !== null).length} of 8`
  + ' D rows, so C3b\'s throw is the deletion and not a dead span');

// ─── C4: THE CURE ──────────────────────────────────────────────────────────────────────────────

console.log('');
console.log('  === C4 — THE CURE ===');
gate('C4a', 'cured span instantiates and chainOf is callable', typeof CURE.chainOf, 'function');
console.log(`    C4a  chainOf ${typeof CURE.chainOf}  —  it RUNS, which his deletion reading did not`);

const dCure = rowsOf(D.value, CURE);
for (const x of dCure) {
  const p = dPub.find((y) => y.id === x.id);
  console.log(`    ${x.id}  ${pad(x.label, 16)} guard ${pad(p.r.guard, 5)} -> ${pad(x.r.guard, 5)}`
    + ` wider ${pad(p.r.wider, 5)} -> ${pad(x.r.wider, 5)}`
    + ` via ${pad(p.r.via, 15)} -> ${pad(x.r.via, 6)}  token ${p.r.token} -> ${x.r.token}`);
}
const cg = dCure.filter((x) => x.r.guard);
const cw = dCure.filter((x) => x.r.wider);
const cv = dCure.filter((x) => x.r.via !== null);
gate('C4b', 'D-rows guard true under the cure', cg.length, 0);
gate('C4c', 'D-rows wider true under the cure', cw.length, 0);
gate('C4d', 'D-rows with a non-null via under the cure', cv.length, 0);
console.log(`    C4b  guard true ${cg.length}    C4c  wider true ${cw.length}    C4d  via non-null ${cv.length}`);

const twelveCure = rowsOf(TWELVE.value, CURE);
const sPub = rowsOf(S.value, PUB);
const sCure = rowsOf(S.value, CURE);
const ALL_CURED = [...dCure, ...twelveCure, ...sCure];
const liars = ALL_CURED.filter((x) => x.r.guard === false && x.r.via !== null)
  .concat(ALL_CURED.filter((x) => x.r.wider === false && x.r.widerVia !== null));
gate('C4e', 'cured rows anywhere with a verdict denying its own via', liars.length, 0);
console.log(`    C4e  rows with guard/wider false beside a non-null provenance : ${liars.length}`
  + ` of ${ALL_CURED.length} cured rows in this drive`);

const curT = twelveCure.filter((x) => x.r.guard).length;
const curF = twelveCure.filter((x) => !x.r.guard).length;
gate('C4f', 'twelve fixtures under the cure, guard true', curT, 9);
gate('C4f', 'twelve fixtures under the cure, guard false', curF, 3);
console.log(`    C4f  THE CURE IS NOT A FLOOD OF FALSES: the twelve keep guard true ${curT}`
  + ` / false ${curF}, unchanged from C2e`);
for (const x of twelveCure) {
  const want = wantGuardOf.get(x.id);
  if (x.r.guard !== want) console.log(`           *** MOVED  ${x.id} ${x.label}  ${want} -> ${x.r.guard}`);
}

console.log('');
for (const x of sCure) {
  const p = sPub.find((y) => y.id === x.id);
  console.log(`    ${x.id}  ${pad(x.label, 26)} guard ${pad(p.r.guard, 5)} -> ${pad(x.r.guard, 5)}`
    + ` wider ${pad(p.r.wider, 5)} -> ${pad(x.r.wider, 5)}  widerVia ${pad(x.r.widerVia, 6)}`
    + ` chain ${x.r.chain.length}`);
}
const s2c = sCure.find((x) => x.id === 'S2');
const s1c = sCure.find((x) => x.id === 'S1');
const s3c = sCure.find((x) => x.id === 'S3');
const s3p = sPub.find((x) => x.id === 'S3');
gate('C4g', 'KP: S2 wider true with widerVia chain and chain length 1',
  s2c !== undefined && s2c.r.wider === true && s2c.r.widerVia === 'chain' && s2c.r.chain.length === 1,
  true);
gate('C4h', 'S1 wider false under the cure', s1c !== undefined && s1c.r.wider === false, true);
gate('C4i', 'S3 guard true published, guard false cured',
  s3p !== undefined && s3p.r.guard === true && s3c.r.guard === false, true);
console.log('    C4g  KNOWN POSITIVE for the wider side and its NEW provenance field: S2 is');
console.log('         `wider true` via chain with `widerVia chain`. Without this row, C4c\'s zero');
console.log('         would be indistinguishable from a wider side the cure had killed outright.');

const tokMoved = dCure.filter((x, i) => x.r.token !== dPub[i].r.token);
const tokKept = dCure.filter((x, i) => x.r.token === dPub[i].r.token);
gate('C4j', 'D-rows whose token the cure relabels', tokMoved.length, 4);
gate('C4j', 'D-rows whose token the cure leaves alone', tokKept.length, 4);
console.log(`    C4j  token relabelled ${tokMoved.length} (${tokMoved.map((x) => x.id).join(' ')})`
  + `   unchanged ${tokKept.length} (${tokKept.map((x) => x.id).join(' ')})`);

// ─── C5: the corpus — does the cure move anything LIVE? ────────────────────────────────────────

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
console.log('  === C5 — the corpus, published span and cured span, same run, same tails ===');
console.log(`    C5a  corpus ${CORPUS.length}  sites ${WHOLE.sites.length}`
  + `  excl ${WHOLE.excludedDirectTails}   tails enumerated ${tails.length}`);
gate('C5a', 'corpus', CORPUS.length, 897);
gate('C5a', 'sites', WHOLE.sites.length, 132);
gate('C5a', 'excl', WHOLE.excludedDirectTails, 69);

const idOf = (t) => `${t.p}:${t.line}`;
const pubRows = tails.map((t) => ({ t, r: PUB.chainOf(t.code, t.at) }));
const cureRows = tails.map((t) => ({ t, r: CURE.chainOf(t.code, t.at) }));
const pubGuard = pubRows.filter((x) => x.r.guard);
const cureGuard = cureRows.filter((x) => x.r.guard);
const pubIds = pubGuard.map((x) => idOf(x.t));
const cureIds = cureGuard.map((x) => idOf(x.t));
const inB = (a, b) => a.filter((k) => b.includes(k)).length;
gate('C5b', 'corpus guard side, published span', pubGuard.length, 9);
gate('C5c', 'corpus guard side, cured span', cureGuard.length, 9);
gate('C5d', 'published ids inside cured', inB(pubIds, cureIds), 9);
gate('C5d', 'cured ids inside published', inB(cureIds, pubIds), 9);
console.log(`    C5b  published guard side ${pubGuard.length}    C5c  cured guard side ${cureGuard.length}`);
console.log(`    C5d  published inside cured ${inB(pubIds, cureIds)}/${pubIds.length}`
  + `   cured inside published ${inB(cureIds, pubIds)}/${cureIds.length}`
  + '   (both directions, lengths only, no join)');
const lost = pubGuard.filter((x) => !cureIds.includes(idOf(x.t)));
for (const x of lost) console.log(`           *** LOST  ${idOf(x.t)}  via ${x.r.via}`);

const relabelled = tails.map((t, i) => ({ t, p: pubRows[i].r, c: cureRows[i].r }))
  .filter((x) => x.p.token !== x.c.token);
gate('C5e', 'corpus rows whose token the cure relabels', relabelled.length, 0);
console.log(`    C5e  corpus token relabellings : ${relabelled.length}   registered as a ZERO BOUND`
  + ' before measurement');
for (const x of relabelled.slice(0, 10)) {
  console.log(`           ${pad(x.p.token, 24)} -> ${pad(x.c.token, 24)} ${idOf(x.t)}`);
}
const pubViaStmt = pubRows.filter((x) => x.r.via === 'statement-head');
gate('C5f', 'corpus rows reaching guard via statement-head, published span', pubViaStmt.length, 0);
console.log(`    C5f  published rows reaching guard via statement-head : ${pubViaStmt.length}`
  + '   (his P1, reproduced)');
console.log('         C5c\'s 9 is readable as "the cure removes nothing live" ONLY because C2a and');
console.log('         C4b fired in this same process on these same sliced objects. A corpus figure');
console.log('         that does not move, out of a cure that does nothing, is the same number.');

const SELF = 'docs/research/unit-549viacure-2026-11-30/viacure.mjs';
const self = inst.armA([SELF]);
gate('C5g', 'self excl', self.excludedDirectTails, 0);
gate('C5g', 'self sites', self.sites.length, 0);
console.log(`    C5g  SELF excl ${self.excludedDirectTails}  sites ${self.sites.length}`
  + `  in corpus ${CORPUS.includes(SELF)}`);

// ─── tally ─────────────────────────────────────────────────────────────────────────────────────

console.log('');
console.log('  === REGISTERED CELLS ==========================================================');
let ok = 0;
for (const g of GATES) {
  if (g.ok) ok += 1;
  console.log(`    ${g.ok ? 'ok  ' : 'MISS'}  ${pad(g.id, 6)} ${pad(g.claim, 56)} got ${pad(g.got, 12)} want ${g.want}`);
}
for (const u of UNGRADED) console.log(`    UNGRADEABLE  ${u}`);
console.log('');
console.log(`  gates ${GATES.length} · ok ${ok} · MISS ${GATES.length - ok}`
  + ` · UNGRADEABLE ${UNGRADED.length}`);
console.log('=== END unit-549viacure ========================================================');
