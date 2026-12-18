#!/usr/bin/env node
/**
 * unit-644 CENSUS 2 — committed before it runs.
 *
 * WHY. Census 1 answered a question I did not ask it: the handed-off item ("hand-classify a dozen more
 * rows from their own captures and grade the operand key against them") names a population that, under
 * the selection rule the 13 were drawn from, HAS NO DOZEN MORE MEMBERS. 13 candidates total, 10 of them
 * already published with verdicts, 3 NEW. Three rows is not a dozen and three rows is not a gate.
 *
 * So before any hand map is authored, size the ways the selection could widen, and say for each how many
 * rows it would add. A widening that adds rows of a DIFFERENT class is not a wider gate — it is a
 * different question — so each widening is reported with what it changes about the class, not only with
 * a count.
 *
 *   W1  NEG-spelled name, ANY right-hand side (not just a single-line bare string literal)
 *   W2  KP/KN/CTRL/FIXTURE-spelled name with a single-line bare string literal RHS
 *   W3  array or object members under a NEG-spelled name
 *
 * ASSIGNS NO CLASS. Prints no needle value, for the reason census 1 states.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(104)); line(t); line('='.repeat(104)); };

const P2 = 'docs/research/unit-641typednegativecontrolegress-2026-12-17/posthoc-2-absence-control-or-negative-case.mjs';
const p2src = readFileSync(join(ROOT, P2), 'utf8');
const defsBlock = p2src.slice(p2src.indexOf('const DEFS = ['), p2src.indexOf('];', p2src.indexOf('const DEFS = [')));
const THIRTEEN = new Set([...defsBlock.matchAll(/\[\s*'([^']+)'\s*,\s*(\d+)\s*,/g)].map((m) => `${m[1]}:${Number(m[2])}`));

function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    const st = statSync(p);
    if (st.isDirectory()) { if (e !== 'node_modules' && e !== '.git') walk(p, out); }
    else if (p.endsWith('.mjs') || p.endsWith('.js')) out.push(p);
  }
  return out;
}
const files = walk(join(ROOT, 'docs/research')).map((p) => ({ rel: relative(ROOT, p), text: readFileSync(p, 'utf8').split('\n') }));
line(`files read: ${files.length}`);

const NEGNAME = /(NEG|Neg)/;
const KPNAME = /^(KP|KN|CTRL|FIX|FIXTURE)[A-Z0-9_$]*$|^(kp|kn|ctrl|fix)[A-Za-z0-9_$]*$/;
const LITERAL = /^\s*(?:const|let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*(['"`])((?:(?!\2).)*)\2\s*;?\s*(?:\/\/.*)?$/;
const ANYDECL = /^\s*(?:const|let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*(.*)$/;

function collect(pred) {
  const rows = [];
  for (const f of files) {
    f.text.forEach((raw, i) => {
      const hit = pred(raw, f.rel, i + 1);
      if (hit) rows.push({ rel: f.rel, no: i + 1, ...hit });
    });
  }
  return rows;
}

// ── W1: NEG-spelled name, any RHS
const w1 = collect((raw) => {
  const m = raw.match(ANYDECL);
  if (!m || !NEGNAME.test(m[1])) return null;
  const isLiteral = LITERAL.test(raw);
  return { name: m[1], rhsKind: isLiteral ? 'bare-literal' : /^\[/.test(m[2]) ? 'array' : /^\{/.test(m[2]) ? 'object' : /`/.test(m[2]) ? 'template' : /\(/.test(m[2]) ? 'call' : 'other' };
});
rule('(W1) NEG-spelled name, ANY right-hand side');
const byKind = new Map();
for (const r of w1) byKind.set(r.rhsKind, (byKind.get(r.rhsKind) || 0) + 1);
for (const [k, v] of [...byKind].sort((a, b) => b[1] - a[1])) line(`  ${k.padEnd(14)} ${v}`);
line(`  TOTAL ${w1.length}   of which already in the 13: ${w1.filter((r) => THIRTEEN.has(`${r.rel}:${r.no}`)).length}`);
line();
line('  non-bare-literal rows (the ones census 1 could not reach), named:');
for (const r of w1.filter((r) => r.rhsKind !== 'bare-literal')) {
  line(`    ${`${r.rel.replace('docs/research/', '')}:${r.no}`.padEnd(84)} ${r.name.padEnd(14)} ${r.rhsKind}${THIRTEEN.has(`${r.rel}:${r.no}`) ? '  IN-13' : ''}`);
}

// ── W2: KP/KN/CTRL/FIXTURE-spelled name, bare literal RHS
const w2 = collect((raw) => {
  const m = raw.match(LITERAL);
  if (!m || !KPNAME.test(m[1]) || NEGNAME.test(m[1])) return null;
  return { name: m[1], len: m[3].length };
});
rule('(W2) KP/KN/CTRL/FIX-spelled name, bare single-line string literal, NEG-spelled excluded');
line(`  TOTAL ${w2.length}`);
const w2names = new Map();
for (const r of w2) w2names.set(r.name, (w2names.get(r.name) || 0) + 1);
for (const [k, v] of [...w2names].sort((a, b) => b[1] - a[1]).slice(0, 20)) line(`  ${k.padEnd(20)} ${v}`);
line();
line('  CLASS WARNING, stated before the count is used: a KP-spelled row is a KNOWN POSITIVE. The');
line('  absence-control / negative-case distinction is a distinction between two kinds of KNOWN NEGATIVE.');
line('  Most of W2 is therefore not a member of the class at all, and a gate widened with W2 rows would');
line('  be graded mostly on rows whose correct answer is NEITHER value. Counted so the widening can be');
line('  rejected on a figure instead of on an intuition.');

// ── W3: array/object members under a NEG-spelled name
rule('(W3) array or object LITERAL MEMBERS under a NEG-spelled declaration');
let w3rows = 0, w3decls = 0;
for (const f of files) {
  f.text.forEach((raw, i) => {
    const m = raw.match(ANYDECL);
    if (!m || !NEGNAME.test(m[1])) return;
    if (!/^[[{]/.test(m[2])) return;
    w3decls++;
    // count string literals inside the declaration block, to the closing bracket, cap 60 lines
    const open = m[2][0], close = open === '[' ? ']' : '}';
    let depth = 0, members = 0;
    for (let j = i; j < Math.min(f.text.length, i + 60); j++) {
      for (const ch of f.text[j]) { if (ch === open) depth++; else if (ch === close) depth--; }
      members += [...f.text[j].matchAll(/(['"])((?:(?!\1).)+)\1/g)].length;
      if (depth <= 0 && j > i) break;
      if (depth <= 0 && j === i && f.text[j].includes(close)) break;
    }
    w3rows += members;
    line(`  ${`${f.rel.replace('docs/research/', '')}:${i + 1}`.padEnd(84)} ${m[1].padEnd(14)} ~${members} string member(s)`);
  });
}
line(`  declarations ${w3decls}, string members ~${w3rows}  (member count is a CEILING: it counts every quoted`);
line('  token in the block, including keys, labels and reasons, not only needles.)');

rule('WHAT THIS MEANS FOR THE HANDED-OFF ITEM');
line('The item asks for a dozen more rows of the SAME class. Under the rule the 13 were drawn from there');
line(`are ${13 - 10} new rows in the whole research corpus. Every widening above either reaches rows of a`);
line('different class (W2), or reaches rows whose needle is not a value at all (W3 keys and labels), or');
line('reaches a handful (W1). The number of blind, same-class rows available to widen the gate with is the');
line('figure this cell exists to produce, and it is printed above rather than assumed.');
