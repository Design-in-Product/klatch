// Batch 3 is dev-tooling-only by Calliope's assignment. This checks that claim
// MECHANICALLY rather than by reading the moved names and judging them: every
// name that moved is tested for presence in the production-only dependency tree
// (`npm ls --omit=dev --all --json`), which is the tree the shipped app runs on.
//
// Usage: node .batch3-scratch/runtime-reach.mjs <moved-names-file>
//   where the file holds one package name per line.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const names = readFileSync(process.argv[2], 'utf8')
  .split('\n')
  .map((s) => s.trim())
  .filter(Boolean);

const json = execFileSync('npm', ['ls', '--omit=dev', '--all', '--json'], {
  maxBuffer: 1 << 28,
  encoding: 'utf8',
});
const tree = JSON.parse(json);

// Walk the production tree and collect every package name in it.
const prod = new Set();
const walk = (node) => {
  for (const [name, child] of Object.entries(node.dependencies ?? {})) {
    prod.add(name);
    walk(child);
  }
};
walk(tree);

const reached = names.filter((n) => prod.has(n));
const devOnly = names.filter((n) => !prod.has(n));

console.log(`production tree: ${prod.size} distinct package names`);
console.log(`moved names tested: ${names.length}`);
console.log(`MOVED AND PRESENT IN THE PRODUCTION TREE (${reached.length}): ${reached.join(' ') || '(none)'}`);
console.log(`moved and dev-only (${devOnly.length})`);

// Known positive: a name that IS in the production tree must be reported as
// reached, or this check is vacuous. `hono` is a declared runtime dependency.
const KP = 'hono';
console.log(`\nKNOWN POSITIVE — is '${KP}' seen in the production tree? ${prod.has(KP) ? 'YES (check is live)' : 'NO -- CHECK IS DEAD, do not trust the result above'}`);
