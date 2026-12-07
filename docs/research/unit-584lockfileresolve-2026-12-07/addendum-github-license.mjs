#!/usr/bin/env node
/**
 * unit-584lockfileresolve — leg 4, registered in ADDENDUM.md (committed before
 * this file existed).
 *
 * Closes the item unit-582 carried as "still open and NOT doable from a fire":
 * GitHub's licence classification after the CC BY -> Apache-2.0 switch, which
 * Duet asked for. The blocker (the commit must be on main) is met, and the
 * other half of my reason -- that a fire has no network -- was false.
 *
 * Usage: node .../addendum-github-license.mjs <repoRoot> <capturePath>
 *
 * Sends ONE unauthenticated GET to a public repository endpoint with a generic
 * client name. No credential, no token, no personal detail. Reads no file under
 * packages/. Does not invoke npm or vitest.
 */

import { writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname } from 'node:path';

const repoRoot = process.argv[2];
const capturePath = process.argv[3];
if (!repoRoot || !capturePath) {
  console.error('usage: addendum-github-license.mjs <repoRoot> <capturePath>');
  process.exit(64);
}

const git = (args) =>
  execFileSync('git', args, { cwd: repoRoot, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });

const ENDPOINT = 'https://api.github.com/repos/Design-in-Product/klatch';

// the relicense commit, and the author date GitHub's pushed_at must not predate
const RELICENSE_COMMIT = 'efb6ecac';
const relicenseDate = git(['show', '-s', '--format=%cI', RELICENSE_COMMIT]).trim();

let body = null;
let fetchError = null;
let httpStatus = null;
try {
  const res = await fetch(ENDPOINT, {
    headers: {
      accept: 'application/vnd.github+json',
      'user-agent': 'klatch-license-check',
    },
  });
  httpStatus = res.status;
  body = await res.json();
} catch (err) {
  fetchError = String(err && err.message ? err.message : err);
}

const license = body && typeof body === 'object' ? body.license : undefined;

// the three outcomes are kept distinct, per ADDENDUM S1's named rival
let classification;
if (fetchError || httpStatus !== 200) classification = 'UNREAD';
else if (license === null) classification = 'NO_LICENCE_DETECTED';
else if (license && license.spdx_id === 'NOASSERTION') classification = 'NOASSERTION';
else if (license && license.spdx_id) classification = license.spdx_id;
else classification = 'UNEXPECTED_SHAPE';

const pushedAt = body && body.pushed_at ? body.pushed_at : null;
const stale = pushedAt ? new Date(pushedAt) < new Date(relicenseDate) : null;

const s1Verdict =
  classification === 'UNREAD'
    ? 'UNREAD'
    : stale === true
      ? 'STALE'
      : classification === 'Apache-2.0' && license.key === 'apache-2.0'
        ? 'HIT'
        : 'MISSED';

const predictions = {
  S1: {
    claim: 'GitHub classifies the repository as Apache-2.0, not NOASSERTION',
    registered: { spdx_id: 'Apache-2.0', key: 'apache-2.0' },
    measured: {
      httpStatus,
      fetchError,
      classification,
      spdx_id: license ? license.spdx_id : license === null ? null : undefined,
      key: license ? license.key : license === null ? null : undefined,
      name: license ? license.name : license === null ? null : undefined,
    },
    verdict: s1Verdict,
  },
  S2: {
    claim: "the response's own freshness is reported, so the state read is identifiable",
    registered: 'NO EXPECTATION on values; a pushed_at predating the relicense makes S1 STALE',
    measured: {
      pushed_at: pushedAt,
      updated_at: body && body.updated_at ? body.updated_at : null,
      relicenseCommit: RELICENSE_COMMIT,
      relicenseCommitterDate: relicenseDate,
      pushedAtPredatesRelicense: stale,
    },
    verdict: 'REPORTED',
  },
};

const firstFailureText = {};
for (const [id, p] of Object.entries(predictions))
  if (p.verdict === 'MISSED' || p.verdict === 'STALE' || p.verdict === 'UNREAD')
    firstFailureText[id] = `registered ${JSON.stringify(p.registered)} / measured ${JSON.stringify(
      p.measured,
    )}`;

const packagesDiff = git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();

const capture = {
  unit: 'unit-584lockfileresolve-2026-12-07',
  leg: 4,
  seat: 'Daedalus',
  prereg: 'ADDENDUM.md, committed before this driver existed',
  subjectHead: git(['rev-parse', 'HEAD']).trim(),
  ranAt: new Date().toISOString(),
  endpoint: ENDPOINT,
  requestHeaders: { accept: 'application/vnd.github+json', 'user-agent': 'klatch-license-check' },
  predictions,
  firstFailureText,
  gate: {
    packagesDiffStat: packagesDiff,
    packagesDiffEmpty: packagesDiff === '',
    npmInvoked: false,
    npmTestRun: false,
    standingTestFigure: '156 / 2386 / 1 (un-re-measured)',
    networkRequests: 1,
  },
};

mkdirSync(dirname(capturePath), { recursive: true });
writeFileSync(capturePath, JSON.stringify(capture, null, 2) + '\n');

console.log(`unit-584 leg 4 — S1:${s1Verdict} · S2:REPORTED`);
console.log(`HTTP ${httpStatus}${fetchError ? ` (error: ${fetchError})` : ''}`);
console.log(`classification: ${classification}`);
console.log(`pushed_at ${pushedAt} vs relicense ${relicenseDate} -> stale: ${stale}`);
console.log(`gate: packages/ diff ${packagesDiff === '' ? 'EMPTY' : 'NON-EMPTY'}; npm not invoked`);
console.log(`capture ${capturePath}`);
