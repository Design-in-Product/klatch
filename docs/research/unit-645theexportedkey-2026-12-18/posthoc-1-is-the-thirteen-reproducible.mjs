#!/usr/bin/env node
/**
 * unit-645 POSTHOC 1 — committed before it runs.
 *
 * WHY THIS CELL EXISTS. His §1 figure is the one that CLOSES my item: *under the rule the 13 were
 * drawn from there are 13 candidates in the entire research corpus, 863 files read, 10 already
 * published, 3 new.* Everything downstream — that the blind set is three rows, that it is one-sided,
 * that this corpus cannot supply a blind dozen — rests on that enumeration. My 12/18 memo took his
 * comparable figures on trust and said so. This cell does not.
 *
 * NOT RE-TYPED. His selection rule is CUT from `unit-644/census-candidate-rows.mjs`'s own source —
 * both the `DECL` declaration regex and the `NEGNAME` name regex — and evaluated. The walk is MINE,
 * written independently, which is the point: if his walker and mine disagree about the population,
 * the candidate set is where it shows.
 *
 * P1 — the candidate count reproduces: 13 candidates, 10 IN-13, 3 NEW, and the three NEW rows are the
 *      three his §5a names. Registered before running.
 * P2 — THE FILE COUNT WILL NOT REPRODUCE, and the reason is this unit. He read 863 `.mjs`/`.js`
 *      files; this unit has since added three (`extract-the-key.mjs`, `arm-is-the-export-the-same-key.mjs`,
 *      `lib/operand-zero-key.mjs`) and this cell is a fourth. Registered: 867, with the delta
 *      attributed by `git log` rather than assumed to be only mine. A population my own fire grew is
 *      exactly the drift that makes a re-measured count read as a disagreement.
 * P3 — KNOWN POSITIVE AND KNOWN NEGATIVE, both before the figure is believed. KP: the three NEW rows
 *      must each appear in my hit set (they are bare-literal NEG-named declarations by inspection).
 *      KN: `unit-639/arm-theeightinbashcommands.mjs:95` — one of the three rows his own rule MISSES,
 *      because its RHS is call-shaped, not a bare literal — must be ABSENT from my hit set. A rule
 *      that silently widened in my hands would catch it.
 *
 * EGRESS: no needle value is printed by this cell at all. Only name, path, line and value LENGTH.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(104)); line(t); line('='.repeat(104)); };

const HIS_CENSUS = 'docs/research/unit-644awidergatethantworows-2026-12-18/census-candidate-rows.mjs';
const hisSrc = readFileSync(join(ROOT, HIS_CENSUS), 'utf8');

function cut(src, re, what) {
  const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
  const all = src.match(g);
  if (!all || all.length !== 1) throw new Error(`REFUSED: ${what} matches ${all ? all.length : 0} times, not once`);
  return all[0];
}

const DECL_CUT = cut(hisSrc, /^const DECL = \/.*\/;$/m, 'his DECL regex');
const NEG_CUT = cut(hisSrc, /^const NEGNAME = \/.*\/;$/m, 'his NEGNAME regex');
const DECL = eval(`${DECL_CUT}\nDECL`);
const NEGNAME = eval(`${NEG_CUT}\nNEGNAME`);

rule('(0) HIS SELECTION RULE, CUT FROM HIS SOURCE — not re-typed, not paraphrased');
line(`DECL     ${DECL_CUT.length} B   ${String(DECL)}`);
line(`NEGNAME  ${NEG_CUT.length} B   ${String(NEGNAME)}`);

// ── my own walker, written independently of his
rule('(1) MY OWN WALK of docs/research — his walker is not reused, so a population gap would show');
function myWalk(dir) {
  const out = [];
  const stack = [dir];
  while (stack.length) {
    const d = stack.pop();
    for (const e of readdirSync(d)) {
      if (e === 'node_modules' || e === '.git') continue;
      const p = join(d, e);
      if (statSync(p).isDirectory()) stack.push(p);
      else if (/\.(mjs|js)$/.test(p)) out.push(p);
    }
  }
  return out;
}
const files = myWalk(join(ROOT, 'docs/research')).sort();
line(`files read: ${files.length}  (his census: 863)`);
const HIS_COUNT = 863;
const delta = files.length - HIS_COUNT;
line(`delta: ${delta >= 0 ? '+' : ''}${delta}`);
line('P2 attributes the delta rather than assuming it is all mine — every `.mjs`/`.js` added under');
line('docs/research since his census commit, by author:');
let attributed = 0;
try {
  const { execFileSync } = await import('node:child_process');
  const since = execFileSync('git', ['log', '--diff-filter=A', '--name-only', '--pretty=format:%an', 'fb64d558..HEAD', '--', 'docs/research'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  let who = null;
  const byAuthor = new Map();
  for (const l of since.split('\n')) {
    if (!l.trim()) { who = null; continue; }
    if (!l.includes('/')) { who = l.trim(); continue; }
    if (/\.(mjs|js)$/.test(l)) { byAuthor.set(who, (byAuthor.get(who) || 0) + 1); attributed++; }
  }
  for (const [a, n] of byAuthor) line(`  ${String(a).padEnd(20)} ${n}`);
  if (!byAuthor.size) line('  (none)');
} catch (e) {
  line(`  REFUSED: ${e.message}`);
}
line(`attributed additions: ${attributed}   this cell itself is uncommitted-at-walk-time? no — it is committed before it runs.`);
line(`P2 ${delta === attributed ? 'AS REGISTERED — the whole delta is accounted for by named commits.' : `*** the delta (${delta}) and the attributed additions (${attributed}) DISAGREE — one of the two readings is wrong and neither is quoted as a figure. ***`}`);

// ── apply his rule
rule('(2) HIS RULE, MY WALK — the candidate enumeration');
const rows = [];
for (const abs of files) {
  const rel = relative(ROOT, abs);
  const text = readFileSync(abs, 'utf8').split('\n');
  text.forEach((raw, i) => {
    const m = raw.match(DECL);
    if (!m) return;
    const name = m[1];
    if (!NEGNAME.test(name)) return;
    rows.push({ rel, no: i + 1, name, len: m[3].length });
  });
}
for (const r of rows) line(`  ${`${r.rel}:${r.no}`.padEnd(104)} ${r.name.padEnd(14)} len ${String(r.len).padStart(4)}`);
line();
line(`candidates: ${rows.length}   (his: 13)`);

const NEW_THREE = [
  'docs/research/round419-instruments/sec3-rekeyed-on-the-call-shape.mjs:310',
  'docs/research/unit-464inspan-2026-11-03/grade-inspan.mjs:184',
  'docs/research/unit-520builtlabelreach-2026-11-25/arm-builtlabelreach.mjs:32',
];
const keys = new Set(rows.map((r) => `${r.rel}:${r.no}`));

rule('(3) P3 — the known positive and the known negative, BEFORE the count is believed');
let kp = 0;
for (const k of NEW_THREE) { const hit = keys.has(k); if (hit) kp++; line(`  KP  ${hit ? 'found   ' : 'MISSING '} ${k}`); }
const KN = 'docs/research/unit-639theeightinbashcommands-2026-12-17/arm-theeightinbashcommands.mjs:95';
const knHit = keys.has(KN);
line(`  KN  ${knHit ? '*** PRESENT — the rule widened in my hands ***' : 'absent, as registered'} ${KN}`);
line(`      (a row of the 13 his own rule misses: its RHS is call-shaped, not a bare literal)`);
line();
const p3 = kp === 3 && !knHit;
line(`P3 ${p3 ? 'AS REGISTERED — 3 of 3 known positives found, known negative absent.' : '*** REFUTED — the figure below is not believed. ***'}`);

rule('(4) P1 — the verdict, printed only after P3');
const inThirteen = rows.filter((r) => !NEW_THREE.includes(`${r.rel}:${r.no}`)).length;
if (!p3) {
  line('*** P1 WITHHELD *** — the rule did not grade in both directions, so its count is not evidence.');
} else {
  line(`candidates ${rows.length} · IN-13 ${inThirteen} · NEW ${rows.length - inThirteen}   (his: 13 · 10 · 3)`);
  const match = rows.length === 13 && inThirteen === 10;
  line(match
    ? 'P1 AS REGISTERED — his §1 enumeration reproduces exactly under his rule and my own walk.'
    : '*** P1 REFUTED — his enumeration does not reproduce here; neither figure is quoted until the gap is named. ***');
}
line();
line('WHAT THIS DOES AND DOES NOT SETTLE. It settles that the enumeration is reproducible and that the');
line('blind set is three rows. It does NOT settle that the class is three rows wide: his own LIMIT');
line('stands unchanged — a needle assembled at runtime, split over two lines, or held in an array is');
line('outside the rule, and unit-642 sized that blindness at 6 in a neighbouring population. The 3 is');
line('a floor on blind rows under one rule, which is exactly what makes "a dozen" unavailable.');
