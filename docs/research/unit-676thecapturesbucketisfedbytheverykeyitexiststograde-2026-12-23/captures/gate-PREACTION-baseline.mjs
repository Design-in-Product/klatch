#!/usr/bin/env node
/**
 * verify-harness-typecheck.mjs — unit-672, Daedalus, 2026-12-23 START fire.
 *
 * Runs the research harness family's type program (`docs/research/tsconfig.harness.json`) AND
 * asserts the program actually contains the family before believing its error count.
 *
 * ── Why the floor, which neither sibling config has ────────────────────────────
 *
 * `scripts/tsconfig.json` and `scripts/tsconfig.lib-mjs.json` are both driven by a bare
 * `tsc -p` in `npm run typecheck:scripts`. If either `include` glob stopped matching — a
 * directory renamed, a file moved one level deeper, an extension changed — `tsc` prints nothing
 * and exits 0, and the leg reports a clean program that is reading no files. That is the same
 * hazard `verify-launch-turn-reach.mjs` carries a FLOOR for, in that gate's own words: "a dead
 * reader prints the same `BARE 0` as a clean tree." This family is more exposed than either
 * sibling, because its population is one directory per unit and a new unit's directory is
 * created by hand every working day.
 *
 * So the population is read twice, from two independent places, and the gate refuses on
 * disagreement rather than reporting the compiler's figure:
 *
 *   1. The filesystem — every `*.test.ts` directly under a `docs/research/<unit>/` directory.
 *      (Spelled with `<unit>` rather than a glob on purpose: the glob's second half closes a
 *      block comment, which is how the first draft of this file failed `node --check`.)
 *   2. The compiler — `tsc --listFilesOnly`, which is the set the program actually opened.
 *
 * Exit 0 = the two sets agree and the program is clean.
 * Exit 1 = the two sets agree and `tsc` reported errors. The errors are the finding.
 * Exit 2 = REFUSED. The sets disagree, so no error count is published at all. A file on disk
 *          and not in the program is the hazard above; a file in the program and not on disk
 *          means this script's own walk is wrong, which is equally a finding.
 *
 * Exit 2 is deliberately NOT a pass and deliberately NOT reported as a type error: those are
 * different repairs. Fix the glob (or this walk), do not widen whichever one is smaller to make
 * them match — relaxing a gate to fit is how a population key gets quietly keyed on nothing.
 *
 * ── What is excluded, and why it is declared here rather than only in the config ──
 *
 * `captures/**` — frozen copies of a subject. A copy sits one directory deeper than its
 * original, so its relative imports do not resolve from where it lands; `unit-671` §6 measured
 * that (a `TS2307` that is a property of the copy's depth, not of the family) and it is the
 * reason the obvious `git show`-into-a-scratch-dir way of pricing this family's history is
 * wrong.
 *
 * CORRECTED, `unit-674`, 2026-12-23 WORK. This paragraph used to end "The exclusion is
 * structural: the walk only looks one level down, and `captures/` is two." That sentence named
 * the wrong mechanism and Theseus's `unit-673` §4 measured it: **zero** test-like-named files
 * exist under any `captures/` directory in this repo (13 `.ts` files sit there — 12 of
 * `unit-668`'s one-statement fixtures and one of `unit-670`'s pre-action baselines — and not one
 * carries a `.test.` infix). Reproduced under my own commands before this edit. So the depth key
 * was excluding an EMPTY SET, and the thing actually keeping frozen copies out is their NAME.
 * The exclusion is now spelled as what it is — a `captures` path segment — and is enforced by
 * the boundary arm below rather than by an accident of how far the walk descends.
 *
 * ── The boundary arm, and why the floor above could not grade the depth key ──
 *
 * The floor at the top reads the population twice and refuses on disagreement. It catches a key
 * present in one leg and absent from the other. It is blind to a key that is wrong in BOTH, and
 * this gate has now been caught that way twice over the same population:
 *
 *   1. The EXTENSION key, `unit-672`, found by the cross-pollination brief rather than by the
 *      floor: the config's `include` and this script's walk both read `.test.ts` alone, so the
 *      gate reported a complete census of an 8-member population over a family of 12.
 *   2. The DEPTH key, `unit-673` §2, found by Theseus: the config's one-level `include` (a single
 *      `<unit>` segment then the suffix -- spelled out rather than globbed because the glob's
 *      second half closes a block comment, which is how the FIRST draft of this file failed
 *      `node --check` and how this paragraph just failed it a second time) and the walk's
 *      non-descending `readdirSync` are the same one-level assumption written twice. He planted
 *      a module carrying an unambiguous `TS2322` two levels down and this gate printed
 *      `family 12 · … · OK — 8 harnesses, 0 errors`, exit 0 — a reading byte-identical to the
 *      un-planted baseline but for his own cell label. Every figure, the whole declared-out
 *      block, the verdict string: identical.
 *
 * The cure is NOT to widen the population — widening changes what the gate measures, and the
 * `.test.tsx` four below are the standing proof that a wider population can be the wrong answer.
 * It is to grade the boundary and leave the population where it is. That shape is already in this
 * repo, chosen for this same hazard: `probe-round224-a-skip-must-not-summarise-as-a-pass.mts`
 * arm G narrows its claim to "no script DIRECTLY under scripts/ — the probe population, one
 * level" and then runs a SEPARATE recursive walk so "a real probe placed in a subdirectory reds
 * loudly here, rather than arm G quietly not seeing it," with the subdirectory detector carrying
 * its own known positive and known negative. `unit-673` §6 names it; this is that design applied
 * a second time.
 *
 * So: one recursive walk, over NINE test-like suffixes rather than this gate's two, and every hit
 * classified into exactly one of four named buckets. There is deliberately no fall-through bucket
 * — each bucket's condition is written positively and a hit matching zero or two of them is
 * itself a refusal, because a terminal bucket reached by falling through absorbs every blindness
 * upstream of it.
 *
 * Exit 2 is reached from three more places as a result, all of them "the population key is
 * incomplete, so no error count is published": a test-like file at depth ≥2 outside `captures/`,
 * a depth-1 file whose suffix is outside `HARNESS_SUFFIXES`, and a classification that did not
 * partition.
 *
 * What the arm is worth today, stated plainly rather than overclaimed: the depth bucket and the
 * extension bucket are both **0** and were 0 before it was written. It grades a key; it did not
 * find a defect. `unit-673` §3 holds its own author to the same line and it applies here.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const researchDir = path.join(repoRoot, 'docs', 'research');
const configPath = path.join(researchDir, 'tsconfig.harness.json');

/**
 * The family's extensions, as a FAMILY -- deliberately wider than the config's `include`.
 *
 * The first draft of this gate read `.test.ts` alone and so did the config, so both population legs
 * were blind identically: the gate reported "8 harnesses" over a family with 12 members and the
 * floor could not see it, because a floor built from two readers that share a key cannot catch that
 * key being wrong. The walk is now the wider of the two on purpose, and the difference between it
 * and the program is accounted for explicitly below rather than being the gap it was.
 */
const HARNESS_SUFFIXES = ['.test.ts', '.test.tsx'];

/**
 * The boundary arm's suffix key -- NINE, deliberately wider than the population's two.
 *
 * This is Theseus's `unit-673` P4 key rather than one I invented, so the arm's reading and his
 * published census are readings of the same set. His walk over all nine at depth 1 returned
 * `.test.ts` 8, `.test.tsx` 4, and zero each for the other seven; 8 + 4 = 12 = the whole
 * population, which is what "the extension cure is complete" means and all it means. Complete is
 * a reading of today's tree, not a property of the key, which is why it is graded every run.
 */
const TEST_LIKE_SUFFIXES = [
  '.test.ts',
  '.test.tsx',
  '.test.mts',
  '.test.cts',
  '.test.js',
  '.test.jsx',
  '.spec.ts',
  '.spec.tsx',
  '.spec.js',
];

/** The name that carries the frozen-copy exclusion. See the docblock's CORRECTED paragraph. */
const CAPTURES_SEGMENT = 'captures';

/**
 * Harnesses that run from a COPY at a different path than the one they are committed at, and are
 * therefore outside this program as a population -- not as a baseline.
 *
 * The distinction is the point of this gate. A baseline says "this file has a defect we are not
 * fixing." This says "this file's relative imports do not resolve from the path it lives at, so any
 * reading taken here is a reading of the path." That is `unit-671` §6's finding (a copy one
 * directory off its original gains a TS2307 that belongs to the copy's location) applied one
 * population wider than it was found in.
 *
 * Measured before being declared, rather than assumed: putting these four in cost 36 errors, of
 * which 17 were JSX-without-`--jsx`, 9 were absent jest-dom matcher types, and 10 were exactly the
 * unresolvable `../components/…` imports described above. ZERO were defects in the harnesses.
 * `docs/research/unit-672…/captures/widened-tsx-price.out`.
 *
 * Each entry carries the path it actually runs from. Checking them for real needs a second config
 * rooted there; that item is named in unit-672 §7 and is not claimed by this gate.
 */
const EXTERNAL_RUN_PATH = new Map([
  ['docs/research/unit-604pickerfailopen-2026-12-10/arm-pickerfailopen.test.tsx', 'packages/client/src/__tests__/'],
  ['docs/research/unit-606filepanelsempty-2026-12-10/arm-filepanelsempty.test.tsx', 'packages/client/src/__tests__/'],
  ['docs/research/unit-608curedifferential-2026-12-10/arm-b-filepanels.test.tsx', 'packages/client/src/__tests__/'],
  ['docs/research/unit-608curedifferential-2026-12-10/arm-b-picker.test.tsx', 'packages/client/src/__tests__/'],
]);

/** Population leg 1: the filesystem, exactly one level under docs/research/. */
function walkPopulation() {
  const found = [];
  for (const entry of fs.readdirSync(researchDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const unitDir = path.join(researchDir, entry.name);
    for (const file of fs.readdirSync(unitDir, { withFileTypes: true })) {
      // Only files, only directly here -- `captures/` is a directory and is never descended into.
      // BOTH extensions: see the config's `include` comment. This walk read `.test.ts` alone in its
      // first draft, matching the config's first draft, so the two legs were blind identically and
      // the floor compared two readers sharing one defect.
      if (file.isFile() && HARNESS_SUFFIXES.some((s) => file.name.endsWith(s))) {
        found.push(path.relative(repoRoot, path.join(unitDir, file.name)));
      }
    }
  }
  return found.sort();
}

/**
 * The boundary arm's walk: the WHOLE `docs/research/` tree, nine suffixes, no depth limit.
 *
 * Separate from `walkPopulation()` on purpose and not a replacement for it -- the population stays
 * one level (see the docblock). `node_modules` and `.git` are skipped; neither exists anywhere under
 * `docs/research/` today (checked: 0 `node_modules` directories, 629 directories, 5,932 files), so
 * the skip is defensive rather than load-bearing, and it is named here rather than left as a silent
 * third exclusion.
 */
function walkBoundary() {
  const hits = [];
  const stack = [researchDir];
  while (stack.length) {
    const dir = stack.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      // `dir` is tracked explicitly rather than read off `entry.parentPath`, which does not exist
      // before Node 20.12 and is `entry.path` before that again -- a version-dependent field in a
      // gate that runs in every fire is a silent empty walk on the wrong runtime.
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== 'node_modules' && entry.name !== '.git') stack.push(abs);
      } else if (entry.isFile() && TEST_LIKE_SUFFIXES.some((s) => entry.name.endsWith(s))) {
        hits.push(path.relative(repoRoot, abs));
      }
    }
  }
  return hits.sort();
}

/** Population leg 2: the compiler's own file list. */
function programFiles() {
  let out;
  try {
    out = execFileSync('npx', ['tsc', '-p', configPath, '--listFilesOnly'], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (err) {
    // --listFilesOnly does not typecheck, so a non-zero exit here is a config/resolution failure,
    // not a type error. Surface its text rather than swallowing it into an empty set, which would
    // read as "the program contains nothing" and refuse for the wrong reason.
    out = `${err.stdout ?? ''}${err.stderr ?? ''}`;
    // `.test.ts` is a substring of `.test.tsx`, so this one test covers both suffixes -- stated
    // rather than left to be noticed, because relying on that silently is how the suffix bug above
    // would come back.
    if (!HARNESS_SUFFIXES.some((s) => out.includes(s))) {
      console.error('HARNESS TYPECHECK REFUSED: `tsc --listFilesOnly` failed before listing any');
      console.error('  harness file. Its output follows; this is a config error, not a type error.');
      console.error(out.trim());
      process.exit(2);
    }
  }
  return out
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => (path.isAbsolute(l) ? path.relative(repoRoot, l) : l))
    .filter(
      (l) =>
        l.startsWith(path.join('docs', 'research')) &&
        HARNESS_SUFFIXES.some((s) => l.endsWith(s))
    )
    .sort();
}

const family = walkPopulation();
const inProgram = programFiles();

// The declared-out set, intersected with what is actually on disk -- so a stale entry (a unit
// directory deleted or renamed) shows up as a disagreement rather than silently padding the maths.
const declaredOut = family.filter((f) => EXTERNAL_RUN_PATH.has(f));
const staleDeclarations = [...EXTERNAL_RUN_PATH.keys()].filter((f) => !family.includes(f));
const onDisk = family.filter((f) => !EXTERNAL_RUN_PATH.has(f));

const missingFromProgram = onDisk.filter((f) => !inProgram.includes(f));
const missingFromDisk = inProgram.filter((f) => !onDisk.includes(f));

// Both readings print BEFORE any refusal, so every capture of this gate carries the population
// figures and the boundary figures whichever arm reddened. The first draft of the boundary arm
// exited before the population block, which made a refusal capture less informative than a pass.
console.log(
  `HARNESS TYPECHECK population: family ${family.length} · declared out ${declaredOut.length} · expected in program ${onDisk.length} · in program ${inProgram.length}`
);
// Printed every run, green or red: an exclusion nobody sees is the baseline this gate exists to
// avoid becoming.
for (const f of declaredOut) {
  console.log(`  declared OUT (runs from ${EXTERNAL_RUN_PATH.get(f)}, imports do not resolve here): ${f}`);
}

// ── Boundary arm: classify every test-like file in the tree into exactly one named bucket ──
//
// No fall-through. Each condition is written positively, and a hit that matches zero or two of
// them is a refusal in its own right -- a terminal bucket reached by falling through absorbs every
// blindness upstream of it, which is how this gate's own population key went wrong twice.
const boundaryHits = walkBoundary();
const inPopulation = [];
const extBreach = [];
const capturesOut = [];
const depthBreach = [];
const unclassified = [];

for (const rel of boundaryHits) {
  const segs = path.relative(researchDir, path.join(repoRoot, rel)).split(path.sep);
  // `docs/research/<unit>/<file>` is depth 1: two segments below researchDir.
  const deep = segs.length > 2;
  const underCaptures = segs.slice(0, -1).includes(CAPTURES_SEGMENT);
  const harnessSuffix = HARNESS_SUFFIXES.some((s) => rel.endsWith(s));

  const buckets = [
    [!deep && harnessSuffix, inPopulation],
    [!deep && !harnessSuffix, extBreach],
    [deep && underCaptures, capturesOut],
    [deep && !underCaptures, depthBreach],
  ].filter(([cond]) => cond);

  if (buckets.length === 1) buckets[0][1].push(rel);
  else unclassified.push(`${rel} (matched ${buckets.length} buckets)`);
}

console.log(
  `HARNESS TYPECHECK boundary: depth-2+ outside captures ${depthBreach.length} · depth-2+ under captures ${capturesOut.length} · depth-1 outside the suffix set ${extBreach.length}`
);
// Printed every run at its current value, including when it is zero -- a boundary arm whose reading
// is invisible while it reads 0 is the same silent exclusion the declared-OUT block exists to avoid.
for (const f of capturesOut) {
  console.log(`  boundary — frozen copy, excluded BY NAME (a '${CAPTURES_SEGMENT}' path segment), not by depth: ${f}`);
}

if (unclassified.length) {
  console.error('HARNESS TYPECHECK REFUSED: the boundary classification did not partition.');
  for (const f of unclassified) console.error(`  ${f}`);
  console.error('');
  console.error('  Every test-like file must fall in exactly one bucket. Fix the four conditions;');
  console.error('  do NOT add a catch-all -- a fall-through bucket is what this arm exists to avoid.');
  process.exit(2);
}

// Self-consistency between two readers that SHARE a key, stated as that and not as a third
// population leg: both are filesystem walks keyed on depth 1 + HARNESS_SUFFIXES, so agreement here
// is no evidence about whether that key is right. It catches a bug in one of the two walks, which
// is a different and smaller thing. Its own message, so a red here is never read as a boundary hit.
if (inPopulation.length !== family.length) {
  console.error('HARNESS TYPECHECK REFUSED: the two filesystem walks disagree about the population.');
  console.error(`  walkPopulation() ${family.length} · walkBoundary() depth-1 harness-suffixed ${inPopulation.length}`);
  console.error('  These share a key, so this is a bug in one of the walks, not a boundary finding.');
  process.exit(2);
}

if (depthBreach.length) {
  console.error('HARNESS TYPECHECK REFUSED: test-like file(s) below the population depth, no error count published.');
  for (const f of depthBreach) console.error(`  depth 2+ and not under '${CAPTURES_SEGMENT}/': ${f}`);
  console.error('');
  console.error('  The population and the config glob are both one level deep. A harness here is in');
  console.error('  NEITHER leg, so the floor above cannot see it -- unit-673 §2 drove exactly this');
  console.error('  case at exit 0 before this arm existed. Move the harness up one level, or, if it');
  console.error('  is a frozen copy, put it under a `captures/` directory so the exclusion is named.');
  process.exit(2);
}

if (extBreach.length) {
  console.error('HARNESS TYPECHECK REFUSED: depth-1 test-like file(s) outside HARNESS_SUFFIXES, no error count published.');
  for (const f of extBreach) console.error(`  depth 1, suffix outside the population key: ${f}`);
  console.error('');
  console.error(`  The population key is ${HARNESS_SUFFIXES.join(', ')}; the boundary arm walks nine.`);
  console.error('  A file in the gap is in neither population leg. Rename it to a key suffix, or widen');
  console.error('  HARNESS_SUFFIXES and the config `include` TOGETHER and price the widening first --');
  console.error('  unit-672 priced the `.test.tsx` widening at 36 errors, zero of them harness defects.');
  process.exit(2);
}

if (staleDeclarations.length) {
  console.error('HARNESS TYPECHECK REFUSED: a declared-out entry is not on disk.');
  for (const f of staleDeclarations) console.error(`  declared out but NOT found: ${f}`);
  console.error('');
  console.error('  Remove the stale entry from EXTERNAL_RUN_PATH, or restore the file. A declared');
  console.error('  exclusion over a file that no longer exists is an exclusion nobody is checking.');
  process.exit(2);
}

if (missingFromProgram.length || missingFromDisk.length) {
  console.error('HARNESS TYPECHECK REFUSED: population disagreement, no error count published.');
  for (const f of missingFromProgram) console.error(`  on disk but NOT in the program: ${f}`);
  for (const f of missingFromDisk) console.error(`  in the program but NOT on disk: ${f}`);
  console.error('');
  console.error('  Fix the `include` glob in docs/research/tsconfig.harness.json, or this');
  console.error('  script\'s walk -- do NOT shrink whichever set is larger to make them agree.');
  process.exit(2);
}

/** The check itself, only now that the program is known to contain the family. */
let tscOut = '';
let tscFailed = false;
try {
  tscOut = execFileSync('npx', ['tsc', '-p', configPath], {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
} catch (err) {
  tscFailed = true;
  tscOut = `${err.stdout ?? ''}${err.stderr ?? ''}`;
}

const errorLines = tscOut.split('\n').filter((l) => /error TS\d+:/.test(l));

if (tscFailed || errorLines.length) {
  console.error(`HARNESS TYPECHECK RED: ${errorLines.length} error(s) across ${onDisk.length} harnesses.`);
  console.error(tscOut.trim());
  console.error('');
  console.error('  Fix the harness at the site. There is no baseline file and no `exclude` list');
  console.error('  for this gate, deliberately -- see the config comment and unit-672.');
  process.exit(1);
}

console.log(`HARNESS TYPECHECK OK — ${onDisk.length} harnesses, 0 errors.`);
process.exit(0);
