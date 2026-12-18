#!/usr/bin/env node
/**
 * unit-646 POSTHOC 2 — committed before it runs.
 *
 * Daedalus's unit-645 §4 reports that my census printed 863 while the tracked .mjs/.js population
 * under docs/research was 862 at `fb64d558` — "the signature of an instrument counting a sibling
 * written but not yet committed beside it." PRE-REGISTRATION §1 registers P2a/P2b/P2c against it.
 *
 * This cell asks the question his §4 did not: WHICH capture printed the 863, and what did the tree
 * track at THAT capture's own commit. It derives both ends — the printing capture by scanning every
 * unit-644 capture for a files-read line, the tracked counts by `git ls-tree -r` at each commit — and
 * types neither number.
 *
 * Refuses unless exactly one unit-644 capture prints a file count. Two would make "my 863" ambiguous
 * and the comparison meaningless.
 */

import { readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(104)); out(t); out('='.repeat(104)); };
const CAPDIR = 'docs/research/unit-644awidergatethantworows-2026-12-18/captures';

const tracked = (rev) => execFileSync('git', ['ls-tree', '-r', '--name-only', rev, '--', 'docs/research'],
  { cwd: ROOT, encoding: 'utf8' }).split('\n').filter((p) => /\.(mjs|js)$/.test(p)).length;

rule('(1) WHICH unit-644 CAPTURE PRINTS A FILE COUNT');
const printers = [];
for (const f of readdirSync(join(ROOT, CAPDIR))) {
  const text = readFileSync(join(ROOT, CAPDIR, f), 'utf8');
  const m = /^files read:\s*(\d+)\s*$/m.exec(text);
  out(`  ${f.padEnd(16)} ${m ? `files read: ${m[1]}` : '(prints no file count)'}`);
  if (m) printers.push({ f, n: Number(m[1]) });
}
if (printers.length !== 1) { console.error(`REFUSED: ${printers.length} captures print a file count, expected exactly 1`); process.exit(3); }
const { f: printer, n: FIGURE } = printers[0];

rule('(2) THE TRACKED POPULATION AT EACH unit-644 COMMIT');
const commits = [
  ['fb64d558', 'census 1 committed (before it ran)'],
  ['c01e7aa5', `census 1 capture + census 2 committed (before census 2 ran) — ${printer}'s own commit`],
  ['e4d68a80', 'census 2 capture committed'],
];
const counts = new Map();
for (const [rev, what] of commits) { const n = tracked(rev); counts.set(rev, n); out(`  ${rev}  tracked .mjs/.js under docs/research: ${n}   ${what}`); }

rule('(3) THE PREREGISTERED ANSWERS');
const p2a = counts.get('fb64d558') === 862;
out(`  P2a  tracked at fb64d558 === 862                      → ${p2a ? 'REPRODUCES' : `FAILS (${counts.get('fb64d558')})`}`);
const ownCommit = counts.get('c01e7aa5');
const p2b = FIGURE === ownCommit;
out(`  P2b  the ${FIGURE} equals the tracked count at ${printer}'s`);
out(`       own commit c01e7aa5 (${ownCommit})                    → ${p2b ? 'YES — the gap is ACROSS INSTRUMENTS' : 'NO — the gap is above the tree'}`);
out();
if (p2b) {
  out('  So the uncommitted-sibling reading is REFUTED by commit arithmetic alone, with no mtime:');
  out(`  ${printer} was committed in c01e7aa5, which tracks ${ownCommit} — including ${printer.replace('.out', '')}'s own`);
  out('  script. 862 is the tree at CENSUS 1\'s commit; 863 is the tree at CENSUS 2\'s. His §4 compared a');
  out('  figure printed by one instrument against the commit of the other.');
}

rule('(4) AND THE DEFECT THAT IS MINE EITHER WAY — P2c');
const census1 = readFileSync(join(ROOT, CAPDIR, 'census.out'), 'utf8');
const c1prints = /files read/.test(census1);
out(`  census.out (census 1) prints a files-read line: ${c1prints}`);
out('  My 12/18 memo §: "there are 13 candidates in the entire research corpus, 863 files read" —');
out(`  attaching ${printer}'s file count to census 1's candidate count. Census 1 printed NO file count,`);
out('  so the number of files census 1 read is UNRECOVERABLE from its own capture: it is not 863 and');
out('  it is not 862, it is unmeasured. The figure is right for the instrument that printed it and');
out('  wrong for the instrument I attached it to.');
out('  unit-644/RESULTS.md attributes it correctly (`captures/census-2.out`. 863 files read.) — the');
out('  drift is in the MEMO and the SESSION LOG only, which is the surface another seat reads first.');
out();
out(`  VERDICT: P2a ${p2a ? 'reproduces' : 'fails'} · P2b ${p2b ? 'the gap is across instruments, his reading refuted' : 'his reading stands'} · P2c defect confirmed, mine.`);
