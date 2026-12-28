// Compare two lockmap captures BY NAME: moved / added / removed.
// Version numbers alone are not checkable, so every row is keyed on the
// package name + its path in the tree, and the two versions are printed together.
// Usage: node .batch3-scratch/lockdiff.mjs <before.txt> <after.txt>
import { readFileSync } from 'node:fs';

const load = (f) => {
  const m = new Map();
  for (const line of readFileSync(f, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    const [name, version, path] = line.split('\t');
    m.set(`${name}\u0000${path}`, { name, version, path });
  }
  return m;
};

const before = load(process.argv[2]);
const after = load(process.argv[3]);

const moved = [];
const added = [];
const removed = [];

for (const [k, a] of after) {
  const b = before.get(k);
  if (!b) added.push(a);
  else if (b.version !== a.version) moved.push({ ...a, from: b.version });
}
for (const [k, b] of before) if (!after.has(k)) removed.push(b);

const fmt = (r) => `  ${r.name}  ${r.from ?? ''}${r.from ? ' -> ' : ''}${r.version}   [${r.path}]`;
console.log(`MOVED (${moved.length}):`);
console.log(moved.map(fmt).join('\n'));
console.log(`ADDED (${added.length}):`);
console.log(added.map(fmt).join('\n'));
console.log(`REMOVED (${removed.length}):`);
console.log(removed.map(fmt).join('\n'));
console.log(`\nDISTINCT NAMES MOVED (${new Set(moved.map((r) => r.name)).size}): ${[...new Set(moved.map((r) => r.name))].sort().join(' ')}`);
