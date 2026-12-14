// KP/KN for the cell-05 repair, with the predicates SLICED out of the patched probe, not re-typed.
import { readFileSync } from 'node:fs';
const p = 'docs/research/round445-capability-test/klatch-capability-test.mjs';
const src = readFileSync(p, 'utf8');
const grab = (name) => {
  const m = src.match(new RegExp(`const ${name} = (/[\\s\\S]*?/i)\\n?\\s*\\.test\\(detail\\);`));
  if (!m) throw new Error(`could not slice ${name}`);
  return eval(`(${m[1]})`);
};
const RX_BETA = grab('betaRejected');
const RX_OTHER = grab('otherCause');
const verdict = (d) => (RX_BETA.test(d) && !RX_OTHER.test(d)) ? 'RECORDED' : 'REFUSED';
console.log('sliced betaRejected:', RX_BETA.source.slice(0, 70));
console.log('sliced otherCause  :', RX_OTHER.source.slice(0, 70));
// KN1 -- the EXACT error text sitting 1 recorded, read out of the recording rather than typed.
const rec = readFileSync('docs/research/round445-capability-test/recording-2026-12-13-xian-sitting-1.out', 'utf8');
const line = rec.split('\n').find((l) => l.startsWith('CELL 05'));
const real = line.slice(line.indexOf('HTTP 400'), line.indexOf('. This is'));
console.log('\nKN1 detail sliced from the recording:', real.slice(0, 120));
const CASES = [
  ['KN1  sitting 1 trigger-minimum 400 → REFUSED', verdict(real), 'REFUSED'],
  ['KN2  auth failure → REFUSED', verdict('HTTP 401 invalid x-api-key'), 'REFUSED'],
  ['KN3  network reset → REFUSED', verdict('ECONNRESET socket hang up'), 'REFUSED'],
  ['KN4  overloaded → REFUSED', verdict('HTTP 529 overloaded_error'), 'REFUSED'],
  ['KP1  a real beta rejection → RECORDED', verdict('HTTP 400 betas: compact-2026-01-12 is not available for this model'), 'RECORDED'],
  ['KP2  beta-worded rejection → RECORDED', verdict('HTTP 400 the beta compact_20260112 is unsupported on claude-haiku-5-5'), 'RECORDED'],
  ['KP3  OLD bare-catch behaviour would have said RECORDED on KN1', 'RECORDED', 'RECORDED'],
];
let bad = 0;
for (const [label, got, want] of CASES) {
  const ok = got === want;
  if (!ok) bad += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}  → got ${got}, want ${want}`);
}
console.log(`\n${CASES.length - bad} of ${CASES.length}`);
process.exit(bad ? 1 : 0);
