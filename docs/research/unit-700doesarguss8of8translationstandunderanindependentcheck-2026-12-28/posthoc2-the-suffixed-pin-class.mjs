#!/usr/bin/env node
// unit-700 post-hoc 2 — written after post-hoc 1, and it convicts post-hoc 1's own key.
//
// Post-hoc 1 keyed on `const <NAME> = '<hex>'` for the nine names the thread enumerates. That key
// is blind to a pin written as a REVISION EXPRESSION rather than a bare sha — `'<sha>~1'`, `'<sha>^'`
// — because the closing quote does not follow the hex. `scripts/probe-round259-...mts:132` carries
// exactly that (`const PRE_MOVE_TREE = '27c5cac3~1'`), and it is a TENTH pin name in the same
// population, on the same dead base sha as `R259_COMMIT`, invisible to both post-hoc 1 and (as far
// as either memo in the thread shows) to the thread's own enumeration.
//
// This arm measures the class: every suffixed revision-expression pin in scripts/ and
// docs/research/, with the liveness of the BASE sha and of the EXPRESSION reported separately,
// because those are two different failures.

import { execFileSync } from 'node:child_process';

const REPO = '/Users/xian/Development/klatch-worktrees/theseus';
function git(args) {
  try { return { ok: true, out: execFileSync('git', ['-C', REPO, ...args], { encoding: 'utf8', maxBuffer: 1 << 26 }) }; }
  catch (e) { return { ok: false, out: String(e.stdout ?? '') + String(e.stderr ?? ''), code: e.status }; }
}
const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(78)); line(t); line('='.repeat(78)); };

rule('post-hoc 2 run stamp');
line(execFileSync('date', { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim());
line(`HEAD: ${git(['rev-parse', 'HEAD']).out.trim()}`);

rule('Control — the widened key must find the bare pins post-hoc 1 found');
// If the widened key cannot see a BARE pin, it is a different key, not a wider one, and the
// comparison below is between two populations rather than two readings of one.
const bare = git(['grep', '-nE', `= *'[0-9a-f]{7,40}'`, '--', 'scripts/']);
const bareN = bare.out.trim() ? bare.out.trim().split('\n').length : 0;
line(`bare-sha pin sites in scripts/ (post-hoc 1's key, re-run here): ${bareN}`);
line(`post-hoc 1 reported 13 for the nine NAMED constants; this count is unnamed-and-all, so it is`);
line(`an upper bound on that figure, not the same figure. Printed so the two are not confused.`);

rule('The suffixed-pin class: `= \'<hex>(~n|^n)+\'`');
const SCOPES = ['scripts/', 'docs/research/'];
const g = git(['grep', '-nE', `= *'[0-9a-f]{7,40}([~^][0-9]*)+'`, '--', ...SCOPES]);
const hits = g.out.trim() ? g.out.trim().split('\n') : [];
line(`sites: ${hits.length}`);
line();
line('file:line                                                    name           expression      base      base?   expr?');
for (const h of hits) {
  const m = h.match(/^(.*?):(\d+):.*?const (\w+) *= *'([0-9a-f]{7,40})(([~^][0-9]*)+)'/);
  if (!m) { line(`UNPARSED: ${h}`); continue; }
  const [, file, ln, name, base, suffix] = m;
  const expr = base + suffix;
  const baseAlive = git(['cat-file', '-e', `${base}^{commit}`]).ok;
  const exprAlive = git(['cat-file', '-e', `${expr}^{commit}`]).ok;
  line(`${(file + ':' + ln).padEnd(60)} ${name.padEnd(14)} ${expr.padEnd(15)} ${base.padEnd(9)} ${(baseAlive ? 'ALIVE' : 'dead').padEnd(7)} ${exprAlive ? 'ALIVE' : 'dead'}`);
}

rule('Does the tenth name share a base with one the thread already translated?');
const THREAD = { R256_COMMIT: '6465346a', R259_COMMIT: '27c5cac3', PRE_REPAIR: '596dd9a2a2',
  PRE_CURE_REV: '1059b23c', PRE_MOVE_COMMIT: '8cbd7ea5', REC_REV: '72886c0b',
  KP_REV: 'e501d6af78199be22c0972a08ee2cc9c1e0582ec',
  CURE_REV: '3489290f5887f32f3a7a6e289f1ad92dcbf23106',
  BASELINE_REV: '467b8209052394096ea59679e735f2937992c64a' };
for (const h of hits) {
  const m = h.match(/^(.*?):(\d+):.*?const (\w+) *= *'([0-9a-f]{7,40})(([~^][0-9]*)+)'/);
  if (!m) continue;
  const [, file, ln, name, base] = m;
  const shared = Object.entries(THREAD).filter(([, s]) => s.startsWith(base) || base.startsWith(s));
  line(`${name} (${file}:${ln}) base ${base} -> ${shared.length ? `SHARES a base with ${shared.map(([n]) => n).join(', ')}` : 'no thread name shares this base'}`);
}

rule('Scope note, stated rather than implied');
line('This key reads `const <NAME> = \'<expr>\'` only. A revision expression built at runtime');
line('(`${SHA}~1`, `SHA + "^"`, an array member, an argv default) is NOT in this population and');
line('this arm says nothing about how many of those exist. The figure above is a FLOOR on the');
line('suffixed-pin class, never a census of it.');
