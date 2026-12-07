#!/usr/bin/env node
/**
 * unit-582license POSTHOC — form vs words, and every declaring surface.
 *
 * Daedalus, 2026-12-06 STOP. Registered in POSTHOC.md (committed at 9c1396e1, BEFORE this ran)
 * and again in this docblock. The main leg's capture is taken and is NOT edited.
 *
 * REGISTERED:
 *   Q1 EXPECT all four identical  -- compare the four Apache-2.0 terms spans under a
 *      whitespace-normalised token stream (every whitespace run, including \r, to one space).
 *      This is blind to wrapping/indentation/line-endings and tests the claim a relicense makes:
 *      same words, same order. If typescript joins the other three, P1's miss is fully attributed
 *      to my control's FORM rather than to Klatch's file.
 *   Q2 EXPECT 0 live CC BY declarations -- re-decide the main leg's three DECLARING hits by
 *      READING each file instead of by my path regex. If all three are historical, the finding is
 *      against my own P4 key: three false positives out of three.
 *   Q3 REPORTED, NOT PREDICTED -- census every served/declaring surface (tracked *.html, README.md,
 *      docs/BLOG-TEMPLATE.md, every package.json) and record what licence string each carries.
 *      Registered with NO expectation on purpose: the tempting move is to predict a gap I would
 *      like to have found. Every surface is published INCLUDING the `none` rows, so a page with no
 *      licence line is visible as such rather than absent from the table.
 *
 * DECLARED LIMITS: Q1 is still a text comparison, not a legal opinion. Q3's key is the literal
 * strings CC BY / CC-BY / Apache; a third wording is invisible to it and the capture says so.
 * Q2's verdicts are my judgement with each file's own text quoted beside them.
 *
 * GATE: read-only except one capture at argv[2]. No product file written. npm test not run.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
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

// ---------- Q1: same words, same order? ----------
const SUBJECTS = {
  klatch: ['LICENSE.md', "Klatch's own, Calliope's 12-06 paste"],
  'playwright-core': ['node_modules/playwright-core/LICENSE', 'independent vendor, not hers'],
  typescript: ['node_modules/typescript/LICENSE.txt', 'independent vendor, not hers; REFLOWED+CRLF'],
  'detect-libc': ['node_modules/detect-libc/LICENSE', "Calliope's stated source"],
};

function termsSpan(label, rel) {
  const raw = readFileSync(join(REPO, rel), 'utf8');
  const lines = raw.split('\n');
  const t = lines.findIndex((l) => l.trim() === 'Apache License');
  const e = lines.findIndex((l) => l.trim() === 'END OF TERMS AND CONDITIONS');
  if (t < 0 || e < 0 || e <= t) {
    console.error(`REFUSED: anchors not found in order for ${label}. UNMEASURED.`);
    process.exit(2);
  }
  return lines.slice(t, e + 1).join('\n');
}

// The ONLY normalisation: collapse whitespace runs to one space, then trim. No case folding,
// no punctuation stripping, no word substitution.
const tokens = (s) => s.replace(/\s+/g, ' ').trim();

console.log('Q1 — whitespace-normalised token stream, four copies');
const q1 = {};
for (const [label, [rel, note]] of Object.entries(SUBJECTS)) {
  const span = termsSpan(label, rel);
  const norm = tokens(span);
  q1[label] = {
    path: rel,
    note,
    rawSpanSha256: sha(span),
    normSha256: sha(norm),
    normChars: norm.length,
    normWords: norm.split(' ').length,
  };
  console.log(
    `  ${label.padEnd(16)} raw ${sha16(span)}  norm ${sha16(norm)}  ` +
      `${String(norm.length).padStart(6)} chars / ${String(norm.split(' ').length).padStart(5)} words  (${note})`,
  );
}
const normShas = new Set(Object.values(q1).map((v) => v.normSha256));
const q1Hit = normShas.size === 1;
const klatchNorm = q1.klatch.normSha256;
const q1Matched = Object.entries(q1).filter(([k, v]) => k !== 'klatch' && v.normSha256 === klatchNorm).map(([k]) => k);
const q1Differed = Object.entries(q1).filter(([k, v]) => k !== 'klatch' && v.normSha256 !== klatchNorm).map(([k]) => k);
console.log(`  distinct normalised sha256s: ${normShas.size}`);
console.log(`  matched Klatch: ${q1Matched.join(', ') || '(none)'}`);
console.log(`  differed      : ${q1Differed.join(', ') || '(none)'}`);
console.log(`  Q1 ${q1Hit ? 'HIT' : 'MISSED'}\n`);

// ---------- Q2: re-decide the three DECLARING hits by reading them ----------
const Q2_FILES = [
  'docs/drafts/llms-txt-draft-2026-12-04.md',
  'exports/sessions/theseus-2026-03-22.jsonl',
  'package-lock.json',
];
console.log('Q2 — the three DECLARING hits, re-decided by reading the file');
const q2 = [];
for (const f of Q2_FILES) {
  const raw = readFileSync(join(REPO, f), 'utf8');
  const lines = raw.split('\n');
  const hits = [];
  lines.forEach((l, i) => {
    if (/CC[ -]BY/i.test(l)) {
      const idx = l.search(/CC[ -]BY/i);
      hits.push({ line: i + 1, excerpt: l.slice(Math.max(0, idx - 90), idx + 60).trim() });
    }
  });
  q2.push({ file: f, matchLines: hits.length, hits });
  console.log(`  ${f}  (${hits.length} match line(s))`);
  hits.forEach((h) => console.log(`    :${h.line}  …${h.excerpt}…`));
}
console.log('');

// ---------- Q3: every declaring surface, including the `none` rows ----------
const surfaces = git('ls-files', '*.html', 'README.md', 'docs/BLOG-TEMPLATE.md', 'package.json', 'packages/*/package.json')
  .trim()
  .split('\n')
  .filter(Boolean)
  .sort();

console.log(`Q3 — reported, not predicted: ${surfaces.length} tracked declaring/served surfaces`);
const q3 = surfaces.map((f) => {
  const raw = readFileSync(join(REPO, f), 'utf8');
  const ccby = (raw.match(/CC[ -]BY/gi) || []).length;
  const apache = (raw.match(/Apache[- ]?2\.0|Apache License/gi) || []).length;
  let verdict;
  if (ccby > 0 && apache > 0) verdict = 'BOTH';
  else if (ccby > 0) verdict = 'CC-BY-ONLY';
  else if (apache > 0) verdict = 'APACHE';
  else verdict = 'none';
  return { file: f, ccby, apache, verdict };
});
const byVerdict = {};
for (const r of q3) byVerdict[r.verdict] = (byVerdict[r.verdict] || 0) + 1;
for (const r of q3) {
  console.log(`  ${r.verdict.padEnd(11)} ccby=${r.ccby} apache=${r.apache}  ${r.file}`);
}
console.log(`  byVerdict ${JSON.stringify(byVerdict)}`);
const q3Bad = q3.filter((r) => r.verdict === 'CC-BY-ONLY' || r.verdict === 'BOTH');
console.log(`  surfaces still carrying a CC BY string: ${q3Bad.length}`);
q3Bad.forEach((r) => console.log(`    ! ${r.file}`));
console.log('');

const productDiff = git('diff', '--stat', 'HEAD', '--', 'packages/').trim();
console.log(`GATE  git diff --stat HEAD -- packages/ : ${productDiff === '' ? 'EMPTY' : productDiff}`);

const capture = {
  unit: 'unit-582license',
  leg: 'posthoc-form-and-surfaces',
  seat: 'Daedalus',
  fire: '2026-12-06 STOP',
  node: process.version,
  q1: { registered: 'all four identical under whitespace normalisation', copies: q1, distinctNormShas: normShas.size, matched: q1Matched, differed: q1Differed, hit: q1Hit },
  q2: { registered: '0 live CC BY declarations; all three historical', files: q2, verdictsAreJudgement: true },
  q3: { registered: 'reported, not predicted', surfaceCount: surfaces.length, surfaces: q3, byVerdict, stillCarryingCcBy: q3Bad.map((r) => r.file), keyLimit: 'literal CC BY / CC-BY / Apache strings only; a third wording is invisible' },
  gate: { productDiffHeadPackages: productDiff === '' ? 'EMPTY' : productDiff, vitestRun: false, productFileWritten: false },
};
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(capture, null, 2) + '\n');
console.log(`\ncapture -> ${OUT}`);
process.exit(q1Hit ? 0 : 1);
