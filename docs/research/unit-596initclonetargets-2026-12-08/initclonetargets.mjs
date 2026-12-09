/**
 * unit-596initclonetargets-2026-12-08 — Theseus, 2026-12-08 STOP fire.
 *
 * Resolves the WRITE TARGET of every `git init` (16) and `git clone` (4) site in unit-589vocab's
 * §4 screen. Neither subcommand is in `MUTATING`, so unit-587's cured target reader has never
 * screened them.
 *
 * Every reader is SLICED from the committed unit-587cwdshape/cwdshape.mjs. The ONE semantic change
 * is the vocabulary constant the slice preamble supplies (`MUTATING = ['init','clone']`);
 * `mutatingTargets`'s bytes are untouched. See PREREG §2. Committed before it ran.
 *
 * Subjects are READ, never executed. No scratch tree is created: the known positives are source
 * strings, classified as text.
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
const MUTATING_SUBS = new Set(['add', 'rm', 'commit', 'checkout', 'reset', 'restore', 'clean', 'stash', 'worktree', 'push', 'merge', 'rebase', 'apply', 'mv', 'switch', 'branch', 'tag', 'init', 'clone']);
const git = (args) => {
  childArgvs.push(args);
  return execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 });
};

const die = (code, msg) => {
  writeFileSync(join(OUT, 'refusal.txt'), `REFUSED exit ${code}\n${msg}\n`);
  console.error(`REFUSED exit ${code}: ${msg}`);
  process.exit(code);
};

// ── the slice: every reader span lifted from the committed subject, by anchor ────────────────────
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
  ['exprs', 'const ROOT_EXPR = [', 'const CLONE_EXPR = [/clone/i];'],
  ['assignmentsOf', 'const assignmentsOf = (code, tok) => {', '\n};'],
  ['chainOf', 'const chainOf = (code, tok) => {', '\n};'],
  ['classifyToken', 'const classifyToken = (code, tok) => {', '\n};'],
  ['conciseBody', 'const conciseBody = (code, parenClose) => {', '\n};'],
  ['wrappersIn', 'const wrappersIn = (code) => {', '\n};'],
  ['splitArgs', 'const splitArgs = (s) => {', '\n};'],
  ['IDENT', 'const IDENT = /^[A-Za-z_$][A-Za-z0-9_$]*$/', ';'],
  ['mutatingTargets', 'function mutatingTargets(code, wrappers) {', '\n}'],
  ['bucketRank', 'const BUCKET_RANK = {', '};'],
];
const sliced = {};
for (const [name, anchor, term] of SPANS) {
  const text = sliceSpan(anchor, term);
  if (!text) die(2, `slice anchor or extraction failed for ${name}`);
  sliced[name] = text;
}

// The ONE semantic change, in the PREAMBLE and never inside a sliced span. PREREG §2.
const PREAMBLE =
  `// SLICED VERBATIM from ${SUBJECT} by unit-596's driver. Not hand-typed. Do not edit.\n` +
  `import { declBodies } from '../../../../scripts/lib/decl-body.mjs';\n` +
  `// unit-596 vocabulary substitution (PREREG §2) — the only non-sliced semantics in this file:\n` +
  `const MUTATING = ['init', 'clone'];\n` +
  `const READ_ONLY_CONFIG_FLAGS = [];\n\n`;

const sliceText =
  PREAMBLE +
  [
    sliced.bracketSpan,
    sliced.argvArrays,
    sliced.quotedElements,
    sliced.exprs,
    sliced.assignmentsOf,
    sliced.chainOf,
    sliced.classifyToken,
    sliced.conciseBody,
    sliced.wrappersIn,
    sliced.splitArgs,
    sliced.IDENT,
    sliced.mutatingTargets,
    sliced.bucketRank,
  ].join('\n\n') +
  `\n\nexport { bracketSpan, argvArrays, quotedElements, splitArgs, assignmentsOf, chainOf, classifyToken, conciseBody, wrappersIn, mutatingTargets, BUCKET_RANK, MUTATING, ROOT_EXPR, SEGMENT_APPENDED, TEMP_EXPR, CLONE_EXPR };\n`;

const SLICE_PATH = join(OUT, 'sliced-reader.mjs');
writeFileSync(SLICE_PATH, sliceText);
const R = await import(SLICE_PATH);
for (const n of ['argvArrays', 'quotedElements', 'splitArgs', 'assignmentsOf', 'chainOf', 'classifyToken', 'wrappersIn', 'mutatingTargets']) {
  if (typeof R[n] !== 'function') die(2, `sliced export ${n} is not a function`);
}
if (JSON.stringify(R.MUTATING) !== JSON.stringify(['init', 'clone'])) die(2, 'vocabulary substitution did not take');

// ── the two cripples. Each anchor must hit EXACTLY once. ────────────────────────────────────────
const crippleOnce = (from, inject, path) => {
  const hits = sliceText.split(from).length - 1;
  if (hits !== 1) die(2, `cripple anchor hit ${hits} times, expected exactly 1: ${from}`);
  const p = join(OUT, path);
  writeFileSync(p, sliceText.replace(from, `${from}\n  ${inject}`));
  return import(p);
};
const RC1 = await crippleOnce('const assignmentsOf = (code, tok) => {', 'if (true) return []; // CRIPPLED by unit-596 control C1', 'sliced-reader-c1.mjs');
const RC2 = await crippleOnce('const wrappersIn = (code) => {', 'if (true) return { list: [], refusedDecls: [] }; // CRIPPLED by unit-596 control C2', 'sliced-reader-c2.mjs');

// ── slot resolution: mutatingTargets gives the slot and its target EXPRESSION; classify it ──────
const FLAG = /^-/;
const QUOTED = /^(['"`]).*\1$/s;
const IDENT_RE = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

const classifyExpr = (code, expr, reader) => {
  if (expr === null || expr === undefined || !String(expr).trim().length) return { bucket: 'unresolved-no-target', chain: [] };
  const e = String(expr).trim();
  if (IDENT_RE.test(e)) {
    const c = reader.classifyToken(code, e);
    return { bucket: c.bucket, chain: c.chain.map((x) => `${x.token} = ${x.expr}`).slice(0, 6) };
  }
  // A non-identifier target expression (e.g. `join(REPO,'x')` written inline in the slot). The
  // sliced `classifyToken` keys on a TOKEN, so it cannot be handed an expression; the predicate
  // ARRAYS it tests are the sliced ones, applied to the expression text. Declared in RESULTS §7:
  // this is the one place a classification is not routed through the sliced classifier's own body.
  if (R.CLONE_EXPR.some((r) => r.test(e))) return { bucket: 'clone', chain: [`literal: ${e}`] };
  if (R.TEMP_EXPR.some((r) => r.test(e))) return { bucket: 'scratch-temp', chain: [`literal: ${e}`] };
  const rootish = R.ROOT_EXPR.some((r) => r.test(e));
  if (rootish && R.SEGMENT_APPENDED.some((r) => r.test(e))) return { bucket: 'sandbox-under-root', chain: [`literal: ${e}`] };
  if (rootish) return { bucket: 'repo-root', chain: [`literal: ${e}`] };
  return { bucket: 'unresolved-opaque-expr', chain: [`literal: ${e}`] };
};

/** init/clone argv sites in `code` with their slot, target expression and resolved bucket. */
const siteRows = (code, reader) => {
  const { list: wrappers } = reader.wrappersIn(code);
  const sites = reader.mutatingTargets(code, wrappers);
  return sites.map((s) => {
    const r = classifyExpr(code, s.target, reader);
    return { subs: s.subs, slot: s.shape, targetExpr: s.target === null ? null : String(s.target).trim(), bucket: r.bucket, chain: r.chain };
  });
};

/** unit-595's slot, applied here: the last non-flag, non-quoted element INSIDE the argv. */
const inArgvPositionals = (code, want) => {
  const out = [];
  for (const a of R.argvArrays(code)) {
    const els = R.quotedElements(a.inner);
    if (!els.includes(want)) continue;
    const parts = R.splitArgs(a.inner);
    const positional = parts.filter((p) => !QUOTED.test(p) && !FLAG.test(p) && p.length);
    out.push({ argv: a.inner.trim().slice(0, 120), positional });
  }
  return out;
};

// ── KNOWN POSITIVES FIRST — any failure is a refusal, before any population figure ──────────────
const KP_SRC = {
  KP1: `
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const git = (args, opts) => execFileSync('git', args, { cwd: opts.cwd, encoding: 'utf8' });
execFileSync('git', ['init', '-q'], { cwd: REPO });
`,
  KP2: `
const SYN = mkdtempSync(join(tmpdir(), 'kp-'));
execFileSync('git', ['-C', SYN, 'init', '-q']);
`,
  KP3: `
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const WT = join(REPO, '.testdata', 'x');
execFileSync('git', ['init', '-q'], { cwd: WT });
`,
};
const KP_WANT = { KP1: 'repo-root', KP2: 'scratch-temp', KP3: 'sandbox-under-root' };
const kp = {};
for (const id of ['KP1', 'KP2', 'KP3']) {
  const rows = siteRows(KP_SRC[id], R);
  const buckets = rows.map((r) => r.bucket);
  kp[id] = { want: KP_WANT[id], buckets, slots: rows.map((r) => r.slot), pass: buckets.includes(KP_WANT[id]) };
  if (!kp[id].pass) die(3, `${id} did not fire: planted snippet buckets ${JSON.stringify(buckets)} slots ${JSON.stringify(rows.map((r) => r.slot))} — expected ${KP_WANT[id]}`);
}

// ── population, from unit-589's committed capture ───────────────────────────────────────────────
const allSites = JSON.parse(readFileSync(join(REPO, SITES), 'utf8'));
const pop = allSites.filter((s) => s.sub === 'init' || s.sub === 'clone');
const popFiles = [...new Set(pop.map((s) => s.file))].sort();
if (!popFiles.length) die(2, 'population filter yielded 0 files');
const capInit = pop.filter((s) => s.sub === 'init').length;
const capClone = pop.filter((s) => s.sub === 'clone').length;

const srcOf = {};
for (const f of popFiles) srcOf[f] = stripSource(readFileSync(join(REPO, f), 'utf8'), false);

// ── the population drive ────────────────────────────────────────────────────────────────────────
const rows = [];
const c1rows = [];
const c2rows = [];
for (const f of popFiles) {
  const code = srcOf[f];
  for (const r of siteRows(code, R)) rows.push({ file: f, ...r, bindingCount: r.targetExpr && IDENT_RE.test(r.targetExpr) ? R.assignmentsOf(code, r.targetExpr).length : null });
  for (const r of siteRows(code, RC1)) c1rows.push({ file: f, ...r });
  for (const r of siteRows(code, RC2)) c2rows.push({ file: f, ...r });
}

const isInit = (r) => r.subs.includes('init');
const isClone = (r) => r.subs.includes('clone');
const byBucket = (set) => set.reduce((a, r) => ((a[r.bucket] = (a[r.bucket] || 0) + 1), a), {});
const bySlot = (set) => set.reduce((a, r) => ((a[r.slot] = (a[r.slot] || 0) + 1), a), {});

// P4: unit-595's in-argv slot, applied to this population
const argvPosInit = popFiles.flatMap((f) => inArgvPositionals(srcOf[f], 'init'));
const argvPosClone = popFiles.flatMap((f) => inArgvPositionals(srcOf[f], 'clone'));
const initWithArgvPositional = argvPosInit.filter((x) => x.positional.length > 0);
const cloneWithArgvPositional = argvPosClone.filter((x) => x.positional.length > 0);

// P8: a clone site's FIRST path positional (the source) vs its LAST (the destination)
const cloneSplit = argvPosClone.map((x) => {
  const first = x.positional[0];
  const last = x.positional[x.positional.length - 1];
  const file = popFiles.find((f) => inArgvPositionals(srcOf[f], 'clone').some((y) => y.argv === x.argv));
  const code = file ? srcOf[file] : '';
  return {
    file,
    argv: x.argv,
    first,
    firstBucket: first === undefined ? 'none' : classifyExpr(code, first, R).bucket,
    last,
    lastBucket: last === undefined ? 'none' : classifyExpr(code, last, R).bucket,
  };
});

const resolvedTargets = (set) => set.filter((r) => r.targetExpr !== null && r.targetExpr.length > 0).length;

const P7_SLOTS = ['S2-positional-before', 'S2-positional-after'];
const preds = [
  { id: 'P3a', claim: "unit-589's capture holds 20 init/clone sites in 20 files", expected: '20 / 20', measured: `${pop.length} / ${popFiles.length}`, hit: pop.length === 20 && popFiles.length === 20 },
  { id: 'P3b', claim: "this leg's reader finds >= 20 init/clone argv sites over those files", expected: '>= 20', measured: rows.length, hit: rows.length >= 20 },
  { id: 'P4a', claim: 'init sites with a path positional INSIDE the argv (unit-595 slot)', expected: `0 of ${capInit}`, measured: `${initWithArgvPositional.length} of ${argvPosInit.length}`, hit: initWithArgvPositional.length === 0 },
  { id: 'P4b', claim: 'clone sites with a path positional inside the argv', expected: `${capClone} of ${capClone}`, measured: `${cloneWithArgvPositional.length} of ${argvPosClone.length}`, hit: cloneWithArgvPositional.length === argvPosClone.length && argvPosClone.length > 0 },
  { id: 'P5', claim: 'sites resolving to repo-root', expected: '0', measured: rows.filter((r) => r.bucket === 'repo-root').length, hit: rows.filter((r) => r.bucket === 'repo-root').length === 0 },
  { id: 'P6', claim: 'sites resolving to scratch-temp', expected: '>= 11', measured: rows.filter((r) => r.bucket === 'scratch-temp').length, hit: rows.filter((r) => r.bucket === 'scratch-temp').length >= 11 },
  { id: 'P7', claim: 'init sites whose slot is a wrapper positional', expected: '>= 8', measured: rows.filter((r) => isInit(r) && P7_SLOTS.includes(r.slot)).length, hit: rows.filter((r) => isInit(r) && P7_SLOTS.includes(r.slot)).length >= 8 },
  { id: 'P8', claim: 'every clone site: FIRST positional rootish, LAST not', expected: `${cloneSplit.length} of ${cloneSplit.length}`, measured: `${cloneSplit.filter((c) => c.firstBucket === 'repo-root' && c.lastBucket !== 'repo-root').length} of ${cloneSplit.length}`, hit: cloneSplit.length > 0 && cloneSplit.every((c) => c.firstBucket === 'repo-root' && c.lastBucket !== 'repo-root') },
  {
    id: 'C1',
    claim: 'crippled assignmentsOf => every row THAT REACHES classifyToken becomes unresolved-unassigned-token',
    expected: 'all reachable rows',
    measured: `${c1rows.filter((r) => r.bucket === 'unresolved-unassigned-token').length}/${c1rows.filter((r) => r.targetExpr !== null && IDENT_RE.test(r.targetExpr || '')).length} reachable`,
    hit: c1rows.filter((r) => r.targetExpr !== null && IDENT_RE.test(r.targetExpr || '')).length > 0 && c1rows.filter((r) => r.targetExpr !== null && IDENT_RE.test(r.targetExpr || '')).every((r) => r.bucket === 'unresolved-unassigned-token'),
  },
  {
    id: 'C2',
    claim: 'crippled wrappersIn => count of sites with a non-null resolved target falls by >= 8',
    expected: '>= 8 drop',
    measured: `${resolvedTargets(rows)} -> ${resolvedTargets(c2rows)} (drop ${resolvedTargets(rows) - resolvedTargets(c2rows)})`,
    hit: resolvedTargets(rows) - resolvedTargets(c2rows) >= 8,
  },
];

// ── tail ────────────────────────────────────────────────────────────────────────────────────────
const packagesDiff = git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();
const mutatingArgvs = childArgvs.filter((a) => a.some((x) => MUTATING_SUBS.has(x)));

const out = {
  unit: 'unit-596initclonetargets-2026-12-08',
  seat: 'Theseus',
  ranAt: new Date().toISOString(),
  subjectSliced: SUBJECT,
  populationSource: SITES,
  capture: { sites: pop.length, files: popFiles.length, init: capInit, clone: capClone },
  kp,
  rows,
  bucketsAll: byBucket(rows),
  bucketsInit: byBucket(rows.filter(isInit)),
  bucketsClone: byBucket(rows.filter(isClone)),
  slotsAll: bySlot(rows),
  slotsInit: bySlot(rows.filter(isInit)),
  inArgvPositionals: { init: argvPosInit.length, initWith: initWithArgvPositional.length, clone: argvPosClone.length, cloneWith: cloneWithArgvPositional.length },
  cloneSplit,
  c1Buckets: byBucket(c1rows),
  c2Buckets: byBucket(c2rows),
  c2Slots: bySlot(c2rows),
  fusedRows: rows.filter((r) => (r.bindingCount || 0) >= 2).map((r) => ({ file: r.file, token: r.targetExpr, bindingCount: r.bindingCount })),
  predictions: preds,
  hits: preds.filter((p) => p.hit).length,
  total: preds.length,
  packagesDiff,
  packagesDiffEmpty: packagesDiff === '',
  childArgvs,
  mutatingArgvs,
};
if (mutatingArgvs.length) die(4, `a mutating git subcommand was executed: ${JSON.stringify(mutatingArgvs)}`);
writeFileSync(join(OUT, 'initclonetargets.json'), `${JSON.stringify(out, null, 2)}\n`);

const lines = [];
const say = (s) => { lines.push(s); console.log(s); };
say(`capture        ${pop.length} sites / ${popFiles.length} files (init ${capInit}, clone ${capClone})`);
say(`reader found   ${rows.length} sites (init ${rows.filter(isInit).length}, clone ${rows.filter(isClone).length})`);
say(`buckets ALL    ${JSON.stringify(out.bucketsAll)}`);
say(`buckets INIT   ${JSON.stringify(out.bucketsInit)}`);
say(`buckets CLONE  ${JSON.stringify(out.bucketsClone)}`);
say(`slots INIT     ${JSON.stringify(out.slotsInit)}`);
say(`in-argv pos    init ${initWithArgvPositional.length}/${argvPosInit.length} · clone ${cloneWithArgvPositional.length}/${argvPosClone.length}`);
say(`C1 buckets     ${JSON.stringify(out.c1Buckets)}`);
say(`C2 buckets     ${JSON.stringify(out.c2Buckets)}`);
say(`fused rows     ${out.fusedRows.length}`);
for (const p of preds) say(`${p.hit ? 'HIT ' : 'MISS'} ${p.id}  expected ${p.expected}  measured ${p.measured}`);
say(`SUMMARY ${out.hits} of ${out.total} HIT; KP1-KP3 all fired; mutatingArgvs ${mutatingArgvs.length}; packagesDiffEmpty ${out.packagesDiffEmpty}`);
writeFileSync(join(OUT, 'drive.out'), `${lines.join('\n')}\n`);
