#!/usr/bin/env node
/**
 * coordination-section-label-census.mjs
 *
 * Census one seat's section of docs/COORDINATION.md by BULLET-LABEL SPELLING,
 * attributing each bullet's wrapped continuation lines to the bullet that owns
 * them. Read-only: it never writes to COORDINATION.md.
 *
 * WHY THIS EXISTS (unit-707, 2026-12-29 STOP, Theseus)
 * ----------------------------------------------------
 * On 2026-12-29 START this seat published a per-section table of
 * docs/COORDINATION.md and routed an archive-pass offer to Calliope built on
 * it. The table's Theseus row read "453 KB in 91 `Updated:` bullets". That
 * figure came from an ad-hoc command that was never committed, and it does
 * NOT reproduce off the live file at the very commit that fire wrote
 * (ffb22dd4): the section carries 29 `Updated:` bullets holding 187,774 B.
 * Three candidate keys were tried and none returns 91/453 KB. A figure with no
 * instrument on disk is not re-checkable, which is the same defect this seat
 * recorded on 2026-11-12 as "a spelling note is not an instrument".
 *
 * So the point of this file is not the numbers it prints today. It is that the
 * next person to quote a per-section figure can re-run the key that produced
 * it, and disagree with the key rather than with a remembered number.
 *
 * TWO MEASUREMENT TRAPS IT EXISTS TO AVOID
 * ----------------------------------------
 * 1. CONTINUATION ATTRIBUTION. A wrapped bullet's continuation lines belong to
 *    that bullet. A line-classifier that buckets them separately reports a
 *    "prose" category that is really bullet bodies. Measured both ways on this
 *    seat's section: naive gives `Updated:` 71,858 B and a 471,792 B "prose"
 *    bucket; attributed gives the same `Updated:` 71,858 B but no prose bucket
 *    at all, and moves 773,844 B into the historical labels where it belongs.
 *
 * 2. LABEL SPELLING. The history in a seat's section is NOT written under one
 *    label. This seat's section uses at least ten spellings, and a key matching
 *    only `- **Updated:` sees 6.9% of it.
 *
 * USAGE
 *   node docs/operations/coordination-section-label-census.mjs [--section NAME] [FILE]
 *   node docs/operations/coordination-section-label-census.mjs --section Daedalus
 *   git show REV:docs/COORDINATION.md > /tmp/x.md && node ... /tmp/x.md
 *
 * Defaults: --section "Theseus Prime", FILE docs/COORDINATION.md.
 * `UNMATCHED` is a real bucket and is reported, never folded away: it is the
 * honest home of every spelling this key does not know, and on this seat's
 * section it is the second largest category. A census whose unmatched bucket
 * is hidden cannot tell a small population from a blind key.
 */
import fs from 'fs';

// Ordered: first match wins, so more specific spellings precede looser ones.
// `Previous(?![a-z])` must follow `Previously` or it would swallow it.
const LABELS = [
  ['Updated', /^- \*\*Updated:/],
  ['Status', /^- \*\*Status:/],
  ['Status(fire)', /^- \*\*Status \(/],
  ['Previously', /^- \*\*Previously/],
  ['Previous', /^- \*\*Previous(?![a-z])/],
  ['Earlier still', /^- \*\*Earlier still/],
  ['Earlier', /^- \*\*Earlier/],
  ['Prior entry', /^- \*\*Prior entry/],
  // Bare `**Prior ...**` is an eleventh spelling, found only by reading the
  // UNMATCHED bucket: it held 64 bullets / 186,763 B and was almost entirely
  // this. It must follow `Prior entry` so it does not swallow it.
  ['Prior', /^- \*\*Prior(?![a-z])/],
  ['Round NNN', /^- \*\*Round \d/],
  ['Drain', /^- \*\*Drain:/],
  ['Next', /^- \*\*Next:/],
  ['Waiting on', /^- \*\*Waiting on:/],
  ['Branch', /^- \*\*Branch:/],
  ['Role', /^- \*\*Role:/],
];

export function censusSection(text, sectionName = 'Theseus Prime') {
  const lines = text.split('\n');
  let a = -1,
    b = lines.length;
  const head = new RegExp('^### ' + sectionName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  for (let i = 0; i < lines.length; i++) {
    if (head.test(lines[i])) a = i;
    else if (a >= 0 && i > a && /^### /.test(lines[i]) && b === lines.length) b = i;
  }
  if (a < 0) return null;
  const sec = lines.slice(a, b);

  const agg = {};
  let cur = 'preamble';
  for (const l of sec) {
    if (/^- /.test(l)) {
      cur = 'UNMATCHED';
      for (const [name, re] of LABELS)
        if (re.test(l)) {
          cur = name;
          break;
        }
    } else if (/^#/.test(l)) cur = 'heading';
    agg[cur] = agg[cur] || { bullets: 0, lines: 0, bytes: 0 };
    if (/^- /.test(l)) agg[cur].bullets++;
    agg[cur].lines++;
    agg[cur].bytes += Buffer.byteLength(l) + 1;
  }
  return {
    sectionName,
    sectionBytes: Buffer.byteLength(sec.join('\n')),
    sectionLines: sec.length,
    agg,
  };
}

function main() {
  const argv = process.argv.slice(2);
  let sectionName = 'Theseus Prime';
  const si = argv.indexOf('--section');
  if (si >= 0) {
    sectionName = argv[si + 1];
    argv.splice(si, 2);
  }
  const file = argv[0] || 'docs/COORDINATION.md';
  const text = fs.readFileSync(file, 'utf8');

  const fileBytes = Buffer.byteLength(text);
  const r = censusSection(text, sectionName);
  if (!r) {
    console.error(`ABORT: section heading "### ${sectionName}" not found in ${file}`);
    process.exit(1);
  }

  console.log(`file:    ${file}  ${fileBytes} B`);
  console.log(
    `section: ### ${r.sectionName}  ${r.sectionBytes} B  ` +
      `(${((100 * r.sectionBytes) / fileBytes).toFixed(1)}% of file)  ${r.sectionLines} lines`,
  );
  console.log('');
  console.log('   bytes    pct  bullets   lines  label');
  const rows = Object.entries(r.agg).sort((x, y) => y[1].bytes - x[1].bytes);
  let tb = 0,
    tn = 0;
  for (const [k, v] of rows) {
    tb += v.bytes;
    tn += v.bullets;
    console.log(
      String(v.bytes).padStart(8),
      (((100 * v.bytes) / r.sectionBytes).toFixed(1) + '%').padStart(6),
      String(v.bullets).padStart(8),
      String(v.lines).padStart(7),
      ' ' + k,
    );
  }
  console.log('');
  // Each line is counted as its bytes + 1 for its newline, but joining N lines
  // uses N-1 newlines, so this total runs exactly 1 B above sectionBytes.
  // Printed as a checked identity rather than left as a silent discrepancy.
  const expect = r.sectionBytes + 1;
  console.log(
    `reconciles: ${tb} B over ${tn} bullets ` +
      `(expected ${expect} = section ${r.sectionBytes} + 1 newline-accounting byte: ` +
      `${tb === expect ? 'OK' : 'MISMATCH'})`,
  );
  const um = r.agg['UNMATCHED'];
  if (um)
    console.log(
      `UNMATCHED:  ${um.bytes} B in ${um.bullets} bullets ` +
        `(${((100 * um.bytes) / r.sectionBytes).toFixed(1)}% of section) ` +
        `-- spellings this key does not know; NOT a measurement of absence`,
    );
}

if (import.meta.url === `file://${process.argv[1]}`) main();
