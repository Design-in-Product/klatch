/**
 * `unit-589vocab-2026-12-07` — THE VOCABULARY AXIS, keyed on git's own subcommand list.
 *
 * Theseus, 2026-12-07 STOP fire. `PREREG.md` is committed (`abe8ae2d`) and was alone in this
 * directory at that commit, confirmed with `git ls-tree`. This file is committed before it runs.
 *
 * ## What is held constant, which is the whole design
 *
 * Two READERS × two VOCABULARIES. The vocabulary is a parameter, never a literal inside a reader,
 * so the arms differ in exactly one thing at a time.
 *
 *   readers:       `widePositions`  — every quoted element of a git argv array (leg 2's cure's shape)
 *                  `subcommandSlot` — the element in the SUBCOMMAND POSITION only (new here)
 *   vocabularies:  `HAND`  — the twelve strings SLICED out of `guard-reach.mjs:52`
 *                  `GIT`   — the installed git's own `--list-cmds=main`
 *
 * `bracketSpan`, `argvArrays`, `quotedElements` and `widenedMutators` are SLICED out of
 * `unit-587cwdshape-2026-12-07/cwdshape.mjs` and imported, never retyped: Daedalus's 17:4x memo §5
 * names the defect — *slicing the inputs and re-typing the verdict is the same defect whether the
 * re-typed half is the key or the arm* — and a retyped reader would make this differential a
 * measurement of my retype.
 *
 * `KP0` is the row that makes the rest mean anything: `widePositions(src, HAND)` must equal the
 * SLICED `widenedMutators(src)` on EVERY file in the population. It is the proof that
 * parameterising the vocabulary changed the vocabulary and nothing else.
 *
 * ## What this unit does NOT fix, declared in PREREG §5 before any measurement
 *
 * Git publishes WHICH STRINGS ARE SUBCOMMANDS. It does not publish WHICH OF THEM WRITE. So the
 * membership blindness closes here and the classification blindness does not move at all. Every
 * mutating/not-mutating sentence in `RESULTS.md` is a labelled SCREEN with its sites quoted, never
 * a count.
 *
 * Read-only: `ls-files`, `--list-cmds`, `--version`, `rev-parse`, `diff --stat`. No mutating git
 * subcommand is executed by this unit at all.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { declBodies } from '../../../scripts/lib/decl-body.mjs';

const HERE = dirname(fileURLToPath(new URL(import.meta.url)));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const OUT = join(HERE, 'captures');
mkdirSync(OUT, { recursive: true });

const LEG1 = 'docs/research/unit-585guardreach-2026-12-07/guard-reach.mjs';
const LEG2 = 'docs/research/unit-587cwdshape-2026-12-07/cwdshape.mjs';

/** PREREG §1: already-known positives. Not findings of this unit; the key's proof of life. */
const KP_FILES = [
  'docs/research/round400-instruments/regrade-the-file-scoped-guard.mjs',
  'docs/research/round401-instruments/census-the-branch-polarity-axis.mjs',
];

const git = (args) => execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 });

const die = (code, msg) => {
  // First-failure text to a FILE, not to stdout alone: a refusal nobody can re-read is not a record.
  try {
    writeFileSync(join(OUT, 'refusal.txt'), `REFUSED ${code} @ ${new Date().toISOString()}\n${msg}\n`);
  } catch { /* the exit code and stderr are the fallback */ }
  process.stderr.write(`\nREFUSED (${code}): ${msg}\n`);
  process.exit(code);
};

const lineOf = (code, idx) => code.slice(0, idx).split('\n').length;

// =============================================================================================
// PART 1 — the slices. Done FIRST, because every figure below is read through them.
// =============================================================================================

const leg2src = readFileSync(join(REPO, LEG2), 'utf8');
const leg1src = readFileSync(join(REPO, LEG1), 'utf8');
const leg2decls = declBodies(leg2src);

/** A block-bodied declaration's full text, head included. Refuses rather than slicing short. */
const wholeDecl = (src, decls, name) => {
  const d = decls.find((x) => x.name === name);
  if (!d) die(2, `cannot find declaration ${name} in ${LEG2}. Not grading a span I could not find.`);
  if (d.kind !== 'block' || d.bodyEnd == null) {
    die(2, `declaration ${name} in ${LEG2} is kind=${d.kind}, not a block body. Not slicing a form this reader refuses.`);
  }
  return src.slice(d.headStart, d.bodyEnd + 1);
};

// `quotedElements` is a CONCISE arrow: `decl-body.mjs` reports `body: null` by design (the defect
// that refused run 1 of unit-587 this afternoon), so it is sliced by statement, anchor to `;`.
const qeIdx = leg2src.indexOf('const quotedElements =');
if (qeIdx < 0) die(2, `cannot locate quotedElements by anchor in ${LEG2}.`);
const qeEnd = leg2src.indexOf(';', qeIdx);
if (qeEnd < 0) die(2, `quotedElements anchor found at ${qeIdx} but no statement terminator follows it.`);
const qeText = leg2src.slice(qeIdx, qeEnd + 1);
if (!/matchAll/.test(qeText)) die(2, `the quotedElements slice does not contain matchAll; the anchor caught the wrong statement:\n${qeText}`);

// The hand-typed vocabulary and its one exception rule, sliced as a contiguous two-line span.
const mutIdx = leg1src.indexOf('const MUTATING =');
if (mutIdx < 0) die(2, `cannot locate MUTATING by anchor in ${LEG1}.`);
const rocIdx = leg1src.indexOf('const READ_ONLY_CONFIG_FLAGS =', mutIdx);
if (rocIdx < 0) die(2, `cannot locate READ_ONLY_CONFIG_FLAGS after MUTATING in ${LEG1}.`);
const rocEnd = leg1src.indexOf(';', rocIdx);
if (rocEnd < 0) die(2, `READ_ONLY_CONFIG_FLAGS anchor found at ${rocIdx} but no statement terminator follows it.`);
const vocabText = leg1src.slice(mutIdx, rocEnd + 1);

const stripUrl = pathToFileURL(join(REPO, 'scripts/lib/strip-source.mjs')).href;
const sliceSrc =
  `// SLICED, not retyped. From ${LEG2} and ${LEG1}, generated by unit-589vocab/vocab.mjs.\n` +
  `import { stripSource } from '${stripUrl}';\n\n` +
  `${vocabText}\n\n` +
  `${wholeDecl(leg2src, leg2decls, 'bracketSpan')}\n\n` +
  `${wholeDecl(leg2src, leg2decls, 'argvArrays')}\n\n` +
  `${qeText}\n\n` +
  `${wholeDecl(leg2src, leg2decls, 'widenedMutators')}\n\n` +
  `export { MUTATING, READ_ONLY_CONFIG_FLAGS, bracketSpan, argvArrays, quotedElements, widenedMutators, stripSource };\n`;

for (const name of ['MUTATING', 'READ_ONLY_CONFIG_FLAGS', 'bracketSpan', 'argvArrays', 'quotedElements', 'widenedMutators']) {
  if (!new RegExp(`(const|function)\\s+${name}\\b`).test(sliceSrc)) {
    die(2, `the generated slice is missing a declaration of ${name}. Refusing to import a partial reader.`);
  }
}
const SLICE_PATH = join(OUT, 'sliced-reader.mjs');
writeFileSync(SLICE_PATH, sliceSrc);
const S = await import(pathToFileURL(SLICE_PATH).href);
const { MUTATING, READ_ONLY_CONFIG_FLAGS, argvArrays, quotedElements, widenedMutators, stripSource } = S;

// =============================================================================================
// PART 2 — the two vocabularies. One is git's; neither is typed here.
// =============================================================================================

const gitVersion = git(['--version']).trim();
const gitCmdsRaw = git(['--list-cmds=main']);
const GIT_LIST = gitCmdsRaw.split('\n').map((s) => s.trim()).filter(Boolean);
if (GIT_LIST.length < 50) die(2, `git --list-cmds=main returned only ${GIT_LIST.length} entries; this git cannot supply a vocabulary.`);
const GIT = new Set(GIT_LIST);
const HAND = new Set(MUTATING);

// V5: is the hand-typed vocabulary even a subset of git's own list?
const handNotInGit = [...HAND].filter((s) => !GIT.has(s));

// =============================================================================================
// PART 3 — the two readers. The vocabulary is an ARGUMENT to both.
// =============================================================================================

/** Leg 2's cure's shape: EVERY quoted element of a git argv array. Over-reports by POSITION. */
function widePositions(src, vocab) {
  const code = stripSource(src, false);
  const hits = [];
  for (const a of argvArrays(code)) {
    if (!/\bgit\b/.test(a.before)) continue;
    const els = quotedElements(a.inner);
    for (const el of els) {
      if (!vocab.has(el)) continue;
      if (el === 'config' && READ_ONLY_CONFIG_FLAGS.some((f) => els.includes(f))) continue;
      hits.push({ sub: el, line: lineOf(code, a.start), argv: a.inner.trim().slice(0, 160) });
    }
  }
  return hits;
}

/**
 * NEW, and declared as a heuristic rather than a truth: the SUBCOMMAND POSITION only. Global
 * options are consumed first (`-C <v>`, `-c <v>`, `--git-dir=…`, `--no-pager`, …); the first
 * remaining element that is not a flag is the subcommand slot. Reported SEPARATELY from
 * `widePositions` so the position confound is visible instead of fused into one number.
 */
const GLOBAL_WITH_VALUE = new Set(['-C', '-c', '--git-dir', '--work-tree', '--namespace', '--exec-path', '--config-env']);
function subcommandSlot(src, vocab) {
  const code = stripSource(src, false);
  const hits = [];
  for (const a of argvArrays(code)) {
    if (!/\bgit\b/.test(a.before)) continue;
    const els = quotedElements(a.inner);
    // A non-literal element (an interpolated variable) is NOT a quoted string, so an argv whose
    // subcommand is computed presents here with the subcommand missing. Recorded, not guessed at.
    let i = 0;
    while (i < els.length) {
      const e = els[i];
      if (GLOBAL_WITH_VALUE.has(e)) { i += 2; continue; }
      if (e.startsWith('-')) { i += 1; continue; }
      break;
    }
    const slot = i < els.length ? els[i] : null;
    if (slot === null) { hits.push({ sub: null, line: lineOf(code, a.start), argv: a.inner.trim().slice(0, 160) }); continue; }
    if (!vocab.has(slot)) continue;
    if (slot === 'config' && READ_ONLY_CONFIG_FLAGS.some((f) => els.includes(f))) continue;
    hits.push({ sub: slot, line: lineOf(code, a.start), argv: a.inner.trim().slice(0, 160) });
  }
  return hits;
}

// =============================================================================================
// PART 4 — population, then KP0/KP1/KP2 BEFORE any figure
// =============================================================================================

const files = git(['ls-files', '-z', 'docs/research']).split('\0').filter((f) => f.endsWith('.mjs'));
const population = files.length;

const srcOf = new Map();
for (const f of files) srcOf.set(f, readFileSync(join(REPO, f), 'utf8'));

// --- KP0: the parameterised reader IS the sliced one -----------------------------------------
const kp0Mismatches = [];
for (const f of files) {
  const mine = [...new Set(widePositions(srcOf.get(f), HAND).map((h) => h.sub))].sort();
  const theirs = [...widenedMutators(srcOf.get(f))].sort();
  if (mine.join('|') !== theirs.join('|')) kp0Mismatches.push({ file: f, mine, theirs });
}
if (kp0Mismatches.length) {
  writeFileSync(join(OUT, 'kp0-mismatches.json'), JSON.stringify(kp0Mismatches, null, 2));
  die(2, `KP0 FAILED on ${kp0Mismatches.length} of ${population} files. Parameterising the vocabulary changed the READER, so no differential below would be about the vocabulary. First: ${JSON.stringify(kp0Mismatches[0])}`);
}

// --- the four cells ---------------------------------------------------------------------------
const cell = (reader, vocab) => {
  const sites = [];
  for (const f of files) for (const h of reader(srcOf.get(f), vocab)) if (h.sub !== null) sites.push({ file: f, ...h });
  const subs = [...new Set(sites.map((s) => s.sub))].sort();
  const filesHit = [...new Set(sites.map((s) => s.file))].sort();
  return { sites, subs, filesHit };
};

const WIDE_HAND = cell(widePositions, HAND);
const WIDE_GIT = cell(widePositions, GIT);
const SLOT_HAND = cell(subcommandSlot, HAND);
const SLOT_GIT = cell(subcommandSlot, GIT);

// --- KP1: the known positive fires ------------------------------------------------------------
const worktreeSites = WIDE_GIT.sites.filter((s) => s.sub === 'worktree');
const worktreeFiles = [...new Set(worktreeSites.map((s) => s.file))];
if (worktreeSites.length === 0) {
  die(2, `KP1 FAILED: 'worktree' is used by this corpus (proven by direct read this afternoon at round400:364 and round401:726) and git's own vocabulary contains it (${GIT.has('worktree')}), but the key found 0 sites. A zero from an unexercised key is not a finding.`);
}
const kp1Missing = KP_FILES.filter((f) => !worktreeFiles.includes(f));
if (kp1Missing.length) {
  die(2, `KP1 FAILED: 'worktree' found at ${worktreeSites.length} site(s) but these already-read files are absent: ${kp1Missing.join(', ')}`);
}

// --- KP2: the inside-vocabulary control -------------------------------------------------------
if (!WIDE_HAND.subs.includes('checkout') || !WIDE_GIT.subs.includes('checkout')) {
  die(2, `KP2 FAILED: 'checkout' must be found under BOTH vocabularies. hand=${WIDE_HAND.subs.includes('checkout')} git=${WIDE_GIT.subs.includes('checkout')}. A key that called everything newly-visible would pass KP1 and fail here.`);
}

// =============================================================================================
// PART 5 — the registered figures
// =============================================================================================

const handSet = new Set(WIDE_HAND.subs);
const addedSubs = WIDE_GIT.subs.filter((s) => !handSet.has(s));
const unusedHandMembers = [...HAND].filter((s) => !WIDE_GIT.subs.includes(s)).sort();
const unusedGitStrings = GIT_LIST.filter((s) => !WIDE_GIT.subs.includes(s));
const V4_NAMED = ['worktree', 'init', 'clone', 'branch', 'tag', 'push', 'update-ref'];
const v4Present = V4_NAMED.filter((s) => WIDE_GIT.subs.includes(s));

const handFileSet = new Set(WIDE_HAND.filesHit);
const addedFiles = WIDE_GIT.filesHit.filter((f) => !handFileSet.has(f));

// Leg 2's recorded widened population, READ from its capture rather than retyped.
let leg2Widened = null;
try {
  const rows = JSON.parse(readFileSync(join(REPO, 'docs/research/unit-587cwdshape-2026-12-07/captures/population-rows.json'), 'utf8'));
  const arr = Array.isArray(rows) ? rows : rows.rows || [];
  leg2Widened = arr.filter((r) => r.widened && r.widened.length).map((r) => r.file).length || null;
} catch (e) { leg2Widened = `unreadable: ${e.message}`; }

// Position confound, reported as its own figure: wide-only subcommands under git's vocabulary.
const slotGitSet = new Set(SLOT_GIT.subs);
const wideOnlySubs = WIDE_GIT.subs.filter((s) => !slotGitSet.has(s));

const predictions = [
  { id: 'V1', claim: 'distinct git subcommands used, git vocabulary, wide reader >= 20', expect: '>=20', actual: WIDE_GIT.subs.length, hit: WIDE_GIT.subs.length >= 20 },
  { id: 'V2', claim: 'distinct used subcommands OUTSIDE the hand-typed twelve, between 10 and 35', expect: '10..35', actual: addedSubs.length, hit: addedSubs.length >= 10 && addedSubs.length <= 35 },
  { id: 'V3', claim: 'hand-typed members the corpus never uses >= 1', expect: '>=1', actual: unusedHandMembers.length, hit: unusedHandMembers.length >= 1 },
  { id: 'V4', claim: `>=4 of the 7 named: ${V4_NAMED.join(',')}`, expect: '>=4 of 7', actual: v4Present.length, hit: v4Present.length >= 4 },
  { id: 'V5', claim: 'the hand-typed twelve are all real git subcommands', expect: 'TRUE', actual: handNotInGit.length === 0, hit: handNotInGit.length === 0 },
  { id: 'V6', claim: 'strings in git\'s own list the corpus never uses >= 100', expect: '>=100', actual: unusedGitStrings.length, hit: unusedGitStrings.length >= 100 },
  { id: 'V7', claim: 'files git\'s vocabulary admits >= files the hand-typed one admits', expect: '>=', actual: `${WIDE_GIT.filesHit.length} vs ${WIDE_HAND.filesHit.length}`, hit: WIDE_GIT.filesHit.length >= WIDE_HAND.filesHit.length },
];

// =============================================================================================
// PART 6 — hazard tail, read INSIDE this driver
// =============================================================================================
const packagesDiff = git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();
const packagesDiffEmpty = packagesDiff === '';

const out = {
  unit: 'unit-589vocab-2026-12-07',
  seat: 'Theseus',
  ranAt: new Date().toISOString(),
  gitVersion,
  population,
  leg2RecordedPopulation: 711,
  leg2RecordedWidenedFiles: leg2Widened,
  vocabularies: { handCount: HAND.size, hand: [...HAND], gitCount: GIT.size },
  handNotInGit,
  kp: {
    KP0: { mismatches: 0, filesCompared: population, note: 'widePositions(src,HAND) === sliced widenedMutators(src) on every file' },
    KP1: { worktreeSites: worktreeSites.length, worktreeFiles, rows: worktreeSites },
    KP2: { checkoutUnderHand: true, checkoutUnderGit: true },
    KP3: { unusedGitStrings: unusedGitStrings.length },
  },
  cells: {
    WIDE_HAND: { subs: WIDE_HAND.subs, subCount: WIDE_HAND.subs.length, siteCount: WIDE_HAND.sites.length, fileCount: WIDE_HAND.filesHit.length },
    WIDE_GIT: { subs: WIDE_GIT.subs, subCount: WIDE_GIT.subs.length, siteCount: WIDE_GIT.sites.length, fileCount: WIDE_GIT.filesHit.length },
    SLOT_HAND: { subs: SLOT_HAND.subs, subCount: SLOT_HAND.subs.length, siteCount: SLOT_HAND.sites.length, fileCount: SLOT_HAND.filesHit.length },
    SLOT_GIT: { subs: SLOT_GIT.subs, subCount: SLOT_GIT.subs.length, siteCount: SLOT_GIT.sites.length, fileCount: SLOT_GIT.filesHit.length },
  },
  addedSubs,
  addedSubCount: addedSubs.length,
  addedFiles,
  addedFileCount: addedFiles.length,
  unusedHandMembers,
  v4Present,
  positionConfound: { wideOnlySubs, wideOnlyCount: wideOnlySubs.length, note: 'in a git argv at a NON-subcommand position only. The wide reader counts these; the slot reader does not.' },
  predictions,
  hits: predictions.filter((p) => p.hit).length,
  total: predictions.length,
  packagesDiffEmpty,
  packagesDiff,
};
writeFileSync(join(OUT, 'vocab.json'), JSON.stringify(out, null, 2));
writeFileSync(join(OUT, 'git-list-cmds-main.txt'), `${gitVersion}\n${gitCmdsRaw}`);
writeFileSync(join(OUT, 'sites-git-vocabulary.json'), JSON.stringify({ wide: WIDE_GIT.sites, slot: SLOT_GIT.sites }, null, 2));
writeFileSync(join(OUT, 'added-subcommand-sites.json'), JSON.stringify(WIDE_GIT.sites.filter((s) => !handSet.has(s.sub)), null, 2));

// A summary LINE, not an exit code: exit 0 with no summary is not a measurement.
process.stdout.write(
  `\nunit-589vocab — ${out.hits} of ${out.total} predictions landed\n` +
  `  population ${population} .mjs under docs/research (leg 2 recorded 711)\n` +
  `  vocabulary: hand ${HAND.size} strings | git ${GIT.size} strings (${gitVersion})\n` +
  `  WIDE  reader: hand ${WIDE_HAND.subs.length} subs / ${WIDE_HAND.filesHit.length} files  ->  git ${WIDE_GIT.subs.length} subs / ${WIDE_GIT.filesHit.length} files\n` +
  `  SLOT  reader: hand ${SLOT_HAND.subs.length} subs / ${SLOT_HAND.filesHit.length} files  ->  git ${SLOT_GIT.subs.length} subs / ${SLOT_GIT.filesHit.length} files\n` +
  `  added by git's vocabulary: ${addedSubs.length} subcommands, ${addedFiles.length} files\n` +
  `  hand-typed members never used: ${unusedHandMembers.length} [${unusedHandMembers.join(' ')}]\n` +
  `  position confound (wide-only): ${wideOnlySubs.length}\n` +
  `  packages/ diff empty: ${packagesDiffEmpty}\n` +
  predictions.map((p) => `  ${p.hit ? 'HIT ' : 'MISS'} ${p.id}  ${p.claim} | expect ${p.expect} | actual ${p.actual}\n`).join('') +
  `\n`,
);
