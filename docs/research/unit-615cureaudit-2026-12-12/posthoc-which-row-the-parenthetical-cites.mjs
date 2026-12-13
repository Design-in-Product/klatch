/**
 * unit-615cureaudit — POST-HOC, 2026-12-12 STOP. Labelled post-hoc: written AFTER the arm ran,
 * because `P5a` came back `false` and the arm's own evidence block could not say whether that was
 * his claim or my predicate (`arm-cureaudit.mjs` §6, captures/ARM.out:62-82).
 *
 * The arm keyed `P5a` on the phrase "nested type arg…" near a digit. `unit-601nestedtypeargs`
 * publishes the count in a two-column table whose label is "the class (…), Map side", so the
 * phrase never appears on a line with the figure. This file prints the table verbatim instead of
 * keying on prose, so the grade is read off a capture rather than off my reading of a document.
 *
 * Writes only into this unit's own captures/. Reads only published files.
 */

import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8' });
const say = (s) => console.log(s);
const U601 = 'docs/research/unit-601nestedtypeargs-2026-12-09';
const U613 = 'docs/research/unit-613membershipinteraction-2026-12-12';

say(`POST-HOC · clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()} · HEAD ${sh('git rev-parse --short=12 HEAD').trim()}`);
say('');

const r601 = readFileSync(`${ROOT}${U601}/RESULTS.md`, 'utf8').split('\n');
say(`§1 the table unit-601 publishes its class counts in, verbatim (${U601}/RESULTS.md):`);
for (const [i, ln] of r601.entries()) {
  if (/^\|/.test(ln) && /the class|^\|\s*\|\s*\|$|^\|---/.test(ln)) say(`     | :${i + 1}  ${ln}`);
}
say('');
say('§2 every published line carrying the depth question:');
for (const [i, ln] of r601.entries()) if (/depth/i.test(ln)) say(`     | :${i + 1}  ${ln.trim().slice(0, 170)}`);
say('');
say('§3 the one reachable member, as unit-601 prints it:');
for (const [i, ln] of r601.entries()) {
  if (/importTargets|probe-round303-typecheck-grades/.test(ln)) say(`     | :${i + 1}  ${ln.trim().slice(0, 170)}`);
}
say('');

// The sentence under audit, sliced out of his RESULTS rather than retyped.
const r613 = readFileSync(`${ROOT}${U613}/RESULTS.md`, 'utf8');
const pStart = r613.indexOf('(Consistent with');
const pEnd = r613.indexOf('among them.)', pStart);
if (pStart < 0 || pEnd < 0) throw new Error('§4: the parenthetical was not located in his RESULTS');
say('§4 the parenthetical under audit, SLICED out of his RESULTS.md (not retyped):');
for (const ln of r613.slice(pStart, pEnd + 'among them.)'.length).split('\n')) say(`     | ${ln.trim()}`);
say('');

const mapSide = r601.find((l) => /the class.*Map side/.test(l));
const setSide = r601.find((l) => /the class, Set side/.test(l));
const depth2 = r601.find((l) => /depth ≥ 2|depth >= 2/.test(l));
const tenNum = /\*\*10\*\*/.test(mapSide ?? '');
const setZero = /\*\*0\*\*/.test(setSide ?? '');
say(`§5 P5a RE-GRADED off the table rather than off prose:`);
say(`     the 10 is published as the  ${mapSide ? mapSide.trim() : 'ROW NOT FOUND'}`);
say(`     and the next row reads      ${setSide ? setSide.trim() : 'ROW NOT FOUND'}`);
say(`     10 present on the Map-side row: ${tenNum} · 0 present on the Set-side row: ${setZero}`);
say(`     depth row: ${depth2 ? depth2.trim().slice(0, 170) : 'ROW NOT FOUND'}`);
say('');
say('§6 what that makes of the parenthetical:');
say(`     "whose 10 nested type arguments are Set|Map-wide" — the 10 is the MAP SIDE of the class;`);
say(`     the Set side is published SEPARATELY, on the next row, at 0. The LOCATOR is Set|Map-wide`);
say(`     (drive.mjs:270/:315); the FIGURE is not. "no Set form among them" is therefore true of the`);
say(`     10 by construction of the row, and carries no information about Set-outer forms.`);
say(`     The row that does corroborate K_NEST = 0 is the one not cited: "the class, Set side | 0".`);
say('');
say(`done · clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
