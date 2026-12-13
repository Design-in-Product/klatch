/**
 * POST-HOC 2 — unit-616censusgrain, 2026-12-13. Theseus. LABELLED POST-HOC. Not a cell.
 *
 * Post-hoc 1 split `P4`'s 97 by "does any `writeFileSync` call text contain the literal
 * `captures`" and got 1 / 96. READING THE MEMBER LIST SHOWED THAT SPLIT IS THE WRONG
 * DISCRIMINATOR, and wrong against my own claim's interest: the "over-admitted" list contains
 *
 *     writeFileSync(join(ROOT, CAP, 'gate-green-both-streams.out'), green.stdout)
 *     writeFileSync(join(CAPS, `${name}.out`), d.out)
 *
 * which ARE writes to a captures path — the path is simply held in a variable, which is exactly
 * the form his `[^)]*captures` cannot reach. My split called those non-members because the word
 * `captures` is in the ASSIGNMENT, not in the CALL.
 *
 * So: resolve one level. Collect identifiers in each file that are assigned a captures-bearing
 * path, then count files where a `writeFileSync` call references one of them and his `K_WRITE`
 * still reads false. That is the figure `P4` should have been keyed on.
 *
 * Paren balance only; never compares a character against a brace.
 * Writes to neither stream. Captured at the shell, both streams.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (c) => execSync(c, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const say = (s) => console.log(s);

say(`clock-in ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD      ${sh('git rev-parse --short=12 HEAD').trim()}`);
say('');

const K_WRITE = /writeFileSync\([^)]*captures/;
const DRIVERS = sh('git ls-files docs/research').split('\n').filter((p) => /\.(mjs|mts)$/.test(p));

// identifiers bound to something whose right-hand side mentions a captures path
const BIND = /(?:const|let|var)\s+([A-Z_a-z$][\w$]*)\s*=\s*([^\n;]*)/g;
const callsOf = (t) => {
  const out = [];
  let from = 0;
  for (let n = 0; n < 60; n += 1) {
    const i = t.indexOf('writeFileSync(', from);
    if (i < 0) break;
    let d = 0, j = i + 'writeFileSync'.length;
    for (; j < t.length && j < i + 4000; j += 1) {
      if (t[j] === '(') d += 1;
      else if (t[j] === ')') { d -= 1; if (d === 0) { j += 1; break; } }
    }
    out.push(t.slice(i, j));
    from = i + 14;
  }
  return out;
};

// KP/KN for THIS post-hoc's own key, printed before the figure
const KP = "const CAP = join(ROOT, 'captures'); writeFileSync(join(CAP, 'a.out'), t);";
const KN = "const TMP = join(ROOT, 'scratch'); writeFileSync(join(TMP, 'a.out'), t);";
const resolveFile = (t) => {
  const bound = new Set();
  for (const m of t.matchAll(BIND)) if (/captures/.test(m[2])) bound.add(m[1]);
  if (bound.size === 0) return { bound, viaVar: false };
  const viaVar = callsOf(t).some((c) => [...bound].some((id) => new RegExp(`\\b${id}\\b`).test(c)));
  return { bound, viaVar };
};
const kpR = resolveFile(KP), knR = resolveFile(KN);
say(`§0 KP  captures path held in a variable, written through it : viaVar ${kpR.viaVar} (want true)  bound [${[...kpR.bound]}]`);
say(`§0 KN  a non-captures variable, same shape                  : viaVar ${knR.viaVar} (want false) bound [${[...knR.bound]}]`);
say(`§0 KP  his K_WRITE on the KP fixture                        : ${K_WRITE.test(KP)} (want false — this is the blindness)`);
if (!(kpR.viaVar === true && knR.viaVar === false && K_WRITE.test(KP) === false)) {
  throw new Error('§0 VOID: this post-hoc\'s own key failed its battery — the figure below is unreadable');
}
say('§0 battery 3 of 3');
say('');

const members = [];
for (const p of DRIVERS) {
  let t; try { t = readFileSync(`${ROOT}${p}`, 'utf8'); } catch { continue; }
  if (K_WRITE.test(t)) continue;                 // his key already sees it
  if (!/writeFileSync\(/.test(t)) continue;
  const { bound, viaVar } = resolveFile(t);
  if (viaVar) members.push(`${p}  [via ${[...bound].sort().join(', ')}]`);
}
say(`§1 drivers that write a capture through a VARIABLE path his K_WRITE cannot see: ${members.length} of ${DRIVERS.length}`);
for (const m of members) say(`     ${m}`);
say('');
say('§1 DECLARED: one level of resolution only. A path built in two hops, or passed in as an');
say('    argument, is invisible to this key too — so this figure is itself a LOWER bound on the');
say('    same blindness, which is the point: the bound moves a long way with one hop of effort.');
say('');
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
