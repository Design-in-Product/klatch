/**
 * unit-579runquote — census-repaired.mjs
 *
 * Registered in PREREG.md §3/§4 before this file existed. Committed before it runs.
 *
 * WHAT IT MEASURES. unit-575's census key counted `__tests__/*.test.ts` path strings in a unit's
 * driver bytes and called each one a graded pair. It cannot tell a path a driver RUNS from a path
 * it QUOTES. This driver re-derives that population with a two-level key and grades P1-P5 and P8.
 *
 * TWO LEVELS, AND THE SECOND IS NOT THE GATE (PREREG §3):
 *   level 1  unit gate     a unit with no argv-position `vitest` token runs nothing
 *   level 2  attribution   runDirect | runViaConst | runViaArray | unattributed
 * `unattributed` is a counted residue, not a verdict class, and it never removes a row. PREREG §4
 * P4 is why: attribution-as-gate drops unit-559cure's three files (`...tests` arrives through a
 * function parameter) and takes a published tier-A finding with it.
 *
 * PREDICTIONS GRADED HERE, each on its own line, none conjoined with another's sanity check:
 *   P1  unit-465foilchain x round465-data-delta.test.ts  => quotedOnly, vitestInvokingFiles 0
 *   P2  unit-573p11reproof x unit570-delete-stops-the-turn.test.ts => runViaConst
 *   P3  published 15 pairs => 11 run + 4 quotedOnly, the 4 being exactly the unit-465* rows
 *   P4  all 4 published tier-A rows retained; 559cure's is `unattributed` AND retained
 *   P5  unattributedCount > 0, and every quotedOnly row's unit has vitestInvokingFiles === 0
 *   P8  delta gate: the retained rows' tier and laterCommitCount are identical to unit-575's
 *       published values for the same (unit, file)
 *
 * It reads git history, driver bytes, and unit-575's published capture. It writes nothing into
 * packages/, runs no test, and edits no other unit's directory. Every write is below every guard.
 */
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const HERE = path.join(ROOT, 'docs/research/unit-579runquote-2026-12-06');
const OUT = path.join(HERE, 'captures');
const RESEARCH = path.join(ROOT, 'docs/research');
const PRIOR = path.join(RESEARCH, 'unit-575reopened-2026-12-05/captures/census.json');

const git = (...args) =>
  execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 });
const sha256 = (b) => crypto.createHash('sha256').update(b).digest('hex');

// ---------------------------------------------------------------- boot guards (all above any write)
const refuse = (why) => {
  console.error(`REFUSING: ${why}`);
  process.exit(2);
};
if (!fs.existsSync(PRIOR)) refuse(`unit-575's published capture is not at ${PRIOR}`);
const priorBytes = fs.readFileSync(PRIOR);
const prior = JSON.parse(priorBytes.toString('utf8'));
if (!Array.isArray(prior.rows) || prior.rows.length !== 15)
  refuse(`unit-575's capture publishes ${prior.rows?.length} rows, not the 15 PREREG §1 registered`);
if (prior.verdict?.P3_pairs !== 15 || prior.verdict?.P3_units !== 12)
  refuse(`unit-575's verdict is not 12 units / 15 pairs`);
const PRIOR_SHA = sha256(priorBytes);

const HEAD = git('rev-parse', 'HEAD').trim();

// ---------------------------------------------------------------- level 0: the same path resolver
// unit-575's resolver, unchanged in behaviour: basename -> tracked path(s). Kept identical on
// purpose so that P3/P8 compare populations and not two different resolvers.
const tracked = git('ls-files').split('\n').filter(Boolean);
const byBase = new Map();
for (const f of tracked) {
  if (!/\.test\.ts$/.test(f)) continue;
  const b = path.basename(f);
  if (!byBase.has(b)) byBase.set(b, []);
  byBase.get(b).push(f);
}

const CODE = /\.(mjs|mts|ts|js|cjs|cts)$/;
const TESTREF = /__tests__\/([A-Za-z0-9._-]+\.test\.ts)/g;

const walk = (d, acc = []) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) walk(f, acc);
    else acc.push(f);
  }
  return acc;
};

// ---------------------------------------------------------------- level 1: the unit gate
// An argv-position vitest token: `'vitest'` or `"vitest"` as an array element or exec argument.
// A `vitest` word in prose, in an import, or in a config key is not an invocation.
const VITEST_ARGV = /(['"])vitest\1/;

// ---------------------------------------------------------------- level 2: path attribution
// Returns one of runDirect | runViaConst | runViaArray | unattributed for one (file, basename).
// Each rule is a separate branch reached by its own literal so the verdict names its reason.
function attribute(text, basename) {
  const lines = text.split('\n');
  const vitestLineIdx = [];
  for (let i = 0; i < lines.length; i += 1) if (VITEST_ARGV.test(lines[i])) vitestLineIdx.push(i);
  if (!vitestLineIdx.length) return { attribution: null, reason: 'no argv-position vitest in file' };

  // The call expression around a vitest token: from the nearest line opening a call up to the
  // line whose brackets close it. Bounded at 12 lines, which covers every invocation shape in the
  // corpus; a wider call is reported `unattributed` rather than guessed at.
  const callSpans = vitestLineIdx.map((i) => {
    let start = i;
    while (start > 0 && !/[([]/.test(lines[start])) start -= 1;
    let end = i;
    let depth = 0;
    for (let j = start; j < Math.min(lines.length, start + 12); j += 1) {
      for (const ch of lines[j]) {
        if (ch === '(' || ch === '[') depth += 1;
        else if (ch === ')' || ch === ']') depth -= 1;
      }
      end = j;
      if (depth <= 0 && j > i) break;
    }
    return lines.slice(start, end + 1).join('\n');
  });
  const inAnyCall = (needle) => callSpans.some((s) => s.includes(needle));

  // runDirect: the path literal itself sits inside a vitest call expression.
  if (callSpans.some((s) => new RegExp(`__tests__/${basename.replace(/\./g, '\\.')}`).test(s)))
    return { attribution: 'runDirect', reason: 'path literal inside the vitest call expression' };

  // runViaConst / runViaArray: a const binding whose initialiser carries the path, whose
  // identifier is used inside a vitest call expression.
  const bre = basename.replace(/\./g, '\\.');
  const constScalar = new RegExp(
    `const\\s+([A-Za-z_$][\\w$]*)\\s*=\\s*['\`"][^'\`"]*__tests__/${bre}['\`"]`,
    'g',
  );
  for (const m of text.matchAll(constScalar))
    if (inAnyCall(m[1]))
      return { attribution: 'runViaConst', reason: `const ${m[1]} used in the vitest call` };

  // const X = [ ... '<path>' ... ]  — the array literal may span lines.
  const constArray = /const\s+([A-Za-z_$][\w$]*)\s*=\s*\[([\s\S]{0,600}?)\]/g;
  for (const m of text.matchAll(constArray))
    if (new RegExp(`__tests__/${bre}`).test(m[2]) && inAnyCall(m[1]))
      return { attribution: 'runViaArray', reason: `const ${m[1]}[] spread into the vitest call` };

  return { attribution: 'unattributed', reason: 'unit invokes vitest; no rule reaches this literal' };
}

// ---------------------------------------------------------------- population, re-derived
const units = fs
  .readdirSync(RESEARCH, { withFileTypes: true })
  .filter((e) => e.isDirectory() && fs.existsSync(path.join(RESEARCH, e.name, 'RESULTS.md')))
  .map((e) => e.name)
  .sort();

const rows = [];
const unitGate = {};
for (const u of units) {
  const dir = path.join(RESEARCH, u);
  const codeFiles = walk(dir).filter((f) => CODE.test(f));
  const texts = new Map();
  for (const f of codeFiles) {
    try {
      texts.set(f, fs.readFileSync(f, 'utf8'));
    } catch {
      /* unreadable: counted as carrying nothing, same as unit-575 */
    }
  }
  const invoking = [...texts.entries()].filter(([, t]) => VITEST_ARGV.test(t)).map(([f]) => f);
  unitGate[u] = { vitestInvokingFiles: invoking.length, invoking: invoking.map((f) => path.relative(ROOT, f)) };

  const bases = new Set();
  for (const t of texts.values()) for (const m of t.matchAll(TESTREF)) bases.add(m[1]);

  for (const b of [...bases].sort()) {
    const hits = byBase.get(b);
    if (!hits) continue; // unresolved basename: unit-575 reports these separately, not as pairs
    let attribution = 'quotedOnly';
    let reason = 'unit contains no argv-position vitest token';
    let namedIn = null;
    if (invoking.length) {
      attribution = 'unattributed';
      reason = 'unit invokes vitest; no rule reaches this literal';
      for (const f of invoking) {
        const a = attribute(texts.get(f), b);
        if (a.attribution && a.attribution !== 'unattributed') {
          attribution = a.attribution;
          reason = a.reason;
          namedIn = path.relative(ROOT, f);
          break;
        }
      }
    }
    rows.push({
      unit: u,
      file: hits[0],
      basename: b,
      vitestInvokingFiles: invoking.length,
      attribution,
      reason,
      namedIn,
      retained: invoking.length > 0,
    });
  }
}

// ---------------------------------------------------------------- P8: delta gate against unit-575
const priorByKey = new Map(prior.rows.map((r) => [`${r.unit}\u0000${r.file}`, r]));
const retained = rows.filter((r) => r.retained);
const quoted = rows.filter((r) => !r.retained);
const deltaRows = [];
for (const r of retained) {
  const p = priorByKey.get(`${r.unit}\u0000${r.file}`);
  deltaRows.push({
    unit: r.unit,
    file: r.file,
    priorTier: p ? p.tier : null,
    priorLaterCommitCount: p ? p.laterCommitCount : null,
    inPriorCapture: !!p,
  });
  if (p) {
    r.tier = p.tier;
    r.laterCommitCount = p.laterCommitCount;
  }
}

// ---------------------------------------------------------------- verdict
const K = (u, f) => `${u}\u0000${f}`;
const ARMS = 'packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts';
const find = (u, f) => rows.find((r) => r.unit === u && r.file === f);

const p1 = find('unit-465foilchain-2026-11-13', 'packages/server/src/__tests__/round465-data-delta.test.ts');
const p2 = find('unit-573p11reproof-2026-12-05', ARMS);
const priorTierA = prior.rows.filter((r) => r.tier === 'A');
const p4Rows = priorTierA.map((p) => {
  const r = find(p.unit, p.file);
  return { unit: p.unit, file: p.file, retained: !!r && r.retained, attribution: r ? r.attribution : null };
});
const p4Throw = find('unit-559cure-2026-12-02', 'packages/server/src/__tests__/unit559-throw-reach.test.ts');
const quotedUnits = [...new Set(quoted.map((r) => r.unit))].sort();
const expected465 = [
  'unit-465byteslabel-2026-11-13',
  'unit-465foilchain-2026-11-13',
  'unit-465s6bounds-2026-11-13',
  'unit-465srckeys-2026-11-12',
];

const verdict = {
  head: HEAD,
  priorCaptureSha256: PRIOR_SHA,
  priorPairs: prior.rows.length,

  P1_knownNegative_quotedOnly: !!p1 && p1.attribution === 'quotedOnly' && p1.vitestInvokingFiles === 0,
  P1_detail: p1 ? { attribution: p1.attribution, vitestInvokingFiles: p1.vitestInvokingFiles } : null,

  P2_knownPositive_runViaConst: !!p2 && p2.attribution === 'runViaConst',
  P2_detail: p2 ? { attribution: p2.attribution, reason: p2.reason, namedIn: p2.namedIn } : null,

  P3_run: retained.length,
  P3_quotedOnly: quoted.length,
  P3_as_registered:
    retained.length === 11 &&
    quoted.length === 4 &&
    JSON.stringify(quotedUnits) === JSON.stringify(expected465),
  P3_quotedUnits: quotedUnits,

  P4_allPriorTierARetained: p4Rows.every((r) => r.retained),
  P4_priorTierACount: priorTierA.length,
  P4_rows: p4Rows,
  P4_throwReach_unattributed_and_retained:
    !!p4Throw && p4Throw.attribution === 'unattributed' && p4Throw.retained === true,

  P5_unattributedCount: rows.filter((r) => r.attribution === 'unattributed').length,
  P5_everyQuotedOnlyHasZeroInvokers: quoted.every((r) => r.vitestInvokingFiles === 0),
  P5_as_registered:
    rows.filter((r) => r.attribution === 'unattributed').length > 0 &&
    quoted.every((r) => r.vitestInvokingFiles === 0),

  P8_allRetainedInPriorCapture: deltaRows.every((d) => d.inPriorCapture),
  P8_tiersUnmoved: retained.every((r) => {
    const p = priorByKey.get(K(r.unit, r.file));
    return p && p.tier === r.tier && p.laterCommitCount === r.laterCommitCount;
  }),
  tierCountsRetained: retained.reduce((a, r) => ((a[r.tier ?? '?'] = (a[r.tier ?? '?'] ?? 0) + 1), a), {}),
  priorTierCounts: prior.verdict.tierCounts,
  attributionCounts: rows.reduce((a, r) => ((a[r.attribution] = (a[r.attribution] ?? 0) + 1), a), {}),

  productDiffEmpty: git('diff', '--stat', 'HEAD', '--', 'packages/').trim() === '',
  priorCaptureUnmoved: sha256(fs.readFileSync(PRIOR)) === PRIOR_SHA,
};

// ---------------------------------------------------------------- write (below every guard)
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(
  path.join(OUT, 'census-repaired.json'),
  JSON.stringify({ verdict, rows, unitGate, deltaRows }, null, 2),
);

console.log('HEAD', HEAD);
console.log('prior capture sha256', PRIOR_SHA);
console.log(`population: run ${retained.length} · quotedOnly ${quoted.length} (prior pairs ${prior.rows.length})`);
console.log('attribution:', JSON.stringify(verdict.attributionCounts));
console.log('tiers (retained):', JSON.stringify(verdict.tierCountsRetained), 'prior:', JSON.stringify(prior.verdict.tierCounts));
console.log('');
for (const r of rows.slice().sort((a, b) => a.unit.localeCompare(b.unit) || a.basename.localeCompare(b.basename))) {
  const t = r.retained ? (r.tier ?? '?') : '-';
  console.log(`  ${t}  ${r.attribution.padEnd(13)}  ${r.unit}  ×  ${r.basename}`);
}
console.log('\nVERDICT');
for (const [k, v] of Object.entries(verdict)) {
  if (typeof v === 'object' && v !== null) continue;
  console.log(' ', k, '=', v);
}
console.log('  P1_detail =', JSON.stringify(verdict.P1_detail));
console.log('  P2_detail =', JSON.stringify(verdict.P2_detail));
console.log('  P3_quotedUnits =', JSON.stringify(verdict.P3_quotedUnits));
console.log('  P4_rows =', JSON.stringify(verdict.P4_rows));
console.log('  attributionCounts =', JSON.stringify(verdict.attributionCounts));
