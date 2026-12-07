#!/usr/bin/env node
/**
 * unit-584lockfileresolve — the one write, and its verification.
 *
 * Registered in PREREG.md (commit b32d5119, alone in this directory before this
 * file existed). Takes the item Theseus boarded unowned in his 2026-12-06 19:55
 * memo: resolve `package-lock.json` so it carries the `license` its four
 * manifests already declare.
 *
 * Usage: node docs/research/unit-584lockfileresolve-2026-12-07/resolve-and-verify.mjs <repoRoot> <capturePath>
 *
 * Writes exactly one tracked file (`package-lock.json`, via npm) and one capture
 * at argv[2]. `mkdirSync` sits BELOW the refusal: a refused run restores the
 * lockfile and writes no capture directory at all.
 *
 * Reads nothing under packages/ and never invokes vitest.
 */

import { readFileSync, writeFileSync, statSync, readdirSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';

const repoRoot = process.argv[2];
const capturePath = process.argv[3];
if (!repoRoot || !capturePath) {
  console.error('usage: resolve-and-verify.mjs <repoRoot> <capturePath>');
  process.exit(64);
}

const sha16 = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 16);
const git = (args, cwd = repoRoot) =>
  execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

const LOCKFILE = join(repoRoot, 'package-lock.json');
const OWN_LICENSE_PATHS = [
  '/packages//license',
  '/packages/packages/client/license',
  '/packages/packages/server/license',
  '/packages/packages/shared/license',
];

// ---------------------------------------------------------------- comparator

/** Flatten to leaf paths. Arrays are indexed; objects keyed. Leaves are scalars. */
function leaves(value, prefix = '', out = new Map()) {
  if (value !== null && typeof value === 'object') {
    const entries = Array.isArray(value)
      ? value.map((v, i) => [String(i), v])
      : Object.entries(value);
    if (entries.length === 0) out.set(prefix, Array.isArray(value) ? '[]' : '{}');
    for (const [k, v] of entries) leaves(v, `${prefix}/${k}`, out);
  } else {
    out.set(prefix, value);
  }
  return out;
}

/** Compare two parsed documents at leaf-path grain. */
function compare(before, after) {
  const a = leaves(before);
  const b = leaves(after);
  const added = [];
  const removed = [];
  const changed = [];
  for (const [p, v] of b) {
    if (!a.has(p)) added.push({ path: p, value: v });
    else if (JSON.stringify(a.get(p)) !== JSON.stringify(v))
      changed.push({ path: p, from: a.get(p), to: v });
  }
  for (const p of a.keys()) if (!b.has(p)) removed.push({ path: p, value: a.get(p) });
  added.sort((x, y) => x.path.localeCompare(y.path));
  removed.sort((x, y) => x.path.localeCompare(y.path));
  changed.sort((x, y) => x.path.localeCompare(y.path));
  return { added, removed, changed, leafCount: { before: a.size, after: b.size } };
}

// ------------------------------------------------- P6: the comparator's KPs
// Run BEFORE the comparator is used on the real question, so that a later
// "0 changed" cannot be a vacuous green on a dead instrument.

const controlText = readFileSync(LOCKFILE, 'utf8');
const controlDoc = JSON.parse(controlText);

const p6a = compare(controlDoc, JSON.parse(controlText));

const mutated = JSON.parse(controlText);
const victimKey = Object.keys(mutated.packages).find(
  (k) => k.startsWith('node_modules/') && typeof mutated.packages[k].version === 'string',
);
const victimPath = `/packages/${victimKey}/version`;
const victimWas = mutated.packages[victimKey].version;
mutated.packages[victimKey].version = `${victimWas}-unit584-planted`;
const p6b = compare(controlDoc, mutated);

const p6aHit = p6a.added.length === 0 && p6a.removed.length === 0 && p6a.changed.length === 0;
const p6bHit =
  p6b.added.length === 0 &&
  p6b.removed.length === 0 &&
  p6b.changed.length === 1 &&
  p6b.changed[0].path === victimPath;

// --------------------------------------------------------------- pre-state

const gitCommonDir = git(['rev-parse', '--git-common-dir']).trim();
const sharedConfigPath = join(gitCommonDir, 'config');
const hiddenLock = join(repoRoot, 'node_modules', '.package-lock.json');

const headLockBlob = execFileSync('git', ['show', 'HEAD:package-lock.json'], {
  cwd: repoRoot,
  maxBuffer: 64 * 1024 * 1024,
});

const pre = {
  lockfile: { sha: sha16(Buffer.from(controlText)), bytes: Buffer.byteLength(controlText) },
  lockfileEqualsHead: sha16(headLockBlob) === sha16(Buffer.from(controlText)),
  entries: Object.keys(controlDoc.packages).length,
  sharedConfig: { path: sharedConfigPath, sha: sha16(readFileSync(sharedConfigPath)) },
  hooksPath: git(['config', '--get', 'core.hooksPath']).trim(),
  nodeModules: {
    hiddenLockSha: (() => {
      try {
        return sha16(readFileSync(hiddenLock));
      } catch {
        return null;
      }
    })(),
    directChildren: (() => {
      try {
        return readdirSync(join(repoRoot, 'node_modules')).length;
      } catch {
        return null;
      }
    })(),
  },
  ownLicenseKeys: OWN_LICENSE_PATHS.filter((p) => leaves(controlDoc).has(p)).length,
};

// ------------------------------------------------------------- the one write

let npmExit = 0;
let npmStdout = '';
let npmStderr = '';
const t0 = Date.now();
try {
  npmStdout = execFileSync(
    'npm',
    ['install', '--package-lock-only', '--ignore-scripts'],
    { cwd: repoRoot, encoding: 'utf8', timeout: 300_000, stdio: ['ignore', 'pipe', 'pipe'] },
  );
} catch (err) {
  npmExit = typeof err.status === 'number' ? err.status : 1;
  npmStdout = err.stdout ?? '';
  npmStderr = err.stderr ?? '';
}
const npmMs = Date.now() - t0;

// --------------------------------------------------------------- post-state

const resultText = readFileSync(LOCKFILE, 'utf8');
const resultDoc = JSON.parse(resultText);
const delta = compare(controlDoc, resultDoc);

const numstat = git(['diff', '--numstat', '--', 'package-lock.json']).trim();
const [insertionsStr, deletionsStr] = numstat ? numstat.split(/\s+/) : ['0', '0'];

const post = {
  lockfile: { sha: sha16(Buffer.from(resultText)), bytes: Buffer.byteLength(resultText) },
  entries: Object.keys(resultDoc.packages).length,
  sharedConfigSha: sha16(readFileSync(sharedConfigPath)),
  hooksPath: git(['config', '--get', 'core.hooksPath']).trim(),
  nodeModules: {
    hiddenLockSha: (() => {
      try {
        return sha16(readFileSync(hiddenLock));
      } catch {
        return null;
      }
    })(),
    directChildren: (() => {
      try {
        return readdirSync(join(repoRoot, 'node_modules')).length;
      } catch {
        return null;
      }
    })(),
  },
  numstat: { insertions: Number(insertionsStr), deletions: Number(deletionsStr), raw: numstat },
};

// ---------------------------------------------------------------- the grades

const addedPaths = delta.added.map((a) => a.path).sort();
const addedValuesAllApache = delta.added.every((a) => a.value === 'Apache-2.0');
const addedSetExact =
  addedPaths.length === OWN_LICENSE_PATHS.length &&
  OWN_LICENSE_PATHS.slice().sort().every((p, i) => p === addedPaths[i]);

const UNIT583_PUBLISHED_SHA = 'ba994b6b873618f6'; // RESULTS.md line 63, read this fire

const predictions = {
  P1: {
    claim: "the resolve's result is byte-identical to unit-583's published scratch result",
    registered: UNIT583_PUBLISHED_SHA,
    measured: post.lockfile.sha,
    verdict: post.lockfile.sha === UNIT583_PUBLISHED_SHA ? 'HIT' : 'MISSED',
    refusal: false,
  },
  P2: {
    claim: 'the semantic delta is exactly four added license leaves and nothing else',
    registered: { added: 4, removed: 0, changed: 0, entriesBefore: 552, entriesAfter: 552 },
    measured: {
      added: delta.added.length,
      removed: delta.removed.length,
      changed: delta.changed.length,
      entriesBefore: pre.entries,
      entriesAfter: post.entries,
      addedPaths,
      addedValuesAllApache,
    },
    verdict:
      addedSetExact &&
      addedValuesAllApache &&
      delta.removed.length === 0 &&
      delta.changed.length === 0 &&
      pre.entries === 552 &&
      post.entries === 552
        ? 'HIT'
        : 'MISSED',
    refusal: true,
  },
  P3: {
    claim: 'the raw diff is 5 insertions / 1 deletion, not "four lines"',
    registered: { insertions: 5, deletions: 1 },
    rivalNamed: { insertions: 6, deletions: 2, when: 'npm places root license after devDependencies' },
    measured: { insertions: post.numstat.insertions, deletions: post.numstat.deletions },
    verdict:
      post.numstat.insertions === 5 && post.numstat.deletions === 1 ? 'HIT' : 'MISSED',
    refusal: false,
  },
  P4a: {
    claim: 'the shared git config is byte-identical before and after',
    registered: { shaUnmoved: true, hooksPath: 'scripts/hooks' },
    measured: {
      shaBefore: pre.sharedConfig.sha,
      shaAfter: post.sharedConfigSha,
      shaUnmoved: pre.sharedConfig.sha === post.sharedConfigSha,
      hooksPathBefore: pre.hooksPath,
      hooksPathAfter: post.hooksPath,
      path: sharedConfigPath,
    },
    verdict:
      pre.sharedConfig.sha === post.sharedConfigSha &&
      pre.hooksPath === post.hooksPath &&
      post.hooksPath === 'scripts/hooks'
        ? 'HIT'
        : 'MISSED',
    refusal: true,
  },
  P4b: {
    claim: 'the prepare hook never ran — no prepare / core.hooksPath line in captured output',
    registered: { prepareLine: false, hooksPathLine: false },
    measured: {
      prepareLine: /(^|\n)>\s*prepare\b/.test(npmStdout + npmStderr),
      hooksPathLine: /core\.hooksPath/.test(npmStdout + npmStderr),
      stdoutBytes: Buffer.byteLength(npmStdout),
      stderrBytes: Buffer.byteLength(npmStderr),
    },
    verdict:
      !/(^|\n)>\s*prepare\b/.test(npmStdout + npmStderr) &&
      !/core\.hooksPath/.test(npmStdout + npmStderr)
        ? 'HIT'
        : 'MISSED',
    refusal: false,
  },
  P5: {
    claim: 'node_modules is not touched',
    registered: 'hidden lockfile sha and direct-child count both unmoved',
    measured: {
      hiddenLockShaBefore: pre.nodeModules.hiddenLockSha,
      hiddenLockShaAfter: post.nodeModules.hiddenLockSha,
      directChildrenBefore: pre.nodeModules.directChildren,
      directChildrenAfter: post.nodeModules.directChildren,
    },
    verdict:
      pre.nodeModules.hiddenLockSha === post.nodeModules.hiddenLockSha &&
      pre.nodeModules.directChildren === post.nodeModules.directChildren
        ? 'HIT'
        : 'MISSED',
    refusal: false,
  },
  P6a: {
    claim: 'negative control — comparator(control, control) reports nothing',
    registered: { added: 0, removed: 0, changed: 0 },
    measured: { added: p6a.added.length, removed: p6a.removed.length, changed: p6a.changed.length },
    verdict: p6aHit ? 'HIT' : 'MISSED',
    refusal: true,
  },
  P6b: {
    claim: 'known positive — comparator sees one planted version change and names its path',
    registered: { changed: 1, path: victimPath },
    measured: {
      added: p6b.added.length,
      removed: p6b.removed.length,
      changed: p6b.changed.length,
      paths: p6b.changed.map((c) => c.path),
      planted: { path: victimPath, from: victimWas, to: `${victimWas}-unit584-planted` },
    },
    verdict: p6bHit ? 'HIT' : 'MISSED',
    refusal: true,
  },
};

// first-failure text for every MISSED prediction, per the capture convention's
// spirit (Argus, CAPTURE-FIRST-FAILURE-TEXT-CONVENTION.md): a verdict without
// the text behind it cannot be compared to another run's verdict.
const firstFailureText = {};
for (const [id, p] of Object.entries(predictions)) {
  if (p.verdict === 'MISSED')
    firstFailureText[id] = `registered ${JSON.stringify(p.registered)} / measured ${JSON.stringify(
      p.measured,
    )}`;
}

// ----------------------------------------------------------------- refusal

const refusalReasons = [];
if (npmExit !== 0) refusalReasons.push(`npm exited ${npmExit}`);
if (!pre.lockfileEqualsHead)
  refusalReasons.push('pre-run package-lock.json did not equal HEAD:package-lock.json');
if (!addedSetExact) refusalReasons.push(`added path set is not the four license paths: ${addedPaths.join(', ')}`);
if (!addedValuesAllApache) refusalReasons.push('an added value is not "Apache-2.0"');
if (delta.removed.length !== 0) refusalReasons.push(`${delta.removed.length} removed leaf paths`);
if (delta.changed.length !== 0)
  refusalReasons.push(
    `${delta.changed.length} changed values: ${delta.changed.slice(0, 5).map((c) => c.path).join(', ')}`,
  );
if (pre.entries !== 552 || post.entries !== 552)
  refusalReasons.push(`entry count moved: ${pre.entries} -> ${post.entries}`);
if (predictions.P4a.verdict !== 'HIT') refusalReasons.push('the shared git config moved');
if (!p6aHit) refusalReasons.push('P6a negative control failed — comparator reports phantom changes');
if (!p6bHit) refusalReasons.push('P6b known positive failed — comparator is not known-live');

if (refusalReasons.length > 0) {
  writeFileSync(LOCKFILE, headLockBlob);
  const restoredSha = sha16(readFileSync(LOCKFILE));
  console.error('REFUSED — package-lock.json restored from HEAD, no capture written');
  for (const r of refusalReasons) console.error(`  - ${r}`);
  console.error(`  restored sha256-16 ${restoredSha} (HEAD blob ${sha16(headLockBlob)})`);
  console.error(`  npm stdout:\n${npmStdout}`);
  console.error(`  npm stderr:\n${npmStderr}`);
  process.exit(2);
}

// ------------------------------------------------------------------- gate

const packagesDiff = git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();
const gate = {
  packagesDiffStat: packagesDiff,
  packagesDiffEmpty: packagesDiff === '',
  npmTestRun: false,
  standingTestFigure: '156 / 2386 / 1 (un-re-measured)',
  trackedFilesWritten: ['package-lock.json'],
  npm: { exit: npmExit, ms: npmMs },
};

// ---------------------------------------------------------------- capture

const capture = {
  unit: 'unit-584lockfileresolve-2026-12-07',
  seat: 'Daedalus',
  prereg: 'b32d5119 (PREREG.md, alone in this directory)',
  subjectHead: git(['rev-parse', 'HEAD']).trim(),
  ranAt: new Date().toISOString(),
  toolVersions: {
    npm: execFileSync('npm', ['--version'], { encoding: 'utf8' }).trim(),
    node: process.version,
  },
  invocation: 'npm install --package-lock-only --ignore-scripts',
  pre,
  post,
  delta: {
    added: delta.added,
    removed: delta.removed,
    changed: delta.changed,
    leafCount: delta.leafCount,
  },
  predictions,
  firstFailureText,
  refused: false,
  gate,
  npmOutput: { stdout: npmStdout, stderr: npmStderr },
};

mkdirSync(dirname(capturePath), { recursive: true });
writeFileSync(capturePath, JSON.stringify(capture, null, 2) + '\n');

const summary = Object.entries(predictions)
  .map(([id, p]) => `${id}:${p.verdict}`)
  .join(' · ');
const hits = Object.values(predictions).filter((p) => p.verdict === 'HIT').length;
const total = Object.keys(predictions).length;
console.log(`unit-584 ${hits} of ${total} as registered — ${summary}`);
console.log(`lockfile ${pre.lockfile.sha} -> ${post.lockfile.sha} (${post.lockfile.bytes} B)`);
console.log(`numstat ${post.numstat.raw || '(no diff)'}`);
console.log(`shared config ${pre.sharedConfig.sha} -> ${post.sharedConfigSha} @ ${sharedConfigPath}`);
console.log(`gate: packages/ diff ${gate.packagesDiffEmpty ? 'EMPTY' : 'NON-EMPTY'}; npm test not run`);
console.log(`capture ${capturePath}`);
