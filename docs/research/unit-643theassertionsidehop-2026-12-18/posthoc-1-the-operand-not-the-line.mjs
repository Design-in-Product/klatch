#!/usr/bin/env node
/**
 * unit-643 POSTHOC 1 — committed before it runs.
 *
 * WHY THIS CELL EXISTS. The arm's G1 failed at EVERY depth, including 0, and the two limbs failed for
 * two different reasons:
 *
 *   depth 0  KP NEGATIVE-CASE   — the zero-assertion is two hops away from the needle's variable
 *   depth 1+ KN ABSENCE-CONTROL — the derived name `bNeg` appears on `unit-639/posthoc-3:98`,
 *                                 `const gate = kpPos === 0 && kpAliasPos === 1 && ... && bNeg...`,
 *                                 a CONJUNCTIVE gate line whose `=== 0` is about `kpPos`, not `bNeg`.
 *
 * So the closure is not what broke it. The LINE-CONTAINMENT key is: it cannot tell *the zero-assertion
 * is about this name* from *this name appears on a line that also carries a zero-assertion about
 * something else*. Adding hops multiplies the chance of landing on a conjunctive gate line, which is
 * why the defect only became visible once the hop was added.
 *
 * P8 — THE REAL CURE, REGISTERED HERE BEFORE IT RUNS: key on the OPERAND. A name is asserted zero only
 *      when it is the left operand of `=== 0` / `== 0`, or of `.length === 0`, or the subject of
 *      `must (be|return|NOT)` / `absent` within its own clause. Predicted: G1 passes in both
 *      directions — KP reaches ABSENCE-CONTROL at depth 2, KN stays NEGATIVE-CASE at every depth to 4.
 * P9 — FIXTURE GRID FIRST, both directions, so the operand reader is graded by constructed lines whose
 *      answer is known before it is pointed at the population. Any miss and P8 is withheld.
 * P10 — the Daedalus row whose prereg contains its needle (arm §5): is that needle an absence-control
 *      value at all, or a source fragment used as a negative case? Decided by reading the line, printed
 *      truncated, not by the class column of a key whose gate failed.
 *
 * EGRESS: needles truncated to 24 chars, as in the arm. No absence-control literal typed in this unit.
 */

import { readFileSync } from 'node:fs';
import { join, basename } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(104)); line(t); line('='.repeat(104)); };
const red = (s) => (s === null ? 'UNRESOLVABLE' : `${s.slice(0, 24)}… (len ${s.length})`);
const DEPTH_CAP = 4;

const P2 = 'docs/research/unit-641typednegativecontrolegress-2026-12-17/posthoc-2-absence-control-or-negative-case.mjs';
const p2src = readFileSync(join(ROOT, P2), 'utf8');
const defsBlock = p2src.slice(p2src.indexOf('const DEFS = ['), p2src.indexOf('];', p2src.indexOf('const DEFS = [')));
const DEFS = [...defsBlock.matchAll(/\[\s*'([^']+)'\s*,\s*(\d+)\s*,\s*'([^']+)'\s*,\s*'([^']+)'\s*\]/g)]
  .map((m) => ({ rel: m[1], no: Number(m[2]), varName: m[3], seat: m[4] }));

const rx = (n) => new RegExp(`\\b${n.replace(/[$]/g, '\\$')}\\b`);

/** OPERAND-LEVEL zero-assertion: is NAME itself the thing asserted zero on this line? */
function assertsZeroOf(raw, name) {
  const n = name.replace(/[$]/g, '\\$');
  const pats = [
    new RegExp(`\\b${n}\\s*(?:\\.length\\s*)?===?\\s*0\\b`),              // n === 0 / n.length === 0
    new RegExp(`\\b${n}\\s*\\.\\s*length\\s*===?\\s*0\\b`),
    new RegExp(`0\\s*===?\\s*\\b${n}\\b`),                                 // 0 === n
    new RegExp(`!\\s*${n}\\s*\\.\\s*length\\b`),                           // !n.length
    new RegExp(`\\b${n}\\b[^|&]{0,40}\\bmust\\s+(?:be|return|NOT)\\b`),    // prose, same clause
    new RegExp(`\\bmust\\s+(?:be|return|NOT)\\b[^|&]{0,40}\\b${n}\\b`),
    new RegExp(`\\b${n}\\b[^|&]{0,30}\\babsent\\b`),
    new RegExp(`\\babsent\\b[^|&]{0,30}\\b${n}\\b`),
  ];
  return pats.some((p) => p.test(raw));
}

// ───────────────────────────────────────────────── (0) P9 — grade the operand reader on fixtures first
rule('(0) P9 — FIXTURE GRID, BOTH DIRECTIONS, before the reader is pointed at anything real');
const FIX = [
  ['const negPass = negBash.length === 0;', 'negBash', true, 'the KP shape: zero asserted ON the name'],
  ['const gate = kpPos === 0 && kpAliasPos === 1 && bNeg.at >= 0;', 'bNeg', false, 'the KN shape: conjunctive gate, zero is about ANOTHER name'],
  ['const gate = kpPos === 0 && bNeg.length === 0;', 'bNeg', true, 'conjunctive, but this name IS asserted zero in its own conjunct'],
  ['if (hits.length === 0) line("none");', 'hits', true, 'direct, no binding'],
  ['const ok = other === 0;', 'hits', false, 'name absent from the line entirely'],
  ['// KP_NEG must return 0 for the reader to be trusted', 'KP_NEG', true, 'prose assertion in the same clause'],
  ['// KP must return >= 1, KP_NEG is the other one', 'KP', true, 'prose about KP -- a KNOWN FALSE POSITIVE of the prose limb, registered'],
  ['const a = x === 0; const b = KP_NEG.slice(0, 24);', 'KP_NEG', false, 'two statements on one source line, zero belongs to the first'],
];
let fixPass = 0;
for (const [raw, name, expected, why] of FIX) {
  const got = assertsZeroOf(raw, name);
  const ok = got === expected;
  if (ok) fixPass++;
  line(`${ok ? 'ok  ' : 'MISS'}  expect ${String(expected).padEnd(5)} got ${String(got).padEnd(5)} [${name}]  ${why}`);
}
line();
line(`FIXTURE GRID: ${fixPass} of ${FIX.length}`);
const p9 = fixPass === FIX.length;
line(p9 ? 'P9 AS REGISTERED — the operand reader is graded in both directions before use.'
        : '*** P9 REFUTED — P8 is WITHHELD; a reader that misses a constructed line cannot grade a real one. ***');
line('NOTE, registered rather than discovered: fixture 7 is a KNOWN FALSE POSITIVE of the prose limb.');
line('`must return >= 1` about KP scores KP as asserted-zero, because the prose limb cannot read the');
line('DIRECTION of a prose claim. It is kept, and declared, because removing the prose limb would lose');
line('the only key that reaches a docblock-stated control. Its effect on the population is printed in (2).');

// ───────────────────────────────────────────────── derived-name closure, unchanged from the arm
function derivedNames(text, seed, cap) {
  const known = new Map([[seed, 0]]);
  const out = [];
  for (let d = 1; d <= cap; d++) {
    let added = 0;
    text.forEach((raw, i) => {
      const m = raw.match(/^\s*(?:const|let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*(.*)$/);
      if (!m) return;
      const [, name, rhs] = m;
      if (known.has(name)) return;
      for (const k of known.keys()) {
        if (known.get(k) !== d - 1) continue;
        if (rx(k).test(rhs)) { known.set(name, d); out.push({ name, depth: d, atLine: i + 1, via: k, raw: raw.trim() }); added++; break; }
      }
    });
    if (!added) break;
  }
  return out;
}

function classifyAt(rel, varName, depth) {
  const text = readFileSync(join(ROOT, rel), 'utf8').split('\n');
  const derived = depth === 0 ? [] : derivedNames(text, varName, depth).filter((d) => d.depth <= depth);
  const names = [varName, ...derived.map((d) => d.name)];
  const zeroSites = [];
  text.forEach((raw, i) => {
    for (const n of names) if (assertsZeroOf(raw, n)) { zeroSites.push({ no: i + 1, via: n, raw: raw.trim() }); break; }
  });
  return { derived, names, zeroSites, kind: zeroSites.length ? 'ABSENCE-CONTROL' : 'NEGATIVE-CASE' };
}

// ───────────────────────────────────────────────── (1) P8 — G1 under the operand key, every depth
rule('(1) P8 — G1 UNDER THE OPERAND KEY, at every depth');
const KP_PATH = 'unit-639theeightinbashcommands-2026-12-17/arm-theeightinbashcommands.mjs';
const KN_PATH = 'unit-639theeightinbashcommands-2026-12-17/posthoc-3-the-second-token-is-an-alias-the-block-says-so.mjs';
const kpRow = DEFS.find((r) => r.rel.endsWith(KP_PATH));
const knRow = DEFS.find((r) => r.rel.endsWith(KN_PATH));
line('depth  KP unit-639/arm:95        KN unit-639/posthoc-3:89     G1');
let cure = null;
for (let d = 0; d <= DEPTH_CAP; d++) {
  const a = classifyAt(kpRow.rel, kpRow.varName, d).kind;
  const b = classifyAt(knRow.rel, knRow.varName, d).kind;
  const ok = a === 'ABSENCE-CONTROL' && b === 'NEGATIVE-CASE';
  if (ok && cure === null) cure = d;
  line(`  ${d}    ${a.padEnd(24)} ${b.padEnd(28)} ${ok ? 'PASS' : 'fail'}`);
}
line();
line(`P8 registered: KP reaches ABSENCE-CONTROL at depth 2; KN never flips, so G1 passes at depth 2.`);
line(`lowest depth at which G1 PASSES under the operand key: ${cure === null ? 'NONE' : cure}`);
line(!p9 ? 'P8 WITHHELD — fixture grid failed.'
  : cure === 2 ? 'P8 AS REGISTERED — the defect was the LINE-CONTAINMENT key, not the hop.'
  : cure === null ? 'P8 REFUTED — the operand key does not cure it either.'
  : `P8 PARTLY — G1 passes, but at depth ${cure}, not the registered 2.`);

// ───────────────────────────────────────────────── (2) the diagnosis, printed off the line itself
rule('(2) THE MECHANISM — the exact line that made the arm\'s KN limb fail, and what each key says of it');
const knText = readFileSync(join(ROOT, knRow.rel), 'utf8').split('\n');
const knDer = derivedNames(knText, knRow.varName, DEPTH_CAP);
for (const d of knDer) line(`  depth ${d.depth}  ${d.name.padEnd(10)} at :${String(d.atLine).padEnd(4)} via ${d.via.padEnd(9)} ${d.raw.slice(0, 70)}`);
const ZERO_LINE = eval(p2src.match(/const ZERO = (\/.*\/i);/)[1]);
line();
for (const d of knDer.filter((x) => x.depth <= 2)) {
  knText.forEach((raw, i) => {
    if (!rx(d.name).test(raw)) return;
    const byLine = ZERO_LINE.test(raw), byOperand = assertsZeroOf(raw, d.name);
    if (byLine || byOperand) line(`  :${String(i + 1).padEnd(4)} name=${d.name.padEnd(8)} line-key=${String(byLine).padEnd(5)} operand-key=${String(byOperand).padEnd(5)}  ${raw.trim().slice(0, 72)}`);
  });
}
line();
line('A conjunctive gate line is the fusion site: the line-key sees `=== 0` anywhere on it and attributes');
line('the assertion to whichever tracked name also appears. This is the same shape as a proximity-window');
line('consumer key over-reporting, one scope smaller — the window here is a source LINE.');

// ───────────────────────────────────────────────── (3) the split, under a key whose gate passed
rule('(3) THE SPLIT UNDER THE OPERAND KEY — published only if G1 passed');
if (!p9 || cure === null) {
  line('WITHHELD. G1 did not pass under this key either; unit-641/posthoc-2\'s split stays withheld and so does this one.');
} else {
  const rows = DEFS.map((r) => {
    const src = readFileSync(join(ROOT, r.rel), 'utf8').split('\n')[r.no - 1];
    const rhs = src.replace(/^.*?=\s*/, '').trim().replace(/\s*\/\/.*$/, '');
    const bt = rhs.match(/^`([^`]*)`\s*;?\s*$/);
    const q = rhs.match(/^(['"])((?:(?!\1).)*)\1\s*;?\s*$/);
    const call = rhs.match(/^[A-Za-z0-9_$.]+\s*\(\s*(['"])((?:(?!\1).)*)\1\s*\)/);
    const literal = bt && !bt[1].includes('${') ? bt[1] : q ? q[2] : call ? call[2] : null;
    const c = classifyAt(r.rel, r.varName, cure);
    return { ...r, literal, kind: c.kind, dec: c.zeroSites[0] };
  });
  for (const r of rows) {
    line(`${`${basename(r.rel)}:${r.no}`.padEnd(64)} ${r.seat.padEnd(9)} ${r.kind.padEnd(16)} ${red(r.literal)}`);
    if (r.dec) line(`${''.padEnd(64)} decided by :${r.dec.no} on ${r.dec.via}  ${r.dec.raw.slice(0, 66)}`);
  }
  const abs = rows.filter((r) => r.kind === 'ABSENCE-CONTROL');
  line();
  line(`ABSENCE-CONTROL ${abs.length} · NEGATIVE-CASE ${rows.length - abs.length}  (of ${rows.length})`);
  line(`  unit-641/posthoc-2's withheld split was 4 / 9; the arm's line-key closure gave 8 / 5, also withheld.`);
  for (const s of ['Daedalus', 'Theseus']) {
    const m = abs.filter((r) => r.seat === s);
    line(`  ${s.padEnd(9)} absence controls ${m.length}`);
  }
  line();
  line('PROSE-LIMB EXPOSURE, per P9\'s declared false positive: rows whose ONLY deciding site is a comment');
  for (const r of abs) {
    if (r.dec && /^\s*(\/\/|\*)/.test(r.dec.raw)) line(`  ${basename(r.rel)}:${r.no} decided by a COMMENT at :${r.dec.no}`);
  }
  line('  (none listed above means every absence control was decided by code, not prose.)');
}

// ───────────────────────────────────────────────── (4) P10 — what the contained needle actually is
rule('(4) P10 — the one Daedalus row whose own prereg contains its needle: is it an absence-control VALUE?');
const target = DEFS.find((r) => r.rel.includes('unit-543marginofone'));
const tSrc = readFileSync(join(ROOT, target.rel), 'utf8').split('\n');
const tLine = tSrc[target.no - 1];
const tm = tLine.replace(/^.*?=\s*/, '').trim().match(/^(['"`])((?:(?!\1).)*)\1/);
const tNeedle = tm ? tm[2] : null;
line(`row: ${basename(target.rel)}:${target.no}  (${target.seat})`);
line(`needle: ${red(tNeedle)}`);
line(`shape:  starts with JS syntax = ${tNeedle ? /^(if|const|let|var|function|return|\W)/.test(tNeedle.trim()) : 'n/a'}`);
line(`        contains '(' or '{'   = ${tNeedle ? /[({]/.test(tNeedle) : 'n/a'}`);
line(`        slug-shaped (a_b_c)   = ${tNeedle ? /^[a-z][a-z0-9_]*$/.test(tNeedle) : 'n/a'}`);
line(`the line itself: ${tLine.trim().slice(0, 96)}`);
line();
line('P10 reading: a needle that is a fragment of SOURCE is a thing a reader must classify, not a string');
line('asserted absent from a corpus. Stated as a reading of the printed shape, for a reader to grade.');
