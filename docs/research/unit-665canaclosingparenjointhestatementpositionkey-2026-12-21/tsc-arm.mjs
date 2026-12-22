/**
 * unit-665 P2neg — does the compiler have an opinion about the `)` form, and which way?
 *
 * Two runs of `npm run typecheck`, at the same live anchor the gate arm uses:
 *
 *   IF_GUARD           `async () => { if (channelId) streamClaude(…); }`  — predicted CLEAN
 *   IF_GUARD_NO_ASYNC  the identical body without `async`                  — predicted REJECTED
 *
 * The second run is the whole point. "It typechecks" is a statement about nothing unless the
 * compiler is shown rejecting the neighbouring form: `unit-664` P2neg established that for the
 * block-bodied family (`TS2345: '() => void' is not assignable to '() => Promise<unknown>'`), and
 * this leg asks whether the same discrimination survives the extra `if (…)`.
 *
 * Same refusals as `arm.mjs`: the anchor must match exactly once, restoration is written from an
 * in-memory copy of the original bytes, and the subject hash is compared against a pre-action
 * baseline after each cripple and at the close.
 */
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const SUBJECT = path.join(ROOT, 'packages/server/src/routes/messages.ts');
const CAPTURES = path.join(ROOT, 'docs/research/unit-665canaclosingparenjointhestatementpositionkey-2026-12-21/captures');

const hash = (f) => execFileSync('git', ['hash-object', f], { encoding: 'utf8' }).trim();
const BASELINE = hash(SUBJECT);
const ORIGINAL = fs.readFileSync(SUBJECT, 'utf8');

const ANCHOR =
  '    launchTurn(assistant.assistantMessageId, () =>\n' +
  '      streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt));';
const CALL = 'streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt)';

const SHAPES = [
  {
    key: 'IF_GUARD',
    body: `    launchTurn(assistant.assistantMessageId, async () => {\n      if (channelId) ${CALL};\n    });`,
  },
  {
    key: 'IF_GUARD_NO_ASYNC',
    body: `    launchTurn(assistant.assistantMessageId, () => {\n      if (channelId) ${CALL};\n    });`,
  },
];

console.log(`U665TSC BASELINE  subject=${BASELINE}`);

const rows = [];
for (const shape of SHAPES) {
  const src = fs.readFileSync(SUBJECT, 'utf8');
  const occurrences = src.split(ANCHOR).length - 1;
  if (occurrences !== 1) {
    console.log(`U665TSC REFUSED — anchor matched ${occurrences} time(s) for ${shape.key}.`);
    fs.writeFileSync(SUBJECT, ORIGINAL);
    process.exit(3);
  }
  fs.writeFileSync(SUBJECT, src.replace(ANCHOR, shape.body));

  let out;
  let code = 0;
  try {
    out = execFileSync('npm', ['run', 'typecheck'], { encoding: 'utf8', cwd: ROOT });
  } catch (err) {
    out = `${err.stdout ?? ''}${err.stderr ?? ''}`;
    code = err.status ?? -1;
  }
  fs.writeFileSync(path.join(CAPTURES, `${shape.key}-typecheck.out`), out);
  const errLines = out.split('\n').filter((l) => /error TS\d+/.test(l));

  fs.writeFileSync(SUBJECT, ORIGINAL);
  const after = hash(SUBJECT);
  if (after !== BASELINE) {
    console.log(`U665TSC REFUSED — restore left ${after}, baseline ${BASELINE}.`);
    process.exit(3);
  }

  rows.push({ key: shape.key, exit: code, errLines: errLines.length, first: errLines[0]?.trim() ?? '(none)' });
  console.log(`U665TSC ROW  ${shape.key.padEnd(18)} exit=${code} errorTSlines=${errLines.length}  first=${errLines[0]?.trim() ?? '(none)'}`);
}

const g = rows.find((r) => r.key === 'IF_GUARD');
const n = rows.find((r) => r.key === 'IF_GUARD_NO_ASYNC');
const P2neg = g && n && g.exit === 0 && g.errLines === 0 && n.exit !== 0 && n.errLines >= 1;
console.log('');
console.log(`U665TSC VERDICT LINE  P2neg=${P2neg ? 'HIT' : 'MISS'}  (clean on the async form AND rejected without it)`);
console.log(`U665TSC CLOSE  subject=${hash(SUBJECT)} baseline=${BASELINE}`);
