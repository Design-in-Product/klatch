/**
 * unit-595worktreetargets-2026-12-08 — Theseus, 2026-12-08 WORK fire.
 *
 * Resolves the DESTRUCTION TARGET of every `git worktree remove --force` / `git worktree prune`
 * site in the 9 files unit-589vocab's §4 screen found, 7 of which it left un-target-resolved.
 *
 * The slot is the PATH POSITIONAL, not `cwd`. The classifier is SLICED out of the committed
 * unit-587cwdshape/cwdshape.mjs and never re-typed; see PREREG §2. Committed before it ran.
 *
 * brace-slicer-deliberate: this file walks brackets to split an argv's top-level commas; it does
 * not slice a declaration body, and `scripts/lib/decl-body.mjs` is the reader for that.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = dirname(fileURLToPath(new URL(import.meta.url)));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const OUT = join(HERE, 'captures');
mkdirSync(OUT, { recursive: true });

const SUBJECT = 'docs/research/unit-587cwdshape-2026-12-07/cwdshape.mjs';
const SITES = 'docs/research/unit-589vocab-2026-12-07/captures/added-subcommand-sites.json';

const childArgvs = [];
const MUTATING_SUBS = new Set(['add', 'rm', 'commit', 'checkout', 'reset', 'restore', 'clean', 'stash', 'worktree', 'push', 'merge', 'rebase', 'apply', 'mv', 'switch', 'branch', 'tag']);
const git = (args) => {
  childArgvs.push(args);
  return execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 });
};

const die = (code, msg) => {
  writeFileSync(join(OUT, 'refusal.txt'), `REFUSED exit ${code}\n${msg}\n`);
  console.error(`REFUSED exit ${code}: ${msg}`);
  process.exit(code);
};

// ── the slice: every classifier span lifted from the committed subject ───────────────────────────
const subjectSrc = readFileSync(join(REPO, SUBJECT), 'utf8');
const sliceSpan = (anchor, terminator) => {
  const a = subjectSrc.indexOf(anchor);
  if (a < 0) return null;
  const t = subjectSrc.indexOf(terminator, a + anchor.length);
  if (t < 0) return null;
  const text = subjectSrc.slice(a, t + terminator.length);
  return text.trim().length ? text : null;
};

const SPANS = [
  ['bracketSpan', 'const bracketSpan = (s, open, oc, cc) => {', '\n};'],
  ['argvArrays', 'const argvArrays = (code) => {', '\n};'],
  ['quotedElements', 'const quotedElements = (inner) =>', '\n'],
  ['splitArgs', 'const splitArgs = (s) => {', '\n};'],
  ['classifier', 'const ROOT_EXPR = [', 'const classifyToken = (code, tok) => {'],
  ['classifierTail', 'const classifyToken = (code, tok) => {', '\n};'],
];
const sliced = {};
for (const [name, anchor, term] of SPANS) {
  const text = sliceSpan(anchor, term);
  if (!text) die(2, `slice anchor or extraction failed for ${name}`);
  sliced[name] = text;
}
// `classifier` ends where `classifierTail` begins, so the two concatenate without overlap.
const sliceText =
  `// SLICED VERBATIM from ${SUBJECT} by unit-595's driver. Not hand-typed. Do not edit.\n` +
  `${sliced.bracketSpan}\n\n${sliced.argvArrays}\n\n${sliced.quotedElements}\n` +
  `${sliced.splitArgs}\n\n${sliced.classifier.slice(0, sliced.classifier.length - 'const classifyToken = (code, tok) => {'.length)}\n` +
  `${sliced.classifierTail}\n\n` +
  `export { bracketSpan, argvArrays, quotedElements, splitArgs, assignmentsOf, chainOf, classifyToken, ROOT_EXPR, SEGMENT_APPENDED, TEMP_EXPR, CLONE_EXPR };\n`;
const SLICE_PATH = join(OUT, 'sliced-reader.mjs');
writeFileSync(SLICE_PATH, sliceText);
const R = await import(SLICE_PATH);
for (const n of ['argvArrays', 'quotedElements', 'splitArgs', 'assignmentsOf', 'chainOf', 'classifyToken']) {
  if (typeof R[n] !== 'function') die(2, `sliced export ${n} is not a function`);
}

// the CRIPPLED slice: assignmentsOf returns [] always. One substitution, must hit exactly once.
const CRIPPLE_FROM = 'const assignmentsOf = (code, tok) => {';
const crippleHits = sliceText.split(CRIPPLE_FROM).length - 1;
if (crippleHits !== 1) die(2, `cripple anchor hit ${crippleHits} times, expected exactly 1`);
const crippledText = sliceText.replace(CRIPPLE_FROM, `${CRIPPLE_FROM}\n  if (true) return []; // CRIPPLED by unit-595 control C1`);
const CRIPPLE_PATH = join(OUT, 'sliced-reader-crippled.mjs');
writeFileSync(CRIPPLE_PATH, crippledText);
const RC = await import(CRIPPLE_PATH);

// ── the destructive worktree slot reader ────────────────────────────────────────────────────────
const FLAG = /^-/;
const QUOTED = /^(['"`]).*\1$/s;

/** Destructive `worktree` argv sites in `code`, with the path positional they name. */
const worktreeSites = (code) => {
  const out = [];
  for (const a of R.argvArrays(code)) {
    const els = R.quotedElements(a.inner);
    if (els[0] !== 'worktree') continue;
    if (!els.includes('remove') && !els.includes('prune')) continue;
    const parts = R.splitArgs(a.inner);
    const positional = parts.filter((p) => !QUOTED.test(p) && !FLAG.test(p) && p.length);
    out.push({
      line: code.slice(0, a.start).split('\n').length,
      argv: a.inner.trim().slice(0, 140),
      verb: els.includes('remove') ? 'remove' : 'prune',
      positional,
    });
  }
  return out;
};

const classifySite = (code, site, reader) => {
  if (!site.positional.length) return { ...site, token: null, bucket: 'no-path-positional', chain: [] };
  const tok = site.positional[site.positional.length - 1];
  if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(tok)) return { ...site, token: tok, bucket: 'unresolved-opaque-expr', chain: [] };
  const c = reader.classifyToken(code, tok);
  return { ...site, token: tok, bucket: c.bucket, chain: c.chain.map((x) => `${x.token} = ${x.expr}`).slice(0, 6) };
};

// ── population, derived from unit-589's committed capture ───────────────────────────────────────
const allSites = JSON.parse(readFileSync(join(REPO, SITES), 'utf8'));
const destructive = allSites.filter((s) => {
  if (s.sub !== 'worktree') return false;
  const els = R.quotedElements(s.argv);
  return els.includes('remove') || els.includes('prune');
});
const destructiveFiles = [...new Set(destructive.map((s) => s.file))].sort();
if (!destructiveFiles.length) die(2, 'population filter yielded 0 files');

const RESOLVED_ALREADY = ['round400-instruments/regrade-the-file-scoped-guard.mjs', 'round401-instruments/census-the-branch-polarity-axis.mjs'];
const alreadyResolved = destructiveFiles.filter((f) => RESOLVED_ALREADY.some((r) => f.endsWith(r)));
const unscreened = destructiveFiles.filter((f) => !alreadyResolved.includes(f));

// ── KNOWN POSITIVES FIRST — any failure is a refusal, before any population figure ──────────────
const srcOf = {};
for (const f of destructiveFiles) srcOf[f] = readFileSync(join(REPO, f), 'utf8');

const kp = {};
for (const [id, path] of [['KP1', RESOLVED_ALREADY[0]], ['KP2', RESOLVED_ALREADY[1]]]) {
  const file = destructiveFiles.find((f) => f.endsWith(path));
  if (!file) die(3, `${id}: ${path} is not in the destructive population`);
  const rows = worktreeSites(srcOf[file]).map((s) => classifySite(srcOf[file], s, R));
  const buckets = [...new Set(rows.map((r) => r.bucket))];
  kp[id] = { file, buckets, rows, pass: buckets.includes('sandbox-under-root') };
  if (!kp[id].pass) die(3, `${id} did not fire: ${file} buckets ${JSON.stringify(buckets)} — expected sandbox-under-root`);
}

const PLANT_SANDBOX = `
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const WT = join(REPO, '.testdata', 'plant-595');
git(['worktree', 'remove', '--force', WT]);
`;
const PLANT_ROOT = `
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const WT = REPO;
git(['worktree', 'remove', '--force', WT]);
`;
for (const [id, code, want] of [['KP3', PLANT_SANDBOX, 'sandbox-under-root'], ['KP4', PLANT_ROOT, 'repo-root']]) {
  const rows = worktreeSites(code).map((s) => classifySite(code, s, R));
  const buckets = rows.map((r) => r.bucket);
  kp[id] = { planted: true, buckets, want, pass: buckets.includes(want) };
  if (!kp[id].pass) die(3, `${id} did not fire: planted snippet buckets ${JSON.stringify(buckets)} — expected ${want}`);
}

// ── the population drive ────────────────────────────────────────────────────────────────────────
const rows = [];
for (const f of destructiveFiles) {
  for (const s of worktreeSites(srcOf[f])) {
    rows.push({ file: f, screenedBefore: alreadyResolved.includes(f), ...classifySite(srcOf[f], s, R) });
  }
}
const crippledRows = destructiveFiles.flatMap((f) => worktreeSites(srcOf[f]).map((s) => classifySite(srcOf[f], s, RC)));

const byBucket = (set) => set.reduce((a, r) => ((a[r.bucket] = (a[r.bucket] || 0) + 1), a), {});

// ── predictions ─────────────────────────────────────────────────────────────────────────────────
const loopBindingRows = rows.filter((r) => r.bucket === 'unresolved-unassigned-token');
const unresolvedAny = rows.filter((r) => r.bucket.startsWith('unresolved-'));
const FIXTURE = destructiveFiles.find((f) => f.endsWith('round398-instruments/the-refusable-anchor-counterfactuals.mjs'));
const fixtureSrc = FIXTURE ? srcOf[FIXTURE] : '';
const countWorktree = (s) => (s.match(/worktree/g) || []).length;

const preds = [
  { id: 'P1', claim: 'loop-binding form resolves to unresolved-unassigned-token, >= 1 site', expected: '>= 1', measured: loopBindingRows.length, hit: loopBindingRows.length >= 1 },
  { id: 'P2', claim: 'zero destructive worktree targets classify repo-root', expected: '0', measured: rows.filter((r) => r.bucket === 'repo-root').length, hit: rows.filter((r) => r.bucket === 'repo-root').length === 0 },
  { id: 'P3a', claim: "unit-589's screen: 19 destructive worktree SITES", expected: '19', measured: destructive.length, hit: destructive.length === 19 },
  { id: 'P3b', claim: "unit-589's screen: 9 destructive worktree FILES", expected: '9', measured: destructiveFiles.length, hit: destructiveFiles.length === 9 },
  { id: 'P4a', claim: 'round398 fixture: strings BLANKED leaves 0 worktree occurrences', expected: '0', measured: FIXTURE ? countWorktree(stripSource(fixtureSrc, true)) : 'file-absent', hit: FIXTURE ? countWorktree(stripSource(fixtureSrc, true)) === 0 : false },
  { id: 'P4b', claim: 'round398 fixture: strings KEPT leaves 3 worktree occurrences', expected: '3', measured: FIXTURE ? countWorktree(stripSource(fixtureSrc, false)) : 'file-absent', hit: FIXTURE ? countWorktree(stripSource(fixtureSrc, false)) === 3 : false },
  { id: 'P5', claim: 'unresolved-* is a majority of destructive sites', expected: '> 50%', measured: `${unresolvedAny.length}/${rows.length}`, hit: rows.length > 0 && unresolvedAny.length * 2 > rows.length },
  // C1 is graded TWICE, deliberately. The PREREG's predicate says "every row"; a `worktree prune`
  // site has no path positional at all, so it never reaches `classifyToken` and crippling
  // `assignmentsOf` cannot move it. If any prune site exists the registered predicate is
  // UNSATISFIABLE — a defect in my predicate, not in the cripple. Both readings are published and
  // the registered one is NOT relaxed to fit.
  { id: 'C1-as-registered', claim: 'crippled assignmentsOf => EVERY row unresolved-unassigned-token (predicate as written in PREREG §5)', expected: 'all rows', measured: `${crippledRows.filter((r) => r.bucket === 'unresolved-unassigned-token').length}/${crippledRows.length}`, hit: crippledRows.length > 0 && crippledRows.every((r) => r.bucket === 'unresolved-unassigned-token') },
  { id: 'C1-reachable', claim: 'crippled assignmentsOf => every row THAT REACHES classifyToken becomes unresolved-unassigned-token', expected: 'all reachable rows', measured: `${crippledRows.filter((r) => r.bucket === 'unresolved-unassigned-token').length}/${crippledRows.filter((r) => r.bucket !== 'no-path-positional').length}`, hit: crippledRows.filter((r) => r.bucket !== 'no-path-positional').length > 0 && crippledRows.filter((r) => r.bucket !== 'no-path-positional').every((r) => r.bucket === 'unresolved-unassigned-token') },
];

// ── tail ────────────────────────────────────────────────────────────────────────────────────────
const packagesDiff = git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();
const mutatingArgvs = childArgvs.filter((a) => a.some((x) => MUTATING_SUBS.has(x)));

const out = {
  unit: 'unit-595worktreetargets-2026-12-08',
  seat: 'Theseus',
  ranAt: new Date().toISOString(),
  subjectSliced: SUBJECT,
  populationSource: SITES,
  destructiveSiteCount: destructive.length,
  destructiveFiles,
  alreadyResolved,
  unscreened,
  kp,
  rows,
  bucketsAll: byBucket(rows),
  bucketsUnscreened: byBucket(rows.filter((r) => !r.screenedBefore)),
  crippledBuckets: byBucket(crippledRows),
  predictions: preds,
  hits: preds.filter((p) => p.hit).length,
  total: preds.length,
  packagesDiff,
  packagesDiffEmpty: packagesDiff === '',
  childArgvs,
  mutatingArgvs,
};
if (mutatingArgvs.length) die(4, `a mutating git subcommand was executed: ${JSON.stringify(mutatingArgvs)}`);
writeFileSync(join(OUT, 'worktreetargets.json'), `${JSON.stringify(out, null, 2)}\n`);

console.log(`sites ${destructive.length} in ${destructiveFiles.length} files (${unscreened.length} previously unscreened)`);
console.log(`buckets ALL         ${JSON.stringify(out.bucketsAll)}`);
console.log(`buckets UNSCREENED  ${JSON.stringify(out.bucketsUnscreened)}`);
console.log(`crippled            ${JSON.stringify(out.crippledBuckets)}`);
for (const p of preds) console.log(`${p.hit ? 'HIT ' : 'MISS'} ${p.id}  expected ${p.expected}  measured ${p.measured}`);
console.log(`SUMMARY ${preds.filter((p) => p.hit).length} of ${preds.length} HIT; KP1-KP4 all fired; mutatingArgvs ${mutatingArgvs.length}; packagesDiffEmpty ${out.packagesDiffEmpty}`);
