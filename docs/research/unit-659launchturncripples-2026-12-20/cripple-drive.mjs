#!/usr/bin/env node
/**
 * unit-659 — grade the launch-turn cure by cripples, not by its own green arms.
 *
 * Subject: `packages/server/src/claude/launch-turn.ts`, committed and PUSHED at
 * `1ccb1799` before this driver existed, so `git checkout --` restores the cure
 * rather than discarding it.
 *
 * Each row applies one edit, drives vitest on the one test file, reads the
 * **summary line** (never an exit code off a run with no summary line — this
 * seat has published a figure that way before), restores, and asserts the
 * subject is byte-identical to HEAD again before the next row.
 *
 * **Every `expect` below is in the committed source, written before the drive.**
 * A row whose reddening was not predicted is reported as a MISS, not smoothed
 * over.
 */

import { execFileSync, execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const REPO = '/Users/xian/Development/klatch-worktrees/daedalus';
const SUBJECT = 'packages/server/src/claude/launch-turn.ts';
const TESTFILE = 'packages/server/src/__tests__/unit659-launch-turn-holds-the-rejection.test.ts';

/**
 * The rows. `find` must match exactly once in the subject — a replacement that
 * matched zero times would print a cheerful green row for an edit that never
 * happened, which is the defect this whole discipline exists to avoid.
 */
const ROWS = [
  {
    id: 'UNCRIPPLED',
    find: null,
    replace: null,
    expect: 'all arms pass — the baseline a crippled row is read against',
    expectRed: [],
  },
  {
    id: 'nocatch',
    find: 'void Promise.resolve(run()).catch(fail);',
    replace: 'void run();',
    expect: 'the rejection escapes to the process and no row is marked; the sync-throw arm stays GREEN because the outer try still catches it, and the finished-row and deleted-row arms stay green because neither depends on the catch',
    expectRed: [
      'holds a rejecting turn',
      'marks every row of a round',
      'preserves content a streaming row already had',
      'falls back to the explanation',
      'POST panel —',
      'POST roundtable —',
      'POST @mention',
      'POST regenerate',
    ],
  },
  {
    id: 'noguard',
    find: "if (!row || row.status !== 'streaming') continue;",
    replace: 'if (!row) continue;',
    expect: 'ONLY the finished-row arm reddens — this is the row that proves the status guard is read by something',
    expectRed: ['does not overwrite a row the streamer already finished'],
  },
  {
    id: 'nosync',
    find: `  try {
    void Promise.resolve(run()).catch(fail);
  } catch (err) {
    fail(err);
  }`,
    replace: '  void Promise.resolve(run()).catch(fail);',
    expect: 'ONLY the synchronous-throw arm reddens',
    expectRed: ['catches a synchronous throw'],
  },
  {
    id: 'nopreserve',
    find: 'updateMessage(id, row.content || explain(err), \'error\');',
    replace: 'updateMessage(id, explain(err), \'error\');',
    expect: 'ONLY the content-preservation arm reddens — before that arm was added this row reddened NOTHING, which is why it was added',
    expectRed: ['preserves content a streaming row already had'],
  },
];

const sh = (cmd) => execSync(cmd, { cwd: REPO, encoding: 'utf8' });

function headBytes() {
  return sh(`git show HEAD:${SUBJECT}`);
}

function drive() {
  // vitest exits non-zero on failure, so capture both streams and read the
  // SUMMARY LINE rather than the status.
  try {
    return execFileSync('npx', ['vitest', 'run', TESTFILE, '--reporter=verbose'],
      { cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (e) {
    return `${e.stdout ?? ''}${e.stderr ?? ''}`;
  }
}

const strip = (s) => s.replace(/\u001b\[[0-9;]*m/g, '');

function summary(out) {
  const m = strip(out).match(/Tests\s+(.+)$/m);
  return m ? m[1].trim() : null;
}

function redArms(out) {
  return strip(out)
    .split('\n')
    .filter((l) => l.trimStart().startsWith('×'))
    .map((l) => l.replace(/.*\.test\.ts\s*>\s*/, '').replace(/\s+\d+ms$/, '').trim());
}

const results = [];

for (const row of ROWS) {
  const original = readFileSync(`${REPO}/${SUBJECT}`, 'utf8');

  if (row.find) {
    const hits = original.split(row.find).length - 1;
    if (hits !== 1) {
      results.push({ id: row.id, error: `anchor matched ${hits} times, not 1 — row NOT DRIVEN` });
      continue;
    }
    writeFileSync(`${REPO}/${SUBJECT}`, original.replace(row.find, row.replace));
  }

  const out = drive();
  const sum = summary(out);
  const red = redArms(out);

  if (row.find) {
    sh(`git checkout -- ${SUBJECT}`);
    const restored = readFileSync(`${REPO}/${SUBJECT}`, 'utf8') === headBytes();
    if (!restored) throw new Error(`subject not restored after row ${row.id} — STOPPING`);
  }

  // Did each predicted arm actually redden, and did anything unpredicted?
  const predicted = row.expectRed;
  const matched = predicted.filter((p) => red.some((r) => r.includes(p)));
  const unpredicted = red.filter((r) => !predicted.some((p) => r.includes(p)));

  results.push({
    id: row.id,
    summary: sum,
    reddened: red,
    expect: row.expect,
    predictedRed: predicted,
    predictedThatReddened: matched,
    predictedThatDidNot: predicted.filter((p) => !matched.includes(p)),
    unpredictedRed: unpredicted,
    verdict:
      sum === null ? 'NO SUMMARY LINE — not a measurement'
      : matched.length === predicted.length && unpredicted.length === 0 ? 'PREDICTION LANDED'
      : 'MISS',
  });

  console.log(`[${row.id}] ${sum ?? 'NO SUMMARY LINE'} — ${results.at(-1).verdict}`);
  for (const r of red) console.log(`    red: ${r}`);
}

writeFileSync(`${REPO}/docs/research/unit-659launchturncripples-2026-12-20/cripple-drive.json`,
  JSON.stringify(results, null, 2) + '\n');
console.log('\nwritten: cripple-drive.json');
