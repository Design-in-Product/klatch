/**
 * unit-572 §B.4 addendum — is unit-570's REPAIRED `P11` graded by the cure?
 *
 * The main matrix ran only this unit's own arms file, so the repaired `P11`
 * (four-entity round, entity 4 read instead of entity 3) is ungraded by it. The
 * claim I would otherwise be making from reading alone is that the repair turns
 * `P11` into a **second, independent pin** on unit-572's cure: with the cure
 * removed, entity 3's turn runs as well, so the round makes four stream
 * creations and not three.
 *
 * Registered here before this file runs: **`P11` red under `C1`, green under
 * `C4`.** Two states, two runs, the same cripple-and-restore protocol.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const SUBJECT = 'packages/server/src/claude/client.ts';
const ABS = ROOT + SUBJECT;
const ARMS = 'src/__tests__/unit570-delete-stops-the-turn.test.ts';
const OUT = ROOT + 'docs/research/unit-572deadrow-2026-12-05/captures/';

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

const states = { C1: src.replace(CURE, ''), C4: src };
const REGISTERED = { C1: ['P11'], C4: [] };

const results = { startedAt: now(), subject: SUBJECT, pristineSha, registered: REGISTERED, states: {} };

try {
  for (const [label, text] of Object.entries(states)) {
    writeFileSync(ABS, text);
    const onDisk = sha(readFileSync(ABS));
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
    writeFileSync(`${OUT}matrix-p11-${label}.out`, out);
    const clean = out.replace(/\u001b\[[0-9;]*m/g, '');
    const red = [];
    const green = [];
    for (const m of clean.matchAll(/^\s*([✓×✗])\s+(P\d+)[^\n]*$/gm)) {
      (m[1] === '✓' ? green : red).push(m[2]);
    }
    const redSet = [...new Set(red)].sort();
    results.states[label] = {
      onDiskSha: onDisk,
      status,
      red: redSet,
      green: [...new Set(green)].sort(),
      asRegistered: JSON.stringify(redSet) === JSON.stringify([...REGISTERED[label]].sort()),
      at: now(),
    };
    console.log(`${label}: sha=${onDisk.slice(0, 8)} red=[${redSet.join(',')}] asRegistered=${results.states[label].asRegistered}`);
  }
} finally {
  restore();
  results.restoreByteIdentical = sha(readFileSync(ABS)) === pristineSha;
  try {
    results.gitDiffPackages = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], {
      cwd: ROOT,
      encoding: 'utf8',
    }).trim();
  } catch (e) {
    results.gitDiffPackages = `git diff failed: ${e.message}`;
  }
  results.finishedAt = now();
  writeFileSync(`${OUT}matrix-p11.json`, JSON.stringify(results, null, 2));
  console.log(
    `restoreByteIdentical=${results.restoreByteIdentical} gitDiffPackages=${JSON.stringify(results.gitDiffPackages)}`
  );
}
