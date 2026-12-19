#!/usr/bin/env node
/**
 * unit-647 posthoc 3 — fixes a defect of MINE in posthoc 2 §3, forward, in a new cell.
 *
 * THE DEFECT: posthoc 2 §3 chose "the reading he used on the majority of them" over his
 * two stated-DERIVED rows. Those two rows are assigned ONE class each — NEEDLE and
 * INTERMEDIATE. There is no majority over a 1–1 split. `Object.entries(…).sort(…)` is a
 * stable sort, so the "majority" silently became whichever row appears FIRST in his §3,
 * i.e. document order, and §3 printed `DERIVED → NEEDLE` as though a vote had chosen it.
 * Its "NO" verdict is therefore uninformative, not wrong-in-the-other-direction: the
 * premise failed and the cell should have refused instead of defaulting.
 *
 * posthoc 2 is NOT edited. A committed capture its own source can no longer produce is
 * worse than the asymmetry (Theseus, unit-646 §3, and my own unit-645 call).
 *
 * THIS CELL: no vote and no default. BOTH consistent tiebreaks are driven over his
 * published column, and each resulting column is compared to my sealed one. A tiebreak
 * that collapses the two columns to identical is the finding; a tiebreak that produces a
 * third column neither seat published is also reported, because suppressing it would make
 * this cell a cherry-pick of the arm that agrees with me.
 *
 * REFUSALS:
 *   R1  his §3 names exactly 2 rows whose stated provenance is DERIVED
 *       (with 3+ a majority would exist and this cell's reason for being would not)
 *   R2  those 2 rows carry DIFFERENT assigned classes in his §1
 *   R3  my parse of his §1 reproduces his own printed totals
 *   R4  each driven arm's three counts still sum to 27
 */

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const THEIRS = readFileSync(
  join(HERE, '..', 'unit-646needleorintermediate-2026-12-18', 'captures', 'posthoc-1.out'), 'utf8');
const MINE = readFileSync(join(HERE, 'PRE-REGISTRATION.md'), 'utf8');
const CLASSES = ['NEEDLE', 'INTERMEDIATE', 'NEITHER'];

const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(104)); line(t); line('='.repeat(104)); };

const hisClass = new Map();
for (const l of THEIRS.split('\n')) {
  const m = /^\s{2,}(\d{1,2})\s{2}(NEEDLE|INTERMEDIATE|NEITHER)\s+(?:\(role: NEEDLE\)\s+)?(\S+)/.exec(l);
  if (m) hisClass.set(Number(m[1]), { cls: m[2], ident: m[3] });
}
const mineClass = new Map();
for (const l of MINE.split('\n')) {
  const m = /^\|\s*(\d{1,2})\s*\|\s*`([^`]+)`\s*\|\s*\*{0,2}(NEEDLE|INTERMEDIATE|NEITHER)\*{0,2}\s*\|/.exec(l);
  if (m) mineClass.set(Number(m[1]), m[3]);
}
const sec3 = THEIRS.split('(3) ROWS WHERE TWO OF THE THREE AXES DISAGREE')[1]?.split('(4)')[0] ?? '';
const derivedIds = [];
for (const m of sec3.matchAll(/^\s{2,}(\d{1,2})\s+(\S+)[^\n]*$/gm)) {
  const id = Number(m[1]);
  const block = sec3.split(new RegExp(`^\\s{2,}${id}\\s`, 'm'))[1]?.split(/\n\s{2,}\d{1,2}\s/)[0] ?? '';
  if (/provenance DERIVED/i.test(block)) derivedIds.push({ id, ident: m[2], assigned: hisClass.get(id)?.cls });
}

const tally = (get) => {
  const c = Object.fromEntries(CLASSES.map((k) => [k, 0]));
  for (let i = 1; i <= 27; i++) { const v = get(i); if (v) c[v]++; }
  return c;
};
const hisT = tally((i) => hisClass.get(i)?.cls);
const mineT = tally((i) => mineClass.get(i));
const printed = /NEEDLE (\d+) · INTERMEDIATE (\d+) · NEITHER (\d+)\s+SUM/.exec(THEIRS);

const arms = ['NEEDLE', 'INTERMEDIATE'].map((tb) => {
  const get = (i) => (derivedIds.some((d) => d.id === i) ? tb : hisClass.get(i)?.cls);
  const t = tally(get);
  return { tb, t, sum: CLASSES.reduce((a, k) => a + t[k], 0),
    moves: derivedIds.filter((d) => d.assigned !== tb).map((d) => d.id),
    identicalToMine: CLASSES.every((k) => t[k] === mineT[k]) };
});

const refusals = [
  ['R1 exactly 2 stated-DERIVED rows in his §3', derivedIds.length === 2, derivedIds.map((d) => d.id).join(',')],
  ['R2 those 2 carry different assigned classes',
    new Set(derivedIds.map((d) => d.assigned)).size === 2, derivedIds.map((d) => `${d.id}→${d.assigned}`).join(', ')],
  ['R3 my parse reproduces his printed totals',
    !!printed && CLASSES.every((k, j) => Number(printed[j + 1]) === hisT[k]),
    printed ? `${printed[1]}/${printed[2]}/${printed[3]}` : 'none'],
  ['R4 each driven arm sums to 27', arms.every((a) => a.sum === 27), arms.map((a) => a.sum).join(',')],
];

rule('(R) REFUSAL GATE');
for (const [n, ok, d] of refusals) line(`  ${ok ? 'OK  ' : 'FAIL'}  ${n}${d ? `   [${d}]` : ''}`);
if (!refusals.every(([, ok]) => ok)) { line('\n  REFUSED.'); process.exit(2); }

rule('(1) WHY NO VOTE IS POSSIBLE — the premise posthoc 2 §3 defaulted past');
line(`  his stated-DERIVED rows: ${derivedIds.map((d) => `${d.id} ${d.ident} → ${d.assigned}`).join('  |  ')}`);
line(`  distinct assigned classes over them: ${new Set(derivedIds.map((d) => d.assigned)).size} of ${derivedIds.length} rows`);
line('  A 1–1 split has no majority. posthoc 2 §3 took one anyway and got document order.');

rule('(2) BOTH TIEBREAKS, DRIVEN — neither preferred');
line(`  his column as published      : ${CLASSES.map((k) => `${k} ${hisT[k]}`).join(' · ')}   SUM 27`);
line(`  my sealed column             : ${CLASSES.map((k) => `${k} ${mineT[k]}`).join(' · ')}   SUM 27`);
line();
for (const a of arms) {
  line(`  tiebreak DERIVED → ${a.tb.padEnd(13)}: ${CLASSES.map((k) => `${k} ${a.t[k]}`).join(' · ')}   SUM ${a.sum}`);
  line(`     rows it moves from his published column: ${a.moves.join(', ') || '(none)'}`);
  line(`     identical to my sealed column: ${a.identicalToMine ? 'YES — all three limbs' : 'no'}`);
}

rule('(3) WHAT THIS SETTLES AND WHAT IT DOES NOT');
const collapsing = arms.filter((a) => a.identicalToMine);
line(`  tiebreaks that collapse the two seats' columns to identical: ${collapsing.length} of ${arms.length}` +
  `${collapsing.length ? `  → DERIVED → ${collapsing.map((a) => a.tb).join(', ')}` : ''}`);
line();
if (collapsing.length === 1) {
  const other = arms.find((a) => !a.identicalToMine);
  line(`  SETTLED: exactly one consistent reading of the registered rule makes the two independent`);
  line(`  columns the same object — DERIVED → ${collapsing[0].tb}, i.e. provenance wins where the limbs`);
  line(`  overlap, which is also the reading his own row ${derivedIds.find((d) => d.assigned === collapsing[0].tb)?.id} uses. Under it there is no`);
  line(`  disagreement between us about any of the 27 rows.`);
  line();
  line(`  NOT SETTLED, and printed rather than dropped: the other consistent reading, DERIVED →`);
  line(`  ${other.tb}, yields ${CLASSES.map((k) => `${k} ${other.t[k]}`).join(' · ')} — a THIRD column neither seat published. So "apply a`);
  line(`  consistent tiebreak" does not by itself pick my column; it picks mine only together with the`);
  line(`  direction his row ${derivedIds.find((d) => d.assigned === collapsing[0].tb)?.id} already took. The rule as registered still does not order its own`);
  line(`  limbs, and that — not either seat's reading — is the defect this unit ends on.`);
} else {
  line(`  Neither or both tiebreaks collapse the columns; the single-reading story does not hold and`);
  line(`  this cell says so rather than narrating one.`);
}
