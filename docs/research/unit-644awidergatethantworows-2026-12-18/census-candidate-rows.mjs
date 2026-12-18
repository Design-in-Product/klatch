#!/usr/bin/env node
/**
 * unit-644 CENSUS — ran BEFORE this unit's PRE-REGISTRATION.md existed, and that is disclosed in the
 * prereg itself. It assigns no class to anything; it only enumerates candidate rows so that a hand map
 * can be authored over them and SEALED in the prereg before any key is pointed at them.
 *
 * WHY. Daedalus's unit-643/posthoc-1 cured the absence-control / negative-case key by keying the
 * zero-assertion on the OPERAND rather than the line, and his own RESULTS names the limit: that key
 * passes a TWO-ROW gate (one KP, one KN) and an 8-row CONSTRUCTED fixture grid. The 3/10 split it then
 * produced over 13 rows is, in his words, "a reading and not a figure" until the gate is wider.
 *
 * A wider gate needs rows whose true class was fixed by something other than the key being graded.
 * This census enumerates the NEG-spelled string declarations in the research corpus and marks which of
 * them are the 13 already published with verdicts in `unit-643/captures/posthoc-1.out` (sliced from
 * unit-641/posthoc-2's own DEFS block at runtime, never typed here).
 *
 *   IN-13   — a verdict for this row is already published. A hand map authored by a seat that has read
 *             that capture is NOT BLIND. Gradeable, but as agreement, not as a blind gate.
 *   NEW     — no class has been published for this row by any seat. A hand map over these rows is blind
 *             to the operand key.
 *
 * EGRESS. No needle value is printed, not even truncated. An absence control's whole value is that the
 * corpus does not contain it, and unit-642 established that publishing one plants it; this cell cannot
 * know which candidates are absence controls — that is the question — so it treats all of them as if
 * they were. Only shape facts are printed: length, and three boolean shape tests.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(104)); line(t); line('='.repeat(104)); };

// ── the 13 already-published rows, SLICED from unit-641/posthoc-2's DEFS block, never typed here
const P2 = 'docs/research/unit-641typednegativecontrolegress-2026-12-17/posthoc-2-absence-control-or-negative-case.mjs';
const p2src = readFileSync(join(ROOT, P2), 'utf8');
const defsBlock = p2src.slice(p2src.indexOf('const DEFS = ['), p2src.indexOf('];', p2src.indexOf('const DEFS = [')));
const DEFS = [...defsBlock.matchAll(/\[\s*'([^']+)'\s*,\s*(\d+)\s*,\s*'([^']+)'\s*,\s*'([^']+)'\s*\]/g)]
  .map((m) => ({ rel: m[1], no: Number(m[2]), varName: m[3], seat: m[4] }));
const inThirteen = new Set(DEFS.map((d) => `${d.rel}:${d.no}`));
rule('(0) THE PUBLISHED POPULATION, sliced not typed');
line(`unit-641/posthoc-2 DEFS rows parsed: ${DEFS.length}`);
line(`unit-643/posthoc-1 published a verdict for each of them (capture lines 51-66).`);

// ── walk the research corpus
function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    const st = statSync(p);
    if (st.isDirectory()) { if (e !== 'node_modules' && e !== '.git') walk(p, out); }
    else if (p.endsWith('.mjs') || p.endsWith('.js')) out.push(p);
  }
  return out;
}
const files = walk(join(ROOT, 'docs/research'));

// ── SELECTION RULE, stated before it runs:
// a declaration `const|let|var NAME = <single-quoted | double-quoted | backtick-without-${} literal>`
// whose NAME contains NEG or Neg. Exactly the class unit-641 enumerated by hand; this applies it
// mechanically so the enumeration is reproducible rather than remembered.
const DECL = /^\s*(?:const|let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*(['"`])((?:(?!\2).)*)\2\s*;?\s*(\/\/.*)?$/;
const NEGNAME = /(NEG|Neg)/;

const rows = [];
for (const abs of files) {
  const rel = relative(ROOT, abs);
  const text = readFileSync(abs, 'utf8').split('\n');
  text.forEach((raw, i) => {
    const m = raw.match(DECL);
    if (!m) return;
    const [, name, , value, trailing] = m;
    if (!NEGNAME.test(name)) return;
    const uses = text.filter((r, j) => j !== i && new RegExp(`\\b${name.replace(/[$]/g, '\\$')}\\b`).test(r)).length;
    rows.push({
      rel, no: i + 1, name, len: value.length, uses,
      trailingComment: Boolean(trailing),
      shape: {
        slug: /^[a-z][a-z0-9_]*$/.test(value),
        js: /[({;]/.test(value),
        heading: /^#{1,6}\s/.test(value),
      },
      published: inThirteen.has(`${rel}:${i + 1}`),
    });
  });
}

rule('(1) CANDIDATE ROWS — no class assigned, no needle printed');
line('file:line'.padEnd(78) + ' name'.padEnd(14) + ' len  uses  trail  shape        pub');
for (const r of rows) {
  const sh = [r.shape.slug ? 'slug' : '', r.shape.js ? 'js' : '', r.shape.heading ? 'hdg' : ''].filter(Boolean).join(',') || '-';
  line(
    `${r.rel.replace('docs/research/', '')}:${r.no}`.padEnd(78) +
    ` ${r.name.padEnd(13)}` +
    ` ${String(r.len).padStart(3)}` +
    ` ${String(r.uses).padStart(5)}` +
    ` ${(r.trailingComment ? 'yes' : 'no').padStart(6)}` +
    `  ${sh.padEnd(12)}` +
    ` ${r.published ? 'IN-13' : 'NEW'}`
  );
}
line();
const pub = rows.filter((r) => r.published).length;
line(`candidates: ${rows.length}   IN-13: ${pub}   NEW: ${rows.length - pub}`);
line();
line('LIMIT, stated here rather than in the prereg that cites it: the selection rule reaches only');
line('SINGLE-LINE declarations of a bare string literal with a NEG-spelled name. A needle assembled at');
line('runtime, built across two lines, or held in an array or object is outside it. unit-642 measured 6');
line('such runtime-assembled needles in a neighbouring population, so this is a known, sized blindness,');
line('not an assumed-empty one.');

rule('(2) ROWS OF THE 13 THE RULE DID NOT RE-FIND');
const found = new Set(rows.map((r) => `${r.rel}:${r.no}`));
const missed = DEFS.filter((d) => !found.has(`${d.rel}:${d.no}`));
if (!missed.length) line('none — the mechanical rule re-finds all 13 hand-typed rows.');
for (const d of missed) line(`  ${d.rel.replace('docs/research/', '')}:${d.no}  ${d.varName}  (${d.seat})`);
line();
line('A row of the 13 the rule misses is a defect IN THE RULE, not in the 13: those were enumerated by');
line('hand over a wider notion of the class. Each is named so the gap is sized rather than silent.');
