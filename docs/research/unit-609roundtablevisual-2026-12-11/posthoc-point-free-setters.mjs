/**
 * unit-609 — POST-HOC 1, written after `arm-effect-guard-census.mjs`'s run-1 and committed
 * BEFORE this file was run.
 *
 * ## What run-1 measured, and why it refutes the prediction I registered
 *
 * P6 registered: *"`App.tsx`'s channel-entities effect (`:93–97`) is present and UNGUARDED."*
 * Run-1 population: **7 members, 3 GUARDED, 4 UNGUARDED, KP PASS** — and the channel-entities
 * effect **is not in it at all.** The `App.tsx` row run-1 does report is `:103`, a different
 * effect (cross-reference klatches).
 *
 * The cause is my own population key, not the app:
 *
 *     const SETTER_CALL = /\bset[A-Z]\w*\s*\(/;     // requires an OPEN PAREN after the setter
 *
 * `App.tsx:93`'s effect is `fetchChannelEntities(activeChannelId).then(setChannelEntities)
 * .catch(console.error)` — the setter is passed **point-free**, so no `set…(` occurs anywhere in
 * the body and the member is invisible. Two consequences, both measured below rather than argued:
 *
 * 1. **Undercount.** Every fetch-then-set effect whose success path hands the setter to `.then`
 *    by reference falls out of the population.
 * 2. **Worse than undercount — the one `App.tsx` member run-1 DID admit was admitted by its
 *    ERROR branch.** `:103`'s success path is also point-free (`.then(setRelatedKlatches)`); what
 *    matched was `setRelatedKlatches([])` in its `.catch` and its `else`. So the key reads the
 *    failure branch's spelling and calls that a population. A key that admits members through the
 *    branch it is not about will admit a different set on any app that handles errors differently.
 *
 * This is the shape of defect I keep finding in other seats' keys and have now shipped in my own
 * within a single fire: the known positive PASSED (3 of 3 cured sites GUARDED) because all three
 * call their setters with parens. One KP shape covers one axis.
 *
 * ## What this post-hoc changes, and what it deliberately does not
 *
 * Population key only: a setter either **called** (`set…(`) or **passed** (`set…` in an argument
 * position). Both columns are reported per member so the blindness stays visible in the figures
 * instead of being silently repaired. `arm-effect-guard-census.mjs` is left frozen and its
 * `census.json` is not overwritten — this writes `census-posthoc1.json`.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, '../../..');
const sh = (/** @type {string[]} */ args) =>
  execFileSync('git', args, { cwd: REPO, encoding: 'utf8' }).trim();

const files = sh(['ls-files', 'packages/client/src'])
  .split('\n')
  .filter((f) => /\.tsx?$/.test(f) && !f.includes('__tests__'));

const FETCH_CALL = /\b(?:fetch|load|get)[A-Z]\w*\s*\(/;
const SETTER_CALLED = /\bset[A-Z]\w*\s*\(/;
/** A setter handed to something — `.then(setX)`, `(setX,`, `(setX)` — never followed by `(`. */
const SETTER_PASSED = /[(,]\s*set[A-Z]\w*\s*[,)]/;
const FLAG_DECL = /\b(?:let|var)\s+(cancelled|canceled|ignore|ignored|stale|disposed|active|mounted|aborted)\b/;
const ABORT = /\bnew\s+AbortController\b/;

const members = [];
let effectsSeen = 0;

for (const file of files) {
  const raw = readFileSync(resolve(REPO, file), 'utf8');
  const walk = stripSource(raw, true);
  const keys = stripSource(raw, false);

  for (let i = walk.indexOf('useEffect('); i !== -1; i = walk.indexOf('useEffect(', i + 1)) {
    const open = i + 'useEffect'.length;
    const end = parenSpanEnd(walk, open);
    if (end === -1) continue;
    effectsSeen++;

    const body = keys.slice(open, end + 1);
    const setterCalled = SETTER_CALLED.test(body);
    const setterPassed = SETTER_PASSED.test(body);
    if (!(FETCH_CALL.test(body) && (setterCalled || setterPassed) && body.includes('.then('))) continue;

    const m = body.match(FLAG_DECL);
    const flag = m ? m[1] : null;
    const declared = !!flag || ABORT.test(body);
    const read = flag
      ? new RegExp(`if\\s*\\(\\s*${flag}\\s*\\)`).test(body) || new RegExp(`!${flag}\\b`).test(body)
      : ABORT.test(body);
    const cleanup = /return\s*\(\s*\)\s*=>/.test(body);
    const grade =
      declared && read && cleanup ? 'GUARDED' : declared || read || cleanup ? 'PARTIAL' : 'UNGUARDED';

    members.push({
      file,
      line: raw.slice(0, i).split('\n').length,
      grade,
      flag,
      setterCalled,
      setterPassed,
      /** TRUE for a member run-1's key could not see at all. */
      invisibleToRun1Key: !setterCalled,
      head: raw
        .slice(open + 1, open + 150)
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .slice(0, 3)
        .join(' ⏎ '),
    });
  }
}

const KP = [
  'packages/client/src/components/ImportDialog.tsx',
  'packages/client/src/components/ChannelSettings.tsx',
  'packages/client/src/components/ProjectSettings.tsx',
];
const kp = KP.map((f) => ({
  file: f,
  guardedMembers: members.filter((x) => x.file === f && x.grade === 'GUARDED').length,
  members: members.filter((x) => x.file === f).length,
}));
const kpOk = kp.every((k) => k.guardedMembers >= 1);

/**
 * The second known positive this unit needed and run-1 did not have: a member whose ONLY setter
 * is point-free. Without it, a zero in the `invisibleToRun1Key` column would be unreadable.
 */
const pointFreeKP = members.filter((m) => m.setterPassed && !m.setterCalled);

const byGrade = (g) => members.filter((m) => m.grade === g);
const out = {
  unit: 'unit-609roundtablevisual-2026-12-11',
  arm: 'POST-HOC 1 — population key widened to point-free setters',
  frozenArmPopulation: 7,
  filesRead: files.length,
  effectsSeen,
  population: members.length,
  grades: { GUARDED: byGrade('GUARDED').length, PARTIAL: byGrade('PARTIAL').length, UNGUARDED: byGrade('UNGUARDED').length },
  newMembersVsRun1: members.filter((m) => m.invisibleToRun1Key).map((m) => `${m.file}:${m.line}`),
  members,
  knownPositive: { calledSetterSites: kp, pass: kpOk },
  pointFreeKnownPositive: { count: pointFreeKP.length, sites: pointFreeKP.map((m) => `${m.file}:${m.line}`) },
};
writeFileSync(resolve(HERE, 'census-posthoc1.json'), JSON.stringify(out, null, 2) + '\n');

console.log('unit-609 POST-HOC 1 — point-free setters admitted to the population');
console.log(`  files read:   ${files.length}`);
console.log(`  useEffect(:   ${effectsSeen}`);
console.log(`  population:   ${members.length}   (frozen arm: 7)`);
console.log(`    GUARDED     ${byGrade('GUARDED').length}`);
console.log(`    PARTIAL     ${byGrade('PARTIAL').length}`);
console.log(`    UNGUARDED   ${byGrade('UNGUARDED').length}`);
console.log('');
for (const m of members) {
  const mark = m.invisibleToRun1Key ? ' ← INVISIBLE to run-1' : '';
  console.log(`  ${m.grade.padEnd(9)} ${m.file}:${m.line}  called=${m.setterCalled} passed=${m.setterPassed} flag=${m.flag ?? '—'}${mark}`);
  console.log(`            ${m.head}`);
}
console.log('');
console.log(`  KP (parenthesised setters): ${kpOk ? 'PASS' : 'FAIL'}`);
console.log(`  KP (point-free setter, new this post-hoc): ${pointFreeKP.length >= 1 ? 'PASS' : 'FAIL'} — ${pointFreeKP.map((m) => `${m.file}:${m.line}`).join(', ') || 'none'}`);
console.log(`  new members vs run-1: ${out.newMembersVsRun1.join(', ') || 'none'}`);
console.log('  census-posthoc1.json written');

if (!kpOk || pointFreeKP.length === 0) {
  console.error('A KP failed — the figures above are not readable.');
  process.exit(1);
}
