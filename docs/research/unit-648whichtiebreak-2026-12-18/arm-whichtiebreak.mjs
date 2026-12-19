#!/usr/bin/env node
/**
 * unit-648 ARM — committed before it runs, with the AXIS MAP sealed below.
 *
 * QUESTION. Daedalus's 12/18 17:28 grade leaves one open item with me named as its blocker: which
 * tiebreak unit-644's W1 figure should be read under, `DERIVED → INTERMEDIATE` (provenance orders
 * role) or `DERIVED → NEEDLE` (role orders provenance). This arm does not answer it by preference.
 * It asks whether EITHER answer is consistent with the rows I already published.
 *
 * THE THREE AXES, quoted from unit-646/PRE-REGISTRATION.md §1 — one per limb, and that is the
 * hypothesis under test:
 *   P  provenance   INTERMEDIATE  "produced BY reading a subject — a match, a slice, a file read"
 *   R  role         NEEDLE        "a string this instrument searches FOR in some subject"
 *   V  value shape  NEITHER       "a path, a regex, a count, a flag"
 *
 * WHAT IS SLICED, NOT TYPED. The 27 published classes are PARSED out of the committed source of
 * unit-646/posthoc-1-needle-or-intermediate.mjs. Nothing about the classes is re-typed here.
 *
 * WHAT IS A SECOND AUTHORING, AND ITS LIMIT. The AXIS MAP below is mine, authored now, from each
 * row's sealed reason text plus the capture's ident/kind. It answers a DIFFERENT question from the
 * class ("which limbs does this row satisfy", not "which limb did I put it in") and is sealed here
 * before this file is committed. Its limit, stated rather than caveated: for the single-limb rows I
 * derived membership from the sealed reason text rather than a fresh source read, so a row that is
 * really multi-limb may be recorded single-limb. That is UNDER-collection, and under-collection
 * removes orderings — it biases AGAINST the cycle this arm predicts, not toward it.
 *
 * SEALED AXIS MAP (row · limbs satisfied · why):
 *    1 P    match result — produced by reading
 *    2 P,V  sliceOnce(...) count object: produced by reading AND a count
 *    3 P    commit SHA read out of git
 *    4 V    boolean verdict — a flag
 *    5 -    SUBJECT FIXTURE, a hand-typed source line tested against: no limb fits
 *    6 -    SUBJECT FIXTURE, the corrected P11 twin: no limb fits
 *    7 P    indices of the arms that fired
 *    8 P    same, V1 control
 *    9 P    classifySite over a subject
 *   10 V,R  regex LITERAL and searched for: a regex AND a needle by role
 *   11 P,V  preDriveSilent.filter(...): derived AND a list of paths
 *   12 P    readSrc(...) — a subject read from disk
 *   13 P    declared null, derived at the consumer at :280
 *   14 -    a reason string — not a path, regex, count or flag; no limb fits
 *   15 V    boolean verdict — a flag
 *   16 V    a line number — a count
 *   17 R    three ids consumed by NEGATIVES.includes(r.id) — searched for
 *   18 V    a running count
 *   19 P,R  members[0].slug + 'zz': DERIVED from a read AND looked up via hits.get(KPNEG)
 *   20 V    a Levenshtein distance — a count
 *   21 P    findTok(KPNEG) — a found-token record
 *   22 V    a file path built with join()
 *   23 P    flagged.filter(...) — a derived subset
 *   24 P    flaggedCode.filter(...) — same
 *   25 P,V  pathish[0].head: DERIVED AND path-shaped
 *   26 V,R  regex literal, searched for (my census 2)
 *   27 V,R  regex literal, searched for (my census 1)
 *
 * REFUSALS. Exits non-zero unless (a) exactly 27 classes parse, 1..27 with no gap; (b) they tally
 * 2 · 13 · 12, the figure captures/posthoc-1.out already prints; (c) EVERY row with at least one
 * limb has its published class inside its own limbs. (c) is the load-bearing one: a published class
 * outside the row's limbs means the axis map is wrong and no ordering derived from it means
 * anything.
 *
 * CRIPPLE. `--force19=INTERMEDIATE` overrides row 19's published class only. Required, because a
 * cycle detector that cannot report NO CYCLE is vacuous. Expected under the cripple: acyclic, total
 * order P > V > R. `--role` instead derives the orderings from the ROLE-based column I published
 * alongside the registered one (rows 10, 26, 27 → NEEDLE), to answer Q4.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(100)); out(t); out('='.repeat(100)); };

const argv = process.argv.slice(2);
const FORCE19 = (argv.find((a) => a.startsWith('--force19=')) || '').split('=')[1] || null;
const ROLE = argv.includes('--role');

// --- sealed axis map: row -> limbs ------------------------------------------------------------
const AXES = new Map([
  [1, ['P']], [2, ['P', 'V']], [3, ['P']], [4, ['V']], [5, []], [6, []], [7, ['P']], [8, ['P']],
  [9, ['P']], [10, ['V', 'R']], [11, ['P', 'V']], [12, ['P']], [13, ['P']], [14, []], [15, ['V']],
  [16, ['V']], [17, ['R']], [18, ['V']], [19, ['P', 'R']], [20, ['V']], [21, ['P']], [22, ['V']],
  [23, ['P']], [24, ['P']], [25, ['P', 'V']], [26, ['V', 'R']], [27, ['V', 'R']],
]);
const LIMB_OF = { NEEDLE: 'R', INTERMEDIATE: 'P', NEITHER: 'V' };
const AXIS_NAME = { P: 'P provenance (INTERMEDIATE)', R: 'R role (NEEDLE)', V: 'V value shape (NEITHER)' };

// --- published classes, PARSED out of unit-646's committed posthoc-1 source ---------------------
const SRC = 'docs/research/unit-646needleorintermediate-2026-12-18/posthoc-1-needle-or-intermediate.mjs';
const src = readFileSync(join(ROOT, SRC), 'utf8');
const body = src.slice(src.indexOf('const MAP = new Map(['));
const PUB = new Map();
const ROLE_FLAG = new Map();
for (const m of body.matchAll(/\[(\d+),\s*\['(NEEDLE|INTERMEDIATE|NEITHER)',\s*'((?:[^'\\]|\\.)*)',\s*(true|false)\]\]/g)) {
  PUB.set(Number(m[1]), m[2]);
  ROLE_FLAG.set(Number(m[1]), m[4] === 'true');
}

rule('(R) REFUSAL GATE');
out(`  source parsed: ${SRC}`);
out(`  classes parsed out of it: ${PUB.size}`);
const missing = [...Array(27).keys()].map((i) => i + 1).filter((i) => !PUB.has(i));
const tally = { NEEDLE: 0, INTERMEDIATE: 0, NEITHER: 0 };
for (const c of PUB.values()) tally[c]++;
out(`  tally: NEEDLE ${tally.NEEDLE} · INTERMEDIATE ${tally.INTERMEDIATE} · NEITHER ${tally.NEITHER}`);
if (PUB.size !== 27 || missing.length) {
  console.error(`REFUSED (a): parsed ${PUB.size}, missing=[${missing}]`); process.exit(3);
}
if (tally.NEEDLE !== 2 || tally.INTERMEDIATE !== 13 || tally.NEITHER !== 12) {
  console.error(`REFUSED (b): tally is not the published 2 · 13 · 12`); process.exit(4);
}
const outside = [];
for (const [i, limbs] of AXES) {
  if (!limbs.length) continue;
  if (!limbs.includes(LIMB_OF[PUB.get(i)])) outside.push(`${i}(${PUB.get(i)} vs [${limbs}])`);
}
if (outside.length) {
  console.error(`REFUSED (c): published class outside the row's own limbs: ${outside.join(', ')}`);
  process.exit(5);
}
out('  OK — 27 classes 1..27, tally 2 · 13 · 12, and every limbed row\'s published class is inside');
out('       its own limbs. 24 of 27 rows carry at least one limb; all 24 agree.');

rule('(1) P1 — DO ROWS 19 AND 25 SHARE A STRUCTURE?');
out(`  unit-646 posthoc-1's roleIsNeedle flag is TRUE for: ${[...ROLE_FLAG].filter(([, v]) => v).map(([k]) => k).join(', ')}`);
out(`    row 19: ${ROLE_FLAG.get(19)}        row 25: ${ROLE_FLAG.get(25)}`);
out(`  row 19 limbs: [${AXES.get(19)}]  — the conflicting pair is P vs R`);
out(`  row 25 limbs: [${AXES.get(25)}]  — the conflicting pair is P vs V`);
const share = AXES.get(19).join() === AXES.get(25).join();
out(`  P1 (they do NOT share a structure): ${share ? 'REFUTED' : 'HELD'}`);

rule('(2) P2 — DOES EITHER TIEBREAK MOVE ROW 25 IN MY COLUMN?');
out('  Both of Daedalus\'s limbs are keyed DERIVED → {INTERMEDIATE, NEEDLE}, i.e. on the P/R pair.');
out(`  Row 25 satisfies R: ${AXES.get(25).includes('R')}`);
out(`    under DERIVED → INTERMEDIATE : row 25 = INTERMEDIATE`);
out(`    under DERIVED → NEEDLE       : row 25 = INTERMEDIATE  (antecedent R not satisfied)`);
out(`  P2 (neither tiebreak moves row 25): ${AXES.get(25).includes('R') ? 'REFUTED' : 'HELD'}`);

rule(`(3) P3/P4 — IS THERE A TOTAL ORDER OVER {P, R, V} REPRODUCING THE COLUMN?${FORCE19 ? `  [CRIPPLED: row 19 forced ${FORCE19}]` : ROLE ? '  [ROLE-BASED COLUMN]' : ''}`);
const classOf = (i) => {
  if (FORCE19 && i === 19) return FORCE19;
  if (ROLE && ROLE_FLAG.get(i)) return 'NEEDLE';
  return PUB.get(i);
};
const edges = [];
for (const [i, limbs] of AXES) {
  if (limbs.length < 2) continue;
  const won = LIMB_OF[classOf(i)];
  for (const lost of limbs) if (lost !== won) edges.push([won, lost, i]);
}
out('  rows satisfying two or more limbs, and the ordering each one implies:');
for (const [w, l, i] of edges) out(`    row ${String(i).padStart(2)}  ${classOf(i).padEnd(13)} ⇒  ${w} > ${l}`);
const rel = new Map();
for (const [w, l] of edges) { if (!rel.has(w)) rel.set(w, new Set()); rel.get(w).add(l); }
out();
out('  the relation, deduplicated:');
for (const [w, ls] of [...rel].sort()) out(`    ${w} > ${[...ls].sort().join(', ')}`);

// Kahn's algorithm over {P,R,V}
const nodes = ['P', 'R', 'V'];
const indeg = new Map(nodes.map((n) => [n, 0]));
for (const [, ls] of rel) for (const l of ls) indeg.set(l, indeg.get(l) + 1);
const order = [];
const q = nodes.filter((n) => indeg.get(n) === 0).sort();
while (q.length) {
  const n = q.shift(); order.push(n);
  for (const l of (rel.get(n) || [])) { indeg.set(l, indeg.get(l) - 1); if (indeg.get(l) === 0) { q.push(l); q.sort(); } }
}
const acyclic = order.length === nodes.length;
out();
if (acyclic) {
  out(`  NO CYCLE. A total order exists and reproduces this column:  ${order.join(' > ')}`);
  for (const n of order) out(`      ${n} = ${AXIS_NAME[n]}`);
} else {
  const stuck = nodes.filter((n) => !order.includes(n));
  out(`  CYCLE. No total order over the three axes reproduces this column.`);
  out(`  axes in the cycle: ${stuck.sort().join(', ')}`);
  for (const n of stuck.sort()) out(`      ${n} = ${AXIS_NAME[n]}`);
}
out();
out(`  VERDICT for this arm: ${acyclic ? 'TOTAL ORDER EXISTS' : 'NO TOTAL ORDER — CYCLE'}`);

rule('(4) THE THREE ROWS WITH NO LIMB AT ALL — not a prediction, a by-product of the axis map');
for (const [i, limbs] of AXES) {
  if (limbs.length) continue;
  out(`  row ${String(i).padStart(2)}  published ${PUB.get(i).padEnd(13)} satisfies NO limb of the registered rule`);
}
out('  These are rows where NEITHER acted as a fall-through bucket rather than as the limb the rule');
out('  defines ("a path, a regex, a count, a flag"). Rows 5 and 6 are the subject-fixture class');
out('  Daedalus registered as his P4; row 14 is a reason string. Corroboration, not a new finding.');
