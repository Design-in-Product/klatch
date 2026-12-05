#!/usr/bin/env node
/**
 * unit-570 cripple matrix.
 *
 * Each row cripples `routes/messages.ts`, re-drives the 11 arms, records which
 * ones redden, and restores the file. The predicted red sets are those of
 * `PREREG.md` §5 **as corrected by `PREREG-CORRECTION.md`**, which was
 * committed before this driver ran (`1a39f4e1`) — `C2` reddens P10 **and** P11.
 *
 * Every anchor is asserted to match **exactly once** before it is applied, and
 * the file is checked byte-identical to its pre-matrix bytes at the end of
 * every row and again at the end of the run.
 *
 * Run from the repo root: `node docs/research/unit-570deleterow-2026-12-04/matrix.mjs`
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const FILE = 'packages/server/src/routes/messages.ts';
const ARMS = 'packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts';
const OUT = 'docs/research/unit-570deleterow-2026-12-04/captures';
const JSON_OUT = '/tmp/unit570-arms.json';
const PRE_CURE_REV = 'def7ef10'; // the PREREG commit: both cures absent

const original = readFileSync(FILE, 'utf8');
const sha = (s) => createHash('sha256').update(s).digest('hex');
const originalSha = sha(original);

const A_BLOCK = `  if (activeStreams.has(id)) {
    abortStream(id);
  }

`;
const A_HEAD = `  if (activeStreams.has(id)) {`;
const B_BLOCK = `  for (const msg of getMessages(channelId)) {
    if (activeStreams.has(msg.id)) abortStream(msg.id);
  }

`;
const B_LINE = `    if (activeStreams.has(msg.id)) abortStream(msg.id);`;

/** Replace `needle` with `repl`, asserting it occurs exactly once. */
function once(src, needle, repl, label) {
  const n = src.split(needle).length - 1;
  if (n !== 1) throw new Error(`${label}: anchor matched ${n} times, expected exactly 1`);
  return src.replace(needle, repl);
}

const preCure = () =>
  execFileSync('git', ['show', `${PRE_CURE_REV}:${FILE}`], { encoding: 'utf8' });

const ROWS = [
  {
    id: 'C6',
    what: 'uncripped — the control row',
    predicted: [],
    apply: (s) => s,
  },
  {
    id: 'C1',
    what: "C-A's abort deleted (the pre-cure single-message route)",
    predicted: ['P1', 'P2'],
    apply: (s) => once(s, A_BLOCK, '', 'C1'),
  },
  {
    id: 'C2',
    what: "C-A's condition forced true (abort unconditionally)",
    predicted: ['P10', 'P11'],
    apply: (s) => once(s, A_HEAD, '  if (true) {', 'C2'),
  },
  {
    id: 'C3',
    what: "C-A's condition replaced by the row's own status",
    predicted: ['P11'],
    apply: (s) => once(s, A_HEAD, "  if (getMessage(id)?.status === 'streaming') {", 'C3'),
  },
  {
    id: 'C4',
    what: "C-B's abort loop deleted",
    predicted: ['P6'],
    apply: (s) => once(s, B_BLOCK, '', 'C4'),
  },
  {
    id: 'C5',
    what: "C-B's condition forced true — registered ALL GREEN in advance",
    predicted: [],
    apply: (s) => once(s, B_LINE, '    if (true) abortStream(msg.id);', 'C5'),
  },
  {
    id: 'C7',
    what: `POST-HOC — whole file reverted to ${PRE_CURE_REV} (both cures absent)`,
    predicted: ['P1', 'P2', 'P6'],
    postHoc: true,
    apply: () => preCure(),
  },
];

/** Drive the arms; return { failed: [ids], passed: [ids], total } */
function drive() {
  try {
    execFileSync(
      'npx',
      ['vitest', 'run', ARMS, '--reporter=json', `--outputFile=${JSON_OUT}`],
      { stdio: 'pipe', encoding: 'utf8' },
    );
  } catch {
    // Non-zero exit is the expected state for a crippled row.
  }
  const report = JSON.parse(readFileSync(JSON_OUT, 'utf8'));
  const seen = [];
  for (const suite of report.testResults ?? []) {
    for (const t of suite.assertionResults ?? []) {
      const m = /^(P\d+)/.exec(t.title);
      if (!m) throw new Error(`arm title does not start with a P-id: ${t.title}`);
      seen.push({ id: m[1], status: t.status });
    }
  }
  if (seen.length !== 11) throw new Error(`expected 11 arms, saw ${seen.length}`);
  return {
    total: seen.length,
    failed: seen.filter((s) => s.status !== 'passed').map((s) => s.id).sort(),
    passed: seen.filter((s) => s.status === 'passed').map((s) => s.id).sort(),
  };
}

const sameSet = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

const results = [];
for (const row of ROWS) {
  const crippled = row.apply(original);
  if (row.id !== 'C6' && crippled === original) {
    throw new Error(`${row.id}: cripple produced an identical file`);
  }
  writeFileSync(FILE, crippled);
  const t0 = Date.now();
  const r = drive();
  const ms = Date.now() - t0;
  writeFileSync(FILE, original);
  const restored = sha(readFileSync(FILE, 'utf8')) === originalSha;

  const predicted = [...row.predicted].sort();
  const verdict = sameSet(predicted, r.failed) ? 'AS PREDICTED' : 'DIVERGED';
  results.push({ ...row, apply: undefined, predicted, observed: r.failed, verdict, ms, restored });
  console.log(
    `${row.id.padEnd(3)} ${verdict.padEnd(12)} predicted [${predicted.join(',') || '—'}]  ` +
    `observed [${r.failed.join(',') || '—'}]  ${ms}ms  restored=${restored}`,
  );
}

const finalSha = sha(readFileSync(FILE, 'utf8'));
const allRestored = finalSha === originalSha;
const diverged = results.filter((r) => r.verdict === 'DIVERGED').map((r) => r.id);

mkdirSync(OUT, { recursive: true });
writeFileSync(
  `${OUT}/matrix.json`,
  JSON.stringify(
    {
      unit: 'unit-570',
      file: FILE,
      preCureRev: PRE_CURE_REV,
      armCount: 11,
      rows: results,
      restoreByteIdentical: allRestored,
      originalSha256: originalSha,
      finalSha256: finalSha,
      diverged,
      ranAt: new Date().toISOString(),
    },
    null,
    2,
  ),
);

console.log(`\nrestore byte-identical: ${allRestored}`);
console.log(`diverged rows: ${diverged.length ? diverged.join(', ') : 'none'}`);
if (!allRestored) process.exit(1);
