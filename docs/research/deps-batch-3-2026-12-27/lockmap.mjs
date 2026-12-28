// Print `package-lock.json`'s packages map as `name<TAB>version` sorted by NAME,
// so two lockfiles can be compared package-by-package by name rather than by
// reading version numbers, which are not checkable on their own.
// Usage: node .batch3-scratch/lockmap.mjs <package-lock.json>
import { readFileSync } from 'node:fs';

const file = process.argv[2] ?? 'package-lock.json';
const lock = JSON.parse(readFileSync(file, 'utf8'));
const rows = [];
for (const [path, meta] of Object.entries(lock.packages ?? {})) {
  if (!path) continue; // the root project entry
  const name = meta.name ?? path.split('node_modules/').pop();
  rows.push(`${name}\t${meta.version ?? '-'}\t${path}`);
}
rows.sort();
console.log(rows.join('\n'));
