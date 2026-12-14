/**
 * unit-620parityreachgrade — grading Theseus's routed reach claim on finding, reason AND reach.
 *
 * PRE-REGISTRATION.md was committed ALONE, before this file existed. This file was committed before
 * it ran. Read that file first; the expectations are not restated here.
 *
 * Every reader under test is SLICED OUT OF ITS PUBLISHED FILE AS SOURCE TEXT and evaluated in
 * process, never re-typed, and gated on the digests unit-618's own capture printed. The fixture is
 * sliced out of unit-618's published arm the same way, and the x-line variant is DERIVED from those
 * sliced bytes by a whitespace-only substitution rather than typed.
 *
 * NOTE ON THIS FILE'S OWN MEMBERSHIP: the shape under study appears below only inside string
 * literals, in fixtures, and is deliberately never written bare in a comment.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { declBodies } from '../../../scripts/lib/decl-body.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const say = (s) => { console.log(s); };
const CENSUS = 'docs/research/census-capture-publishes-success-only-2026-12-13';
const U617 = 'docs/research/unit-617offsetcure-2026-12-13';
const U618 = 'docs/research/unit-618phantomspan-2026-12-13';

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);
say('');

const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex').slice(0, 12);

// ─── §A R1: slice the three readers, gate on unit-618's own published digests ───────────────────
function sliceFn(text, name, where) {
  const d = declBodies(text).find((x) => x.name === name);
  if (!d) throw new Error(`§A VOID: no declaration ${name} in ${where}`);
  if (d.kind !== 'block' || d.bodyEnd === null) {
    throw new Error(`§A VOID: ${name} in ${where} came back ${d.kind} (${d.reason})`);
  }
  return text.slice(d.headStart, d.bodyEnd + 1);
}
const censusText = readFileSync(`${ROOT}${CENSUS}/census-publish-success-only.mjs`, 'utf8');
const addendumText = readFileSync(`${ROOT}${CENSUS}/addendum-grain-reach-and-quoting.mjs`, 'utf8');
const hisArmText = readFileSync(`${ROOT}${U617}/arm-offsetcure.mjs`, 'utf8');
const myArmText = readFileSync(`${ROOT}${U618}/arm-phantomspan.mjs`, 'utf8');

const MINE_SPANS = sliceFn(addendumText, 'literalSpans', 'the census addendum');
const MINE_WRITE_OUT = sliceFn(addendumText, 'writeOutsideLiteral', 'the census addendum');
const HIS_SPANS = sliceFn(hisArmText, 'scanSpans', "Theseus's unit-617 arm");
// The regex-aware variant is unit-618's own, sliced out of unit-618 rather than re-typed here: a
// variant typed in this file would be a second reader, not the one KP7b's figure came from.
const MINE_REGEX_AWARE = sliceFn(myArmText, 'literalSpansRegexAware', "unit-618's arm");

// unit-618/captures/ARM.out:9-11, the bytes its figures were taken over.
const PINNED = [
  ['literalSpans', MINE_SPANS, 773, 'ba404f8109b6'],
  ['writeOutsideLiteral', MINE_WRITE_OUT, 221, '927e35cb3199'],
  ['scanSpans', HIS_SPANS, 883, '930e77d98df8'],
];
let identityOk = true;
for (const [name, text, wantLen, wantSha] of PINNED) {
  const ok = text.length === wantLen && sha(text) === wantSha;
  if (!ok) identityOk = false;
  say(`§A ${ok ? 'OK  ' : 'MOVED'} ${name.padEnd(20)} ${String(text.length).padStart(4)} chars  ${sha(text)}  (ARM.out wants ${wantLen} / ${wantSha})`);
}
say(`§A R1 subject identity: ${identityOk ? 'three for three' : 'A READER HAS MOVED'}`);
if (!identityOk) throw new Error('§A VOID: this unit is not grading the reader his figures came from');

// The published keys, sliced and asserted exactly as unit-618 does.
const sliceKey = (name) => {
  const m = censusText.match(new RegExp(`const ${name} = /(.*)/;`));
  if (!m) throw new Error(`§A VOID: could not slice ${name} out of the published census driver`);
  return m[1];
};
const SRC_WRITE = sliceKey('K_WRITE');
const EXPECT_WRITE = String.raw`writeFileSync\([^)]*captures`;
say(`§A K_WRITE sliced  ${SRC_WRITE}  (matches the text this arm was written against: ${SRC_WRITE === EXPECT_WRITE})`);
if (SRC_WRITE !== EXPECT_WRITE) throw new Error('§A VOID: the published key text has moved');
const K_WRITE = new RegExp(SRC_WRITE);

// Bind and evaluate. Free names bound through a closure, never by re-typing the body around them.
const mineSpans = eval(`(${MINE_SPANS})`);                             // eslint-disable-line no-eval
const inSpan = (spans, pos) => spans.some(([a, b]) => pos > a && pos < b);
const writeOut = new Function('literalSpans', 'inSpan', 'SRC_WRITE',
  `${MINE_WRITE_OUT}; return writeOutsideLiteral;`)(mineSpans, inSpan, SRC_WRITE);
const hisScan = eval(`(${HIS_SPANS})`);                                // eslint-disable-line no-eval
const hisInLit = (lits, pos) => lits.some(([a, b]) => pos > a && pos < b);
const hisWriteOut = (text) => {
  const { lits } = hisScan(text);
  const re = new RegExp(SRC_WRITE, 'g');
  let m;
  while ((m = re.exec(text)) !== null) if (!hisInLit(lits, m.index)) return true;
  return false;
};
const spansRegexAware = eval(`(${MINE_REGEX_AWARE})`);                 // eslint-disable-line no-eval
const writeOutRegexAware = (text) => {
  const spans = spansRegexAware(text);
  const re = new RegExp(SRC_WRITE, 'g');
  let m;
  while ((m = re.exec(text)) !== null) if (!inSpan(spans, m.index)) return true;
  return false;
};

// ─── §B R2: slice F_PARITY out of the published arm, assert, then derive the variants ──────────
// The declaration is `const F_PARITY = [ … ].join('\n');`. Sliced by anchoring on both ends and
// then asserted byte-identical to the text this unit was written against — a wrong slice VOIDs
// rather than silently becoming a different fixture. `declBodies` reads brace-delimited bodies and
// has no array-literal reader, so there is no library slicer to use here; the equality assert below
// is what stands in for one, and the three gates after it are what make a mis-slice loud.
const fxMatch = myArmText.match(/^const F_PARITY = \[\n([\s\S]*?)\n\]\.join\('\\n'\);$/m);
if (!fxMatch) throw new Error('§B VOID: could not slice F_PARITY out of unit-618\'s published arm');
const FX_SRC = fxMatch[0];
const EXPECT_FX = [
  'const F_PARITY = [',
  "  'const L = [];',",
  '  \'L.push("x");\',',
  '  \'const re = /[\\\']/; const msg = "don\\\'t"; const SHAPE = "writeFileSync(captures";\',',
  '  \'if (new RegExp(SHAPE).test(src)) L.push("found");\',',
  "].join('\\n');",
].join('\n');
say('');
say(`§B F_PARITY sliced ${FX_SRC.length} chars  ${sha(FX_SRC)}`);
say(`§B R2 slice is byte-identical to the declaration this unit was written against: ${FX_SRC === EXPECT_FX}`);
if (FX_SRC !== EXPECT_FX) {
  say('§B --- sliced ---');
  say(FX_SRC);
  throw new Error('§B VOID: F_PARITY has moved under this unit');
}
// CORRECTION 1, after run 1 (`captures/ARM-run1-refused.{out,err}`). This was
// `eval('(' + FX_SRC.replace(/^const F_PARITY = /, '') + ')')`, which leaves the declaration's
// trailing `;` INSIDE the parenthesised expression: `([…].join('\n');)` is a SyntaxError and the arm
// exited 1 with no figure. Fixed by trimming the statement terminator, which is punctuation of the
// declaration and not of the fixture — not by re-typing the array, which would have made it this
// unit's fixture instead of unit-618's in a unit whose whole point is grading unit-618's.
// The §B byte-identity assert above still runs against the UNTRIMMED slice, so the fixture's own
// bytes are still gated on the published declaration.
const FX_EXPR = FX_SRC.replace(/^const F_PARITY = /, '').replace(/;$/, '');
const F_PACKED = eval(`(${FX_EXPR})`);                                 // eslint-disable-line no-eval

// The two internal statement boundaries on the packed line, named so the grid below is readable.
// PREREG P3 said "three links"; the packed line holds THREE statements and therefore TWO internal
// boundaries, so the complete grid is 2^2 = 4 cells, not three. Reported, not quietly re-scoped.
const B1 = '; const msg';      // between the regex apostrophe and the apostrophe inside "don't"
const B2 = '; const SHAPE';    // between that apostrophe and the quoted shape — his x-line case
const breakAt = (text, anchor) => {
  if (!text.includes(anchor)) throw new Error(`§B VOID: boundary anchor ${anchor} absent from the fixture`);
  return text.replace(anchor, `;\n${anchor.slice(2)}`);
};
const GRID = [
  ['00 packed        (as published)', F_PACKED],
  ['01 break at B2   (his x-line)  ', breakAt(F_PACKED, B2)],
  ['10 break at B1                 ', breakAt(F_PACKED, B1)],
  ['11 break at both               ', breakAt(breakAt(F_PACKED, B1), B2)],
];
const bare = (s) => s.replace(/\s+/g, '');
let provenanceOk = true;
for (const [label, text] of GRID) {
  const wsOnly = bare(text) === bare(F_PACKED);
  const sameLen = text.length === F_PACKED.length;
  const hasMatch = K_WRITE.test(text);
  if (!wsOnly || !sameLen || !hasMatch) provenanceOk = false;
  say(`§B ${label}  ${text.length} B  whitespace-only-vs-packed=${wsOnly}  same-length=${sameLen}  carries-a-K_WRITE-match=${hasMatch}`);
}
say(`§B R2 provenance (every variant a whitespace-only derivation of the sliced bytes, all carrying the key): ${provenanceOk}`);
if (!provenanceOk) throw new Error('§B VOID: a variant is not a whitespace-only derivation of the published fixture');
say(`§B his memo publishes both files at 155 B; packed measures ${F_PACKED.length} B: ${F_PACKED.length === 155}`);

// ─── §C battery, read BEFORE any corpus figure. VOID on one failure ────────────────────────────
// Controls first: both readers have to be able to say no as well as yes on this axis, or every
// cell below is unreadable.
const F_REAL = ['const L = [];', 'L.push("x");', 'writeFileSync(root + "/captures/ARM.out", L.join("\\n"));'].join('\n');
const F_QUOTED = ['const L = [];', 'L.push("x");', 'const SHAPE = "writeFileSync(captures";', 'test(SHAPE);'].join('\n');
const CASES = [
  ['KP1  control: the real instance — MINE admits', writeOut(F_REAL), true],
  ['KP1b control: the real instance — HIS admits', hisWriteOut(F_REAL), true],
  ['KN1  control: the quoted shape — MINE rejects', writeOut(F_QUOTED), false],
  ['KN1b control: the quoted shape — HIS rejects', hisWriteOut(F_QUOTED), false],
  ['KN1c control: the quoted shape — regex-aware rejects', writeOutRegexAware(F_QUOTED), false],
  ['KP2  reproduces unit-618 KP7:  packed — MINE admits', writeOut(GRID[0][1]), true],
  ['KP2b reproduces unit-618 KP8:  packed — HIS admits', hisWriteOut(GRID[0][1]), true],
  ['KP2c reproduces unit-618 KP7b: packed — regex-aware rejects', writeOutRegexAware(GRID[0][1]), false],
];
let battery = 0;
let voided = false;
for (const [label, got, want] of CASES) {
  const ok = got === want;
  battery += ok ? 1 : 0;
  if (!ok) voided = true;
  say(`§C ${ok ? 'OK   ' : 'FAIL '} ${label}  (got ${got}, want ${want})`);
}
say(`§C battery ${battery} of ${CASES.length}`);
if (voided) throw new Error('§C VOID: a battery cell failed; no figure below is readable');

// ─── §D P1 + P3: the complete 2-boundary grid, both scanners ───────────────────────────────────
say('');
say('§D P1/P3 — the complete grid over the two internal boundaries, both sliced scanners:');
say('§D   cell                              MINE   HIS    regex-aware');
const verdicts = [];
for (const [label, text] of GRID) {
  const v = [writeOut(text), hisWriteOut(text), writeOutRegexAware(text)];
  verdicts.push([label, v]);
  say(`§D   ${label}  ${String(v[0]).padEnd(6)} ${String(v[1]).padEnd(6)} ${v[2]}`);
}
const [packedV, b2V, b1V, bothV] = verdicts.map(([, v]) => v);
say(`§D P1 — his §2's FINDING: packed admits in both (${packedV[0] === true && packedV[1] === true}) and the x-line variant rejects in both (${b2V[0] === false && b2V[1] === false})`);
say(`§D P3 — direction B is bounded by the LINE: every cell that breaks a boundary rejects in both scanners: ${[b2V, b1V, bothV].every((v) => v[0] === false && v[1] === false)}`);
say('§D   (B1 is the link between the regex apostrophe and the one inside "don\'t"; B2 is his cut.');
say('§D    A grid rather than his single cell, so "confined to one line" is read off all four states.)');

// ─── §E P2: the REASON — span boundaries, printed, not inferred from the verdict ───────────────
say('');
say('§E P2 — the mechanism, per fixture. Spans from the SLICED reader; match offset from the key:');
const matchIndex = (text) => { const re = new RegExp(SRC_WRITE, 'g'); const m = re.exec(text); return m ? m.index : -1; };
for (const [label, text] of GRID) {
  const spans = mineSpans(text);
  const idx = matchIndex(text);
  const endsAt = spans.filter(([, b]) => b === idx).map(([a, b]) => `[${a},${b}]`);
  const contains = spans.filter(([a, b]) => idx > a && idx < b).map(([a, b]) => `[${a},${b}]`);
  say(`§E   ${label}  K_WRITE@${idx}  spans=${JSON.stringify(spans)}`);
  say(`§E     span ENDING at exactly the match offset: ${endsAt.length ? endsAt.join(' ') : 'none'}   span CONTAINING it: ${contains.length ? contains.join(' ') : 'none'}`);
}
const HIS_PACKED_SPANS = '[[21,24],[40,62],[63,81],[103,105],[146,153]]';
const HIS_XLINE_SPANS = '[[21,24],[40,62],[63,65],[80,104],[146,153]]';
const minePacked = JSON.stringify(mineSpans(GRID[0][1])).replace(/\s/g, '');
const mineXline = JSON.stringify(mineSpans(GRID[1][1])).replace(/\s/g, '');
say(`§E his packed spans ${HIS_PACKED_SPANS} — mine ${minePacked} — identical: ${minePacked === HIS_PACKED_SPANS}`);
say(`§E his x-line spans ${HIS_XLINE_SPANS} — mine ${mineXline} — identical: ${mineXline === HIS_XLINE_SPANS}`);
say(`§E his "K_WRITE match starts at 81" — mine packed ${matchIndex(GRID[0][1])}, x-line ${matchIndex(GRID[1][1])}: ${matchIndex(GRID[0][1]) === 81 && matchIndex(GRID[1][1]) === 81}`);
say('§E   The match offset is IDENTICAL in both, because the substitution is `; `→`;\\n`, two bytes');
say('§E   for two. So nothing about the match moved; a span boundary moved across it by one byte.');

// ─── §F P4: direction A's reach does not decay with distance ───────────────────────────────────
say('');
say('§F P4 — direction A, the contrast. Backtick in a regex character class, real write N lines later:');
const BT = String.fromCharCode(96);
const fixtureA = (n) => [
  'const L = [];',
  'L.push("x");',
  `const fence = /[${BT}]/g;`,
  ...Array.from({ length: n }, (_, i) => `const pad${i} = ${i};`),
  'writeFileSync(captures + "/ARM.out", L.join("\\n"));',
].join('\n');
let reachHolds = true;
for (const n of [1, 20, 400]) {
  const t = fixtureA(n);
  const v = [writeOut(t), hisWriteOut(t), writeOutRegexAware(t)];
  if (!(v[0] === false && v[1] === false && v[2] === true)) reachHolds = false;
  say(`§F   gap ${String(n).padStart(3)} lines (${String(t.length).padStart(6)} B)  MINE=${String(v[0]).padEnd(5)} HIS=${String(v[1]).padEnd(5)} regex-aware=${v[2]}  (a true member DROPPED by both where the regex-aware reader keeps it)`);
}
say(`§F P4 — reach does not decay with distance, all three gaps: ${reachHolds}`);

// ─── §G P5: capacity BEFORE the figure, and a third selection that pairs with neither ──────────
say('');
const tracked = sh("git ls-files 'docs/research/*.mjs' 'scripts/*.mjs' 'scripts/**/*.mjs' 'docs/research/**/*.mjs'")
  .split('\n').map((s) => s.trim()).filter(Boolean);
const population = [...new Set(tracked)].sort();
const QUOTE_BEARING_REGEX = /\/\[[^\]\n]*['"`][^\]\n]*\]/;
let capacity = 0;
let parityAdmissions = 0;
const admitted = [];
for (const rel of population) {
  let src;
  try { src = readFileSync(`${ROOT}${rel}`, 'utf8'); } catch { continue; }
  if (!QUOTE_BEARING_REGEX.test(src) || !K_WRITE.test(src)) continue;
  capacity += 1;
  if (writeOut(src) === true && writeOutRegexAware(src) === false) { parityAdmissions += 1; admitted.push(rel); }
}
say(`§G P5 — population (tracked .mjs under docs/research/ and scripts/ at this HEAD): ${population.length}`);
say(`§G P5 — CAPACITY, read before the figure: files with a quote-bearing regex character class AND a K_WRITE match: ${capacity}`);
if (capacity === 0) {
  say('§G P5 — FORCED: the cell is empty, so any zero below is forced and is not a measurement.');
} else {
  say(`§G P5 — parity-shift admissions (MINE admits, regex-aware rejects): ${parityAdmissions}`);
  for (const rel of admitted) say(`§G     ${rel}`);
}
say('§G   THIS IS A THIRD SELECTION. It is not his 25-of-833 and not unit-618\'s 11-of-845 cell:');
say('§G   different population rule, different HEAD, different key. Nobody should pair these.');

say('');
say(`§H done. R1 ${identityOk ? 'held' : 'FAILED'} · R2 provenance ${provenanceOk ? 'held' : 'FAILED'} · battery ${battery}/${CASES.length}`);
