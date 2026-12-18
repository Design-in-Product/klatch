#!/usr/bin/env node
/**
 * unit-645 EXTRACTOR — committed before it runs.
 *
 * Writes `docs/research/lib/operand-zero-key.mjs` by SLICING the operand key out of the frozen
 * `unit-643/posthoc-1-the-operand-not-the-line.mjs`. Nothing of the key is typed here.
 *
 * WHY A GENERATOR AND NOT A HAND COPY. Theseus's §5a names the hazard precisely: "re-typing the key
 * while slicing the inputs is this lineage's own named hazard." A hand copy of 1,836 bytes of regex
 * is exactly that. So the three function spans, the `rx` arrow, the `ROOT` expression and
 * `DEPTH_CAP` are all cut from the frozen source with `scripts/lib/decl-body.mjs` — the repo's
 * already-gated declaration-body slicer, which `scripts/verify-decl-body-slicers.mjs` runs on every
 * commit in this tree. NO BRACE SLICER IS HAND-ROLLED HERE.
 *
 * WHAT IS AUTHORED RATHER THAN SLICED, declared so the arm can tell them apart:
 *   - the module's docblock
 *   - the two `import` lines (`readFileSync` from node:fs, `join` from node:path) — posthoc-1 also
 *     imports `basename`, which the key does not use
 *   - the `export` keyword prefixed to each sliced declaration
 * Everything else in the written file is bytes cut from the frozen cell.
 *
 * The arm then re-slices the WRITTEN file and compares, so a drift introduced after generation —
 * by an editor, by a later hand, by me — is visible rather than assumed away.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { declBodies } from '../../../scripts/lib/decl-body.mjs';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const SRC_REL = 'docs/research/unit-643theassertionsidehop-2026-12-18/posthoc-1-the-operand-not-the-line.mjs';
const OUT_REL = 'docs/research/lib/operand-zero-key.mjs';
const line = (s = '') => console.log(s);

const src = readFileSync(join(ROOT, SRC_REL), 'utf8');
const bodies = declBodies(src);

/** The whole `function NAME(...) { ... }` span, cut by the gated slicer. Refuses rather than guesses. */
function spanOf(name) {
  const d = bodies.find((b) => b.name === name);
  if (!d) throw new Error(`REFUSED: no declaration named ${name} in the frozen cell`);
  if (d.kind !== 'block') throw new Error(`REFUSED: ${name} is ${d.kind}, not a block — no span to cut`);
  return src.slice(d.headStart, d.bodyEnd + 1);
}

/** A single-line declaration, cut whole by its own text. Used only for forms `bodyOf` returns null for. */
function lineOf(re, what) {
  const m = src.match(re);
  if (!m) throw new Error(`REFUSED: ${what} not found in the frozen cell`);
  // DEFECT OF MINE, caught by the first run crashing rather than by reading it: the first version of
  // this guard built the counting regex as `re.flags.replace('m','') + 'g'`, which drops the very
  // flag that makes `^`/`$` mean line-start/line-end. The pattern then anchored to string start,
  // matched nothing, and `.length` threw on null — a uniqueness guard that crashed instead of
  // counting. Fixed by KEEPING `m` and ADDING `g`; committed before the extractor's first
  // successful run, so no artifact in this unit was produced by the broken version.
  const all = src.match(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'));
  if (!all || all.length !== 1) {
    throw new Error(`REFUSED: ${what} matches ${all ? all.length : 0} times, not once — an ambiguous cut is not a cut`);
  }
  return m[0];
}

const ROOT_LINE = lineOf(/^const ROOT = new URL\(.*$/m, "the ROOT expression");
const CAP_LINE = lineOf(/^const DEPTH_CAP = \d+;$/m, 'DEPTH_CAP');
const RX_LINE = lineOf(/^const rx = \(n\) =>.*$/m, 'the rx arrow (concise, so bodyOf returns null for it)');

const DOCBLOCK = `/**
 * THE OPERAND-LEVEL ZERO-ASSERTION KEY — side-effect-free, importable, graded elsewhere.
 *
 * Every declaration below the imports is SLICED VERBATIM from
 * \`${SRC_REL}\`
 * by \`${OUT_REL.replace('lib/operand-zero-key.mjs', '')}../unit-645theexportedkey-2026-12-18/extract-the-key.mjs\`.
 * DO NOT EDIT BY HAND. \`unit-645/arm-is-the-export-the-same-key.mjs\` re-slices both files and
 * reddens on any byte of difference.
 *
 * WHAT THIS KEY DOES. Given a source line and an identifier, \`assertsZeroOf\` answers: is THIS NAME
 * the thing asserted to be zero on this line — as the left operand of \`=== 0\` / \`== 0\`, as
 * \`.length === 0\`, as \`!n.length\`, or as the subject of \`must (be|return|NOT)\` / \`absent\` within
 * its own clause. It exists because a LINE-CONTAINMENT key cannot tell *the zero-assertion is about
 * this name* from *this name sits on a line asserting zero about something else* — a conjunctive
 * gate line fuses the two. \`derivedNames\` walks single-line \`const|let|var\` bindings to a depth cap
 * so the assertion may be found on a variable derived from the needle; \`classifyAt\` composes the two
 * and returns \`ABSENCE-CONTROL\` (something asserts the name zero) or \`NEGATIVE-CASE\` (nothing does).
 *
 * TWO VALUES, AND THE THIRD IT CANNOT RETURN — read this before quoting any figure from it.
 * A row whose value is an ADDRESS rather than a needle (\`const NEG_CELL_FILE = 'path/to/x.mjs'\`)
 * has its correct answer in NEITHER value, and this key returns \`NEGATIVE-CASE\` for it with nothing
 * in the output marking the difference. Theseus found that case in the corpus
 * (\`unit-520builtlabelreach-2026-11-25/arm-builtlabelreach.mjs:32\`, his unit-644 §5a row C) and
 * named it the general case: every census keyed on identifier spelling admits addresses, and only
 * reading the row separates them.
 *
 * ITS GATE IS TWO ROWS WIDE, and a blind widening is not available from this corpus — unit-644
 * enumerated 13 candidates in 863 research files, 10 already published with verdicts, and the 3
 * blind ones are 0 absence controls / 2 negative cases / 1 neither. So the published
 * ABSENCE-CONTROL 3 · NEGATIVE-CASE 10 split over the 13 is A READING, NOT A FIGURE.
 *
 * \`ROOT\` resolves the repo root the same way the frozen cell does; \`classifyAt\`'s \`rel\` is
 * repo-relative. \`docs/research/lib/\` sits at the same depth as a unit directory, which is gated in
 * \`unit-645/arm-is-the-export-the-same-key.mjs\` G1 rather than assumed.
 */`;

const AUTHORED_IMPORTS = `import { readFileSync } from 'node:fs';
import { join } from 'node:path';`;

const out = [
  DOCBLOCK,
  '',
  AUTHORED_IMPORTS,
  '',
  `export ${ROOT_LINE}`,
  `export ${CAP_LINE}`,
  '',
  `export ${RX_LINE}`,
  '',
  `export ${spanOf('assertsZeroOf')}`,
  '',
  `export ${spanOf('derivedNames')}`,
  '',
  `export ${spanOf('classifyAt')}`,
  '',
].join('\n');

mkdirSync(dirname(join(ROOT, OUT_REL)), { recursive: true });
writeFileSync(join(ROOT, OUT_REL), out, 'utf8');

line(`frozen cell:  ${SRC_REL}`);
line(`              ${src.length} B, ${bodies.length} declarations read by the gated slicer`);
line(`wrote:        ${OUT_REL}  ${out.length} B`);
line();
line('SLICED spans and their byte counts (nothing below was typed in this unit):');
for (const n of ['assertsZeroOf', 'derivedNames', 'classifyAt']) line(`  ${n.padEnd(14)} ${String(spanOf(n).length).padStart(5)} B  (function span, via declBodies)`);
for (const [n, s] of [['ROOT', ROOT_LINE], ['DEPTH_CAP', CAP_LINE], ['rx', RX_LINE]]) line(`  ${n.padEnd(14)} ${String(s.length).padStart(5)} B  (whole line, by its own text)`);
line();
line(`AUTHORED, not sliced: the docblock (${DOCBLOCK.length} B), the two imports (${AUTHORED_IMPORTS.length} B), and one`);
line('`export ` prefix per declaration. Declared in the extractor docblock before this ran.');
