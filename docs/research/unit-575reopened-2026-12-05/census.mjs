/**
 * unit-575reopened — census.mjs
 *
 * Registered in PREREG.md §2/§3 before this file existed. Committed before it runs.
 *
 * Question: which published cripple-matrix gradings has a LATER edit to the graded
 * arms file re-opened? A matrix row is a reading of bytes; if the bytes moved after
 * the row was published, nothing in the repo records whether the row was re-checked.
 *
 * Key (PREREG §2): graded files come from each unit's DRIVER CODE, never its prose;
 * the grading commit is the LAST commit touching that unit's RESULTS.md; tiers come
 * from the diff of the commits after it.
 *
 * This reads git history and test-file bytes. It writes nothing into packages/ and
 * runs no test.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const OUT = path.join(ROOT, 'docs/research/unit-575reopened-2026-12-05/captures');
const RESEARCH = path.join(ROOT, 'docs/research');

const git = (...args) =>
  execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 });

const HEAD = git('rev-parse', 'HEAD').trim();

// ---- basename -> tracked path(s). A driver may write `src/__tests__/x.test.ts`
// ---- or the full path; the basename is the only part both spellings share.
const tracked = git('ls-files').split('\n').filter(Boolean);
const byBase = new Map();
for (const f of tracked) {
  if (!/\.test\.ts$/.test(f)) continue;
  const b = path.basename(f);
  if (!byBase.has(b)) byBase.set(b, []);
  byBase.get(b).push(f);
}

const CODE = /\.(mjs|mts|ts|js|cjs|cts)$/;
const TESTREF = /__tests__\/([A-Za-z0-9._-]+\.test\.ts)/g;

const walk = (d, acc = []) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) walk(f, acc);
    else acc.push(f);
  }
  return acc;
};

// ---- population: (unit, graded file) pairs named by driver code
const units = fs
  .readdirSync(RESEARCH, { withFileTypes: true })
  .filter((e) => e.isDirectory() && fs.existsSync(path.join(RESEARCH, e.name, 'RESULTS.md')))
  .map((e) => e.name)
  .sort();

const pairs = [];
const ambiguous = [];
const unresolved = [];
for (const u of units) {
  const dir = path.join(RESEARCH, u);
  const bases = new Set();
  for (const f of walk(dir)) {
    if (!CODE.test(f)) continue;
    let text;
    try {
      text = fs.readFileSync(f, 'utf8');
    } catch {
      continue;
    }
    for (const m of text.matchAll(TESTREF)) bases.add(m[1]);
  }
  for (const b of [...bases].sort()) {
    const hits = byBase.get(b);
    if (!hits) {
      unresolved.push({ unit: u, basename: b });
      continue;
    }
    if (hits.length > 1) ambiguous.push({ unit: u, basename: b, paths: hits });
    pairs.push({ unit: u, file: hits[0], basename: b, ambiguous: hits.length > 1 });
  }
}

// ---- diff classification
function classifyCommit(sha, file) {
  const diff = git('diff', '--unified=0', `${sha}^`, sha, '--', file);
  const addedNewLines = new Set();
  let removedReal = 0;
  let newLine = 0;
  for (const raw of diff.split('\n')) {
    if (raw.startsWith('@@')) {
      const m = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(raw);
      if (m) newLine = Number(m[1]);
      continue;
    }
    if (raw.startsWith('+++') || raw.startsWith('---')) continue;
    if (raw.startsWith('+')) {
      addedNewLines.add(newLine);
      newLine += 1;
    } else if (raw.startsWith('-')) {
      if (raw.slice(1).trim() !== '') removedReal += 1;
    } else if (raw.startsWith(' ')) {
      newLine += 1;
    }
  }
  if (removedReal > 0) {
    return { tier: 'A', removedLines: removedReal, addedLines: addedNewLines.size, outside: [] };
  }
  // additions only: is each added line inside a block THIS diff added?
  let after;
  try {
    after = git('show', `${sha}:${file}`).split('\n');
  } catch {
    return {
      tier: 'B',
      removedLines: 0,
      addedLines: addedNewLines.size,
      outside: ['file unreadable at that commit'],
    };
  }
  const BLOCK = /\b(it|test)(\.\w+)?\s*\(/;
  const outside = [];
  for (const ln of [...addedNewLines].sort((a, b) => a - b)) {
    const self = after[ln - 1] ?? '';
    if (BLOCK.test(self)) continue; // the added line opens its own block
    let owner = null;
    for (let i = ln - 1; i >= 1; i -= 1) {
      if (BLOCK.test(after[i - 1] ?? '')) {
        owner = i;
        break;
      }
    }
    if (owner === null) outside.push({ line: ln, reason: 'no enclosing it/test — shared scope' });
    else if (!addedNewLines.has(owner))
      outside.push({ line: ln, reason: `inside pre-existing block opened at line ${owner}` });
  }
  return {
    tier: outside.length ? 'B' : 'C',
    removedLines: 0,
    addedLines: addedNewLines.size,
    outside: outside.slice(0, 6),
  };
}

const RANK = { A: 3, B: 2, C: 1, N: 0 };
const rows = [];
for (const p of pairs) {
  const gradingSha = git('log', '-1', '--format=%H', '--', `docs/research/${p.unit}/RESULTS.md`).trim();
  const gradingMeta = gradingSha
    ? git('log', '-1', '--format=%h%x09%an%x09%ad%x09%s', '--date=iso', gradingSha).trim()
    : '';
  const later = gradingSha
    ? git('log', '--format=%H%x09%h%x09%an%x09%ad%x09%s', '--date=iso', `${gradingSha}..${HEAD}`, '--', p.file)
        .split('\n')
        .filter(Boolean)
        .map((l) => {
          const [sha, short, author, date, ...rest] = l.split('\t');
          return { sha, short, author, date, subject: rest.join('\t') };
        })
    : [];
  let tier = 'N';
  for (const c of later) {
    const cls = classifyCommit(c.sha, p.file);
    c.tier = cls.tier;
    c.removedLines = cls.removedLines;
    c.addedLines = cls.addedLines;
    c.outside = cls.outside;
    if (RANK[cls.tier] > RANK[tier]) tier = cls.tier;
  }
  rows.push({
    unit: p.unit,
    file: p.file,
    ambiguous: p.ambiguous,
    gradingCommit: gradingMeta,
    laterCommitCount: later.length,
    later,
    tier,
  });
}

// ---- registered predictions, computed here and not read off the table by eye
const KP_UNIT = 'unit-570deleterow-2026-12-04';
const KP_FILE = 'packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts';
const CTRL_UNIT = 'unit-574p11swap-2026-12-05';
const kp = rows.find((r) => r.unit === KP_UNIT && r.file === KP_FILE);
const ctrl = rows.find((r) => r.unit === CTRL_UNIT && r.file === KP_FILE);

const unitsInPop = new Set(rows.map((r) => r.unit));
const tierA = rows.filter((r) => r.tier === 'A');

const verdict = {
  head: HEAD,
  P1_kp_present_and_tierA: !!kp && kp.tier === 'A',
  P1_kp_tier: kp ? kp.tier : null,
  P1_kp_later_authors: kp ? [...new Set(kp.later.map((c) => c.author))] : null,
  P2_control_present_and_N: !!ctrl && ctrl.tier === 'N',
  P2_control_tier: ctrl ? ctrl.tier : null,
  P3_units: unitsInPop.size,
  P3_pairs: rows.length,
  P3_as_registered: unitsInPop.size === 12 && rows.length === 18,
  P4_other_tierA_exists: tierA.some((r) => !(r.unit === KP_UNIT && r.file === KP_FILE)),
  P4_other_tierA: tierA.filter((r) => !(r.unit === KP_UNIT && r.file === KP_FILE)).map((r) => `${r.unit} × ${r.basename ?? path.basename(r.file)}`),
  tierCounts: rows.reduce((a, r) => ((a[r.tier] = (a[r.tier] ?? 0) + 1), a), {}),
  ambiguousBasenames: ambiguous,
  unresolvedBasenames: unresolved,
  productDiffEmpty: git('diff', '--stat', 'HEAD', '--', 'packages/').trim() === '',
};

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'census.json'), JSON.stringify({ verdict, rows }, null, 2));

console.log('HEAD', HEAD);
console.log('population:', verdict.P3_units, 'units ·', verdict.P3_pairs, 'pairs');
console.log('tiers:', JSON.stringify(verdict.tierCounts));
for (const r of rows.slice().sort((a, b) => RANK[b.tier] - RANK[a.tier] || a.unit.localeCompare(b.unit))) {
  console.log(
    `  ${r.tier}  ${r.unit}  ×  ${path.basename(r.file)}  (grading ${r.gradingCommit.split('\t')[0]}, ${r.laterCommitCount} later)`,
  );
}
console.log('\nVERDICT');
for (const [k, v] of Object.entries(verdict)) {
  if (k === 'tierCounts' || Array.isArray(v) || typeof v === 'object') continue;
  console.log(' ', k, '=', v);
}
console.log('  P4_other_tierA =', JSON.stringify(verdict.P4_other_tierA));
console.log('  ambiguous =', JSON.stringify(ambiguous));
console.log('  unresolved =', JSON.stringify(unresolved));
