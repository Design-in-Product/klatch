/**
 * POST-HOC, labelled as one, committed before it ran. Not a registered expectation.
 *
 * `addendum-grain-reach-and-quoting.mjs` checked the one-hop member list in ONE direction only:
 * 83 driver paths named in Theseus's `POSTHOC2.out`, 0 of which my reader rejects. That forces set
 * equality only if every one of his 83 is in my population AND distinct — a filter
 * (`DRIVERS.includes(p)`) sat in front of the comparison and could have silently dropped a name
 * ([[feedback_a_conjunct_a_filter_makes_true_cannot_be_rekeyed_red]]).
 *
 * This closes the other direction: members of mine that his capture does NOT name, plus the count
 * of his names that my population filter excluded. Both must be 0 for the lists to be identical.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const say = (s) => { console.log(s); };
const T616 = 'docs/research/unit-616censusgrain-2026-12-13';

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);

// Same readers as the addendum, sliced from the published census for the write key.
const driverText = readFileSync(`${ROOT}docs/research/census-capture-publishes-success-only-2026-12-13/census-publish-success-only.mjs`, 'utf8');
const SRC_WRITE = driverText.match(/const K_WRITE = \/(.*)\/;/)[1];
if (SRC_WRITE !== String.raw`writeFileSync\([^)]*captures`) throw new Error('VOID: write key text moved');
const K_WRITE = new RegExp(SRC_WRITE);

function writeCallArgs(text) {
  const out = []; const re = /writeFileSync\s*\(/g; let m;
  while ((m = re.exec(text)) !== null) {
    let depth = 1; let i = re.lastIndex;
    while (i < text.length && depth > 0) { if (text[i] === '(') depth += 1; else if (text[i] === ')') depth -= 1; i += 1; }
    out.push(text.slice(re.lastIndex, i - 1));
  }
  return out;
}
function oneHop(text) {
  const binds = []; const re = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*([^;\n]*)/g; let m;
  while ((m = re.exec(text)) !== null) if (/captures/.test(m[2])) binds.push(m[1]);
  if (binds.length === 0) return false;
  for (const args of writeCallArgs(text)) {
    for (const id of binds) if (new RegExp(`\\b${id.replace(/\$/g, '\\$')}\\b`).test(args)) return true;
  }
  return false;
}

const DRIVERS = sh('git ls-files docs/research').split('\n').filter((p) => /\.(mjs|mts)$/.test(p));
const mine = DRIVERS.filter((p) => {
  const t = readFileSync(`${ROOT}${p}`, 'utf8');
  return oneHop(t) && !K_WRITE.test(t);
});
const his = readFileSync(`${ROOT}${T616}/captures/POSTHOC2.out`, 'utf8');
const hisNames = [...new Set([...his.matchAll(/docs\/research\/[\w.@/-]+\.(?:mjs|mts)/g)].map((m) => m[0]))];

const mineSet = new Set(mine);
const hisSet = new Set(hisNames);
const hisOutsidePopulation = hisNames.filter((p) => !DRIVERS.includes(p));
const mineNotHis = mine.filter((p) => !hisSet.has(p));
const hisNotMine = hisNames.filter((p) => !mineSet.has(p));

say(`mine: ${mine.length} · his capture names: ${hisNames.length}`);
say(`his names OUTSIDE my population (the filter that could have hidden a mismatch): ${hisOutsidePopulation.length}`);
for (const p of hisOutsidePopulation) say(`   ${p}`);
say(`members of mine his capture does NOT name: ${mineNotHis.length}`);
for (const p of mineNotHis) say(`   ${p}`);
say(`names of his my reader does NOT call a member: ${hisNotMine.length}`);
for (const p of hisNotMine) say(`   ${p}`);
say(`IDENTICAL MEMBER LISTS: ${mineNotHis.length === 0 && hisNotMine.length === 0 && mine.length === hisNames.length}`);
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
