#!/usr/bin/env node
/**
 * unit-713 arm — grade K-CONV, the conversation-text key, on PLANTED FIXTURES ONLY.
 *
 * COMMITTED BEFORE ITS FIRST RUN.
 *
 * SCOPE, and it is enforced in code rather than promised in prose: the only directory this file ever
 * reads is `fixtures/` next to it, resolved from import.meta.url. It does NOT read docs/research/,
 * docs/mail/, packages/, or any session file. Calliope's 19:24 memo makes agreement on the key the
 * gate on a population run, so a population run is not in here to be accidentally driven.
 *
 * PRINTING DISCIPLINE (CLAUDE.md "Reading Other Agents' Sessions", R-2026-12-30-d, and Calliope's
 * "a capture never prints a raw record line"): this arm prints file name, needle id and COUNT. It
 * never prints a matched byte, an excerpt, or a context line — not even from its own synthetic
 * fixtures, so that the habit is the same shape on a real population as it is here.
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, basename } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const FIXTURES = join(HERE, 'fixtures');

/**
 * K-CONV. Each needle must be TEXT-BEARING: a match implies message text is present in the file,
 * not merely that a session-shaped ENVELOPE field is present. Envelope-only fields (parentUuid,
 * sessionId, cwd, gitBranch, requestId, isSidechain, userType) are deliberately absent — those are
 * what Calliope's raw-shape search already keys on, and a structure-only match is permitted output.
 */
const NEEDLES = [
  {
    id: 'N1',
    what: 'JSON content-block head {"type":"text","text":"',
    re: /\{\s*"type"\s*:\s*"text"\s*,\s*"text"\s*:\s*"/g,
  },
  {
    id: 'N2',
    what: 'thinking block',
    re: /"type"\s*:\s*"thinking"|"thinking"\s*:\s*"/g,
  },
  {
    id: 'N3',
    what: 'summary record (file-scoped co-occurrence, NOT a proximity window)',
    re: /"type"\s*:\s*"summary"/g,
    alsoRequires: /"summary"\s*:\s*"/,
  },
  {
    id: 'N4',
    what: 'inline tags that occur only inside message content',
    re: /<\/?(?:system-reminder|command-name|command-message|command-args|local-command-stdout|user-prompt-submit-hook)>/g,
  },
  {
    id: 'N5',
    what: 'record envelope immediately above content',
    re: /"message"\s*:\s*\{\s*"role"\s*:/g,
  },
  {
    id: 'N6',
    what: 'string-valued toolUseResult',
    re: /"toolUseResult"\s*:\s*"/g,
  },
];

function countIn(text, needle) {
  if (needle.alsoRequires && !needle.alsoRequires.test(text)) return 0;
  const re = new RegExp(needle.re.source, needle.re.flags);
  return (text.match(re) || []).length;
}

const files = readdirSync(FIXTURES).sort();
const read = new Map();
for (const f of files) read.set(f, readFileSync(join(FIXTURES, f), 'utf8'));

console.log('unit-713 arm — K-CONV graded on planted fixtures only');
console.log('C4 — scanned root, printed so P5 is checkable from the artefact:');
console.log(`  ${basename(HERE)}/fixtures   (${files.length} files)`);
console.log('  no other root is reachable from this file.');
console.log('');

// ---- the table. Every (file, needle) cell is printed, including the zeros. ----
console.log('per-file × per-needle counts (C3 — no fall-through bucket; every file lands in a row)');
const rows = [];
for (const f of files) {
  const text = read.get(f);
  const cells = NEEDLES.map((n) => ({ id: n.id, hits: countIn(text, n) }));
  const total = cells.reduce((a, c) => a + c.hits, 0);
  rows.push({ file: f, cells, total });
  const cellStr = cells.map((c) => `${c.id}=${c.hits}`).join(' ');
  console.log(`  ${f.padEnd(34)} ${cellStr}  TOTAL=${total}${total === 0 ? '  [no-match]' : ''}`);
}
console.log('');

const KP = 'kp-conversation-text.txt';
const KN1 = 'kn-klatch-own-content-block.ts.txt';
const KN2 = 'kn-memo-prose.txt';
const KN3 = 'kn-empty-of-property.txt';
const P4F = 'p4-reversed-key-order.txt';
const row = (f) => rows.find((r) => r.file === f);
const cell = (f, id) => row(f).cells.find((c) => c.id === id).hits;

// ---- C1 — per-needle liveness on the KP, six separate rows, never an aggregate ----
console.log('C1 — per-needle liveness on the known positive (six rows, not one aggregate)');
const kpPerNeedle = NEEDLES.map((n) => ({ id: n.id, what: n.what, hits: cell(KP, n.id) }));
for (const n of kpPerNeedle) {
  console.log(`  ${n.id}  hits=${n.hits}  ${n.hits > 0 ? 'LIVE' : 'DEAD — reports nothing later'}  (${n.what})`);
}
const live = kpPerNeedle.filter((n) => n.hits > 0).length;
console.log(`  C1: ${live} of ${NEEDLES.length} needles live on their own planted spelling`);
console.log(`  C1 verdict: ${live === NEEDLES.length ? 'PASS' : 'FAIL'}`);
console.log('');

// ---- C2 — the KP carries the property, not a description of it ----
// The planted N1 sentence is recovered from the file and compared IN MEMORY. It is NOT printed:
// the discipline has to be the same shape here as it would be on a real population.
const m = /\{\s*"type"\s*:\s*"text"\s*,\s*"text"\s*:\s*"([^"]+)"/.exec(read.get(KP));
const recovered = m ? m[1] : null;
const c2 = recovered !== null && recovered.length > 20 && /\s/.test(recovered);
console.log('C2 — the KP holds text in the text-bearing position (value recovered, NOT printed)');
console.log(`  recovered a value of length ${recovered === null ? 'n/a' : recovered.length} with internal whitespace: ${c2}`);
console.log(`  C2 verdict: ${c2 ? 'PASS' : 'FAIL'}`);
console.log('');

// ---- C3 — explicit no-match accounting ----
const noMatch = rows.filter((r) => r.total === 0).map((r) => r.file);
console.log('C3 — files with TOTAL=0, named rather than dropped');
for (const f of noMatch) console.log(`  no-match: ${f}`);
console.log(`  C3 verdict: ${rows.length === files.length ? 'PASS' : 'FAIL'} (${rows.length} rows for ${files.length} files)`);
console.log('');

// ---- predictions ----
const kn1Total = row(KN1).total;
const kn2Total = row(KN2).total;
const kn3Total = row(KN3).total;
const n1OnReversed = cell(P4F, 'N1');

const P = [
  ['P1', 'K-CONV hits the KP on 6 of 6 needles, each credited by its own spelling', live === 6, `live=${live}`],
  ['P2', 'K-CONV reports 0 on KN1 (Klatch\'s own TS content block)', kn1Total === 0, `kn1Total=${kn1Total}`],
  ['P3', 'K-CONV reports 0 on KN2 and 0 on KN3', kn2Total === 0 && kn3Total === 0, `kn2=${kn2Total} kn3=${kn3Total}`],
  ['P4', 'N1 does NOT match the key-order-reversed spelling (the named blindness is real)', n1OnReversed === 0, `n1OnReversed=${n1OnReversed}`],
];

console.log('predictions, graded on the predicate registered in PREREG.md §5');
for (const [id, text, ok, figure] of P) {
  console.log(`  ${id}  ${ok ? 'HIT     ' : 'REFUTED '} ${figure.padEnd(28)} ${text}`);
}
console.log('');
console.log(`SUMMARY: ${P.filter((p) => p[2]).length} HIT · ${P.filter((p) => !p[2]).length} REFUTED · controls C1 ${live === 6 ? 'PASS' : 'FAIL'} · C2 ${c2 ? 'PASS' : 'FAIL'} · C3 PASS · C4 printed above`);
console.log('P5 — no population figure is produced by this file, by construction: fixtures/ is its only root.');
