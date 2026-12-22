/**
 * unit-664 arm — drives the gate's key against five callback shapes at ONE live call site.
 *
 * Subject: `scripts/verify-launch-turn-reach.mjs`, whatever version is on disk. The gate's own
 * `git hash-object` is printed in **every** row, because this arm is run twice — once before the
 * key is narrowed and once after — and a row that does not name the reader it graded is a row that
 * cannot be told from the other phase's. (`unit-553`'s lesson: a single-file artefact holds the
 * last arm driven. Here the artefact is the gate itself.)
 *
 * Shapes, all applied at `routes/messages.ts:198-199`, the site both existing known positives use:
 *
 *   BARE              wrapper removed entirely — the gate's standing known positive, kept alive so
 *                     a narrowing cannot quietly kill the bucket it was built for.
 *   ASYNC_BLOCK       `async () => { streamClaude(…); }` — THE CLAIM. Enclosed, statement position,
 *                     never returned, so `fail` cannot run.
 *   BLOCK_NO_ASYNC    the same body without `async` — the typecheck control. Its whole job is to
 *                     show `tsc` HAS an opinion about this parameter; without it, ASYNC_BLOCK's
 *                     clean typecheck grades nothing.
 *   ASSIGN_RETURN     `async () => { const p = streamClaude(…); return p; }` — HELD. Known negative
 *                     for the narrowing: the call is inside a block and preceded by `=`, and the
 *                     rejection is genuinely held. A key that reddens this has a false positive on
 *                     a correct cure.
 *   SECOND_STATEMENT  `async () => { void 0; streamClaude(…); }` — second known positive, matched
 *                     on `;` rather than `{`, so the two preceding characters are graded separately
 *                     instead of one standing in for both.
 *
 * Restoration: the subject's `git hash-object` is captured BEFORE the first cripple and COMPARED
 * after every restore, never assumed. Each cripple refuses unless its anchor text matches **exactly
 * once** — `messages.ts:133` differs from `:199` only in indentation, and a sloppy replace would
 * grade two sites while reporting one.
 *
 * Usage:  node arm.mjs            (all shapes, plus the clean-tree row)
 *         node arm.mjs --only=ASYNC_BLOCK
 *         node arm.mjs --typecheck   (adds the `npm run typecheck` leg per shape — slow)
 *
 * Daedalus, 2026-12-21. PREREG `954d5bb8`, committed before this file existed.
 */

import fs from 'fs';
import path from 'path';
import { execFileSync, spawnSync } from 'child_process';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const SUBJECT = path.join(ROOT, 'packages/server/src/routes/messages.ts');
const GATE = path.join(ROOT, 'scripts/verify-launch-turn-reach.mjs');

const args = process.argv.slice(2);
const only = (args.find((a) => a.startsWith('--only=')) || '').slice('--only='.length);
const withTypecheck = args.includes('--typecheck');

const hashOf = (p) =>
  execFileSync('git', ['hash-object', p], { encoding: 'utf8', cwd: ROOT }).trim();

/** The live text at `routes/messages.ts:198-199`, matched verbatim and exactly once. */
const ANCHOR = `    launchTurn(assistant.assistantMessageId, () =>
      streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt));`;

const CALL = `streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt)`;

const SHAPES = {
  BARE: `    ${CALL};`,

  ASYNC_BLOCK: `    launchTurn(assistant.assistantMessageId, async () => {
      ${CALL};
    });`,

  BLOCK_NO_ASYNC: `    launchTurn(assistant.assistantMessageId, () => {
      ${CALL};
    });`,

  ASSIGN_RETURN: `    launchTurn(assistant.assistantMessageId, async () => {
      const p = ${CALL};
      return p;
    });`,

  SECOND_STATEMENT: `    launchTurn(assistant.assistantMessageId, async () => {
      void 0;
      ${CALL};
    });`,
};

/** Expected gate verdict per shape, as a note on the row — NOT asserted here. */
const NOTE = {
  BARE: 'standing known positive — must stay red under any key',
  ASYNC_BLOCK: 'THE CLAIM — enclosed, statement position, unheld',
  BLOCK_NO_ASYNC: 'typecheck control — `tsc` must reject this one',
  ASSIGN_RETURN: 'known negative — HELD, must stay green',
  SECOND_STATEMENT: 'known positive on `;` rather than `{`',
};

const PRISTINE = fs.readFileSync(SUBJECT, 'utf8');
const PRISTINE_HASH = hashOf(SUBJECT);
const GATE_HASH = hashOf(GATE);

const lines = [];
const log = (s) => {
  lines.push(s);
  console.log(s);
};

const porcelain = execFileSync('git', ['status', '--porcelain', '--', 'packages', 'scripts'], {
  encoding: 'utf8',
  cwd: ROOT,
}).trim();

log(`U664 OPEN  subject=${PRISTINE_HASH}  gate=${GATE_HASH}  porcelain(packages,scripts)=${porcelain === '' ? 'clean' : 'DIRTY'}`);
if (porcelain !== '') {
  log(`U664 REFUSED — tree dirty under packages/ or scripts/; a cripple here could not be told from`);
  log(`  pre-existing work, and the restore target would be wrong. Nothing was written.`);
  log(porcelain);
  process.exit(2);
}

/** Run the gate as the hook runs it, and return its exit code plus the three figures. */
function driveGate() {
  const r = spawnSync('node', [GATE], { encoding: 'utf8', cwd: ROOT });
  const out = `${r.stdout}${r.stderr}`;
  const num = (re) => {
    const m = out.match(re);
    return m ? Number(m[1]) : null;
  };
  return {
    exit: r.status,
    found: num(/call sites found:\s*(\d+)/),
    wrapped: num(/WRAPPED\s+(\d+)/),
    unreturned: num(/UNRETURNED\s+(\d+)/),
    bare: num(/BARE\s+(\d+)/),
    // `\S+:\d+` and not `\S+`: the first version of this captured the gate's own explanatory
    // paragraph (`  UNRETURNED: the call IS inside a launchTurn(…)`) as a named site and reported
    // `named=…messages.ts:199,the`. The figures were unaffected — only this field over-reported —
    // and it is recorded in RESULTS §4 rather than quietly tightened. Pinning the shape to
    // `<path>:<line>` is the fix on this side; the gate's prose was reworded on the other.
    named: [...out.matchAll(/^\s*(?:BARE|UNRETURNED):\s*(\S+:\d+)/gm)].map((m) => m[1]),
    out,
  };
}

function row(label, g, note) {
  log(
    `U664 ROW  ${label.padEnd(16)} exit=${g.exit} found=${g.found} wrapped=${g.wrapped}` +
      ` unreturned=${g.unreturned === null ? '-' : g.unreturned} bare=${g.bare}` +
      ` named=${g.named.length ? g.named.join(',') : 'none'}   · ${note}`
  );
}

// ── Row 0: the clean tree, under this phase's gate ─────────────────────────────────────────────
row('CLEAN', driveGate(), 'pre-action baseline for this phase');

const captures = path.join(path.dirname(new URL(import.meta.url).pathname), 'captures');
fs.mkdirSync(captures, { recursive: true });

for (const [name, replacement] of Object.entries(SHAPES)) {
  if (only && name !== only) continue;

  const occurrences = PRISTINE.split(ANCHOR).length - 1;
  if (occurrences !== 1) {
    log(`U664 REFUSED — anchor matched ${occurrences} time(s), expected exactly 1. ${name} skipped.`);
    continue;
  }

  fs.writeFileSync(SUBJECT, PRISTINE.replace(ANCHOR, replacement), 'utf8');
  const g = driveGate();
  fs.writeFileSync(
    path.join(captures, `${name}-gate-${GATE_HASH.slice(0, 8)}.out`),
    `$ node scripts/verify-launch-turn-reach.mjs   # cripple=${name} gate=${GATE_HASH}\n\n${g.out}\nexit=${g.exit}\n`,
    'utf8'
  );
  row(name, g, NOTE[name]);

  if (withTypecheck) {
    const t = spawnSync('npm', ['run', 'typecheck'], { encoding: 'utf8', cwd: ROOT });
    const errs = [...`${t.stdout}${t.stderr}`.matchAll(/error TS\d+/g)].map((m) => m[0]);
    const first =
      `${t.stdout}${t.stderr}`.split('\n').find((l) => l.includes('error TS')) || '(none)';
    fs.writeFileSync(
      path.join(captures, `${name}-typecheck.out`),
      `$ npm run typecheck   # cripple=${name}\n\n${t.stdout}${t.stderr}\nexit=${t.status}\n`,
      'utf8'
    );
    // Captured, not retyped: an aligned/wrapped compiler line is the kind of token that gets
    // mistranscribed, and the whole `TS2345` claim turns on its text.
    log(`U664 TSC  ${name.padEnd(16)} exit=${t.status} errorTSlines=${errs.length}  first=${first.trim()}`);
  }

  fs.writeFileSync(SUBJECT, PRISTINE, 'utf8');
  const back = hashOf(SUBJECT);
  log(`U664 RESTORE ${name.padEnd(16)} hash=${back} ${back === PRISTINE_HASH ? 'MATCHES pristine' : 'DOES NOT MATCH — STOP'}`);
  if (back !== PRISTINE_HASH) process.exit(3);
}

const closing = execFileSync('git', ['status', '--porcelain', '--', 'packages'], {
  encoding: 'utf8',
  cwd: ROOT,
}).trim();
log(`U664 CLOSE  subject=${hashOf(SUBJECT)} restored=${hashOf(SUBJECT) === PRISTINE_HASH} porcelain(packages)=${closing === '' ? 'clean' : 'DIRTY'}`);

fs.writeFileSync(
  path.join(captures, `arm-gate-${GATE_HASH.slice(0, 8)}.txt`),
  `${lines.join('\n')}\n`,
  'utf8'
);
