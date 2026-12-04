/**
 * unit-568modeldetector — drive. Confirms P1-P3 against the PRE-widening detector, then plants a
 * synthetic in-process caller for P2, then (after the real edit lands) is re-run against the
 * POST-widening detector for the matching second half of each P and for C1.
 */
import { readFileSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { hazards } from '../../../scripts/promote-probes.mts';

const REPO = join(import.meta.dirname, '..', '..', '..');
const SCRIPTS = join(REPO, 'scripts');

const probeFiles = readdirSync(SCRIPTS).filter((f) => /^probe-.*\.(mts|mjs)$/.test(f));
console.log(`probe files under scripts/: ${probeFiles.length}`);

const tagged = (f: string) => hazards(readFileSync(join(SCRIPTS, f), 'utf8'));

// P1 — which files are tagged `model` right now, and are ALL of them already DEFERRED-shaped
// (i.e. carry at least one other hazard too)? Read SWEPT/DEFERRED membership from the exported
// arrays, not a bracket range (unit-558's own corrective method).
const sweepMod = await import('../../../scripts/sweep-probes.mjs');
const SWEPT: string[] = (sweepMod as any).SWEPT ?? [];

const modelTaggedNow = probeFiles.filter((f) => tagged(f).includes('model'));
console.log(`\nP1 (pre-widening): files tagged 'model' today: ${modelTaggedNow.length}`);
console.log(modelTaggedNow.sort().join('\n'));

const containsStreamClaudeLiteral = probeFiles.filter((f) =>
  readFileSync(join(SCRIPTS, f), 'utf8').includes('streamClaude'));
console.log(`\nfiles containing the literal substring 'streamClaude': ${containsStreamClaudeLiteral.length}`);
console.log(containsStreamClaudeLiteral.sort().join('\n'));

const wouldAddToModel = containsStreamClaudeLiteral.filter((f) => !tagged(f).includes('model'));
console.log(`\nof those, NOT already tagged 'model' (would gain the tag under the widening): ${wouldAddToModel.length}`);
console.log(wouldAddToModel.sort().join('\n'));

const nowInSwept = wouldAddToModel.filter((f) => SWEPT.includes(f));
console.log(`\nP1 VERDICT: of the files that would gain 'model', how many are in SWEPT today: ${nowInSwept.length}`);
console.log(nowInSwept.length === 0 ? 'P1 HIT — nothing moves out of SWEPT' : `P1 MISS — ${nowInSwept.join(', ')} would be newly refused`);

// P2 — plant a synthetic in-process caller, show it reads hazard-clean under today's regex.
const synthetic = join(SCRIPTS, '__unit568-synthetic-inprocess-caller.mjs');
writeFileSync(synthetic,
  "import { streamClaude } from '../packages/server/src/claude/client.js';\n" +
  "await streamClaude({ channelId: 'x', assistantMessageId: 'y' });\n");
const syntheticHazards = tagged('__unit568-synthetic-inprocess-caller.mjs');
console.log(`\nP2 (pre-widening): synthetic in-process caller hazards(): [${syntheticHazards.join(', ')}]`);
console.log(syntheticHazards.length === 0 ? 'P2 HIT — reads hazard-clean today' : 'P2 MISS — already caught');
rmSync(synthetic);

// P3 — the 7 reaching probes' OTHER hazards, unaffected by this edit either way.
const SEVEN = [
  'probe-carried-context-carveout-eviction.mjs',
  'probe-carried-context-carveout-truncation.mjs',
  'probe-carried-context-chip.mjs',
  'probe-carried-context-sensitivity.mjs',
  'probe-carried-context.mjs',
  'probe-recall-tool.mjs',
  'probe-round213-reassign-live-http.mts',
];
console.log('\nP3 (pre-widening): the 7 reaching probes, own hazards() today:');
for (const f of SEVEN) console.log(`  ${f}: [${tagged(f).join(', ')}]`);
