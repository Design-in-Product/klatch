#!/usr/bin/env node
/**
 * unit-643 ARM — committed before it runs.
 *
 * Two registered questions, per PRE-REGISTRATION.md (committed alone, before this file existed):
 *
 *   Q1  Does a transitive derived-binding closure cure `unit-641/posthoc-2`'s ABSENCE-CONTROL /
 *       NEGATIVE-CASE key, at what depth, and at what cost in admitted lines?
 *   Q2  Does the pre-registration egress moment Theseus's §1 names have members in THIS seat's corpus?
 *
 * EGRESS DISCIPLINE: every needle is sliced from committed source at runtime; every needle printed is
 * truncated to 24 chars. No absence-control literal is typed anywhere in this unit, including its
 * pre-registration. `brace-slicer-deliberate:` not needed — no body slicing here.
 *
 * WHAT IS SLICED RATHER THAN TYPED: the 13-row population is read out of
 * `unit-641/posthoc-2-absence-control-or-negative-case.mjs`'s own `DEFS` array (its source, parsed),
 * gated against the `(of 13)` its committed capture prints. The needles themselves are sliced from the
 * cited source line. The only things typed here are the two gate rows' PATHS, which are the two rows
 * whose class I can name from their own captures.
 */

import { readFileSync, existsSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(104)); line(t); line('='.repeat(104)); };
const red = (s) => (s === null ? 'UNRESOLVABLE' : `${s.slice(0, 24)}… (len ${s.length})`);

const P2 = 'docs/research/unit-641typednegativecontrolegress-2026-12-17/posthoc-2-absence-control-or-negative-case.mjs';
const P2CAP = 'docs/research/unit-641typednegativecontrolegress-2026-12-17/captures/posthoc-2.out';
const DEPTH_CAP = 4;

// ─────────────────────────────────────────────────────── (G0) slice the population, don't type it
rule('(G0) POPULATION — sliced from unit-641/posthoc-2\'s own DEFS, gated against its committed capture');

const p2src = readFileSync(join(ROOT, P2), 'utf8');
const defsBlock = p2src.slice(p2src.indexOf('const DEFS = ['), p2src.indexOf('];', p2src.indexOf('const DEFS = [')));
const DEFS = [...defsBlock.matchAll(/\[\s*'([^']+)'\s*,\s*(\d+)\s*,\s*'([^']+)'\s*,\s*'([^']+)'\s*\]/g)]
  .map((m) => ({ rel: m[1], no: Number(m[2]), varName: m[3], seat: m[4] }));

const capTxt = readFileSync(join(ROOT, P2CAP), 'utf8');
const declared = capTxt.match(/\(of (\d+)\)/);
line(`DEFS rows sliced from source : ${DEFS.length}`);
line(`capture's own "(of N)"       : ${declared ? declared[1] : 'NOT FOUND'}`);
const popOk = declared && Number(declared[1]) === DEFS.length && DEFS.length > 0;
line(popOk ? 'POPULATION GATE PASS — the sliced array agrees with the integer its own capture published.'
           : '*** POPULATION GATE FAIL — slicer and capture disagree. Everything below is WITHHELD. ***');
if (!popOk) { line('STOPPING. A population I cannot gate is not a population.'); process.exit(1); }

// the two rows whose class I can name by direct inspection of their own captures
const KP_PATH = 'unit-639theeightinbashcommands-2026-12-17/arm-theeightinbashcommands.mjs';
const KN_PATH = 'unit-639theeightinbashcommands-2026-12-17/posthoc-3-the-second-token-is-an-alias-the-block-says-so.mjs';
const isKP = (r) => r.rel.endsWith(KP_PATH);
const isKN = (r) => r.rel.endsWith(KN_PATH);
line(`gate rows located in the sliced population: KP ${DEFS.filter(isKP).length} · KN ${DEFS.filter(isKN).length} (each must be 1)`);
if (DEFS.filter(isKP).length !== 1 || DEFS.filter(isKN).length !== 1) {
  line('*** GATE ROWS NOT LOCATED — withheld, stopping. ***'); process.exit(1);
}

// ─────────────────────────────────────────────────────── the key, before and after the closure
// unchanged from unit-641/posthoc-2:54 — sliced from its source so a drift between the two is visible
const zeroSrc = p2src.match(/const ZERO = (\/.*\/i);/);
line(`ZERO regex sliced from posthoc-2 source: ${zeroSrc ? 'yes' : 'NO — falling back would re-type it, so stopping'}`);
if (!zeroSrc) process.exit(1);
// eslint-disable-next-line no-eval
const ZERO = eval(zeroSrc[1]);
line(`  ${zeroSrc[1]}`);

const rx = (name) => new RegExp(`\\b${name.replace(/[$]/g, '\\$')}\\b`);

/**
 * Transitive closure of names bound FROM a needle's variable.
 * A binding is `const|let|var X = <expr>` where <expr> names something already in the set.
 * Returns [{name, depth, atLine}] excluding the seed.
 */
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
        if (rx(k).test(rhs)) {
          known.set(name, d); out.push({ name, depth: d, atLine: i + 1, via: k, raw: raw.trim() }); added++;
          break;
        }
      }
    });
    if (!added) break;
  }
  return out;
}

/** classify at a given depth: depth 0 is unit-641/posthoc-2's key exactly. */
function classifyAt(rel, varName, depth) {
  const text = readFileSync(join(ROOT, rel), 'utf8').split('\n');
  const derived = depth === 0 ? [] : derivedNames(text, varName, depth).filter((d) => d.depth <= depth);
  const names = [varName, ...derived.map((d) => d.name)];
  const sites = [];
  text.forEach((raw, i) => {
    const which = names.find((n) => rx(n).test(raw));
    if (!which) return;
    sites.push({ no: i + 1, raw: raw.trim(), via: which, zero: ZERO.test(raw) });
  });
  const zeroSites = sites.filter((s) => s.zero);
  return {
    derived, names, sites, zeroSites,
    kind: zeroSites.length ? 'ABSENCE-CONTROL' : 'NEGATIVE-CASE',
  };
}

const minDepth = (rel, varName) => {
  for (let d = 0; d <= DEPTH_CAP; d++) if (classifyAt(rel, varName, d).kind === 'ABSENCE-CONTROL') return d;
  return null;
};

// ─────────────────────────────────────────────────────── (G1) the gate, in both directions, per depth
rule('(G1) GATE, BOTH DIRECTIONS, AT EVERY DEPTH — the KP must reach ABSENCE-CONTROL, the KN must never');

const kpRow = DEFS.find(isKP), knRow = DEFS.find(isKN);
line('depth  KP unit-639/arm:95        KN unit-639/posthoc-3:89     G1');
for (let d = 0; d <= DEPTH_CAP; d++) {
  const a = classifyAt(kpRow.rel, kpRow.varName, d).kind;
  const b = classifyAt(knRow.rel, knRow.varName, d).kind;
  const ok = a === 'ABSENCE-CONTROL' && b === 'NEGATIVE-CASE';
  line(`  ${d}    ${a.padEnd(24)} ${b.padEnd(28)} ${ok ? 'PASS' : 'fail'}${d === 0 ? '   <- unit-641/posthoc-2\'s key, unchanged' : ''}`);
}
const kpMin = minDepth(kpRow.rel, kpRow.varName);
const knMin = minDepth(knRow.rel, knRow.varName);
line();
line(`P1  minimum depth at which the KP row is decided ABSENCE-CONTROL: ${kpMin === null ? 'NEVER (<= cap)' : kpMin}`);
line(`    registered in the PREREG from reading arm:175-178 before this file existed: 2`);
line(`    P1 ${kpMin === 2 ? 'AS REGISTERED' : 'REFUTED'} — and my 12/17 COORDINATION entry and memo both said "one hop".`);
line(`P3  depth at which the KN row FIRST flips to ABSENCE-CONTROL: ${knMin === null ? 'never, up to the cap' : knMin}`);
line(`    registered: never. P3 ${knMin === null ? 'AS REGISTERED' : 'REFUTED — the cure destroys the distinction'}`);
line();
line('The chain the closure actually found on the KP row:');
for (const d of classifyAt(kpRow.rel, kpRow.varName, DEPTH_CAP).derived) {
  line(`    depth ${d.depth}  ${d.name.padEnd(12)} at :${String(d.atLine).padEnd(5)} via ${d.via.padEnd(10)} ${d.raw.slice(0, 64)}`);
}
const CURE_DEPTH = kpMin;
const gateOk = kpMin !== null && knMin === null;
line();
line(gateOk
  ? `GATE PASS at depth ${CURE_DEPTH} — the closure separates the two mechanisms on the one row of each I can name.`
  : '*** GATE FAIL — the split below is WITHHELD, as unit-641/posthoc-2 withheld its own. ***');
line('Still a TWO-ROW gate: one member per class. It cannot speak to the other eleven. Reported as such.');

// ─────────────────────────────────────────────────────── (1) every row, at depth 0 and at the cure depth
rule('(1) EVERY ROW — unit-641/posthoc-2\'s class (depth 0) against the closure\'s class, and the deciding line');

const rows = [];
for (const r of DEFS) {
  const src = readFileSync(join(ROOT, r.rel), 'utf8').split('\n')[r.no - 1];
  const rhs = src.replace(/^.*?=\s*/, '').trim().replace(/\s*\/\/.*$/, '');
  const bt = rhs.match(/^`([^`]*)`\s*;?\s*$/);
  const q = rhs.match(/^(['"])((?:(?!\1).)*)\1\s*;?\s*$/);
  const call = rhs.match(/^[A-Za-z0-9_$.]+\s*\(\s*(['"])((?:(?!\1).)*)\1\s*\)/);
  const literal = bt && !bt[1].includes('${') ? bt[1] : q ? q[2] : call ? call[2] : null;
  const c0 = classifyAt(r.rel, r.varName, 0);
  const d = minDepth(r.rel, r.varName);
  const cN = classifyAt(r.rel, r.varName, CURE_DEPTH === null ? 0 : CURE_DEPTH);
  rows.push({ ...r, literal, kind0: c0.kind, kindN: cN.kind, minDepth: d, c0, cN });
  const moved = c0.kind !== cN.kind ? ' MOVED' : '';
  line(`${`${basename(r.rel)}:${r.no}`.padEnd(64)} ${r.seat.padEnd(9)} ${c0.kind.padEnd(16)}→ ${cN.kind.padEnd(16)} min-depth ${String(d === null ? '-' : d).padEnd(3)}${moved}`);
  const dec = cN.zeroSites[0];
  if (dec) line(`${''.padEnd(64)} decided by :${dec.no} via ${dec.via}  ${dec.raw.slice(0, 74)}`);
  line(`${''.padEnd(64)} needle ${red(literal)}`);
}

rule('(2) P2 — THE SPLIT, BEFORE AND AFTER');
const n0a = rows.filter((r) => r.kind0 === 'ABSENCE-CONTROL').length;
const nNa = rows.filter((r) => r.kindN === 'ABSENCE-CONTROL').length;
line(`depth 0 (unit-641/posthoc-2's published-and-withheld split): ABSENCE-CONTROL ${n0a} · NEGATIVE-CASE ${rows.length - n0a}  (of ${rows.length})`);
line(`depth ${CURE_DEPTH} (the cure)                                 : ABSENCE-CONTROL ${nNa} · NEGATIVE-CASE ${rows.length - nNa}  (of ${rows.length})`);
line(`rows that MOVED: ${rows.filter((r) => r.kind0 !== r.kindN).length}`);
line(`P2 registered: the split is not 4/9, and the direction is MORE absence controls.`);
line(`P2 ${!gateOk ? 'WITHHELD (gate failed)' : nNa === n0a ? 'REFUTED — nothing moved' : nNa > n0a ? 'AS REGISTERED' : 'REFUTED IN DIRECTION — fewer, not more'}`);

rule('(3) P4 — WHAT THE CLOSURE COSTS: lines considered, before and after, per row');
let before = 0, after = 0;
line(`${'row'.padEnd(64)} ${'lines@0'.padEnd(9)} ${`lines@${CURE_DEPTH}`.padEnd(9)} admitted names`);
for (const r of rows) {
  before += r.c0.sites.length; after += r.cN.sites.length;
  const names = r.cN.derived.map((d) => `${d.name}@${d.depth}`).join(' ');
  line(`${`${basename(r.rel)}:${r.no}`.padEnd(64)} ${String(r.c0.sites.length).padEnd(9)} ${String(r.cN.sites.length).padEnd(9)} ${names.slice(0, 60)}`);
}
line();
line(`TOTAL lines considered: ${before} → ${after}  (factor ${(after / Math.max(before, 1)).toFixed(2)}x)`);
line('His §2 figure, carried as HIS and not re-derived: his consumption-side hop took 6,092 → 16,004 sites');
line('and admitted `must`, `rows`, `L`, 49 file paths, 14 source fragments, 17 empty strings. The factor');
line('above is the comparable number for the assertion-side hop on this 13-row population. Published');
line('whichever way it reads; no verdict in this unit rests on it.');

// ─────────────────────────────────────────────────────── Q2 — the pre-registration moment
rule('(4) Q2 — P5 KNOWN POSITIVE FIRST: does the containment key find the one instance measured by hand?');

const KPQ2 = 'docs/research/unit-638absorbedslugrecord-2026-12-17/arm-absorbedslugrecord.mjs';
const kpq2Line = readFileSync(join(ROOT, KPQ2), 'utf8').split('\n')[28];
const kpq2m = kpq2Line.match(/=\s*([`'"])([^`'"]*)\1/);
const kpq2Needle = kpq2m ? kpq2m[2] : null;
const kpq2Pre = readFileSync(join(ROOT, dirname(KPQ2), 'PRE-REGISTRATION.md'), 'utf8');
const kpq2Occ = kpq2Needle ? kpq2Pre.split(kpq2Needle).length - 1 : 0;
line(`unit-638/arm:29 needle sliced: ${red(kpq2Needle)}`);
line(`occurrences in unit-638/PRE-REGISTRATION.md: ${kpq2Occ}`);
line(`registered from the by-hand measurement at 09:1x PT today: length 47, 1 occurrence`);
const q2GateOk = kpq2Needle && kpq2Needle.length === 47 && kpq2Occ === 1;
line(q2GateOk ? 'P5 AS REGISTERED — the containment key reproduces the instance. Zeros below are readable.'
              : '*** P5 FAILED — containment key is DEAD. Every zero below is WITHHELD. ***');

rule('(5) Q2 — P6, REGISTERED AGAINST THIS SEAT: does any of my own preregs state a needle whole?');
line(`${'row'.padEnd(64)} ${'seat'.padEnd(9)} ${'class@cure'.padEnd(17)} prereg containment`);
const q2 = [];
for (const r of rows) {
  const preRel = join(dirname(r.rel), 'PRE-REGISTRATION.md');
  let status;
  if (r.literal === null) status = 'NOT-TESTABLE (needle unresolvable in source)';
  else if (!existsSync(join(ROOT, preRel))) status = 'NO-PREREG (unit predates the convention)';
  else {
    const occ = readFileSync(join(ROOT, preRel), 'utf8').split(r.literal).length - 1;
    status = occ > 0 ? `CONTAINED ${occ}x` : 'absent (0)';
  }
  q2.push({ ...r, status });
  line(`${`${basename(r.rel)}:${r.no}`.padEnd(64)} ${r.seat.padEnd(9)} ${r.kindN.padEnd(17)} ${status}`);
}
line();
const contained = q2.filter((x) => x.status.startsWith('CONTAINED'));
const mineContained = contained.filter((x) => x.seat === 'Daedalus');
const absAndContained = contained.filter((x) => x.kindN === 'ABSENCE-CONTROL');
line(`rows whose own prereg contains the needle whole: ${contained.length} of ${q2.length}`);
line(`  of those, authored by Daedalus: ${mineContained.length}`);
line(`  of those, classed ABSENCE-CONTROL at the cure depth: ${absAndContained.length}  <- the only class the hazard applies to`);
line(`NOT-TESTABLE ${q2.filter((x) => x.status.startsWith('NOT-TESTABLE')).length} · NO-PREREG ${q2.filter((x) => x.status.startsWith('NO-PREREG')).length} · absent ${q2.filter((x) => x.status === 'absent (0)').length}`);
line();
line(`P6 registered: at least one Daedalus-authored row's prereg contains its needle whole.`);
line(`P6 ${!q2GateOk ? 'WITHHELD (P5 failed)' : mineContained.length >= 1 ? 'AS REGISTERED — against this seat' : 'REFUTED in this seat\'s favour'}`);
line();
line('LIMITS, stated here rather than in prose later:');
line('- The 13 rows are unit-641/posthoc-2\'s population, which is a FLOOR keyed on NEG-spelled identifiers,');
line('  not a census of absence controls. A prereg of mine naming a needle that never got a NEG-spelled');
line('  binding is invisible to this cell. Q2\'s zeros are zeros over THIS population only.');
line('- NOT-TESTABLE and NO-PREREG are reported separately from absent, because a key that cannot run is');
line('  not evidence of absence.');
line('- The closure is SOURCE-TEXT, not a parser: a derived binding written as a destructure, a');
line('  reassignment, or a property set is invisible to the `const|let|var X = ...` shape. It can only');
line('  UNDER-reach, which is the direction that keeps a false ABSENCE-CONTROL out and lets a true one');
line('  through as NEGATIVE-CASE. The gate\'s KP limb is what detects that happening on the one row I can name.');
