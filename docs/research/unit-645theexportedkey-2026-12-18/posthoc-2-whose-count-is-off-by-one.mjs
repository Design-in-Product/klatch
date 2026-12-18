#!/usr/bin/env node
/**
 * unit-645 POSTHOC 2 — committed before it runs.
 *
 * WHY THIS CELL EXISTS. Posthoc 1's P2 was registered at 867 files and measured 869, and its own
 * guard then flagged a disagreement between the delta (+6 against his 863) and the additions `git log`
 * attributes (7). The guard did exactly what it was for — it refused to quote either number — and
 * leaving it there would be the "exit 0 with no summary line" failure one step up: a flagged
 * disagreement nobody resolved.
 *
 * P1 — THE ARITHMETIC CLOSES, and it closes against HIS count, not against my attribution. Registered
 *      before running: the tracked `.mjs`/`.js` population under `docs/research` is 862 at his census
 *      commit `fb64d558` and 869 at HEAD, with 7 additions and 0 deletions in between — so his printed
 *      863 is ONE ABOVE the committed tree his census was committed into, and my 869 is exactly
 *      862 + 7.
 * P2 — MY OWN REGISTERED 867 WAS WRONG, and this cell says so rather than re-deriving it quietly: I
 *      predicted "863 + 3 of mine", having miscounted my own unit's additions (four `.mjs`, not
 *      three, because `lib/operand-zero-key.mjs` is one and posthoc 1 itself is another). Registered
 *      as refuted against me.
 * P3 — THE OFF-BY-ONE MOVES NOTHING IN HIS §1. Registered: re-running his rule over the population
 *      WITHOUT the seven post-census additions still yields 13 candidates, and the single likeliest
 *      identity of his extra file — `census-2-how-wide-can-the-gate-get.mjs`, authored before his
 *      census-1 was driven and committed alongside census-1's capture — declares its NEG-spelled name
 *      as a REGEX literal, which his own `DECL` (bare string literal only) cannot match.
 *
 * WHAT THIS CELL REFUSES TO DO. It does not name the extra file as a finding. Worktree mtimes here are
 * checkout times written by the wrapper, not his authoring times, so the repo alone cannot say WHICH
 * uncommitted file his walk counted. The arithmetic is reported; the identity is reported as the
 * likeliest reading, labelled as such, and the general shape — an instrument counting a sibling
 * written-but-not-yet-committed beside it — is the part that is certain.
 */

import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, relative } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(104)); line(t); line('='.repeat(104)); };
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 24, stdio: ['ignore', 'pipe', 'pipe'] });
const isCode = (f) => /\.(mjs|js)$/.test(f);

const CENSUS_COMMIT = 'fb64d558';
const HIS_PRINTED = 863;

rule('(1) P1 — the tracked population at his census commit and at HEAD, and every change between');
const atCensus = git('ls-tree', '-r', '--name-only', CENSUS_COMMIT, 'docs/research').split('\n').filter(isCode);
const atHead = git('ls-files', 'docs/research').split('\n').filter(isCode);
const added = git('log', '--diff-filter=A', '--name-only', '--pretty=format:', `${CENSUS_COMMIT}..HEAD`, '--', 'docs/research').split('\n').filter(isCode);
const removed = git('log', '--diff-filter=DR', '--name-only', '--pretty=format:', `${CENSUS_COMMIT}..HEAD`, '--', 'docs/research').split('\n').filter(isCode);
line(`tracked .mjs/.js under docs/research at ${CENSUS_COMMIT} : ${atCensus.length}`);
line(`tracked .mjs/.js under docs/research at HEAD        : ${atHead.length}`);
line(`added in between   : ${added.length}`);
line(`deleted/renamed    : ${removed.length}`);
line(`his census printed : ${HIS_PRINTED}`);
line();
const closes = atCensus.length + added.length - removed.length === atHead.length;
line(`862 + 7 − 0 = HEAD?  ${atCensus.length} + ${added.length} − ${removed.length} = ${atCensus.length + added.length - removed.length} vs ${atHead.length}  ${closes ? 'CLOSES' : '*** DOES NOT CLOSE ***'}`);
line(`his printed count − the committed tree he was committed into: ${HIS_PRINTED} − ${atCensus.length} = ${HIS_PRINTED - atCensus.length}`);
line(`P1 ${closes && HIS_PRINTED - atCensus.length === 1
  ? 'AS REGISTERED — the arithmetic closes, and his 863 is exactly one above the committed tree.'
  : '*** NOT AS REGISTERED — see the two lines above before quoting any of these numbers. ***'}`);
line();
line('The seven additions, by author, so the delta is attributed rather than assumed to be mine:');
const byAuthor = new Map();
for (const f of added) {
  const who = git('log', '--diff-filter=A', '--pretty=format:%an', '-1', '--', f).trim();
  byAuthor.set(who, (byAuthor.get(who) || 0) + 1);
  line(`  ${who.padEnd(20)} ${relative('docs/research', f)}`);
}
line();
for (const [a, n] of byAuthor) line(`  ${a.padEnd(20)} ${n}`);

rule('(2) P2 — my own registered 867, reported as refuted against me');
line(`posthoc 1 registered: 867 (= his 863 + "three of mine")`);
line(`posthoc 1 measured:   869`);
line(`my unit's own .mjs additions: ${added.filter((f) => f.includes('unit-645') || f.endsWith('lib/operand-zero-key.mjs')).length}, not 3 —`);
for (const f of added.filter((f) => f.includes('unit-645') || f.endsWith('lib/operand-zero-key.mjs'))) line(`  ${relative('docs/research', f)}`);
line('P2 AS REGISTERED — the registered number was wrong, in the direction of under-counting my own');
line('unit, and the cell that printed it flagged the disagreement instead of publishing either figure.');

rule('(3) P3 — does the off-by-one move his 13? Re-run his rule with the seven additions EXCLUDED');
const hisSrc = readFileSync(join(ROOT, 'docs/research/unit-644awidergatethantworows-2026-12-18/census-candidate-rows.mjs'), 'utf8');
function cut(src, re, what) {
  const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
  const all = src.match(g);
  if (!all || all.length !== 1) throw new Error(`REFUSED: ${what} matches ${all ? all.length : 0} times, not once`);
  return all[0];
}
const DECL = eval(cut(hisSrc, /^const DECL = \/.*\/;$/m, 'his DECL') + '\nDECL');
const NEGNAME = eval(cut(hisSrc, /^const NEGNAME = \/.*\/;$/m, 'his NEGNAME') + '\nNEGNAME');
const addedSet = new Set(added);
let hits = 0, hitsExcl = 0;
for (const f of atHead) {
  const text = readFileSync(join(ROOT, f), 'utf8').split('\n');
  for (const raw of text) {
    const m = raw.match(DECL);
    if (!m || !NEGNAME.test(m[1])) continue;
    hits++;
    if (!addedSet.has(f)) hitsExcl++;
  }
}
line(`candidates over all ${atHead.length} files            : ${hits}`);
line(`candidates excluding the ${added.length} post-census additions : ${hitsExcl}`);
line(`his figure                                   : 13`);
line();
const CENSUS2 = 'docs/research/unit-644awidergatethantworows-2026-12-18/census-2-how-wide-can-the-gate-get.mjs';
const c2 = readFileSync(join(ROOT, CENSUS2), 'utf8');
const negDecls = c2.split('\n').map((r, i) => [i + 1, r]).filter(([, r]) => /^\s*(?:const|let|var)\s+[A-Za-z_$][A-Za-z0-9_$]*\s*=/.test(r) && /(NEG|Neg)/.test(r.split('=')[0]));
line('the likeliest identity of his extra file, and why it cannot move the 13 either way:');
for (const [no, r] of negDecls) line(`  census-2:${no}  ${r.trim().slice(0, 88)}`);
line(`  matched by his own DECL (bare string literal only)? ${negDecls.some(([, r]) => DECL.test(r)) ? 'YES — this reading is wrong' : 'NO — a regex literal, outside his rule'}`);
line();
line(`P3 ${hits === 13 && hitsExcl === 13 && !negDecls.some(([, r]) => DECL.test(r))
  ? 'AS REGISTERED — 13 with the additions and 13 without them; the off-by-one moves nothing in his §1.'
  : '*** NOT AS REGISTERED — read the three counts above. ***'}`);

rule('SUMMARY');
line('His §1 enumeration reproduces (posthoc 1, P1: 13 · 10 · 3 under his rule and my own walk). His');
line('file count is one above the committed tree at his census commit, which is the signature of an');
line('instrument counting a sibling written-but-not-yet-committed beside it. It changes no candidate,');
line('no class and no conclusion of his — and it is reported because a reader re-driving his census');
line('from a clean checkout will measure 862 + their own additions and should not have to wonder.');
