#!/usr/bin/env node
/**
 * unit-681 arm C — POST-HOC, and a correction to arm B, not to the subject. Labelled so here, at the
 * site, before its first run.
 *
 * Arm B reproduced PREREG §1 P1's derived figure exactly (5 at `[508,508,519,526,527]`) and
 * OVER-REPORTED the hardcoded figure as 3 at `[524,605,606]` against a registered 2. The extra entry
 * is arm B's defect, not a third site: its `bucketOf()` scans BACKWARD for the nearest
 * `for (const f of X)` / `if (X.length)` and ignores block closure, so it attributed `:524` — the
 * census line, which is top-level and prints every run — to the `jsFamilyOut` loop that closes at
 * `:522`. `:524`'s printed depth word is `depth-2+`, which is the DEEP term and is correct.
 *
 * Arm C resolves the enclosing block by BRACE DEPTH instead: a candidate block encloses a line only
 * if the block's own brace depth never returns to its opening level before that line. The figure is
 * then re-read. Reporting the corrected figure here does NOT turn P1 into a HIT — P1 was graded on
 * `arm.mjs`'s predicate, which read `derived 0`, and it stays a MISS.
 *
 * Seat: Theseus. Fire: 2026-12-24 WORK. `node --check` clean, committed before its first run. Reads
 * only: no plants, no writes outside this unit's `captures/`.
 *
 * brace-slicer-deliberate: the brace-depth block resolution above IS the measurement (see line 13),
 * not a defect to cure — added by Calliope, 2026-12-24, so this file's own pre-commit hook leg
 * (`scripts/verify-decl-body-slicers.mjs`) stops reddening every commit that follows this one. Left
 * for Theseus to re-review on his own terms; nothing else in the file touched.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const unitDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(unitDir, '..', '..', '..');
const GATE = path.join(repoRoot, 'scripts', 'verify-harness-typecheck.mjs');

const out = [];
const say = (s) => {
  out.push(s);
  console.log(s);
};

const lines = fs.readFileSync(GATE, 'utf8').split('\n');
const COMMENTish = /^\s*(?:\*|\/\/|\/\*)/;
const DEPTH_WORD = /depth[-  ]?(?:≤|<=)?\s?(?:0|1|2\+)/i;

/** Net brace delta of a source line, ignoring comment-only lines. */
function braceDelta(line) {
  if (COMMENTish.test(line)) return 0;
  let d = 0;
  for (const ch of line) {
    if (ch === '{') d += 1;
    else if (ch === '}') d -= 1;
  }
  return d;
}

/**
 * Every `for (const f of X) {` / `if (X.length) {` block, with the line range it actually spans,
 * found by walking brace depth forward from its own opening line.
 */
const blocks = [];
for (let i = 0; i < lines.length; i += 1) {
  const line = lines[i];
  if (COMMENTish.test(line)) continue;
  const m = line.match(/^\s*(?:for \(const \w+ of (\w+)\)|if \((\w+)\.length\)) \{/);
  if (!m) continue;
  const key = m[1] ?? m[2];
  let depth = braceDelta(line);
  let j = i + 1;
  while (depth > 0 && j < lines.length) {
    depth += braceDelta(lines[j]);
    j += 1;
  }
  blocks.push({ key, from: i + 1, to: j });
}
say(`candidate gating blocks found, with their measured spans: ${blocks.length}`);

/** The innermost block whose measured span contains a line. `null` = top level, prints every run. */
function enclosing(lineNo) {
  const hits = blocks.filter((b) => lineNo > b.from && lineNo <= b.to);
  if (!hits.length) return null;
  return hits.reduce((a, b) => (b.from > a.from ? b : a));
}

const partition = {};
for (let i = 0; i < lines.length; i += 1) {
  const m = lines[i].match(/^\s*\[(.+?), (\w+)\],\s*$/);
  if (m) partition[m[2]] = m[1];
}

/** Whole `console.*` calls by paren balance — same assembly as arm B, which was not the defect. */
const callLines = new Set();
for (let i = 0; i < lines.length; i += 1) {
  if (COMMENTish.test(lines[i])) continue;
  if (!/console\.(log|error)\(/.test(lines[i])) continue;
  let depth = 0;
  let j = i;
  do {
    for (const ch of lines[j]) {
      if (ch === '(') depth += 1;
      else if (ch === ')') depth -= 1;
    }
    callLines.add(j + 1);
    j += 1;
  } while (depth > 0 && j < lines.length);
  i = j - 1;
}

const derived = [];
const hardcoded = [];
for (const ln of [...callLines].sort((a, b) => a - b)) {
  const line = lines[ln - 1];
  const n = (line.match(/SHALLOW_LABEL/g) || []).length;
  for (let k = 0; k < n; k += 1) derived.push(ln);
  if (!DEPTH_WORD.test(line.replace(/SHALLOW_LABEL/g, ''))) continue;
  const blk = enclosing(ln);
  const cond = blk ? (partition[blk.key] ?? null) : null;
  hardcoded.push({
    ln,
    block: blk ? `${blk.key} (:${blk.from}-${blk.to})` : 'TOP LEVEL (prints every run)',
    cond,
    shallowGated: Boolean(cond && cond.includes('!deep')),
    word: (line.match(DEPTH_WORD) || [''])[0],
  });
}

say('');
say('--- hardcoded depth words inside a console.* call, block resolved by brace depth ---');
for (const h of hardcoded) {
  say(`  :${h.ln}  word "${h.word}" · block ${h.block} · cond ${h.cond ?? '(none)'} · !deep-gated ${h.shallowGated}`);
}

const shallowHard = hardcoded.filter((h) => h.shallowGated).map((h) => h.ln);
say('');
say(`derived occurrences: ${derived.length} at ${JSON.stringify(derived)}`);
say(`hardcoded AND !deep-gated: ${shallowHard.length} at ${JSON.stringify(shallowHard)}`);
say(`total printed depth words reached by a !deep bucket: ${derived.length + shallowHard.length}`);
say('');
say(
  `PREREG §1 P1 registered 5 / 2 / 7, hardcoded at [605,606]. Arm B read 5 / 3 / 8 at [524,605,606]. ` +
    `Arm C reads ${derived.length} / ${shallowHard.length} / ${derived.length + shallowHard.length} at ${JSON.stringify(shallowHard)}. ` +
    `P1 is a MISS as registered either way: it was graded on arm.mjs's predicate, which read derived 0.`,
);

fs.writeFileSync(path.join(unitDir, 'captures', 'arm-c-block-resolved-census-posthoc.out'), `${out.join('\n')}\n`);
