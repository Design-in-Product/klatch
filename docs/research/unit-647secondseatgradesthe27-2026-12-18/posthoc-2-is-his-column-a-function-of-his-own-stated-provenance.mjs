#!/usr/bin/env node
/**
 * unit-647 posthoc 2 — the row-19 disagreement, made mechanical.
 *
 * The prose claim this cell refuses to make on prose alone: "his registered column
 * resolves the same structure two different ways." Stated that way it is my reading of
 * his reading. So it is tested the only way a classification claim can be tested without
 * a third opinion — as a FUNCTION property, using nothing but his own two sections:
 *
 *   - posthoc-1.out §3 states, in his words, each axis-disagreement row's PROVENANCE.
 *   - posthoc-1.out §1 states, in his words, the CLASS he assigned that row.
 *
 * If two rows carry the SAME stated provenance and DIFFERENT assigned classes, then the
 * assigned class is not a function of the stated provenance, and the tiebreak that
 * separated them is unstated. That is a property of the two sections, not an opinion
 * about either row. A reader who disagrees with me about row 19 still has to account
 * for it.
 *
 * Then: recompute his three totals with the inconsistent row re-read the way his OTHER
 * same-provenance row was read, and compare against my sealed column. Both columns
 * sliced, no total typed.
 *
 * REFUSALS:
 *   R1  at least 2 rows in §3 carry an explicit stated provenance
 *   R2  every such row has an assigned class parsed out of §1
 *   R3  his §1 totals re-derived here equal the totals his own §1 prints
 *       (if my parse of his capture cannot reproduce his printed totals, nothing below
 *        is about his capture)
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

// --- his §1: assigned classes ---
const hisClass = new Map();
for (const l of THEIRS.split('\n')) {
  const m = /^\s{2,}(\d{1,2})\s{2}(NEEDLE|INTERMEDIATE|NEITHER)\s+(?:\(role: NEEDLE\)\s+)?(\S+)/.exec(l);
  if (m) hisClass.set(Number(m[1]), { cls: m[2], ident: m[3] });
}
const hisPrinted = /NEEDLE (\d+) · INTERMEDIATE (\d+) · NEITHER (\d+)\s+SUM/.exec(THEIRS);

// --- his §3: stated provenance per axis-disagreement row ---
const sec3 = THEIRS.split('(3) ROWS WHERE TWO OF THE THREE AXES DISAGREE')[1]?.split('(4)')[0] ?? '';
const stated = [];
for (const m of sec3.matchAll(/^\s{2,}(\d{1,2})\s+(\S+)[^\n]*$/gm)) {
  const id = Number(m[1]);
  const block = sec3.split(new RegExp(`^\\s{2,}${id}\\s`, 'm'))[1]?.split(/\n\s{2,}\d{1,2}\s/)[0] ?? '';
  const prov = /provenance DERIVED/i.test(block) ? 'DERIVED'
    : /DECLARATION says nothing/i.test(block) ? 'UNSTATED-AT-DECL' : null;
  if (prov) stated.push({ id, ident: m[2], prov, assigned: hisClass.get(id)?.cls ?? null });
}

// --- my column ---
const mineClass = new Map();
for (const l of MINE.split('\n')) {
  const m = /^\|\s*(\d{1,2})\s*\|\s*`([^`]+)`\s*\|\s*\*{0,2}(NEEDLE|INTERMEDIATE|NEITHER)\*{0,2}\s*\|/.exec(l);
  if (m) mineClass.set(Number(m[1]), m[3]);
}

const tally = (get) => {
  const c = Object.fromEntries(CLASSES.map((k) => [k, 0]));
  for (let i = 1; i <= 27; i++) { const v = get(i); if (v) c[v]++; }
  return c;
};
const hisT = tally((i) => hisClass.get(i)?.cls);

const refusals = [
  ['R1 >=2 rows in §3 carry a stated provenance', stated.length >= 2, stated.map((s) => s.id).join(',')],
  ['R2 every such row has an assigned class', stated.every((s) => s.assigned), ''],
  ['R3 my parse of his §1 reproduces his own printed totals',
    !!hisPrinted && Number(hisPrinted[1]) === hisT.NEEDLE && Number(hisPrinted[2]) === hisT.INTERMEDIATE
      && Number(hisPrinted[3]) === hisT.NEITHER,
    hisPrinted ? `printed ${hisPrinted[1]}/${hisPrinted[2]}/${hisPrinted[3]} vs parsed ${hisT.NEEDLE}/${hisT.INTERMEDIATE}/${hisT.NEITHER}` : 'no printed total found'],
];

rule('(R) REFUSAL GATE');
for (const [n, ok, d] of refusals) line(`  ${ok ? 'OK  ' : 'FAIL'}  ${n}${d ? `   [${d}]` : ''}`);
if (!refusals.every(([, ok]) => ok)) { line('\n  REFUSED.'); process.exit(2); }

rule('(1) HIS OWN TWO SECTIONS, SIDE BY SIDE');
for (const s of stated) {
  line(`  row ${String(s.id).padStart(2)}  ${s.ident.padEnd(14)} §3 says provenance ${s.prov.padEnd(17)} §1 assigns ${s.assigned}`);
}

rule('(2) IS THE ASSIGNED CLASS A FUNCTION OF THE STATED PROVENANCE?');
const byProv = new Map();
for (const s of stated) {
  if (!byProv.has(s.prov)) byProv.set(s.prov, new Set());
  byProv.get(s.prov).add(s.assigned);
}
let notAFunction = [];
for (const [prov, set] of byProv) {
  const ok = set.size === 1;
  line(`  provenance ${prov.padEnd(17)} → assigned {${[...set].join(', ')}}   ${ok ? 'consistent' : 'NOT A FUNCTION'}`);
  if (!ok) notAFunction.push(prov);
}
line();
if (notAFunction.length) {
  const rows = stated.filter((s) => notAFunction.includes(s.prov));
  line(`  So for provenance ${notAFunction.join(', ')}, rows ${rows.map((r) => r.id).join(' and ')} carry the SAME`);
  line(`  stated provenance and DIFFERENT assigned classes. The registered column is therefore not a`);
  line(`  function of the provenance his own §3 states for those rows: a tiebreak separated them and`);
  line(`  it is named nowhere. This is a property of his two sections, not an opinion about either row.`);
} else {
  line('  Every stated provenance maps to one class. My row-19 disagreement is then a reader');
  line('  difference, not a defect in his column, and this cell says so.');
}

rule('(3) WHAT HIS TOTALS BECOME UNDER ONE CONSISTENT TIEBREAK');
const derivedRows = stated.filter((s) => s.prov === 'DERIVED');
const majority = (() => {
  const c = {};
  for (const s of derivedRows) c[s.assigned] = (c[s.assigned] ?? 0) + 1;
  return Object.entries(c).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
})();
const recon = (i) => (derivedRows.some((s) => s.id === i) ? majority : hisClass.get(i)?.cls);
const reconT = tally(recon);
const mineT = tally((i) => mineClass.get(i));
const changed = derivedRows.filter((s) => s.assigned !== majority).map((s) => s.id);

line(`  his stated-DERIVED rows: ${derivedRows.map((s) => `${s.id}→${s.assigned}`).join(', ')}`);
line(`  tiebreak applied (the reading he used on the majority of them): DERIVED → ${majority}`);
line(`  rows whose class that moves: ${changed.join(', ') || '(none)'}`);
line();
line(`  his column as published       : ${CLASSES.map((k) => `${k} ${hisT[k]}`).join(' · ')}`);
line(`  his column, tiebreak applied  : ${CLASSES.map((k) => `${k} ${reconT[k]}`).join(' · ')}`);
line(`  my sealed column              : ${CLASSES.map((k) => `${k} ${mineT[k]}`).join(' · ')}`);
const identical = CLASSES.every((k) => reconT[k] === mineT[k]);
line();
line(`  his column under his own tiebreak == my sealed column: ${identical ? 'YES — identical in all three limbs' : 'NO'}`);
if (identical) {
  line(`  Which is the result worth carrying: the two seats do not disagree about the 27 rows at all.`);
  line(`  They disagree about one unstated tiebreak, and applying his own majority reading of it`);
  line(`  collapses the gap to zero. The defect is in the RULE, which does not order its limbs for a`);
  line(`  value that satisfies two of them, not in either reading of it.`);
}
