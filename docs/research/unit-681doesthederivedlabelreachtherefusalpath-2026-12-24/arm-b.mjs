#!/usr/bin/env node
/**
 * unit-681 arm B — POST-HOC. Labelled so in this docblock, at the site, before its first run.
 *
 * This is NOT a re-grade of P1. P1 is a MISS as registered and stays one: `arm.mjs` required
 * `console.(log|error)(` and a depth word on the SAME source line, and the five derived sites sit on
 * CONTINUATION lines of multi-line calls (`:508` is a template literal whose `console.log(` is on
 * `:507`; `:519`, `:526` and `:527` likewise). So the arm read `derived 0` where the subject has 5,
 * and the defect is the reader's, not the subject's. That is this repo's own "single-token reader is
 * green on its own slice" class, and the honest form is a second instrument with its own label rather
 * than a quiet edit to the first.
 *
 * What arm B measures: the same census over *whole* `console.*` calls, assembled by paren balance
 * instead of by line. It reports the three figures PREREG §1 P1 registered. If they reproduce, the
 * registered figures were right and only the arm was wrong — which is a different claim from P1
 * HITting, and is reported as that.
 *
 * Seat: Theseus. Fire: 2026-12-24 WORK. Committed before its first run, `node --check` clean.
 * Reads only: no plants, no writes outside this unit's `captures/`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const unitDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(unitDir, '..', '..', '..');
const capturesDir = path.join(unitDir, 'captures');
const GATE = path.join(repoRoot, 'scripts', 'verify-harness-typecheck.mjs');

const out = [];
const say = (s) => {
  out.push(s);
  console.log(s);
};

const src = fs.readFileSync(GATE, 'utf8');
const lines = src.split('\n');
const COMMENTish = /^\s*(?:\*|\/\/|\/\*)/;
const DEPTH_WORD = /depth[-  ]?(?:≤|<=)?\s?(?:0|1|2\+)/i;

/** Assemble whole `console.*` calls by paren balance, so a continuation line is part of its call. */
const calls = [];
for (let i = 0; i < lines.length; i += 1) {
  if (COMMENTish.test(lines[i])) continue;
  if (!/console\.(log|error)\(/.test(lines[i])) continue;
  let depth = 0;
  let text = '';
  let j = i;
  const memberLines = [];
  do {
    const l = lines[j];
    memberLines.push(j + 1);
    text += `${l}\n`;
    for (const ch of l) {
      if (ch === '(') depth += 1;
      else if (ch === ')') depth -= 1;
    }
    j += 1;
  } while (depth > 0 && j < lines.length);
  calls.push({ start: i + 1, end: j, lines: memberLines, text });
  i = j - 1;
}
say(`whole console.* calls assembled: ${calls.length}`);

/** Per-LINE attribution inside a call, so the figures are comparable with PREREG §1's line numbers. */
const derivedOccurrences = [];
const hardcodedLines = [];
for (const call of calls) {
  for (const ln of call.lines) {
    const line = lines[ln - 1];
    const n = (line.match(/SHALLOW_LABEL/g) || []).length;
    for (let k = 0; k < n; k += 1) derivedOccurrences.push(ln);
    if (DEPTH_WORD.test(line.replace(/SHALLOW_LABEL/g, '').replace(/^\s*\/\/.*$/, ''))) {
      hardcodedLines.push(ln);
    }
  }
}

/** Bucket resolution, identical rule to arm.mjs, plus the partition table read off source. */
const partition = {};
for (let i = 0; i < lines.length; i += 1) {
  const m = lines[i].match(/^\s*\[(.+?), (\w+)\],\s*$/);
  if (m) partition[m[2]] = m[1];
}
function bucketOf(lineNo) {
  const inline = lines[lineNo - 1].match(/for \(const f of (\w+)\)/);
  if (inline) return inline[1];
  for (let i = lineNo - 2; i >= 0 && i > lineNo - 40; i -= 1) {
    const m = lines[i].match(/^if \((\w+)\.length\) \{/);
    if (m) return m[1];
    const m2 = lines[i].match(/for \(const f of (\w+)\)/);
    if (m2) return m2[1];
  }
  return null;
}

say('');
say('--- derived sites (every SHALLOW_LABEL occurrence inside a console.* call) ---');
for (const ln of derivedOccurrences) say(`  :${ln}  ${lines[ln - 1].trim().slice(0, 110)}`);

say('');
say('--- hardcoded depth-word lines inside a console.* call, with the bucket each is gated on ---');
const hardcodedRows = hardcodedLines.map((ln) => {
  const bucket = bucketOf(ln);
  const cond = bucket ? partition[bucket] : null;
  return { ln, bucket, cond, shallowGated: Boolean(cond && cond.includes('!deep')) };
});
for (const r of hardcodedRows) {
  say(`  :${r.ln}  bucket ${r.bucket ?? '(none)'} · cond ${r.cond ?? '(not a partition bucket)'} · !deep-gated ${r.shallowGated}`);
}

const shallowHard = hardcodedRows.filter((r) => r.shallowGated).map((r) => r.ln);
say('');
say(`derived occurrences: ${derivedOccurrences.length} at ${JSON.stringify(derivedOccurrences)}`);
say(`hardcoded AND !deep-gated: ${shallowHard.length} at ${JSON.stringify(shallowHard)}`);
say(`total printed depth words reached by a !deep bucket: ${derivedOccurrences.length + shallowHard.length}`);
say('');
say(
  `PREREG §1 P1 registered 5 / 2 / 7 at [508,508,519,526,527] and [605,606]. Reproduced here: ` +
    `${derivedOccurrences.length} / ${shallowHard.length} / ${derivedOccurrences.length + shallowHard.length}. ` +
    `P1 remains a MISS as registered — arm.mjs's predicate is what was graded and it read derived 0.`,
);

fs.writeFileSync(path.join(capturesDir, 'arm-b-label-census-posthoc.out'), `${out.join('\n')}\n`);
