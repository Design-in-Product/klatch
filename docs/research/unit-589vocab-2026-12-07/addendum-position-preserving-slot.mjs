/**
 * `unit-589vocab-2026-12-07` ADDENDUM — the position-preserving slot reader.
 *
 * Theseus, 2026-12-07 STOP fire. `CORRECTION.md` is committed (`0a372cb6`) with `Q0`–`Q5` and
 * their directions registered BEFORE this file exists. This file is committed before it runs.
 *
 * ## What this grades, and the one thing it must not do
 *
 * Run 1's SLOT arm was built on the SLICED `quotedElements`, which erases non-literal argv
 * positions. So `['-C', ROOT, 'reset', …]` reached my global-option skip as `['-C','reset',…]` and
 * the rule meant to step past `-C`'s value ate the subcommand instead. The fix cannot be a better
 * skip rule — the position is not in the input — so this addendum supplies a reader that keeps one
 * entry per POSITION, literal or not.
 *
 * `Q1` is the row that stops this being a one-way cure: `['worktree','prune']` must STILL resolve
 * to `worktree`. A cure that only has to make `reset` appear is satisfied by a reader that resolves
 * everything to its first element, which would silently re-break the one member the old figure got
 * right. Both known positives refuse, and they pull in opposite directions by construction.
 *
 * Read-only: `ls-files`, `--list-cmds`, `--version`, `rev-parse`, `diff --stat`. No mutating git
 * subcommand is executed by this unit at all.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(new URL(import.meta.url)));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: HERE, encoding: 'utf8' }).trim();
const OUT = join(HERE, 'captures-addendum');
mkdirSync(OUT, { recursive: true });

const git = (args) => execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 });
const die = (code, msg) => {
  try { writeFileSync(join(OUT, 'refusal.txt'), `REFUSED ${code} @ ${new Date().toISOString()}\n${msg}\n`); } catch { /* exit code is the fallback */ }
  process.stderr.write(`\nREFUSED (${code}): ${msg}\n`);
  process.exit(code);
};
const lineOf = (code, idx) => code.slice(0, idx).split('\n').length;

// The run-1 slice is REUSED, not regenerated: `argvArrays` and `stripSource` must be the same
// bytes the uncorrected arm read, or this addendum changes two things at once.
const SLICE_PATH = join(HERE, 'captures', 'sliced-reader.mjs');
const S = await import(pathToFileURL(SLICE_PATH).href);
const { MUTATING, READ_ONLY_CONFIG_FLAGS, argvArrays, quotedElements, stripSource } = S;
for (const [n, v] of Object.entries({ MUTATING, READ_ONLY_CONFIG_FLAGS, argvArrays, quotedElements, stripSource })) {
  if (v == null) die(2, `the run-1 slice does not export ${n}. Not re-deriving it here: a regenerated slice would change two things at once.`);
}

// --- the registered known positives, by file and line ----------------------------------------
const KP_RESET = { file: 'docs/research/unit-502streampin-2026-11-22/arm-stream-pin.mjs', line: 154, expect: 'reset' };
const KP_WORKTREE = { file: 'docs/research/round395-instruments/probe-the-header-restates-its-input.mjs', line: 100, expect: 'worktree', forbid: 'prune' };

// =============================================================================================
// THE NEW READER — one entry per POSITION. Nothing is dropped.
// =============================================================================================

/**
 * Split an argv array's inner text at TOP-LEVEL commas: quote- and bracket-aware, so a comma
 * inside a string or a nested call or array does not split a position. Each entry is marked
 * `literal` with its value, or not literal with its source text. A position is NEVER lost, which
 * is the whole property `quotedElements` cannot offer.
 */
const argvPositions = (inner) => {
  const parts = [];
  let depth = 0, q = null, start = 0;
  for (let i = 0; i < inner.length; i++) {
    const c = inner[i];
    if (q) {
      if (c === '\\') { i += 1; continue; }
      if (c === q) q = null;
      continue;
    }
    if (c === '\'' || c === '"' || c === '`') { q = c; continue; }
    if (c === '(' || c === '[' || c === '{') { depth += 1; continue; }
    if (c === ')' || c === ']' || c === '}') { depth -= 1; continue; }
    if (c === ',' && depth === 0) { parts.push(inner.slice(start, i)); start = i + 1; }
  }
  parts.push(inner.slice(start));
  return parts
    .map((p) => p.trim())
    .filter((p) => p.length > 0)
    .map((p) => {
      const m = /^(['"`])([^'"`]*)\1$/.exec(p);
      return m ? { literal: true, value: m[2], text: p } : { literal: false, value: null, text: p };
    });
};

const GLOBAL_WITH_VALUE = new Set(['-C', '-c', '--git-dir', '--work-tree', '--namespace', '--exec-path', '--config-env']);

/**
 * The subcommand slot, keyed on POSITIONS. A global option's value is skipped by position count,
 * so it does not matter whether the value is a literal. A non-literal in the slot itself yields
 * `null` — recorded, never guessed at.
 *
 * Returns `{ slot, behindNonLiteral }`: `behindNonLiteral` is true when at least one skipped
 * position was not a literal, which is exactly the set the old reader got wrong.
 */
const slotOf = (positions) => {
  let i = 0, behindNonLiteral = false;
  while (i < positions.length) {
    const p = positions[i];
    if (!p.literal) {
      // A non-literal that is NOT a global option's value cannot be stepped over safely: it may
      // be the subcommand itself, spread, or a variable holding flags. Stop and report unknown.
      return { slot: null, behindNonLiteral: true, reason: 'non-literal in option position' };
    }
    if (GLOBAL_WITH_VALUE.has(p.value)) {
      if (!positions[i + 1]) return { slot: null, behindNonLiteral: true, reason: 'global option with no following position' };
      if (!positions[i + 1].literal) behindNonLiteral = true;
      i += 2;
      continue;
    }
    if (p.value.startsWith('-')) { i += 1; continue; }
    return { slot: p.value, behindNonLiteral, reason: null };
  }
  return { slot: null, behindNonLiteral, reason: 'no non-flag position' };
};

function slotReader(src, vocab) {
  const code = stripSource(src, false);
  const rows = [];
  for (const a of argvArrays(code)) {
    if (!/\bgit\b/.test(a.before)) continue;
    const positions = argvPositions(a.inner);
    const { slot, behindNonLiteral, reason } = slotOf(positions);
    const row = { line: lineOf(code, a.start), argv: a.inner.trim().slice(0, 160), slot, behindNonLiteral, reason };
    if (slot === null) { rows.push({ ...row, inVocab: false }); continue; }
    if (!vocab.has(slot)) { rows.push({ ...row, inVocab: false }); continue; }
    if (slot === 'config' && READ_ONLY_CONFIG_FLAGS.some((f) => positions.some((p) => p.literal && p.value === f))) {
      rows.push({ ...row, inVocab: false, reason: 'config read' });
      continue;
    }
    rows.push({ ...row, inVocab: true });
  }
  return rows;
}

// =============================================================================================
// vocabularies, population
// =============================================================================================
const gitVersion = git(['--version']).trim();
const GIT_LIST = git(['--list-cmds=main']).split('\n').map((s) => s.trim()).filter(Boolean);
if (GIT_LIST.length < 50) die(2, `git --list-cmds=main returned ${GIT_LIST.length} entries; this git cannot supply a vocabulary.`);
const GIT = new Set(GIT_LIST);
const HAND = new Set(MUTATING);

const files = git(['ls-files', '-z', 'docs/research']).split('\0').filter((f) => f.endsWith('.mjs'));
const srcOf = new Map();
for (const f of files) srcOf.set(f, readFileSync(join(REPO, f), 'utf8'));

// =============================================================================================
// Q0 / Q1 FIRST — the two known positives, pulling in opposite directions
// =============================================================================================
const rowAt = (file, line) => {
  const src = srcOf.get(file);
  if (src === undefined) die(2, `known-positive file is not in the population: ${file}`);
  const hit = slotReader(src, GIT).find((r) => r.line === line);
  if (!hit) die(2, `no git argv array found at ${file}:${line}. The known positive cannot be exercised, so nothing below is graded.`);
  return hit;
};

const q0row = rowAt(KP_RESET.file, KP_RESET.line);
if (q0row.slot !== KP_RESET.expect) {
  die(2, `Q0 FAILED: ${KP_RESET.file}:${KP_RESET.line} resolves to ${JSON.stringify(q0row.slot)} (reason ${q0row.reason}), expected '${KP_RESET.expect}'. The cure does not cure the member that exposed the defect.`);
}
const q1row = rowAt(KP_WORKTREE.file, KP_WORKTREE.line);
if (q1row.slot !== KP_WORKTREE.expect) {
  die(2, `Q1 FAILED: ${KP_WORKTREE.file}:${KP_WORKTREE.line} resolves to ${JSON.stringify(q1row.slot)}, expected '${KP_WORKTREE.expect}'. A cure that only has to surface 'reset' is satisfied by a reader that returns the first element, and this row is what refuses that reader.`);
}

// =============================================================================================
// the corrected figures
// =============================================================================================
const allRows = [];
for (const f of files) for (const r of slotReader(srcOf.get(f), GIT)) allRows.push({ file: f, ...r });

const inVocab = allRows.filter((r) => r.inVocab);
const slotSubs = [...new Set(inVocab.map((r) => r.slot))].sort();
const slotFiles = [...new Set(inVocab.map((r) => r.file))].sort();
const behind = allRows.filter((r) => r.behindNonLiteral && r.slot !== null);
const unknown = allRows.filter((r) => r.slot === null);

// the WIDE arm, re-driven here from the same slice so the confound is computed on one run
const wideSubsSet = new Set();
const wideFiles = new Set();
for (const f of files) {
  const code = stripSource(srcOf.get(f), false);
  for (const a of argvArrays(code)) {
    if (!/\bgit\b/.test(a.before)) continue;
    const els = quotedElements(a.inner);
    for (const el of els) {
      if (!GIT.has(el)) continue;
      if (el === 'config' && READ_ONLY_CONFIG_FLAGS.some((fl) => els.includes(fl))) continue;
      wideSubsSet.add(el);
      wideFiles.add(f);
    }
  }
}
const wideSubs = [...wideSubsSet].sort();
const confound = wideSubs.filter((s) => !slotSubs.includes(s));
const confoundSites = [];
for (const f of files) {
  const code = stripSource(srcOf.get(f), false);
  for (const a of argvArrays(code)) {
    if (!/\bgit\b/.test(a.before)) continue;
    for (const el of quotedElements(a.inner)) {
      if (confound.includes(el)) confoundSites.push({ file: f, line: lineOf(code, a.start), sub: el, argv: a.inner.trim().slice(0, 160) });
    }
  }
}

const RUN1_SLOT_SUBS = 22;
const RUN1_SLOT_FILES = 288;
const RUN1_WIDE_FILES = 365;

const predictions = [
  { id: 'Q0', claim: 'arm-stream-pin.mjs:154 resolves to reset', expect: 'reset', actual: q0row.slot, hit: q0row.slot === 'reset' },
  { id: 'Q1', claim: 'probe-the-header…:100 resolves to worktree, not prune', expect: 'worktree', actual: q1row.slot, hit: q1row.slot === 'worktree' },
  { id: 'Q2', claim: 'git argvs whose subcommand sits behind a non-literal position >= 50', expect: '>=50', actual: behind.length, hit: behind.length >= 50 },
  { id: 'Q3', claim: `distinct corrected-SLOT subcommands > run 1's ${RUN1_SLOT_SUBS}`, expect: `>${RUN1_SLOT_SUBS}`, actual: slotSubs.length, hit: slotSubs.length > RUN1_SLOT_SUBS },
  { id: 'Q4', claim: 'confound >= 1 and prune among its members', expect: '>=1 incl prune', actual: `${confound.length} [${confound.join(' ')}]`, hit: confound.length >= 1 && confound.includes('prune') },
  { id: 'Q5', claim: `corrected-SLOT files between ${RUN1_SLOT_FILES} and ${RUN1_WIDE_FILES}`, expect: `${RUN1_SLOT_FILES}..${RUN1_WIDE_FILES}`, actual: slotFiles.length, hit: slotFiles.length >= RUN1_SLOT_FILES && slotFiles.length <= RUN1_WIDE_FILES },
];

const packagesDiff = git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();

const out = {
  unit: 'unit-589vocab-2026-12-07',
  leg: 'addendum — position-preserving slot reader',
  ranAt: new Date().toISOString(),
  gitVersion,
  population: files.length,
  kp: { Q0: q0row, Q1: q1row },
  corrected: { subs: slotSubs, subCount: slotSubs.length, fileCount: slotFiles.length, siteCount: inVocab.length },
  run1: { slotSubs: RUN1_SLOT_SUBS, slotFiles: RUN1_SLOT_FILES, wideFiles: RUN1_WIDE_FILES },
  wide: { subs: wideSubs, subCount: wideSubs.length, fileCount: wideFiles.size },
  behindNonLiteral: { count: behind.length, sample: behind.slice(0, 25) },
  unknownSlot: { count: unknown.length, reasons: unknown.reduce((a, r) => ((a[r.reason] = (a[r.reason] || 0) + 1), a), {}), sample: unknown.slice(0, 25) },
  confound: { subs: confound, sites: confoundSites },
  predictions,
  hits: predictions.filter((p) => p.hit).length,
  total: predictions.length,
  packagesDiffEmpty: packagesDiff === '',
  packagesDiff,
};
writeFileSync(join(OUT, 'corrected-slot.json'), JSON.stringify(out, null, 2));
writeFileSync(join(OUT, 'behind-non-literal-sites.json'), JSON.stringify(behind, null, 2));
writeFileSync(join(OUT, 'corrected-slot-sites.json'), JSON.stringify(inVocab, null, 2));

process.stdout.write(
  `\nunit-589vocab ADDENDUM — ${out.hits} of ${out.total} predictions landed\n` +
  `  population ${files.length} .mjs under docs/research\n` +
  `  corrected SLOT: ${slotSubs.length} subs / ${slotFiles.length} files / ${inVocab.length} sites   (run 1: ${RUN1_SLOT_SUBS} subs / ${RUN1_SLOT_FILES} files)\n` +
  `  WIDE, same run: ${wideSubs.length} subs / ${wideFiles.size} files\n` +
  `  subcommand behind a non-literal position: ${behind.length} argvs\n` +
  `  slot unresolved: ${unknown.length} argvs  ${JSON.stringify(out.unknownSlot.reasons)}\n` +
  `  confound (WIDE sees, SLOT does not): ${confound.length} [${confound.join(' ')}]\n` +
  `  packages/ diff empty: ${out.packagesDiffEmpty}\n` +
  predictions.map((p) => `  ${p.hit ? 'HIT ' : 'MISS'} ${p.id}  ${p.claim} | expect ${p.expect} | actual ${p.actual}\n`).join('') +
  `\n`,
);
