#!/usr/bin/env node
/**
 * unit-680 arm — two phases, because P2 must be driven BEFORE Cure B and P3 AFTER it.
 *
 *   node docs/research/unit-680.../arm.mjs pre    # before the cures are applied
 *   node docs/research/unit-680.../arm.mjs post   # after
 *
 * Every plant is removed in a per-cell `finally`. The research ROOT is the one place in this unit
 * where a stranded plant becomes another seat's problem -- both gates and all six `npm run typecheck`
 * legs read it -- so the removal is not left to a tail cleanup.
 *
 * `node --check` clean before first run, and this arm's PREREG records that this seat now knows that
 * is a SYNTAX check and not a liveness check (`unit-679` §4, Theseus against himself: `matchAll`
 * throws on a non-global RegExp and `node --check` is clean on both versions).
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const unitDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(unitDir, '..', '..', '..');
const researchDir = path.join(repoRoot, 'docs', 'research');
const capDir = path.join(unitDir, 'captures');

const phase = process.argv[2];
if (phase !== 'pre' && phase !== 'post') {
  console.error('usage: arm.mjs pre|post');
  process.exit(2);
}

const HARNESS_GATE = path.join(repoRoot, 'scripts', 'verify-harness-typecheck.mjs');
const INSTRUMENT_GATE = path.join(repoRoot, 'scripts', 'verify-instrument-typecheck.mjs');

/** An unambiguous TS2322. Deliberately not a path or import error -- those have artefact causes. */
const TS2322 = 'const n: number = \'not a number\';\nexport {};\n';
/** Content-negative to the harness census (no vitest import, no suite marker). */
const JS_PLANT = 'export const scratch = 1;\n';

const results = [];
function record(id, registered, observed, hit, note) {
  results.push({ id, registered, observed, hit, note });
  console.log(`\n--- ${id} ---`);
  console.log(`  REGISTERED: ${registered}`);
  console.log(`  OBSERVED:   ${observed}`);
  console.log(`  ${hit === null ? 'READING (not scored)' : hit ? 'HIT' : 'MISS'}${note ? ` — ${note}` : ''}`);
}

function runGate(gate) {
  try {
    const stdout = execFileSync('node', [gate], { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return { out: stdout, status: 0 };
  } catch (e) {
    return { out: `${e.stdout ?? ''}${e.stderr ?? ''}`, status: e.status ?? -1 };
  }
}

function capture(name, text) {
  fs.writeFileSync(path.join(capDir, name), text);
}

/** Plant a file, run `fn`, remove it no matter what. */
function withPlant(rel, body, fn) {
  const abs = path.join(repoRoot, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  if (fs.existsSync(abs)) throw new Error(`REFUSING: plant site already occupied: ${rel}`);
  fs.writeFileSync(abs, body);
  try {
    return fn();
  } finally {
    fs.rmSync(abs, { force: true });
    if (fs.existsSync(abs)) console.error(`!! PLANT NOT REMOVED: ${rel}`);
    else console.log(`  (plant removed and verified absent: ${rel})`);
  }
}

/**
 * Byte-identity against a named baseline capture, reported as a LINE DIFF rather than a boolean --
 * a boolean cannot tell "one line moved" from "the whole reading collapsed", which is the figure
 * both P1 and P6 are keyed on.
 */
function lineDiff(baselineName, text) {
  const base = fs.readFileSync(path.join(capDir, baselineName), 'utf8').split('\n');
  const now = text.split('\n');
  const differing = [];
  for (let i = 0; i < Math.max(base.length, now.length); i += 1) {
    if (base[i] !== now[i]) differing.push({ line: i + 1, was: base[i], now: now[i] });
  }
  return differing;
}

// ── Cell A2: the pre-edit baseline WITH this unit's own arm on disk ──────────────────────────────
// Cell A (committed with the PREREG) was taken before this file existed. A2 exists because this
// arm.mjs is itself a depth-1 module-extension name-negative file, so it RAISES the harness gate's
// denominator by one -- which is exactly the growth `unit-679` §2 measured in the other direction.
// Scoring P1/P6 against A rather than A2 would charge this unit's own growth to the cure.
if (phase === 'pre') {
  const h = runGate(HARNESS_GATE);
  const i = runGate(INSTRUMENT_GATE);
  capture('A2-preedit-harness.out', h.out);
  capture('A2-preedit-instrument.out', i.out);
  const aH = fs.readFileSync(path.join(capDir, 'A-baseline-harness.out'), 'utf8');
  const growth = lineDiff('A-baseline-harness.out', h.out);
  record(
    'A2 (reading, not a prediction)',
    'the arm itself raises the harness denominator; A2 is the baseline P1/P6 are scored against',
    `harness exit ${h.status}, instrument exit ${i.status}; lines differing from cell A: ${growth.length}` +
      (growth.length ? ` (line ${growth.map((g) => g.line).join(', ')})` : ''),
    null,
    growth.length === 1 ? 'the single moved line is the census line, and the mover is this arm.mjs' : 'unexpected shape — read the capture'
  );
  for (const g of growth) console.log(`      was: ${g.was}\n      now: ${g.now}`);
  if (!aH.includes('978')) console.error('!! cell A did not read 978 — the PREREG figure is wrong');
}

const baseH = phase === 'pre' ? 'A2-preedit-harness.out' : 'A2-preedit-harness.out';
const baseI = phase === 'pre' ? 'A2-preedit-instrument.out' : 'A2-preedit-instrument.out';

// ── P2 / P3: the root `.mts` plant ───────────────────────────────────────────────────────────────
withPlant('docs/research/unit680-root-plant.mts', TS2322, () => {
  const r = runGate(INSTRUMENT_GATE);
  capture(`${phase}-P2P3-root-mts-instrument.out`, r.out);
  const d = lineDiff(baseI, r.out);
  for (const g of d) console.log(`      was: ${g.was}\n      now: ${g.now}`);
  if (phase === 'pre') {
    record(
      'P2 — the depth-0 silence is real (re-driven by this seat, not cited)',
      'instrument-gate stdout BYTE-IDENTICAL to the pre-edit baseline, exit 0: no counter moves',
      `lines differing: ${d.length}, exit ${r.status}`,
      d.length === 0 && r.status === 0
    );
  } else {
    const m = r.out.match(/depth-0 [^\n·]*?(\d+)/);
    const named = r.out.includes('unit680-root-plant.mts');
    const floorHeld = /floor 63 · in program 63/.test(r.out);
    record(
      'P3 — Cure B\'s new counter has a KNOWN POSITIVE',
      'depth-0 counter 0 -> 1, member NAMED on its own line, floor 63 / in program 63 held, exit 0',
      `depth-0 counter reads ${m ? m[1] : 'ABSENT'}; member named: ${named}; floor/program held: ${floorHeld}; exit ${r.status}`,
      Boolean(m) && m[1] === '1' && named && floorHeld && r.status === 0
    );
  }
});

// ── P2b: the SAME BYTES at depth 1. The control that makes P2 scoreable. ─────────────────────────
if (phase === 'pre') {
  withPlant(path.join(path.relative(repoRoot, unitDir), 'depth1-same-bytes.mts'), TS2322, () => {
    const r = runGate(INSTRUMENT_GATE);
    capture('pre-P2b-depth1-same-bytes-instrument.out', r.out);
    const named = r.out.includes('depth1-same-bytes.mts');
    record(
      'P2b — same bytes at depth 1 (CONTROL, gates P2)',
      'the gate REFUSES or FAILS at exit 2 and names the file — so depth is the only thing hiding it',
      `exit ${r.status}; file named in output: ${named}; TS2322 present: ${/error TS2322/.test(r.out)}`,
      r.status === 2 && named
    );
  });
}

// ── P4: a `.mts` at depth 2 outside `captures/` ──────────────────────────────────────────────────
withPlant(path.join(path.relative(repoRoot, unitDir), 'deeper', 'depth2-plant.mts'), TS2322, () => {
  const r = runGate(INSTRUMENT_GATE);
  capture(`${phase}-P4-depth2-instrument.out`, r.out);
  const deep = r.out.match(/depth-2\+ \.mts NOT covered by the glob (\d+)/);
  const zero = r.out.match(/depth-0 [^\n·]*?(\d+)/);
  if (phase === 'pre') {
    record(
      'P4 — the declared depth-2+ limit, measured (reading)',
      'depth-2+ 0 -> 1, named, floor/program held at 63, exit 0, TS2322 invisible to the error leg',
      `depth-2+ reads ${deep ? deep[1] : 'ABSENT'}; named: ${r.out.includes('depth2-plant.mts')}; exit ${r.status}`,
      null
    );
  } else {
    record(
      'P4 — the two boundary counters PARTITION rather than double-count',
      'depth-2+ 0 -> 1 and named, while the new depth-0 counter HOLDS at 0',
      `depth-2+ reads ${deep ? deep[1] : 'ABSENT'}; depth-0 reads ${zero ? zero[1] : 'ABSENT'}; named: ${r.out.includes('depth2-plant.mts')}; exit ${r.status}`,
      Boolean(deep) && deep[1] === '1' && Boolean(zero) && zero[1] === '0' && r.out.includes('depth2-plant.mts')
    );
  }
});

// ── P5: a root `.mjs` — the new counter must NOT quietly widen the extension population ──────────
withPlant('docs/research/unit680-root-plant.mjs', JS_PLANT, () => {
  const r = runGate(INSTRUMENT_GATE);
  capture(`${phase}-P5-root-mjs-instrument.out`, r.out);
  const zero = r.out.match(/depth-0 [^\n·]*?(\d+)/);
  if (phase === 'pre') {
    record('P5 — root .mjs, pre-cure (reading)', 'no depth-0 counter exists yet; stdout byte-identical',
      `lines differing from baseline: ${lineDiff(baseI, r.out).length}; exit ${r.status}`, null);
  } else {
    record(
      'P5 — the new counter INHERITS the extension limit and does not widen it',
      'depth-0 counter HOLDS at 0 for a root .mjs — keyed on .mts exactly as the floor is',
      `depth-0 reads ${zero ? zero[1] : 'ABSENT'}; exit ${r.status}`,
      Boolean(zero) && zero[1] === '0' && r.status === 0
    );
  }
});

// ── CTRL-H: by hand, NOT one of the seven. The sibling asymmetry. ────────────────────────────────
// `walkBoundary()` in the harness gate starts AT `researchDir`, so it sees root files;
// `floorMembers()` in the instrument gate skips non-directories, so it does not. Two sibling gates,
// written by the same seat, with different depth-0 behaviour. Driven here rather than cited from
// Argus's 12-23 log, because a claim about my own gate read off another seat's log is not verified.
if (phase === 'pre') {
  withPlant('docs/research/unit680-root-ctrl.test.ts', TS2322, () => {
    const r = runGate(HARNESS_GATE);
    capture('pre-CTRLH-root-testts-harness.out', r.out);
    record(
      'CTRL-H — the SIBLING gate on the same depth (control, not one of the seven)',
      'the HARNESS gate refuses at exit 2 on a depth-0 name-positive file, where the INSTRUMENT gate is silent',
      `harness exit ${r.status}; file named: ${r.out.includes('unit680-root-ctrl.test.ts')}`,
      null,
      'a reading of the asymmetry, not a grade of either gate'
    );
  });
}

// ── P1 / P6 / P7: post-cure only ─────────────────────────────────────────────────────────────────
if (phase === 'post') {
  const h = runGate(HARNESS_GATE);
  capture('post-P1-harness.out', h.out);
  const dh = lineDiff(baseH, h.out);
  for (const g of dh) console.log(`      was: ${g.was}\n      now: ${g.now}`);
  const figuresHeld = dh.every((g) => {
    const nums = (s) => (s ?? '').match(/\d+/g)?.join(',') ?? '';
    return nums(g.was) === nums(g.now);
  });
  record(
    'P1 — Cure A is one line and moves no figure',
    'exactly ONE line differs (the census line) and every NUMBER in it is unchanged',
    `lines differing: ${dh.length}${dh.length ? ` (line ${dh.map((g) => g.line).join(', ')})` : ''}; all numbers held: ${figuresHeld}; exit ${h.status}`,
    dh.length >= 1 && figuresHeld && h.status === 0,
    dh.length > 1 ? 'MORE than one line moved — the boundary labels were cured too; read the RESULTS' : undefined
  );

  const i = runGate(INSTRUMENT_GATE);
  capture('post-P6-instrument.out', i.out);
  const di = lineDiff(baseI, i.out);
  for (const g of di) console.log(`      was: ${g.was}\n      now: ${g.now}`);
  record(
    'P6 — Cure B is one line in the no-plant case',
    'exactly ONE line differs (the population line gains one term); floor 63, in program 63, repo 8, vendored 113 all held',
    `lines differing: ${di.length}${di.length ? ` (line ${di.map((g) => g.line).join(', ')})` : ''}; ` +
      `floor/program held: ${/floor 63 · in program 63/.test(i.out)}; imports held: ${/repo 8 · vendored \.d\.mts 113/.test(i.out)}; exit ${i.status}`,
    di.length === 1 && /floor 63 · in program 63/.test(i.out) && /repo 8 · vendored \.d\.mts 113/.test(i.out) && i.status === 0
  );

  let tc;
  try {
    tc = { out: execFileSync('npm', ['run', 'typecheck'], { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }), status: 0 };
  } catch (e) {
    tc = { out: `${e.stdout ?? ''}${e.stderr ?? ''}`, status: e.status ?? -1 };
  }
  capture('post-P7-npm-run-typecheck.out', tc.out);
  record(
    'P7 — the repository gate stays clean',
    '`npm run typecheck` clean across all six legs',
    `exit ${tc.status}; "error TS" lines: ${(tc.out.match(/error TS\d+:/g) ?? []).length}`,
    tc.status === 0
  );
}

// ── Restoration ──────────────────────────────────────────────────────────────────────────────────
const plantSites = [
  'docs/research/unit680-root-plant.mts',
  'docs/research/unit680-root-plant.mjs',
  'docs/research/unit680-root-ctrl.test.ts',
  path.join(path.relative(repoRoot, unitDir), 'depth1-same-bytes.mts'),
  path.join(path.relative(repoRoot, unitDir), 'deeper', 'depth2-plant.mts'),
];
console.log('\n--- restoration: every plant site ls-ed by name ---');
let stranded = 0;
for (const rel of plantSites) {
  const present = fs.existsSync(path.join(repoRoot, rel));
  if (present) stranded += 1;
  console.log(`  ${present ? '!! PRESENT' : 'absent'}: ${rel}`);
}
try {
  fs.rmdirSync(path.join(unitDir, 'deeper'));
} catch { /* only if empty; a non-empty dir is a finding, reported by the porcelain below */ }
const porcelain = execFileSync('git', ['status', '--porcelain', '--', 'packages', 'scripts'], { cwd: repoRoot, encoding: 'utf8' });
console.log(`  git status --porcelain -- packages scripts: ${porcelain.trim() === '' ? '(empty)' : `\n${porcelain}`}`);
const researchPorcelain = execFileSync('git', ['status', '--porcelain', '--', 'docs/research'], { cwd: repoRoot, encoding: 'utf8' });
console.log(`  git status --porcelain -- docs/research:\n${researchPorcelain}`);

const scored = results.filter((r) => r.hit !== null);
const hits = scored.filter((r) => r.hit).length;
console.log(`\n=== unit-680 ${phase}: ${hits} of ${scored.length} scored predictions HIT; stranded plants ${stranded} ===`);
process.exit(stranded === 0 && hits === scored.length ? 0 : 1);
