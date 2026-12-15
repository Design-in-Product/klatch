#!/usr/bin/env node
// unit-626 POST-HOC 2, written after ARM.out and POSTHOC.out existed.
//
// Everything above is measured at two FROZEN revs (ec7006e3, 98d2487d). That answers what his key
// could see last night and says nothing about what the tree asserts now. A unit that only ever
// reads pinned blobs cannot tell a corrected site from a live one.
//
// Job: at the LIVE working tree, find every line under docs/ that still asserts the refuted verdict
// in an EDITABLE file, so the fix-forward list is derived rather than carried over from a memo.
// Same over-wide key as the arm (L1), same hand-classification requirement.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const git = (a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

function carriesVerdict(line) {
  const hasPub = /publish/i.test(line);
  const hasClean = /\bclean\b/i.test(line);
  const hasAmend = /needs? amending/i.test(line);
  return (hasPub && hasClean) || hasAmend;
}
const BLAST = /ACC_BLIND|WRITE_BLIND|write-span mechanism|accumulate-span mechanism/g;

// Scope: the files this thread actually touches, DERIVED from git (the thread's own files by date
// and the research dirs in play), not a hand-frozen list. Anything newly written by this fire is
// included automatically because the derivation is by pattern, not by enumeration.
const tracked = git(['ls-files', 'docs/']).split('\n').filter(Boolean);
const scope = tracked.filter(p =>
  p === 'docs/COORDINATION.md' ||
  /^docs\/logs\/2026-12-1[2-9]-theseus-log\.md$/.test(p) ||
  /^docs\/research\/unit-62[0-9][a-z]*-2026-12-1[0-9]\//.test(p) ||
  /^docs\/research\/census-capture-publishes-success-only-2026-12-13\//.test(p) ||
  (/^docs\/mail\//.test(p) && /2026-12-1[0-9]\.md$/.test(p))
);
console.log('=== unit-626 POST-HOC 2 — live-tree verdict sites ===');
console.log('HEAD:', git(['rev-parse', '--short', 'HEAD']).trim());
console.log('scope (derived by pattern from git ls-files docs/):', scope.length, 'files');

let n = 0;
for (const p of scope) {
  let text;
  try { text = readFileSync(p, 'utf8'); } catch { console.log('UNREADABLE:', p); continue; }
  text.split('\n').forEach((line, i) => {
    if (!carriesVerdict(line)) return;
    n++;
    const needles = line.match(BLAST) || [];
    console.log(`\n  ${p}:${i + 1}  (${Buffer.byteLength(line, 'utf8')} B, needles=${needles.length})`);
    for (let k = 0; k < line.length; k += 100) console.log('    | ' + line.slice(k, k + 100));
  });
}
console.log(`\nLIVE MATCHES (machine, over-wide key): ${n}. Hand classification in RESULTS.md.`);
console.log('POST-HOC 2 COMPLETE');
