#!/usr/bin/env node
/**
 * unit-584lockfileresolve — leg 3, registered in CORRECTION.md (committed
 * 1f184b1d before this file existed).
 *
 * Leg 2's Q4 graded MISSED measuring ["ackage-lock.json"]. The claim was
 * right; the reader trimmed the whole `git status --short` output and then
 * sliced a fixed 3-byte offset, so the status column's trailing space was
 * already gone. This leg re-measures with a NUL-delimited read, proves the
 * corrected parser on synthetic records first, and re-runs the OLD parser on
 * the same bytes so the defect is demonstrated rather than asserted.
 *
 * Usage: node .../correction-status-reader.mjs <repoRoot> <capturePath>
 *
 * npm is not invoked. Nothing under packages/ is read or written. The only
 * write is the capture at argv[2].
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';

const repoRoot = process.argv[2];
const capturePath = process.argv[3];
if (!repoRoot || !capturePath) {
  console.error('usage: correction-status-reader.mjs <repoRoot> <capturePath>');
  process.exit(64);
}

const sha16 = (b) => createHash('sha256').update(b).digest('hex').slice(0, 16);
const git = (args) =>
  execFileSync('git', args, { cwd: repoRoot, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const gitRaw = (args) =>
  execFileSync('git', args, { cwd: repoRoot, maxBuffer: 64 * 1024 * 1024 });

// ------------------------------------------------------------- the two readers

/** CORRECTED: NUL-delimited records, status = bytes 0..2, path = byte 3 on, no trim anywhere. */
function readerCorrected(records) {
  return records
    .filter((r) => r.length > 3)
    .map((r) => ({ status: r.slice(0, 2), path: r.slice(3) }));
}

/** LEG-2 (defective), reproduced verbatim: trim the block, split lines, slice(3), trim. */
function readerLeg2(block) {
  return block
    .trim()
    .split('\n')
    .filter((l) => l.trim() !== '')
    .map((l) => l.slice(3).trim());
}

// --------------------------------------------------- R2/R3: synthetic records
// Registered in CORRECTION.md §1. The third is a STRING LITERAL naming a path
// under packages/ — it is never opened.

const SYNTHETIC = [
  { record: ' M package-lock.json', expectedPath: 'package-lock.json' },
  { record: '?? docs/research/x.json', expectedPath: 'docs/research/x.json' },
  { record: 'M  packages/server/src/db/index.ts', expectedPath: 'packages/server/src/db/index.ts' },
];

const correctedOnSynthetic = readerCorrected(SYNTHETIC.map((s) => s.record));
const r2Rows = SYNTHETIC.map((s, i) => ({
  record: s.record,
  expected: s.expectedPath,
  got: correctedOnSynthetic[i]?.path ?? null,
  exact: correctedOnSynthetic[i]?.path === s.expectedPath,
}));
const r2Hit = r2Rows.every((r) => r.exact);

// the OLD reader fed the same records the same way leg 2 fed them: as one block
const leg2OnSynthetic = readerLeg2(SYNTHETIC.map((s) => s.record).join('\n'));
const r3Rows = SYNTHETIC.map((s, i) => ({
  record: s.record,
  expected: s.expectedPath,
  got: leg2OnSynthetic[i] ?? null,
  wrong: leg2OnSynthetic[i] !== s.expectedPath,
}));
const r3Hit = r3Rows.some((r) => r.wrong);
const r3FirstWrong = r3Rows.find((r) => r.wrong) ?? null;

// ---------------------------------------------------------- R1: the re-measure

const porcelainZ = gitRaw(['status', '--porcelain=v1', '-z']).toString('utf8');
const zRecords = porcelainZ.split('\0').filter((r) => r !== '');
const parsed = readerCorrected(zRecords);
const modifiedPaths = parsed.map((p) => p.path).sort();

const r1Hit = modifiedPaths.length === 1 && modifiedPaths[0] === 'package-lock.json';

// ------------------------------------- R4: what moved in the hidden lockfile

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

const PRE_STATE_COPY = '/Users/xian/Development/klatch/node_modules/.package-lock.json';
const hiddenNowPath = join(repoRoot, 'node_modules', '.package-lock.json');

const hiddenBeforeBuf = readFileSync(PRE_STATE_COPY);
const hiddenNowBuf = readFileSync(hiddenNowPath);
const hiddenBefore = JSON.parse(hiddenBeforeBuf.toString('utf8'));
const hiddenNow = JSON.parse(hiddenNowBuf.toString('utf8'));

const a = leaves(hiddenBefore);
const b = leaves(hiddenNow);
const hAdded = [];
const hRemoved = [];
const hChanged = [];
for (const [p, v] of b) {
  if (!a.has(p)) hAdded.push({ path: p, value: v });
  else if (JSON.stringify(a.get(p)) !== JSON.stringify(v))
    hChanged.push({ path: p, from: a.get(p), to: v });
}
for (const p of a.keys()) if (!b.has(p)) hRemoved.push({ path: p, value: a.get(p) });

const trackedLock = JSON.parse(readFileSync(join(repoRoot, 'package-lock.json'), 'utf8'));
const hiddenHasRootEntry = Object.prototype.hasOwnProperty.call(hiddenNow.packages ?? {}, '');

const r4 = {
  preStateCopyUsed: PRE_STATE_COPY,
  preStateCopySha: sha16(hiddenBeforeBuf),
  hiddenNowSha: sha16(hiddenNowBuf),
  added: hAdded,
  removedCount: hRemoved.length,
  changedCount: hChanged.length,
  hiddenHasRootEntry,
  hiddenEntryCount: Object.keys(hiddenNow.packages ?? {}).length,
  trackedEntryCount: Object.keys(trackedLock.packages ?? {}).length,
};
const r4Hit =
  hAdded.length === 3 &&
  hRemoved.length === 0 &&
  hChanged.length === 0 &&
  hiddenHasRootEntry === false &&
  r4.hiddenEntryCount === 456 &&
  r4.trackedEntryCount === 552 &&
  hAdded.every((x) => x.value === 'Apache-2.0' && /\/license$/.test(x.path));

const predictions = {
  R1: {
    claim: "Q4's claim re-measured with a NUL-delimited reader",
    registered: { paths: ['package-lock.json'] },
    measured: { paths: modifiedPaths, records: zRecords.length, parsed },
    verdict: r1Hit ? 'HIT' : 'MISSED',
  },
  R2: {
    claim: 'known positive for the corrected reader — 3 of 3 synthetic records exact',
    registered: { exact: 3, of: 3 },
    measured: { rows: r2Rows, exact: r2Rows.filter((r) => r.exact).length },
    verdict: r2Hit ? 'HIT' : 'MISSED',
  },
  R3: {
    claim: 'the OLD reader reproduces the defect on the same bytes',
    registered: { atLeastOneWrong: true, expectFirst: 'ackage-lock.json' },
    measured: { rows: r3Rows, firstWrong: r3FirstWrong },
    verdict: r3Hit ? 'HIT' : 'MISSED',
  },
  R4: {
    claim: 'the hidden lockfile moved by exactly the three workspace license leaves, and 3 not 4 because it has no root entry',
    registered: {
      added: 3,
      removed: 0,
      changed: 0,
      hiddenHasRootEntry: false,
      hiddenEntryCount: 456,
      trackedEntryCount: 552,
    },
    measured: r4,
    verdict: r4Hit ? 'HIT' : 'MISSED',
  },
  R5: {
    claim: 'the installed trees are at four distinct hidden-lockfile generations',
    registered: 'REPORTED, NOT PREDICTED — carried from leg 2 Q3 with its provenance, not graded',
    measured: 'see captures-posthoc/two-lockfiles.json -> predictions.Q3.measured.copies',
    verdict: 'REPORTED',
  },
};

const firstFailureText = {};
for (const [id, p] of Object.entries(predictions))
  if (p.verdict === 'MISSED')
    firstFailureText[id] = `registered ${JSON.stringify(p.registered)} / measured ${JSON.stringify(
      p.measured,
    )}`;

const packagesDiff = git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();

const capture = {
  unit: 'unit-584lockfileresolve-2026-12-07',
  leg: 3,
  seat: 'Daedalus',
  prereg: '1f184b1d (CORRECTION.md, committed before this driver existed)',
  subjectHead: git(['rev-parse', 'HEAD']).trim(),
  ranAt: new Date().toISOString(),
  predictions,
  firstFailureText,
  gate: {
    packagesDiffStat: packagesDiff,
    packagesDiffEmpty: packagesDiff === '',
    npmInvoked: false,
    npmTestRun: false,
    standingTestFigure: '156 / 2386 / 1 (un-re-measured)',
  },
};

mkdirSync(dirname(capturePath), { recursive: true });
writeFileSync(capturePath, JSON.stringify(capture, null, 2) + '\n');

const graded = Object.entries(predictions).filter(([, p]) => p.verdict !== 'REPORTED');
const hits = graded.filter(([, p]) => p.verdict === 'HIT').length;
console.log(
  `unit-584 leg 3 — ${hits} of ${graded.length} as registered (R5 reported) — ` +
    Object.entries(predictions).map(([id, p]) => `${id}:${p.verdict}`).join(' · '),
);
console.log(`R1 paths: ${JSON.stringify(modifiedPaths)}`);
console.log(`R3 old reader first wrong: ${JSON.stringify(r3FirstWrong)}`);
console.log(
  `R4 hidden delta: ${hAdded.length} added / ${hRemoved.length} removed / ${hChanged.length} changed; ` +
    `root entry present: ${hiddenHasRootEntry}; ${r4.hiddenEntryCount} vs ${r4.trackedEntryCount} entries`,
);
console.log(`gate: packages/ diff ${packagesDiff === '' ? 'EMPTY' : 'NON-EMPTY'}; npm not invoked`);
console.log(`capture ${capturePath}`);
