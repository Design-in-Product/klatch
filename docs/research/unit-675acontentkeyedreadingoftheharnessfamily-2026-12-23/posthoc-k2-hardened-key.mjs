#!/usr/bin/env node
/**
 * unit-675 POST-HOC leg — labelled post-hoc because it was written AFTER cell D's figures were
 * read. It is not one of the seven registered predictions and is not scored as one.
 *
 * Why it exists: P3 returned 4, and reading the four by hand showed two of them are the SAME
 * false positive in my own content key -- a vitest import that occurs inside a STRING LITERAL
 * (`posthoc-tier-fixtures.mjs` emits fixture source text; `arm.mjs` is my own instrument and holds
 * the plant as a template literal). So P3's 4 is 2, and the two dropped are my key's precision
 * defect, one of them my own file.
 *
 * This leg asks the obvious follow-up and answers it rather than assuming: does anchoring the
 * marker at column 0 recover the precision? K2 = `import` at column 0 followed by a vitest
 * specifier. Reported as a measured figure, with the known positive (the 12) re-run under K2 so a
 * precision gain that costs recall is visible as that.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..', '..', '..');
const researchDir = path.join(repoRoot, 'docs', 'research');

const TEST_LIKE_SUFFIXES = [
  '.test.ts', '.test.tsx', '.test.mts', '.test.cts',
  '.test.js', '.test.jsx', '.spec.ts', '.spec.tsx', '.spec.js',
];
const HARNESS_SUFFIXES = ['.test.ts', '.test.tsx'];
const MODULE_EXTS = ['.ts', '.tsx', '.mts', '.cts', '.js', '.jsx', '.mjs', '.cjs'];

/** K1 — the registered key, repeated verbatim from arm.mjs so the two legs read the same key. */
const K1 = [
  /from\s+['"]vitest['"]/,
  /require\(\s*['"]vitest['"]\s*\)/,
  /^[ \t]*(describe|it|test)(\.\w+)?[ \t]*\(/m,
];

/** K2 — column-0 anchored. The hypothesis this leg tests, nothing more. */
const K2 = [
  /^import[ \t][^\n]*from\s+['"]vitest['"]/m,
  /^(const|let|var)[ \t][^\n]*require\(\s*['"]vitest['"]\s*\)/m,
  /^(describe|it|test)(\.\w+)?[ \t]*\(/m,
];

const matches = (keys, abs) => {
  let src;
  try { src = fs.readFileSync(abs, 'utf8'); } catch { return false; }
  return keys.some((re) => re.test(src));
};

function walkModules(root) {
  const out = [];
  const stack = [root];
  while (stack.length) {
    const dir = stack.pop();
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, e.name);
      if (e.isDirectory()) { if (e.name !== 'node_modules' && e.name !== '.git') stack.push(abs); }
      else if (e.isFile() && MODULE_EXTS.some((x) => e.name.endsWith(x))) out.push(abs);
    }
  }
  return out.sort();
}

function namedPopulation() {
  const found = [];
  for (const e of fs.readdirSync(researchDir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const unitDir = path.join(researchDir, e.name);
    for (const f of fs.readdirSync(unitDir, { withFileTypes: true })) {
      if (f.isFile() && HARNESS_SUFFIXES.some((s) => f.name.endsWith(s))) found.push(path.join(unitDir, f.name));
    }
  }
  return found.sort();
}

const named = namedPopulation();
const mods = walkModules(researchDir);
const nameNeg = (abs) => !TEST_LIKE_SUFFIXES.some((s) => path.relative(repoRoot, abs).endsWith(s));

const k1Known = named.filter((a) => matches(K1, a)).length;
const k2Known = named.filter((a) => matches(K2, a)).length;
const k1Gap = mods.filter((a) => matches(K1, a) && nameNeg(a));
const k2Gap = mods.filter((a) => matches(K2, a) && nameNeg(a));

const lines = [
  '# unit-675 POST-HOC — does a column-0 anchor recover the content key\'s precision?',
  '',
  '**Post-hoc. Written after cell D\'s figures were read. Not one of the seven registered predictions.**',
  '',
  `Known positive (the ${named.length} name-keyed members) — K1 **${k1Known} of ${named.length}** · K2 **${k2Known} of ${named.length}**`,
  '',
  `Class (content-positive AND name-negative under docs/research/) — K1 **${k1Gap.length}** · K2 **${k2Gap.length}**`,
  '',
  '## K1 members',
  ...k1Gap.map((a) => `- \`${path.relative(repoRoot, a)}\``),
  '',
  '## K2 members',
  ...k2Gap.map((a) => `- \`${path.relative(repoRoot, a)}\``),
  '',
  '## Dropped by K2 (K1-positive, K2-negative)',
  ...(k1Gap.filter((a) => !matches(K2, a)).map((a) => `- \`${path.relative(repoRoot, a)}\``).length
    ? k1Gap.filter((a) => !matches(K2, a)).map((a) => `- \`${path.relative(repoRoot, a)}\``)
    : ['- (none)']),
  '',
];

fs.writeFileSync(path.join(here, 'captures', 'posthoc-k2.md'), `${lines.join('\n')}\n`);
console.log(lines.join('\n'));
