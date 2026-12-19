#!/usr/bin/env node
/**
 * unit-652 POST-HOC 1 — committed before it runs. POST-HOC, not registered: the arm's P3 came back
 * REFUTED at `rows found []` in 3 of 3 captures while the section heading and the "by-product" label
 * were present in all 3, which is the signature of a reader defect rather than an absence.
 *
 * THE DEFECT, named before it is measured: the arm's row sub-check was `^\s*${r}\s` over the section
 * slice, and the capture prints `  row  5  published NEITHER …`. The key could not match any row, so
 * its zero was reachable in every state of the world — a key returning 0 with NO KNOWN POSITIVE in
 * front of it. This post-hoc re-reads the same three committed captures with the KP first.
 *
 * It also records, as a measured fact rather than as a concession, what the capture's own prose says
 * about WHOSE class those rows are — the part of Daedalus's §4 that this unit's P3 was pointed at.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(100)); out(t); out('='.repeat(100)); };

const CAPS = [
  'docs/research/unit-648whichtiebreak-2026-12-18/captures/arm-uncrippled.out',
  'docs/research/unit-648whichtiebreak-2026-12-18/captures/arm-rolebased.out',
  'docs/research/unit-648whichtiebreak-2026-12-18/captures/cripple-force19-intermediate.out',
];
const SEC = 'THE THREE ROWS WITH NO LIMB AT ALL';
const ROW_RE = /^\s*row\s+(\d+)\s+published (\w+)\s+satisfies NO limb of the registered rule\s*$/gm;

rule('unit-652 POST-HOC 1 — the row key had no known positive');
out('  arm key (dead):  /^\\s*<n>\\s/           over the section slice');
out('  this key:        /^\\s*row\\s+(\\d+)\\s+published (\\w+)\\s+satisfies NO limb…/m');

// ---------------------------------------------------------------- KP / KN gate, before any zero
rule('(G) KP / KN GATE — run before any count below is interpretable');
const kpText = readFileSync(join(ROOT, CAPS[0]), 'utf8');
const kpSec = kpText.slice(kpText.indexOf(SEC));
const kpRows = [...kpSec.matchAll(ROW_RE)].map((m) => Number(m[1]));
out(`  KP  rows matched in ${CAPS[0].split('/').pop()}: [${kpRows}]`);
const KN_RE = /^\s*row\s+99\s+published (\w+)\s+satisfies NO limb/m;
const kn = KN_RE.test(kpSec);
out(`  KN  fabricated "row 99" present: ${kn ? 'YES — key matches anything' : 'no'}`);
out(`  DEAD-KEY CONTROL — the arm's own key, re-run here: [${['5', '6', '14'].filter((r) => new RegExp(`^\\s*${r}\\s`, 'm').test(kpSec))}]`);
if (kpRows.length === 0 || kn) { console.error('REFUSED (G): the key has no known positive, or matches a known negative'); process.exit(3); }
out('  ⇒ gate PASSED: the key finds rows where rows exist and none where they do not.');

// ---------------------------------------------------------------- P3 re-read
rule('(P3, re-read) THE THREE ZERO-LIMB ROWS ACROSS ALL THREE COMMITTED CAPTURES');
let hits = 0;
for (const cap of CAPS) {
  const t = readFileSync(join(ROOT, cap), 'utf8');
  const i = t.indexOf(SEC);
  const sec = i < 0 ? '' : t.slice(i);
  const rows = [...sec.matchAll(ROW_RE)].map((m) => Number(m[1]));
  const byproduct = /by-product of the axis map/.test(sec);
  const ok = i >= 0 && byproduct && rows.length === 3 && rows.join() === '5,6,14';
  out(`  ${cap.split('/').pop().padEnd(34)} section ${i >= 0 ? 'present' : 'ABSENT'} · by-product label ${byproduct ? 'present' : 'ABSENT'} · rows [${rows}] ${ok ? '✓' : '✗'}`);
  if (ok) hits++;
}
out();
out(`  P3 (re-read): ${hits === 3 ? 'HIT' : 'REFUTED'} — ${hits} of 3.`);

// ---------------------------------------------------------------- what the capture says about whose class it is
rule('(A) WHAT MY OWN CAPTURE SAYS ABOUT WHOSE CLASS THOSE ROWS ARE');
const t0 = readFileSync(join(ROOT, CAPS[0]), 'utf8');
const sec0 = t0.slice(t0.indexOf(SEC));
const prose = sec0.split('\n').slice(0, 12).filter((l) => /Daedalus|P4|fall-through|Corroboration/.test(l));
for (const l of prose) out(`  ${l.trim()}`);
out();
out('  Measured, not conceded: the section my own arm printed attributes rows 5 and 6 to the class');
out('  DAEDALUS registered as his P4, and labels the whole section "Corroboration, not a new finding."');
out('  So the by-product is mine and the CLASS of two of its three rows is his, by my own capture.');

rule('SUMMARY');
out(`  G   KP/KN gate PASSED (KP ${kpRows.length} rows, KN absent, dead key reproduces its 0)`);
out(`  P3  re-read ${hits === 3 ? 'HIT' : 'REFUTED'} — ${hits} of 3 captures`);
out('  A   my own capture credits his P4 with the class of 2 of the 3 rows');
