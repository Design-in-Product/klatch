/**
 * unit-575reopened — posthoc-neutrality.mjs
 *
 * REGISTERED HERE, IN THIS DOCBLOCK, BEFORE THIS FILE RAN. Committed before it runs.
 *
 * The census (captures/census.json) flags `unit-559cure-2026-12-02` ×
 * `unit559-throw-reach.test.ts` as tier A: its five published cripple rows were graded at
 * `738ca050` (2026-12-02 17:27 PST) and `a3475fa1` (2026-12-03 09:30 PST) then REPLACED a
 * line of shared setup — the hoisted SDK mock object every arm in the file reads — adding a
 * `gate` field. The diff's own comment claims neutrality: *"`null` in every other arm, so
 * nothing else in this file changes behaviour."*
 *
 * PREREG §4 says a tier-A pair is a grading that NEEDS re-checking, not one that is wrong.
 * This post-hoc asks the narrower question the census cannot: **is that neutrality claim
 * checkable without re-running the matrix?** It proposes a three-part mechanical test for a
 * new field added to shared mock state, and runs it:
 *
 *   N1 — GUARDED: every read of the new field is behind a truthiness guard, so the null
 *        state takes no code path the pre-edit object did not take. An UNGUARDED `await`
 *        on a null field still inserts a microtask tick, which is a behavioural difference
 *        however small; a guarded one inserts nothing.
 *   N2 — RESET: the field is set back to its null state in `beforeEach`, so no arm can
 *        inherit it from an arm that ran earlier.
 *   N3 — SINGLE WRITER: exactly one assignment outside `beforeEach`, and it is inside the
 *        `it(` block the same commit added.
 *
 * REGISTERED EXPECTATION, before the run: all three HOLD. Read off the file by eye at
 * 14:5x PST while writing this docblock (`:130` guarded, `:183` in a `beforeEach`, `:350`
 * the only other assignment) — so this is a CONFIRMATION of a hand read by a mechanical
 * one, and it is registered as such rather than presented as a blind prediction.
 *
 * WHAT THIS DOES NOT DO, registered so it cannot be read as more: it does NOT re-run
 * unit-559cure's five cripple rows. N1-N3 holding means the pre-edit and post-edit objects
 * are behaviourally identical IN THE NULL STATE, which is the state every arm but P7 is in.
 * It does not establish that the five rows' RED SETS are unchanged — that needs the cripples
 * re-applied, and that is a separate unit.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const FILE = 'packages/server/src/__tests__/unit559-throw-reach.test.ts';
const ADDING_COMMIT = 'a3475fa1';
const FIELD = 'gate';

const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 });

const lines = fs.readFileSync(path.join(ROOT, FILE), 'utf8').split('\n');
const isCode = (s) => {
  const t = s.trim();
  return t !== '' && !t.startsWith('*') && !t.startsWith('//') && !t.startsWith('/*');
};

// every occurrence of the field in code (not prose)
const occ = [];
lines.forEach((l, i) => {
  if (new RegExp(`\\b${FIELD}\\b`).test(l) && isCode(l)) occ.push({ line: i + 1, text: l.trim() });
});

const declaration = occ.filter((o) => new RegExp(`^${FIELD}\\s*:`).test(o.text));
const assignments = occ.filter((o) => new RegExp(`\\.${FIELD}\\s*=`).test(o.text));
const reads = occ.filter(
  (o) => !declaration.includes(o) && !assignments.includes(o) && new RegExp(`\\.${FIELD}\\b`).test(o.text),
);

// N1 — every read guarded. A read on the same line as its own truthiness guard counts.
const unguardedReads = reads.filter((o) => !new RegExp(`if\\s*\\([^)]*\\.${FIELD}\\b`).test(o.text));

// enclosing-block helper: nearest preceding line opening a beforeEach / it / test
const enclosing = (ln) => {
  for (let i = ln - 1; i >= 1; i -= 1) {
    const t = lines[i - 1];
    if (/^\s{0,2}(beforeEach|afterEach|beforeAll|afterAll)\s*\(/.test(t)) return { kind: 'hook', at: i, text: t.trim() };
    if (/^\s{0,4}(it|test)(\.\w+)?\s*\(/.test(t)) return { kind: 'arm', at: i, text: t.trim() };
  }
  return { kind: 'top-level', at: null, text: null };
};

const assignSites = assignments.map((a) => ({ ...a, enclosing: enclosing(a.line) }));
const resetSites = assignSites.filter(
  (a) => a.enclosing.kind === 'hook' && /=\s*null\s*;?$/.test(a.text),
);
const writerSites = assignSites.filter((a) => !resetSites.includes(a));

// N3 — the single writer must sit inside an `it(` the adding commit introduced
let writerInAddedBlock = null;
if (writerSites.length === 1 && writerSites[0].enclosing.kind === 'arm') {
  const diff = git('diff', '--unified=0', `${ADDING_COMMIT}^`, ADDING_COMMIT, '--', FILE);
  // which lines did that commit add, in ITS new-file numbering?
  const addedThen = new Set();
  let n = 0;
  for (const raw of diff.split('\n')) {
    if (raw.startsWith('@@')) {
      const m = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(raw);
      if (m) n = Number(m[1]);
      continue;
    }
    if (raw.startsWith('+++') || raw.startsWith('---')) continue;
    if (raw.startsWith('+')) {
      addedThen.add(n);
      n += 1;
    } else if (raw.startsWith(' ')) n += 1;
  }
  // the block-opening text, located in the commit's own version of the file
  const thenLines = git('show', `${ADDING_COMMIT}:${FILE}`).split('\n');
  const want = writerSites[0].enclosing.text;
  const thenIdx = thenLines.findIndex((l) => l.trim() === want);
  writerInAddedBlock = {
    blockText: want,
    foundAtCommit: thenIdx >= 0 ? thenIdx + 1 : null,
    wasAddedByThatCommit: thenIdx >= 0 ? addedThen.has(thenIdx + 1) : null,
  };
}

const verdict = {
  head: git('rev-parse', 'HEAD').trim(),
  file: FILE,
  field: FIELD,
  occurrencesInCode: occ.length,
  declarations: declaration.map((d) => `${d.line}: ${d.text}`),
  reads: reads.map((r) => `${r.line}: ${r.text}`),
  assignments: assignSites.map((a) => `${a.line} [${a.enclosing.kind}${a.enclosing.at ? '@' + a.enclosing.at : ''}]: ${a.text}`),
  N1_every_read_guarded: reads.length > 0 && unguardedReads.length === 0,
  N1_unguarded: unguardedReads.map((r) => `${r.line}: ${r.text}`),
  N2_reset_in_hook: resetSites.length >= 1,
  N2_reset_sites: resetSites.map((r) => `${r.line} [${r.enclosing.text}]`),
  N3_single_writer: writerSites.length === 1,
  N3_writer: writerSites.map((w) => `${w.line} in ${w.enclosing.kind}@${w.enclosing.at}: ${w.enclosing.text}`),
  N3_writer_block_added_by_that_commit: writerInAddedBlock,
  productDiffEmpty: git('diff', '--stat', 'HEAD', '--', 'packages/').trim() === '',
};
verdict.allThreeHold =
  verdict.N1_every_read_guarded &&
  verdict.N2_reset_in_hook &&
  verdict.N3_single_writer &&
  verdict.N3_writer_block_added_by_that_commit?.wasAddedByThatCommit === true;

fs.mkdirSync(path.join(ROOT, 'docs/research/unit-575reopened-2026-12-05/captures'), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, 'docs/research/unit-575reopened-2026-12-05/captures/posthoc-neutrality.json'),
  JSON.stringify(verdict, null, 2),
);
console.log(JSON.stringify(verdict, null, 2));
