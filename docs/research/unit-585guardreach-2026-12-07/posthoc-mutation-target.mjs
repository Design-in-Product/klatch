#!/usr/bin/env node
/*
 * unit-585guardreach — POST-HOC leg 2: what each live-blind member actually mutates.
 *
 * REGISTERED IN THIS DOCBLOCK BEFORE IT RAN, and committed before execution.
 *
 * Why: RESULTS.md section 2 classified the seven LIVE-BLIND members by a HAND READ of their `cwd`
 * tokens -- 4 CLONE, 2 scratch repo, 1 real repository root. A hand read is not a measurement, and
 * RESULTS section 6 named it open with "the fire" as its blocker. The fire still has time, so a
 * blocker that is only "I just finished something else" is not one. This leg makes the same read
 * reproducible from a capture instead of from my eyes.
 *
 * It does NOT re-run any driver and does not resolve paths by executing anything. It extracts, per
 * member, the assignment line for every token used as a git `cwd:` and every target-CREATION call
 * in the same file, and classifies on those two facts.
 *
 * Predictions:
 *   R1  KNOWN POSITIVE FIRST. round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs
 *       has its cwd token assigned from a repo-root expression (`join(HERE,'..','..','..')`) and
 *       NO creation call for that target. Registered: classified `repo-root`. If the key cannot
 *       re-find the one member I verified by reading the code, nothing below it is worth reading.
 *   R2  Each of the four CLONE members carries a target-CREATION call (`git clone`, `cpSync`, or
 *       `mkdirSync` of the clone dir) in the same file. Registered: 4 of 4.
 *   R3  Each of the two scratch-repo members carries a temp-dir creation (`mkdtemp`/`tmpdir`) AND a
 *       `git init`. Registered: 2 of 2.
 *   R4  Over all 20 narrow members (not just the seven), the count whose mutating cwd resolves to a
 *       repo-root expression with no creation call. Registered: 2 -- round455 and THIS UNIT's own
 *       driver, which calls `git(['rev-parse','--show-toplevel'])` and uses REPO as cwd. I register
 *       my own driver as a member this time rather than being surprised by it, which is the one
 *       thing P6 got wrong in leg 1.
 *
 * Declared limit, as a class: this is still source text. A cwd assigned through a function call
 * whose body is elsewhere, or reassigned between its declaration and the git call, is invisible
 * here. A member the key cannot classify is reported `unresolved` and counted, never silently
 * dropped into a benign bucket -- a fall-through terminal bucket absorbs every blindness.
 *
 * Writes ONLY this unit's captures dir. Nothing under packages read or written. npm test not run.
 */

import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(new URL(import.meta.url)));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const OUT = join(HERE, 'captures-posthoc');

const census = JSON.parse(readFileSync(join(HERE, 'captures', 'census.json'), 'utf8'));
const narrow = census.P2_mutators.members;
const liveBlind = census.P3_liveBlind.members.map((m) => m.file);

const KP = 'docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs';
if (!liveBlind.includes(KP)) {
  console.error(`REFUSING: the known positive ${KP} is not in leg 1's LIVE-BLIND set, so this leg's subject is not the one RESULTS describes.`);
  process.exit(2);
}

const REPO_ROOT_EXPR = [/rev-parse['",\s]+--show-toplevel/, /join\(\s*HERE\s*,\s*'\.\.'/, /join\(\s*__dirname\s*,\s*'\.\.'/, /resolve\(\s*HERE\s*,\s*'\.\.'/];
const CREATION = [/['"`]clone['"`]/, /cpSync/, /mkdtemp/, /tmpdir\(\)/, /['"`]init['"`]/, /mkdirSync/];

function classify(file) {
  const src = readFileSync(join(REPO, file), 'utf8');
  // every token used as a git cwd
  const cwdTokens = [...new Set([...src.matchAll(/cwd:\s*([A-Za-z_$][A-Za-z0-9_$]*)/g)].map((m) => m[1]))];
  const assignments = {};
  for (const t of cwdTokens) {
    const re = new RegExp(`(?:const|let|var)\\s+${t}\\s*=\\s*([^;\\n]+)`, 'g');
    const found = [...src.matchAll(re)].map((m) => m[1].trim());
    assignments[t] = found;
  }
  const allAssigned = Object.values(assignments).flat().join(' | ');
  const repoRootish = REPO_ROOT_EXPR.some((r) => r.test(allAssigned)) || REPO_ROOT_EXPR.some((r) => r.test(src.slice(0, 3000)));
  const creationHits = CREATION.filter((r) => r.test(src)).map((r) => String(r));
  const cloneTokens = cwdTokens.filter((t) => /clone/i.test(t));
  const tempSignals = /mkdtemp|tmpdir\(\)/.test(src);
  const gitInit = /['"`]init['"`]/.test(src);

  let target;
  if (cwdTokens.length === 0) target = 'unresolved-no-cwd-token';
  else if (cloneTokens.length > 0) target = 'clone';
  else if (tempSignals && gitInit) target = 'scratch-repo';
  else if (repoRootish) target = 'repo-root';
  else target = 'unresolved';

  return { file, cwdTokens, assignments, target, creationCallPresent: creationHits.length > 0, creationHits, tempSignals, gitInit };
}

const rows = narrow.map((m) => ({ ...classify(m.file), guard: m.guard, subs: m.subs, inLiveBlind: liveBlind.includes(m.file) }));
const lb = rows.filter((r) => r.inLiveBlind);

const byTarget = (set) => set.reduce((a, r) => ((a[r.target] = (a[r.target] || 0) + 1), a), {});

const kpRow = rows.find((r) => r.file === KP);
const clones = lb.filter((r) => r.target === 'clone');
const scratch = lb.filter((r) => r.target === 'scratch-repo');
const repoRootAll = rows.filter((r) => r.target === 'repo-root' && !r.creationCallPresent);

const result = {
  unit: 'unit-585guardreach',
  leg: 'posthoc-mutation-target',
  measuredAt: new Date().toISOString(),
  head: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: REPO, encoding: 'utf8' }).trim(),
  R1_knownPositive: { file: KP, registered: 'repo-root', measured: kpRow && kpRow.target, creationCallPresent: kpRow && kpRow.creationCallPresent, HIT: !!kpRow && kpRow.target === 'repo-root' },
  R2_clonesHaveCreation: { registered: '4 of 4', measuredClones: clones.length, withCreation: clones.filter((r) => r.creationCallPresent).length, HIT: clones.length === 4 && clones.every((r) => r.creationCallPresent) },
  R3_scratchHaveInit: { registered: '2 of 2', measuredScratch: scratch.length, withInitAndTemp: scratch.filter((r) => r.tempSignals && r.gitInit).length, HIT: scratch.length === 2 && scratch.every((r) => r.tempSignals && r.gitInit) },
  R4_repoRootOverAll20: { registered: 2, measured: repoRootAll.length, members: repoRootAll.map((r) => r.file), HIT: repoRootAll.length === 2 },
  liveBlindByTarget: byTarget(lb),
  allNarrowByTarget: byTarget(rows),
  unresolved: rows.filter((r) => r.target.startsWith('unresolved')).map((r) => r.file),
  handReadFromResults: { clone: 4, scratchRepo: 2, repoRoot: 1 },
  rows,
  tail: { packagesDiff: execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], { cwd: REPO, encoding: 'utf8' }).trim() },
};

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'mutation-target.json'), JSON.stringify(result, null, 2));

const line = (k, v) => console.log(`${k.padEnd(30)} ${v}`);
console.log('unit-585guardreach — leg 2: mutation target');
line('R1 known positive', `${result.R1_knownPositive.measured} ${result.R1_knownPositive.HIT ? 'HIT' : 'MISS'}`);
line('R2 clones have creation', `${result.R2_clonesHaveCreation.measuredClones} clones, ${result.R2_clonesHaveCreation.withCreation} with creation ${result.R2_clonesHaveCreation.HIT ? 'HIT' : 'MISS'}`);
line('R3 scratch have init', `${result.R3_scratchHaveInit.measuredScratch} scratch ${result.R3_scratchHaveInit.HIT ? 'HIT' : 'MISS'}`);
line('R4 repo-root over all 20', `${result.R4_repoRootOverAll20.measured} (registered 2) ${result.R4_repoRootOverAll20.HIT ? 'HIT' : 'MISS'}`);
line('live-blind by target', JSON.stringify(result.liveBlindByTarget));
line('hand read (leg 1 §2)', JSON.stringify(result.handReadFromResults));
line('unresolved', JSON.stringify(result.unresolved));
line('packages/ diff', JSON.stringify(result.tail.packagesDiff));
console.log('\nR4 members:');
for (const m of result.R4_repoRootOverAll20.members) console.log(`  ${m}`);
