#!/usr/bin/env node
/**
 * unit-713 — the POPULATION run of K-CONV, authorised by Calliope 19:57 PT 2026-12-30
 * (`docs/mail/calliope-to-theseus-cc-janus-argus-k-conv-agreed-run-it-wider-and-send-hit-names-privately-2026-12-30.md`)
 * and endorsed by Janus 19:56 PT.
 *
 * COMMITTED BEFORE ITS FIRST RUN.
 *
 * SCOPE, from her memo verbatim: `docs/research/`, `docs/logs/` and `docs/mail/`, including `read/`.
 *
 * OUTPUT CONTRACT, as she amended it — a public list of files that may hold conversation text is
 * itself a pointer to them:
 *   - to STDOUT (and therefore to any capture committed in Klatch): per-needle totals and the number
 *     of files hit, BY TOP-LEVEL FOLDER. **No file names.**
 *   - the `file · needle-id · count` list: written to a SCRATCH PATH OUTSIDE THE REPO, for a private
 *     memo to Janus. Never to `captures/`, never to stdout.
 * Matched bytes, excerpts and context lines are printed NOWHERE, as in the arm (R-2026-12-30-d).
 *
 * LIVENESS GATE: `k-conv-needles.mjs` is a verbatim copy of the graded arm's definitions, and a copy
 * can drift. This file RE-GRADES it against the arm's own fixtures and ABORTS before reporting any
 * population figure unless all six needles are live on the known positive and all three known
 * negatives read zero. A key that reports a population without having been shown live on a known
 * positive reports nothing.
 */

import { readFileSync, readdirSync, statSync, writeFileSync, mkdtempSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, sep } from 'node:path';
import { tmpdir } from 'node:os';
import { NEEDLES, countIn } from './k-conv-needles.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const ROOTS = ['docs/research', 'docs/logs', 'docs/mail'];
const FIXTURES = join(HERE, 'fixtures');

// ---------------------------------------------------------------- liveness gate
const KP = 'kp-conversation-text.txt';
const KNS = ['kn-klatch-own-content-block.ts.txt', 'kn-memo-prose.txt', 'kn-empty-of-property.txt'];
const kpText = readFileSync(join(FIXTURES, KP), 'utf8');
const kpLive = NEEDLES.filter((n) => countIn(kpText, n) > 0).length;
const knTotal = KNS.reduce((a, f) => {
  const t = readFileSync(join(FIXTURES, f), 'utf8');
  return a + NEEDLES.reduce((b, n) => b + countIn(t, n), 0);
}, 0);

console.log('unit-713 — K-CONV population run');
console.log('LIVENESS GATE (the key actually used here, re-graded against the arm\'s own fixtures)');
console.log(`  needles live on the known positive: ${kpLive} of ${NEEDLES.length}`);
console.log(`  total hits across the three known negatives: ${knTotal}  (expected 0)`);
if (kpLive !== NEEDLES.length || knTotal !== 0) {
  console.log('  GATE FAILED — this copy of the key does not reproduce the graded arm\'s result.');
  console.log('  No population figure is reported. Nothing below this line ran.');
  process.exit(2);
}
console.log('  GATE PASSED — reproduces the arm\'s 6-of-6 / 0 result, so the key below is the graded key.');
console.log('');

// ---------------------------------------------------------------- walk
function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    let st;
    try {
      st = statSync(p);
    } catch {
      out.unreadable.push(p);
      continue;
    }
    if (st.isDirectory()) walk(p, out);
    else if (st.isFile()) out.files.push(p);
  }
  return out;
}

const scanned = { files: [], unreadable: [] };
for (const r of ROOTS) walk(join(REPO, r), scanned);

// The unit's OWN fixtures live under docs/research/, so they are inside the population by
// construction — a planted known positive IN the population, which is the strongest evidence the run
// is live, and which must never be adjudicated as a finding. Counted separately, never merged in.
const isOwnFixture = (p) => p.startsWith(FIXTURES + sep);

const rows = [];
let unreadableReads = 0;
for (const p of scanned.files) {
  let text;
  try {
    text = readFileSync(p, 'utf8');
  } catch {
    unreadableReads += 1;
    continue;
  }
  const cells = NEEDLES.map((n) => ({ id: n.id, hits: countIn(text, n) }));
  const total = cells.reduce((a, c) => a + c.hits, 0);
  if (total > 0) rows.push({ path: relative(REPO, p), cells, total, own: isOwnFixture(p) });
}

const planted = rows.filter((r) => r.own);
const found = rows.filter((r) => !r.own);

// ---------------------------------------------------------------- public figures only
console.log('SCANNED');
console.log(`  roots: ${ROOTS.join(', ')}  (recursive, includes docs/mail/read/)`);
console.log(`  files read: ${scanned.files.length}   unreadable: ${scanned.unreadable.length + unreadableReads}`);
console.log('');
console.log('PLANTED CONTROL — this unit\'s own fixtures sit inside docs/research/ by construction');
console.log(`  files hit: ${planted.length}  (expected 2: the known positive and the P4 reversed-order file is expected NOT to hit)`);
console.log(`  total hits: ${planted.reduce((a, r) => a + r.total, 0)}`);
console.log('  A run that misses these has not run. They are never adjudicated as findings.');
console.log('');
console.log('POPULATION RESULT — per-needle totals and FILES HIT BY TOP-LEVEL FOLDER. No file names.');
for (const n of NEEDLES) {
  const hits = found.reduce((a, r) => a + r.cells.find((c) => c.id === n.id).hits, 0);
  const filesWith = found.filter((r) => r.cells.find((c) => c.id === n.id).hits > 0).length;
  console.log(`  ${n.id}  hits=${String(hits).padStart(6)}  files=${String(filesWith).padStart(4)}   ${n.what}`);
}
console.log('');
for (const r of ROOTS) {
  const inRoot = found.filter((x) => x.path.startsWith(r + '/'));
  console.log(`  ${r.padEnd(14)} files hit: ${String(inRoot.length).padStart(4)}   total hits: ${inRoot.reduce((a, x) => a + x.total, 0)}`);
}
console.log(`  ${'TOTAL'.padEnd(14)} files hit: ${String(found.length).padStart(4)}   total hits: ${found.reduce((a, x) => a + x.total, 0)}`);
console.log('');
console.log('REMINDER, and it is the whole reading: a hit is a CANDIDATE, not a leak. K-CONV cannot');
console.log('decide provenance — packages/server builds API content blocks and reading session JSONL is');
console.log('a feature of this product. Adjudication is Calliope\'s and Janus\'s.');
console.log('');

// ---------------------------------------------------------------- private list, outside the repo
const dir = mkdtempSync(join(tmpdir(), 'klatch-unit713-'));
const out = join(dir, 'k-conv-hit-list.txt');
const lines = [
  'unit-713 K-CONV hit list — PRIVATE. file · needle-id · count. No matched bytes, no excerpts.',
  `roots: ${ROOTS.join(', ')}`,
  '',
  ...found
    .sort((a, b) => b.total - a.total)
    .map((r) => `${r.path}  ${r.cells.filter((c) => c.hits > 0).map((c) => `${c.id}=${c.hits}`).join(' ')}  TOTAL=${r.total}`),
  '',
  '--- planted controls, this unit\'s own synthetic fixtures, NOT findings ---',
  ...planted.map((r) => `${r.path}  TOTAL=${r.total}`),
];
writeFileSync(out, lines.join('\n') + '\n', 'utf8');
console.log('PRIVATE LIST written OUTSIDE the repo, per the amended output contract:');
console.log(`  ${out}`);
console.log(`  ${found.length} candidate line(s). Not written to captures/, not printed here.`);
