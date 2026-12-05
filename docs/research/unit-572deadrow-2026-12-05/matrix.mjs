/**
 * unit-572 §B — cripple matrix.
 *
 * Five crippled states of `packages/server/src/claude/client.ts` plus one
 * uncripped control, each run against this unit's nine arms. Red sets were
 * registered in PREREG §B.3 (and `C5` in PREREG-CORRECTION §3) **before this
 * file ran**, derived from each cripple's predicate rather than from the arms'
 * prose — the correction this seat had to make twice in one day on 12-04.
 *
 * Protocol: pristine bytes read once, sha256 compared against the one PREREG
 * registered, restore in a `finally` and on three signals, sha256 re-read after
 * restore, `git diff --stat HEAD -- packages/` checked inside the capture.
 * Nothing crippled is committed.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const SUBJECT = 'packages/server/src/claude/client.ts';
const ABS = ROOT + SUBJECT;
const ARMS = 'src/__tests__/unit572-dead-row-turn.test.ts';
const OUT = ROOT + 'docs/research/unit-572deadrow-2026-12-05/captures/';
const PREREG_COMMIT = '265fcef2';

const sha = (b) => createHash('sha256').update(b).digest('hex');
const now = () =>
  new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });

const pristine = readFileSync(ABS);
const pristineSha = sha(pristine);
const src = pristine.toString('utf8');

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

const CURE = '      if (!getMessage(assistantMessageId)) continue;\n';
if (src.split(CURE).length !== 2) {
  throw new Error('the cure line does not occur exactly once; refusing to substitute');
}

const preCure = execFileSync('git', ['show', `${PREREG_COMMIT}:${SUBJECT}`], {
  cwd: ROOT,
  encoding: 'utf8',
  maxBuffer: 32 * 1024 * 1024,
});

const states = {
  C1: { why: 'the cure line deleted', text: src.replace(CURE, '') },
  C2: {
    why: 'continue -> break',
    text: src.replace(CURE, '      if (!getMessage(assistantMessageId)) break;\n'),
  },
  C3: {
    why: "the existence read replaced by a status read",
    text: src.replace(
      CURE,
      "      if (getMessage(assistantMessageId)?.status !== 'streaming') continue;\n"
    ),
  },
  C4: { why: 'UNCRIPPLED CONTROL', text: src },
  C5: { why: `whole file at ${PREREG_COMMIT}, before the cure existed`, text: preCure },
};

function runArms(label) {
  let out;
  let status = 0;
  try {
    out = execFileSync('npx', ['vitest', 'run', ARMS, '--root', 'packages/server'], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch (e) {
    status = e.status ?? -1;
    out = `${e.stdout ?? ''}${e.stderr ?? ''}`;
  }
  writeFileSync(`${OUT}matrix-${label}.out`, out);
  const clean = out.replace(/\u001b\[[0-9;]*m/g, '');
  // Read each arm's verdict off its own line, so a red set is a reading and not
  // a subtraction from a total.
  const red = [];
  const green = [];
  for (const m of clean.matchAll(/^\s*([✓×✗])\s+(P\d+)[^\n]*$/gm)) {
    (m[1] === '✓' ? green : red).push(m[2]);
  }
  return {
    status,
    red: [...new Set(red)].sort(),
    green: [...new Set(green)].sort(),
    filesLine: clean.match(/Test Files\s+(.*)/)?.[1]?.trim() ?? null,
    testsLine: clean.match(/^\s*Tests\s+(.*)$/m)?.[1]?.trim() ?? null,
  };
}

const REGISTERED = {
  C1: ['P1', 'P2', 'P4', 'P7'],
  C2: ['P7'],
  C3: 'UNKNOWN — registered as "I do not know" in PREREG §B.3',
  C4: [],
  C5: ['P1', 'P2', 'P4', 'P7'],
};

const results = { startedAt: now(), subject: SUBJECT, pristineSha, registered: REGISTERED, states: {} };

try {
  for (const [label, { why, text }] of Object.entries(states)) {
    writeFileSync(ABS, text);
    const onDisk = sha(readFileSync(ABS));
    const arms = runArms(label);
    const reg = REGISTERED[label];
    const asRegistered = Array.isArray(reg)
      ? JSON.stringify(arms.red) === JSON.stringify([...reg].sort())
      : null;
    results.states[label] = { why, onDiskSha: onDisk, arms, asRegistered, at: now() };
    console.log(
      `${label} (${why}): sha=${onDisk.slice(0, 8)} red=[${arms.red.join(',')}] ` +
        `asRegistered=${asRegistered}`
    );
  }
} finally {
  restore();
  const after = sha(readFileSync(ABS));
  results.restoreByteIdentical = after === pristineSha;
  results.restoredSha = after;
  try {
    results.gitDiffPackages = execFileSync(
      'git',
      ['diff', '--stat', 'HEAD', '--', 'packages/'],
      { cwd: ROOT, encoding: 'utf8' }
    ).trim();
  } catch (e) {
    results.gitDiffPackages = `git diff failed: ${e.message}`;
  }
  const hashes = Object.values(results.states).map((s) => s.onDiskSha);
  // C4 is the control and carries the pristine hash by construction, so the
  // right check is that the four CRIPPLED states are distinct from each other
  // and from pristine — not that all five differ.
  const crippled = ['C1', 'C2', 'C3', 'C5'].map((k) => results.states[k]?.onDiskSha);
  results.crippledHashesDistinct = new Set(crippled).size === 4;
  results.controlHashIsPristine = results.states.C4?.onDiskSha === pristineSha;
  results.c5RedSetEqualsC1 =
    JSON.stringify(results.states.C5?.arms.red) === JSON.stringify(results.states.C1?.arms.red);
  results.allHashes = hashes;
  results.finishedAt = now();
  writeFileSync(`${OUT}matrix.json`, JSON.stringify(results, null, 2));
  console.log(
    `restoreByteIdentical=${results.restoreByteIdentical} ` +
      `crippledHashesDistinct=${results.crippledHashesDistinct} ` +
      `controlHashIsPristine=${results.controlHashIsPristine} ` +
      `c5RedSetEqualsC1=${results.c5RedSetEqualsC1} ` +
      `gitDiffPackages=${JSON.stringify(results.gitDiffPackages)}`
  );
}
