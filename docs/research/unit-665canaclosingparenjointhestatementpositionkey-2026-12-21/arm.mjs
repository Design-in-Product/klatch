/**
 * unit-665 arm — P1, P2a/P2b, P4a–P4d, P6a/P6b, P7.
 *
 * Grades `scripts/verify-launch-turn-reach.mjs`'s statement-position key against the one character
 * Daedalus declined for want of a driven positive and negative (`unit-664` limit 4): `)`.
 *
 * ## Three constructions that are forced rather than chosen
 *
 * 1. **The rival reader is GENERATED from the gate, not retyped.** One line is substituted —
 *    `return last === '{' || last === ';';` → `… || last === ')';` — and the substitution refuses
 *    unless that line matches exactly once. A hand-typed rival grades the typist, not the key
 *    (`feedback_a_hand_typed_reader_is_not_a_slice`). The generated file lands in `scripts/` so its
 *    `./lib/*.mjs` imports resolve to the same modules the real gate loads, and it is removed at the
 *    close with `git status --porcelain -- packages scripts` checked clean afterwards.
 * 2. **Every cripple refuses unless its anchor matches exactly once.** `messages.ts:132` differs
 *    from `:198` only in indentation; a sloppy replace would crippple two sites while claiming one.
 * 3. **The preceding character is MEASURED with the gate's own machinery**, by importing
 *    `stripSource` and `parenSpanEnd` from the same modules the gate imports, never typed from
 *    reading the cripple. P2b/P6's whole content is which character the key actually sees, so
 *    reading it by eye would be asserting the answer (`feedback_an_aligned_row_token_is_padded…`,
 *    same family: capture it, don't type it).
 *
 * The restoration leg (P7) compares `git hash-object` against a **pre-action** baseline captured
 * before the first cripple, after every cripple and at the close, and exits 3 without continuing
 * if one ever disagrees. Restoration is written from an in-memory copy of the original bytes rather
 * than `git checkout`, because a checkout would discard an uncommitted cure if one existed
 * (`feedback_a_cripples_restore_from_head_discards_an_uncommitted_cure`).
 *
 * Usage: `node docs/research/unit-665…/arm.mjs` from the repo root. Prints one `U665 ROW` per
 * (shape × key) cell and a `U665 VERDICT LINE` at the end.
 */
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const SUBJECT = path.join(ROOT, 'packages/server/src/routes/messages.ts');
const GATE = path.join(ROOT, 'scripts/verify-launch-turn-reach.mjs');
const RIVAL = path.join(ROOT, 'scripts/.u665-gate-widened.generated.mjs');
const CAPTURES = path.join(ROOT, 'docs/research/unit-665canaclosingparenjointhestatementpositionkey-2026-12-21/captures');

const hash = (f) => execFileSync('git', ['hash-object', f], { encoding: 'utf8' }).trim();
const porcelain = (...paths) =>
  execFileSync('git', ['status', '--porcelain', '--', ...paths], { encoding: 'utf8', cwd: ROOT }).trim();

const BASELINE = hash(SUBJECT);
const ORIGINAL = fs.readFileSync(SUBJECT, 'utf8');
console.log(`U665 BASELINE  subject=${BASELINE}  gate=${hash(GATE)}  status(packages,scripts)=${porcelain('packages', 'scripts') || '(clean)'}`);

/** The live panel site, both lines, with its exact 4-space indentation. `:132` has six. */
const ANCHOR =
  '    launchTurn(assistant.assistantMessageId, () =>\n' +
  '      streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt));';

const CALL = 'streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt)';

/**
 * Shapes. `held` records what unit-665 P3 drives in the harness, for the row labels only — this arm
 * never uses it as an assertion, because whether a shape holds is measured there and not here.
 */
const SHAPES = [
  { key: 'CLEAN', held: 'n/a', body: null },
  {
    key: 'IF_GUARD',
    held: 'predicted UNHELD',
    body: `    launchTurn(assistant.assistantMessageId, async () => {\n      if (channelId) ${CALL};\n    });`,
  },
  {
    key: 'IF_RETURN',
    held: 'predicted HELD — the known negative',
    body: `    launchTurn(assistant.assistantMessageId, async () => {\n      if (channelId) return ${CALL};\n    });`,
  },
  {
    key: 'ELSE',
    held: 'predicted UNHELD',
    body: `    launchTurn(assistant.assistantMessageId, async () => {\n      if (!channelId) {\n      } else ${CALL};\n    });`,
  },
  {
    key: 'DO_WHILE',
    held: 'predicted UNHELD',
    body: `    launchTurn(assistant.assistantMessageId, async () => {\n      do ${CALL};\n      while (false);\n    });`,
  },
  {
    key: 'LABEL',
    held: 'predicted UNHELD',
    body: `    launchTurn(assistant.assistantMessageId, async () => {\n      u665: ${CALL};\n    });`,
  },
  {
    key: 'BARE',
    held: 'unheld by construction',
    body: `    ${CALL};`,
  },
];

/** Generate the rival: the gate with `)` added to the character class, one line substituted. */
function generateRival() {
  const src = fs.readFileSync(GATE, 'utf8');
  const FROM = "  return last === '{' || last === ';';";
  const occurrences = src.split(FROM).length - 1;
  if (occurrences !== 1) {
    console.log(`U665 REFUSED — the key line matched ${occurrences} time(s) in the gate, expected exactly 1.`);
    process.exit(4);
  }
  const widened = src.replace(FROM, "  return last === '{' || last === ';' || last === ')';");
  fs.writeFileSync(RIVAL, widened);
  return hash(RIVAL);
}

function apply(shape) {
  if (!shape.body) return;
  const src = fs.readFileSync(SUBJECT, 'utf8');
  const occurrences = src.split(ANCHOR).length - 1;
  if (occurrences !== 1) {
    console.log(`U665 REFUSED — anchor matched ${occurrences} time(s) for ${shape.key}, expected exactly 1.`);
    restore();
    process.exit(3);
  }
  fs.writeFileSync(SUBJECT, src.replace(ANCHOR, shape.body));
}

function restore() {
  fs.writeFileSync(SUBJECT, ORIGINAL);
  const now = hash(SUBJECT);
  if (now !== BASELINE) {
    console.log(`U665 REFUSED — restore left ${now}, baseline is ${BASELINE}.`);
    process.exit(3);
  }
}

/**
 * The character the key actually sees, read with the gate's own two libraries.
 *
 * Mirrors `isStatementPosition`'s window exactly: from the enclosing `launchTurn(`'s own `(` to the
 * call, trailing whitespace stripped, last character taken. Returns `null` when the call is in no
 * span at all (the `BARE` shape), which is a different thing from "no character" and is printed as
 * `n/a` rather than silently as empty.
 */
function measureChar() {
  const src = stripSource(fs.readFileSync(SUBJECT, 'utf8'), true);
  const at = src.indexOf(`${CALL.slice(0, CALL.indexOf('('))}(channelId, assistant.assistantMessageId`);
  if (at === -1) return { char: 'NOT-FOUND', inSpan: false };
  const spans = [];
  let from = 0;
  for (;;) {
    const w = src.indexOf('launchTurn(', from);
    if (w === -1) break;
    from = w + 'launchTurn('.length;
    const open = w + 'launchTurn('.length - 1;
    const end = parenSpanEnd(src, open);
    if (end > open) spans.push([open, end]);
  }
  const enclosing = spans.find(([o, e]) => at > o && at < e);
  if (!enclosing) return { char: 'n/a', inSpan: false };
  const prefix = src.slice(enclosing[0] + 1, at).replace(/\s+$/, '');
  return { char: prefix.slice(-1), inSpan: true };
}

function drive(label, reader) {
  let out;
  let code = 0;
  try {
    out = execFileSync('node', [reader], { encoding: 'utf8', cwd: ROOT });
  } catch (err) {
    out = `${err.stdout ?? ''}${err.stderr ?? ''}`;
    code = err.status ?? -1;
  }
  fs.writeFileSync(path.join(CAPTURES, `${label}.out`), out);
  const num = (re) => {
    const m = out.match(re);
    return m ? Number(m[1]) : null;
  };
  const named = [...out.matchAll(/^ {6}(?:BARE|UNRETURNED): (\S+:\d+)/gm)].map((m) => m[1]);
  return {
    exit: code,
    found: num(/call sites found:\s+(\d+)/),
    wrapped: num(/WRAPPED\s+(\d+)/),
    unreturned: num(/UNRETURNED\s+(\d+)/),
    bare: num(/BARE\s+(\d+)/),
    named: named.length ? named.join(',') : 'none',
  };
}

const rivalHash = generateRival();
console.log(`U665 RIVAL     generated=${rivalHash}  (gate + \`)\` in the character class, one line substituted)`);

const rows = [];
for (const shape of SHAPES) {
  apply(shape);
  const measured = measureChar();
  for (const [keyName, reader] of [
    ['current', GATE],
    ['widened', RIVAL],
  ]) {
    const r = drive(`${shape.key}-${keyName}`, reader);
    rows.push({ shape: shape.key, key: keyName, char: measured.char, ...r });
  }
  restore();
}

fs.unlinkSync(RIVAL);
const closeStatus = porcelain('packages', 'scripts') || '(clean)';

console.log('');
for (const r of rows) {
  console.log(
    `U665 ROW  ${r.shape.padEnd(10)} key=${r.key.padEnd(7)} char=${String(r.char).padEnd(3)}` +
      ` exit=${r.exit} found=${r.found} wrapped=${r.wrapped} unreturned=${r.unreturned} bare=${r.bare} named=${r.named}`
  );
}

const cell = (shape, key) => rows.find((r) => r.shape === shape && r.key === key);
const green = (c) => c && c.exit === 0 && c.unreturned === 0 && c.bare === 0 && c.wrapped === 7;
const red1 = (c, bucket) => c && c.exit === 1 && c[bucket] === 1;

const P1 = green(cell('CLEAN', 'current')) && cell('CLEAN', 'current').found >= 7;
const P2a = green(cell('IF_GUARD', 'current'));
const P2b = cell('IF_GUARD', 'current').char === ')';
const P4a = red1(cell('IF_GUARD', 'widened'), 'unreturned');
const P4b = green(cell('CLEAN', 'widened'));
const P4c = green(cell('IF_RETURN', 'widened'));
const P4d = red1(cell('BARE', 'widened'), 'bare');
const P6a = ['ELSE', 'DO_WHILE', 'LABEL'].every((s) => green(cell(s, 'current')));
const P6b = ['ELSE', 'DO_WHILE', 'LABEL'].every((s) => green(cell(s, 'widened')));
const P7 = hash(SUBJECT) === BASELINE && closeStatus === '(clean)';

const v = (b) => (b ? 'HIT' : 'MISS');
console.log('');
console.log(
  `U665 VERDICT LINE  P1=${v(P1)} P2a=${v(P2a)} P2b=${v(P2b)} P4a=${v(P4a)} P4b=${v(P4b)} P4c=${v(P4c)} P4d=${v(P4d)} P6a=${v(P6a)} P6b=${v(P6b)} P7=${v(P7)}`
);
console.log(
  `U665 CHARS  ${rows.filter((r) => r.key === 'current').map((r) => `${r.shape}=${r.char}`).join(' ')}`
);
console.log(`U665 CLOSE  subject=${hash(SUBJECT)} baseline=${BASELINE} status(packages,scripts)=${closeStatus} rival-removed=${!fs.existsSync(RIVAL)}`);
