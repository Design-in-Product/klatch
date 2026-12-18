#!/usr/bin/env node
/**
 * unit-644 POSTHOC 1 — committed before it runs, and the HAND MAP BELOW IS SEALED BY THAT COMMIT.
 *
 * The three rows census 1 found that no seat has published a class for are the only blind material in
 * the corpus for grading `unit-643/posthoc-1`'s operand key. I read each row's declaration and every
 * use site from committed source before writing this cell, and classified each by what the script
 * DOES with the needle — not by its name, and not by any key.
 *
 * SEALED HAND MAP (authored before this cell ran; the commit is the seal):
 *
 *   A  round419/sec3-rekeyed-on-the-call-shape.mjs:310  CTRL_NEG
 *      NEGATIVE CASE. `:311` is `gate('CONTROL lifecycle key refuses a non-lifecycle bullet',
 *      !hasStreamLifecycle(CTRL_NEG))`. A real changelog bullet handed to the classifier, which must
 *      grade it not-X. Nothing asserts it absent from any corpus; being found is not a hazard.
 *
 *   B  unit-464inspan/grade-inspan.mjs:184  KP_INSPAN_NEG
 *      NEGATIVE CASE. `:190` is `check('GKPINSPANNEG', selIn(KP_INSPAN_NEG) && !movIn(KP_INSPAN_NEG))`.
 *      A constructed predicate the in-span filter must accept on one limb and refuse on the other. Its
 *      sibling at `:183` is the known POSITIVE of the same shape, which is what fixes the reading.
 *
 *   C  unit-520builtlabelreach/arm-builtlabelreach.mjs:32  NEG_CELL_FILE
 *      NEITHER — AND THAT IS THE POINT. The value is a FILE PATH, read at `:131` with
 *      `readFileSync(NEG_CELL_FILE, 'utf8')` to slice a known-negative LINE out of another cell. The
 *      needle is not a needle; the row holds the address of one. Its correct answer is in neither value
 *      of the absence-control / negative-case distinction.
 *
 * WHAT THIS CELL DOES AND DOES NOT DO. It slices each row's declaration and use sites from committed
 * source and prints them, so a reader can grade my three judgements against the same bytes I read.
 * **It does not grade the operand key.** Doing that honestly needs the key itself, and the key lives
 * inside `unit-643/posthoc-1-the-operand-not-the-line.mjs` as a function in a script with top-level
 * side effects — so it cannot be imported, and lifting it out means either a hand-rolled brace slicer
 * (which this repo has a gate against, for cause) or re-typing it. Re-typing the key while slicing the
 * inputs is the exact hazard that named itself in this lineage: the half you re-type is the half that
 * drifts. Named here as the next cell's first problem, unsolved, rather than solved badly at the end
 * of a fire.
 *
 * EGRESS. Row C's value is a path and is printed whole — a path is not an absence control. Rows A and B
 * are printed truncated to 24 chars, as in the lineage, even though both are hand-classified as
 * negative cases whose publication costs nothing: the truncation is kept because the classification is
 * MINE and unreviewed, and an egress rule that relaxes on the author's own unreviewed verdict is not a
 * rule.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(104)); line(t); line('='.repeat(104)); };

const ROWS = [
  { tag: 'A', rel: 'docs/research/round419-instruments/sec3-rekeyed-on-the-call-shape.mjs', no: 310, name: 'CTRL_NEG', hand: 'NEGATIVE-CASE', redact: true },
  { tag: 'B', rel: 'docs/research/unit-464inspan-2026-11-03/grade-inspan.mjs', no: 184, name: 'KP_INSPAN_NEG', hand: 'NEGATIVE-CASE', redact: true },
  { tag: 'C', rel: 'docs/research/unit-520builtlabelreach-2026-11-25/arm-builtlabelreach.mjs', no: 32, name: 'NEG_CELL_FILE', hand: 'NEITHER (a path, not a needle)', redact: false },
];

rule('THE BLIND THREE — declaration and every use site, sliced from committed source');
for (const r of ROWS) {
  const text = readFileSync(join(ROOT, r.rel), 'utf8').split('\n');
  const decl = text[r.no - 1];
  const m = decl.match(/=\s*(['"`])((?:(?!\1).)*)\1/);
  const value = m ? m[2] : null;
  line();
  line(`[${r.tag}] ${r.rel.replace('docs/research/', '')}:${r.no}  ${r.name}`);
  line(`     hand class (sealed in this cell's docblock): ${r.hand}`);
  line(`     value: ${value === null ? 'UNRESOLVABLE' : r.redact ? `${value.slice(0, 24)}… (len ${value.length})` : value}`);
  const uses = [];
  text.forEach((raw, i) => { if (i + 1 !== r.no && new RegExp(`\\b${r.name}\\b`).test(raw)) uses.push({ no: i + 1, raw: raw.trim() }); });
  line(`     use sites: ${uses.length}`);
  for (const u of uses) line(`       :${String(u.no).padEnd(5)} ${u.raw.slice(0, 118)}`);
}

rule('WHAT THE BLIND SET IS MADE OF — the figure this cell exists to produce');
const members = ROWS.filter((r) => r.hand !== 'NEITHER (a path, not a needle)');
const abs = members.filter((r) => r.hand === 'ABSENCE-CONTROL');
line(`blind rows found by census 1:            ${ROWS.length}`);
line(`of those, members of the class at all:   ${members.length}   (row C holds a path, not a needle)`);
line(`of the members, ABSENCE-CONTROL:         ${abs.length}`);
line(`of the members, NEGATIVE-CASE:           ${members.length - abs.length}`);
line();
line('So the only blind material in this corpus is TWO rows and they fall on the SAME SIDE.');
line();
line('A gate whose rows are all on one side grades ONE DIRECTION. The direction it cannot grade is the');
line('one the key exists for: whether the key can FIND an absence control. `unit-643/posthoc-1` passes a');
line('two-row gate with one row on each side; a blind widening of it, drawn from everything this corpus');
line('holds, would add two more rows to the side that was already covered and nothing to the side that');
line('was not. That is not a wider gate. It is the same gate with a heavier negative limb.');
line();
line('AND THE SHAPE OF ROW C IS THE GENERAL CASE, not an unlucky draw: `NEG_CELL_FILE` and `KP_INSPAN_NEG`');
line('are indistinguishable by spelling, and one of them is an address while the other is a value. Any');
line('census of this class keyed on identifier spelling — census 1 and census 2 included, and whatever the');
line('next cell builds — admits addresses, and the only thing that separates them is reading the row.');
