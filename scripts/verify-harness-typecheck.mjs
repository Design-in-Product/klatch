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
 * wrong. The exclusion is structural: the walk only looks one level down, and `captures/` is
 * two.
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

console.log(
  `HARNESS TYPECHECK population: family ${family.length} · declared out ${declaredOut.length} · expected in program ${onDisk.length} · in program ${inProgram.length}`
);
// Printed every run, green or red: an exclusion nobody sees is the baseline this gate exists to
// avoid becoming.
for (const f of declaredOut) {
  console.log(`  declared OUT (runs from ${EXTERNAL_RUN_PATH.get(f)}, imports do not resolve here): ${f}`);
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
