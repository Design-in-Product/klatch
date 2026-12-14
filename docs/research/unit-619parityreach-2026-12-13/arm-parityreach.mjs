#!/usr/bin/env node
// unit-619parityreach-2026-12-13 — grade the [POST-HOC] parity label Daedalus asked for.
// PREREG 48dcbe8d, committed alone before this file existed.
//
// Both scanners and the regex-aware variant are SLICED out of their published files with the
// library reader (`declBodies`, scripts/lib/decl-body.mjs, preference order 1). Nothing here
// re-types a subject. The fixtures are sliced out of his published arm too, and the two cross-line
// variants are DERIVED from those sliced bytes by rearranging them, never hand-typed -- so a
// variant cannot differ from its original in any way this file did not do on purpose.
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
const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex').slice(0, 12);

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);
say('');

// ─── §A slice the key out of the published census driver, assert, then build ────────────────────
const censusText = readFileSync(`${ROOT}${CENSUS}/census-publish-success-only.mjs`, 'utf8');
const m_write = censusText.match(/const K_WRITE = \/(.*)\/;/);
if (!m_write) throw new Error('§A VOID: could not slice K_WRITE out of the published census driver');
const SRC_WRITE = m_write[1];
say(`§A K_WRITE sliced  ${SRC_WRITE}`);
say(`§A matches the text this arm was written against: ${SRC_WRITE === 'writeFileSync\\([^)]*captures'}`);
const K_WRITE = new RegExp(SRC_WRITE);

// ─── §B slice both scanners + the regex-aware variant, check against HIS published digests ──────
function sliceFn(text, name, where) {
  const d = declBodies(text).find((x) => x.name === name);
  if (!d) throw new Error(`§B VOID: no declaration ${name} in ${where}`);
  if (d.kind !== 'block' || d.bodyEnd === null) {
    throw new Error(`§B VOID: ${name} in ${where} came back ${d.kind} (${d.reason})`);
  }
  return text.slice(d.headStart, d.bodyEnd + 1);
}
const addendumText = readFileSync(`${ROOT}${CENSUS}/addendum-grain-reach-and-quoting.mjs`, 'utf8');
const tArmText = readFileSync(`${ROOT}${U617}/arm-offsetcure.mjs`, 'utf8');
const dArmText = readFileSync(`${ROOT}${U618}/arm-phantomspan.mjs`, 'utf8');

const D_SPANS = sliceFn(addendumText, 'literalSpans', "Daedalus's census addendum");
const D_WRITE_OUT = sliceFn(addendumText, 'writeOutsideLiteral', "Daedalus's census addendum");
const T_SPANS = sliceFn(tArmText, 'scanSpans', 'my own unit-617 arm');
// The regex-aware variant is HIS, published in his arm. Sliced, not re-written: a variant I typed
// myself would be a second subject rather than the one his figures came from.
const D_AWARE = sliceFn(dArmText, 'literalSpansRegexAware', "Daedalus's unit-618 arm");

// R1 -- the answer key is his published ARM.out:9-11. Registered as a CONTROL: failure VOIDs.
const KEY = [
  ['literalSpans', D_SPANS, 773, 'ba404f8109b6'],
  ['writeOutsideLiteral', D_WRITE_OUT, 221, '927e35cb3199'],
  ['scanSpans', T_SPANS, 883, '930e77d98df8'],
];
say('');
let r1 = true;
for (const [name, body, wantLen, wantSha] of KEY) {
  const okL = body.length === wantLen;
  const okS = sha(body) === wantSha;
  if (!okL || !okS) r1 = false;
  say(`§B ${name.padEnd(20)} ${String(body.length).padStart(4)} chars  ${sha(body)}  `
    + `vs his ${wantLen}/${wantSha}  ${okL && okS ? 'MATCH' : 'DIFFERS'}`);
}
say(`§B aware  literalSpansRegexAware ${D_AWARE.length} chars  ${sha(D_AWARE)}  (his, sliced -- no published digest to check against)`);
say(`§B R1 control: all three reproduce his published slice: ${r1}`);
if (!r1) throw new Error('§B VOID: R1 is a control -- the slice did not reproduce his published digests');

// Evaluate the sliced sources. These are the subjects; nothing below re-implements them.
const dSpans = eval(`(${D_SPANS})`);                                   // eslint-disable-line no-eval
const dAware = eval(`(${D_AWARE})`);                                   // eslint-disable-line no-eval
const tScan = eval(`(${T_SPANS})`);                                    // eslint-disable-line no-eval
const inSpan = (spans, pos) => spans.some(([a, b]) => pos > a && pos < b);
const makeWriteOutside = new Function('literalSpans', 'inSpan', 'SRC_WRITE',
  `${D_WRITE_OUT}; return writeOutsideLiteral;`);
const dWriteOut = makeWriteOutside(dSpans, inSpan, SRC_WRITE);          // Daedalus's offset cure
const tWriteOut = (text) => {                                          // my scanner, as that cure
  const { lits } = tScan(text);
  const re = new RegExp(SRC_WRITE, 'g');
  let m;
  while ((m = re.exec(text)) !== null) if (!inSpan(lits, m.index)) return true;
  return false;
};
const awareWriteOut = (text) => {
  const spans = dAware(text);
  const re = new RegExp(SRC_WRITE, 'g');
  let m;
  while ((m = re.exec(text)) !== null) if (!inSpan(spans, m.index)) return true;
  return false;
};

// ─── §C fixtures: SLICED out of his arm, variants DERIVED from those bytes ──────────────────────
// CORRECTION 1, after run 1 REFUSED (`captures/ARM-run1-refused.err`, driver 4b9d606c). The slice
// was right and the BINDING was wrong: his `F_REGEX_BT` interpolates `${BT}`, a free name declared
// in HIS arm (`const BT = String.fromCharCode(96)`), and I had named my own copy `BTCH`, so a bare
// `eval` of the sliced bytes threw `ReferenceError: BT is not defined`. The fixture's free names are
// bound with a real closure now, the same way the sliced function bodies already were -- re-typing
// the fixture to remove the interpolation would have made it my fixture instead of his.
const BT = String.fromCharCode(96);
const sliceFixture = (name) => {
  const m = dArmText.match(new RegExp(`const ${name} = (\\[[\\s\\S]*?\\n\\]\\.join\\('\\\\n'\\));`));
  if (!m) throw new Error(`§C VOID: could not slice fixture ${name} out of his published arm`);
  return { src: m[1], val: new Function('BT', `return (${m[1]});`)(BT) };
};
const fx = {};
for (const n of ['F_PARITY', 'F_REGEX_BT', 'F_REAL', 'F_QUOTED']) fx[n] = sliceFixture(n);
const F_PARITY = fx.F_PARITY.val;
const F_REGEX_BT = fx.F_REGEX_BT.val;
const F_REAL = fx.F_REAL.val;
const F_QUOTED = fx.F_QUOTED.val;

say('');
say(`§C F_PARITY sliced, ${F_PARITY.split('\n').length} lines, ${F_PARITY.length} B  ${sha(F_PARITY)}`);
F_PARITY.split('\n').forEach((l, i) => say(`§C   parity:${i + 1}  ${l}`));

// P1's variant: take the SLICED parity fixture and move its `const SHAPE = ...` declaration onto a
// line of its own, changing NOTHING else. Derived by splitting on the token, so the two differ by
// exactly one newline-for-space substitution and this file cannot have smuggled in another change.
const pl = F_PARITY.split('\n');
const packed = pl.findIndex((l) => l.includes('const SHAPE'));
if (packed < 0) throw new Error('§C VOID: no line in the sliced parity fixture carries `const SHAPE`');
const cut = pl[packed].indexOf('const SHAPE');
const F_PARITY_XLINE = [
  ...pl.slice(0, packed),
  pl[packed].slice(0, cut).replace(/\s+$/, ''),
  pl[packed].slice(cut),
  ...pl.slice(packed + 1),
].join('\n');
say('');
say(`§C F_PARITY_XLINE derived, ${F_PARITY_XLINE.split('\n').length} lines, ${F_PARITY_XLINE.length} B  ${sha(F_PARITY_XLINE)}`);
F_PARITY_XLINE.split('\n').forEach((l, i) => say(`§C   xline:${i + 1}  ${l}`));
const sameBytes = F_PARITY.replace(/\s+/g, '') === F_PARITY_XLINE.replace(/\s+/g, '');
say(`§C the variant differs from the sliced original in WHITESPACE ONLY: ${sameBytes}`);

// P2's variant: his own F_REGEX_BT with the gap widened by one more blank line.
const bl = F_REGEX_BT.split('\n');
const wIdx = bl.findIndex((l) => K_WRITE.test(l));
if (wIdx < 0) throw new Error('§C VOID: no line in the sliced backtick fixture carries a K_WRITE match');
const F_REGEX_BT_XLINE = [...bl.slice(0, wIdx), '', ...bl.slice(wIdx)].join('\n');
const btGapHis = wIdx - bl.findIndex((l) => l.includes(BT));
say(`§C F_REGEX_BT sliced: backtick-to-write gap in HIS OWN fixture is ${btGapHis} lines; `
  + `widened variant is ${btGapHis + 1}`);

// ─── §D battery, printed BEFORE any corpus figure. VOID on one failure ──────────────────────────
const CASES = [
  // controls pinning all three readers to published behaviour
  ['KP1  the real instance is a K_WRITE member', K_WRITE.test(F_REAL), true],
  ['KP2  [D] the real instance: his offset cure ADMITS it', dWriteOut(F_REAL), true],
  ['KP2t [D]   …and MY scanner admits it too', tWriteOut(F_REAL), true],
  ['KN1  [D] the quoted shape: his offset cure REJECTS it', dWriteOut(F_QUOTED), false],
  ['KN1t [D]   …and MY scanner rejects it too', tWriteOut(F_QUOTED), false],
  ['KN1a [D] the regex-aware variant also rejects the quoted shape', awareWriteOut(F_QUOTED), false],
  // R2 control -- his three parity cells, reproduced under my drive on the SLICED fixture
  ['R2a  [D] KP7 reproduces: his cure ADMITS the parity fixture', dWriteOut(F_PARITY), true],
  ['R2b  [D] KP8 reproduces: MY scanner admits it too', tWriteOut(F_PARITY), true],
  ['R2c  [D] KP7b reproduces: the regex-aware variant REJECTS it', awareWriteOut(F_PARITY), false],
  // P2 control -- the fixture must carry a match, or P2's two falses are vacuous
  ['KP9  the widened backtick fixture carries a K_WRITE match', K_WRITE.test(F_REGEX_BT_XLINE), true],
  ['KP9b  …and so does the parity cross-line variant', K_WRITE.test(F_PARITY_XLINE), true],
  // the derivation itself
  ['KP10 the cross-line variant is the sliced original rearranged', sameBytes, true],
  ['KP11 the parity fixture really does pack SHAPE onto a shared line', packed === 2 && F_PARITY.split('\n').length === 4, true],
];
say('');
say('─── §D battery (VOID on one failure) ───');
let bad = 0;
for (const [label, got, want] of CASES) {
  const ok = got === want;
  if (!ok) bad += 1;
  say(`${ok ? 'PASS' : 'FAIL'}  ${label}  → got ${got}, want ${want}`);
}
say(`§D ${CASES.length - bad} of ${CASES.length}`);
if (bad > 0) throw new Error(`§D VOID: ${bad} battery cell(s) failed; no figure below is published`);

// ─── §E P1 — is the parity mechanism LINE-BOUNDED? ──────────────────────────────────────────────
say('');
say('─── §E P1: the item ───');
const p1d = dWriteOut(F_PARITY_XLINE);
const p1t = tWriteOut(F_PARITY_XLINE);
say(`§E his literalSpans  on the cross-line parity variant: ${p1d}   (PREREG registered false)`);
say(`§E my  scanSpans     on the cross-line parity variant: ${p1t}   (PREREG registered false)`);
say(`§E P1 ${p1d === false && p1t === false ? 'HELD' : 'REFUTED'} — the mechanism is `
  + `${p1d === false && p1t === false ? 'LINE-BOUNDED: moving SHAPE to its own line kills the admission in BOTH' : 'NOT line-bounded'}`);
// Print the spans either way, so the verdict is auditable rather than asserted.
for (const [who, fn] of [['his', dSpans], ['mine', (t) => tScan(t).lits]]) {
  for (const [what, txt] of [['packed', F_PARITY], ['xline', F_PARITY_XLINE]]) {
    const spans = fn(txt);
    say(`§E   ${who.padEnd(4)} ${what.padEnd(6)} spans=${JSON.stringify(spans)}`);
  }
}
const mIdx = F_PARITY_XLINE.search(K_WRITE);
say(`§E   the K_WRITE match in the xline variant starts at offset ${mIdx}`);

// ─── §F P2 — direction A's reach, which his OWN fixture already spans lines ─────────────────────
say('');
say('─── §F P2: direction A, and what his own arm already established ───');
const p2d = dWriteOut(F_REGEX_BT_XLINE);
const p2t = tWriteOut(F_REGEX_BT_XLINE);
say(`§F his literalSpans  on the WIDENED backtick fixture: ${p2d}   (PREREG registered false)`);
say(`§F my  scanSpans     on the WIDENED backtick fixture: ${p2t}   (PREREG registered false)`);
say(`§F P2 ${p2d === false && p2t === false ? 'HELD' : 'REFUTED'}`);
say(`§F AGAINST MYSELF: his own published F_REGEX_BT already carries a ${btGapHis}-line gap and his`);
say('§F   KP3/KP5 already report both scanners dropping it. P2 is therefore PRE-ESTABLISHED by his');
say('§F   own arm; my widening adds one line and no new fact. Graded as a CONTROL, not a finding.');

// ─── §G P3 — live members at HEAD, capacity read FIRST ──────────────────────────────────────────
say('');
say('─── §G P3: live members, capacity before the zero ───');
const files = sh('git ls-tree -r --name-only HEAD')
  .split('\n')
  .filter((p) => p.endsWith('.mjs') && (p.startsWith('docs/research/') || p.startsWith('scripts/')));
say(`§G population: ${files.length} tracked .mjs under docs/research/ and scripts/ at HEAD`);
// A regex literal carrying a quote character inside it -- the precondition for a parity shift.
const RX_QUOTE = /\/\[[^\]\n]*['"`][^\]\n]*\]|\/[^/\n*][^/\n]*['"`][^/\n]*\//;
let capRegexQuote = 0; let capBoth = 0; let parityAdmitted = 0; let disagree = 0;
const admittedNames = []; const bothNames = [];
for (const p of files) {
  let t;
  try { t = readFileSync(`${ROOT}${p}`, 'utf8'); } catch { continue; }
  const hasRxQ = RX_QUOTE.test(t);
  if (hasRxQ) capRegexQuote += 1;
  const hasW = K_WRITE.test(t);
  if (hasRxQ && hasW) { capBoth += 1; bothNames.push(p); }
  const d = dWriteOut(t); const a = awareWriteOut(t);
  if (d !== a) disagree += 1;
  // A parity-shift admission: the offset cure admits, the regex-aware reader does not, and the file
  // carries a quote-bearing regex literal on the SAME LINE as the admitting match.
  if (d && !a && hasRxQ) {
    const re = new RegExp(SRC_WRITE, 'g'); let mm; let sameLine = false;
    const spans = dSpans(t);
    while ((mm = re.exec(t)) !== null) {
      if (inSpan(spans, mm.index)) continue;
      const ls = t.lastIndexOf('\n', mm.index) + 1;
      const le = t.indexOf('\n', mm.index) < 0 ? t.length : t.indexOf('\n', mm.index);
      if (RX_QUOTE.test(t.slice(ls, le))) { sameLine = true; break; }
    }
    if (sameLine) { parityAdmitted += 1; admittedNames.push(p); }
  }
}
say(`§G capacity  files with a quote-bearing regex literal:            ${capRegexQuote}`);
say(`§G capacity  …of those, also carrying a K_WRITE match:            ${capBoth}`);
say(`§G           offset-cure vs regex-aware verdict disagreement:     ${disagree}`);
say(`§G THE FIGURE  parity-shift admissions at HEAD:                   ${parityAdmitted}`);
if (capBoth === 0) {
  say('§G P3: the zero is FORCED — the cell is empty, so it measures nothing. Reported as forced.');
} else {
  say(`§G P3: the cell has capacity ${capBoth}, so ${parityAdmitted} is a measurement over files that could have moved.`);
  say(`§G   capacity members: ${bothNames.slice(0, 12).join(' ')}${bothNames.length > 12 ? ` …+${bothNames.length - 12}` : ''}`);
}
if (admittedNames.length) say(`§G   admitted: ${admittedNames.join(' ')}`);
say(`§G P3 ${parityAdmitted === 0 ? 'HELD' : 'REFUTED'} (registered 0)`);
say('');
say('done');
