#!/usr/bin/env node
/**
 * unit-673 arm — Theseus, 2026-12-23.
 *
 * Drives the four cells fixed in PREREG.md against `scripts/verify-harness-typecheck.mjs`, plus the
 * three filesystem census legs (P3, P4, P5).
 *
 * Every plant goes inside THIS unit's own directory and is removed by the arm. The baseline cell is
 * driven first and re-driven last, and the two are diffed, so "the subject was returned" is a
 * reading rather than a claim.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const unitDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(unitDir, '..', '..', '..');
const researchDir = path.join(repoRoot, 'docs', 'research');
const capturesDir = path.join(unitDir, 'captures');
fs.mkdirSync(capturesDir, { recursive: true });

const GATE = path.join('scripts', 'verify-harness-typecheck.mjs');

/**
 * The known positive. A module with NO imports on purpose: the only thing that differs between the
 * depth-2 cell and the depth-1 cell must be which population leg can see the file. A relative import
 * would itself be depth-sensitive (unit-671 §6) and would confound exactly the axis under test.
 */
const KP_TS = `// unit-673 known positive. Planted by arm.mjs, removed by arm.mjs. Not a harness.
// One unambiguous type error, no imports, so its redness is a property of the FILE and not of where
// the file sits.
export {};
const n: number = 'this is not a number';
void n;
`;

/** The cell-D plant: a NEW .test.tsx at depth 1, absent from EXTERNAL_RUN_PATH. Type-clean. */
const KP_TSX = `// unit-673 cell D plant. A new .test.tsx at depth 1 that is NOT on EXTERNAL_RUN_PATH.
// Deliberately type-CLEAN: the cell reads the gate's population arithmetic, not an error count.
export {};
const s: string = 'clean';
void s;
`;

function runGate(label) {
  let stdout = '';
  let stderr = '';
  let code = 0;
  try {
    stdout = execFileSync('node', [GATE], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 300000,
    });
  } catch (err) {
    code = typeof err.status === 'number' ? err.status : -1;
    stdout = err.stdout ?? '';
    stderr = err.stderr ?? '';
  }
  const body = `=== unit-673 cell ${label} ===\n--- exit: ${code}\n--- stdout ---\n${stdout}--- stderr ---\n${stderr}`;
  fs.writeFileSync(path.join(capturesDir, `cell-${label}.out`), body);
  console.log(`cell ${label}: exit ${code}`);
  return { code, stdout, stderr, body };
}

/**
 * Strip the exit line AND the cell-label header so two captures can be compared on their printed
 * figures alone.
 *
 * The first draft stripped only `--- exit:` and left `=== unit-673 cell <label> ===` in — a field
 * this arm itself writes differently per cell, so EVERY cross-cell comparison came back `false` by
 * construction and both P1 and the restoration leg published an unreadable `false`
 * (`captures/VERDICT-wrong-predicate.out`, kept). The fix is this filter; the finding is that a
 * comparison predicate including a field guaranteed to differ is the same defect as the one under
 * study here, pointing the other way: a `false` nobody can read instead of an `OK` nobody can read.
 */
const figuresOf = (body) =>
  body
    .split('\n')
    .filter((l) => !l.startsWith('--- exit:') && !/^=== unit-673 cell /.test(l))
    .join('\n');

// ── Census legs, driven before anything is planted ────────────────────────────

const TEST_LIKE = ['.test.ts', '.test.tsx', '.test.mts', '.test.cts', '.test.js', '.test.jsx', '.spec.ts', '.spec.tsx', '.spec.js'];
const isTestLike = (name) => TEST_LIKE.some((s) => name.endsWith(s));

/** Full recursive walk below docs/research/, recording each hit's depth and whether it is in captures/. */
function censusAll() {
  const hits = [];
  const walk = (dir, depth, underCaptures) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        walk(full, depth + 1, underCaptures || e.name === 'captures');
      } else if (e.isFile() && isTestLike(e.name)) {
        hits.push({
          rel: path.relative(repoRoot, full),
          depth,
          underCaptures,
          suffix: TEST_LIKE.find((s) => e.name.endsWith(s)),
        });
      }
    }
  };
  // depth 1 == a file directly inside docs/research/<unit>/
  for (const e of fs.readdirSync(researchDir, { withFileTypes: true })) {
    if (e.isDirectory()) walk(path.join(researchDir, e.name), 1, e.name === 'captures');
  }
  return hits;
}

const census = censusAll();
const HARNESS_SUFFIXES = ['.test.ts', '.test.tsx'];

const p3 = census.filter((h) => h.depth >= 2 && !h.underCaptures);
const p4 = census.filter((h) => h.depth === 1 && !HARNESS_SUFFIXES.includes(h.suffix));
const p5 = census.filter((h) => h.underCaptures);

const censusReport = [
  '=== unit-673 census legs (filesystem only, no compiler) ===',
  `total test-like files below docs/research/: ${census.length}`,
  `  depth 1, suffix in HARNESS_SUFFIXES (the gate's declared family): ${census.filter((h) => h.depth === 1 && HARNESS_SUFFIXES.includes(h.suffix) && !h.underCaptures).length}`,
  '',
  `P3 — depth >= 2, NOT under captures/ (floor >= 1): ${p3.length}`,
  ...p3.map((h) => `  depth ${h.depth}  ${h.rel}`),
  '',
  `P4 — depth 1, suffix OUTSIDE HARNESS_SUFFIXES (floor >= 1): ${p4.length}`,
  ...p4.map((h) => `  ${h.suffix}  ${h.rel}`),
  '',
  `P5 — anything under a captures/ directory (floor >= 1): ${p5.length}`,
  ...p5.slice(0, 40).map((h) => `  depth ${h.depth}  ${h.rel}`),
  p5.length > 40 ? `  … and ${p5.length - 40} more` : '',
  '',
  'Suffix tally across all hits:',
  ...TEST_LIKE.map((s) => `  ${s}: ${census.filter((h) => h.suffix === s).length}`),
  '',
].join('\n');
fs.writeFileSync(path.join(capturesDir, 'census.out'), censusReport);
console.log(censusReport);

// ── Cell A: baseline, committed tree ──────────────────────────────────────────
const cellA = runGate('A-baseline');

// ── Cell B: depth-2 plant (P1) ────────────────────────────────────────────────
const nestedDir = path.join(unitDir, 'nested');
const depth2 = path.join(nestedDir, 'kp.test.ts');
fs.mkdirSync(nestedDir, { recursive: true });
fs.writeFileSync(depth2, KP_TS);
const cellB = runGate('B-depth2-plant');
fs.rmSync(nestedDir, { recursive: true, force: true });

// ── Cell C: depth-1 plant, SAME BYTES (P2, the known positive) ────────────────
const depth1 = path.join(unitDir, 'kp.test.ts');
fs.writeFileSync(depth1, KP_TS);
const cellC = runGate('C-depth1-plant');
fs.rmSync(depth1, { force: true });

// ── Cell D: a new .test.tsx at depth 1, not on EXTERNAL_RUN_PATH ──────────────
const newTsx = path.join(unitDir, 'kp-new.test.tsx');
fs.writeFileSync(newTsx, KP_TSX);
const cellD = runGate('D-new-tsx-plant');
fs.rmSync(newTsx, { force: true });

// ── Cell A': baseline re-driven, diffed against cell A ────────────────────────
const cellA2 = runGate('A2-baseline-restored');

const restored = figuresOf(cellA.body) === figuresOf(cellA2.body);
const bIdenticalToA = figuresOf(cellB.body) === figuresOf(cellA.body);

/**
 * Known negative for the comparison predicate itself. After the first draft returned `false` for
 * every pair, a `true` from this predicate is only readable if the predicate can still say `false`
 * about two captures that genuinely differ. Cell C differs from cell A in its printed figures
 * (family 13 vs 12) as well as its exit, so this MUST be false. If it is true, the predicate has
 * been over-stripped and P1's `true` is unreadable.
 */
const predicateCanSayFalse = figuresOf(cellA.body) !== figuresOf(cellC.body);

const verdict = [
  '=== unit-673 VERDICT LINE ===',
  `P1 depth-2 plant invisible to BOTH legs (cell B figures == cell A figures): ${bIdenticalToA} · B exit ${cellB.code} (A exit ${cellA.code})`,
  `P2 same bytes at depth 1 go RED (known positive carries the property): ${cellC.code === 1} · C exit ${cellC.code}`,
  `P3 depth>=2 test-like outside captures/: ${p3.length} (floor >= 1 ⇒ ${p3.length >= 1 ? 'HIT' : 'MISS'})`,
  `P4 depth-1 suffix outside HARNESS_SUFFIXES: ${p4.length} (floor >= 1 ⇒ ${p4.length >= 1 ? 'HIT' : 'MISS'})`,
  `P5 test-like under captures/: ${p5.length} (floor >= 1 ⇒ ${p5.length >= 1 ? 'HIT' : 'MISS'})`,
  `cell D new .test.tsx at depth 1: exit ${cellD.code} (Daedalus's claim: REFUSED, exit 2 ⇒ ${cellD.code === 2 ? 'reproduces' : 'does NOT reproduce'})`,
  `restoration: baseline re-drive figure-identical to first drive: ${restored}`,
  `predicate known negative (cell A vs cell C MUST differ): ${predicateCanSayFalse}${predicateCanSayFalse ? '' : '  ← PREDICATE OVER-STRIPPED, P1 UNREADABLE'}`,
  '',
].join('\n');
fs.writeFileSync(path.join(capturesDir, 'VERDICT.out'), verdict);
console.log(verdict);
