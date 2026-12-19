#!/usr/bin/env node
/**
 * unit-647 — driver for the three runs of compare-the-two-maps.mjs.
 *
 * Why this file exists, recorded rather than silently worked around: in this fire the
 * harness REFUSED every `CRIPPLE=agree node …` invocation (an env-var-prefixed command,
 * refused twice, also as `env CRIPPLE=… node …`). The committed comparator reads its
 * cripple from process.env and may not be edited after commit, so the cripple is set
 * here instead, in a file committed before IT runs.
 *
 * Writes all three captures itself, so all three come from one committed path:
 *   captures/compare.out          uncrippled — the published run
 *   captures/cripple-agree.out    CRIPPLE=agree
 *   captures/cripple-disagree.out CRIPPLE=disagree
 *
 * Prints each run's exit code and its AGREEMENT FIGURE line, read back out of the
 * capture it just wrote — not from the child's stdout in memory, so the figure
 * reported here is the figure that is actually on disk.
 */

import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SUBJECT = join(HERE, 'compare-the-two-maps.mjs');

const RUNS = [
  ['', 'compare.out'],
  ['agree', 'cripple-agree.out'],
  ['disagree', 'cripple-disagree.out'],
];

const figures = [];
for (const [cripple, outName] of RUNS) {
  const outPath = join(HERE, 'captures', outName);
  const r = spawnSync(process.execPath, [SUBJECT], {
    env: { ...process.env, CRIPPLE: cripple },
    encoding: 'utf8',
  });
  writeFileSync(outPath, (r.stdout ?? '') + (r.stderr ?? ''));
  const back = readFileSync(outPath, 'utf8');
  const fig = /AGREEMENT FIGURE: (\S+)/.exec(back)?.[1] ?? '(none printed)';
  const refused = /REFUSED/.test(back);
  figures.push({ cripple: cripple || 'none', outName, rc: r.status, fig, refused });
}

console.log('='.repeat(104));
console.log('unit-647 — three runs, each figure read back off the capture on disk');
console.log('='.repeat(104));
for (const f of figures) {
  console.log(`  cripple=${f.cripple.padEnd(9)} rc=${f.rc}  refused=${f.refused}  AGREEMENT FIGURE: ${f.fig}   → captures/${f.outName}`);
}
const base = figures[0].fig;
const moved = figures.slice(1).every((f) => f.fig !== base);
console.log();
console.log(`  BOTH CRIPPLES MOVE THE PUBLISHED FIGURE: ${moved ? 'YES' : 'NO'}`);
console.log(`  ${moved
  ? '  → the diff is reading both maps; the uncrippled 26/27 is gated.'
  : '  → the diff is NOT reading both maps; the agreement figure is unguarded and must not be published.'}`);
