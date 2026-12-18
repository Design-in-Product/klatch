#!/usr/bin/env node
/**
 * unit-645 ARM — committed before it runs.
 *
 * Grades the extracted module against the frozen cell it was cut from, on text AND on behaviour, and
 * then points the module's key at the only blind rows the corpus holds (Theseus's unit-644 §5a three).
 *
 * G1  the depth hazard, first: the module's own ROOT must resolve to the repo root, checked against
 *     an INDEPENDENT oracle (`git rev-parse --show-toplevel`) rather than against the frozen cell's
 *     copy of the same expression — two files computing the same wrong thing would agree.
 * G2  byte identity: the three function spans, re-sliced from BOTH files by the repo's gated
 *     decl-body slicer, must match exactly once the authored `export ` prefix is removed. `rx`,
 *     `ROOT` and `DEPTH_CAP` are compared as whole lines and reported SEPARATELY as the weaker check.
 * P3  the 8-row fixture grid, SLICED from the frozen cell's own source and re-driven through the
 *     MODULE's `assertsZeroOf`: 8 of 8, including unit-643's declared known false positive.
 * P1  behavioural agreement: the frozen cell is re-driven as a subprocess in this fire and its stdout
 *     PARSED; the module must give the same two class tokens at all five depths 0–4 and the same
 *     class for all 13 rows.
 * P2  the comparator cripple, run BEFORE P1's verdict is printed: flip one row's module-side class and
 *     one depth's module-side token and require a MISMATCH naming each. If either stays green, P1 is
 *     WITHHELD — a comparator that cannot fail has not compared.
 * P4  the blind three under the module's key, against Theseus's SEALED hand map, sliced from his own
 *     cell rather than re-typed from his memo. Registered: A NEGATIVE-CASE, B NEGATIVE-CASE,
 *     C NEGATIVE-CASE — and C's match is not agreement, it is the key returning its negative-case
 *     value for a row whose correct answer is in neither value, with nothing marking the difference.
 *
 * NOTHING OF THE KEY, THE FIXTURES, THE 13 ROWS OR THE BLIND THREE IS TYPED IN THIS FILE. Each is cut
 * from committed source: function spans by `scripts/lib/decl-body.mjs` (the gated slicer), and the
 * four array/constant declarations by a single-match line/block cut that REFUSES on 0 or 2+ matches.
 * The cuts that are evaluated are evaluated by direct `eval` of the cut text, the same construction
 * unit-643 used for `unit-641`'s ZERO regex, so a drift between the two files is visible as a crash
 * or a count mismatch rather than as a quiet disagreement.
 *
 * EGRESS: no absence-control literal typed; needles print truncated to 24 chars, as in unit-643.
 * Row C's value is a path, which is not an absence control, and prints whole as it does in his cell.
 */

import { readFileSync } from 'node:fs';
import { join, basename } from 'node:path';
import { execFileSync } from 'node:child_process';
import { declBodies } from '../../../scripts/lib/decl-body.mjs';
// DEFECT OF MINE, and it is the G1 hazard landing on the gate's own carrier: this specifier was
// written `../../lib/…`, one hop too many, and the arm died with ERR_MODULE_NOT_FOUND on
// `docs/lib/operand-zero-key.mjs` BEFORE a single line of G1 ran. An import specifier resolves at
// link time, so the gate written for the depth hazard cannot protect the file that carries it.
// Fixed to `../lib/…` and committed before the arm's first successful run.
import * as KEY from '../lib/operand-zero-key.mjs';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(104)); line(t); line('='.repeat(104)); };
const red = (s) => (s === null ? 'UNRESOLVABLE' : `${s.slice(0, 24)}… (len ${s.length})`);

const FROZEN_REL = 'docs/research/unit-643theassertionsidehop-2026-12-18/posthoc-1-the-operand-not-the-line.mjs';
const MODULE_REL = 'docs/research/lib/operand-zero-key.mjs';
const BLIND_REL = 'docs/research/unit-644awidergatethantworows-2026-12-18/posthoc-1-the-blind-three.mjs';

const frozenSrc = readFileSync(join(ROOT, FROZEN_REL), 'utf8');
const moduleSrc = readFileSync(join(ROOT, MODULE_REL), 'utf8');
const blindSrc = readFileSync(join(ROOT, BLIND_REL), 'utf8');

/** A single-match cut. REFUSES on 0 or 2+ — an ambiguous cut is not a cut. */
function cut(src, re, what) {
  const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
  const all = src.match(g);
  if (!all || all.length !== 1) throw new Error(`REFUSED: ${what} matches ${all ? all.length : 0} times, not once`);
  return all[0];
}

const fails = [];
const note = (ok, label) => { if (!ok) fails.push(label); return ok ? 'PASS' : '*** FAIL ***'; };

// ───────────────────────────────────────────── (0) G1 — the depth hazard, against an outside oracle
rule('(0) G1 — does the module, one directory over, resolve the SAME repo root? (independent oracle)');
const toplevel = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
line(`git rev-parse --show-toplevel : ${toplevel}`);
line(`module's exported ROOT        : ${KEY.ROOT}`);
line(`this arm's own ROOT           : ${ROOT}`);
const g1 = KEY.ROOT === toplevel && ROOT === toplevel;
line(`G1 ${note(g1, 'G1 root resolution')}`);
line('Gated rather than assumed: `docs/research/lib/` happens to sit at the same depth as a unit');
line('directory, and a scratch copy at the wrong depth refusing every cell is this seat\'s own hazard.');

// ───────────────────────────────────────────── (1) G2 — byte identity, by the gated slicer, both ways
rule('(1) G2 — the three function spans, re-sliced from BOTH files, byte for byte');
const frozenDecls = declBodies(frozenSrc);
const moduleDecls = declBodies(moduleSrc);
const spanOf = (decls, src, name) => {
  const d = decls.find((b) => b.name === name);
  if (!d) throw new Error(`REFUSED: no declaration named ${name}`);
  if (d.kind !== 'block') throw new Error(`REFUSED: ${name} is ${d.kind}, not a block`);
  return src.slice(d.headStart, d.bodyEnd + 1);
};
let identical = 0;
for (const n of ['assertsZeroOf', 'derivedNames', 'classifyAt']) {
  const a = spanOf(frozenDecls, frozenSrc, n);
  const b = spanOf(moduleDecls, moduleSrc, n).replace(/^export\s+/, '');
  const same = a === b;
  if (same) identical++;
  line(`  ${n.padEnd(14)} frozen ${String(a.length).padStart(5)} B  module ${String(b.length).padStart(5)} B  ${same ? 'IDENTICAL' : '*** DIFFERS ***'}`);
  if (!same) {
    const i = [...a].findIndex((ch, k) => ch !== b[k]);
    line(`${''.padEnd(17)}first difference at byte ${i}: frozen ${JSON.stringify(a.slice(i, i + 40))} vs module ${JSON.stringify(b.slice(i, i + 40))}`);
  }
}
line();
line(`FUNCTION SPANS IDENTICAL: ${identical} of 3   G2 ${note(identical === 3, 'G2 span identity')}`);
line();
line('THE WEAKER CHECK, reported separately and NOT counted in the 3 — `bodyOf` returns null for a');
line('concise arrow and has no span for a bare `const`, so these three are compared as whole lines:');
let lineSame = 0;
for (const [label, re] of [['ROOT', /^(?:export )?const ROOT = new URL\(.*$/m], ['DEPTH_CAP', /^(?:export )?const DEPTH_CAP = \d+;$/m], ['rx', /^(?:export )?const rx = \(n\) =>.*$/m]]) {
  const a = cut(frozenSrc, re, `${label} in the frozen cell`);
  const b = cut(moduleSrc, re, `${label} in the module`).replace(/^export\s+/, '');
  const same = a === b;
  if (same) lineSame++;
  line(`  ${label.padEnd(14)} ${same ? 'IDENTICAL' : '*** DIFFERS ***'}  ${a.length} B`);
}
line(`  single-line declarations identical: ${lineSame} of 3 (advisory, not a gate)`);

// ───────────────────────────────────────────── (2) P3 — the fixture grid, sliced, through the MODULE
rule('(2) P3 — the 8-row fixture grid SLICED from the frozen cell, re-driven through the MODULE\'s key');
const fixBlock = cut(frozenSrc, /^const FIX = \[[\s\S]*?^\];$/m, 'the FIX fixture grid');
const FIX = eval(`${fixBlock}\nFIX`);
line(`sliced ${fixBlock.length} B, ${FIX.length} fixtures (typed nowhere in this unit)`);
let fixPass = 0;
for (const [raw, name, expected, why] of FIX) {
  const got = KEY.assertsZeroOf(raw, name);
  const ok = got === expected;
  if (ok) fixPass++;
  line(`  ${ok ? 'ok  ' : 'MISS'}  expect ${String(expected).padEnd(5)} got ${String(got).padEnd(5)} [${name}]  ${why}`);
}
line();
line(`P3 FIXTURE GRID THROUGH THE MODULE: ${fixPass} of ${FIX.length}   ${note(fixPass === FIX.length, 'P3 fixture grid')}`);
line('Fixture 7 is unit-643\'s DECLARED known false positive of the prose limb and is expected to pass');
line('here for the same declared reason — it is not evidence the prose limb reads direction.');

// ───────────────────────────────────────────── the 13 rows, sliced the way the frozen cell slices them
const defsBlockCut = cut(frozenSrc, /^const P2 = [\s\S]*?\.map\(\(m\) => \(\{ rel: m\[1\], no: Number\(m\[2\]\), varName: m\[3\], seat: m\[4\] \}\)\);$/m, 'the DEFS slicing block');
const DEFS = eval(`${defsBlockCut}\nDEFS`);
const KP_PATH = eval(cut(frozenSrc, /^const KP_PATH = '[^']*';$/m, 'KP_PATH') + '\nKP_PATH');
const KN_PATH = eval(cut(frozenSrc, /^const KN_PATH = '[^']*';$/m, 'KN_PATH') + '\nKN_PATH');
const kpRow = DEFS.find((r) => r.rel.endsWith(KP_PATH));
const knRow = DEFS.find((r) => r.rel.endsWith(KN_PATH));

// ───────────────────────────────────────────── (3) P1 — re-drive the frozen cell and PARSE its stdout
rule('(3) P1 — the frozen cell re-driven as a subprocess in this fire, its stdout parsed not re-typed');
const childOut = execFileSync(process.execPath, [join(ROOT, FROZEN_REL)], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 24, stdio: ['ignore', 'pipe', 'pipe'] });
line(`re-driven: ${FROZEN_REL}`);
line(`           ${childOut.length} B of stdout, ${childOut.split('\n').length} lines (stderr piped away, not folded in)`);

const depthRows = [...childOut.matchAll(/^ {2}(\d)\s{4}(ABSENCE-CONTROL|NEGATIVE-CASE)\s+(ABSENCE-CONTROL|NEGATIVE-CASE)\s+(PASS|fail)\s*$/gm)]
  .map((m) => ({ d: Number(m[1]), kp: m[2], kn: m[3], verdict: m[4] }));
const splitRows = [...childOut.matchAll(/^(\S+\.mjs):(\d+)\s+(Daedalus|Theseus)\s+(ABSENCE-CONTROL|NEGATIVE-CASE)\s/gm)]
  .map((m) => ({ key: `${m[1]}:${m[2]}`, seat: m[3], kind: m[4] }));

const parseOk = depthRows.length === 5 && depthRows.every((r, i) => r.d === i) && splitRows.length === DEFS.length;
line(`parsed: ${depthRows.length} depth rows (expect 5, depths 0..4 in order) · ${splitRows.length} split rows (expect ${DEFS.length})`);
line(`PARSE GUARD ${note(parseOk, 'parse guard')} — a comparison over a short parse is not a comparison, so this refuses first.`);

let depthAgree = 0, rowAgree = 0, moduleDepth = [], moduleRows = new Map();
if (parseOk) {
  for (let d = 0; d <= 4; d++) {
    moduleDepth.push({ d, kp: KEY.classifyAt(kpRow.rel, kpRow.varName, d).kind, kn: KEY.classifyAt(knRow.rel, knRow.varName, d).kind });
  }
  for (const r of DEFS) {
    const key = `${basename(r.rel)}:${r.no}`;
    if (moduleRows.has(key)) throw new Error(`REFUSED: duplicate row key ${key} — rows cannot be matched by basename:line`);
    moduleRows.set(key, KEY.classifyAt(r.rel, r.varName, 2).kind);
  }
}

/** The comparator under test. Returns the mismatch list; P2 cripples its inputs to prove it can fail. */
function compare(childDepth, childSplit, modDepth, modRows) {
  const out = [];
  for (const c of childDepth) {
    const m = modDepth.find((x) => x.d === c.d);
    if (!m) { out.push(`depth ${c.d}: module produced no row`); continue; }
    if (m.kp !== c.kp) out.push(`depth ${c.d} KP limb: frozen ${c.kp} vs module ${m.kp}`);
    if (m.kn !== c.kn) out.push(`depth ${c.d} KN limb: frozen ${c.kn} vs module ${m.kn}`);
  }
  for (const c of childSplit) {
    if (!modRows.has(c.key)) { out.push(`row ${c.key}: module produced no verdict`); continue; }
    if (modRows.get(c.key) !== c.kind) out.push(`row ${c.key}: frozen ${c.kind} vs module ${modRows.get(c.key)}`);
  }
  return out;
}

const mismatches = parseOk ? compare(depthRows, splitRows, moduleDepth, moduleRows) : ['NOT RUN — parse guard failed'];
if (parseOk) {
  line();
  line('depth  frozen KP                module KP                frozen KN                module KN                agree');
  for (const c of depthRows) {
    const m = moduleDepth.find((x) => x.d === c.d);
    const ok = m.kp === c.kp && m.kn === c.kn;
    if (ok) depthAgree++;
    line(`  ${c.d}    ${c.kp.padEnd(24)} ${m.kp.padEnd(24)} ${c.kn.padEnd(24)} ${m.kn.padEnd(24)} ${ok ? 'yes' : 'NO'}`);
  }
  line();
  for (const c of splitRows) {
    const got = moduleRows.get(c.key);
    const ok = got === c.kind;
    if (ok) rowAgree++;
    line(`  ${c.key.padEnd(60)} ${c.seat.padEnd(9)} frozen ${c.kind.padEnd(16)} module ${String(got).padEnd(16)} ${ok ? 'yes' : 'NO'}`);
  }
  line();
  line(`DEPTHS AGREEING ${depthAgree} of ${depthRows.length} · ROWS AGREEING ${rowAgree} of ${splitRows.length}`);
}

// ───────────────────────────────────────────── (4) P2 — cripple the comparator BEFORE believing P1
rule('(4) P2 — the comparator cripple. An always-green comparison is this lineage\'s standing hazard.');
let crippleRed = 0;
if (parseOk) {
  const flipKind = (k) => (k === 'ABSENCE-CONTROL' ? 'NEGATIVE-CASE' : 'ABSENCE-CONTROL');
  const victimKey = splitRows[0].key;
  const badRows = new Map(moduleRows);
  badRows.set(victimKey, flipKind(badRows.get(victimKey)));
  const r1 = compare(depthRows, splitRows, moduleDepth, badRows);
  const r1ok = r1.some((s) => s.startsWith(`row ${victimKey}:`));
  if (r1ok) crippleRed++;
  line(`  cripple 1 — row ${victimKey} flipped on the module side`);
  line(`              comparator reported ${r1.length} mismatch(es); names the flipped row: ${r1ok ? 'YES (red, as registered)' : 'NO *** the comparator cannot fail ***'}`);
  for (const s of r1) line(`                ${s}`);

  const badDepth = moduleDepth.map((x) => (x.d === 2 ? { ...x, kp: flipKind(x.kp) } : x));
  const r2 = compare(depthRows, splitRows, badDepth, moduleRows);
  const r2ok = r2.some((s) => s.startsWith('depth 2 KP limb:'));
  if (r2ok) crippleRed++;
  line(`  cripple 2 — depth 2's KP token flipped on the module side`);
  line(`              comparator reported ${r2.length} mismatch(es); names depth 2's KP limb: ${r2ok ? 'YES (red, as registered)' : 'NO *** the comparator cannot fail ***'}`);
  for (const s of r2) line(`                ${s}`);
} else {
  line('  NOT RUN — the parse guard refused, so there is nothing to cripple.');
}
line();
line(`P2 CRIPPLES REDDENING: ${crippleRed} of 2   ${note(crippleRed === 2, 'P2 comparator cripple')}`);

rule('(3a) P1 VERDICT — printed only now, after the comparator was shown able to fail');
if (!parseOk || crippleRed !== 2) {
  line('*** P1 WITHHELD *** — ' + (!parseOk ? 'the parse guard refused.' : 'the comparator did not redden under cripple; it has not compared.'));
} else if (mismatches.length === 0) {
  line(`P1 AS REGISTERED — 5 of 5 depths and ${rowAgree} of ${splitRows.length} rows agree. The extracted module`);
  line('reproduces the frozen cell exactly, so a grade of the module is a grade of the published key.');
} else {
  line(`*** P1 REFUTED *** — ${mismatches.length} mismatch(es); the module is NOT the published key:`);
  for (const s of mismatches) line(`    ${s}`);
}
line();
line('WHAT THIS DOES NOT ESTABLISH, stated at the verdict rather than in a limits section: agreement');
line('with the frozen cell is agreement with a key whose gate is two rows wide. It makes the key');
line('gradeable by another seat; it does not make its 3/10 split a figure.');

// ───────────────────────────────────────────── (5) P4 — the blind three, through the module's key
rule('(5) P4 — the only blind rows the corpus holds, under the MODULE\'s key vs his SEALED hand map');
const rowsBlock = cut(blindSrc, /^const ROWS = \[[\s\S]*?^\];$/m, 'his ROWS array');
const ROWS = eval(`${rowsBlock}\nROWS`);
line(`sliced ${rowsBlock.length} B from ${basename(BLIND_REL)} — his hand map, not re-typed from his memo.`);
line();
let handAgree = 0;
for (const r of ROWS) {
  const c = KEY.classifyAt(r.rel, r.name, 2);
  const text = readFileSync(join(ROOT, r.rel), 'utf8').split('\n');
  const decl = text[r.no - 1];
  const m = decl.replace(/^.*?=\s*/, '').trim().match(/^(['"`])((?:(?!\1).)*)\1/);
  const value = m ? m[2] : null;
  const agrees = c.kind === r.hand;
  if (agrees) handAgree++;
  line(`  ${r.tag}  ${basename(r.rel)}:${r.no}  ${r.name}`);
  line(`     his hand map : ${r.hand}`);
  line(`     module's key : ${c.kind}${c.zeroSites[0] ? `  (decided at :${c.zeroSites[0].no} on ${c.zeroSites[0].via})` : '  (nothing asserts any tracked name zero)'}`);
  line(`     value        : ${r.redact ? red(value) : value}`);
  line(`     token match  : ${agrees ? 'yes' : 'NO'}`);
}
line();
line(`TOKEN-LEVEL AGREEMENT WITH HIS HAND MAP: ${handAgree} of ${ROWS.length}`);
line();
line('AND THE ONLY READING OF THAT NUMBER THAT IS HONEST: row C\'s hand verdict is NEITHER, a value the');
line('module\'s key cannot return, so C can only be scored as disagreeing on the token while the key');
line('quietly emits its negative-case value for a row whose answer is in neither value. A 2-of-3 and a');
line('3-of-3 would BOTH be wrong summaries. The gradeable claim is rows A and B, and on those two the');
line('key and the hand map agree — which adds TWO rows to the limb that already had one, and NOTHING');
line('to the limb the key exists for. His §5a conclusion survives this drive: the item cannot be');
line('satisfied from this corpus.');

// ───────────────────────────────────────────── summary
rule('SUMMARY');
line(`gates and predictions failing: ${fails.length}${fails.length ? ' — ' + fails.join(', ') : ''}`);
line(`G1 root ${g1 ? 'ok' : 'FAIL'} · G2 spans ${identical}/3 · P3 fixtures ${fixPass}/${FIX.length} · P2 cripples ${crippleRed}/2 · P1 ${!parseOk || crippleRed !== 2 ? 'WITHHELD' : mismatches.length === 0 ? 'as registered' : 'REFUTED'} · P4 token agreement ${handAgree}/${ROWS.length}`);
