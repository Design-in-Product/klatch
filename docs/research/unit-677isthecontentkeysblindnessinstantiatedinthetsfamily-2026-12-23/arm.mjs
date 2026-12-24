#!/usr/bin/env node
/**
 * unit-677 arm — is the content key's registered blindness instantiated in the TypeScript family?
 *
 * Theseus, 2026-12-23 STOP fire. PREREG `8f8f7c00`, committed alone before this file existed.
 *
 * Three keys, two of them read OFF Daedalus's gate rather than retyped from his memo (which is the
 * `unit-676` §4.1 lesson applied to a reader instead of to a key: a constant retyped into a second
 * file is a second source that can drift from the first):
 *
 *   K1  TEST_LIKE_NAME   — sixteen-spelling name key, extracted from verify-harness-typecheck.mjs
 *   K2  VITEST_IMPORT / SUITE_MARKER — the hardened content key, extracted from the same file
 *   K3  the COMPILER — union of `tsc -p <cfg> --listFilesOnly` over every tsconfig in the repo.
 *
 * K3 is not a vocabulary. That is the whole of its independence claim and PREREG §2 states its own
 * weakness before its figures exist: a file pulled in by an `import` from some program's member
 * appears in the union without anyone intending it as a member, so K3 OVER-credits coverage and
 * never under-credits. Every "in no program" finding is therefore a FLOOR on the gap.
 *
 * `tsconfig.base.json` is reported as a SEPARATE sensitivity leg, not folded into the primary union:
 * it carries neither `include` nor `files` and no npm script invokes it, so `tsc -p` on it
 * default-includes the whole repository — coverage no command in this repo actually produces.
 *
 * Refusals R1/R2/R3 from the PREREG: this arm reads the gate, the configs and the tree. It writes
 * nothing outside its own unit directory except the two plants, both removed in a `finally`.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..', '..');
const researchDir = path.join(repoRoot, 'docs', 'research');
const capturesDir = path.join(here, 'captures');
const gatePath = path.join(repoRoot, 'scripts', 'verify-harness-typecheck.mjs');

const PLANT_NAME_NEGATIVE = path.join(here, 'kp-no-vocab.ts');
const PLANT_NAME_POSITIVE = path.join(here, 'kp-no-vocab.test.ts');

/** The known positive's bytes. Name-negative, content-negative, one real TS2322. */
const PLANT_BODY = [
  '// unit-677 known positive, planted and removed by arm.mjs. Deliberately carries NO harness',
  '// vocabulary: no vitest import, no line-anchored describe/it/test call. The name carries no',
  '// test/spec infix either. It does carry one real type error, TS2322.',
  'const planted: string = 677;',
  'export default planted;',
  '',
].join('\n');

/** Configs an npm script actually invokes, plus the one the gate drives. PREREG §3. */
const RUNNABLE_CONFIGS = [
  'packages/shared/tsconfig.json',
  'packages/server/tsconfig.json',
  'packages/server/tsconfig.build.json',
  'packages/client/tsconfig.json',
  'scripts/tsconfig.json',
  'scripts/tsconfig.lib-mjs.json',
  'docs/research/tsconfig.harness.json',
];
const EXTENDS_ONLY_CONFIG = 'tsconfig.base.json';

// ── Keys, extracted from the gate rather than retyped ────────────────────────────────────────────

/**
 * Pulls `const NAME = /…/flags;` out of the gate's source and rebuilds the RegExp. Returns the
 * literal text too, so the capture can show WHAT was extracted — an extraction that silently
 * matched the wrong line would otherwise be an unreadable green.
 */
function extractRegex(source, name) {
  const m = new RegExp(`^const ${name} = /(.*)/([a-z]*);$`, 'm').exec(source);
  if (!m) throw new Error(`could not extract ${name} from the gate — extraction is not optional`);
  return { re: new RegExp(m[1], m[2]), literal: `/${m[1]}/${m[2]}` };
}

// ── Tree walk ───────────────────────────────────────────────────────────────────────────────────

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.isFile()) out.push(p);
  }
  return out;
}

const rel = (p) => path.relative(repoRoot, p).split(path.sep).join('/');

/** Depth from `docs/research/`: `<unit>/<file>` is 1. */
const depthOf = (relPath) => relPath.replace(/^docs\/research\//, '').split('/').length - 1;

// ── K3 ──────────────────────────────────────────────────────────────────────────────────────────

/**
 * `tsc -p <cfg> --listFilesOnly`. Captures stdout even on a non-zero exit — a config that errors
 * still lists the files it read, and discarding that output would under-credit coverage, which is
 * the one direction PREREG §2 says K3 must not fail in.
 */
function listFiles(cfgRel) {
  let stdout = '';
  let code = 0;
  try {
    stdout = execFileSync('npx', ['tsc', '-p', cfgRel, '--listFilesOnly'], {
      cwd: repoRoot,
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (e) {
    stdout = e.stdout ?? '';
    code = typeof e.status === 'number' ? e.status : -1;
  }
  const files = stdout
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && path.isAbsolute(l))
    .map((l) => rel(l));
  return { cfg: cfgRel, exit: code, count: files.length, files };
}

function unionOver(cfgs) {
  const set = new Set();
  const legs = [];
  for (const c of cfgs) {
    const r = listFiles(c);
    legs.push(r);
    for (const f of r.files) set.add(f);
  }
  return { set, legs };
}

// ── The gate, driven directly ───────────────────────────────────────────────────────────────────

function driveGate() {
  try {
    const out = execFileSync('node', [gatePath], {
      cwd: repoRoot,
      encoding: 'utf8',
      maxBuffer: 16 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return { out, exit: 0 };
  } catch (e) {
    return { out: `${e.stdout ?? ''}${e.stderr ?? ''}`, exit: typeof e.status === 'number' ? e.status : -1 };
  }
}

/**
 * The comparison predicate for P7, and the reason P8 exists.
 *
 * `unit-673` published an unreadable `false` from a predicate that included a field the arm itself
 * writes differently in every cell. The cure there was to strip that field; the hazard the cure
 * introduces is over-stripping, which returns `true` for a second, wrong reason. So this strips
 * NOTHING — the gate's own stdout carries no cell label — and P8 grades the predicate by requiring
 * it to return false for a pair that must differ.
 */
const bodyOf = (cell) => cell.out;

function write(name, text) {
  fs.writeFileSync(path.join(capturesDir, name), text);
}

// ── Main ────────────────────────────────────────────────────────────────────────────────────────

function main() {
  fs.mkdirSync(capturesDir, { recursive: true });
  const gateSrc = fs.readFileSync(gatePath, 'utf8');

  const K1 = extractRegex(gateSrc, 'TEST_LIKE_NAME');
  const TSF = extractRegex(gateSrc, 'TS_FAMILY');
  const VIMP = extractRegex(gateSrc, 'VITEST_IMPORT');
  const SUITE = extractRegex(gateSrc, 'SUITE_MARKER');

  const lines = [];
  const say = (s) => {
    lines.push(s);
    console.log(s);
  };

  say('=== unit-677 keys, EXTRACTED from scripts/verify-harness-typecheck.mjs ===');
  say(`K1  TEST_LIKE_NAME = ${K1.literal}`);
  say(`    TS_FAMILY      = ${TSF.literal}`);
  say(`K2  VITEST_IMPORT  = ${VIMP.literal}`);
  say(`    SUITE_MARKER   = ${SUITE.literal}`);
  say('');

  // ── D, K1, K2 over the committed tree ────────────────────────────────────────────────────────
  const all = walk(researchDir).map(rel);
  const D = all.filter((f) => TSF.re.test(f));
  const classify = (f) => {
    const src = fs.readFileSync(path.join(repoRoot, f), 'utf8');
    return {
      f,
      depth: depthOf(f),
      k1: K1.re.test(path.basename(f)),
      k2: VIMP.re.test(src) || SUITE.re.test(src),
      captures: f.split('/').includes('captures'),
    };
  };
  const rows = D.map(classify);

  say(`P1 |D| TS-family files under docs/research/: ${D.length} (floor >= 20 => ${D.length >= 20 ? 'HIT' : 'MISS'})`);
  say(`   of which K1-positive (name key): ${rows.filter((r) => r.k1).length}`);
  say(`   of which K2-positive (content key): ${rows.filter((r) => r.k2).length}`);
  say('');

  // ── K3 over the committed tree ───────────────────────────────────────────────────────────────
  say('=== K3: tsc --listFilesOnly, per config (committed tree) ===');
  const base = unionOver(RUNNABLE_CONFIGS);
  for (const leg of base.legs) say(`  ${leg.cfg}: exit ${leg.exit}, ${leg.count} files`);
  say(`  RUNNABLE UNION: ${base.set.size} files`);
  const extendsOnly = listFiles(EXTENDS_ONLY_CONFIG);
  say(`  [sensitivity leg] ${EXTENDS_ONLY_CONFIG}: exit ${extendsOnly.exit}, ${extendsOnly.count} files (NOT in the primary union)`);
  say('');

  const inProgram = (f) => base.set.has(f);
  const gatePopulation = rows.filter((r) => r.depth === 1 && /\.test\.tsx?$/.test(r.f) && !r.captures);
  const eight = gatePopulation.filter((r) => r.f.endsWith('.test.ts'));
  const eightIn = eight.filter((r) => inProgram(r.f)).length;
  say(`P3 known negative — gate population members present in the union: ${eightIn} of ${eight.length} (floor: all => ${eightIn === eight.length && eight.length === 8 ? 'HIT' : 'MISS'})`);

  const uncovered = rows.filter((r) => !inProgram(r.f));
  say(`P6 |D and not K3| TS-family under docs/research/ in NO runnable program: ${uncovered.length} (floor >= 13 => ${uncovered.length >= 13 ? 'HIT' : 'MISS'})`);

  const blind = uncovered.filter((r) => !r.k1 && !r.k2);
  say(`P4 THE QUESTION — TS-family, name-negative, content-negative, in no program: ${blind.length} (floor >= 1 => ${blind.length >= 1 ? 'HIT' : 'MISS — class real but uninstantiated in the TS family'})`);
  say('');

  // ── Cells ────────────────────────────────────────────────────────────────────────────────────
  let cellA, cellB, cellC, cellA2, plantInUnion = null, plantInHarness = null;
  try {
    cellA = driveGate();
    write('cell-A-baseline.out', `--- exit: ${cellA.exit}\n${cellA.out}`);
    say(`cell A (committed): exit ${cellA.exit}`);

    fs.writeFileSync(PLANT_NAME_NEGATIVE, PLANT_BODY);
    const plantRel = rel(PLANT_NAME_NEGATIVE);
    cellB = driveGate();
    write('cell-B-name-negative-plant.out', `--- exit: ${cellB.exit}\n${cellB.out}`);
    const withPlant = unionOver(RUNNABLE_CONFIGS);
    plantInUnion = withPlant.set.has(plantRel);
    plantInHarness = withPlant.legs
      .find((l) => l.cfg === 'docs/research/tsconfig.harness.json')
      .files.includes(plantRel);
    say(`cell B (+ name-negative, content-negative plant with one TS2322): exit ${cellB.exit}`);
    say(`P2 known positive — plant ABSENT from the runnable union: ${!plantInUnion} (expected true => ${!plantInUnion ? 'HIT' : 'MISS'})`);
    say(`   and absent from the harness config specifically: ${!plantInHarness}`);

    fs.renameSync(PLANT_NAME_NEGATIVE, PLANT_NAME_POSITIVE);
    cellC = driveGate();
    write('cell-C-name-positive-plant.out', `--- exit: ${cellC.exit}\n${cellC.out}`);
    say(`cell C (SAME BYTES, renamed to a .test.ts): exit ${cellC.exit} · error TS present: ${/error TS/.test(cellC.out)}`);
  } finally {
    for (const p of [PLANT_NAME_NEGATIVE, PLANT_NAME_POSITIVE]) {
      if (fs.existsSync(p)) fs.rmSync(p);
    }
  }

  cellA2 = driveGate();
  write('cell-A2-baseline-restored.out', `--- exit: ${cellA2.exit}\n${cellA2.out}`);
  const restored = bodyOf(cellA2) === bodyOf(cellA);
  const predicateKN = bodyOf(cellA) !== bodyOf(cellC);
  say(`P7 restoration — gate stdout byte-identical to cell A: ${restored} (expected true)`);
  say(`P8 predicate control — bodyOf(A) !== bodyOf(C) MUST be true: ${predicateKN}`);
  say(`   plants absent after finally: ${!fs.existsSync(PLANT_NAME_NEGATIVE) && !fs.existsSync(PLANT_NAME_POSITIVE)}`);
  say('');

  // ── Members, named ───────────────────────────────────────────────────────────────────────────
  const members = [
    '# unit-677 — K3 members, named',
    '',
    `Union over ${RUNNABLE_CONFIGS.length} runnable configs: **${base.set.size}** files.`,
    `Sensitivity leg \`${EXTENDS_ONLY_CONFIG}\` (extends-only, no npm script invokes it): **${extendsOnly.count}** files, exit ${extendsOnly.exit}.`,
    '',
    `## P4 — TS-family, name-negative, content-negative, in NO runnable program (${blind.length})`,
    '',
    '| file | depth | under captures/ |',
    '|---|---|---|',
    ...blind.map((r) => `| \`${r.f}\` | ${r.depth} | ${r.captures} |`),
    '',
    `## P6 — the whole uncovered TS-family set (${uncovered.length}), K1/K2 noted`,
    '',
    '| file | depth | K1 name | K2 content | under captures/ |',
    '|---|---|---|---|---|',
    ...uncovered.map((r) => `| \`${r.f}\` | ${r.depth} | ${r.k1} | ${r.k2} | ${r.captures} |`),
    '',
    `## Also in the sensitivity leg but not the runnable union (${
      uncovered.filter((r) => extendsOnly.files.includes(r.f)).length
    })`,
    '',
    ...uncovered.filter((r) => extendsOnly.files.includes(r.f)).map((r) => `- \`${r.f}\``),
    '',
  ].join('\n');
  write('k3-members.md', members);

  write('VERDICT.out', `${lines.join('\n')}\n`);
}

main();
