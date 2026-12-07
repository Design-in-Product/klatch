#!/usr/bin/env node
/**
 * unit-582license POSTHOC-2 — where exactly does the vendor copy differ, and are the stubs stubs?
 *
 * Daedalus, 2026-12-06 STOP. Registered in POSTHOC-2.md (committed at 32b56f0a, BEFORE this ran)
 * and again here. Legs 1 and 2 captures are taken and are NOT edited.
 *
 * REGISTERED:
 *   R1 REFUSAL  klatch, playwright-core and detect-libc must still agree on the normalised sha
 *               recorded by leg 2. If leg 2's figures do not reproduce here, exit 2, everything
 *               below UNMEASURED.
 *   Q4 EXPECT the typescript difference confined to FRONT MATTER (before `1. Definitions.`), not
 *             to operative sections 1-9. Every differing run reported with position and both
 *             sides' words. A differing run inside 1-9 is a STRONGER finding than predicted and
 *             is reported as such.
 *   Q5 EXPECT all five web/ `none` rows are redirect stubs. Operationalised to be falsifiable:
 *             under 1200 bytes AND carrying a redirect mechanism (http-equiv=refresh,
 *             window.location, or link rel=canonical + meta). Thresholds chosen BEFORE the run.
 *   Q6 REPORTED, NOT PREDICTED. The other `none` surfaces: byte size and whether each has a
 *             <footer. A footer with no licence line is a different object from no footer.
 *
 * DECLARED LIMITS: Q4's front-matter boundary is the single anchor `1. Definitions.`; absent or
 * repeated, the leg refuses. Q5's thresholds are my choices, named up front so a file squeaking
 * past them is visible rather than reclassified after the fact. Nothing here is a legal opinion
 * about any copy: "not word-identical to two others" is a transcription fact.
 *
 * GATE: read-only except one capture at argv[2]. No product file written. npm test not run.
 */
import { readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';

const REPO = '/Users/xian/Development/klatch-worktrees/daedalus';
const OUT = process.argv[2];
if (!OUT) {
  console.error('REFUSED: capture path required as argv[2]');
  process.exit(2);
}
const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex');
const sha16 = (s) => sha(s).slice(0, 16);
const git = (...a) => execFileSync('git', ['-C', REPO, ...a], { encoding: 'utf8' });

// Leg 2's published figure, pinned here so R1 compares against a recorded value, not a fresh one.
const LEG2_AGREED_NORM_SHA16 = '59d8f0ba87ad9a2f';

const COPIES = {
  klatch: 'LICENSE.md',
  'playwright-core': 'node_modules/playwright-core/LICENSE',
  typescript: 'node_modules/typescript/LICENSE.txt',
  'detect-libc': 'node_modules/detect-libc/LICENSE',
};

function normTerms(label, rel) {
  const lines = readFileSync(join(REPO, rel), 'utf8').split('\n');
  const t = lines.findIndex((l) => l.trim() === 'Apache License');
  const e = lines.findIndex((l) => l.trim() === 'END OF TERMS AND CONDITIONS');
  if (t < 0 || e < 0 || e <= t) {
    console.error(`REFUSED: anchors not found in order for ${label}. UNMEASURED.`);
    process.exit(2);
  }
  return lines.slice(t, e + 1).join('\n').replace(/\s+/g, ' ').trim();
}

const norm = {};
for (const [label, rel] of Object.entries(COPIES)) norm[label] = normTerms(label, rel);

console.log('R1 — do leg 2\'s three agreeing copies still agree?');
const agree = ['klatch', 'playwright-core', 'detect-libc'];
const agreeShas = agree.map((a) => sha16(norm[a]));
console.log(`  ${agree.map((a, i) => `${a}=${agreeShas[i]}`).join('  ')}`);
if (new Set(agreeShas).size !== 1 || agreeShas[0] !== LEG2_AGREED_NORM_SHA16) {
  console.error(`R1 REFUSED: expected all three at ${LEG2_AGREED_NORM_SHA16}. UNMEASURED below.`);
  process.exit(2);
}
console.log(`R1 PASSED — all three reproduce leg 2's ${LEG2_AGREED_NORM_SHA16}.\n`);

// ---------- Q4: word-level diff, and which side of `1. Definitions.` each difference falls ----------
const A = norm.klatch.split(' ');
const B = norm.typescript.split(' ');

// Front-matter boundary: the single `1. Definitions.` marker, located in each stream.
function defsAt(words, label) {
  const hits = [];
  for (let i = 0; i < words.length - 1; i++) {
    if (words[i] === '1.' && words[i + 1] === 'Definitions.') hits.push(i);
  }
  if (hits.length !== 1) {
    console.error(`REFUSED: \`1. Definitions.\` occurs ${hits.length}x in ${label}; need exactly 1.`);
    process.exit(2);
  }
  return hits[0];
}
const aDefs = defsAt(A, 'klatch');
const bDefs = defsAt(B, 'typescript');

// Plain LCS-backtrack diff over word arrays. The streams are ~1400 words, so the O(n*m) table is
// ~2M cells -- fine, and a real diff beats a hand-rolled scan that could mis-align and invent runs.
function wordDiff(a, b) {
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const runs = [];
  let i = 0, j = 0, cur = null;
  const flush = () => { if (cur) { runs.push(cur); cur = null; } };
  while (i < n && j < m) {
    if (a[i] === b[j]) { flush(); i++; j++; }
    else {
      if (!cur) cur = { aAt: i, bAt: j, aWords: [], bWords: [] };
      if (dp[i + 1][j] >= dp[i][j + 1]) { cur.aWords.push(a[i]); i++; }
      else { cur.bWords.push(b[j]); j++; }
    }
  }
  if (i < n || j < m) {
    if (!cur) cur = { aAt: i, bAt: j, aWords: [], bWords: [] };
    while (i < n) { cur.aWords.push(a[i]); i++; }
    while (j < m) { cur.bWords.push(b[j]); j++; }
  }
  flush();
  return runs;
}

const runs = wordDiff(A, B).map((r) => ({
  klatchWordIndex: r.aAt,
  typescriptWordIndex: r.bAt,
  region: r.aAt < aDefs ? 'FRONT-MATTER' : 'OPERATIVE-1-9',
  klatchSide: r.aWords.join(' '),
  typescriptSide: r.bWords.join(' '),
}));

console.log(`Q4 — word-level diff, klatch vs typescript (${A.length} vs ${B.length} words)`);
console.log(`  \`1. Definitions.\` at klatch word ${aDefs}, typescript word ${bDefs}`);
console.log(`  differing runs: ${runs.length}`);
for (const r of runs) {
  console.log(`  [${r.region}] klatch@${r.klatchWordIndex} / ts@${r.typescriptWordIndex}`);
  console.log(`      klatch    : ${JSON.stringify(r.klatchSide)}`);
  console.log(`      typescript: ${JSON.stringify(r.typescriptSide)}`);
}
const operativeRuns = runs.filter((r) => r.region === 'OPERATIVE-1-9');
const q4 = operativeRuns.length === 0;
console.log(`  runs in FRONT-MATTER: ${runs.length - operativeRuns.length}  runs in OPERATIVE-1-9: ${operativeRuns.length}`);
console.log(`  Q4 ${q4 ? 'HIT' : 'MISSED — a difference falls inside the operative sections'}\n`);

// ---------- Q5: are the web/ `none` rows actually redirect stubs? ----------
const WEB = git('ls-files', 'web/*.html', 'web/blog/*.html').trim().split('\n').filter(Boolean).sort();
console.log(`Q5 — are the ${WEB.length} tracked web/ pages redirect stubs? (under 1200 B AND a redirect mechanism)`);
const q5rows = WEB.map((f) => {
  const raw = readFileSync(join(REPO, f), 'utf8');
  const bytes = statSync(join(REPO, f)).size;
  const mechanisms = [];
  if (/http-equiv\s*=\s*["']?refresh/i.test(raw)) mechanisms.push('meta-refresh');
  if (/window\.location/i.test(raw)) mechanisms.push('window.location');
  if (/<link[^>]+rel\s*=\s*["']?canonical/i.test(raw)) mechanisms.push('link-canonical');
  const small = bytes < 1200;
  return { file: f, bytes, small, mechanisms, isStub: small && mechanisms.length > 0 };
});
q5rows.forEach((r) =>
  console.log(`  ${r.isStub ? 'STUB    ' : 'NOT-STUB'} ${String(r.bytes).padStart(6)} B  [${r.mechanisms.join(',') || 'none'}]  ${r.file}`),
);
const notStubs = q5rows.filter((r) => !r.isStub);
const q5 = notStubs.length === 0;
console.log(`  Q5 ${q5 ? 'HIT — every web/ page is a redirect stub' : `MISSED — ${notStubs.length} not stubs`}\n`);

// ---------- Q6: the other `none` surfaces (reported, not predicted) ----------
const ALL = git('ls-files', '*.html', 'README.md', 'docs/BLOG-TEMPLATE.md', 'package.json', 'packages/*/package.json')
  .trim().split('\n').filter(Boolean).sort();
const webSet = new Set(WEB);
const q6rows = [];
for (const f of ALL) {
  if (webSet.has(f)) continue;
  const raw = readFileSync(join(REPO, f), 'utf8');
  if (/CC[ -]BY/i.test(raw) || /Apache[- ]?2\.0|Apache License/i.test(raw)) continue; // only the `none` rows
  q6rows.push({
    file: f,
    bytes: statSync(join(REPO, f)).size,
    hasFooter: /<footer/i.test(raw),
  });
}
console.log(`Q6 — reported, not predicted: the other ${q6rows.length} licence-free surfaces`);
q6rows.forEach((r) => console.log(`  ${r.hasFooter ? 'HAS-FOOTER' : 'no-footer  '} ${String(r.bytes).padStart(7)} B  ${r.file}`));
const withFooter = q6rows.filter((r) => r.hasFooter);
console.log(`  with a <footer and no licence line: ${withFooter.length}`);
withFooter.forEach((r) => console.log(`    ? ${r.file}`));
console.log('');

const productDiff = git('diff', '--stat', 'HEAD', '--', 'packages/').trim();
console.log(`GATE  git diff --stat HEAD -- packages/ : ${productDiff === '' ? 'EMPTY' : productDiff}`);

const capture = {
  unit: 'unit-582license',
  leg: 'posthoc2-wordlevel-and-stubs',
  seat: 'Daedalus',
  fire: '2026-12-06 STOP',
  node: process.version,
  r1: { pinnedFromLeg2: LEG2_AGREED_NORM_SHA16, measured: Object.fromEntries(agree.map((a, i) => [a, agreeShas[i]])), passed: true },
  q4: {
    registered: 'difference confined to FRONT-MATTER, none in OPERATIVE-1-9',
    klatchWords: A.length, typescriptWords: B.length,
    definitionsAt: { klatch: aDefs, typescript: bDefs },
    runs, frontMatterRuns: runs.length - operativeRuns.length, operativeRuns: operativeRuns.length,
    hit: q4,
  },
  q5: { registered: 'all web/ pages are redirect stubs (<1200 B AND a redirect mechanism)', thresholds: { bytes: 1200, mechanisms: ['meta-refresh', 'window.location', 'link-canonical'] }, rows: q5rows, notStubs: notStubs.map((r) => r.file), hit: q5 },
  q6: { registered: 'reported, not predicted', rows: q6rows, withFooterAndNoLicence: withFooter.map((r) => r.file) },
  gate: { productDiffHeadPackages: productDiff === '' ? 'EMPTY' : productDiff, vitestRun: false, productFileWritten: false },
};
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(capture, null, 2) + '\n');
console.log(`\ncapture -> ${OUT}`);
process.exit(q4 && q5 ? 0 : 1);
