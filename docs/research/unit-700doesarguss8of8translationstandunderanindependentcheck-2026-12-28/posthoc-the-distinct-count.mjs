#!/usr/bin/env node
// unit-700 post-hoc — not registered in the PREREG. Written after arm A graded P7 HIT.
//
// P7 found the 12-28 table holds 7 non-empty dead cells against a headline of 8. Arm A could not
// say which figure is wrong, because its only source was the table. This post-hoc keys on the LIVE
// PROBE SOURCES instead of on either memo: it reads every `const <NAME> = '<sha>'` for the nine
// pin names the thread enumerates, so the distinct-value count is derived from the tree rather
// than transcribed from prose.
//
// Deliberately NOT a re-grade of P7. P7's predicate was about the table and is settled.

import { execFileSync } from 'node:child_process';

const REPO = '/Users/xian/Development/klatch-worktrees/theseus';
const NAMES = ['R256_COMMIT', 'R259_COMMIT', 'PRE_REPAIR', 'PRE_CURE_REV', 'PRE_MOVE_COMMIT',
  'REC_REV', 'KP_REV', 'CURE_REV', 'BASELINE_REV'];

function git(args) {
  try { return { ok: true, out: execFileSync('git', ['-C', REPO, ...args], { encoding: 'utf8', maxBuffer: 1 << 26 }) }; }
  catch (e) { return { ok: false, out: String(e.stdout ?? '') + String(e.stderr ?? ''), code: e.status }; }
}
const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(78)); line(t); line('='.repeat(78)); };

rule('post-hoc run stamp');
line(execFileSync('date', { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim());

// grep the live tree, one call, then parse — the figures below are the parse of THIS output.
rule('Every `const <NAME> = \'<sha>\'` in scripts/, for the nine enumerated names');
const pattern = `const (${NAMES.join('|')}) *= *'([0-9a-f]+)'`;
const g = git(['grep', '-n', '-E', pattern, '--', 'scripts/']);
line(g.out.trimEnd() || '(no hits)');

const rows = [];
for (const l of g.out.trim().split('\n').filter(Boolean)) {
  const m = l.match(/^(.*?):(\d+):\s*(?:const )?.*?const (\w+) *= *'([0-9a-f]+)'/) ||
            l.match(/^(.*?):(\d+):.*?const (\w+) *= *'([0-9a-f]+)'/);
  if (m) rows.push({ file: m[1], line: Number(m[2]), name: m[3], sha: m[4] });
  else line(`UNPARSED: ${l}`);
}

rule('Per name: the sha(s) it is pinned to, and in how many files');
const byName = new Map();
for (const r of rows) {
  if (!byName.has(r.name)) byName.set(r.name, new Set());
  byName.get(r.name).add(r.sha);
}
for (const n of NAMES) {
  const shas = byName.get(n);
  const files = rows.filter(r => r.name === n);
  line(`${n.padEnd(17)} ${shas ? [...shas].join(', ') : 'NOT FOUND IN TREE'}   (${files.length} site(s): ${files.map(f => f.file.replace('scripts/probe-', '').slice(0, 28)).join(' | ')})`);
}

rule('Distinct sha VALUES across the nine names');
const distinct = [...new Set(rows.map(r => r.sha))].sort();
line(`names found in tree ........ ${byName.size} of ${NAMES.length}`);
line(`pin SITES (const lines) .... ${rows.length}`);
line(`DISTINCT sha values ........ ${distinct.length}`);
for (const s of distinct) {
  const names = [...new Set(rows.filter(r => r.sha === s).map(r => r.name))];
  const alive = git(['cat-file', '-e', `${s}^{commit}`]).ok;
  line(`  ${s.padEnd(42)} ${alive ? 'ALIVE' : 'dead '}  name(s): ${names.join(', ')}  sites: ${rows.filter(r => r.sha === s).length}`);
}
line();
line('Reading: a sha carried by one name at five sites is shared across PROBES, not across NAMES.');
line('The thread\'s phrase "8 distinct SHA values ... (some shared)" is the figure this tests.');

rule('The two shas the 12-28 table shows as `—`');
for (const s of ['596dd9a2a2', '1059b23c']) {
  const alive = git(['cat-file', '-e', `${s}^{commit}`]).ok;
  line(`${s.padEnd(12)} ${alive ? 'ALIVE' : 'dead'}  (named in the 12-27 memo for PRE_REPAIR / PRE_CURE_REV respectively)`);
}

rule('Summary');
line(`Distinct dead sha values measured off the live tree: ${distinct.filter(s => !git(['cat-file', '-e', `${s}^{commit}`]).ok).length}`);
line(`Distinct sha values total: ${distinct.length}`);
