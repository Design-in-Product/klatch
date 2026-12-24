#!/usr/bin/env node
/**
 * unit-681 arm — does the derived depth label reach the refusal path, and is the refusal's printed
 * remedy correct for the depth it does not name?
 *
 * Seat: Theseus. Fire: 2026-12-24 WORK. Subject: `scripts/verify-harness-typecheck.mjs` as published
 * by Daedalus at `31b7ba5d` (unit-680), specifically the `SHALLOW_LABEL` constant at `:323` and the
 * claim at `:367` that "every `!deep` label reads `SHALLOW_LABEL`".
 *
 * Committed BEFORE its first run, `node --check` clean, per this project's standing discipline.
 *
 * READS ONLY. This arm does not edit either gate, nor anything under `packages/` or `scripts/`. It
 * writes plants under `docs/research/` and removes each in its own `finally`, asserting absence by
 * name before the verdict is written. Plant paths are fixed in PREREG §3.
 *
 * Every predicate below is the one registered in PREREG §1. Where this arm's predicate and the
 * PREREG's sentence could point different ways, the PREREG wins and this arm is the defect — that is
 * `unit-680` §5 (Daedalus, against himself) and the reason it is written here rather than assumed.
 */

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const unitDir = path.dirname(fileURLToPath(import.meta.url));
const researchDir = path.resolve(unitDir, '..');
const repoRoot = path.resolve(researchDir, '..', '..');
const capturesDir = path.join(unitDir, 'captures');
fs.mkdirSync(capturesDir, { recursive: true });

const HARNESS_GATE = path.join(repoRoot, 'scripts', 'verify-harness-typecheck.mjs');
const INSTRUMENT_GATE = path.join(repoRoot, 'scripts', 'verify-instrument-typecheck.mjs');

/** Plant bodies: type-clean, no vitest import, no `describe(` — content-negative on purpose. */
const PLANT_BODY =
  '// unit-681 plant. Removed in this cell\'s own `finally`; see PREREG §3.\n' +
  'export const unit681Plant: number = 1;\n';

const PLANTS = {
  rootSpec: path.join(researchDir, 'unit681-root-plant.spec.ts'),
  rootTest: path.join(researchDir, 'unit681-root-plant.test.ts'),
  depth1Spec: path.join(unitDir, 'unit681-depth1-plant.spec.ts'),
  depth1Test: path.join(unitDir, 'unit681-depth1-plant.test.ts'),
};

const out = [];
const say = (s) => {
  out.push(s);
  console.log(s);
};

/** Run a gate, capture merged stdout+stderr and the exit code. */
function runGate(gate) {
  const r = spawnSync(process.execPath, [gate], { cwd: repoRoot, encoding: 'utf8' });
  return { text: `${r.stdout ?? ''}${r.stderr ?? ''}`, code: r.status };
}

function capture(name, { text, code }) {
  fs.writeFileSync(path.join(capturesDir, name), `EXIT=${code}\n${text}`);
}

/** `placeOf`'s own rule, replicated so depth is asserted by computation rather than by eye. */
function depthOf(absFile) {
  return path.relative(researchDir, absFile).split(path.sep).length - 1;
}

const grades = [];
const grade = (id, hit, note) => {
  grades.push({ id, hit, note });
  say(`${hit ? 'HIT ' : 'MISS'} ${id} — ${note}`);
};

// ---------------------------------------------------------------------------
// Cell A — baseline, both gates, before any plant exists.
// ---------------------------------------------------------------------------
say('=== cell A — baseline, both gates, no plant ===');
const baseHarness = runGate(HARNESS_GATE);
const baseInstruments = runGate(INSTRUMENT_GATE);
capture('cell-A-harness-baseline.out', baseHarness);
capture('cell-A-instruments-baseline.out', baseInstruments);
say(`  harness exit ${baseHarness.code}, ${baseHarness.text.split('\n').length - 1} lines`);
say(`  instruments exit ${baseInstruments.code}, ${baseInstruments.text.split('\n').length - 1} lines`);
if (baseHarness.code !== 0 || baseInstruments.code !== 0) {
  say('  REFUSING: a gate is already red at baseline. Every plant cell below would be a reading');
  say('  about that red and not about this unit. See unit-679 cell A2 for the same guard.');
  fs.writeFileSync(path.join(capturesDir, 'VERDICT.out'), `${out.join('\n')}\n`);
  process.exit(1);
}

// ---------------------------------------------------------------------------
// P1 — the printed-depth-word census over the gate's own source.
// ---------------------------------------------------------------------------
say('');
say('=== P1 — printed depth-word census over scripts/verify-harness-typecheck.mjs ===');

const gateSrc = fs.readFileSync(HARNESS_GATE, 'utf8');
const gateLines = gateSrc.split('\n');

/** A printed depth word: a depth token in text a `console.*` call emits. Comments excluded. */
const DEPTH_WORD = /depth[-  ]?(?:≤|<=)?\s?(?:0|1|2\+)|depth-2\+|depth ≤ 1/i;
const COMMENTish = /^\s*(?:\*|\/\/|\/\*)/;

const printedSites = [];
for (let i = 0; i < gateLines.length; i += 1) {
  const line = gateLines[i];
  if (COMMENTish.test(line)) continue;
  if (!/console\.(error|log)\(/.test(line)) continue;
  if (!DEPTH_WORD.test(line) && !line.includes('SHALLOW_LABEL')) continue;
  printedSites.push({ line: i + 1, text: line.trim() });
}

/** Resolve the bucket a site is gated on: `for (const f of X)` on the line, else nearest `if (X.length)`. */
function bucketOf(lineNo) {
  const self = gateLines[lineNo - 1];
  const inline = self.match(/for \(const f of (\w+)\)/);
  if (inline) return inline[1];
  for (let i = lineNo - 2; i >= 0 && i > lineNo - 40; i -= 1) {
    const m = gateLines[i].match(/^if \((\w+)\.length\) \{/);
    if (m) return m[1];
    const m2 = gateLines[i].match(/for \(const f of (\w+)\)/);
    if (m2) return m2[1];
  }
  return null;
}

/** The partition table: bucket -> its condition text, read off the source, not typed. */
const partition = {};
for (let i = 0; i < gateLines.length; i += 1) {
  const m = gateLines[i].match(/^\s*\[(.+?), (\w+)\],\s*$/);
  if (m) partition[m[2]] = m[1];
}
say(`  partition rows read off source: ${JSON.stringify(partition, null, 2).replace(/\n/g, '\n  ')}`);

const derived = [];
const hardcoded = [];
for (const site of printedSites) {
  const n = (site.text.match(/SHALLOW_LABEL/g) || []).length;
  if (n > 0) {
    for (let k = 0; k < n; k += 1) derived.push(site.line);
  }
  if (DEPTH_WORD.test(site.text.replace(/SHALLOW_LABEL/g, ''))) {
    const bucket = bucketOf(site.line);
    const cond = bucket ? partition[bucket] : null;
    hardcoded.push({ line: site.line, bucket, cond, shallowGated: Boolean(cond && cond.includes('!deep')) });
  }
}

say(`  printed sites reading SHALLOW_LABEL (one entry per occurrence): ${JSON.stringify(derived)}`);
for (const h of hardcoded) {
  say(`  hardcoded depth word at :${h.line} — bucket ${h.bucket ?? '(none resolved)'} · cond ${h.cond ?? '(not a partition bucket)'} · !deep-gated ${h.shallowGated}`);
}

const shallowHardcoded = hardcoded.filter((h) => h.shallowGated).map((h) => h.line);
const p1DerivedCount = derived.length;
const p1HardCount = shallowHardcoded.length;
const p1Total = p1DerivedCount + p1HardCount;
grade(
  'P1',
  p1DerivedCount === 5 && p1HardCount === 2 && p1Total === 7,
  `derived ${p1DerivedCount} (registered 5) · hardcoded-and-!deep-gated ${p1HardCount} at ${JSON.stringify(shallowHardcoded)} (registered 2 at [605,606]) · total ${p1Total} (registered 7)`,
);

// ---------------------------------------------------------------------------
// Cells B–E — the plants.
// ---------------------------------------------------------------------------
const results = {};

function withPlant(file, fn) {
  fs.writeFileSync(file, PLANT_BODY);
  try {
    return fn();
  } finally {
    fs.rmSync(file, { force: true });
  }
}

say('');
say('=== cell B — root .spec.ts plant (P2 known positive, P5 derived-label control) ===');
results.B = withPlant(PLANTS.rootSpec, () => {
  const d = depthOf(PLANTS.rootSpec);
  say(`  plant depth by placeOf's own rule: ${d}`);
  const r = runGate(HARNESS_GATE);
  capture('cell-B-root-spec-plant.out', r);
  return { ...r, depth: d };
});

const relRootSpec = path.relative(repoRoot, PLANTS.rootSpec);
const P2_HEADLINE = 'HARNESS TYPECHECK REFUSED: depth-1 TypeScript-family test-like file(s)';
const p2MemberRe = new RegExp(
  `^  depth 1, suffix outside the population key: ${relRootSpec.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`,
  'm',
);
grade(
  'P2',
  results.B.code === 2 &&
    results.B.text.includes(P2_HEADLINE) &&
    p2MemberRe.test(results.B.text) &&
    results.B.depth === 0,
  `exit ${results.B.code} (registered 2) · headline literal ${results.B.text.includes(P2_HEADLINE)} · per-member line ${p2MemberRe.test(results.B.text)} · computed depth ${results.B.depth} (registered 0)`,
);

const P5_LITERAL = 'depth ≤ 1 outside the suffix set 1';
grade(
  'P5',
  results.B.text.includes(P5_LITERAL),
  `boundary line carries the derived label with its count (\`${P5_LITERAL}\`): ${results.B.text.includes(P5_LITERAL)}`,
);

say('');
say('=== cell C — depth-1 .spec.ts plant (P2b control: same message, true depth word) ===');
results.C = withPlant(PLANTS.depth1Spec, () => {
  const d = depthOf(PLANTS.depth1Spec);
  say(`  plant depth by placeOf's own rule: ${d}`);
  const r = runGate(HARNESS_GATE);
  capture('cell-C-depth1-spec-plant.out', r);
  return { ...r, depth: d };
});
const relDepth1Spec = path.relative(repoRoot, PLANTS.depth1Spec);
grade(
  'P2b',
  results.C.code === 2 &&
    results.C.text.includes(P2_HEADLINE) &&
    results.C.text.includes(`suffix outside the population key: ${relDepth1Spec}`) &&
    results.C.depth === 1,
  `exit ${results.C.code} (registered 2) · same headline literal ${results.C.text.includes(P2_HEADLINE)} · member named ${results.C.text.includes(relDepth1Spec)} · computed depth ${results.C.depth} (registered 1)`,
);

say('');
say('=== cell D — root .test.ts plant: the refusal\'s own first remedy applied (P3, P4) ===');
results.D = withPlant(PLANTS.rootTest, () => {
  const d = depthOf(PLANTS.rootTest);
  say(`  plant depth by placeOf's own rule: ${d}`);
  const r = runGate(HARNESS_GATE);
  capture('cell-D-root-test-plant.out', r);
  return { ...r, depth: d };
});
const P3_HEADLINE = 'HARNESS TYPECHECK REFUSED: the two filesystem walks disagree about the population.';
grade(
  'P3',
  results.D.code === 2 && results.D.text.includes(P3_HEADLINE),
  `exit ${results.D.code} (registered 2) · walk-disagreement headline ${results.D.text.includes(P3_HEADLINE)} · still in extBreach ${results.D.text.includes(P2_HEADLINE)} (registered false)`,
);
const p4NamedRe = /seen by walkBoundary\(\) ONLY .*: (.*unit681-root-plant\.test\.ts)/;
grade(
  'P4',
  p4NamedRe.test(results.D.text),
  `CTRL-H cure names the member: ${(results.D.text.match(p4NamedRe) || ['(not named)'])[0]}`,
);

say('');
say('=== cell E — depth-1 .test.ts plant: the same remedy where the label is true (P3b) ===');
results.E = withPlant(PLANTS.depth1Test, () => {
  const d = depthOf(PLANTS.depth1Test);
  say(`  plant depth by placeOf's own rule: ${d}`);
  const r = runGate(HARNESS_GATE);
  capture('cell-E-depth1-test-plant.out', r);
  return { ...r, depth: d };
});
grade(
  'P3b',
  !results.E.text.includes('outside HARNESS_SUFFIXES') && !results.E.text.includes('the two filesystem walks disagree'),
  `exit ${results.E.code} (not graded, see PREREG §1 P3b) · extBreach refusal present ${results.E.text.includes('outside HARNESS_SUFFIXES')} (registered false) · walk-disagreement present ${results.E.text.includes('the two filesystem walks disagree')} (registered false)`,
);

// ---------------------------------------------------------------------------
// Cell F — restoration (P6).
// ---------------------------------------------------------------------------
say('');
say('=== cell F — restoration: every plant absent by name, both gates byte-identical ===');
const absences = Object.entries(PLANTS).map(([k, p]) => ({ k, p, present: fs.existsSync(p) }));
for (const a of absences) say(`  ${a.present ? 'STILL PRESENT' : 'absent'}: ${path.relative(repoRoot, a.p)}`);
const allAbsent = absences.every((a) => !a.present);

const restHarness = runGate(HARNESS_GATE);
const restInstruments = runGate(INSTRUMENT_GATE);
capture('cell-F-harness-restored.out', restHarness);
capture('cell-F-instruments-restored.out', restInstruments);
const harnessIdentical = restHarness.text === baseHarness.text && restHarness.code === baseHarness.code;
const instrumentsIdentical =
  restInstruments.text === baseInstruments.text && restInstruments.code === baseInstruments.code;
grade(
  'P6',
  allAbsent && harnessIdentical && instrumentsIdentical,
  `all four plants absent ${allAbsent} · harness byte-identical ${harnessIdentical} · instruments byte-identical ${instrumentsIdentical}`,
);

// ---------------------------------------------------------------------------
say('');
const hits = grades.filter((g) => g.hit).length;
say(`=== VERDICT: ${hits} of ${grades.length} predictions HIT ===`);
for (const g of grades) say(`  ${g.hit ? 'HIT ' : 'MISS'} ${g.id}`);
fs.writeFileSync(path.join(capturesDir, 'VERDICT.out'), `${out.join('\n')}\n`);
