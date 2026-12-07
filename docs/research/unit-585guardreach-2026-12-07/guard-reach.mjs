#!/usr/bin/env node
/*
 * unit-585guardreach — census driver.
 *
 * REGISTERED IN THIS DOCBLOCK BEFORE IT RAN. Committed before execution; see PREREG.md,
 * committed alone in this directory as 0e1191fd before this file existed.
 *
 * Question: how many committed drivers under docs/research mutate repository state through a git
 * subcommand, and of those, how many carry a cleanliness guard watching ONLY tracked state?
 *
 * Predictions, verbatim from PREREG.md sections 1 and 3:
 *   P1  NOT BLIND  population 703 committed docs/research mjs; mismatch EXITS 2
 *   P2            MUTATOR count over the 703: registered  <= 15 and > 0
 *   P3            LIVE-BLIND count (MUTATOR and TRACKED-ONLY GUARD): registered 0
 *   P4            detector FORM coverage on 9 planted sources: registered 6 of 9, with the
 *                 template literal, the single-string sh and the spread named as expected FAILS.
 *                 A false positive on a read or a comment EXITS 2.
 *   P5            wideMinusNarrow > 0 and narrow is a subset of wide
 *   P6            self is in wide and self is NOT in narrow
 *
 * Declared limits, from PREREG section 4, restated so they travel with the code: source text only,
 * a helper-assembled mutation is invisible; reach in source is not a mutation that happened and no
 * driver is re-run here; untracked surfaces other than git own are out of scope (Argus closed the
 * npm route at 1 of 1 this morning); blind to the inverse error.
 *
 * Writes: ONLY this unit own captures directory. Nothing under packages is read or written, which
 * the tail records. npm test not run and not implied.
 */

import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(new URL(import.meta.url)));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const OUT = join(HERE, 'captures');
const SELF = 'docs/research/unit-585guardreach-2026-12-07/guard-reach.mjs';

const git = (args) => execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 });

const die = (code, msg) => {
  console.error(`REFUSING: ${msg}`);
  process.exit(code);
};

// ---------------------------------------------------------------------------
// The detector. One function, used for BOTH the planted forms of P4 and the real census, so P4
// grades the instrument the census actually uses rather than a retype of it.
// ---------------------------------------------------------------------------

const MUTATING = ['config', 'add', 'rm', 'checkout', 'restore', 'reset', 'stash', 'commit', 'clean', 'mv', 'switch', 'apply'];
const READ_ONLY_CONFIG_FLAGS = ['--get', '--get-all', '--list', '--get-regexp'];

/** Narrow key: a git invocation whose FIRST argv element is a literal mutating subcommand. */
function narrowMutators(src) {
  const hits = [];
  // forms: git(['sub', ...]) / execFileSync('git', ['sub', ...]) / spawnSync('git', ['sub', ...])
  const re = /\[\s*(['"`])([a-z-]+)\1/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    const sub = m[2];
    if (!MUTATING.includes(sub)) continue;
    // the array literal must be a git argv: look backwards a short window for a git token
    const before = src.slice(Math.max(0, m.index - 60), m.index);
    if (!/\bgit\b/.test(before)) continue;
    // a line that is a comment is not an invocation
    const lineStart = src.lastIndexOf('\n', m.index) + 1;
    const line = src.slice(lineStart, src.indexOf('\n', m.index) === -1 ? src.length : src.indexOf('\n', m.index));
    if (/^\s*(\/\/|\*|#)/.test(line)) continue;
    // `git config --get x` is a READ
    if (sub === 'config') {
      const after = src.slice(m.index, m.index + 160);
      if (READ_ONLY_CONFIG_FLAGS.some((f) => after.includes(f))) continue;
    }
    hits.push(sub);
  }
  return [...new Set(hits)];
}

/** Wide, value-shaped key: the word git within 40 chars of a mutating verb, comments included. */
function wideMutators(src) {
  const re = /git[^\n]{0,40}?(config|add|checkout|restore|reset|stash|commit|clean)/g;
  const hits = [];
  let m;
  while ((m = re.exec(src)) !== null) hits.push(m[1]);
  return [...new Set(hits)];
}

const TRACKED_GUARD = [/status\s+--short/, /status['",\s]+--short/, /--porcelain/, /diff\s+--stat/, /diff['",\s]+--stat/, /diff\s+--name-only/, /diff['",\s]+--name-only/];
const UNTRACKED_AWARE = [/createHash/, /status\s+-u/, /--untracked/, /--ignored/, /ls-files['",\s]+-o/, /ls-files\s+-o/];

function guardSurface(src) {
  const tracked = TRACKED_GUARD.some((r) => r.test(src));
  const untrackedAware = UNTRACKED_AWARE.some((r) => r.test(src));
  if (!tracked && !untrackedAware) return 'none';
  if (tracked && !untrackedAware) return 'tracked-only';
  if (!tracked && untrackedAware) return 'untracked-aware-only';
  return 'both';
}

// ---------------------------------------------------------------------------
// P4 FIRST. The detector is graded on planted forms BEFORE any census figure is computed, because
// a census figure from an ungraded detector is not a measurement. False positive => exit 2.
// ---------------------------------------------------------------------------

const PLANTED = [
  { id: 'F1-array-config', src: `const r = git(['config','core.hooksPath','x']);`, expect: true },
  { id: 'F2-execFileSync-checkout', src: `execFileSync('git', ['checkout','--','f']);`, expect: true },
  { id: 'F3-spawnSync-add', src: `spawnSync('git',['add','-A']);`, expect: true },
  { id: 'F4-template-literal', src: 'const r = git(`stash push -u -m tag`);', expect: true },
  { id: 'F5-single-string-sh', src: `sh('git reset --hard HEAD');`, expect: true },
  { id: 'F6-config-get-is-a-read', src: `const u = git(['config','--get','user.name']);`, expect: false },
  { id: 'F7-status-short', src: `const s = git(['status','--short']);`, expect: false },
  { id: 'F8-spread-argv', src: `const r = git([...BASE,'commit','-m','x']);`, expect: true },
  { id: 'F9-comment-only', src: `// git checkout is forbidden here, see CLAUDE.md`, expect: false },
];

const p4rows = PLANTED.map((p) => {
  const flagged = narrowMutators(p.src).length > 0;
  return { id: p.id, expected: p.expect, flagged, correct: flagged === p.expect, falsePositive: flagged && !p.expect };
});
const p4correct = p4rows.filter((r) => r.correct).length;
const p4falsePositives = p4rows.filter((r) => r.falsePositive).map((r) => r.id);

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'p4-form-coverage.json'), JSON.stringify({ registered: '6 of 9', correct: p4correct, rows: p4rows, falsePositives: p4falsePositives }, null, 2));

if (p4falsePositives.length > 0) {
  die(2, `P4 false positive on ${JSON.stringify(p4falsePositives)} — a detector that over-flags makes P2 meaningless. Nothing below measured.`);
}

// ---------------------------------------------------------------------------
// P1 population pin. Mismatch exits 2 with everything below unmeasured.
// ---------------------------------------------------------------------------

// Run 2 only. Re-pinned per CORRECTION.md, committed before this run: 703 was read by a
// `docs/research/**/*.mjs` pathspec that cannot see a .mjs at that directory's own top level, and
// this unit's own driver commit added one more. 705 is the driver's own reader at HEAD e57c0c74.
// The refusal is NOT relaxed, and P1 is graded a MISS in RESULTS.md regardless of this constant.
const files = git(['ls-files', '-z', 'docs/research']).split('\0').filter((f) => f.endsWith('.mjs'));
const REGISTERED_POP = 705;
if (files.length !== REGISTERED_POP) {
  writeFileSync(join(OUT, 'p1-population-mismatch.json'), JSON.stringify({ registered: REGISTERED_POP, measured: files.length, memberList: files }, null, 2));
  die(2, `P1 population moved: registered ${REGISTERED_POP}, measured ${files.length}. Every figure below is keyed on it, so nothing below is measured.`);
}

// ---------------------------------------------------------------------------
// The census.
// ---------------------------------------------------------------------------

const rows = [];
for (const f of files) {
  let src;
  try {
    src = readFileSync(join(REPO, f), 'utf8');
  } catch (e) {
    rows.push({ file: f, unreadable: String(e && e.message) });
    continue;
  }
  const narrow = narrowMutators(src);
  const wide = wideMutators(src);
  rows.push({ file: f, narrow, wide, guard: guardSurface(src) });
}

const unreadable = rows.filter((r) => r.unreadable);
const narrowMembers = rows.filter((r) => r.narrow && r.narrow.length > 0);
const wideMembers = rows.filter((r) => r.wide && r.wide.length > 0);
const liveBlind = narrowMembers.filter((r) => r.guard === 'tracked-only');

const narrowPaths = new Set(narrowMembers.map((r) => r.file));
const widePaths = new Set(wideMembers.map((r) => r.file));
const narrowNotWide = [...narrowPaths].filter((p) => !widePaths.has(p));

const result = {
  unit: 'unit-585guardreach',
  measuredAt: new Date().toISOString(),
  head: git(['rev-parse', 'HEAD']).trim(),
  P1_population: {
    registeredInPrereg: 703,
    repinnedPerCorrection: REGISTERED_POP,
    measured: files.length,
    unreadable: unreadable.length,
    HIT: false,
    note: 'MISS. 703 was read by a `docs/research/**/*.mjs` pathspec blind to a .mjs at that directory top level; see CORRECTION.md. Re-pinning to proceed does not convert the miss into a hit.',
    memberList: files,
  },
  P4_formCoverage: { registered: '6 of 9', measured: `${p4correct} of 9`, HIT: p4correct === 6, rows: p4rows },
  P2_mutators: {
    registered: '<= 15 and > 0',
    measured: narrowMembers.length,
    HIT: narrowMembers.length <= 15 && narrowMembers.length > 0,
    members: narrowMembers.map((r) => ({ file: r.file, subs: r.narrow, guard: r.guard })),
  },
  P3_liveBlind: {
    registered: 0,
    measured: liveBlind.length,
    HIT: liveBlind.length === 0,
    members: liveBlind.map((r) => ({ file: r.file, subs: r.narrow, guard: r.guard })),
  },
  P5_shapeGap: {
    registered: 'wideMinusNarrow > 0 AND narrow subset of wide',
    narrow: narrowMembers.length,
    wide: wideMembers.length,
    wideMinusNarrow: wideMembers.length - narrowMembers.length,
    narrowNotWide,
    HIT: wideMembers.length - narrowMembers.length > 0 && narrowNotWide.length === 0,
  },
  P6_self: {
    registered: 'self in wide, self NOT in narrow',
    selfInWide: widePaths.has(SELF),
    selfInNarrow: narrowPaths.has(SELF),
    HIT: widePaths.has(SELF) && !narrowPaths.has(SELF),
    narrowExcludingThisUnit: narrowMembers.filter((r) => !r.file.includes('unit-585guardreach')).length,
    wideExcludingThisUnit: wideMembers.filter((r) => !r.file.includes('unit-585guardreach')).length,
  },
  guardSurfaceDistribution: rows.reduce((acc, r) => {
    if (r.guard) acc[r.guard] = (acc[r.guard] || 0) + 1;
    return acc;
  }, {}),
  reportedNotPredicted: {
    mutatingSubcommandsSeen: [...new Set(narrowMembers.flatMap((r) => r.narrow))].sort(),
    mutatorsByGuardSurface: narrowMembers.reduce((acc, r) => {
      acc[r.guard] = (acc[r.guard] || 0) + 1;
      return acc;
    }, {}),
  },
  tail: {
    packagesDiff: git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim(),
    statusOutsideThisUnit: git(['status', '--porcelain=v1', '-z'])
      .split('\0')
      .filter((s) => s.length > 0 && !s.includes('unit-585guardreach')),
  },
};

writeFileSync(join(OUT, 'census.json'), JSON.stringify(result, null, 2));
writeFileSync(join(OUT, 'rows-full.json'), JSON.stringify(rows.filter((r) => (r.narrow && r.narrow.length) || (r.wide && r.wide.length) || r.unreadable), null, 2));

const line = (k, v) => console.log(`${k.padEnd(26)} ${v}`);
console.log('unit-585guardreach — census');
line('P1 population', `${result.P1_population.measured} (registered ${REGISTERED_POP}) ${result.P1_population.HIT ? 'HIT' : 'MISS'}`);
line('P4 form coverage', `${result.P4_formCoverage.measured} (registered 6 of 9) ${result.P4_formCoverage.HIT ? 'HIT' : 'MISS'}`);
line('P2 mutators (narrow)', `${result.P2_mutators.measured} (registered <=15, >0) ${result.P2_mutators.HIT ? 'HIT' : 'MISS'}`);
line('P3 LIVE-BLIND', `${result.P3_liveBlind.measured} (registered 0) ${result.P3_liveBlind.HIT ? 'HIT' : 'MISS'}`);
line('P5 wide/narrow', `wide ${result.P5_shapeGap.wide} narrow ${result.P5_shapeGap.narrow} gap ${result.P5_shapeGap.wideMinusNarrow} ${result.P5_shapeGap.HIT ? 'HIT' : 'MISS'}`);
line('P6 self', `inWide ${result.P6_self.selfInWide} inNarrow ${result.P6_self.selfInNarrow} ${result.P6_self.HIT ? 'HIT' : 'MISS'}`);
line('packages/ diff', JSON.stringify(result.tail.packagesDiff));
console.log('\nP2 members:');
for (const m of result.P2_mutators.members) console.log(`  ${m.guard.padEnd(22)} ${m.subs.join(',').padEnd(18)} ${m.file}`);
console.log('\nP4 rows:');
for (const r of p4rows) console.log(`  ${r.correct ? 'ok  ' : 'FAIL'} ${r.id.padEnd(26)} expected ${r.expected} flagged ${r.flagged}`);
