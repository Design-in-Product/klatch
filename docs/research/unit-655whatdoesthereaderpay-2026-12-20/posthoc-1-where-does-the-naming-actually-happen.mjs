/**
 * unit-655 POST-HOC 1 — two things the registered drive exposed, neither of them registered.
 *
 * NOT REGISTERED. Committed before it runs. Reported BESIDE the registered figures, never
 * substituted for them. The registered headline stands as published in RESULTS.md §2.
 *
 * (A) MY P3 CELL CREDITED A LINE THAT IS NOT IN THE GUARD.
 *     P3 came out REFUTED — the four facts ARE named in the text printed before `process.exit(6)`.
 *     But my printed-text reader took a +/-2 window around line 91 and so absorbed line 90, which is
 *     NOT part of the guard: it is an unconditional `out(...)` that runs on EVERY drive, hit or
 *     refusal. The verdict survives (whenever that arm refuses, the line above has already said
 *     which of the four did not match) but the mechanism as my cell words it — "the guard prints" —
 *     is FALSE. Same shape as the closed-predicate-absorbs-a-foreign-anchor class. This post-hoc
 *     establishes which line does the work by testing the guard's own block ALONE.
 *
 * (B) HIS §3 MAKES TWO CLAIMS AND ONLY ONE OF THEM IS REFUTED.
 *     Claim A: a gate fused over N facts cannot say WHICH fact failed.
 *     Claim B: it "cannot tell 'the document does not state it' from 'it states it and I cannot
 *              parse it'".
 *     A and B are different. This cell grades them separately, because P3 as registered conflated
 *     them and a single REFUTED over both would overclaim against him.
 *
 * (C) IS P2's `0 of 6` A W ARTEFACT?
 *     P2 is registered at W=20 and came out 0 of 6. extract-the-key.mjs has two fact-naming sites
 *     9 lines apart, so it is one cluster at W=20 and two at W<9. The registered figure is not
 *     wrong, but a 0 that moves at a nearby W is worth printing beside it.
 *
 * Usage:  node posthoc-1-where-does-the-naming-actually-happen.mjs
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const RD = join(ROOT, 'docs/research');
const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(100)); out(t); out('='.repeat(100)); };

const SUBJECT = 'unit-650thearityisclosed-2026-12-19/derive-the-map.mjs';
const GUARD_LINE = 91;
const HIS_SIX = [
  'unit-645theexportedkey-2026-12-18/extract-the-key.mjs',
  'unit-645theexportedkey-2026-12-18/posthoc-1-is-the-thirteen-reproducible.mjs',
  'unit-645theexportedkey-2026-12-18/posthoc-2-whose-count-is-off-by-one.mjs',
  'unit-650thearityisclosed-2026-12-19/derive-the-map.mjs',
  'unit-652whichgaterefuses-2026-12-19/arm-whichgaterefuses.mjs',
  'unit-652whichgaterefuses-2026-12-19/posthoc-1-the-row-key-had-no-known-positive.mjs',
];

const lines = readFileSync(join(RD, SUBJECT), 'utf8').split('\n');
const L = (n) => lines[n - 1];

// ---------------------------------------------------------------- (A) which line does the naming
rule('(A) WHICH LINE NAMES THE FAILING FACT — the guard alone, vs the guard plus the line above');
const guardOnly = L(GUARD_LINE);
const above = L(GUARD_LINE - 1);
out(`  :${GUARD_LINE - 1}  ${above}`);
out(`  :${GUARD_LINE}  ${guardOnly}`);
out();
const IDENTS = ['mPair', 'mZero', 'mTwo', 'mCarry'];
const namedIn = (s) => IDENTS.filter((x) => new RegExp(`\\b${x}\\b`).test(s));
out(`  facts named INSIDE the guard's own line      : ${namedIn(guardOnly).length} [${namedIn(guardOnly).join(', ')}]`);
out(`  facts named in the guard's PRINTED string    : ${namedIn((guardOnly.match(/console\.(?:error|log)\(([^;]*)\)/) || [, ''])[1]).length}`);
out(`  facts named on the line ABOVE the guard      : ${namedIn(above).length} [${namedIn(above).join(', ')}]`);
out();
const aboveIsConditional = /^\s*(if|\}|else)\b/.test(above) || /\bif\s*\(/.test(above);
out(`  is the line above inside a conditional?      : ${aboveIsConditional ? 'YES' : 'NO — it runs on every drive'}`);
out(`  does the line above print?                   : ${/\bout\(|console\.(log|error)\(/.test(above) ? 'YES' : 'NO'}`);
out();
out('  CORRECTION TO MY OWN P3 CELL:');
out(`    The guard at :${GUARD_LINE} tests four facts and its printed string names ZERO of them —`);
out('    "a registered key over S1 did not match". The naming is done by an UNCONDITIONAL diagnostic');
out(`    at :${GUARD_LINE - 1}, which is not part of the guard and prints on every drive including the`);
out('    successful ones. My P3 reader took a +/-2 window and credited it to the guard.');
out();
out('    THE VERDICT STANDS AND THE REASON DOES NOT: whenever this arm refuses at exit 6, the');
out('    operator HAS been told which of the four did not match, one line earlier. So the');
out('    author-cost half of his trade does not bite on his own file. But it does not bite because');
out('    he fused the guard well — it fails to bite because he printed a per-fact breakdown BESIDE');
out('    a fused guard. Those are different designs and my registered cell could not tell them apart.');

// ---------------------------------------------------------------- (B) his two claims, separately
rule('(B) HIS §3 CLAIM A vs CLAIM B — graded separately, because P3 conflated them');
const printedByAbove = (above.match(/`([^`]*)`/) || [, ''])[1];
out(`  the text the diagnostic prints (template):`);
out(`      ${printedByAbove}`);
out();
const perFactTokens = (printedByAbove.match(/\$\{\s*(\w+)\s*\?/g) || []).map((s) => s.replace(/[${?\s]/g, ''));
out(`  CLAIM A — "cannot say WHICH fact failed"`);
out(`      per-fact ternaries in the printed template : ${perFactTokens.length} [${perFactTokens.join(', ')}]`);
const claimA = perFactTokens.length >= 2;
out(`      VERDICT : ${claimA ? 'REFUTED — the breakdown names each fact separately' : 'STANDS'}`);
out();
const branches = [...new Set((printedByAbove.match(/\?\s*'([^']*)'\s*:\s*'([^']*)'/g) || []))];
out(`  CLAIM B — "cannot tell 'does not state it' from 'states it and I cannot parse it'"`);
for (const b of branches) out(`      branch literals : ${b}`);
const distinct = new Set();
for (const m of printedByAbove.matchAll(/\?\s*'([^']*)'\s*:\s*'([^']*)'/g)) { distinct.add(m[1]); distinct.add(m[2]); }
out(`      distinct outcome words printed : ${distinct.size} [${[...distinct].join(', ')}]`);
const claimB = distinct.size <= 2;
out(`      VERDICT : ${claimB
  ? 'STANDS — the breakdown has exactly two outcome words, so an absent fact and an unparseable one\n'
    + '                both print the SAME word. He is right about this half and I am not refuting it.'
  : 'REFUTED — more than two outcome words, so absence and unparseability are distinguished'}`);
out();
out(`  NET: of his §3's two claims, ${claimA ? 'A is refuted' : 'A stands'} and ${claimB ? 'B stands' : 'B is refuted'}.`);
out('  My registered P3 was keyed on A alone while its prose spoke as if it covered both. Reported.');

// ---------------------------------------------------------------- (C) P2 W-sensitivity
rule('(C) IS P2\'s `0 of 6` A W ARTEFACT? — his six, fact-naming sites, every W');
function factNamingLines(src) {
  const ls = src.split('\n');
  const ids = new Set();
  for (const l of ls) {
    const m = l.match(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*[^=]*?\.(?:match|indexOf)\(/);
    if (m) ids.add(m[1]);
  }
  const hits = [];
  for (let i = 0; i < ls.length; i++) {
    if (!/process\.exit\(|throw /.test(ls[i])) continue;
    const ctx = ls.slice(Math.max(0, i - 2), i + 1).join(' ');
    if ([...ids].some((x) => new RegExp(`\\b${x}\\b`).test(ctx))) hits.push(i + 1);
  }
  return hits;
}
function nClusters(sites, w) {
  if (!sites.length) return 0;
  const s = [...sites].sort((a, b) => a - b);
  let n = 1;
  for (let i = 1; i < s.length; i++) if (s[i] - s[i - 1] > w) n++;
  return n;
}
const siteMap = new Map();
for (const p of HIS_SIX) siteMap.set(p, factNamingLines(readFileSync(join(RD, p), 'utf8')));
out('  fact-naming site lines per member:');
for (const p of HIS_SIX) out(`      [${siteMap.get(p).join(', ').padEnd(10)}]  ${p}`);
out();
out('  members with >=2 clusters, by W:');
for (const w of [0, 2, 5, 8, 9, 10, 20, 50, Infinity]) {
  const n = HIS_SIX.filter((p) => nClusters(siteMap.get(p), w) >= 2);
  out(`      W=${String(w === Infinity ? 'INF' : w).padStart(3)}  ${n.length} of 6  ${n.map((p) => p.split('/').pop()).join(', ')}`);
}
out();
out('  READING: the registered 0 of 6 at W=20 is not a knife-edge — it holds from W=9 upward, and the');
out('  single member that ever splits is extract-the-key.mjs (mine), whose two sites are 9 lines');
out('  apart. The name I registered beside P2 was therefore RIGHT about which file would split and');
out('  WRONG that any file splits at the registered W. My P2 predicate let the naming clause be');
out('  satisfied VACUOUSLY by a count of 0 — `n === 0 || n[0] === NAMED` is true when nothing splits,');
out('  so the clause I most wanted tested is the one the result could not test. Declared, not re-keyed.');
