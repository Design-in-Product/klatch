#!/usr/bin/env node
/**
 * unit-641 POSTHOC 2 — committed before it runs.
 *
 * THE DEFECT THIS CELL EXISTS TO REPAIR, and it is this unit's largest:
 * `KP_NEG` names TWO different mechanisms in this seat's instruments, and the arm and posthoc 1
 * pooled them.
 *
 *   ABSENCE CONTROL — a string that MUST RETURN 0. Its whole value is that the corpus does not
 *     contain it. Printing it into a capture destroys it. This is the only class the self-planting
 *     hazard applies to.
 *   NEGATIVE CASE    — a real object the classifier must classify as NOT-X. It is SUPPOSED to be
 *     found; being found is the point. Printing it costs nothing.
 *
 * I nearly published `unit-639/posthoc-3:89` as a fifth defect of mine — "a negative control that
 * names a real absorbed slug" — on the strength of unit-638's capture recording that slug 3x inside
 * its declared block. Reading posthoc-3's own capture first showed the opposite: that row is a
 * NEGATIVE CASE (a bullet known to carry NO alias, used to grade the alias-position reader in the
 * other direction), so naming a real entry is correct by construction there. The finding was wrong
 * and the checking is why it is not in the RESULTS as a finding.
 *
 * So the headline figures from (3) of posthoc 1 are keyed on a fused class. This cell splits it.
 * Egress discipline unchanged: every needle printed is truncated to 24 chars.
 */

import { readFileSync } from 'node:fs';
import { join, basename } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(100)); line(t); line('='.repeat(100)); };
const red = (s) => (s === null ? 'UNRESOLVABLE' : `${s.slice(0, 24)}… (len ${s.length})`);

const DEFS = [
  ['docs/research/round417-instruments/sdk-gap-0122-to-0135.mjs', 42, 'KP_NEG', 'Daedalus'],
  ['docs/research/round418-instruments/sec3-key-verbatim-then-widened.mjs', 61, 'KP_NEG', 'Theseus'],
  ['docs/research/round419-instruments/sec3-rekeyed-on-the-call-shape.mjs', 205, 'KP_NEG', 'Daedalus'],
  ['docs/research/unit-464presc-2026-11-03/census-presc.mjs', 286, 'KP_NEG', 'Daedalus'],
  ['docs/research/unit-543marginofone-2026-11-29/posthoc-is-any-of-the-five-a-guard.mjs', 156, 'KP_NEG', 'Daedalus'],
  ['docs/research/unit-638absorbedslugrecord-2026-12-17/arm-absorbedslugrecord.mjs', 29, 'KP_NEG', 'Theseus'],
  ['docs/research/unit-639theeightinbashcommands-2026-12-17/arm-theeightinbashcommands.mjs', 95, 'KPNEG', 'Daedalus'],
  ['docs/research/unit-639theeightinbashcommands-2026-12-17/posthoc-3-the-second-token-is-an-alias-the-block-says-so.mjs', 89, 'KPNEG', 'Daedalus'],
  ['docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/posthoc-1-whose-name-did-the-hit-attest.mjs', 142, 'KPNEG', 'Theseus'],
  ['docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/posthoc-2-the-negative-control-planted-itself.mjs', 72, 'OLD_KPNEG', 'Theseus'],
  ['docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/posthoc-2-the-negative-control-planted-itself.mjs', 73, 'FRESH_KPNEG', 'Theseus'],
  ['docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/posthoc-3-reconstructed-off-a-truncated-column.mjs', 81, 'OLD_KPNEG', 'Theseus'],
  ['docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/posthoc-3-reconstructed-off-a-truncated-column.mjs', 82, 'FRESH_KPNEG', 'Theseus'],
];

/**
 * KEY: does the file assert that this needle's count must be ZERO?
 * Reads every line naming the variable and looks for a zero-assertion beside it.
 */
const ZERO = /(===?\s*0\b|\.length\s*===?\s*0|\bmust\s+(?:be|return|NOT)\b|\babsent\b|>\s*0\s*\?|length\s*>=?\s*1)/i;
function classify(rel, varName) {
  const text = readFileSync(join(ROOT, rel), 'utf8').split('\n');
  const sites = [];
  text.forEach((raw, i) => {
    if (!new RegExp(`\\b${varName}\\b`).test(raw)) return;
    sites.push({ no: i + 1, raw: raw.trim(), zero: ZERO.test(raw) });
  });
  const zeroSites = sites.filter((s) => s.zero);
  return { sites, zeroSites, kind: zeroSites.length ? 'ABSENCE-CONTROL' : 'NEGATIVE-CASE' };
}

rule('(0) THE KEY, and its own known positive and known negative');
const kpRow = DEFS[6];   // unit-639/arm:95 — known ABSENCE control (gate asserts total lines 0)
const knRow = DEFS[7];   // unit-639/posthoc-3:89 — known NEGATIVE CASE (a real bullet with no alias)
const kp = classify(kpRow[0], kpRow[2]);
const kn = classify(knRow[0], knRow[2]);
line(`KP   unit-639/arm:95            → ${kp.kind}   (known ABSENCE control; registered ABSENCE-CONTROL)`);
line(`KPNEG unit-639/posthoc-3:89     → ${kn.kind}   (known NEGATIVE case;   registered NEGATIVE-CASE)`);
const gateOk = kp.kind === 'ABSENCE-CONTROL' && kn.kind === 'NEGATIVE-CASE';
line();
line(gateOk
  ? 'GATE PASS — the key separates the two mechanisms on the one row of each I can name from its own capture.'
  : '*** GATE FAIL — the key cannot tell the two mechanisms apart. The split below is NOT a finding. ***');
line('A two-member gate grades ONE row per class. It is the weakest gate in this unit and is reported as such.');

rule('(1) EVERY ROW, split on mechanism — with the zero-assertion line that decided it');
const rows = [];
for (const [rel, no, varName, seat] of DEFS) {
  const src = readFileSync(join(ROOT, rel), 'utf8').split('\n')[no - 1];
  const rhs = src.replace(/^.*?=\s*/, '').trim().replace(/\s*\/\/.*$/, '');
  const bt = rhs.match(/^`([^`]*)`\s*;?\s*$/);
  const q = rhs.match(/^(['"])((?:(?!\1).)*)\1\s*;?\s*$/);
  const call = rhs.match(/^[A-Za-z0-9_$.]+\s*\(\s*(['"])((?:(?!\1).)*)\1\s*\)/);
  const literal = bt && !bt[1].includes('${') ? bt[1] : q ? q[2] : call ? call[2] : null;
  const c = classify(rel, varName);
  // egress, same key as posthoc 1
  const text = readFileSync(join(ROOT, rel), 'utf8').split('\n');
  const printSites = text.map((raw, i) => ({ raw, i })).filter(({ raw }) =>
    new RegExp(`\\b${varName}\\b`).test(raw)
    && /\b(line|console\.log|console\.error)\s*\(/.test(raw)
    && new RegExp(`\\$\\{\\s*${varName}\\s*[}.]`).test(raw));
  const sliced = printSites.length > 0 && printSites.every(({ raw }) =>
    new RegExp(`\\$\\{\\s*${varName}\\s*\\.(slice|substring|substr)`).test(raw));
  const egress = printSites.length === 0 ? 'NOT-PRINTED' : sliced ? 'TRUNCATED' : 'UNREDACTED';
  rows.push({ rel, no, varName, seat, literal, kind: c.kind, egress, zeroSites: c.zeroSites });
  line(`${`${basename(rel)}:${no}`.padEnd(70)} ${seat.padEnd(9)} ${c.kind.padEnd(16)} ${egress.padEnd(12)} ${red(literal)}`);
  if (c.zeroSites.length) line(`${''.padEnd(70)} decided by :${c.zeroSites[0].no}  ${c.zeroSites[0].raw.slice(0, 90)}`);
}

rule('(2) THE HAZARD\'S ACTUAL POPULATION — absence controls only');
const abs = rows.filter((r) => r.kind === 'ABSENCE-CONTROL');
const neg = rows.filter((r) => r.kind === 'NEGATIVE-CASE');
line(`ABSENCE-CONTROL ${abs.length} · NEGATIVE-CASE ${neg.length}  (of ${rows.length})`);
line();
line('Self-planting applies ONLY to the absence controls. Of those:');
const printedAbs = abs.filter((r) => r.egress !== 'NOT-PRINTED');
line(`  print the needle at all:  ${printedAbs.length} of ${abs.length}`);
line(`  UNREDACTED:               ${abs.filter((r) => r.egress === 'UNREDACTED').length}`);
line(`  TRUNCATED:                ${abs.filter((r) => r.egress === 'TRUNCATED').length}`);
line(`  NOT-PRINTED:              ${abs.filter((r) => r.egress === 'NOT-PRINTED').length}`);
line();
for (const s of ['Daedalus', 'Theseus']) {
  const mine = abs.filter((r) => r.seat === s);
  if (!mine.length) { line(`  ${s.padEnd(9)} 0 absence controls in this population`); continue; }
  line(`  ${s.padEnd(9)} absence controls ${mine.length} · unredacted ${mine.filter((r) => r.egress === 'UNREDACTED').length} · truncated ${mine.filter((r) => r.egress === 'TRUNCATED').length} · not printed ${mine.filter((r) => r.egress === 'NOT-PRINTED').length}`);
}

rule('(3) WHAT THIS CELL CHANGES ABOUT POSTHOC 1\'s HEADLINE');
line('Posthoc 1 (3) reported, over ALL 13 rows: Daedalus unredacted 3 of 3 printing rows,');
line('Theseus unredacted 1 of 4. That figure is keyed on a FUSED class and should not be quoted');
line('as a statement about self-planting. The figure that can be is the one in (2) above, and it is');
line('a much smaller population than 13 — small enough that NO rate should be read off it.');
line();
line('LIMITS, and the first one is the one that matters:');
line('- The gate is TWO rows, one per class. It grades the key on one member of each mechanism and');
line('  cannot speak to the other eleven. A misclassification in those is invisible.');
line('- The ZERO key is a source-text regex. `must NOT` in a COMMENT scores the same as an assertion');
line('  in code — the exact irreducible limit `verify-decl-body-slicers` reports about its own marker.');
line('  Every decided row prints the line that decided it so a reader can grade that themselves.');
line('- A needle under BOTH mechanisms (asserted 0 in one cell, classified in another) is forced into');
line('  ABSENCE-CONTROL by this key, because any zero-assertion decides it.');
