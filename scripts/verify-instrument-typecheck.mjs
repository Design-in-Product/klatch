#!/usr/bin/env node
/**
 * `npm run typecheck:instruments` — the research INSTRUMENT family's type gate.
 *
 * Population: `docs/research/<unit>/<file>.mts` — the driver scripts that plant fixtures,
 * `execFileSync` a subject, compare figures and print a verdict line. Test-like code, not harnesses.
 * The harness family (depth-1 `.test.ts`, written without the glob's star-slash so this docblock
 * does not close itself early -- which the first draft did, and `node --check` caught it before the
 * file ran once) has its own gate and its own counters; see
 * `verify-harness-typecheck.mjs` and `docs/research/tsconfig.instruments.json` for why these are two
 * programs and not one wider glob.
 *
 * ── Why this is not `tsc -p docs/research/tsconfig.instruments.json` ─────────────────────────────
 *
 * Because that command cannot tell a clean program from an empty one. A glob that silently matched 3
 * of 63 prints the same `0 errors` as a glob that matched all 63, and this repository has been
 * caught by exactly that shape twice inside one day (`unit-672`: both population legs read
 * `.test.ts` alone, so a complete census of 8 was published over a family of 12; `unit-673` §2: a
 * planted `TS2322` two levels down left stdout byte-identical). The harness config's own comment
 * names the hazard by name — "the same hazard as the `BARE 0` a dead launch-turn reader prints".
 *
 * So the error count is gated on a population agreement, and the two readings are taken under keys
 * that cannot both be wrong in the same way:
 *
 *   - FLOOR: a filesystem walk of `docs/research/<unit>/` for `.mts` files. Knows nothing about
 *     TypeScript.
 *   - PROGRAM: `tsc --listFilesOnly`, filtered to the same shape. The compiler's own answer about
 *     what it reads.
 *
 * They are reported separately and must agree. A file in the FLOOR and absent from the PROGRAM is
 * the dangerous direction — code this gate claims to cover and does not — and it refuses at exit 2
 * naming the files. The reverse direction (in the program, not in the floor) is reported too: it
 * means `tsc` pulled a file in through an `import`, which over-credits coverage, so the gate prints
 * it rather than letting the counts cancel.
 *
 * ── Known limits, stated rather than left for the next reader ────────────────────────────────────
 *
 *   - Depth. The glob is depth-1 by design: a frozen copy under a `captures/` segment has relative
 *     imports that do not resolve where it sits (`unit-671` §6), so checking one reports a defect
 *     about a directory. A `.mts` instrument placed two levels down outside `captures/` would be
 *     invisible here. There are 0 such files today, counted, and the count is printed every run so
 *     the reading is visibly live rather than silently dead.
 *   - Extension. `.mjs` instruments — 903 at depth 1 — are not covered and cannot be: neither
 *     `allowJs` nor `checkJs` is set. That is a priced third population (`unit-677`: 953 errors over
 *     `scripts/**` + `*.mjs`, 826 of one artefact code), not an oversight.
 *   - This gate grades TYPES. It does not run the instruments and says nothing about whether any of
 *     them still reproduces its published figure.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const researchDir = path.join(repoRoot, 'docs', 'research');
const configPath = path.join(researchDir, 'tsconfig.instruments.json');

const CAPTURES_SEGMENT = 'captures';

/** FLOOR leg: the filesystem's answer. Knows nothing about TypeScript. */
function floorMembers() {
  const out = [];
  const deeper = [];
  for (const unit of fs.readdirSync(researchDir, { withFileTypes: true })) {
    if (!unit.isDirectory()) continue;
    const unitDir = path.join(researchDir, unit.name);
    for (const e of fs.readdirSync(unitDir, { withFileTypes: true })) {
      if (e.isFile() && e.name.endsWith('.mts')) {
        out.push(path.relative(repoRoot, path.join(unitDir, e.name)));
      } else if (e.isDirectory()) {
        // One level further, only to COUNT what the depth-1 glob cannot see.
        walkDeeper(path.join(unitDir, e.name), e.name === CAPTURES_SEGMENT, deeper);
      }
    }
  }
  return { members: out.sort(), deeper };
}

function walkDeeper(dir, underCaptures, acc) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkDeeper(p, underCaptures || e.name === CAPTURES_SEGMENT, acc);
    else if (e.isFile() && e.name.endsWith('.mts')) {
      acc.push({ rel: path.relative(repoRoot, p), underCaptures });
    }
  }
}

/** PROGRAM leg: the compiler's own answer about what it reads. */
function programMembers() {
  let out;
  try {
    out = execFileSync('npx', ['tsc', '-p', configPath, '--listFilesOnly'], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (e) {
    console.error('INSTRUMENT TYPECHECK REFUSED — `tsc --listFilesOnly` did not run, so the');
    console.error('population could not be read and no error count is reported.');
    console.error(`${e.stdout ?? ''}${e.stderr ?? ''}`);
    process.exit(2);
  }
  const members = [];
  for (const line of out.split('\n')) {
    const t = line.trim();
    if (!t) continue;
    const rel = path.relative(repoRoot, path.resolve(repoRoot, t));
    if (rel.startsWith('..')) continue;
    members.push(rel);
  }
  return members;
}

const { members: floor, deeper } = floorMembers();
const program = programMembers();

// Compare on the SAME shape both legs can express: depth-1 `.mts` under docs/research/.
const researchRel = path.relative(repoRoot, researchDir);
const isDepthOneMts = (rel) => {
  if (!rel.endsWith('.mts')) return false;
  const segs = path.relative(researchRel, rel).split(path.sep);
  return segs.length === 2 && !segs.includes('..');
};
const programInShape = program.filter(isDepthOneMts).sort();

const floorSet = new Set(floor);
const programSet = new Set(programInShape);
const missingFromProgram = floor.filter((f) => !programSet.has(f));
const extraInProgram = programInShape.filter((f) => !floorSet.has(f));
// `.mts` files in the program that the glob did not name: `tsc` followed an `import` to them.
//
// Split, because the first run of this gate printed all of them and that was 120+ lines of
// `node_modules/@anthropic-ai/sdk/**.d.mts` burying eight repo-local files. A line nobody reads is
// the same defect as a line nobody prints -- this gate's sibling says so in its own docblock about
// naming depth-1 instruments every run. Vendored declarations are counted; repo files are named.
const pulledInByImport = program.filter((f) => f.endsWith('.mts') && !isDepthOneMts(f));
const pulledInRepo = pulledInByImport.filter((f) => !f.split(path.sep).includes('node_modules'));
const pulledInVendored = pulledInByImport.length - pulledInRepo.length;

console.log(
  `INSTRUMENT TYPECHECK population: floor ${floor.length} · in program ${programInShape.length}` +
    ` · depth-2+ .mts NOT covered by the glob ${deeper.length}` +
    ` (under captures ${deeper.filter((d) => d.underCaptures).length}` +
    ` · outside ${deeper.filter((d) => !d.underCaptures).length})`
);
for (const d of deeper.filter((x) => !x.underCaptures)) {
  console.log(
    `  boundary — a depth-2+ .mts OUTSIDE captures/: ${d.rel}` +
      ' (invisible to this gate AND not named out by a frozen-copy exclusion — read the docblock)'
  );
}

if (missingFromProgram.length || extraInProgram.length) {
  console.error('INSTRUMENT TYPECHECK REFUSED — the two population legs disagree, so a clean error');
  console.error('count here would be a reading of the glob rather than of the instruments.');
  for (const f of missingFromProgram) {
    console.error(`  in the FLOOR, absent from the PROGRAM (claimed, not covered): ${f}`);
  }
  for (const f of extraInProgram) {
    console.error(`  in the PROGRAM, absent from the FLOOR (the walk is wrong): ${f}`);
  }
  process.exit(2);
}

console.log(
  `INSTRUMENT TYPECHECK pulled in by an import, outside the glob: repo ${pulledInRepo.length}` +
    ` · vendored .d.mts ${pulledInVendored} (counted, not named)` +
    ' — coverage is over-credited by these, never under-credited'
);
for (const f of pulledInRepo) {
  console.log(`  note — repo .mts reached through an import, not named by the glob: ${f}`);
}

let tscOut = '';
let tscStatus = 0;
try {
  tscOut = execFileSync('npx', ['tsc', '--noEmit', '-p', configPath], {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
} catch (e) {
  tscStatus = e.status ?? -1;
  tscOut = `${e.stdout ?? ''}${e.stderr ?? ''}`;
}

const errorLines = tscOut.split('\n').filter((l) => /error TS\d+:/.test(l));
if (errorLines.length || tscStatus !== 0) {
  console.error(`INSTRUMENT TYPECHECK FAILED — ${errorLines.length} error(s), tsc exit ${tscStatus}.`);
  for (const l of errorLines) console.error(`  ${l}`);
  process.exit(2);
}

console.log(`INSTRUMENT TYPECHECK OK — ${programInShape.length} instruments, 0 errors.`);
