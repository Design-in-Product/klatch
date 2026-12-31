import { hazards } from '../../../scripts/promote-probes.mts';

// KP: a probe importing a model-reaching export under a name DETECTORS.model does not name.
// `generateReply` does not exist in the real file; it stands in for a future wrapper around
// `streamClaude` the same way Theseus's `B1` stood in for the import-and-call shape one level in.
const KP = `
import { generateReply } from '../packages/server/src/claude/client.js';
const result = await generateReply(channel, entity, history, 'm1');
`;

// KN / regression control: Theseus's own B1 shape, already closed by unit-568modeldetector
// (2026-12-04)'s literal-identifier widening. Prediction: unaffected by this cure.
const KN = `
import { streamClaude } from '../packages/server/src/claude/client.js';
await streamClaude(channel, entity, history, 'm1');
`;

// Second control: a genuinely safe export from one of the same four files. Named cost, not hidden
// -- flagging this is the conservative direction a hazard gate is supposed to fail in.
const SAFE = `
import { FLOOR_REPORT } from '../packages/server/src/claude/client.js';
console.log(FLOOR_REPORT);
`;

const p1 = hazards(KP);
const p2 = hazards(KN);
const p5 = hazards(SAFE);

console.log('P1 (KP, pre-cure) hazards =', JSON.stringify(p1), p1.length === 0 ? 'HIT (gap confirmed)' : 'REFUTED');
console.log('P2 (KN, pre-cure) hazards =', JSON.stringify(p2), p2.includes('model') ? 'HIT (already closed by unit-568)' : 'REFUTED');
console.log('P5-pre (SAFE, pre-cure) hazards =', JSON.stringify(p5));
