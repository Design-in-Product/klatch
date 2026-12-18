#!/usr/bin/env node
/**
 * unit-646 EXTRACTOR — committed before it runs.
 *
 * WHAT. Cuts the 27 W1 rows that census 1 could not reach out of unit-644's COMMITTED capture
 * (`captures/census-2.out`), and prints each one with (a) its declaration line read from its own file
 * at its own line number and (b) every other line in that file naming the identifier — the consumer
 * sites. It assigns NO class and makes no count of needles or intermediates: that read is mine to
 * author, from this capture, in a posthoc committed afterwards with its map sealed.
 *
 * WHY THE CAPTURE AND NOT A SECOND WALK. The published figure is census 2's. A fresh walk of mine
 * would be a different instrument over a tree that has moved (unit-645 added seven files), so it could
 * not read the rows the figure names. Cut, don't re-derive, and don't re-type.
 *
 * REFUSAL (PRE-REGISTRATION §4 requires it, and it is crippled below before any count is published).
 * The cut is believed only if it reproduces the capture's OWN arithmetic, two ways:
 *   R1  rows cut === TOTAL (40) − bare-literal (13) === 27
 *   R2  rows cut === call + other + template + array, summed from the capture's own kind table
 * Either mismatch exits non-zero with the two numbers named. A cut that cannot refuse is a re-typing
 * of the figure with extra steps.
 *
 * CRIPPLE. `--cripple=droprow` deletes one row from the parsed list and `--cripple=bumptotal` adds one
 * to the capture's TOTAL, in memory only; the real capture is never written. Both must exit non-zero.
 *
 * DECLARED, not filtered: the consumer grep is a CONTAINMENT match on the identifier, so it finds the
 * name inside longer identifiers and inside prose. Over-collection is the safe direction here.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const CAPTURE = 'docs/research/unit-644awidergatethantworows-2026-12-18/captures/census-2.out';
const cripple = (process.argv.find((a) => a.startsWith('--cripple=')) || '').split('=')[1] || '';

const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(104)); out(t); out('='.repeat(104)); };

const cap = readFileSync(join(ROOT, CAPTURE), 'utf8').split('\n');

// ---- cut the W1 block out of the capture, by its own rules, not by line number ----------------
const w1Start = cap.findIndex((l) => l.startsWith('(W1)'));
const w2Start = cap.findIndex((l) => l.startsWith('(W2)'));
if (w1Start < 0 || w2Start < 0 || w2Start < w1Start) {
  console.error(`REFUSED: could not locate the W1/W2 rules in ${CAPTURE} (w1=${w1Start} w2=${w2Start})`);
  process.exit(2);
}
const block = cap.slice(w1Start, w2Start);

// the kind table and the TOTAL line, read from the capture's own text
const kinds = new Map();
for (const l of block) {
  const m = /^\s{2}(\S+)\s+(\d+)\s*$/.exec(l);
  if (m) kinds.set(m[1], Number(m[2]));
}
const totalLine = block.find((l) => /TOTAL\s+\d+/.test(l)) || '';
let TOTAL = Number((/TOTAL\s+(\d+)/.exec(totalLine) || [])[1]);
if (cripple === 'bumptotal') TOTAL += 1;
const BARE = kinds.get('bare-literal');

const NAMED = block.findIndex((l) => l.includes('non-bare-literal rows'));
const ROW = /^\s{4}(\S+):(\d+)\s+(\S+)\s+(\S+)(\s+IN-13)?\s*$/;
let rows = [];
for (const l of block.slice(NAMED + 1)) {
  const m = ROW.exec(l);
  if (m) rows.push({ rel: `docs/research/${m[1]}`, no: Number(m[2]), ident: m[3], kind: m[4], in13: Boolean(m[5]) });
}
if (cripple === 'droprow') rows = rows.slice(0, -1);

const kindSum = [...kinds.entries()].filter(([k]) => k !== 'bare-literal').reduce((a, [, v]) => a + v, 0);

rule('(R) REFUSAL GATE — the cut must reproduce the capture\'s own arithmetic, two ways');
out(`  capture:            ${CAPTURE}`);
out(`  rows cut:           ${rows.length}`);
out(`  R1  TOTAL − bare:   ${TOTAL} − ${BARE} = ${TOTAL - BARE}`);
out(`  R2  non-bare kinds: ${[...kinds.entries()].filter(([k]) => k !== 'bare-literal').map(([k, v]) => `${k} ${v}`).join(' + ')} = ${kindSum}`);
if (cripple) out(`  CRIPPLE ACTIVE:     ${cripple}`);
const r1 = rows.length === TOTAL - BARE;
const r2 = rows.length === kindSum;
if (!r1 || !r2) {
  out(`  REFUSED — R1 ${r1 ? 'ok' : 'FAILED'}, R2 ${r2 ? 'ok' : 'FAILED'}`);
  console.error(`REFUSED: cut ${rows.length} rows; R1 expects ${TOTAL - BARE}; R2 expects ${kindSum}`);
  process.exit(3);
}
out('  OK — both hold. The 27 below are the capture\'s own rows, cut, not re-derived.');

// ---- per row: the declaration from its own file, and its consumers --------------------------
rule('(1) THE 27 ROWS — declaration read at its own line number, then every line naming the identifier');
let mismatched = 0;
rows.forEach((r, i) => {
  let text;
  try { text = readFileSync(join(ROOT, r.rel), 'utf8').split('\n'); }
  catch (e) { out(`\n[${i + 1}/${rows.length}] ${r.rel}:${r.no}  ${r.ident}  — UNREADABLE: ${e.code}`); mismatched++; return; }
  const decl = text[r.no - 1];
  const onLine = decl !== undefined && decl.includes(r.ident);
  if (!onLine) mismatched++;
  out();
  out(`[${i + 1}/${rows.length}] ${r.rel}:${r.no}   ident=${r.ident}   kind=${r.kind}${r.in13 ? '   IN-13' : ''}`);
  out(`  DECL${onLine ? '' : '  ** IDENTIFIER NOT ON THIS LINE — row reported, not dropped **'}: ${String(decl).trim()}`);
  const consumers = [];
  text.forEach((l, j) => { if (j !== r.no - 1 && l.includes(r.ident)) consumers.push(`${j + 1}: ${l.trim()}`); });
  out(`  CONSUMERS (containment match, ${consumers.length}):`);
  for (const c of consumers) out(`    ${c.length > 190 ? `${c.slice(0, 190)} …[${c.length}B]` : c}`);
  if (!consumers.length) out('    (none — declared and never read by name in this file)');
});

rule('(2) WHAT THIS CELL DOES NOT DO');
out(`  rows with the identifier absent from the named line, or unreadable: ${mismatched}`);
out('  NO class is assigned here and no needle/intermediate count is printed. That read is authored');
out('  from this capture and sealed in posthoc 1\'s docblock before posthoc 1 is committed.');
out('  The kind column above is census 2\'s (RHS SHAPE: call/other/template/array). It is NOT the');
out('  needle-vs-intermediate question — a call-shaped RHS can produce either, which is the whole');
out('  reason this cell prints the consumers and not just the declarations.');
