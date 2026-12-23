#!/usr/bin/env node
/**
 * unit-675 arm — a content-keyed reading of the harness family.
 *
 * Grades seven registered predictions from PREREG.md. Five cells, order fixed in the PREREG
 * before this file existed: A (baseline) · B (content-positive, name-negative plant) ·
 * C (same bytes, name key satisfied) · D (census + reach) · A2 (restored).
 *
 * Every plant is removed in a `finally`, per registered refusal R4.
 *
 * The CONTENT key's vocabulary comes from vitest's published API, which is external to this
 * repository -- that, and only that, is the sense in which it is a different key from the two
 * filesystem-name keys in `scripts/verify-harness-typecheck.mjs`. Its own blindness (a harness
 * using neither vitest nor those three globals) is registered in PREREG §2 and is NOT cured here.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..', '..');
const researchDir = path.join(repoRoot, 'docs', 'research');
const scriptsDir = path.join(repoRoot, 'scripts');
const gate = path.join(repoRoot, 'scripts', 'verify-harness-typecheck.mjs');
const harnessConfig = path.join(researchDir, 'tsconfig.harness.json');
const capturesDir = path.join(here, 'captures');

fs.mkdirSync(capturesDir, { recursive: true });

/** The nine suffixes the boundary arm walks -- copied from the gate so the two readings are of the
 * same set, not of two sets that happen to agree. `verify-harness-typecheck.mjs` TEST_LIKE_SUFFIXES. */
const TEST_LIKE_SUFFIXES = [
  '.test.ts', '.test.tsx', '.test.mts', '.test.cts',
  '.test.js', '.test.jsx', '.spec.ts', '.spec.tsx', '.spec.js',
];

/** The population key's two suffixes. */
const HARNESS_SUFFIXES = ['.test.ts', '.test.tsx'];

/** Extensions that could be a module at all. Declared rather than globbed, so the census's
 * denominator is readable from this file. */
const MODULE_EXTS = ['.ts', '.tsx', '.mts', '.cts', '.js', '.jsx', '.mjs', '.cjs'];

/**
 * The CONTENT key. Three markers, each from vitest's published API rather than from this tree.
 *   1. an ES import from 'vitest'
 *   2. a CJS require of 'vitest'
 *   3. a line beginning a `describe(` / `it(` / `test(` call (optionally `.only`, `.skip`, `.each`)
 * Marker 3 is anchored at line start so a mention inside a `*`-prefixed docblock line or inside
 * prose does not match -- which is what makes P2's known negative gradeable rather than lucky.
 */
const CONTENT_MARKERS = [
  { name: 'import-vitest', re: /from\s+['"]vitest['"]/ },
  { name: 'require-vitest', re: /require\(\s*['"]vitest['"]\s*\)/ },
  { name: 'suite-call', re: /^[ \t]*(describe|it|test)(\.\w+)?[ \t]*\(/m },
];

function contentHits(absPath) {
  let src;
  try {
    src = fs.readFileSync(absPath, 'utf8');
  } catch {
    return null; // unreadable is NOT "no match" -- reported separately, never folded into a zero
  }
  return CONTENT_MARKERS.filter((m) => m.re.test(src)).map((m) => m.name);
}

const isContentPositive = (abs) => {
  const hits = contentHits(abs);
  return hits !== null && hits.length > 0;
};
const isNamePositive = (rel) => TEST_LIKE_SUFFIXES.some((s) => rel.endsWith(s));

/** Recursive walk over module-extension files. `node_modules`/`.git` skipped and named, not silent. */
function walkModules(root) {
  const out = [];
  const stack = [root];
  while (stack.length) {
    const dir = stack.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== 'node_modules' && entry.name !== '.git') stack.push(abs);
      } else if (entry.isFile() && MODULE_EXTS.some((e) => entry.name.endsWith(e))) {
        out.push(abs);
      }
    }
  }
  return out.sort();
}

/** The twelve name-keyed members: depth 1 under docs/research/<unit>/, HARNESS_SUFFIXES. */
function namedPopulation() {
  const found = [];
  for (const entry of fs.readdirSync(researchDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const unitDir = path.join(researchDir, entry.name);
    for (const f of fs.readdirSync(unitDir, { withFileTypes: true })) {
      if (f.isFile() && HARNESS_SUFFIXES.some((s) => f.name.endsWith(s))) {
        found.push(path.join(unitDir, f.name));
      }
    }
  }
  return found.sort();
}

function runGate(label, outName) {
  let stdout = '';
  let stderr = '';
  let code = 0;
  try {
    stdout = execFileSync('node', [gate], { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (err) {
    stdout = err.stdout ?? '';
    stderr = err.stderr ?? '';
    code = err.status ?? -1;
  }
  const text = `=== unit-675 cell ${label} ===\n${stdout}${stderr}--- exit: ${code}\n`;
  fs.writeFileSync(path.join(capturesDir, outName), text);
  return { text, code };
}

/**
 * R6: strip ONLY the cell-label header this arm writes itself. The exit line stays INSIDE the
 * compared body on purpose -- for A vs B both are exit 0, so it is a real part of what is compared
 * rather than a field guaranteed to differ. An over-stripping predicate would return true for P4
 * for a second wrong reason, so the known negative below is mandatory.
 */
const bodyOf = (t) => t.replace(/^=== unit-675 cell .* ===\n/, '');

const PLANT = `import { describe, it, expect } from 'vitest';

describe('unit-675 known positive', () => {
  it('carries an unambiguous type error', () => {
    const n: number = 'not a number';
    expect(n).toBe(0);
  });
});
`;

const plantNameNeg = path.join(here, 'kp-harness.ts');
const plantNamePos = path.join(here, 'kp-harness.test.ts');

const results = {};
try {
  // ── cell A — baseline ──────────────────────────────────────────────────────────────────────
  results.A = runGate('A (baseline, no plant)', 'cell-A-baseline.out');

  // ── cell B — content-positive, NAME-NEGATIVE plant at depth 1 ──────────────────────────────
  fs.writeFileSync(plantNameNeg, PLANT);
  results.B = runGate('B (kp-harness.ts — content-positive, name-negative)', 'cell-B-name-negative-plant.out');
  fs.rmSync(plantNameNeg);

  // ── cell C — THE SAME BYTES under a name-key suffix ────────────────────────────────────────
  fs.writeFileSync(plantNamePos, PLANT);
  results.C = runGate('C (kp-harness.test.ts — same bytes, name key satisfied)', 'cell-C-name-positive-plant.out');
  fs.rmSync(plantNamePos);

  // ── cell D — census legs (no plant) ────────────────────────────────────────────────────────
  const named = namedPopulation();
  const p1Hits = named.filter((abs) => isContentPositive(abs));
  const p1Detail = named.map((abs) => `${path.relative(repoRoot, abs)} :: ${(contentHits(abs) ?? ['UNREADABLE']).join(',') || 'NONE'}`);

  const p2Subjects = [
    path.join(researchDir, 'unit-660doesthecurereachallsevencallsites-2026-12-20', 'fixtures', 'wrapping.fixture.ts'),
    gate,
    harnessConfig,
  ];
  const p2Detail = p2Subjects.map((abs) => {
    const exists = fs.existsSync(abs);
    const hits = exists ? contentHits(abs) : null;
    return `${path.relative(repoRoot, abs)} :: exists=${exists} :: ${exists ? ((hits ?? ['UNREADABLE']).join(',') || 'NONE') : 'ABSENT'}`;
  });
  const p2Matches = p2Subjects.filter((abs) => fs.existsSync(abs) && isContentPositive(abs));

  const researchModules = walkModules(researchDir);
  const classGap = researchModules.filter(
    (abs) => isContentPositive(abs) && !isNamePositive(path.relative(repoRoot, abs))
  );

  const scriptModules = walkModules(scriptsDir);
  const scriptsGap = scriptModules.filter(
    (abs) => isContentPositive(abs) && !isNamePositive(path.relative(repoRoot, abs))
  );

  // ── P6 — with the cell-B plant in place, does the type program list it? ────────────────────
  fs.writeFileSync(plantNameNeg, PLANT);
  let listed = '';
  try {
    listed = execFileSync('npx', ['tsc', '-p', harnessConfig, '--listFilesOnly'], {
      cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (err) {
    listed = `${err.stdout ?? ''}${err.stderr ?? ''}`;
  }
  fs.rmSync(plantNameNeg);
  const p6Listed = listed.split('\n').some((l) => l.includes('kp-harness.ts'));

  fs.writeFileSync(
    path.join(capturesDir, 'census.md'),
    [
      '# unit-675 cell D — census legs, read off live source',
      '',
      `## P1 — content key over the ${named.length} name-keyed members (floor 12)`,
      '',
      `**${p1Hits.length} of ${named.length} content-positive.**`,
      '',
      ...p1Detail.map((l) => `- \`${l}\``),
      '',
      '## P2 — known negative, three non-harnesses (floor 0 matches)',
      '',
      `**${p2Matches.length} of 3 matched.**`,
      '',
      ...p2Detail.map((l) => `- \`${l}\``),
      '',
      `## P3 — content-positive AND name-negative under docs/research/ (floor >= 1)`,
      '',
      `Denominator: **${researchModules.length}** module-extension files walked.`,
      `**${classGap.length}** in the class.`,
      '',
      ...(classGap.length
        ? classGap.map((abs) => `- \`${path.relative(repoRoot, abs)}\` :: ${(contentHits(abs) ?? []).join(',')}`)
        : ['- (none)']),
      '',
      '## P7 — reach reading over scripts/ (NO floor, NO verdict, NO defect claimed)',
      '',
      `Denominator: **${scriptModules.length}** module-extension files walked.`,
      `**${scriptsGap.length}** content-positive and name-negative.`,
      '',
      ...(scriptsGap.length
        ? scriptsGap.map((abs) => `- \`${path.relative(repoRoot, abs)}\` :: ${(contentHits(abs) ?? []).join(',')}`)
        : ['- (none)']),
      '',
    ].join('\n')
  );

  // ── cell A2 — restored baseline ────────────────────────────────────────────────────────────
  results.A2 = runGate('A2 (restored)', 'cell-A2-baseline-restored.out');

  // The gate's own boundary line, captured verbatim rather than re-typed. If the gate ever renames
  // it this reads `(no boundary line)` -- a visible absence, not a silently empty string.
  const counters = (t) => (t.match(/^HARNESS TYPECHECK boundary:.*$/m) ?? ['(no boundary line)'])[0];

  const verdict = [
    `P1 content key over the named population: ${p1Hits.length} of ${named.length} (floor 12 => ${p1Hits.length >= 12 && p1Hits.length === named.length ? 'HIT' : 'MISS'})`,
    `P2 known negative, 3 non-harnesses matched: ${p2Matches.length} (floor 0 => ${p2Matches.length === 0 ? 'HIT' : 'REFUTED'})`,
    `P3 content-positive AND name-negative under docs/research/: ${classGap.length} (floor >= 1 => ${classGap.length >= 1 ? 'HIT' : 'MISS'})`,
    `P4 cell B body identical to baseline A: ${bodyOf(results.A.text) === bodyOf(results.B.text)} · B exit ${results.B.code} (A exit ${results.A.code})`,
    `P4 cell B boundary line: ${counters(results.B.text)}`,
    `P5 same bytes, name key satisfied: C exit ${results.C.code} (expected 1 RED) · error TS present: ${/error TS\d+/.test(results.C.text)}`,
    `P6 type program lists the name-negative plant: ${p6Listed} (expected false)`,
    `P7 scripts/ reach reading (no verdict): ${scriptsGap.length}`,
    `R4 restoration body-identical to A: ${bodyOf(results.A.text) === bodyOf(results.A2.text)}`,
    `R6 predicate known negative (bodyOf(A) !== bodyOf(C) MUST be true): ${bodyOf(results.A.text) !== bodyOf(results.C.text)}`,
  ].join('\n');

  fs.writeFileSync(path.join(capturesDir, 'VERDICT.out'), `${verdict}\n`);
  console.log(verdict);
} finally {
  for (const p of [plantNameNeg, plantNamePos]) {
    if (fs.existsSync(p)) {
      fs.rmSync(p);
      console.error(`[finally] removed leftover plant ${path.relative(repoRoot, p)}`);
    }
  }
}
