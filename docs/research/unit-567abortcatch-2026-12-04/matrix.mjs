/**
 * unit-567 cripple matrix — nine rows (one of them uncrippled), ten arms each.
 *
 * Every row removes exactly one property of the cure, re-runs all nine vitest
 * arms plus the B1 boot capture, and is graded against the set of arms the
 * PREREG said must redden. A row that reddens nothing is a property the suite
 * does not grade, and that is a finding about the suite rather than about the
 * cure.
 *
 * **Row C0 is uncrippled and must be all-green.** Without it the whole table
 * could be a dead detector reading red for a reason that has nothing to do with
 * the cripples (a broken harness, a port in use, a missing dependency).
 *
 * Two of the rows are real file reverts out of git (`e58471c8`, the PREREG
 * commit, whose tree predates both cures) rather than textual edits, because a
 * whole-cure revert is exactly what `git show` already holds.
 *
 * The subject files are snapshotted in memory at start and rewritten after every
 * row, and again in a `finally`. Restore-from-HEAD would also have worked here —
 * both cures are committed at `8125c27a` before this driver runs — but a byte
 * snapshot does not depend on that being true.
 *
 * Run: `node docs/research/unit-567abortcatch-2026-12-04/matrix.mjs`
 */

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const REPO = path.resolve(HERE, '../../..');
const CLIENT = path.join(REPO, 'packages/server/src/claude/client.ts');
const INDEX = path.join(REPO, 'packages/server/src/index.ts');
const TEST = 'packages/server/src/__tests__/unit567-abort-catch-standing.test.ts';
const PREREG_COMMIT = 'e58471c8';

const ARMS = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9'];

const original = { [CLIENT]: readFileSync(CLIENT, 'utf8'), [INDEX]: readFileSync(INDEX, 'utf8') };

/** Replace `find` with `to`, asserting it appears exactly once. */
function once(text, find, to) {
  const n = text.split(find).length - 1;
  if (n !== 1) throw new Error(`anchor appears ${n}x, expected 1: ${JSON.stringify(find)}`);
  return text.split(find).join(to);
}

/**
 * Replace the span from `start` through the end of `end`'s first line — both
 * anchors asserted unique, and `start` asserted to come first.
 */
function span(text, start, end, to) {
  for (const a of [start, end]) {
    const n = text.split(a).length - 1;
    if (n !== 1) throw new Error(`span anchor appears ${n}x, expected 1: ${JSON.stringify(a)}`);
  }
  const i = text.indexOf(start);
  const j = text.indexOf(end);
  if (i >= j) throw new Error('span anchors out of order');
  return text.slice(0, i) + to + text.slice(j);
}

const fromPrereg = (file) =>
  execFileSync('git', ['show', `${PREREG_COMMIT}:${path.relative(REPO, file)}`], {
    cwd: REPO,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });

const CRIPPLES = [
  {
    row: 'C0',
    what: 'no cripple — the cure as committed at 8125c27a',
    mustRedden: [],
    apply: () => {},
  },
  {
    row: 'C1',
    what: `client.ts reverted to ${PREREG_COMMIT} (both the status read and the content carry gone)`,
    mustRedden: ['P1', 'P5', 'P6', 'P7', 'P8'],
    apply: () => writeFileSync(CLIENT, fromPrereg(CLIENT)),
  },
  {
    row: 'C2',
    what: 'the !fullContent conjunct dropped — decline whenever the row is not streaming',
    mustRedden: ['P4'],
    apply: () =>
      writeFileSync(
        CLIENT,
        once(original[CLIENT], 'if (resolvedByAnother && !fullContent) {', 'if (resolvedByAnother) {')
      ),
  },
  {
    row: 'C3',
    what: 'the status conjunct dropped — decline whenever this turn has no text',
    mustRedden: ['P3'],
    apply: () =>
      writeFileSync(
        CLIENT,
        once(original[CLIENT], 'if (resolvedByAnother && !fullContent) {', 'if (!fullContent) {')
      ),
  },
  {
    row: 'C4',
    what: "the decline branch always emits message_complete instead of the row's own status",
    mustRedden: ['P5'],
    apply: () => writeFileSync(CLIENT, once(original[CLIENT], "if (row.status === 'error') {", 'if (false) {')),
  },
  {
    row: 'C5',
    what: 'the decline branch emits nothing at all',
    mustRedden: ['P5', 'P7', 'P8'],
    apply: () =>
      writeFileSync(
        CLIENT,
        span(
          original[CLIENT],
          "if (row.status === 'error') {",
          "      } else {\n        updateMessage(assistantMessageId, fullContent, 'complete');",
          'void carried;\n'
        )
      ),
  },
  {
    row: 'C6',
    what: "the status read narrowed to row.status === 'error'",
    mustRedden: ['P7', 'P8'],
    apply: () =>
      writeFileSync(
        CLIENT,
        once(
          original[CLIENT],
          "const resolvedByAnother = row !== undefined && row.status !== 'streaming';",
          "const resolvedByAnother = row !== undefined && row.status === 'error';"
        )
      ),
  },
  {
    row: 'C7',
    what: 'the write declined unconditionally',
    mustRedden: ['P2', 'P3'],
    apply: () =>
      writeFileSync(CLIENT, once(original[CLIENT], 'if (resolvedByAnother && !fullContent) {', 'if (true) {')),
  },
  {
    // POST-HOC, added after the first drive of this matrix and labelled as such
    // in RESULTS. The first drive showed P9 reddening on no row at all: nothing
    // in C1–C8 touches the branch test, so the arm that exists to catch a cure
    // generalising to the whole catch was green everywhere and graded by
    // nothing. This row is the cripple that generalises it. Expectation written
    // before it ran: the abort branch is taken for `Error('boom')`, the row is
    // planted `error`/110 with no text, so the decline fires and the row keeps
    // the plant instead of the `boom` P9 asserts.
    row: 'C9',
    what: 'the branch test forced true — every failure is treated as an abort (post-hoc row)',
    mustRedden: ['P9'],
    apply: () =>
      writeFileSync(
        CLIENT,
        once(
          original[CLIENT],
          "if (err instanceof Anthropic.APIUserAbortError || (err instanceof Error && err.name === 'AbortError')) {",
          'if (true) {'
        )
      ),
  },
  {
    row: 'C8',
    what: `index.ts reverted to ${PREREG_COMMIT} — the console sentence claims a previous run again`,
    mustRedden: ['B1'],
    apply: () => writeFileSync(INDEX, fromPrereg(INDEX)),
  },
];

function restore() {
  for (const [file, text] of Object.entries(original)) writeFileSync(file, text);
}

/** Run the nine arms, returning `{ P1: true/false, ... }` from vitest's own JSON. */
function runArms() {
  const out = path.join(scratch, `vitest-${Math.random().toString(36).slice(2)}.json`);
  try {
    execFileSync('npx', ['vitest', 'run', TEST, '--reporter=json', `--outputFile=${out}`], {
      cwd: REPO,
      encoding: 'utf8',
      stdio: 'pipe',
    });
  } catch {
    /* a red run exits non-zero; the JSON is still written */
  }
  let report;
  try {
    report = JSON.parse(readFileSync(out, 'utf8'));
  } catch (e) {
    return { __harness: `vitest produced no parseable report: ${e.message}` };
  }
  const result = {};
  for (const suite of report.testResults ?? []) {
    for (const t of suite.assertionResults ?? []) {
      const arm = ARMS.find((a) => (t.title ?? '').startsWith(`${a}:`));
      if (arm) result[arm] = t.status === 'passed';
    }
  }
  return result;
}

/** Run the B1 boot capture into a scratch directory and read cell B's line. */
function runB1() {
  const dir = mkdtempSync(path.join(scratch, 'cap-'));
  try {
    execFileSync('npx', ['tsx', path.join(HERE, 'boot-capture.mts')], {
      cwd: REPO,
      encoding: 'utf8',
      stdio: 'pipe',
      env: { ...process.env, UNIT567_CAPTURE_DIR: dir },
    });
  } catch (e) {
    return { green: false, note: `boot capture failed: ${e.message.slice(0, 200)}` };
  }
  const cells = JSON.parse(readFileSync(path.join(dir, 'boot.json'), 'utf8')).cells;
  const b = cells.find((c) => c.cell === 'B');
  const green =
    b?.markedLine === 'Marked 1 interrupted reply with no live stream in this server process.' &&
    b?.containsPreRewordClause === false;
  return { green, markedLine: b?.markedLine ?? null, containsPreRewordClause: b?.containsPreRewordClause };
}

const scratch = mkdtempSync(path.join(tmpdir(), 'unit567-matrix-'));
const rows = [];
try {
  for (const c of CRIPPLES) {
    restore();
    c.apply();
    const arms = runArms();
    // B1's subject is `index.ts`, which only C0 and C8 touch, and each run of it
    // boots three real servers. Driven on exactly the two rows that can move it,
    // and recorded as skipped — not as green — everywhere else.
    const b1 = c.row === 'C0' || c.row === 'C8' ? runB1() : { skipped: true };
    const reddened = [
      ...ARMS.filter((a) => arms[a] === false),
      ...(b1.green === false ? ['B1'] : []),
    ];
    const missing = ARMS.filter((a) => arms[a] === undefined);
    const asRegistered =
      missing.length === 0 &&
      reddened.length === c.mustRedden.length &&
      c.mustRedden.every((a) => reddened.includes(a));
    rows.push({
      row: c.row,
      what: c.what,
      mustRedden: c.mustRedden,
      reddened,
      armsNotReported: missing,
      b1: b1,
      asRegistered,
      harness: arms.__harness ?? null,
    });
    console.log(
      `${c.row}  registered=[${c.mustRedden.join(',')}]  observed=[${reddened.join(',')}]  ` +
        `${asRegistered ? 'AS REGISTERED' : '*** DIVERGED ***'}${missing.length ? ` missing=[${missing}]` : ''}`
    );
  }
} finally {
  restore();
  const after = { [CLIENT]: readFileSync(CLIENT, 'utf8'), [INDEX]: readFileSync(INDEX, 'utf8') };
  const clean = Object.keys(original).every((f) => after[f] === original[f]);
  console.log(`restore byte-identical: ${clean}`);
  writeFileSync(
    path.join(HERE, 'captures', 'matrix.json'),
    JSON.stringify({ when: new Date().toISOString(), restoreByteIdentical: clean, rows }, null, 2) + '\n'
  );
  rmSync(scratch, { recursive: true, force: true });
}
