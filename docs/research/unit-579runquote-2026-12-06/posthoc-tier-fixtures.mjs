/**
 * unit-579runquote — posthoc-tier-fixtures.mjs
 *
 * REGISTERED HERE, IN THIS DOCBLOCK, BEFORE THIS FILE RUNS. Committed before it runs.
 * Nothing in `census-repaired.mjs` or its capture is edited by this file.
 *
 * WHY. Two things the census leg left open:
 *   (a) PREREG §4 P7 — tiers B and C of unit-575's `classifyCommit` fired on ZERO pairs, so two
 *       thirds of that classifier has no known positive. Owed since 12-05, mine, no blocker.
 *   (b) My own P8 was VACUOUS and the census capture says so: it assigned `r.tier` FROM the prior
 *       capture and then compared the two, so it could only ever detect absence, never a moved
 *       tier. A delta gate that reads its answer off its own answer key is not a gate.
 *
 * THE INSTRUMENT IS A SLICE, NEVER A RETYPE. `classifyCommit` is cut out of the published bytes of
 * `unit-575reopened-2026-12-05/census.mjs` and evaluated with `git` injected. A hand-typed copy
 * would grade my typing instead of the published reader. Slice discipline, all four asserted:
 *   - the start anchor occurs EXACTLY ONCE in the file
 *   - the slice's first line IS that anchor and its last line is a column-0 `}`
 *   - the slice's sha256 is published
 *   - P6, the fidelity control: driven with the REAL git over unit-570deleterow's three later
 *     commits, the slice reproduces unit-575's published per-commit tiers
 * If the anchor is not unique, or P6 fails, this driver REFUSES AT BOOT and P7 is reported
 * UNMEASURED (PREREG §4, registered unmeasurable outcome) rather than driven against a retype.
 *
 * LEGS, each graded on its own line:
 *   L1 / P6  slice fidelity against real git and the published per-commit tiers
 *   L2 / P7  four planted fixtures through the SLICED bytes with a stubbed git:
 *              F-A    a removal                                   => A
 *              F-B    additions only, into a PRE-EXISTING it()     => B
 *              F-C    additions wholly inside an it() this diff added => C
 *              F-TOP  one addition at top level, no enclosing block => B, reason naming shared scope
 *            F-TOP is the shape of the real re-opening unit-575 found (a `const sdk = vi.hoisted(…)`
 *            line every arm reads), so the B branch gets a known positive in the reason that
 *            matters, not merely in the tier.
 *   L3       the HONEST delta gate: for each row in BOTH captures, re-derive the tier with the
 *            sliced classifier and the real git at today's HEAD and compare against unit-575's
 *            PUBLISHED value. An increase in `laterCommitCount` is a FINDING (a newly re-opened
 *            grading), not a failure, and is reported as such.
 *
 * NOT CLAIMED. That `classifyCommit` is correct — only that B and C now have driven known
 * positives and that A/B/C/the shared-scope reason are each reached by their own fixture. The four
 * fixtures are synthetic diff and file texts handed to a stub; they have never existed on any
 * branch (PREREG §5).
 *
 * Reads git history and published captures. Writes nothing into packages/, runs no test, edits no
 * other unit's directory. Every write is below every guard.
 */
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const HERE = path.join(ROOT, 'docs/research/unit-579runquote-2026-12-06');
const OUT = path.join(HERE, 'captures');
const PRIOR_DIR = path.join(ROOT, 'docs/research/unit-575reopened-2026-12-05');
const PRIOR_SRC = path.join(PRIOR_DIR, 'census.mjs');
const PRIOR_CAP = path.join(PRIOR_DIR, 'captures/census.json');
const MY_CAP = path.join(OUT, 'census-repaired.json');

const realGit = (...args) =>
  execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 });
const sha256 = (b) => crypto.createHash('sha256').update(b).digest('hex');
const refuse = (why) => {
  console.error(`REFUSING: ${why}`);
  process.exit(2);
};

// ---------------------------------------------------------------- guards (all above any write)
for (const f of [PRIOR_SRC, PRIOR_CAP, MY_CAP]) if (!fs.existsSync(f)) refuse(`missing input ${f}`);
const srcBytes = fs.readFileSync(PRIOR_SRC);
const src = srcBytes.toString('utf8');
const prior = JSON.parse(fs.readFileSync(PRIOR_CAP, 'utf8'));
const mine = JSON.parse(fs.readFileSync(MY_CAP, 'utf8'));
const INPUT_SHAS = {
  'unit-575 census.mjs': sha256(srcBytes),
  'unit-575 census.json': sha256(fs.readFileSync(PRIOR_CAP)),
  'unit-579 census-repaired.json': sha256(fs.readFileSync(MY_CAP)),
};

// ---- the slice, with its anchor pinned at both ends
const ANCHOR = 'function classifyCommit(sha, file) {';
const anchorHits = src.split('\n').filter((l) => l === ANCHOR).length;
if (anchorHits !== 1) refuse(`start anchor occurs ${anchorHits} times, not exactly once`);
const lines = src.split('\n');
const start = lines.indexOf(ANCHOR);
let end = -1;
for (let i = start + 1; i < lines.length; i += 1)
  if (lines[i] === '}') {
    end = i;
    break;
  }
if (end === -1) refuse('no column-0 closing brace found after the start anchor');
const sliceLines = lines.slice(start, end + 1);
const slice = sliceLines.join('\n');
if (sliceLines[0] !== ANCHOR) refuse('slice does not begin at the anchor');
if (sliceLines[sliceLines.length - 1] !== '}') refuse('slice does not end at a column-0 brace');
const SLICE_SHA = sha256(Buffer.from(slice, 'utf8'));

const makeClassify = (gitImpl) =>
  // eslint-disable-next-line no-new-func
  new Function('git', `${slice}\nreturn classifyCommit;`)(gitImpl);

// ---------------------------------------------------------------- L1 / P6 — slice fidelity
const KP_UNIT = 'unit-570deleterow-2026-12-04';
const KP_FILE = 'packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts';
const kpPrior = prior.rows.find((r) => r.unit === KP_UNIT && r.file === KP_FILE);
if (!kpPrior) refuse(`unit-575's capture has no ${KP_UNIT} x ${KP_FILE} row to control against`);
if (!Array.isArray(kpPrior.later) || kpPrior.later.length !== 3)
  refuse(`control row publishes ${kpPrior.later?.length} later commits, not the 3 PREREG registered`);

const classifyReal = makeClassify(realGit);
const p6 = { expected: [], observed: [], perCommit: [] };
for (const c of kpPrior.later) {
  const got = classifyReal(c.sha, KP_FILE);
  p6.expected.push(c.tier);
  p6.observed.push(got.tier);
  p6.perCommit.push({
    short: c.short,
    publishedTier: c.tier,
    reDerivedTier: got.tier,
    publishedRemoved: c.removedLines,
    reDerivedRemoved: got.removedLines,
    publishedAdded: c.addedLines,
    reDerivedAdded: got.addedLines,
  });
}
const P6_sliceReproducesPublished =
  JSON.stringify(p6.expected) === JSON.stringify(p6.observed) &&
  p6.perCommit.every(
    (x) => x.publishedRemoved === x.reDerivedRemoved && x.publishedAdded === x.reDerivedAdded,
  );
if (!P6_sliceReproducesPublished)
  refuse(
    `slice fidelity control FAILED: published ${JSON.stringify(p6.expected)} vs re-derived ` +
      `${JSON.stringify(p6.observed)} — P7 reported UNMEASURED, no fixture driven`,
  );

// ---------------------------------------------------------------- L2 / P7 — the planted fixtures
// Each fixture is a (diff, after-file) pair handed to a STUBBED git. Synthetic; never on a branch.
const FIXTURES = [
  {
    id: 'F-A',
    expect: 'A',
    why: 'one real removal',
    diff: [
      'diff --git a/x b/x',
      '--- a/x',
      '+++ b/x',
      '@@ -4,1 +4,1 @@',
      '-  expect(1).toBe(1);',
      '+  expect(1).toBe(2);',
    ].join('\n'),
    after: [
      "import { it, expect } from 'vitest';",
      '',
      "it('pre-existing arm', () => {",
      '  expect(1).toBe(2);',
      '});',
    ].join('\n'),
  },
  {
    id: 'F-B',
    expect: 'B',
    why: 'addition into a block the diff did NOT add',
    expectReason: /inside pre-existing block opened at line 3/,
    diff: [
      'diff --git a/x b/x',
      '--- a/x',
      '+++ b/x',
      '@@ -4,0 +5,1 @@',
      '+  expect(3).toBe(3);',
    ].join('\n'),
    after: [
      "import { it, expect } from 'vitest';",
      '',
      "it('pre-existing arm', () => {",
      '  expect(1).toBe(1);',
      '  expect(3).toBe(3);',
      '});',
    ].join('\n'),
  },
  {
    id: 'F-C',
    expect: 'C',
    why: 'additions wholly inside an it() the same diff added',
    diff: [
      'diff --git a/x b/x',
      '--- a/x',
      '+++ b/x',
      '@@ -6,0 +7,3 @@',
      "+it('F-C added arm', () => {",
      '+  expect(2).toBe(2);',
      '+});',
    ].join('\n'),
    after: [
      "import { it, expect } from 'vitest';",
      '',
      "it('pre-existing arm', () => {",
      '  expect(1).toBe(1);',
      '});',
      '',
      "it('F-C added arm', () => {",
      '  expect(2).toBe(2);',
      '});',
    ].join('\n'),
  },
  {
    id: 'F-TOP',
    expect: 'B',
    why: 'one addition at top level — shared setup every arm reads, the real re-opening shape',
    expectReason: /no enclosing it\/test — shared scope/,
    diff: [
      'diff --git a/x b/x',
      '--- a/x',
      '+++ b/x',
      '@@ -1,0 +2,1 @@',
      '+const sdk = vi.hoisted(() => ({ calls: 0 }));',
    ].join('\n'),
    after: [
      "import { it, expect } from 'vitest';",
      'const sdk = vi.hoisted(() => ({ calls: 0 }));',
      '',
      "it('arm', () => {",
      '  expect(1).toBe(1);',
      '});',
    ].join('\n'),
  },
];

const p7 = [];
for (const f of FIXTURES) {
  const stub = (...args) => {
    if (args[0] === 'diff') return f.diff;
    if (args[0] === 'show') return f.after;
    throw new Error(`fixture ${f.id}: unexpected git ${args[0]}`);
  };
  const got = makeClassify(stub)('FIXTURE', 'x');
  const reasonText = JSON.stringify(got.outside ?? []);
  p7.push({
    id: f.id,
    why: f.why,
    expectedTier: f.expect,
    observedTier: got.tier,
    tierHit: got.tier === f.expect,
    removedLines: got.removedLines,
    addedLines: got.addedLines,
    outside: got.outside,
    reasonExpected: f.expectReason ? String(f.expectReason) : null,
    reasonHit: f.expectReason ? f.expectReason.test(reasonText) : null,
  });
}
const P7_allFourHit = p7.every((r) => r.tierHit && r.reasonHit !== false);
const P7_branchesReached = [...new Set(p7.map((r) => r.observedTier))].sort();

// ---------------------------------------------------------------- L3 — the honest delta gate
const priorByKey = new Map(prior.rows.map((r) => [`${r.unit}\u0000${r.file}`, r]));
const retained = mine.rows.filter((r) => r.retained);
const intersection = retained.filter((r) => priorByKey.has(`${r.unit}\u0000${r.file}`));
const newMembers = retained
  .filter((r) => !priorByKey.has(`${r.unit}\u0000${r.file}`))
  .map((r) => ({ unit: r.unit, basename: r.basename, attribution: r.attribution }));

const HEAD = realGit('rev-parse', 'HEAD').trim();
const RANK = { A: 3, B: 2, C: 1, N: 0 };
const delta = [];
for (const r of intersection) {
  const p = priorByKey.get(`${r.unit}\u0000${r.file}`);
  const gradingSha = realGit('log', '-1', '--format=%H', '--', `docs/research/${r.unit}/RESULTS.md`).trim();
  const later = gradingSha
    ? realGit('log', '--format=%H', `${gradingSha}..${HEAD}`, '--', r.file).split('\n').filter(Boolean)
    : [];
  let tier = 'N';
  for (const sha of later) {
    const cls = classifyReal(sha, r.file);
    if (RANK[cls.tier] > RANK[tier]) tier = cls.tier;
  }
  delta.push({
    unit: r.unit,
    basename: r.basename,
    publishedTier: p.tier,
    reDerivedTier: tier,
    tierUnmoved: tier === p.tier,
    publishedLaterCount: p.laterCommitCount,
    reDerivedLaterCount: later.length,
    laterCountDelta: later.length - p.laterCommitCount,
    gradingCommitUnmoved: p.gradingCommit.startsWith(gradingSha.slice(0, 7)),
  });
}
const L3_intersectionSize = intersection.length;
const L3_allTiersUnmoved = delta.every((d) => d.tierUnmoved);
const L3_noGradingCommitMoved = delta.every((d) => d.gradingCommitUnmoved);
const L3_newReopenings = delta.filter((d) => d.laterCountDelta > 0);
const L3_isNonVacuous = delta.every((d) => d.reDerivedTier !== undefined) && delta.length > 0;

// ---------------------------------------------------------------- write (below every guard)
const verdict = {
  head: HEAD,
  inputSha256: INPUT_SHAS,
  sliceSha256: SLICE_SHA,
  sliceLineCount: sliceLines.length,
  sliceFirstLine: sliceLines[0],
  sliceLastLine: sliceLines[sliceLines.length - 1],
  sliceAnchorOccurrences: anchorHits,

  P6_sliceReproducesPublished,
  P6_perCommit: p6.perCommit,

  P7_allFourHit,
  P7_branchesReached,
  P7_rows: p7,

  L3_intersectionSize,
  L3_allTiersUnmoved,
  L3_noGradingCommitMoved,
  L3_newReopeningCount: L3_newReopenings.length,
  L3_newReopenings,
  L3_isNonVacuous,
  L3_newMembersOutsideDelta: newMembers,

  productDiffEmpty: realGit('diff', '--stat', 'HEAD', '--', 'packages/').trim() === '',
  inputsUnmoved:
    sha256(fs.readFileSync(PRIOR_SRC)) === INPUT_SHAS['unit-575 census.mjs'] &&
    sha256(fs.readFileSync(PRIOR_CAP)) === INPUT_SHAS['unit-575 census.json'] &&
    sha256(fs.readFileSync(MY_CAP)) === INPUT_SHAS['unit-579 census-repaired.json'],
};

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'tier-fixtures.json'), JSON.stringify({ verdict, slice }, null, 2));

console.log('HEAD', HEAD);
console.log(`slice: ${sliceLines.length} lines, sha256 ${SLICE_SHA}, anchor occurrences ${anchorHits}`);
console.log('');
console.log('L1 / P6  slice fidelity against real git');
for (const x of p6.perCommit)
  console.log(
    `   ${x.short}  published ${x.publishedTier} (-${x.publishedRemoved}/+${x.publishedAdded})  ` +
      `re-derived ${x.reDerivedTier} (-${x.reDerivedRemoved}/+${x.reDerivedAdded})`,
  );
console.log('   P6_sliceReproducesPublished =', P6_sliceReproducesPublished);
console.log('');
console.log('L2 / P7  planted fixtures through the sliced published bytes');
for (const r of p7)
  console.log(
    `   ${r.id.padEnd(6)} expect ${r.expectedTier}  got ${r.observedTier}  tierHit ${r.tierHit}  ` +
      `reasonHit ${r.reasonHit}  (${r.why})`,
  );
console.log('   P7_allFourHit =', P7_allFourHit, '· branches reached =', JSON.stringify(P7_branchesReached));
console.log('');
console.log('L3  delta gate, re-derived rather than copied');
for (const d of delta)
  console.log(
    `   ${d.publishedTier}->${d.reDerivedTier}  later ${d.publishedLaterCount}->${d.reDerivedLaterCount}  ` +
      `${d.unit} × ${d.basename}`,
  );
console.log('   intersection =', L3_intersectionSize, '· allTiersUnmoved =', L3_allTiersUnmoved);
console.log('   noGradingCommitMoved =', L3_noGradingCommitMoved, '· newReopenings =', L3_newReopenings.length);
console.log('   newMembersOutsideDelta =', JSON.stringify(newMembers));
console.log('');
console.log('productDiffEmpty =', verdict.productDiffEmpty, '· inputsUnmoved =', verdict.inputsUnmoved);
