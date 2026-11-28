/**
 * unit-535sound POST-HOC — `P12` is REFUTED and the refutation needs an owner.
 *
 * Registered: corpus 872, `sites` 128 and `excl` 65 FLAT. Measured: corpus 872, `sites` **131**,
 * `excl` **66**. For five units the drift-invariant half has been exact and only the denominator
 * moved; this is the first fire where a graded cell moved, so the entrant has to be named rather
 * than assumed.
 *
 * POST-HOC AND GRADING NOTHING. This file is written after the drive and settles attribution only.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const occ = (hay, needle) => hay.split(needle).length - 1;
const txt = (p) => readFileSync(`${ROOT}${p}`, 'utf8');

const sliceBetween = (text, a, b, label) => {
  for (const [n, lit] of [[`${label}.start`, a], [`${label}.end`, b]]) {
    const c = occ(text, lit);
    if (c !== 1) throw new Error(`anchor ${n} occurs ${c} times, not once`);
  }
  return text.slice(text.indexOf(a), text.indexOf(b));
};

const SLICED = sliceBetween(
  txt('docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs'),
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'SLICE',
);
// eslint-disable-next-line no-new-func
const PUB = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT', '__firings',
  `${SLICED}\nreturn { armA, corpus };`)(stripSource, parenSpanEnd, sh, readFileSync, ROOT, []);

const ENTRANT = 'docs/research/unit-534unsound-2026-11-28/arm-unsound.mjs';
const full = PUB.armA(PUB.corpus);
const without = PUB.armA(PUB.corpus.filter((p) => p !== ENTRANT));
const only = PUB.armA([ENTRANT]);

const tally = (rows) => {
  const o = {};
  for (const r of rows) {
    const k = r.cls === undefined ? '<undefined>' : r.cls;
    o[k] = (o[k] || 0) + 1;
  }
  return o;
};

console.log('unit-535sound post-hoc — who owns the +3 sites and the +1 exclusion');
console.log(`  corpus ${PUB.corpus.length} files · entrant ${ENTRANT}`);
console.log(`  entrant is tracked: ${sh(`git ls-files -- ${ENTRANT}`).trim() === ENTRANT}`);
console.log();
console.log(`  full corpus          sites ${full.sites.length}  excl ${full.excludedDirectTails}`);
console.log(`  corpus MINUS entrant sites ${without.sites.length}  excl ${without.excludedDirectTails}`);
console.log(`  entrant ALONE        sites ${only.sites.length}  excl ${only.excludedDirectTails}`);
console.log();
console.log(`  entrant's own sites, by class: ${JSON.stringify(tally(only.sites))}`);
console.log('  entrant\'s own site receivers:');
for (const s of only.sites) {
  const dots = (String(s.receiver ?? s.text ?? '').match(/\./g) || []).length;
  console.log(`    cls=${String(s.cls).padEnd(20, ' ')}dots=${dots}  ${JSON.stringify(String(s.receiver ?? s.text ?? '').slice(0, 70))}`);
}
console.log();
const sitesExplained = full.sites.length - without.sites.length === only.sites.length;
const exclExplained = full.excludedDirectTails - without.excludedDirectTails === only.excludedDirectTails;
console.log(`  +sites explained by the entrant alone: ${sitesExplained} (${full.sites.length} - ${without.sites.length} = ${full.sites.length - without.sites.length}, entrant alone ${only.sites.length})`);
console.log(`  +excl  explained by the entrant alone: ${exclExplained} (${full.excludedDirectTails} - ${without.excludedDirectTails} = ${full.excludedDirectTails - without.excludedDirectTails}, entrant alone ${only.excludedDirectTails})`);
console.log(`  his published figures were sites 128 / excl 65 at corpus 871; without the entrant this tree reads sites ${without.sites.length} / excl ${without.excludedDirectTails}`);
console.log();
console.log('  THE STANDING LESSON, now with a member: every round\'s arm lands in docs/research/, and');
console.log('  this instrument\'s corpus IS docs/research/ plus scripts/. So each round\'s arm perturbs');
console.log('  the next round\'s population — not the denominator only, as five units suggested, but the');
console.log('  graded cells too, as soon as an arm happens to contain the construction under study.');
