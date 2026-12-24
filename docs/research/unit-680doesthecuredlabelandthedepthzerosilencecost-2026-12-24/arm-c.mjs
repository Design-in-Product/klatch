#!/usr/bin/env node
/**
 * unit-680 arm C — the check Cure C did not have, written AFTER the drive that motivated it and
 * labelled post-hoc in those words.
 *
 * Cure C changed a refusal message that `arm.mjs`'s CTRL-H control found firing correctly for the
 * wrong stated reason, with no filename. Nothing in the seven registered predictions grades it, and
 * a cure whose only evidence is that its author read the diff is the shape this unit is about. So:
 * the same plant, driven against the cured message.
 *
 * Also re-drives CTRL-H's claim about the SIBLING gate, because "the harness gate refuses where the
 * instrument gate is silent" was recorded as a reading and a reading of my own gate is not a
 * measurement until the other side of the pair is driven under the same plant.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const unitDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(unitDir, '..', '..', '..');
const capDir = path.join(unitDir, 'captures');

const HARNESS_GATE = path.join(repoRoot, 'scripts', 'verify-harness-typecheck.mjs');
const INSTRUMENT_GATE = path.join(repoRoot, 'scripts', 'verify-instrument-typecheck.mjs');
const PLANT = 'docs/research/unit680c-root-ctrl.test.ts';
const TS2322 = 'const n: number = \'not a number\';\nexport {};\n';

function runGate(gate) {
  try {
    return { out: execFileSync('node', [gate], { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }), status: 0 };
  } catch (e) {
    return { out: `${e.stdout ?? ''}${e.stderr ?? ''}`, status: e.status ?? -1 };
  }
}

const abs = path.join(repoRoot, PLANT);
if (fs.existsSync(abs)) throw new Error(`REFUSING: plant site already occupied: ${PLANT}`);
fs.writeFileSync(abs, TS2322);

const checks = [];
try {
  const h = runGate(HARNESS_GATE);
  fs.writeFileSync(path.join(capDir, 'armC-cured-refusal-harness.out'), h.out);

  const named = h.out.includes('unit680c-root-ctrl.test.ts');
  const saysOnlyBoundary = h.out.includes('seen by walkBoundary() ONLY');
  const offersTwoCauses = h.out.includes('Two causes') && h.out.includes('research ROOT (depth 0)');
  const dropsFalseCause = !h.out.includes('this is a bug in one of the walks, not a boundary finding');
  const stillRefuses = h.status === 2;

  checks.push(['C1 — the refusing message NAMES the file', 'the thirteenth member is printed by path', named]);
  checks.push(['C2 — it says WHICH walk saw it', '`seen by walkBoundary() ONLY` line present', saysOnlyBoundary]);
  checks.push(['C3 — it offers the two causes instead of asserting one', 'depth-0 named as cause 1, walk bug as cause 2', offersTwoCauses]);
  checks.push(['C4 — the false cause is GONE', 'the old "this is a bug in one of the walks" sentence no longer prints', dropsFalseCause]);
  checks.push(['C5 — it still refuses', 'exit 2 — the cure is to the message, not to the verdict', stillRefuses]);

  // The other half of the pair, under the SAME plant, so the asymmetry is measured not described.
  const i = runGate(INSTRUMENT_GATE);
  fs.writeFileSync(path.join(capDir, 'armC-sibling-instrument.out'), i.out);
  checks.push([
    'C6 — the SIBLING gate under the same plant',
    'the instrument gate is unaffected: a .test.ts is not .mts, so depth-0 holds at 0 and exit is 0',
    /depth-0 \.mts at the research root 0/.test(i.out) && i.status === 0,
  ]);
} finally {
  fs.rmSync(abs, { force: true });
  console.log(`plant removed, verified absent: ${!fs.existsSync(abs)} (${PLANT})`);
}

for (const [id, registered, ok] of checks) {
  console.log(`\n--- ${id} ---\n  POST-HOC EXPECTATION: ${registered}\n  ${ok ? 'HIT' : 'MISS'}`);
}
const porcelain = execFileSync('git', ['status', '--porcelain', '--', 'packages', 'scripts'], { cwd: repoRoot, encoding: 'utf8' });
console.log(`\ngit status --porcelain -- packages scripts: ${porcelain.trim() === '' ? '(empty)' : `\n${porcelain}`}`);
const hits = checks.filter(([, , ok]) => ok).length;
console.log(`\n=== unit-680 arm C (POST-HOC, not one of the seven): ${hits} of ${checks.length} HIT ===`);
process.exit(hits === checks.length && !fs.existsSync(abs) ? 0 : 1);
