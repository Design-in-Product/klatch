// Extract the gate's figure lines from a full `npm test` capture, ANSI-stripped,
// so two drives can be compared by a mechanical diff rather than by eye.
// Usage: node .batch3-scratch/figures.mjs <capture-file>
import { readFileSync } from 'node:fs';

const file = process.argv[2];
if (!file) {
  console.error('usage: node figures.mjs <capture-file>');
  process.exit(2);
}

const stripAnsi = (s) => s.replace(/\u001b\[[0-9;]*m/g, '');

const KEYS = [
  /^ *Test Files /,
  /^ *Tests /,
  /TYPECHECK OK/,
  /^CENSUS OK/,
  /^sweep-probes — /,
  /swept probes/,
  /^ *(swept|held|retired) /,
];

const lines = readFileSync(file, 'utf8').split('\n').map(stripAnsi);
const out = [];
for (const l of lines) {
  if (KEYS.some((k) => k.test(l))) out.push(l.replace(/\s+$/, ''));
}
console.log(out.join('\n'));
