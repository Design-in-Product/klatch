#!/usr/bin/env node
/**
 * unit-584lockfileresolve — leg 2, registered in POSTHOC.md (committed f17dc7db
 * before this file existed).
 *
 * Leg 1's P5 found that `npm install --package-lock-only --ignore-scripts`
 * writes a SECOND lockfile, `node_modules/.package-lock.json`, which is
 * gitignored. This leg asks what moved in it, whether the write is one-shot,
 * and whether leg 1's own capture can answer the first question at all.
 *
 * Usage: node .../posthoc-two-lockfiles.mjs <repoRoot> <capturePath>
 *
 * Writes `package-lock.json` only by re-running npm (Q1's idempotence check),
 * restores it from the captured leg-1 bytes if that moves it, and otherwise
 * writes nothing outside its own capture.
 */

import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';

const repoRoot = process.argv[2];
const capturePath = process.argv[3];
if (!repoRoot || !capturePath) {
  console.error('usage: posthoc-two-lockfiles.mjs <repoRoot> <capturePath>');
  process.exit(64);
}

const sha16 = (b) => createHash('sha256').update(b).digest('hex').slice(0, 16);
const git = (args, cwd = repoRoot) =>
  execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

const LOCKFILE = join(repoRoot, 'package-lock.json');
const HIDDEN = join(repoRoot, 'node_modules', '.package-lock.json');

const LEG1 = JSON.parse(
  readFileSync(join(repoRoot, 'docs/research/unit-584lockfileresolve-2026-12-07/captures/resolve.json'), 'utf8'),
);
const LEG1_LOCK_SHA = LEG1.post.lockfile.sha;                 // ba994b6b873618f6
const HIDDEN_BEFORE = LEG1.predictions.P5.measured.hiddenLockShaBefore; // f02fe98d257cab3a
const HIDDEN_AFTER = LEG1.predictions.P5.measured.hiddenLockShaAfter;   // 51b5823256db800d

function leaves(value, prefix = '', out = new Map()) {
  if (value !== null && typeof value === 'object') {
    const entries = Array.isArray(value)
      ? value.map((v, i) => [String(i), v])
      : Object.entries(value);
    if (entries.length === 0) out.set(prefix, Array.isArray(value) ? '[]' : '{}');
    for (const [k, v] of entries) leaves(v, `${prefix}/${k}`, out);
  } else out.set(prefix, value);
  return out;
}

function compare(before, after) {
  const a = leaves(before), b = leaves(after);
  const added = [], removed = [], changed = [];
  for (const [p, v] of b) {
    if (!a.has(p)) added.push({ path: p, value: v });
    else if (JSON.stringify(a.get(p)) !== JSON.stringify(v))
      changed.push({ path: p, from: a.get(p), to: v });
  }
  for (const p of a.keys()) if (!b.has(p)) removed.push({ path: p, value: a.get(p) });
  return { added, removed, changed };
}

// ------------------------------------------------- Q4, read BEFORE any write
// (a commit or a second resolve would destroy this reading)
const statusShort = git(['status', '--short']).trim();
const statusPaths = statusShort
  .split('\n')
  .filter((l) => l.trim() !== '')
  .map((l) => l.slice(3).trim());

// ------------------------------------------------------- Q3: hunt for a copy
const candidateRoots = [
  '/Users/xian/Development/klatch',
  ...(() => {
    const wtDir = '/Users/xian/Development/klatch-worktrees';
    try {
      return readdirSync(wtDir).map((d) => join(wtDir, d));
    } catch {
      return [];
    }
  })(),
];

const copies = [];
for (const root of candidateRoots) {
  const p = join(root, 'node_modules', '.package-lock.json');
  let entry = { root, path: p, exists: false, sha: null, matchesPreState: false, bytes: null };
  try {
    if (existsSync(p)) {
      const buf = readFileSync(p);
      entry = {
        root,
        path: p,
        exists: true,
        sha: sha16(buf),
        matchesPreState: sha16(buf) === HIDDEN_BEFORE,
        bytes: buf.length,
      };
    }
  } catch (err) {
    entry.error = String(err.message || err);
  }
  copies.push(entry);
}

const preStateCopy = copies.find((c) => c.matchesPreState) || null;

// ----------------------------------------- Q2: what the hidden lockfile keys
const hiddenNow = JSON.parse(readFileSync(HIDDEN, 'utf8'));
const hiddenKeys = Object.keys(hiddenNow.packages ?? {});
const workspaceSourceKeys = hiddenKeys.filter((k) => /^packages\/(client|server|shared)$/.test(k));
const klatchScopedKeys = hiddenKeys.filter((k) => k.includes('@klatch/'));
const klatchScopedShape = klatchScopedKeys.map((k) => ({
  key: k,
  entry: hiddenNow.packages[k],
}));
const hiddenLicenseApacheKeys = hiddenKeys.filter(
  (k) => hiddenNow.packages[k] && hiddenNow.packages[k].license === 'Apache-2.0',
);

// -------------------------- Q3 continued: the actual diff, if a copy was found
let hiddenDelta = null;
if (preStateCopy) {
  const before = JSON.parse(readFileSync(preStateCopy.path, 'utf8'));
  hiddenDelta = compare(before, hiddenNow);
  hiddenDelta = {
    added: hiddenDelta.added.slice(0, 40),
    removed: hiddenDelta.removed.slice(0, 40),
    changed: hiddenDelta.changed.slice(0, 40),
    counts: {
      added: hiddenDelta.added.length,
      removed: hiddenDelta.removed.length,
      changed: hiddenDelta.changed.length,
    },
  };
}

// ----------------------------- Q5: can leg 1's capture answer "what moved"?
const leg1Text = readFileSync(
  join(repoRoot, 'docs/research/unit-584lockfileresolve-2026-12-07/captures/resolve.json'),
  'utf8',
);
const leg1RecordsSha = leg1Text.includes(HIDDEN_BEFORE);
// a reconstruction would need either the bytes or per-path records; look for
// any hidden-lockfile path record at all
const leg1RecordsHiddenContent =
  /node_modules\/\.package-lock\.json["']?\s*:\s*\{/.test(leg1Text) ||
  leg1Text.includes('"hiddenLockBytes"') ||
  leg1Text.includes('"hiddenLockLeaves"');

// ------------------------------------------------------ Q1: second resolve
const lockBeforeSecond = readFileSync(LOCKFILE);
let npm2Exit = 0, npm2Out = '', npm2Err = '';
const t0 = Date.now();
try {
  npm2Out = execFileSync('npm', ['install', '--package-lock-only', '--ignore-scripts'], {
    cwd: repoRoot, encoding: 'utf8', timeout: 300_000, stdio: ['ignore', 'pipe', 'pipe'],
  });
} catch (err) {
  npm2Exit = typeof err.status === 'number' ? err.status : 1;
  npm2Out = err.stdout ?? '';
  npm2Err = err.stderr ?? '';
}
const npm2Ms = Date.now() - t0;

const lockAfterSecond = sha16(readFileSync(LOCKFILE));
const hiddenAfterSecond = sha16(readFileSync(HIDDEN));

let restored = false;
if (lockAfterSecond !== LEG1_LOCK_SHA) {
  writeFileSync(LOCKFILE, lockBeforeSecond);
  restored = true;
}

const predictions = {
  Q1: {
    claim: 'the write is one-shot — a second identical resolve moves neither lockfile',
    registered: { lockfile: LEG1_LOCK_SHA, hidden: HIDDEN_AFTER },
    measured: { lockfile: lockAfterSecond, hidden: hiddenAfterSecond, npmExit: npm2Exit, ms: npm2Ms },
    verdict:
      lockAfterSecond === LEG1_LOCK_SHA && hiddenAfterSecond === HIDDEN_AFTER ? 'HIT' : 'MISSED',
  },
  Q2: {
    claim: 'the hidden lockfile carries 0 workspace-source keys, so the four license leaves are not what moved',
    registered: { workspaceSourceKeys: 0 },
    measured: {
      workspaceSourceKeys: workspaceSourceKeys.length,
      hiddenEntryCount: hiddenKeys.length,
      klatchScopedKeys,
      klatchScopedShape,
      apacheLicenseKeyCount: hiddenLicenseApacheKeys.length,
    },
    verdict: workspaceSourceKeys.length === 0 ? 'HIT' : 'MISSED',
  },
  Q3: {
    claim: 'is a byte-copy of the hidden lockfile pre-state recoverable elsewhere on disk?',
    registered: 'NO EXPECTATION',
    measured: {
      preStateSha: HIDDEN_BEFORE,
      candidatesChecked: copies.length,
      copies,
      preStateCopyFound: Boolean(preStateCopy),
      preStateCopyPath: preStateCopy ? preStateCopy.path : null,
      hiddenDelta,
    },
    verdict: 'REPORTED',
  },
  Q4: {
    claim: 'the tracked surface sees exactly one modified path',
    registered: { paths: ['package-lock.json'] },
    measured: { statusShort, statusPaths },
    verdict:
      statusPaths.length === 1 && statusPaths[0] === 'package-lock.json' ? 'HIT' : 'MISSED',
  },
  Q5: {
    claim: "leg 1's capture records a HASH of the hidden lockfile and no content, so it cannot say what moved",
    registered: { recordsSha: true, recordsContent: false },
    measured: { recordsSha: leg1RecordsSha, recordsContent: leg1RecordsHiddenContent },
    verdict: leg1RecordsSha && !leg1RecordsHiddenContent ? 'HIT' : 'MISSED',
  },
};

const firstFailureText = {};
for (const [id, p] of Object.entries(predictions))
  if (p.verdict === 'MISSED')
    firstFailureText[id] = `registered ${JSON.stringify(p.registered)} / measured ${JSON.stringify(p.measured)}`;

const packagesDiff = git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();

const capture = {
  unit: 'unit-584lockfileresolve-2026-12-07',
  leg: 2,
  seat: 'Daedalus',
  prereg: 'f17dc7db (POSTHOC.md, committed before this driver existed)',
  subjectHead: git(['rev-parse', 'HEAD']).trim(),
  ranAt: new Date().toISOString(),
  predictions,
  firstFailureText,
  restoredLockfile: restored,
  gate: {
    packagesDiffStat: packagesDiff,
    packagesDiffEmpty: packagesDiff === '',
    npmTestRun: false,
    standingTestFigure: '156 / 2386 / 1 (un-re-measured)',
  },
  npmSecondRun: { exit: npm2Exit, stdout: npm2Out, stderr: npm2Err },
};

mkdirSync(dirname(capturePath), { recursive: true });
writeFileSync(capturePath, JSON.stringify(capture, null, 2) + '\n');

const graded = Object.entries(predictions).filter(([, p]) => p.verdict !== 'REPORTED');
const hits = graded.filter(([, p]) => p.verdict === 'HIT').length;
console.log(
  `unit-584 leg 2 — ${hits} of ${graded.length} graded as registered (Q3 reported) — ` +
    Object.entries(predictions).map(([id, p]) => `${id}:${p.verdict}`).join(' · '),
);
console.log(`hidden lockfile: ${HIDDEN_BEFORE} -> ${HIDDEN_AFTER} -> ${hiddenAfterSecond}`);
console.log(`pre-state copy found: ${preStateCopy ? preStateCopy.path : 'NO'}`);
if (hiddenDelta) console.log(`hidden delta counts: ${JSON.stringify(hiddenDelta.counts)}`);
console.log(`git status --short paths: ${JSON.stringify(statusPaths)}`);
console.log(`gate: packages/ diff ${packagesDiff === '' ? 'EMPTY' : 'NON-EMPTY'}; npm test not run`);
console.log(`capture ${capturePath}`);
