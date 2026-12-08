#!/usr/bin/env node
/**
 * `unit-592cwdshorthand-2026-12-08` — the `{ cwd }` SHORTHAND CURE, as one injected parameter.
 *
 * Theseus, 2026-12-08 START fire. `PREREG.md` was committed ALONE in this directory (`a8eb5f9f`,
 * confirmed with `git ls-tree origin/main`) before this file existed. This file is committed
 * before it runs.
 *
 * ## The design, which is the only reason the differential means anything
 *
 * The SUBJECT is `unit-587cwdshape-2026-12-07/cwdshape.mjs`'s cured target reader AS COMMITTED. It
 * is SLICED out — a contiguous span from `const ROOT_EXPR = [` to the end of `curedClassify`, plus
 * `bracketSpan`/`argvArrays`/`quotedElements` from the same file and `MUTATING`/
 * `READ_ONLY_CONFIG_FLAGS` from `unit-585guardreach/guard-reach.mjs` — and NEVER re-typed.
 * *Slicing the inputs and re-typing the verdict is the same defect whichever half is re-typed.*
 *
 * Inside the generated slice, and only there, the THREE `cwd:`-keyed tests are replaced by calls to
 * an INJECTED `CWD` object. Each replacement is a substitution on an exact literal span that must
 * occur EXACTLY ONCE; this driver refuses otherwise, so a substitution that silently rewrote two
 * sites, or none, cannot ship.
 *
 * Two arms, differing in exactly one injected object. `C1` is the row that makes the rest readable:
 * the PRE arm must reproduce the FROZEN 12-07 capture's `target` for all 20 of leg 1's narrow
 * members, 20 of 20. If parameterising changed any answer the arms differ in two things, and this
 * driver REFUSES before any other figure exists.
 *
 * Predictions C1-C9 and controls N0-N2 are PREREG.md's, verbatim in intent, re-stated at each
 * verdict so they travel with the capture.
 *
 * Read-only: `rev-parse`, `ls-files`, `diff --stat`, `status --porcelain`. NO mutating git
 * subcommand is executed. Writes only this unit's own captures dir. Nothing under `packages/`.
 * First-failure text goes to `captures/refusal.txt` before any non-zero exit.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { declBodies } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = dirname(fileURLToPath(new URL(import.meta.url)));
const OUT = join(HERE, 'captures');
mkdirSync(OUT, { recursive: true });

const ARGVS = [];
const git = (args) => {
  ARGVS.push(args);
  return execFileSync('git', args, { cwd: HERE, encoding: 'utf8', maxBuffer: 1 << 28 });
};
const REPO = git(['rev-parse', '--show-toplevel']).trim();

const die = (code, msg) => {
  try {
    writeFileSync(join(OUT, 'refusal.txt'), `REFUSED ${code} @ ${new Date().toISOString()}\n${msg}\n`);
  } catch { /* exit code + stderr are the fallback */ }
  process.stderr.write(`\nREFUSED (${code}): ${msg}\n`);
  process.exit(code);
};

const SUBJ = 'docs/research/unit-587cwdshape-2026-12-07/cwdshape.mjs';
const LEG1 = 'docs/research/unit-585guardreach-2026-12-07/guard-reach.mjs';
const CAPTURE = 'docs/research/unit-587cwdshape-2026-12-07/captures/cwdshape.json';
const KP455 = 'docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs';
const R416 = 'docs/research/round416-instruments/grade-the-rev-stamp-against-a-dirty-index.mjs';

/** ADDENDUM section 1's five, by file. Named there before this unit existed; not chosen here. */
const THE_FIVE = [
  'docs/research/round394-instruments/record-drives.mjs',
  'docs/research/round395-instruments/record-drives.mjs',
  'docs/research/round396-instruments/record-drives.mjs',
  'docs/research/round397-instruments/record-drives.mjs',
  'docs/research/round402-instruments/hand-read-the-unguarded.mjs',
];

// =============================================================================================
// PART 1 — the slice. First, because every figure below is read through it.
// =============================================================================================

const subjSrc = readFileSync(join(REPO, SUBJ), 'utf8');
const leg1src = readFileSync(join(REPO, LEG1), 'utf8');
const subjDecls = declBodies(subjSrc);

const lineOf = (code, idx) => code.slice(0, idx).split('\n').length;

/** A block-bodied declaration's full text, head included. Refuses rather than slicing short. */
const wholeDecl = (src, decls, name, where) => {
  const d = decls.find((x) => x.name === name);
  if (!d) die(2, `cannot find declaration ${name} in ${where}. Not grading a span I could not find.`);
  if (d.kind !== 'block' || d.bodyEnd == null) {
    die(2, `declaration ${name} in ${where} is kind=${d.kind}, not a block body. Not slicing a form decl-body.mjs refuses.`);
  }
  return src.slice(d.headStart, d.bodyEnd + 1);
};

/** A concise arrow sliced by statement: decl-body.mjs reports body:null for these BY DESIGN. */
const wholeStatement = (src, anchor, mustContain, where) => {
  const i = src.indexOf(anchor);
  if (i < 0) die(2, `cannot locate ${JSON.stringify(anchor)} in ${where}.`);
  if (src.indexOf(anchor, i + 1) >= 0) die(2, `anchor ${JSON.stringify(anchor)} occurs more than once in ${where}; refusing an ambiguous slice.`);
  const end = src.indexOf(';', i);
  if (end < 0) die(2, `anchor ${JSON.stringify(anchor)} found in ${where} but no statement terminator follows.`);
  const text = src.slice(i, end + 1);
  if (!new RegExp(mustContain).test(text)) die(2, `the slice at ${JSON.stringify(anchor)} does not contain ${mustContain}; the anchor caught the wrong statement:\n${text}`);
  return text;
};

// The contiguous reader span: ROOT_EXPR .. end of curedClassify.
const spanStartAnchor = 'const ROOT_EXPR = [';
const spanStart = subjSrc.indexOf(spanStartAnchor);
if (spanStart < 0) die(2, `cannot locate ${JSON.stringify(spanStartAnchor)} in ${SUBJ}.`);
if (subjSrc.indexOf(spanStartAnchor, spanStart + 1) >= 0) die(2, `${JSON.stringify(spanStartAnchor)} occurs more than once in ${SUBJ}; refusing an ambiguous start anchor.`);
const ccDecl = subjDecls.find((d) => d.name === 'curedClassify');
if (!ccDecl || ccDecl.kind !== 'block' || ccDecl.bodyEnd == null) {
  die(2, `curedClassify in ${SUBJ} is ${ccDecl ? `kind=${ccDecl.kind}` : 'absent'}; not slicing a span whose end I cannot find.`);
}
if (ccDecl.bodyEnd <= spanStart) die(2, `curedClassify ends at ${ccDecl.bodyEnd}, before the span start ${spanStart}; the anchors do not bracket a region.`);
const readerSpan = subjSrc.slice(spanStart, ccDecl.bodyEnd + 1);

// Everything the span depends on from above it in the same file.
const bracketSpanText = wholeDecl(subjSrc, subjDecls, 'bracketSpan', SUBJ);
const argvArraysText = wholeDecl(subjSrc, subjDecls, 'argvArrays', SUBJ);
const quotedElementsText = wholeStatement(subjSrc, 'const quotedElements =', 'matchAll', SUBJ);

// The vocabulary, sliced out of leg 1 as a contiguous two-declaration span.
const mutIdx = leg1src.indexOf('const MUTATING =');
if (mutIdx < 0) die(2, `cannot locate MUTATING in ${LEG1}.`);
const rocIdx = leg1src.indexOf('const READ_ONLY_CONFIG_FLAGS =', mutIdx);
if (rocIdx < 0) die(2, `cannot locate READ_ONLY_CONFIG_FLAGS after MUTATING in ${LEG1}.`);
const rocEnd = leg1src.indexOf(';', rocIdx);
if (rocEnd < 0) die(2, `READ_ONLY_CONFIG_FLAGS found in ${LEG1} but no statement terminator follows.`);
const vocabText = leg1src.slice(mutIdx, rocEnd + 1);

// --- the three substitutions, each required to hit EXACTLY ONCE ------------------------------

const SUBSTITUTIONS = [
  {
    id: 'S-namesParam',
    what: "wrappersIn: does parameter `n` name the cwd in this wrapper body",
    from: 'new RegExp(`cwd:\\\\s*${n}\\\\b`).test(body)',
    to: 'CWD.namesParam(body, n)',
  },
  {
    id: 'S-fixedToken',
    what: 'wrappersIn: a wrapper with no dir PARAM but a fixed cwd token in its body',
    from: 'body.match(/cwd:\\s*([A-Za-z_$][A-Za-z0-9_$]*)/)',
    to: 'CWD.fixedToken(body)',
  },
  {
    id: 'S-optToken',
    what: 'mutatingTargets S1: a named cwd option in the options object after the argv',
    from: 'after.match(/^\\s*,\\s*\\{[^}]*cwd:\\s*([A-Za-z_$][A-Za-z0-9_$]*)/)',
    to: 'CWD.optToken(after)',
  },
];

let parameterised = readerSpan;
const substReport = [];
for (const s of SUBSTITUTIONS) {
  const n = parameterised.split(s.from).length - 1;
  substReport.push({ id: s.id, what: s.what, from: s.from, to: s.to, occurrences: n, lineInSubject: parameterised.indexOf(s.from) >= 0 ? lineOf(subjSrc, spanStart + parameterised.indexOf(s.from)) : null });
  if (n !== 1) {
    writeFileSync(join(OUT, 'substitutions.json'), JSON.stringify(substReport, null, 2));
    die(2, `substitution ${s.id} matched ${n} times in the sliced reader, not exactly once. A substitution that rewrote ${n === 0 ? 'nothing' : 'more than one site'} is not the one-parameter change this unit claims. Nothing measured.`);
  }
  parameterised = parameterised.split(s.from).join(s.to);
}
// The parameterised span must retain NO `cwd:`-keyed test of its own.
const leftover = [...parameterised.matchAll(/cwd:/g)].map((m) => ({ at: m.index, context: parameterised.slice(Math.max(0, m.index - 40), m.index + 40) }));
writeFileSync(join(OUT, 'substitutions.json'), JSON.stringify({ substReport, leftoverCwdColonInParameterisedSpan: leftover }, null, 2));

const stripUrl = pathToFileURL(join(REPO, 'scripts/lib/strip-source.mjs')).href;
const declUrl = pathToFileURL(join(REPO, 'scripts/lib/decl-body.mjs')).href;

const sliceSrc =
  `// SLICED, not re-typed. Generated by unit-592cwdshorthand/cwdshorthand.mjs from\n` +
  `//   ${SUBJ}   (reader span ROOT_EXPR .. curedClassify, plus bracketSpan/argvArrays/quotedElements)\n` +
  `//   ${LEG1}   (MUTATING, READ_ONLY_CONFIG_FLAGS)\n` +
  `// The ONLY edit is the three substitutions published in captures/substitutions.json.\n` +
  `import { readFileSync } from 'node:fs';\n` +
  `import { join } from 'node:path';\n` +
  `import { stripSource } from '${stripUrl}';\n` +
  `import { declBodies } from '${declUrl}';\n\n` +
  `export function makeReader(CWD, REPO) {\n` +
  `${vocabText}\n\n${bracketSpanText}\n\n${argvArraysText}\n\n${quotedElementsText}\n\n${parameterised}\n\n` +
  `return { curedClassify, wrappersIn, mutatingTargets, classifyToken, MUTATING };\n}\n`;

for (const name of ['MUTATING', 'READ_ONLY_CONFIG_FLAGS', 'bracketSpan', 'argvArrays', 'quotedElements', 'ROOT_EXPR', 'SEGMENT_APPENDED', 'wrappersIn', 'mutatingTargets', 'curedClassify', 'classifyToken', 'conciseBody', 'splitArgs', 'BUCKET_RANK']) {
  if (!new RegExp(`(?:const|function)\\s+${name}\\b`).test(sliceSrc)) {
    die(2, `the generated slice is missing a declaration of ${name}. Refusing to import a partial reader.`);
  }
}
const SLICE_PATH = join(OUT, 'sliced-reader.mjs');
writeFileSync(SLICE_PATH, sliceSrc);
let makeReader;
try {
  ({ makeReader } = await import(pathToFileURL(SLICE_PATH).href));
} catch (e) {
  die(2, `the generated slice does not import: ${e && e.message}. The substitution or the span is malformed; the slice is published at ${SLICE_PATH} for a reader to check.`);
}

// =============================================================================================
// PART 2 — the two arms. They differ in exactly one injected object.
// =============================================================================================

const TOK = '([A-Za-z_$][A-Za-z0-9_$]*)';
/** Shorthand is legal only when the property name IS the variable name, so it yields `cwd` alone. */
const SHORTHAND = /[{,]\s*cwd\s*[,}]/;

const PRE = {
  arm: 'PRE',
  namesParam: (body, n) => new RegExp(`cwd:\\s*${n}\\b`).test(body),
  fixedToken: (body) => body.match(new RegExp(`cwd:\\s*${TOK}`)),
  optToken: (after) => after.match(new RegExp(`^\\s*,\\s*\\{[^}]*cwd:\\s*${TOK}`)),
};
const CURED = {
  arm: 'CURED',
  namesParam: (body, n) => new RegExp(`cwd:\\s*${n}\\b`).test(body) || (n === 'cwd' && SHORTHAND.test(body)),
  fixedToken: (body) => body.match(new RegExp(`cwd:\\s*${TOK}`)) || (SHORTHAND.test(body) ? ['cwd', 'cwd'] : null),
  optToken: (after) => {
    const m = after.match(new RegExp(`^\\s*,\\s*\\{[^}]*cwd:\\s*${TOK}`));
    if (m) return m;
    const sh = after.match(/^\s*,\s*\{\s*(?:[^}]*?[,\s])?cwd\s*[,}]/);
    return sh ? [sh[0], 'cwd'] : null;
  },
};

const pre = makeReader(PRE, REPO);
const cured = makeReader(CURED, REPO);

// =============================================================================================
// PART 3 — C1 FIRST. The PRE arm against the FROZEN 12-07 capture. Refuses.
// =============================================================================================

const frozen = JSON.parse(readFileSync(join(REPO, CAPTURE), 'utf8'));
const frozenTarget = Object.fromEntries(frozen.rows.map((r) => [r.file, r.target]));
const TWENTY = frozen.rows.map((r) => r.file);
if (TWENTY.length !== 20) die(2, `the frozen capture holds ${TWENTY.length} rows, not the 20 leg 1 published. Not grading against a capture that is not the one RESULTS describes.`);

const preRows = TWENTY.map((f) => pre.curedClassify(f));
const c1Mismatches = preRows
  .map((r) => ({ file: r.file, frozen: frozenTarget[r.file], preArm: r.target }))
  .filter((x) => x.frozen !== x.preArm);
const C1 = { registered: 'PRE arm target === frozen 12-07 capture target, 20 of 20', agreed: 20 - c1Mismatches.length, of: 20, mismatches: c1Mismatches, HIT: c1Mismatches.length === 0 };
writeFileSync(join(OUT, 'c1-pre-arm-reproduces-frozen.json'), JSON.stringify(C1, null, 2));
if (!C1.HIT) {
  die(2, `C1: the PRE arm disagrees with the frozen 12-07 capture on ${c1Mismatches.length} of 20 members: ${JSON.stringify(c1Mismatches)}. Parameterising the three cwd tests changed an answer, so the arms differ in more than one thing and no differential below is readable. Nothing measured.`);
}

// --- C2: the known positive under CURED, before any other cured figure -----------------------

const kpCured = cured.curedClassify(KP455);
const C2 = { registered: 'repo-root under CURED', measured: kpCured.target, HIT: kpCured.target === 'repo-root', sites: kpCured.sites.map((s) => ({ subs: s.subs, shape: s.shape, target: s.target, bucket: s.bucket })) };
writeFileSync(join(OUT, 'c2-known-positive.json'), JSON.stringify(C2, null, 2));
if (!C2.HIT) die(2, `C2: the CURED reader classifies the known positive ${KP455} as '${kpCured.target}', not 'repo-root'. A cure that loses the member the blind key DID find is worse than the blindness. Nothing below measured.`);

// =============================================================================================
// PART 4 — the planted controls. Registered to fail in a named direction.
// =============================================================================================

const PLANTS = [
  { id: 'N0-round416-shape-positive', expectPre: false, expectCured: true, src: `const ROOT = '/r';\nconst git = (args, cwd = ROOT) => execFileSync('git', args, { cwd, encoding: 'utf8' });\n` },
  { id: 'N1-destructured-cwd-false-positive', expectPre: false, expectCured: true, src: `const git = (args, opts) => { const { cwd } = opts; return execFileSync('git', args, { encoding: 'utf8' }); };\n` },
  { id: 'N2-cwdOverride-must-not-flag', expectPre: false, expectCured: false, src: `const git = (args, cwdOverride) => execFileSync('git', args, { cwdOverride, encoding: 'utf8' });\n` },
];
const plantRows = PLANTS.map((p) => {
  const code = stripSource(p.src, false);
  const shapeOf = (arm) => {
    const w = arm.wrappersIn(code).list.find((x) => x.name === 'git');
    return w ? { shape: w.shape, dirIndex: w.dirIndex, fixedDir: w.fixedDir } : null;
  };
  const sp = shapeOf(pre);
  const sc = shapeOf(cured);
  const flagged = (s) => !!s && s.shape !== 'wrapper-no-dir-param';
  return { id: p.id, expectPre: p.expectPre, expectCured: p.expectCured, pre: sp, cured: sc, preFlagged: flagged(sp), curedFlagged: flagged(sc), asRegistered: flagged(sp) === p.expectPre && flagged(sc) === p.expectCured };
});

// =============================================================================================
// PART 5 — the cured figures over the 20, and the differential
// =============================================================================================

const curedRows = TWENTY.map((f) => cured.curedClassify(f));
const byBucket = (rows) => rows.reduce((a, r) => ((a[r.target] = (a[r.target] || 0) + 1), a), {});
const shapeCensus = (rows) => rows.flatMap((r) => r.sites.map((s) => s.shape)).reduce((a, s) => ((a[s] = (a[s] || 0) + 1), a), {});

const preShapes = shapeCensus(preRows);
const curedShapes = shapeCensus(curedRows);
const frozenShapes = frozen.reportedNotPredicted.shapeCensusOverTheTwenty;

const r416pre = preRows.find((r) => r.file === R416);
const r416cured = curedRows.find((r) => r.file === R416);
const wrapperShapesOf = (row) => [...new Set(row.wrappers.map((w) => w.shape))];
const unresolvedWrapperSites = (row) => row.sites.filter((s) => s.shape === 'unresolved-wrapper-no-dir').length;

const C3 = {
  registered: "round416's wrapper detected with a dir param under CURED (wrapper-cwd), and its unresolved-wrapper-no-dir site count falls to 0 from a non-zero PRE count",
  preWrapperShapes: wrapperShapesOf(r416pre),
  curedWrapperShapes: wrapperShapesOf(r416cured),
  preUnresolvedWrapperSites: unresolvedWrapperSites(r416pre),
  curedUnresolvedWrapperSites: unresolvedWrapperSites(r416cured),
};
C3.HIT = C3.curedWrapperShapes.includes('wrapper-cwd') && C3.preUnresolvedWrapperSites > 0 && C3.curedUnresolvedWrapperSites === 0;

const C4 = {
  registered: "round416's CURED file-level bucket is neither repo-root nor unresolved-no-target",
  preTarget: r416pre.target,
  measured: r416cured.target,
  buckets: r416cured.buckets,
  HIT: r416cured.target !== 'repo-root' && r416cured.target !== 'unresolved-no-target',
};

const C5 = {
  registered: 'site-level unresolved-wrapper-no-dir over the 20 falls from the frozen 17, and lands >= 0 and <= 10',
  frozen: frozenShapes['unresolved-wrapper-no-dir'],
  preArm: preShapes['unresolved-wrapper-no-dir'] || 0,
  measured: curedShapes['unresolved-wrapper-no-dir'] || 0,
};
C5.HIT = C5.measured < C5.frozen && C5.measured >= 0 && C5.measured <= 10;

const curedRepoRoot = curedRows.filter((r) => r.target === 'repo-root').map((r) => r.file);
const preRepoRoot = preRows.filter((r) => r.target === 'repo-root').map((r) => r.file);
const C6 = {
  registered: 'CURED repo-root MEMBER count over the 20 is >= 3 and <= 6',
  frozen: frozen.W5_repoRoot.measured,
  preArm: preRepoRoot.length,
  measured: curedRepoRoot.length,
  members: curedRepoRoot,
  addedVsPre: curedRepoRoot.filter((f) => !preRepoRoot.includes(f)),
  lostVsPre: preRepoRoot.filter((f) => !curedRepoRoot.includes(f)),
  HIT: curedRepoRoot.length >= 3 && curedRepoRoot.length <= 6,
};

// --- C7: ADDENDUM section 1's five ------------------------------------------------------------

const fiveRows = THE_FIVE.map((f) => {
  const p = pre.curedClassify(f);
  const c = cured.curedClassify(f);
  const has = (row) => row.wrappers.some((w) => w.dirIndex >= 0 || w.fixedDir);
  return {
    file: f,
    preWrapperShapes: wrapperShapesOf(p),
    curedWrapperShapes: wrapperShapesOf(c),
    preHasDir: has(p),
    curedHasDir: has(c),
    preTarget: p.target,
    curedTarget: c.target,
    preShapes: [...new Set(p.sites.map((s) => s.shape))],
    curedShapes: [...new Set(c.sites.map((s) => s.shape))],
  };
});
const C7 = {
  registered: '5 of 5 have a dir param detected under CURED, 0 of 5 under PRE',
  curedWithDir: fiveRows.filter((r) => r.curedHasDir).length,
  preWithDir: fiveRows.filter((r) => r.preHasDir).length,
  rows: fiveRows,
};
C7.HIT = C7.curedWithDir === 5 && C7.preWithDir === 0;

// --- C8: the reader census over the subject's own source, mechanical --------------------------

const subjNoComments = stripSource(subjSrc, false);
const cwdColonSites = [...subjNoComments.matchAll(/cwd:/g)].map((m) => ({
  line: lineOf(subjSrc, m.index),
  context: subjNoComments.slice(Math.max(0, m.index - 70), m.index + 50).replace(/\s+/g, ' ').trim(),
}));
const C8 = { registered: 'exactly 3 cwd:-keyed tests in cwdshape.mjs, comments blanked', measured: cwdColonSites.length, sites: cwdColonSites, HIT: cwdColonSites.length === 3 };

// A corpus-wide census of the SAME blindness shape, reported and NOT predicted: how many tracked
// .mjs read a cwd with a `cwd:`-keyed pattern, and how many of those ALSO contain a shorthand
// `{ cwd }` they would be blind to. A census, not a finding: a file may key on `cwd:` for reasons
// that have nothing to do with reading someone else's source.
const corpus = git(['ls-files', '-z', 'docs/research', 'scripts']).split('\0').filter((f) => f.endsWith('.mjs'));
const corpusRows = [];
for (const f of corpus) {
  let src;
  try { src = readFileSync(join(REPO, f), 'utf8'); } catch { continue; }
  const code = stripSource(src, false);
  // A `cwd:` followed by a whitespace matcher only occurs inside a PATTERN, in a regex literal or
  // in a RegExp string. Stated with includes() rather than a regex so the key is readable.
  const keyed = code.includes('cwd:\\s*') || code.includes('cwd:\\\\s*');
  if (!keyed) continue;
  corpusRows.push({ file: f, shorthandPresent: SHORTHAND.test(code) });
}

// --- C9: leg C, the 13 ------------------------------------------------------------------------

const g5 = frozen.G5_costOfTheBlindness.members;
const THIRTEEN = g5.filter((f) => !f.includes('unit-587cwdshape-2026-12-07'));
if (THIRTEEN.length !== 13) die(2, `G5's members less unit-587's own two is ${THIRTEEN.length}, not the 13 unit-587's RESULTS publishes. Not grading a population that is not the one named.`);

const thirteenRows = THIRTEEN.map((f) => {
  const p = pre.curedClassify(f);
  const c = cured.curedClassify(f);
  return {
    file: f,
    preTarget: p.target,
    curedTarget: c.target,
    moved: p.target !== c.target,
    curedBuckets: c.buckets,
    curedShapes: [...new Set(c.sites.map((s) => s.shape))],
    siteCount: c.sites.length,
    curedSites: c.sites.map((s) => ({ subs: s.subs, shape: s.shape, target: s.target, bucket: s.bucket, chain: s.chain })),
  };
});
const thirteenRepoRoot = thirteenRows.filter((r) => r.curedTarget === 'repo-root').map((r) => r.file);
const C9 = {
  registered: 'at least 1 of the 13 lands repo-root under CURED (a FLOOR, deliberately)',
  measured: thirteenRepoRoot.length,
  members: thirteenRepoRoot,
  preBuckets: thirteenRows.reduce((a, r) => ((a[r.preTarget] = (a[r.preTarget] || 0) + 1), a), {}),
  curedBuckets: thirteenRows.reduce((a, r) => ((a[r.curedTarget] = (a[r.curedTarget] || 0) + 1), a), {}),
  moved: thirteenRows.filter((r) => r.moved).map((r) => ({ file: r.file, from: r.preTarget, to: r.curedTarget })),
  HIT: thirteenRepoRoot.length >= 1,
};

// =============================================================================================
// Verdicts
// =============================================================================================

const VERDICTS = { C1, C2, C3, C4, C5, C6, C7, C8, C9 };
const result = {
  unit: 'unit-592cwdshorthand',
  measuredAt: new Date().toISOString(),
  head: git(['rev-parse', 'HEAD']).trim(),
  subject: SUBJ,
  frozenCapture: CAPTURE,
  slice: { path: 'captures/sliced-reader.mjs', spanStartLine: lineOf(subjSrc, spanStart), spanEndLine: lineOf(subjSrc, ccDecl.bodyEnd), substitutions: substReport, leftoverCwdColonInParameterisedSpan: leftover.length },
  ...VERDICTS,
  controls: { registered: 'N0 cured-only positive, N1 declared false positive, N2 neither arm', rows: plantRows, allAsRegistered: plantRows.every((r) => r.asRegistered) },
  reportedNotPredicted: {
    preBucketsOverTheTwenty: byBucket(preRows),
    curedBucketsOverTheTwenty: byBucket(curedRows),
    frozenBucketsOverTheTwenty: frozen.reportedNotPredicted.curedBucketsOverTheTwenty,
    preShapesOverTheTwenty: preShapes,
    curedShapesOverTheTwenty: curedShapes,
    frozenShapesOverTheTwenty: frozenShapes,
    movedOverTheTwenty: TWENTY.map((f, i) => ({ file: f, from: preRows[i].target, to: curedRows[i].target })).filter((x) => x.from !== x.to),
    corpusCwdColonKeyedReaders: { count: corpusRows.length, withShorthandAlsoPresent: corpusRows.filter((r) => r.shorthandPresent).length, rows: corpusRows },
  },
  thirteenRows,
  twentyRows: TWENTY.map((f, i) => ({ file: f, frozen: frozenTarget[f], pre: preRows[i].target, cured: curedRows[i].target })),
  tail: {
    packagesDiff: git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim(),
    statusOutsideThisUnit: git(['status', '--porcelain=v1', '-z']).split('\0').filter((s) => s.length > 0 && !s.includes('unit-592cwdshorthand')),
    childArgvs: ARGVS,
    mutatingArgvs: ARGVS.filter((a) => ['config', 'add', 'rm', 'checkout', 'restore', 'reset', 'stash', 'commit', 'clean', 'mv', 'switch', 'apply', 'worktree'].some((s) => a.includes(s))),
  },
};

writeFileSync(join(OUT, 'cwdshorthand.json'), JSON.stringify(result, null, 2));

const line = (k, v) => console.log(`${String(k).padEnd(30)} ${v}`);
console.log('unit-592cwdshorthand — the { cwd } shorthand cure, one injected parameter');
line('slice span (subject lines)', `${result.slice.spanStartLine}..${result.slice.spanEndLine}`);
line('substitutions', substReport.map((s) => `${s.id}@${s.lineInSubject}`).join(' '));
line('cwd: left in parameterised', leftover.length);
console.log('');
for (const k of Object.keys(VERDICTS)) line(k, VERDICTS[k].HIT ? 'HIT' : 'MISS');
line('controls as registered', result.controls.allAsRegistered);
console.log('');
line('C1 PRE vs frozen', `${C1.agreed}/20 agree`);
line('C5 unresolved-wrapper sites', `frozen ${C5.frozen} · PRE ${C5.preArm} · CURED ${C5.measured}`);
line('C6 repo-root members /20', `frozen ${C6.frozen} · PRE ${C6.preArm} · CURED ${C6.measured}`);
line('C7 the five with a dir', `PRE ${C7.preWithDir}/5 · CURED ${C7.curedWithDir}/5`);
line('C8 cwd: tests in subject', `${C8.measured} @ lines ${cwdColonSites.map((s) => s.line).join(',')}`);
line('C9 repo-root of the 13', `${C9.measured}`);
line('buckets /20 PRE', JSON.stringify(result.reportedNotPredicted.preBucketsOverTheTwenty));
line('buckets /20 CURED', JSON.stringify(result.reportedNotPredicted.curedBucketsOverTheTwenty));
line('buckets /13 PRE', JSON.stringify(C9.preBuckets));
line('buckets /13 CURED', JSON.stringify(C9.curedBuckets));
line('corpus cwd:-keyed readers', `${corpusRows.length}, ${result.reportedNotPredicted.corpusCwdColonKeyedReaders.withShorthandAlsoPresent} also contain shorthand`);
line('packages/ diff', JSON.stringify(result.tail.packagesDiff));
line('mutating argvs spawned', JSON.stringify(result.tail.mutatingArgvs));
console.log('\ncontrols:');
for (const r of plantRows) console.log(`  ${r.id.padEnd(38)} PRE ${String(r.preFlagged).padEnd(5)} CURED ${String(r.curedFlagged).padEnd(5)} asRegistered ${r.asRegistered}`);
console.log('\nmoved over the 20 (PRE -> CURED):');
for (const m of result.reportedNotPredicted.movedOverTheTwenty) console.log(`  ${String(m.from).padEnd(28)} -> ${String(m.to).padEnd(26)} ${m.file}`);
console.log('\nthe 13 (PRE -> CURED):');
for (const r of thirteenRows) console.log(`  ${String(r.preTarget).padEnd(28)} -> ${String(r.curedTarget).padEnd(26)} ${r.file}`);
