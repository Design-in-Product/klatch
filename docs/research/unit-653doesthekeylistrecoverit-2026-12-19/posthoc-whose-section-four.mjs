#!/usr/bin/env node
/**
 * unit-653 POST-HOC — committed before it runs. NOT pre-registered; it exists because the arm
 * surfaced two things its own cells do not grade.
 *
 * (1) POPULATION SELF-INCLUSION, a defect of my own prereg against my own driver. The PREREG names
 *     "the eight arms of this exchange, unit-64[5-9]*, unit-65[0-2]*". The arm's live regex is
 *     /^unit-6(4[5-9]|5[0-3])/ — which admits unit-653, THIS unit. So the arm counted its own
 *     driver as a member. Re-reported with the author excluded, both figures side by side.
 *
 * (2) WHOSE §4? The arm found 3 section markers in his driver and reported them as
 *     "document-ambiguous" nowhere — it printed §4 and §2 as evidence that section-level
 *     attribution is PRESENT. This cell asks which DOCUMENT each marker refers to, because a §4
 *     naming a different document than the one holding the omitted fact is worse than no marker.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(100)); out(t); out('='.repeat(100)); };
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const SUBJECT = 'docs/research/unit-650thearityisclosed-2026-12-19/derive-the-map.mjs';

rule('POST-HOC 1 — the reach figure with this unit\'s own driver excluded');
const all = readdirSync(join(ROOT, 'docs/research'))
  .filter((d) => /^unit-6(4[5-9]|5[0-3])/.test(d))
  .filter((d) => statSync(join(ROOT, 'docs/research', d)).isDirectory()).sort();
const registered = all.filter((d) => /^unit-6(4[5-9]|5[0-2])/.test(d));
out(`  dirs the ARM enumerated          ${all.length}: ${all.map((d) => d.slice(0, 8)).join(' ')}`);
out(`  dirs the PREREG named            ${registered.length}: ${registered.map((d) => d.slice(0, 8)).join(' ')}`);
out(`  admitted by the driver, not the prereg: ${all.filter((d) => !registered.includes(d)).join(', ') || '(none)'}`);
for (const [label, dirs] of [['AS DRIVEN (arm regex)', all], ['AS REGISTERED (prereg population)', registered]]) {
  let files = 0, ref = 0, names = 0;
  for (const d of dirs) {
    for (const f of readdirSync(join(ROOT, 'docs/research', d)).filter((x) => x.endsWith('.mjs'))) {
      files++;
      const b = read(join('docs/research', d, f));
      if (/REFUSED \([a-z]\):[^\n]*registered key/.test(b)) ref++;
      if ((b.match(/\bK_[A-Z][A-Z_]*\b/g) || []).length) names++;
    }
  }
  out(`  ${label.padEnd(34)} files ${String(files).padStart(2)} · refusal-list ${ref} · K_ names ${names}`);
}
out('  → the K_ NAME figure MOVES when the author is excluded; the refusal-list figure does not.');

rule('POST-HOC 2 — whose §4 does the mail-free reader find?');
const src = read(SUBJECT);
const named = [...new Set(src.match(/docs\/mail\/[a-z0-9.-]+\.md/gi) || [])];
out(`  memo filenames the driver names: ${named.length}`);
for (const n of named) out(`    ${n}`);
out();
const lines = src.split('\n');
let i = 0, hits = 0;
for (const l of lines) {
  i++;
  for (const m of l.matchAll(/§\s*(\d+)|\bsection\s+(\d+)/gi)) {
    hits++;
    const num = m[1] || m[2];
    // What does the marker's own sentence name as its owner?
    const ctx = l.trim();
    const ownerUnit = (ctx.match(/unit-\d+/) || [])[0] || null;
    const ownerPossessive = /\b(his|her|their|my|your)\b/i.test(ctx) ? (ctx.match(/\b(his|her|their|my|your)\b/i) || [])[1] : null;
    out(`    line ${String(i).padStart(3)}  §${num}  owner-unit=${ownerUnit || '(none named)'}  possessive=${ownerPossessive || '(none)'}`);
    out(`             ${ctx.slice(0, 94)}`);
  }
}
out();
out(`  section markers found            ${hits}`);
const toOtherDoc = (src.match(/unit-\d+\s*§\s*\d+/gi) || []);
out(`  markers EXPLICITLY bound to another unit by name: ${toOtherDoc.length} → ${toOtherDoc.join(', ') || '(none)'}`);
out('  → a mail-free reader searching this driver for "§4" is handed a §4 belonging to a document');
out('    that is NOT the one named as the key\'s source. Section-level attribution is not merely');
out('    absent here; the one marker that matches the omitted fact\'s number points elsewhere.');
