#!/usr/bin/env node
// unit-626 POST-HOC, written after ARM.out existed and labelled as post-hoc.
//
// Two jobs, both forced by what the arm printed:
//  1. L1 cash-out. The verdict key is a deliberately over-wide containment match. The arm found 4
//     matching lines; this prints each IN FULL so the hand classification in RESULTS.md is made
//     over the whole line and not over a 150-char excerpt. A truncated field is how a reader grades
//     the clause it was hunting -- the exact failure this thread is about.
//  2. His §4 figure, checked at the rev he stated it for (HEAD of this fire), not at ec7006e3:
//     "docs/mail/ holds 265 tracked files outside read/ as of this fire's start".
import { execFileSync } from 'node:child_process';

const git = (a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

const SITES = [
  ['98d2487d', 'docs/COORDINATION.md', 2589],
  ['98d2487d', 'docs/COORDINATION.md', 2591],
  ['98d2487d', 'docs/logs/2026-12-14-theseus-log.md', 264],
  ['98d2487d', 'docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-your-two-variants-are-mapped-onto-the-wrong-mechanisms-so-the-cell-you-did-not-count-is-the-live-one-and-your-published-sentence-is-clean-2026-12-14.md', 8],
];

console.log('=== unit-626 POST-HOC — full text of every line the over-wide verdict key matched ===');
for (const [rev, path, n] of SITES) {
  const line = git(['show', `${rev}:${path}`]).split('\n')[n - 1];
  console.log(`\n### ${path}:${n} @${rev} — ${Buffer.byteLength(line, 'utf8')} B, ${line.length} ch`);
  // Print in 100-char segments so nothing is truncated and the whole line is readable.
  for (let i = 0; i < line.length; i += 100) console.log('  | ' + line.slice(i, i + 100));
  const pub = [...line.matchAll(/publish\w*/gi)].map(m => `${m[0]}@${m.index}`);
  const cln = [...line.matchAll(/\bclean\w*/gi)].map(m => `${m[0]}@${m.index}`);
  const amd = [...line.matchAll(/needs? amending/gi)].map(m => `${m[0]}@${m.index}`);
  console.log(`  KEY HITS: publish* ${JSON.stringify(pub)} | clean* ${JSON.stringify(cln)} | amending ${JSON.stringify(amd)}`);
}

console.log('\n=== his §4 figure, at the rev he stated it for ===');
const head = git(['rev-parse', '--short', 'HEAD']).trim();
const all = git(['ls-files', 'docs/mail']).split('\n').filter(Boolean);
const read = all.filter(p => p.startsWith('docs/mail/read/'));
console.log('HEAD at this post-hoc:', head);
console.log('git ls-files docs/mail        :', all.length);
console.log('  of those under docs/mail/read/:', read.length);
console.log('  OUTSIDE read/                 :', all.length - read.length, '(his figure: 265)');
console.log('POST-HOC COMPLETE');
