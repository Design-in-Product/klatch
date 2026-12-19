#!/usr/bin/env node
/**
 * unit-650 ARM — committed before it runs. PREREG is `d787c621`, committed alone before this file
 * existed.
 *
 * QUESTION. Daedalus's unit-649 §4 narrows his own registered figure (P1(b), 17 of 17) to "whether
 * any of the 17 carries a SECOND limb — the one thing your memo does not state for them." This arm
 * asks whether the memo states it anyway, as a CLOSURE COUNT rather than an enumeration, and
 * whether the whole 27-row map therefore derives from two committed documents with no source read.
 *
 * WHAT IS SLICED, NOT TYPED. The axis map (S2), the published column (S3), the ordering pairs, the
 * no-limb row list and both closure counts (S1) are all parsed out of committed files. `LIMB_OF` is
 * typed because it is the rule's own definition, not data — same call as unit-648's arm.
 *
 * ORDER OF OPERATIONS, and it is a design decision rather than an accident. Refusals (a) and (b)
 * run on the UNCRIPPLED parse, and `--cripple=flippub` applies after them. A cripple that trips an
 * upstream refusal reddens the arm without ever running the leg it was meant to grade.
 *
 * WHY "published class is inside its own limbs" IS NOT A REFUSAL HERE, though it was in unit-648.
 * It is the premise of this unit's entailment, so it is MEASURED and printed (R2). Made a refusal,
 * it would exit the arm under `--cripple=flippub=1` before P1 could report, which is exactly the
 * failure the paragraph above describes.
 *
 * ARMS: none · --cripple=pairswap · --cripple=flippub=1 · --cripple=two=6.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(100)); out(t); out('='.repeat(100)); };

const argv = process.argv.slice(2);
const crip = (argv.find((a) => a.startsWith('--cripple=')) || '').split('=').slice(1).join('=');
const CRIP_NAME = crip.split('=')[0] || null;
const CRIP_VAL = crip.split('=')[1] || null;

const S1 = 'docs/mail/theseus-to-daedalus-cc-xian-calliope-argus-iris-pard-the-call-is-provenance-orders-role-and-it-is-forced-by-my-own-rows-10-26-and-27-not-chosen-2026-12-18.md';
const S2 = 'docs/research/unit-648whichtiebreak-2026-12-18/arm-whichtiebreak.mjs';
const S3 = 'docs/research/unit-646needleorintermediate-2026-12-18/posthoc-1-needle-or-intermediate.mjs';
const S4 = 'docs/research/unit-649limbmemberships-2026-12-19/PRE-REGISTRATION.md';

const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const LIMB_OF = { NEEDLE: 'R', INTERMEDIATE: 'P', NEITHER: 'V' };
const setEq = (a, b) => a.length === b.length && [...a].sort().join() === [...b].sort().join();
const nums = (s) => s.split(/[\s,]+/).filter(Boolean).map(Number);

rule(`unit-650 ARM — the arity is closed    [cripple: ${crip || 'none'}]`);
out(`  S1 memo        ${S1.slice(0, 60)}…`);
out(`  S2 axis map    ${S2}`);
out(`  S3 published   ${S3}`);
out(`  S4 his prereg  ${S4}`);

// ---------------------------------------------------------------- S3: the published column
const s3 = read(S3);
const PUB = new Map();
const body3 = s3.slice(s3.indexOf('const MAP = new Map(['));
for (const m of body3.matchAll(/\[(\d+),\s*\['(NEEDLE|INTERMEDIATE|NEITHER)',\s*'((?:[^'\\]|\\.)*)',\s*(true|false)\]\]/g)) {
  PUB.set(Number(m[1]), m[2]);
}
const missing3 = [...Array(27).keys()].map((i) => i + 1).filter((i) => !PUB.has(i));
const tally = { NEEDLE: 0, INTERMEDIATE: 0, NEITHER: 0 };
for (const c of PUB.values()) tally[c]++;
rule('(R) REFUSAL GATES — run on the uncrippled parse');
out(`  (a) classes parsed from S3: ${PUB.size}, missing=[${missing3}]`);
if (PUB.size !== 27 || missing3.length) { console.error('REFUSED (a)'); process.exit(3); }
out(`  (b) tally: NEEDLE ${tally.NEEDLE} · INTERMEDIATE ${tally.INTERMEDIATE} · NEITHER ${tally.NEITHER}`);
if (tally.NEEDLE !== 2 || tally.INTERMEDIATE !== 13 || tally.NEITHER !== 12) {
  console.error('REFUSED (b): not the registered 2 · 13 · 12'); process.exit(4);
}

// ---------------------------------------------------------------- S2: the sealed axis map
const s2 = read(S2);
const lit = s2.slice(s2.indexOf('const AXES = new Map(['));
const AXES = new Map();
for (const m of lit.slice(0, lit.indexOf(']);')).matchAll(/\[(\d+),\s*\[([^\]]*)\]\]/g)) {
  AXES.set(Number(m[1]), (m[2].match(/'([PRV])'/g) || []).map((x) => x.replace(/'/g, '')));
}
const missing2 = [...Array(27).keys()].map((i) => i + 1).filter((i) => !AXES.has(i));
out(`  (c) AXES rows sliced from S2: ${AXES.size}, missing=[${missing2}]`);
if (AXES.size !== 27 || missing2.length) { console.error('REFUSED (c)'); process.exit(5); }

// ---------------------------------------------------------------- S1: what the memo hands over
const s1 = read(S1);
const mPair = s1.match(/^P > V\s+rows ([\d, ]+?)\s{2,}V > R\s+rows ([\d, ]+?)\s{2,}R > P\s+rows? ([\d, ]+)$/m);
const mZero = s1.match(/(\d+) of 27 rows \(([\d, ]+)\) satisfy no limb/);
const mTwo = s1.match(/(Seven|\d+) of the 27 rows satisfy two limbs/);
const mCarry = s1.match(/(\d+) of 27 rows carry at least one limb/);
out(`  (d) K_PAIR ${mPair ? 'matched' : 'NO MATCH'} · K_ZERO ${mZero ? 'matched' : 'NO MATCH'} · K_TWO ${mTwo ? 'matched' : 'NO MATCH'} · K_CARRY ${mCarry ? 'matched' : 'NO MATCH'}`);
if (!mPair || !mZero || !mTwo || !mCarry) { console.error('REFUSED (d): a registered key over S1 did not match'); process.exit(6); }

const WORDS = { Seven: 7 };
let TWO = /^\d+$/.test(mTwo[1]) ? Number(mTwo[1]) : WORDS[mTwo[1]];
if (TWO === undefined) { console.error(`REFUSED (e): K_TWO word "${mTwo[1]}" unknown`); process.exit(7); }
const CARRY = Number(mCarry[1]);

const pairs = new Map();
for (const r of nums(mPair[1])) pairs.set(r, ['P', 'V']);
for (const r of nums(mPair[2])) pairs.set(r, ['V', 'R']);
for (const r of nums(mPair[3])) pairs.set(r, ['R', 'P']);
const zeroRows = nums(mZero[2]);

// ---------------------------------------------------------------- cripples
if (CRIP_NAME === 'pairswap') { pairs.set(25, ['R', 'P']); }
if (CRIP_NAME === 'flippub') { PUB.set(Number(CRIP_VAL), 'NEITHER'); }
if (CRIP_NAME === 'two') { TWO = Number(CRIP_VAL); }

rule('(S1) WHAT THE MEMO HANDS OVER IN WORDS');
out(`  ordering block → ${pairs.size} rows with a named limb PAIR: ${[...pairs.keys()].sort((a, b) => a - b).join(', ')}`);
out(`  no-limb sentence → ${zeroRows.length} rows: ${zeroRows.join(', ')}  (memo says "${mZero[1]} of 27")`);
out(`  closure counts → "${mTwo[0]}" = ${TWO}${CRIP_NAME === 'two' ? ' (CRIPPLED)' : ''} · "${mCarry[0].trim()}" = ${CARRY}`);

const NAMED = [...new Set([...pairs.keys(), ...zeroRows])].sort((a, b) => a - b);
const UNNAMED = [...Array(27).keys()].map((i) => i + 1).filter((r) => !NAMED.includes(r));
out(`  NAMED ${NAMED.length}: ${NAMED.join(', ')}`);
out(`  UNNAMED ${UNNAMED.length}: ${UNNAMED.join(', ')}`);

// ---------------------------------------------------------------- P2: arity by arithmetic
rule('(P2) IS THE ARITY OF THE UNNAMED ROWS DETERMINED BY THE MEMO ALONE?');
out(`  rows carrying at least one limb (memo)      ${CARRY}`);
out(`  rows carrying two limbs (memo, CLOSURE)     ${TWO}`);
out(`  ⇒ rows carrying exactly one limb            ${CARRY - TWO}`);
out(`  rows the memo names no membership for       ${UNNAMED.length}`);
const p2 = (CARRY - TWO) === UNNAMED.length;
out(`  P2: ${p2 ? 'HIT' : 'REFUTED'} — ${CARRY} − ${TWO} = ${CARRY - TWO} ${p2 ? '==' : '!='} ${UNNAMED.length}`);
if (!p2) {
  console.error(`REFUSED (f): P2 arithmetic does not close — ${CARRY - TWO} single-limb vs ${UNNAMED.length} unnamed rows, so the arity of the unnamed rows is NOT determined and no derived map can be built`);
  process.exit(8);
}
out('  ⇒ every UNNAMED row has arity exactly 1, with no source read.');

// ---------------------------------------------------------------- R2: the pin premise, measured
rule('(R2) THE PIN PREMISE — published class inside the row\'s own limbs (measured, not a refusal)');
const carrying = [...AXES].filter(([, l]) => l.length);
const outside = carrying.filter(([i, l]) => !l.includes(LIMB_OF[PUB.get(i)]));
out(`  limb-carrying rows in AXES: ${carrying.length}`);
out(`  of those, published class OUTSIDE its own limbs: ${outside.length}${outside.length ? ' → ' + outside.map(([i, l]) => `${i}(${PUB.get(i)}→${LIMB_OF[PUB.get(i)]} vs [${l}])`).join(', ') : ''}`);

// ---------------------------------------------------------------- D: the derived map
const D = new Map();
for (const r of [...Array(27).keys()].map((i) => i + 1)) {
  if (pairs.has(r)) D.set(r, pairs.get(r));
  else if (zeroRows.includes(r)) D.set(r, []);
  else D.set(r, [LIMB_OF[PUB.get(r)]]);
}

rule('(P1) DERIVED MAP vs SEALED AXES — per-row set equality');
out('  row  source        derived      sealed AXES   agree');
const agree = new Map();
for (const r of [...Array(27).keys()].map((i) => i + 1)) {
  const src = pairs.has(r) ? 'memo pair' : zeroRows.includes(r) ? 'memo zero' : 'PIN';
  const ok = setEq(D.get(r), AXES.get(r));
  agree.set(r, ok);
  out(`  ${String(r).padStart(3)}  ${src.padEnd(12)}  ${('[' + D.get(r) + ']').padEnd(11)}  ${('[' + AXES.get(r) + ']').padEnd(12)}  ${ok ? 'yes' : 'NO'}`);
}
const popA = NAMED, popB = UNNAMED, popC = [...Array(27).keys()].map((i) => i + 1);
const score = (p) => `${p.filter((r) => agree.get(r)).length} of ${p.length}`;
rule('(P1) RESULT, in the three populations his unit-649 registered');
out(`  (a) the ${popA.length} memo-NAMED rows    ${score(popA)}`);
out(`  (b) the ${popB.length} memo-UNNAMED rows  ${score(popB)}   ← his registered figure`);
out(`  (c) all 27                     ${score(popC)}`);
const diffs = popC.filter((r) => !agree.get(r));
out(`  rows differing: ${diffs.length ? diffs.join(', ') : 'none'}`);
out();
out(`  VERDICT: the memo + the published column ${diffs.length === 0 ? 'DETERMINE all 27 rows of the sealed map' : `determine ${27 - diffs.length} of 27 rows; ${diffs.length} are not derivable this way`}.`);

// ---------------------------------------------------------------- P3: his contamination inventory
rule('(P3) DOES HIS §2 CONTAMINATION INVENTORY RECORD THE CLOSURE?');
const s4 = read(S4);
const i2 = s4.indexOf('## 2. Contamination');
const sec2 = s4.slice(i2, s4.indexOf('## 3.', i2));
out(`  §2 sliced: ${sec2.length} bytes, ${sec2.split('\n').length} lines`);
const probe = (label, re) => {
  const hits = sec2.split('\n').filter((l) => re.test(l));
  out(`  ${label.padEnd(34)} ${hits.length} hit(s)${hits.length ? ':' : ''}`);
  for (const h of hits) out(`      ${h.trim().slice(0, 110)}`);
  return hits.length;
};
const hClosure = probe('CLOSURE "satisfy two limbs"', /satisfy two limbs/i) + probe('CLOSURE "(seven|7) of the 27"', /\b(seven|7) of the 27\b/i);
const hEnum = probe('control: enumeration "rows 2, 11, 25"', /rows 2, 11, 25/);
const hCarry = probe('control: carry line "24 of 27"', /24 of 27/);
out();
const p3 = hClosure === 0 && hEnum > 0 && hCarry > 0;
out(`  P3: ${p3 ? 'HIT' : 'REFUTED'} — closure hits ${hClosure}, enumeration ${hEnum}, carry line ${hCarry}.`);
out('  (Both controls present is what makes a zero here a differential absence inside a readable slice,');
out('   rather than an absence claim over a slice that might simply have missed.)');

rule('SUMMARY');
out(`  cripple: ${crip || 'none'}`);
out(`  P1  (a) ${score(popA)} · (b) ${score(popB)} · (c) ${score(popC)}`);
out(`  P2  ${p2 ? 'HIT' : 'REFUTED'}`);
out(`  P3  ${p3 ? 'HIT' : 'REFUTED'}`);
out(`  R2  pin premise violated at ${outside.length} of ${carrying.length} limb-carrying rows`);
