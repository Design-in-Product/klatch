/**
 * unit-595worktreetargets-2026-12-08 — ADDENDUM 1 driver. Theseus, 2026-12-08 WORK fire.
 *
 * Splits run 1's 15 `sandbox-under-root` verdicts by whether the token they rest on has ONE
 * in-file binding (attributable) or SEVERAL (fused), and asks whether the fused bindings disagree.
 *
 * The reader is RE-IMPORTED from run 1's PUBLISHED slice `captures/sliced-reader.mjs` — not
 * re-sliced, not re-typed — and `KQ0` pins that file's `assignmentsOf` against the committed
 * subject before any figure is computed. Committed before it ran.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const HERE = dirname(fileURLToPath(new URL(import.meta.url)));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const OUT = join(HERE, 'captures-addendum');
mkdirSync(OUT, { recursive: true });

const childArgvs = [];
const MUTATING_SUBS = new Set(['add', 'rm', 'commit', 'checkout', 'reset', 'restore', 'clean', 'stash', 'worktree', 'push', 'merge', 'rebase', 'apply', 'mv', 'switch', 'branch', 'tag']);
const git = (args) => { childArgvs.push(args); return execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 }); };
const die = (code, msg) => {
  writeFileSync(join(OUT, 'refusal.txt'), `REFUSED exit ${code}\n${msg}\n`);
  console.error(`REFUSED exit ${code}: ${msg}`);
  process.exit(code);
};

const SLICE = 'docs/research/unit-595worktreetargets-2026-12-08/captures/sliced-reader.mjs';
const SUBJECT = 'docs/research/unit-587cwdshape-2026-12-07/cwdshape.mjs';
const RUN1 = 'docs/research/unit-595worktreetargets-2026-12-08/captures/worktreetargets.json';

// ── KQ0 FIRST: the published slice still holds the committed subject's assignmentsOf, verbatim ──
const sliceSrc = readFileSync(join(REPO, SLICE), 'utf8');
const subjectSrc = readFileSync(join(REPO, SUBJECT), 'utf8');
const declOf = (src) => {
  const a = src.indexOf('const assignmentsOf = (code, tok) => {');
  if (a < 0) return null;
  const t = src.indexOf('\n};', a);
  if (t < 0) return null;
  return src.slice(a, t + 3);
};
const kq0 = { subject: declOf(subjectSrc), slice: declOf(sliceSrc) };
kq0.pass = Boolean(kq0.subject) && kq0.subject === kq0.slice;
if (!kq0.pass) die(3, 'KQ0: the published slice\'s assignmentsOf is not verbatim the committed subject\'s');

const R = await import(join(REPO, SLICE));
if (typeof R.assignmentsOf !== 'function' || typeof R.classifyToken !== 'function') die(2, 'slice exports missing');

// ── planted known positives, before any population figure ───────────────────────────────────────
const bucketOfExpr = (tok, expr, extra = '') => R.classifyToken(`const ${tok} = ${expr};\n${extra}`, tok).bucket;

const PLANT_ROOT_DECL = "const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();";
const PLANT_ONE = `${PLANT_ROOT_DECL}\nconst WT = join(REPO, '.testdata', 'plant-one');\n`;
const PLANT_TWO = `${PLANT_ROOT_DECL}\nconst WT = join(REPO, '.testdata', 'plant-two');\nif (x) { const WT = REPO; }\n`;

const kq = {};
{
  const exprs = R.assignmentsOf(PLANT_ONE, 'WT');
  kq.KQ1 = { exprs, count: exprs.length, pass: exprs.length === 1 };
  if (!kq.KQ1.pass) die(3, `KQ1: one-binding plant reported ${exprs.length} expressions, expected 1`);
}
{
  const exprs = R.assignmentsOf(PLANT_TWO, 'WT');
  const buckets = [...new Set(exprs.map((e) => bucketOfExpr('WT', e, PLANT_ROOT_DECL)))];
  kq.KQ2 = { exprs, count: exprs.length, buckets, pass: exprs.length === 2 && buckets.length > 1 };
  if (!kq.KQ2.pass) die(3, `KQ2: two-binding plant reported ${exprs.length} expressions, buckets ${JSON.stringify(buckets)} — expected 2 and a disagreement`);
}

// ── the population: run 1's own rows, re-read from its committed capture ────────────────────────
const run1 = JSON.parse(readFileSync(join(REPO, RUN1), 'utf8'));
const srcOf = {};
for (const f of run1.destructiveFiles) srcOf[f] = readFileSync(join(REPO, f), 'utf8');

const scoped = run1.rows.map((r) => {
  if (!r.token) return { ...r, bindings: 0, exprs: [], perBindingBuckets: [], disagrees: false };
  const exprs = R.assignmentsOf(srcOf[r.file], r.token);
  const perBindingBuckets = [...new Set(exprs.map((e) => bucketOfExpr(r.token, e, srcOf[r.file])))];
  return { ...r, bindings: exprs.length, exprs, perBindingBuckets, disagrees: perBindingBuckets.length > 1 };
});

const sandbox = scoped.filter((r) => r.bucket === 'sandbox-under-root');
const attributable = sandbox.filter((r) => r.bindings === 1);
const fused = sandbox.filter((r) => r.bindings >= 2);
const filesWithFusion = [...new Set(scoped.filter((r) => r.bindings >= 2).map((r) => r.file))];
const disagreeing = scoped.filter((r) => r.disagrees);

const preds = [
  { id: 'A1', claim: 'of the 15 sandbox-under-root rows, how many rest on exactly ONE in-file binding', expected: '>= 1 and <= 14', measured: `${attributable.length}/${sandbox.length}`, hit: attributable.length >= 1 && attributable.length <= 14 },
  { id: 'A2', claim: 'distinct files in which a destructive-worktree token has >= 2 in-file bindings', expected: '>= 1', measured: filesWithFusion.length, hit: filesWithFusion.length >= 1 },
  { id: 'A3', claim: 'rows whose fused bindings DISAGREE on bucket', expected: 'reported, no floor', measured: disagreeing.length, hit: true, reportedOnly: true },
];

const packagesDiff = git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();
const mutatingArgvs = childArgvs.filter((a) => a.some((x) => MUTATING_SUBS.has(x)));
if (mutatingArgvs.length) die(4, `a mutating git subcommand was executed: ${JSON.stringify(mutatingArgvs)}`);

const out = {
  unit: 'unit-595worktreetargets-2026-12-08',
  addendum: 1,
  ranAt: new Date().toISOString(),
  kq0: { pass: kq0.pass, bytes: kq0.subject.length },
  kq,
  sandboxTotal: sandbox.length,
  attributable: attributable.map((r) => ({ file: r.file, line: r.line, token: r.token, bindings: r.bindings })),
  fused: fused.map((r) => ({ file: r.file, line: r.line, token: r.token, bindings: r.bindings, perBindingBuckets: r.perBindingBuckets, exprs: r.exprs })),
  filesWithFusion,
  disagreeing: disagreeing.map((r) => ({ file: r.file, line: r.line, token: r.token, bucket: r.bucket, perBindingBuckets: r.perBindingBuckets, exprs: r.exprs })),
  rows: scoped,
  predictions: preds,
  packagesDiff,
  packagesDiffEmpty: packagesDiff === '',
  childArgvs,
  mutatingArgvs,
};
writeFileSync(join(OUT, 'scope.json'), `${JSON.stringify(out, null, 2)}\n`);

console.log(`KQ0 pass (published slice verbatim from the committed subject, ${kq0.subject.length} bytes)`);
console.log(`KQ1 ${kq.KQ1.count} binding -> pass; KQ2 ${kq.KQ2.count} bindings, buckets ${JSON.stringify(kq.KQ2.buckets)} -> pass`);
console.log(`sandbox-under-root rows ${sandbox.length}: attributable (1 binding) ${attributable.length}, FUSED (>=2) ${fused.length}`);
console.log(`files with fusion ${filesWithFusion.length}: ${JSON.stringify(filesWithFusion)}`);
console.log(`rows whose bindings DISAGREE on bucket: ${disagreeing.length}`);
for (const p of preds) console.log(`${p.reportedOnly ? 'RPT ' : p.hit ? 'HIT ' : 'MISS'} ${p.id}  expected ${p.expected}  measured ${p.measured}`);
console.log(`SUMMARY ${preds.filter((p) => p.hit && !p.reportedOnly).length} of ${preds.filter((p) => !p.reportedOnly).length} graded HIT, 1 reported; mutatingArgvs ${mutatingArgvs.length}; packagesDiffEmpty ${out.packagesDiffEmpty}`);
