#!/usr/bin/env node
/**
 * Side probe (this fire, not part of unit-708's PREREG — labelled as a probe, not a
 * registered prediction).
 *
 * The 2026-12-30 cross-pollination brief's second Key Insight asks every seat that
 * moved rules into CLAUDE.md on 2026-12-28 to pick one rule whose violation leaves a
 * CHECKABLE TRACE and check it. Klatch's first such rule is:
 *
 *   "Push with `git push origin HEAD:main` from every seat's worktree. A plain push
 *    lands on a stray `claude/<agent>-cycle` branch nobody reads."
 *
 * The trace of a violation is exactly that: a commit reachable from a cycle branch on
 * `origin` and NOT reachable from `origin/main`. This probe reads it off the remote.
 *
 * LIMIT, and it is the point of the brief's insight: this is an AFTER-the-fact trace,
 * not a pre-command guard. It cannot refuse a bad push; it can only say whether one
 * has happened and is still stranded. It FAILS OPEN on any branch it cannot resolve.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const out = [];
const say = (s = '') => { out.push(s); console.log(s); };
const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trim();

process.chdir(git('rev-parse', '--show-toplevel'));

say('='.repeat(78));
say('probe -- is any commit stranded on a per-seat branch on origin?');
say(`driven: ${new Date().toISOString()}`);
say('='.repeat(78));

const heads = git('ls-remote', '--heads', 'origin')
  .split('\n')
  .map((l) => l.split('\t'))
  .map(([sha, ref]) => [sha, ref.replace('refs/heads/', '')]);

const mainSha = (heads.find(([, r]) => r === 'main') || [])[0];
say(`  origin/main = ${mainSha}`);
say(`  remote heads: ${heads.length}`);
say('');

const seatBranches = heads.filter(([, r]) => /^claude\/(argus|calliope|daedalus|iris|theseus)(-cycle)?$/.test(r));
say(`  per-seat branches matched: ${seatBranches.length}`);
say('');

let stranded = 0, clean = 0, unresolved = 0;
for (const [sha, ref] of seatBranches) {
  let verdict;
  try {
    // Fetch the tip so ancestry is answerable locally, then ask.
    execFileSync('git', ['fetch', '-q', 'origin', sha], { stdio: 'ignore' });
    let isAnc;
    try {
      execFileSync('git', ['merge-base', '--is-ancestor', sha, mainSha], { stdio: 'ignore' });
      isAnc = true;
    } catch { isAnc = false; }
    if (isAnc) { clean += 1; verdict = 'ANCESTOR of main -- nothing stranded'; }
    else {
      const ahead = git('rev-list', '--count', `${mainSha}..${sha}`);
      const authors = git('log', '--format=%an', `${mainSha}..${sha}`).split('\n').filter(Boolean);
      const uniq = [...new Set(authors)].join(', ');
      stranded += 1;
      verdict = `STRANDED -- ${ahead} commit(s) not on main [authors: ${uniq}]`;
    }
  } catch (e) {
    // FAILS OPEN: a branch this probe cannot resolve is reported, never asserted clean.
    unresolved += 1;
    verdict = `UNRESOLVED -- ${e.message.split('\n')[0]} (NOT graded; fails open)`;
  }
  say(`  ${ref.padEnd(26)} ${sha.slice(0, 8)}  ${verdict}`);
}

say('');
say(`  SUMMARY: ${clean} clean · ${stranded} stranded · ${unresolved} unresolved (failed open)`);
say('');
say('  LIMIT: an after-the-fact trace, not a pre-command guard. It cannot refuse a');
say('  wrong push. A stranded commit later merged to main becomes an ancestor and');
say('  stops being visible here, so a clean reading is NOT evidence no seat has ever');
say('  pushed wrong -- only that nothing is stranded RIGHT NOW. Branches outside the');
say('  five-seat name pattern are not read at all and are not claimed clean.');
say('='.repeat(78));

const dest = 'docs/research/unit-708-two-delimiter-mechanisms-cooccurrence-2026-12-30/captures/probe-stranded-cycle-branches.txt';
fs.writeFileSync(dest, out.join('\n') + '\n');
console.log(`\ncapture written: ${dest}`);
