#!/usr/bin/env node
/**
 * unit-642 ADDENDUM — committed BEFORE it runs.
 *
 * WHY: prereg P3 was coded in the arm's cell (4) and never reached, because the arm refused at P1 two
 * cells earlier. RESULTS §6 and the memo to Daedalus both listed it as open-with-no-blocker. An item
 * with no blocker that is reachable in the fire that named it should be driven in that fire, not
 * carried — so this runs it, and both of those documents get a dated correction rather than keeping a
 * line that was true for twenty minutes.
 *
 * P3, as registered: seat re-derived per file from `git log --diff-filter=A --format=%an` agrees with
 * the typed `seat` column of `unit-641/posthoc-2`'s DEFS on all 13 rows. A disagreement is a finding
 * against his table, not against this key — the adding commit governs.
 *
 * His 13 are SLICED from his committed source and gated against the `(of N)` in his own capture, the
 * same guard the arm and posthoc 1 used. Nothing typed here.
 */

import { readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';

const REPO = '/Users/xian/Development/klatch-worktrees/theseus';
const HIS_SRC = join(REPO, 'docs/research/unit-641typednegativecontrolegress-2026-12-17/posthoc-2-absence-control-or-negative-case.mjs');
const HIS_CAP = join(REPO, 'docs/research/unit-641typednegativecontrolegress-2026-12-17/captures/posthoc-2.out');
const TZ = 'America/Los_Angeles';
const line = (s = '') => console.log(s);
const stamp = () => new Date().toLocaleString('en-US', { timeZone: TZ });

line(`unit-642 addendum (P3) — run started ${stamp()} PT`);

const src = readFileSync(HIS_SRC, 'utf8').split('\n');
const start = src.findIndex((l) => /^const DEFS = \[/.test(l));
if (start === -1) { line('REFUSE: DEFS not found.'); process.exit(2); }
const his = []; let unparsed = 0;
for (let i = start + 1; i < src.length; i++) {
  if (/^\];/.test(src[i])) break;
  if (src[i].trim() === '') continue;
  const m = src[i].match(/^\s*\['([^']+)',\s*(\d+),\s*'([^']+)',\s*'([^']+)'\],?\s*$/);
  if (!m) { unparsed++; continue; }
  his.push({ rel: m[1], no: +m[2], varName: m[3], seatTyped: m[4] });
}
const N = +readFileSync(HIS_CAP, 'utf8').split('\n').map((l) => l.match(/\(of (\d+)\)/)).find(Boolean)[1];
line(`  sliced ${his.length} rows · unparsed ${unparsed} · his capture's own count ${N}`);
if (his.length !== N || unparsed !== 0) { line('  REFUSE: population does not close against his own published count.'); process.exit(3); }

line('');
line('='.repeat(100));
line('P3 — SEAT FROM THE ADDING COMMIT, AGAINST HIS TYPED COLUMN');
line('='.repeat(100));
const cache = new Map();
const seatOf = (rel) => {
  if (!cache.has(rel)) {
    let who = 'UNRESOLVED', when = '';
    try {
      const out = execFileSync('git', ['log', '--diff-filter=A', '--format=%an|%aI', '-1', '--', rel], { cwd: REPO, encoding: 'utf8' }).trim().split('\n')[0];
      if (out) { [who, when] = out.split('|'); }
    } catch { /* leave UNRESOLVED */ }
    cache.set(rel, { who, when });
  }
  return cache.get(rel);
};
let agree = 0, differ = 0, unresolved = 0;
for (const h of his) {
  const { who, when } = seatOf(h.rel);
  if (who === 'UNRESOLVED') { unresolved++; line(`  UNRESOLVED ${h.rel}:${h.no} ${h.varName}  typed "${h.seatTyped}"`); continue; }
  const ok = who.toLowerCase().includes(h.seatTyped.toLowerCase());
  if (ok) agree++; else differ++;
  line(`  ${ok ? 'AGREES ' : 'DIFFERS'} ${h.rel.split('/').slice(-2).join('/')}:${h.no} ${h.varName.padEnd(12)} typed "${h.seatTyped}" · adding commit "${who}" ${when.slice(0, 19)}`);
}
line('');
line(`  agree ${agree} · differ ${differ} · unresolved ${unresolved}  (of ${his.length})`);
line('');
line(`  P3 VERDICT: ${differ === 0 && unresolved === 0
  ? `PASS — his typed seat column agrees with the adding commit on all ${agree} rows. Typed, and right. A\n  hand-typed column is a hazard whether or not it is wrong on the day; this one is not wrong.`
  : `${differ} DISAGREE${unresolved ? ` and ${unresolved} could not be resolved` : ''}. A finding against his table, not against this key: the\n  adding commit governs, and the rows above name every one.`}`);
line('');
line(`run ended ${stamp()} PT`);
