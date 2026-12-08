#!/usr/bin/env node
/**
 * unit-565 cripple driver.
 *
 * Applies each registered cripple to the *committed* cure (HEAD = 9c11994d), runs
 * the unit's arms, records which named arms reddened, and restores both production
 * files to **the bytes this driver read before its first row** (NOT to `HEAD`; see
 * `BASELINE` and `restore`).
 *
 * **CORRECTED 2026-12-08 by `docs/research/unit-590chanstoprestore-2026-12-08`.**
 * The form this replaced was `execFileSync('git', ['checkout', '--', ROUTE, CLIENT],
 * { stdio: 'inherit' })` — no `cwd`, no guard — under the docblock sentence *"The cure
 * is committed and pushed before this runs, so `git checkout --` can only discard a
 * cripple, never a cure."* That sentence is true about a **cure** and silent about the
 * thing actually at risk: a seat's **uncommitted** edit in either file. `git checkout --`
 * restores to `HEAD`, so any such edit was destroyed — and destroyed by the **first**
 * `restore()` at the top of row 1, before any cripple was applied and before any arm
 * ran. Worse here than in the sibling this class was first measured on
 * (`unit-563bootsweep-2026-12-03/cripple-matrix.mjs`, cured by unit-588): that one named
 * one path, this one names **two**, so a row that crippled `CLIENT` also reverted
 * `ROUTE`, which it never touched. Both halves measured, not reasoned — unit-590 sliced
 * this function and this loop out of this file and drove them against a scratch
 * repository outside the tree.
 *
 * `BASELINE` is read **once, before the first row**, and therefore AFTER any pre-existing
 * uncommitted edit: that edit is what gets restored. A once-per-run capture is equivalent
 * to a per-row one *for this driver*, because every row begins with `restore()` — measured
 * as unit-590's `P5`, not assumed.
 *
 * Every replacement asserts it matched **exactly once** and throws otherwise: a
 * cripple that silently fails to apply produces an all-green row that reads
 * identically to a cure that works.
 *
 * Run from the repo root: `node docs/research/unit-565chanstop-2026-12-04/drive.mjs`
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'fs';
import { execFileSync } from 'child_process';

const ROUTE = 'packages/server/src/routes/messages.ts';
const CLIENT = 'packages/server/src/claude/client.ts';
const ARMS = 'src/__tests__/unit565-stop-two-authorities.test.ts';
const OUT = 'docs/research/unit-565chanstop-2026-12-04/captures';

const CURED_SELECTOR = `  const messages = getMessages(channelId).filter(
    (m) => m.status === 'streaming' || isTurnPending(m.id));`;

const CURED_GUARD = `        const row = getMessage(id);
        if (row?.status !== 'streaming') continue;`;

const CURED_CARRIED = `        const carried = row.content ?? '';`;

/** The branch as it stood before this unit, verbatim from 9c11994d^. */
const PRECURE_BRANCH_BODY = `        if (id !== messageId && !activeAnthropicStreams.has(id)) {
          // This entity hasn't started yet — clean up its placeholder
          const emitter = activeStreams.get(id);
          if (emitter) {
            updateMessage(id, '', 'complete');
            emitter.emit('data', {
              type: 'message_complete',
              messageId: id,
              content: '',
            });
            activeStreams.delete(id);
          } else {
            // No emitter yet (hasn't been created) — just mark DB
            updateMessage(id, '', 'complete');
          }
        }`;

const CURED_BRANCH_TAIL = `        // This entity hasn't started yet — clean up its placeholder
        const emitter = activeStreams.get(id);
        if (emitter) {
          updateMessage(id, carried, 'complete');
          emitter.emit('data', {
            type: 'message_complete',
            messageId: id,
            content: carried,
          });
          activeStreams.delete(id);
        } else {
          // No emitter yet (hasn't been created) — just mark DB
          updateMessage(id, carried, 'complete');
        }`;

const CRIPPLES = [
  {
    id: 'C0-uncrippled',
    note: 'no edit — the baseline row the matrix is read against',
    edits: [],
  },
  {
    id: 'C1-route-selector-reverted',
    note: 'route selector back to `status === \'streaming\'` alone',
    edits: [[ROUTE, CURED_SELECTOR,
      `  const messages = getMessages(channelId).filter((m) => m.status === 'streaming');`]],
  },
  {
    id: 'C2a-status-conjunct-dropped',
    note: 'C-B\'s status guard dropped, content preservation KEPT',
    edits: [[CLIENT, CURED_GUARD, `        const row = getMessage(id);`]],
  },
  {
    id: 'C2b-file-reverted-to-precure',
    note: 'client.ts restored verbatim from 9c11994d^ — the defect as it shipped',
    edits: [],
    revertFromCommit: ['9c11994d^', CLIENT],
  },
  {
    id: 'C3-guard-weakened-to-not-complete',
    note: 'status guard weakened to `!== \'complete\'`',
    edits: [[CLIENT, `        if (row?.status !== 'streaming') continue;`,
      `        if (row?.status === 'complete') continue;`]],
  },
  {
    id: 'C4-content-not-preserved',
    note: 'cured guard kept, content blanked again',
    edits: [[CLIENT, CURED_CARRIED, `        const carried = '';`]],
  },
  {
    id: 'C5-cleanup-branch-deleted',
    note: 'the cleanup loop body does nothing',
    edits: [[CLIENT, `        if (id === messageId) continue;`, `        if (id) continue;`]],
  },
  {
    id: 'C6-route-selector-widened-to-true',
    note: 'route aborts every row in the channel',
    edits: [[ROUTE, CURED_SELECTOR,
      `  const messages = getMessages(channelId).filter(() => true);`]],
  },
];

/**
 * The bytes of both production files as they stood before this run's first row —
 * read once, at module scope, so a pre-existing uncommitted edit is captured rather
 * than discarded. Keyed on content, not on `HEAD`: see the docblock's CORRECTED note.
 */
const BASELINE = new Map([ROUTE, CLIENT].map((f) => [f, readFileSync(f, 'utf8')]));

function restore() {
  for (const [file, bytes] of BASELINE) writeFileSync(file, bytes);
}

/**
 * Did the row actually put both files back? Keyed on `BASELINE`, never on `HEAD` —
 * a HEAD-keyed check reads `clean` on a restore that destroyed a seat's work, which is
 * exactly how this class stayed invisible in the sibling driver for four days. There was
 * no self-check here at all before unit-590; silence is not better than a lying line.
 */
function reportRestored(tag) {
  for (const [file, bytes] of BASELINE) {
    const after = readFileSync(file, 'utf8');
    console.log(`  ${tag} restored ${file}: ${after === bytes ? 'exact (pre-run bytes)' : 'NOT RESTORED'}`);
  }
}

function apply(edits) {
  for (const [file, from, to] of edits) {
    const src = readFileSync(file, 'utf8');
    const n = src.split(from).length - 1;
    if (n !== 1) {
      restore();
      throw new Error(`cripple anchor matched ${n} times (want exactly 1) in ${file}:\n${from}`);
    }
    writeFileSync(file, src.replace(from, to));
  }
}

function runArms(tag) {
  const json = `${OUT}/${tag}.json`;
  let raw = '';
  try {
    execFileSync('npx', ['vitest', 'run', ARMS, '--reporter=json', `--outputFile=../../${json}`],
      { cwd: 'packages/server', stdio: ['ignore', 'pipe', 'pipe'] });
  } catch {
    // a red run exits non-zero; the report is still written
  }
  raw = existsSync(json) ? readFileSync(json, 'utf8') : '{}';
  const report = JSON.parse(raw);
  const results = [];
  for (const file of report.testResults ?? []) {
    for (const t of file.assertionResults ?? []) {
      results.push({ name: t.title, status: t.status });
    }
  }
  return results;
}

mkdirSync(OUT, { recursive: true });
const matrix = [];
for (const c of CRIPPLES) {
  restore();
  if (c.revertFromCommit) {
    const [rev, file] = c.revertFromCommit;
    const old = execFileSync('git', ['show', `${rev}:${file}`], { encoding: 'utf8' });
    const cur = readFileSync(file, 'utf8');
    if (old === cur) {
      restore();
      throw new Error(`${c.id}: the pre-cure file is byte-identical to the cured one — this row grades nothing`);
    }
    writeFileSync(file, old);
  }
  apply(c.edits);
  const results = runArms(c.id);
  restore();
  reportRestored(c.id);
  const red = results.filter((r) => r.status !== 'passed').map((r) => r.name);
  matrix.push({ id: c.id, note: c.note, total: results.length, red });
  console.log(`${c.id}: ${results.length} arms, ${red.length} red${red.length ? ' → ' + red.map((n) => n.split(':')[0]).join(', ') : ''}`);
  if (results.length === 0) console.log(`  !! zero arms ran — this row grades nothing`);
}

writeFileSync(`${OUT}/matrix.json`, JSON.stringify(matrix, null, 2));
for (const c of CRIPPLES) {
  const f = `${OUT}/${c.id}.json`;
  if (existsSync(f)) rmSync(f);
}
console.log('\nmatrix written to ' + OUT + '/matrix.json');
