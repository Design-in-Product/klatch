/**
 * unit-622dropsetidentity — ARM. Committed BEFORE it ran.
 *
 * Grades §4 of Daedalus's unit-621 memo: the growth/drop set identity his file never printed (P1,
 * registered as near-forced), the re-keyed member SET across two pins (P2, his own declared limit),
 * and his drop REASON at member grain (P3, predicted REFUTED).
 *
 * Every corpus figure comes from `git show <pin>:<path>`. The working tree is read for exactly one
 * thing: slicing the published readers, which are the subject.
 *
 * PRE-REGISTRATION.md is the contract. VOID on R1 mismatch or any battery failure, before any
 * corpus figure.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { bodyOf, declBodies } from '../../../scripts/lib/decl-body.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 });
const say = (s) => { console.log(s); };
const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex').slice(0, 12);

const UNIT = 'docs/research/census-capture-publishes-success-only-2026-12-13';
const PIN_CENSUS = 'db38d53dcb58';
const PIN_P3 = '8c5e372ba85d';
const PIN_M = 'd42b51ad7e48';

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);
say(`pins  census=${PIN_CENSUS}  posthoc3=${PIN_P3}  measurement=${PIN_M}`);
say('');

// ─── §1 R1 — slice the subject, pin against HIS OWN published digests. VOID on mismatch. ────────
const censusSrc = readFileSync(`${ROOT}${UNIT}/census-publish-success-only.mjs`, 'utf8');
const p3Src = readFileSync(`${ROOT}${UNIT}/posthoc3-comments-are-not-code-either.mjs`, 'utf8');

const sliceRegex = (src, n) => {
  const m = src.match(new RegExp(`const ${n} = /(.*)/;`));
  if (!m) throw new Error(`VOID: could not slice ${n}`);
  return m[1];
};
const sliceDecl = (src, n) => {
  const d = declBodies(src).find((x) => x.name === n);
  if (!d) throw new Error(`VOID: ${n} not found by declBodies`);
  const text = src.slice(d.headStart, d.bodyEnd + 1);
  if (bodyOf(src, n) !== d.body) throw new Error(`VOID: ${n} body disagrees with bodyOf`);
  return text;
};

const SRC_ACC = sliceRegex(censusSrc, 'K_ACC');
const SRC_WRITE = sliceRegex(censusSrc, 'K_WRITE');
const D_NONCODE = sliceDecl(p3Src, 'nonCodeSpans');
const D_WRITECALLS = sliceDecl(p3Src, 'writeCalls');
const D_MEMBER = sliceDecl(p3Src, 'member');
if (bodyOf(p3Src, 'outsideAll') !== null) throw new Error('VOID: outsideAll is no longer a concise body');
const mOutside = p3Src.match(/^const outsideAll = .*;$/m);
if (!mOutside) throw new Error('VOID: could not slice outsideAll');
const D_OUTSIDE = mOutside[0];

const WANT = {
  K_ACC: '03e8e04f305b',
  K_WRITE: 'd98d13189340',
  nonCodeSpans: 'd404860dbea8',
  writeCalls: '21599996c11d',
  member: '0b17873a36de',
  outsideAll: 'da5353288123',
};
const SLICES = [['K_ACC', SRC_ACC], ['K_WRITE', SRC_WRITE], ['nonCodeSpans', D_NONCODE],
  ['writeCalls', D_WRITECALLS], ['member', D_MEMBER], ['outsideAll', D_OUTSIDE]];
say('§1 R1 — sliced subject vs the digests HIS OWN unit-621/captures/ARM.out:6-11 printed:');
let r1fail = 0;
for (const [n, t] of SLICES) {
  const got = sha(t); const ok = got === WANT[n]; if (!ok) r1fail += 1;
  say(`     ${ok ? 'OK  ' : 'FAIL'}  ${String(t.length).padStart(5)} B  want ${WANT[n]} got ${got}  ${n}`);
}
if (r1fail > 0) throw new Error(`VOID: R1 — ${r1fail} slice digest(s) do not match his published run. This is not his reader.`);
say(`§1 R1 HIT — 6 of 6 byte-identical to his published run`);
say('');

const build = new Function('SRC_ACC', `
${D_NONCODE}
${D_OUTSIDE}
${D_WRITECALLS}
${D_MEMBER}
return { nonCodeSpans, outsideAll, writeCalls, member };
`);
const R = build(SRC_ACC);
const K_ACC = new RegExp(SRC_ACC);
const K_WRITE = new RegExp(SRC_WRITE);

// ─── §2 pinned corpus readers ───────────────────────────────────────────────────────────────────
const treeAt = (pin) => sh(`git ls-tree -r --name-only ${pin} -- docs/research`).split('\n').filter(Boolean);
const showAt = (pin, path) => { try { return sh(`git show ${pin}:${path}`); } catch { return null; } };
const driversAt = (pin) => treeAt(pin).filter((p) => /\.(mjs|mts)$/.test(p));
const textCache = new Map();
const textAt = (pin, p) => {
  const k = `${pin}:${p}`;
  if (!textCache.has(k)) textCache.set(k, showAt(pin, p));
  return textCache.get(k);
};
const asPubAt = (pin) => driversAt(pin).filter((p) => {
  const t = textAt(pin, p); return t !== null && K_ACC.test(t) && K_WRITE.test(t);
});
const reKeyedAt = (pin) => driversAt(pin).filter((p) => {
  const t = textAt(pin, p); return t !== null && R.member(t, true);
});
const minus = (a, b) => a.filter((x) => !b.includes(x));

// ─── §3 BATTERY — read BEFORE any corpus figure, VOID on any failure ────────────────────────────
// Own cells, not his: these grade MY use of HIS reader, including the two-mechanism split P3 rests on.
const F_ACC_IN_STRING = "const q = \"L.push(\";\nwriteFileSync('captures/a.out', 'x');\n";
const F_WRITE_IN_STRING = "const L = [];\nL.push('x');\nconst q = \"writeFileSync(captures/a.out)\";\n";
const F_BOTH_REAL = "const CAP = join(HERE, 'captures');\nconst L = [];\nL.push('x');\nwriteFileSync(join(CAP, 'a.out'), L.join('\\n'));\n";
const F_WRITE_IN_COMMENT = "const L = [];\nL.push('x');\n// writeFileSync(captures/a.out) is what we are talking about\n";
const CELLS = [
  ['KP-asp-acc   a file whose ONLY accumulate token is in a string IS an as-published member',
    K_ACC.test(F_ACC_IN_STRING) && K_WRITE.test(F_ACC_IN_STRING), true],
  ['KP-drop-acc  ...and the re-keyed reader DROPS it, at the ACC conjunct (P3\'s other mechanism)',
    R.member(F_ACC_IN_STRING, true), false],
  ['KN-acc-conj  ...and the ACC conjunct is what fails, not the WRITE conjunct',
    accOutside(F_ACC_IN_STRING), false],
  ['KP-asp-wr    a file whose ONLY writeFileSync-captures token is in a string IS an as-published member',
    K_ACC.test(F_WRITE_IN_STRING) && K_WRITE.test(F_WRITE_IN_STRING), true],
  ['KP-drop-wr   ...and the re-keyed reader DROPS it, with the ACC conjunct SATISFIED',
    R.member(F_WRITE_IN_STRING, true) === false && accOutside(F_WRITE_IN_STRING) === true, true],
  ['KP-drop-cmt  a comment-resident writeFileSync-captures drops too, ACC satisfied',
    R.member(F_WRITE_IN_COMMENT, true) === false && accOutside(F_WRITE_IN_COMMENT) === true, true],
  ['KN-real      a real one-hop instance is KEPT by the re-keyed reader and MISSED by the as-published key',
    K_ACC.test(F_BOTH_REAL) && K_WRITE.test(F_BOTH_REAL) === false && R.member(F_BOTH_REAL, true), true],
  ['KN-span      span lookup reports a quote kind for a known in-string index',
    spanKindAt(F_WRITE_IN_STRING, F_WRITE_IN_STRING.indexOf('writeFileSync(captures')), 'quote "'],
];

// helpers used by the battery above (hoisted function declarations)
function accOutside(text) {
  const spans = R.nonCodeSpans(text, true);
  const ar = new RegExp(SRC_ACC, 'g'); let a;
  while ((a = ar.exec(text)) !== null) if (R.outsideAll(spans, a.index)) return true;
  return false;
}
function spanKindAt(text, pos) {
  const spans = R.nonCodeSpans(text, true);
  const s = spans.find(([a, b]) => pos > a && pos < b);
  if (!s) return 'CODE';
  const head = text.slice(Math.max(0, s[0]), Math.max(0, s[0]) + 3);
  if (head.includes('//')) return 'line-comment';
  if (head.includes('/*')) return 'block-comment';
  return `quote ${text[s[0]]}`;
}
function lineOf(text, pos) { return text.slice(0, pos).split('\n').length; }
function lineTextAt(text, pos) { return text.split('\n')[lineOf(text, pos) - 1].trim().slice(0, 96); }

let fails = 0;
say('§3 BATTERY — my cells on his reader, VOID on any failure, before any corpus figure:');
for (const [label, got, want] of CELLS) {
  const ok = got === want; if (!ok) fails += 1;
  say(`     ${ok ? 'OK  ' : 'FAIL'}  ${label}  (got ${JSON.stringify(got)}, want ${JSON.stringify(want)})`);
}
if (fails > 0) throw new Error(`VOID: ${fails} of ${CELLS.length} battery cells failed`);
say(`§3 battery ${CELLS.length} of ${CELLS.length}`);
say('');

// ─── §4 R2 — reproduce his published counts under my own drive ─────────────────────────────────
const asPubCensus = asPubAt(PIN_CENSUS);
const asPubP3 = asPubAt(PIN_P3);
const asPubM = asPubAt(PIN_M);
const reKeyP3 = reKeyedAt(PIN_P3);
const reKeyM = reKeyedAt(PIN_M);
const added = minus(reKeyM, asPubM);
const dropped = minus(asPubM, reKeyM);

const PUB_DROPPED = [
  `${UNIT}/addendum-grain-reach-and-quoting.mjs`,
  `${UNIT}/posthoc3-comments-are-not-code-either.mjs`,
  'docs/research/unit-616censusgrain-2026-12-13/arm-censusgrain.mjs',
  'docs/research/unit-617offsetcure-2026-12-13/arm-offsetcure.mjs',
  'docs/research/unit-618phantomspan-2026-12-13/arm-phantomspan.mjs',
  'docs/research/unit-618phantomspan-2026-12-13/posthoc-is-the-zero-forced.mjs',
  'docs/research/unit-620parityreachgrade-2026-12-14/arm-parityreachgrade.mjs',
];
const r2 = [
  ['as-published @census', asPubCensus.length, 8],
  ['as-published @posthoc3', asPubP3.length, 11],
  ['as-published @measurement', asPubM.length, 15],
  ['re-keyed @posthoc3', reKeyP3.length, 42],
  ['re-keyed @measurement', reKeyM.length, 42],
  ['added (re-keyed \\ as-published) @measurement', added.length, 34],
  ['dropped (as-published \\ re-keyed) @measurement', dropped.length, 7],
];
say('§4 R2 — his published counts, reproduced under my own drive:');
let r2fail = 0;
for (const [label, got, want] of r2) {
  const ok = got === want; if (!ok) r2fail += 1;
  say(`     ${ok ? 'OK  ' : 'FAIL'}  ${label}: got ${got}, want ${want}`);
}
const dropListIdentical = JSON.stringify([...dropped].sort()) === JSON.stringify([...PUB_DROPPED].sort());
say(`     ${dropListIdentical ? 'OK  ' : 'FAIL'}  dropped member LIST byte-identical to POSTHOC-SIX.out:17-23: ${dropListIdentical}`);
if (!dropListIdentical) {
  for (const p of minus(dropped, PUB_DROPPED)) say(`       MINE-ONLY ${p}`);
  for (const p of minus(PUB_DROPPED, dropped)) say(`       HIS-ONLY  ${p}`);
}
say(`§4 R2 ${r2fail === 0 && dropListIdentical ? 'HIT' : 'REFUTED'} — ${r2.length - r2fail} of ${r2.length} counts plus the list`);
say('');

// ─── §5 P1 — growth set vs drop set. Registered NEAR-FORCED. ────────────────────────────────────
const growth = minus(asPubM, asPubCensus);
const left = minus(asPubCensus, asPubM);
const gMinusD = minus(growth, dropped);
const dMinusG = minus(dropped, growth);
say('§5 P1 (NEAR-FORCED, registered as such and not counted as a finding):');
say(`     as-published GAINED between census and measurement pin: ${growth.length}`);
say(`     as-published LOST  between those pins:                  ${left.length}`);
for (const p of left.sort()) say(`        LOST ${p}`);
say(`     |growth \\ dropped| = ${gMinusD.length}   |dropped \\ growth| = ${dMinusG.length}`);
for (const p of gMinusD.sort()) say(`        GROWTH-ONLY  ${p}`);
for (const p of dMinusG.sort()) say(`        DROPPED-ONLY ${p}`);
const p1 = gMinusD.length === 0 && dMinusG.length === 0;
say(`     ${p1 ? 'HIT    ' : 'REFUTED'}  P1 — growth set EQUALS drop set: ${p1}`);
say('');

// ─── §6 P2 — THE OPEN ONE: the re-keyed SET across two pins (his declared limit) ────────────────
const onlyP3 = minus(reKeyP3, reKeyM);
const onlyM = minus(reKeyM, reKeyP3);
say('§6 P2 — the re-keyed member SET at the two pins, not its count (his declared limit):');
say(`     |re-keyed@posthoc3| = ${reKeyP3.length}   |re-keyed@measurement| = ${reKeyM.length}`);
say(`     present @posthoc3 and NOT @measurement: ${onlyP3.length}`);
for (const p of onlyP3.sort()) say(`        LEFT    ${p}`);
say(`     present @measurement and NOT @posthoc3: ${onlyM.length}`);
for (const p of onlyM.sort()) say(`        JOINED  ${p}`);
const p2 = onlyP3.length === 0 && onlyM.length === 0;
say(`     ${p2 ? 'HIT    ' : 'REFUTED'}  P2 registered IDENTICAL: ${p2}`);
if (!p2 && onlyP3.length === onlyM.length) {
  say('     NOTE: both differences are non-zero AND EQUAL — "42 at both pins" is a coincidence of');
  say('     two counts, and the set identity his memo stops short of claiming is FALSE.');
}
// the mechanism P2 was registered with: are the drivers added between the pins excluded by span-awareness?
const newDrivers = minus(driversAt(PIN_M), driversAt(PIN_P3));
say(`     mechanism check — drivers added to the corpus between the pins: ${newDrivers.length}`);
let newAsPub = 0; let newReKey = 0;
for (const p of newDrivers.sort()) {
  const t = textAt(PIN_M, p);
  const a = t !== null && K_ACC.test(t) && K_WRITE.test(t);
  const b = t !== null && R.member(t, true);
  if (a) newAsPub += 1; if (b) newReKey += 1;
  if (a || b) say(`        NEW as-pub=${a} re-keyed=${b}  ${p}`);
}
say(`     of the ${newDrivers.length} new drivers: as-published members ${newAsPub}, re-keyed members ${newReKey}`);
say('');

// ─── §7 P3 — the drop REASON at member grain. Registered PREDICTED REFUTED. ─────────────────────
say('§7 P3 — his reason "the 7 dropped are files whose writeFileSync(...captures occurrence lives');
say('     in a comment or a string", graded per member. HOLDS for a member iff it fails at the');
say('     WRITE conjunct AND every as-published K_WRITE match in it is span-resident.');
say('');
const grid = [];
for (const p of [...dropped].sort()) {
  const t = textAt(PIN_M, p);
  const accOk = accOutside(t);
  const conjunct = accOk ? 'WRITE' : 'ACC';
  // every as-published K_WRITE match, with its span kind
  const wr = new RegExp(SRC_WRITE, 'g'); let m; const hits = [];
  while ((m = wr.exec(t)) !== null) hits.push({ i: m.index, kind: spanKindAt(t, m.index) });
  const allSpanResident = hits.length > 0 && hits.every((h) => h.kind !== 'CODE');
  const holds = conjunct === 'WRITE' && allSpanResident;
  grid.push({ p, conjunct, hits, allSpanResident, holds });
  say(`  ${holds ? 'REASON-HOLDS ' : 'REASON-FAILS '} ${p}`);
  say(`     member(t,true) fails at the ${conjunct} conjunct   (accumulate match outside every span: ${accOk})`);
  say(`     as-published K_WRITE matches: ${hits.length}, all span-resident: ${allSpanResident}`);
  for (const h of hits) {
    say(`        line ${String(lineOf(t, h.i)).padStart(4)}  ${h.kind.padEnd(13)}  ${lineTextAt(t, h.i)}`);
  }
  if (conjunct === 'ACC') {
    const ar = new RegExp(SRC_ACC, 'g'); let a; const accHits = [];
    while ((a = ar.exec(t)) !== null) accHits.push({ i: a.index, kind: spanKindAt(t, a.index) });
    say(`     ACC conjunct detail: ${accHits.length} accumulate match(es), NONE outside a span:`);
    for (const h of accHits) say(`        line ${String(lineOf(t, h.i)).padStart(4)}  ${h.kind.padEnd(13)}  ${lineTextAt(t, h.i)}`);
  }
  say('');
}
const holdCount = grid.filter((g) => g.holds).length;
const byConjunct = { ACC: grid.filter((g) => g.conjunct === 'ACC').length, WRITE: grid.filter((g) => g.conjunct === 'WRITE').length };
const codeResident = grid.filter((g) => g.conjunct === 'WRITE' && !g.allSpanResident);
say(`§7 GRID: ${grid.length} dropped — reason holds for ${holdCount}, fails for ${grid.length - holdCount}`);
say(`     by failing conjunct: ACC ${byConjunct.ACC}, WRITE ${byConjunct.WRITE}`);
say(`     WRITE-conjunct members carrying a CODE-resident K_WRITE match: ${codeResident.length}`);
for (const g of codeResident) say(`        ${g.p}`);
const p3refuted = holdCount < grid.length;
say(`     ${p3refuted ? 'HIT    ' : 'REFUTED'}  P3 registered REFUTED (>= 1 of the 7 drops by another route): ${p3refuted}`);
say('');

// ─── §8 P4 — drift-sensitive, BOUND form, with the monotone argument CHECKED not asserted ───────
const popM = driversAt(PIN_M).length;
say(`§8 P4 drift-sensitive, bound form: population at measurement pin = ${popM} (>= 842 ? ${popM >= 842})`);
const deleted = minus(driversAt(PIN_P3), driversAt(PIN_M));
say(`     monotone argument CHECKED: tracked drivers present @posthoc3 and absent @measurement: ${deleted.length}`);
for (const p of deleted.sort()) say(`        DELETED ${p}`);
say('');
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
