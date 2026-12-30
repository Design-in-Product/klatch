#!/usr/bin/env node
/**
 * unit-706 — produce the SHIPPED capture from arm A's full output by a STATED RULE.
 *
 * Declared post-hoc. The arm's unfiltered output is 3,181,938 bytes; committing it would add
 * ~11k members to the very class this unit measures (RESULTS §8). This is NOT a head-truncation:
 *
 *   RULE — every line outside the per-row dump is kept VERBATIM. Inside the dump, a row's
 *   three-line group is kept iff at least one key ACCEPTS it (`genuine=true`, `K6-lineno=true`
 *   or `K5-naive=true`). Groups every key rejects are omitted and counted.
 *
 * Nothing load-bearing is lost: every accepted row is kept, and the complete per-path counts for
 * the omitted rows are in captures/posthoc-false-positives.txt §6.
 */
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const src = join(HERE, 'captures', 'arm-a.txt');
const L = readFileSync(src, 'utf8').split('\n');
const srcBytes = statSync(src).size;

const start = L.findIndex((l) => l.startsWith('## Every K2 candidate'));
const end = L.findIndex((l) => l.startsWith('## Scoring'));
if (start < 0 || end < 0) { console.error('section markers not found'); process.exit(1); }

// The dump's first row group begins on the line AFTER the section header (arm A prints the header
// and then enters the loop with no blank line). An off-by-one here silently misaligns every
// three-line group onto the path line and keeps ZERO rows — which is what the first run did, and
// is exactly the "aligned row token is padded, so capture it, don't type it" failure in index form.
const head = L.slice(0, start + 1);
const dump = L.slice(start + 1, end);
const tail = L.slice(end);

const kept = [];
let dropped = 0;
for (let i = 0; i + 2 < dump.length; i += 3) {
  const g = dump.slice(i, i + 3);
  if (/genuine=true|K6-lineno=true|K5-naive=true/.test(g[2] || '')) kept.push(...g);
  else dropped++;
}

const note = [
  '  [SHIPPED CAPTURE — produced by make-shipped-capture.mjs under a STATED RULE, not a head.',
  `   Of the ${(kept.length / 3) + dropped} three-line row groups arm A printed, the ${kept.length / 3} accepted by at least`,
  `   one key are kept VERBATIM below; the ${dropped} rejected by EVERY key are omitted and counted.`,
  `   The unfiltered output is ${srcBytes.toLocaleString('en-US')} bytes and committing it would add ~11k members to`,
  '   the very class this unit measures (RESULTS §8). It is reproducible by re-running',
  '   arm-a-content-key.mjs; complete per-path counts for the omitted rows are in',
  '   captures/posthoc-false-positives.txt §6.]',
  '',
];

const outPath = join(HERE, 'captures', 'arm-a-shipped.txt');
writeFileSync(outPath, [...head, ...note, ...kept, '', ...tail].join('\n'));
console.log(`kept row groups: ${kept.length / 3}   omitted: ${dropped}`);
console.log(`source bytes: ${srcBytes}   shipped bytes: ${statSync(outPath).size}`);
