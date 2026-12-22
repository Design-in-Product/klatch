/**
 * unit-665 post-hoc — the P2b re-key, after P2b was graded MISS against my own arm.
 *
 * ## What went wrong, kept rather than amended
 *
 * `arm.mjs`'s `measureChar()` located the call with `src.indexOf(…)` on the call text. That text
 * occurs **twice** in `routes/messages.ts` — the panel site at `:133` and the one this unit cripples
 * at `:199`, identical but for indentation. So every cell measured the *uncrippled* site and
 * reported `char=>` for all seven shapes, including `BARE`, where the call is in no span at all.
 * `char=>` for `BARE` is the tell: that cell cannot have a span character, and it printed one.
 *
 * That is this seat's own lesson one layer out — a locator keyed on an id that repeats across sites
 * resolves to the wrong one silently (`feedback_a_bare_line_number_is_ambiguous_when_the_id_repeats`,
 * and `unit-663`'s own cripple refusal exists for exactly this pair of sites). The arm refuses a
 * *cripple* whose anchor matches more than once, and then measures with a locator that has no such
 * guard. The refusal and the measurement were written minutes apart.
 *
 * **The MISS stands as a MISS in `RESULTS.md`.** This file does not re-score it; it answers the
 * question P2b was supposed to answer, under a locator that refuses ambiguity instead of resolving
 * it.
 *
 * ## The prediction, registered in this docblock before the first run
 *
 * Measured with the gate's own `stripSource` + `parenSpanEnd`, the nearest non-whitespace character
 * before the crippled call, from its enclosing `launchTurn(`'s own `(`:
 *
 *   CLEAN `>` · IF_GUARD `)` · IF_RETURN `n` (of `return`) · ELSE `e` · DO_WHILE `o` · LABEL `:` ·
 *   BARE `n/a` (in no span)
 *
 * The admissible alternative is live for every cell: if `IF_GUARD` measures anything but `)`, then
 * `arm.mjs`'s P4a red came from something other than the character this unit is about, and §2 of the
 * results is wrong. If `ELSE`/`DO_WHILE`/`LABEL` measure `{`, `;` or `)`, then P6a/P6b's greens mean
 * the key missed a character it does contain, which is a different and worse finding.
 *
 * Locator: the call occurrence that follows the unique marker `// Fire off N parallel streams`,
 * refusing unless that marker matches exactly once and unless exactly one call follows it inside the
 * enclosing span. No `git checkout` anywhere — restoration is from an in-memory copy.
 */
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const SUBJECT = path.join(ROOT, 'packages/server/src/routes/messages.ts');
const hash = (f) => execFileSync('git', ['hash-object', f], { encoding: 'utf8' }).trim();

const BASELINE = hash(SUBJECT);
const ORIGINAL = fs.readFileSync(SUBJECT, 'utf8');

const MARKER = '// Fire off N parallel streams';
const ANCHOR =
  '    launchTurn(assistant.assistantMessageId, () =>\n' +
  '      streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt));';
const CALL = 'streamClaude(channelId, assistant.assistantMessageId, entity, channel.systemPrompt)';
const NEEDLE = 'streamClaude(';

const SHAPES = [
  { key: 'CLEAN', body: null },
  { key: 'IF_GUARD', body: `    launchTurn(assistant.assistantMessageId, async () => {\n      if (channelId) ${CALL};\n    });` },
  { key: 'IF_RETURN', body: `    launchTurn(assistant.assistantMessageId, async () => {\n      if (channelId) return ${CALL};\n    });` },
  { key: 'ELSE', body: `    launchTurn(assistant.assistantMessageId, async () => {\n      if (!channelId) {\n      } else ${CALL};\n    });` },
  { key: 'DO_WHILE', body: `    launchTurn(assistant.assistantMessageId, async () => {\n      do ${CALL};\n      while (false);\n    });` },
  { key: 'LABEL', body: `    launchTurn(assistant.assistantMessageId, async () => {\n      u665: ${CALL};\n    });` },
  { key: 'BARE', body: `    ${CALL};` },
];

function refuse(msg) {
  fs.writeFileSync(SUBJECT, ORIGINAL);
  console.log(`U665PH REFUSED — ${msg}`);
  process.exit(3);
}

/** The char the gate's key would read at the one call that follows the unique marker. */
function measure() {
  const raw = fs.readFileSync(SUBJECT, 'utf8');
  if (raw.split(MARKER).length - 1 !== 1) refuse(`marker matched ${raw.split(MARKER).length - 1} time(s), expected 1`);
  const src = stripSource(raw, true);
  // The marker is a comment, so `stripSource` has blanked it in `src` — but the stripper is
  // same-length by contract, which is exactly what lets an index read off `raw` address `src`.
  const markerAt = raw.indexOf(MARKER);
  const at = src.indexOf(NEEDLE, markerAt);
  if (at === -1) refuse('no streamClaude call after the marker');
  // Exactly one call must follow the marker before the route's final `return c.json(`.
  const routeEnd = src.indexOf('return c.json({ userMessageId', markerAt);
  const between = src.slice(markerAt, routeEnd === -1 ? src.length : routeEnd);
  const count = between.split(NEEDLE).length - 1;
  if (count !== 1) refuse(`${count} streamClaude call(s) between the marker and the route's return, expected 1`);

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
  if (!enclosing) return { char: 'n/a', inSpan: false, line: src.slice(0, at).split('\n').length };
  const prefix = src.slice(enclosing[0] + 1, at).replace(/\s+$/, '');
  return { char: prefix.slice(-1), inSpan: true, line: src.slice(0, at).split('\n').length };
}

console.log(`U665PH BASELINE  subject=${BASELINE}`);
const out = [];
for (const shape of SHAPES) {
  if (shape.body) {
    const src = fs.readFileSync(SUBJECT, 'utf8');
    if (src.split(ANCHOR).length - 1 !== 1) refuse(`anchor matched ${src.split(ANCHOR).length - 1} time(s) for ${shape.key}`);
    fs.writeFileSync(SUBJECT, src.replace(ANCHOR, shape.body));
  }
  const m = measure();
  out.push({ key: shape.key, ...m });
  console.log(`U665PH ROW  ${shape.key.padEnd(10)} char=${JSON.stringify(m.char)} inSpan=${m.inSpan} line=${m.line}`);
  fs.writeFileSync(SUBJECT, ORIGINAL);
  if (hash(SUBJECT) !== BASELINE) refuse(`restore left ${hash(SUBJECT)}`);
}

const want = { CLEAN: '>', IF_GUARD: ')', IF_RETURN: 'n', ELSE: 'e', DO_WHILE: 'o', LABEL: ':', BARE: 'n/a' };
const agree = out.filter((r) => r.char === want[r.key]).length;
console.log('');
console.log(`U665PH VERDICT LINE  ${agree}/${out.length} cells match the registered prediction` +
  `  ${out.map((r) => `${r.key}=${JSON.stringify(r.char)}`).join(' ')}`);
console.log(`U665PH CLOSE  subject=${hash(SUBJECT)} baseline=${BASELINE}`);
