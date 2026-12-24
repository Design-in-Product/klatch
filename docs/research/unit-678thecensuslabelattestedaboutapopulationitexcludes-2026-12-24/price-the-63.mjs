/**
 * unit-678 arm B: reproduce unit-677 §3's price for admitting the 63 `.mts` instruments, under this
 * seat's own drive rather than on Theseus's figure.
 *
 * Method, and the two things that make it a reproduction rather than a re-print:
 *
 *   - `compilerOptions` are COPIED from `docs/research/tsconfig.harness.json` at run time, never
 *     retyped. A retyped option set prices a different program, and the figure would then be a
 *     reading of my typing rather than of the family's config. (This is the same move unit-677 made;
 *     agreeing on the method is not the same as taking the figure.)
 *   - the throwaway config is REMOVED in a `finally`, and its absence is the caller's to verify by
 *     `git status --porcelain` rather than this script's to assert.
 *
 * The glob is `../*\/*.mts`, which is a FLOOR on the population the same way unit-677's was: it
 * admits exactly the depth-1 `.mts` files, and `tsc` then pulls in whatever they import. A file
 * reached only by an import appears in the program without anybody intending it as a member, so an
 * error count over this program over-credits coverage and cannot under-credit it.
 *
 * No existing config is edited and no instrument is touched. Reading only.
 *
 * Usage: node price-the-63.mjs
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const unitDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(unitDir, '..', '..', '..');
const harnessConfig = path.join(repoRoot, 'docs', 'research', 'tsconfig.harness.json');
const throwaway = path.join(unitDir, 'tsconfig.PRICE-THROWAWAY.json');

/**
 * Strip `//` and block comments so JSONC parses.
 *
 * ORDER IS LOAD-BEARING, and the first draft of this function had it backwards. Stripping block
 * comments first ate lines 2-119 of `tsconfig.harness.json` -- `compilerOptions` with them -- and the
 * arm REFUSED rather than printing a wrong figure. The cause: line 2's prose contains
 * `docs/research/` + `*` + `/` + `*` + `.test.ts`, which opens a block comment as far as the regex is
 * concerned, and the `include` glob on line 119 contains the first `*` + `/` that closes it. A
 * non-greedy match does not help when both delimiters are real characters in the text.
 *
 * Line comments are therefore removed FIRST, which deletes both of those sites, and only then are
 * block comments removed. Crude on purpose: it reads one known file, and it refuses instead of
 * guessing when the result has no `compilerOptions`.
 */
function readJsonc(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const noLine = raw.replace(/^\s*\/\/.*$/gm, '');
  const noBlock = noLine.replace(/\/\*[\s\S]*?\*\//g, '');
  return JSON.parse(noBlock);
}

const harness = readJsonc(harnessConfig);
const compilerOptions = harness.compilerOptions;
if (!compilerOptions || typeof compilerOptions !== 'object') {
  console.log('REFUSED — tsconfig.harness.json has no compilerOptions object to copy.');
  process.exit(2);
}
console.log(`compilerOptions copied from tsconfig.harness.json: ${Object.keys(compilerOptions).length} keys`);
console.log(`  ${JSON.stringify(compilerOptions)}`);

// The population this glob admits, counted independently of tsc so the two can be reconciled.
const researchDir = path.join(repoRoot, 'docs', 'research');
let floor = 0;
for (const unit of fs.readdirSync(researchDir, { withFileTypes: true })) {
  if (!unit.isDirectory()) continue;
  for (const f of fs.readdirSync(path.join(researchDir, unit.name), { withFileTypes: true })) {
    if (f.isFile() && f.name.endsWith('.mts')) floor += 1;
  }
}
console.log(`FLOOR — depth-1 .mts files the glob admits (filesystem walk): ${floor}`);

let out = '';
let status = 0;
try {
  fs.writeFileSync(
    throwaway,
    JSON.stringify({ compilerOptions, include: ['../*/*.mts'] }, null, 2) + '\n'
  );
  try {
    out = execFileSync('npx', ['tsc', '--noEmit', '-p', throwaway], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (e) {
    status = e.status ?? -1;
    out = `${e.stdout ?? ''}${e.stderr ?? ''}`;
  }
} finally {
  if (fs.existsSync(throwaway)) fs.unlinkSync(throwaway);
}

const errorLines = out.split('\n').filter((l) => /error TS\d+:/.test(l));
const byCode = new Map();
for (const l of errorLines) {
  const m = l.match(/error (TS\d+):/);
  if (m) byCode.set(m[1], (byCode.get(m[1]) ?? 0) + 1);
}
const files = new Set();
for (const l of errorLines) {
  const m = l.match(/^(\S+?)\(\d+,\d+\):/);
  if (m) files.add(m[1]);
}

console.log(`tsc exit ${status} · total \`error TS\` lines: ${errorLines.length}`);
for (const [code, n] of [...byCode].sort((a, b) => b[1] - a[1])) {
  console.log(`      ${n} x ${code}`);
}
console.log(`files carrying at least one error: ${files.size} of ${floor}`);
console.log('--- verbatim ---');
for (const l of errorLines) console.log(l);
