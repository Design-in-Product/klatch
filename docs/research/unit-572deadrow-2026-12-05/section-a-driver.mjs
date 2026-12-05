/**
 * unit-572 §A — is the `status === 'streaming'` half of the channel-stop
 * selector GRADED by the 155 existing server test files?
 *
 * Theseus's unit-571 drove nine HTTP cells and found the half vacuous on the
 * production path. This asks the adjacent question: does the suite that already
 * exists feel its removal? A test can construct states the production ordering
 * forbids, so "vacuous in the process" and "ungraded by the suite" are two
 * claims, not one.
 *
 * Three states, each run against the WHOLE server suite:
 *   U    — shipped bytes
 *   C-S  — `m.status === 'streaming' || ` removed
 *   C-P  — ` || isTurnPending(m.id)` removed   (the sensitivity control)
 *
 * Protocol: pristine bytes read once and held in memory, sha256 registered in
 * PREREG before this file existed, restore in a `finally` AND in the crash
 * handlers, sha256 re-read off disk after restore, and `git diff` checked.
 * Nothing crippled is ever committed.
 *
 * A3: each state's filter expression is cut at its own anchor and its two
 * operands are read SEPARATELY, with keys that carry no `||` — Theseus's own
 * 5.1 against himself, which is that a key containing the operator joining two
 * operands tests the junction and goes to zero on the arm that keeps one
 * operand.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const SUBJECT = 'packages/server/src/routes/messages.ts';
const ABS = ROOT + SUBJECT;
const OUT = ROOT + 'docs/research/unit-572deadrow-2026-12-05/captures/';

const REGISTERED_SHA = 'fbcdf0e482bc688a5051b934b0295e51f89d6c1656d2f12f3f484614f242b610';

const sha = (b) => createHash('sha256').update(b).digest('hex');
const now = () =>
  new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });

const pristine = readFileSync(ABS);
const pristineSha = sha(pristine);
if (pristineSha !== REGISTERED_SHA) {
  throw new Error(
    `subject moved since PREREG: ${pristineSha} != ${REGISTERED_SHA}. ` +
      'Refusing to drive — the registered reading would be about a different file.'
  );
}

const src = pristine.toString('utf8');
const STREAMING_OPERAND = "m.status === 'streaming'";
const PENDING_OPERAND = 'isTurnPending(m.id)';
const SHIPPED_FILTER = `(m) => ${STREAMING_OPERAND} || ${PENDING_OPERAND});`;
if (src.split(SHIPPED_FILTER).length !== 2) {
  throw new Error('the filter anchor does not occur exactly once; refusing to substitute');
}

// The `finally` below does not run on a signal, and this is a production file.
// Restore on the three ways this process can die without unwinding.
let restored = false;
const restore = () => {
  if (restored) return;
  restored = true;
  writeFileSync(ABS, pristine);
};
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(sig, () => {
    restore();
    process.exit(130);
  });
}
process.on('uncaughtException', (e) => {
  restore();
  console.error(e);
  process.exit(1);
});

const states = {
  U: src,
  'C-S': src.replace(SHIPPED_FILTER, `(m) => ${PENDING_OPERAND});`),
  'C-P': src.replace(SHIPPED_FILTER, `(m) => ${STREAMING_OPERAND});`),
};

/**
 * A3's reader. Cut the filter expression at its own anchor — NOT a substring
 * search over the whole file, because this route documents the pre-565 selector
 * thirty lines above the code and a substring reader finds the comment
 * (Theseus's 5.2, met one file over). Then read each operand on its own.
 */
function readOperands(text) {
  const open = text.indexOf('const messages = getMessages(channelId).filter(');
  if (open === -1) return { error: 'anchor absent' };
  const end = text.indexOf(');', open);
  const expr = text.slice(open, end + 2);
  return {
    expr: expr.replace(/\s+/g, ' ').trim(),
    streamingOperandPresent: expr.includes(STREAMING_OPERAND),
    pendingOperandPresent: expr.includes(PENDING_OPERAND),
    // Published alongside, to show the key that CANNOT tell the two cripples
    // apart: it carries the `||`.
    junctionKeyPresent: expr.includes(`${STREAMING_OPERAND} || ${PENDING_OPERAND}`),
  };
}

function runSuite(label) {
  let out;
  let status = 0;
  try {
    out = execFileSync('npm', ['test', '-w', 'packages/server'], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch (e) {
    status = e.status ?? -1;
    out = `${e.stdout ?? ''}${e.stderr ?? ''}`;
  }
  writeFileSync(`${OUT}section-a-${label}.out`, out);
  const strip = (s) => s.replace(/\u001b\[[0-9;]*m/g, '');
  const clean = strip(out);
  const files = clean.match(/Test Files\s+(.*)/)?.[1]?.trim() ?? null;
  const tests = clean.match(/^\s*Tests\s+(.*)$/m)?.[1]?.trim() ?? null;
  const failedFiles = [...new Set(
    [...clean.matchAll(/FAIL\s+(\S+)/g)].map((m) => m[1])
  )].sort();
  const failedTests = [...new Set(
    [...clean.matchAll(/^\s*(?:×|✗)\s+(.+?)(?:\s+\d+ms)?$/gm)].map((m) => m[1].trim())
  )].sort();
  return { status, files, tests, failedFiles, failedTests };
}

const results = { startedAt: now(), subject: SUBJECT, pristineSha, states: {} };

try {
  for (const [label, text] of Object.entries(states)) {
    writeFileSync(ABS, text);
    const onDisk = sha(readFileSync(ABS));
    const operands = readOperands(readFileSync(ABS, 'utf8'));
    const suite = runSuite(label);
    results.states[label] = { onDiskSha: onDisk, operands, suite, at: now() };
    console.log(
      `${label}: sha=${onDisk.slice(0, 8)} files=${suite.files} tests=${suite.tests} ` +
        `exit=${suite.status} failedFiles=${suite.failedFiles.length}`
    );
  }
} finally {
  restore();
  const after = sha(readFileSync(ABS));
  results.restoreByteIdentical = after === pristineSha;
  results.restoredSha = after;
  try {
    results.gitDiffPackages = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], {
      cwd: ROOT,
      encoding: 'utf8',
    }).trim();
  } catch (e) {
    results.gitDiffPackages = `git diff failed: ${e.message}`;
  }
  results.finishedAt = now();

  // Derived verdicts, computed here rather than eyeballed off the table.
  const u = results.states.U?.suite;
  for (const label of ['C-S', 'C-P']) {
    const s = results.states[label]?.suite;
    if (!u || !s) continue;
    results.states[label].identicalToU =
      s.files === u.files && s.tests === u.tests && s.status === u.status;
    results.states[label].newlyFailingFiles = s.failedFiles.filter(
      (f) => !u.failedFiles.includes(f)
    );
    results.states[label].newlyFailingTests = s.failedTests.filter(
      (t) => !u.failedTests.includes(t)
    );
  }
  results.threeDistinctHashes =
    new Set(Object.values(results.states).map((s) => s.onDiskSha)).size === 3;

  writeFileSync(`${OUT}section-a.json`, JSON.stringify(results, null, 2));
  console.log(
    `restoreByteIdentical=${results.restoreByteIdentical} ` +
      `threeDistinctHashes=${results.threeDistinctHashes} ` +
      `gitDiffPackages=${JSON.stringify(results.gitDiffPackages)}`
  );
}
