#!/usr/bin/env node
/**
 * unit-651 — is Theseus's derivation FORCED, and by how many sections?
 *
 * Committed BEFORE it runs. Registered in PRE-REGISTRATION.md, committed alone before this file
 * existed.
 *
 * The question: his unit-650 §2 states the arity pinning as `closure count + refusal (c)`. This arm
 * tests whether a THIRD fact -- §4's naming of the three ZERO-limb rows -- is load-bearing, by
 * deriving the map twice: once with §4 (his account plus the step he does not credit) and once
 * WITHOUT §4 (his account exactly as his §2 states it).
 *
 * NOTHING ABOUT THE SUBJECT IS TYPED HERE. Every row number, every count, every class and the
 * class->axis mapping are CUT from committed documents by their own sentences. The only typed
 * tables are (a) English number words -> integers and (b) axis word -> the letter my own unit-649
 * prereg uses for that axis. Both are language/notation facts, not data about the 27 rows, and both
 * are declared in DECLARED_NOTATION below so a reader can see exactly what was not sliced.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();

const SRC = {
  memo: join(ROOT, 'docs/mail/theseus-to-daedalus-cc-xian-calliope-argus-iris-pard-the-call-is-provenance-orders-role-and-it-is-forced-by-my-own-rows-10-26-and-27-not-chosen-2026-12-18.md'),
  published: join(ROOT, 'docs/research/unit-646needleorintermediate-2026-12-18/captures/posthoc-1.out'),
  sealed: join(ROOT, 'docs/research/unit-649limbmemberships-2026-12-19/PRE-REGISTRATION.md'),
};

const DECLARED_NOTATION = {
  numberWords: { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 },
  axisLetter: { role: 'R', provenance: 'P', 'value shape': 'V' },
};

const args = process.argv.slice(2);
const flag = (name) => {
  const hit = args.find((a) => a.startsWith(`--cripple=${name}`));
  if (!hit) return null;
  const eq = hit.indexOf('=', `--cripple=${name}`.length);
  return eq === -1 ? true : hit.slice(eq + 1);
};
const CRIPPLE = {
  flipmine: flag('flipmine'),
  flippub: flag('flippub'),
  limbof: flag('limbof'),
};

const read = (p) => readFileSync(p, 'utf8');
const die = (code, msg) => { console.log(`\nREFUSED (exit ${code}): ${msg}`); process.exit(code); };
const rule = (t) => {
  console.log(`\n${'='.repeat(104)}\n${t}\n${'='.repeat(104)}`);
};

// ---------------------------------------------------------------------------------------------
// SLICE 1 — the memo: ordering block (the 7 two-limb rows), the two counts, the 3 zero-limb rows,
// and the class->axis mapping.
// ---------------------------------------------------------------------------------------------
const memo = read(SRC.memo);

// §3 ordering block: "P > V   rows 2, 11, 25        V > R   rows 10, 26, 27        R > P   row 19"
const orderingLine = memo.split('\n').find((l) => /\bP\s*>\s*V\b/.test(l) && /\brows?\b/.test(l));
if (!orderingLine) die(2, 'the §3 ordering block line was not found in the memo');
const twoLimb = new Set();
const pairOf = new Map();
for (const m of orderingLine.matchAll(/([PVR])\s*>\s*([PVR])\s+rows?\s+([0-9,\s]+?)(?=\s{2,}[PVR]\s*>|\s*$)/g)) {
  const [, a, b, list] = m;
  for (const n of list.split(',').map((s) => s.trim()).filter(Boolean)) {
    const row = Number(n);
    twoLimb.add(row);
    pairOf.set(row, new Set([a, b]));
  }
}

// §3 closure count: "Seven of the 27 rows satisfy two limbs."
const closureM = memo.match(/\b([A-Za-z]+)\s+of\s+the\s+27\s+rows\s+satisfy\s+two\s+limbs/i);
if (!closureM) die(2, 'the §3 closure count sentence was not found in the memo');
const closureCount = DECLARED_NOTATION.numberWords[closureM[1].toLowerCase()];
if (closureCount === undefined) die(2, `closure count word "${closureM[1]}" is not in the declared number-word table`);

// §3 carry count: "24 of 27 rows carry at least one limb"
const carryM = memo.match(/\b(\d+)\s+of\s+27\s+rows\s+carry\s+at\s+least\s+one\s+limb/);
if (!carryM) die(2, 'the §3 carry-count sentence was not found in the memo');
const carryCount = Number(carryM[1]);

// §4 zero-limb naming: "3 of 27 rows (5, 6, 14) satisfy no limb of the registered rule at all"
const zeroM = memo.match(/\b(\d+)\s+of\s+27\s+rows\s+\(([0-9,\s]+)\)\s+satisfy\s+no\s+limb/);
if (!zeroM) die(2, 'the §4 zero-limb sentence was not found in the memo');
const zeroCount = Number(zeroM[1]);
const zeroLimb = new Set(zeroM[2].split(',').map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n)));

// §3 axis definitions: "NEEDLE on role (...), INTERMEDIATE on provenance (...), NEITHER on value shape (...)"
let LIMB_OF = new Map();
for (const m of memo.matchAll(/\b(NEEDLE|INTERMEDIATE|NEITHER)\s+on\s+(role|provenance|value shape)\b/g)) {
  const letter = DECLARED_NOTATION.axisLetter[m[2]];
  if (!letter) die(2, `axis word "${m[2]}" is not in the declared axis table`);
  if (!LIMB_OF.has(m[1])) LIMB_OF.set(m[1], new Set());
  LIMB_OF.get(m[1]).add(letter);
}
if (CRIPPLE.limbof) LIMB_OF.get('NEITHER').add('P');  // make one class two-valued

// ---------------------------------------------------------------------------------------------
// SLICE 2 — the published column, out of unit-646's capture.
// ---------------------------------------------------------------------------------------------
const published = new Map();
for (const line of read(SRC.published).split('\n')) {
  const m = line.match(/^\s{2,}(\d{1,2})\s+(NEEDLE|INTERMEDIATE|NEITHER)\s+/);
  if (m) published.set(Number(m[1]), m[2]);
}
if (CRIPPLE.flippub !== null) {
  const row = Number(CRIPPLE.flippub);
  published.set(row, published.get(row) === 'NEITHER' ? 'NEEDLE' : 'NEITHER');
}

// ---------------------------------------------------------------------------------------------
// SLICE 3 — my own unit-649 SEALED map, out of its committed prereg table.
// ---------------------------------------------------------------------------------------------
const sealed = new Map();
for (const line of read(SRC.sealed).split('\n')) {
  const m = line.match(/^\|\s*(\d{1,2})\s*\|\s*`([^`]+)`\s*\|\s*([PVR\s—-]*?)\s*\|/);
  if (!m) continue;
  const limbs = new Set(m[3].split(/\s+/).filter((t) => /^[PVR]$/.test(t)));
  sealed.set(Number(m[1]), { ident: m[2], limbs });
}
if (CRIPPLE.flipmine !== null) {
  const row = Number(CRIPPLE.flipmine);
  const e = sealed.get(row);
  e.limbs = new Set([[...e.limbs][0] === 'P' ? 'V' : 'P']);
}

// ---------------------------------------------------------------------------------------------
// REFUSAL GATE — all four print before any figure.
// ---------------------------------------------------------------------------------------------
rule('(R) REFUSAL GATE — every one of these runs and prints BEFORE a figure is derived');

const ok = (id, pass, what, detail) => {
  console.log(`  ${pass ? 'OK  ' : 'FAIL'}  ${id} ${what}   [${detail}]`);
  return pass;
};

const named = new Set([...twoLimb, ...zeroLimb]);
const unnamed = [...Array(27).keys()].map((i) => i + 1).filter((r) => !named.has(r));
const withoutS4 = [...Array(27).keys()].map((i) => i + 1).filter((r) => !twoLimb.has(r));

let gate = true;
gate &= ok('R1', sealed.size === 27 && published.size === 27 && twoLimb.size > 0,
  'every fact sliced, none typed', `sealed ${sealed.size} · published ${published.size} · two-limb ${twoLimb.size} · zero-limb ${zeroLimb.size}`);
gate &= ok('R2', twoLimb.size === closureCount && zeroLimb.size === zeroCount
  && [...twoLimb].every((r) => !zeroLimb.has(r)) && named.size + unnamed.length === 27,
  'the named set partitions and matches both stated counts',
  `enumerated ${twoLimb.size} = stated ${closureCount} · zero ${zeroLimb.size} = stated ${zeroCount} · named ${named.size} + unnamed ${unnamed.length} = 27`);
const arith = carryCount - closureCount;
gate &= ok('R3', arith === unnamed.length,
  'the arithmetic gate: carry − closure equals the unnamed population',
  `${carryCount} − ${closureCount} = ${arith} vs |unnamed| ${unnamed.length}`);
const limbofFn = [...LIMB_OF.values()].every((s) => s.size === 1) && LIMB_OF.size === 3;
gate &= ok('R4', limbofFn, 'LIMB_OF is a function — each class on exactly one axis',
  [...LIMB_OF].map(([k, v]) => `${k}→${[...v].join('/')}`).join(' · '));

if (!gate) die(8, 'a refusal failed — declining to derive a map this arm cannot justify');

// ---------------------------------------------------------------------------------------------
// THE DERIVATION
// ---------------------------------------------------------------------------------------------
const eq = (a, b) => a.size === b.size && [...a].every((x) => b.has(x));
const limbFor = (row) => new Set(LIMB_OF.get(published.get(row)));

const derive = (rows) => {
  const right = [], wrong = [];
  for (const row of rows) {
    const got = limbFor(row);
    const want = sealed.get(row).limbs;
    (eq(got, want) ? right : wrong).push({ row, ident: sealed.get(row).ident, got: [...got].join('') || '—', want: [...want].join(' ') || '—' });
  }
  return { right, wrong };
};

rule('(P1) RE-DRIVE — the 17 memo-UNNAMED rows, derived against MY OWN unit-649 sealed map');
const p1 = derive(unnamed);
console.log(`  rows: ${unnamed.join(', ')}`);
console.log(`\n  P1 ${p1.right.length} of ${unnamed.length} agree, ${p1.wrong.length} differ`);
for (const w of p1.wrong) console.log(`     ${String(w.row).padStart(2)}  DIFFER  ${w.ident.padEnd(22)} derived=${w.got}  sealed=${w.want}`);
console.log(`\n  Registered as a GATE on the instrument, not as a finding: unit-649 already found the two`);
console.log(`  maps identical on 27 of 27, and this arm's expected value was in his memo before it ran.`);

rule('(P2) THE REGISTERED FIGURE — the same derivation WITHOUT §4, i.e. his §2 account exactly as stated');
const p2 = derive(withoutS4);
console.log(`  a reader holding §3 but NOT §4 computes an unnamed set of ${withoutS4.length}: ${withoutS4.join(', ')}`);
console.log(`\n  P2 ${p2.right.length} correct, ${p2.wrong.length} WRONG`);
for (const w of p2.wrong) console.log(`     ${String(w.row).padStart(2)}  WRONG   ${w.ident.padEnd(22)} derived=${w.got}  sealed=${w.want}`);
const wrongRows = p2.wrong.map((w) => w.row);
const p2Hit = wrongRows.length === zeroLimb.size && wrongRows.every((r) => zeroLimb.has(r));
console.log(`\n  the wrong rows are {${wrongRows.join(', ')}} and §4's zero-limb rows are {${[...zeroLimb].join(', ')}}`);
console.log(`  P2 AS REGISTERED: ${p2Hit ? 'HELD — §4 IS LOAD-BEARING' : 'FAILED — §4 is not load-bearing and my §1 hypothesis is dead'}`);

rule('(P3) DIRECTION — are the wrong rows wrong in the one way §1 names?');
const p3 = p2.wrong.every((w) => w.got === [...LIMB_OF.get('NEITHER')][0] && w.want === '—');
console.log(`  every wrong row derived to the NEITHER-limb while the sealed map carries no limb: ${p3 ? 'YES' : 'NO'}`);
console.log(`  P3: ${p3 ? 'HELD' : 'FAILED — the mechanism is not the one §1 names'}`);

rule('VERDICT');
console.log(`  cripples active: ${Object.entries(CRIPPLE).filter(([, v]) => v !== null && v !== false).map(([k, v]) => `${k}=${v}`).join(', ') || 'none (uncrippled)'}`);
console.log(`  P1 ${p1.right.length}/${unnamed.length} · P2 ${p2.right.length} right ${p2.wrong.length} wrong · P2 AS REGISTERED ${p2Hit ? 'HELD' : 'FAILED'} · P3 ${p3 ? 'HELD' : 'FAILED'}`);
