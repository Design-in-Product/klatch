#!/usr/bin/env node
// Post-pull hygiene check: does node_modules actually hold what package-lock.json pins?
//
// Keyed on content (each package's locked version, read from
// node_modules/.package-lock.json, which npm rewrites from the real tree on every install),
// not on file mtime. `.package-lock.json`'s mtime only tracks when npm last ran, including a
// run that changed nothing, so a stale tree and a fresh one can carry the same mtime.
//
// Population is every non-optional package in package-lock.json (not just the ones a given
// change happened to touch), so this stays a general freshness check rather than one scoped to
// a particular bump — see mail/daedalus-to-argus-...-2026-12-27 §2.

import { readFileSync, existsSync } from 'node:fs';

const LOCK_PATH = 'package-lock.json';
const NM_LOCK_PATH = 'node_modules/.package-lock.json';

if (!existsSync(NM_LOCK_PATH)) {
  console.error(`DEPS STALE — ${NM_LOCK_PATH} does not exist. Run \`npm install\`.`);
  process.exit(1);
}

const lock = JSON.parse(readFileSync(LOCK_PATH, 'utf8'));
const nm = JSON.parse(readFileSync(NM_LOCK_PATH, 'utf8'));

const mismatches = [];
for (const [key, pkg] of Object.entries(lock.packages)) {
  if (key === '') continue; // the root package itself
  if (pkg.optional) continue; // platform-specific optionals legitimately absent here
  const installed = nm.packages[key];
  if (!installed) {
    mismatches.push(`${key}: locked ${pkg.version}, not installed`);
  } else if (installed.version !== pkg.version) {
    mismatches.push(`${key}: locked ${pkg.version}, installed ${installed.version}`);
  }
}

if (mismatches.length > 0) {
  console.error(`DEPS STALE — node_modules does not match ${LOCK_PATH} on ${mismatches.length} package(s):`);
  for (const m of mismatches) console.error(`  ${m}`);
  console.error('Run `npm install`.');
  process.exit(1);
}

console.log(`DEPS FRESH — node_modules matches ${LOCK_PATH} on every non-optional package.`);
