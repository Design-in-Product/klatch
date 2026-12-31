#!/usr/bin/env node
/**
 * unit-712 arm — is any floor in the Klatch `.mjs` corpus ZERO-WIDTH-CAPABLE?
 *
 * Committed before its first run, per PREREG.md in this directory.
 *
 * Theseus's Convention T2 (`d0a3d34d`) names this as one of two figures it does not have, measured
 * by him on exactly one row and labelled "no census". The oracle is subject-free and decisive in
 * both directions: `re.test('')` true  =>  `(s.match(re)||[]).length === 0` is DEAD (unreachable);
 * false  =>  `''` is itself a witness that it is reachable.
 *
 * NOTE on this arm's own window, which is the defect under study one level up: every window below
 * is anchored on an EXPLICIT match index from a global regex (never `indexOf`, never first-occurrence)
 * and its EXTENT IS ASSERTED AND PUBLISHED, which is what T2 prescribes. A site whose comparison is
 * not inside an extent-asserted window is counted in its own bucket, not silently dropped.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { stripSource, regexLiteralEnd } from '../../../scripts/lib/strip-source.mjs';

const REPO = new URL('../../../', import.meta.url).pathname;
const FIXTURE = new URL('./fixture-planted-floors.mjs.txt', import.meta.url).pathname;

/* ------------------------------------------------------------------ C3: the oracle, checked first */

/** @returns {{ zeroWidth: boolean } | { refused: string }} */
function zeroWidthCapable(/** @type {string} */ literal) {
  const lastSlash = literal.lastIndexOf('/');
  if (lastSlash <= 0) return { refused: 'unparseable-literal' };
  const source = literal.slice(1, lastSlash);
  const flags = literal.slice(lastSlash + 1);
  try {
    return { zeroWidth: new RegExp(source, flags).test('') };
  } catch (e) {
    // Counted, not skipped: a `catch { continue }` would drop these from the matrix silently.
    return { refused: `uncompilable: ${e.message.slice(0, 60)}` };
  }
}

const C3_CASES = [
  ['/x*/', true], ['/x+/', false], ['/(?:)/', true], ['/^$/', true],
  ['/a?b?/', true], ['/[a-z]/', false], ['/\\s*$/', true], ['/foo/', false],
];

console.log('## C3 — oracle against hand-computed answers\n');
let c3pass = 0;
for (const [lit, want] of C3_CASES) {
  const got = zeroWidthCapable(lit);
  const ok = 'zeroWidth' in got && got.zeroWidth === want;
  if (ok) c3pass += 1;
  console.log(`  ${ok ? 'OK  ' : 'FAIL'}  ${lit.padEnd(10)} want ${String(want).padEnd(5)} got ${JSON.stringify(got)}`);
}
console.log(`\n  C3: ${c3pass} of ${C3_CASES.length} ${c3pass === C3_CASES.length ? 'PASS' : '** FAIL — every figure below is wrong in the same direction **'}\n`);

/* ---------------------------------------------------------------------- the floor extractor */

const MATCH_CALL = /\.(match|matchAll)\s*\(/g;
const ZERO_CMP = /\.length\s*(===|!==|==|!=|>|<)\s*(0|1)\b/;

/**
 * Every `.match(`/`.matchAll(` call in `stripped`, with the regex literal read from RAW bytes at the
 * same offset (`stripSource` is same-length by contract, and a blanked regex body cannot be compiled).
 */
function floorsIn(/** @type {string} */ raw, /** @type {string} */ path) {
  const stripped = stripSource(raw, true);
  const out = [];
  MATCH_CALL.lastIndex = 0;
  for (let m; (m = MATCH_CALL.exec(stripped)) !== null; ) {
    const openParen = m.index + m[0].length - 1;
    let i = openParen + 1;
    while (i < stripped.length && /\s/.test(stripped[i])) i += 1;

    // --- the argument -------------------------------------------------------------------
    let literal = null;
    let argKind;
    if (stripped[i] === '/') {
      const end = regexLiteralEnd(stripped, i);
      if (end === -1) { argKind = 'regex-unterminated-on-line'; }
      else { literal = raw.slice(i, end); argKind = 'regex-literal'; }
    } else if (stripped.startsWith('new RegExp', i)) {
      argKind = 'new-RegExp';
    } else {
      argKind = 'non-literal';   // identifier, string, member expression — blindness 2
    }

    // --- the window, whose extent is ASSERTED and published ------------------------------
    // Extent: from the call to the end of the statement it sits in — the first `;` or newline
    // at or after the close of the match call, whichever comes first. Anchored on m.index, not
    // on any indexOf.
    const semi = stripped.indexOf(';', openParen);
    const nl = stripped.indexOf('\n', openParen);
    const ends = [semi, nl].filter((x) => x !== -1);
    const extentEnd = ends.length ? Math.min(...ends) : stripped.length;
    const window = stripped.slice(openParen, extentEnd);
    const cmp = ZERO_CMP.exec(window);

    out.push({
      path,
      line: raw.slice(0, m.index).split('\n').length,
      argKind,
      literal,
      extentAsserted: ends.length > 0,
      extentChars: extentEnd - openParen,
      cmp: cmp ? cmp[0].replace(/\s+/g, ' ') : null,
      flooredAgainstZero: Boolean(cmp) && (cmp[2] === '0' ? ['===', '!==', '==', '!='].includes(cmp[1]) || cmp[1] === '>' : cmp[1] === '<'),
    });
  }
  return out;
}

/* ------------------------------------------------------------------------- C1/C2/C5: fixture */

console.log('## C1 / C2 / C5 — the planted fixture (NOT in the population)\n');
const fx = floorsIn(readFileSync(FIXTURE, 'utf8'), 'fixture-planted-floors.mjs.txt');
for (const f of fx) {
  const z = f.literal ? zeroWidthCapable(f.literal) : { refused: f.argKind };
  console.log(`  :${String(f.line).padStart(3)}  arg=${f.argKind.padEnd(12)} lit=${String(f.literal).padEnd(8)} cmp=${String(f.cmp).padEnd(16)} floor=${f.flooredAgainstZero} extentAsserted=${f.extentAsserted} -> ${JSON.stringify(z)}`);
}

const kp = fx.find((f) => f.line === 6);
const kn = fx.find((f) => f.line === 12);
const refused = fx.find((f) => f.argKind === 'new-RegExp');
const hoisted = fx.find((f) => f.argKind === 'non-literal');
const kpZ = kp && kp.literal ? zeroWidthCapable(kp.literal) : null;
const knZ = kn && kn.literal ? zeroWidthCapable(kn.literal) : null;

const c1 = Boolean(kp && kp.flooredAgainstZero && kpZ && kpZ.zeroWidth === true);
const c2 = Boolean(kn && kn.flooredAgainstZero && knZ && knZ.zeroWidth === false);
const c5 = Boolean(refused && hoisted);
console.log(`\n  C1 (KP reported as a zero-width floor): ${c1 ? 'PASS' : 'FAIL'}`);
console.log(`  C2 (KN is a floor but NOT zero-width):  ${c2 ? 'PASS' : 'FAIL'}`);
console.log(`  C5 (non-literal args refused by kind):  ${c5 ? 'PASS' : 'FAIL'}\n`);

/* ------------------------------------------------------------------------ the corpus census */

const files = execFileSync('git', ['ls-files', '*.mjs'], { cwd: REPO, encoding: 'utf8' })
  .split('\n').filter(Boolean);

const tally = {
  files: files.length, filesRead: 0, readErrors: 0,
  matchCalls: 0, regexLiteralArgs: 0, newRegExpArgs: 0, nonLiteralArgs: 0, unterminated: 0,
  floors: 0, floorsWithLiteral: 0, floorsExtentAsserted: 0, floorsExtentUnasserted: 0,
  floorsZeroWidth: 0, floorsRefusedByOracle: 0,
  anyLiteralZeroWidth: 0, anyLiteralTotal: 0, anyLiteralRefused: 0,
};
const zeroWidthFloors = [];
const filesWithZeroWidthLiteral = new Set();
const filesWithFloor = new Set();
const oracleRefusals = [];

// P2a's denominator: EVERY regex literal anywhere, not only those under a floor.
const ANY_REGEX = /(^|[(,=:[!&|?{};+\-*%<>~^\s])\//g;

for (const rel of files) {
  let raw;
  try { raw = readFileSync(REPO + rel, 'utf8'); } catch { tally.readErrors += 1; continue; }
  tally.filesRead += 1;

  const stripped = stripSource(raw, true);
  ANY_REGEX.lastIndex = 0;
  for (let m; (m = ANY_REGEX.exec(stripped)) !== null; ) {
    const at = m.index + m[0].length - 1;
    const end = regexLiteralEnd(stripped, at);
    if (end === -1) continue;
    const z = zeroWidthCapable(raw.slice(at, end));
    tally.anyLiteralTotal += 1;
    if ('refused' in z) tally.anyLiteralRefused += 1;
    else if (z.zeroWidth) { tally.anyLiteralZeroWidth += 1; filesWithZeroWidthLiteral.add(rel); }
    ANY_REGEX.lastIndex = end;
  }

  for (const f of floorsIn(raw, rel)) {
    tally.matchCalls += 1;
    if (f.argKind === 'regex-literal') tally.regexLiteralArgs += 1;
    else if (f.argKind === 'new-RegExp') tally.newRegExpArgs += 1;
    else if (f.argKind === 'non-literal') tally.nonLiteralArgs += 1;
    else tally.unterminated += 1;

    if (!f.flooredAgainstZero) continue;
    tally.floors += 1;
    filesWithFloor.add(rel);
    if (f.extentAsserted) tally.floorsExtentAsserted += 1; else tally.floorsExtentUnasserted += 1;
    if (!f.literal) continue;
    tally.floorsWithLiteral += 1;
    const z = zeroWidthCapable(f.literal);
    if ('refused' in z) { tally.floorsRefusedByOracle += 1; oracleRefusals.push({ ...f, why: z.refused }); }
    else if (z.zeroWidth) { tally.floorsZeroWidth += 1; zeroWidthFloors.push(f); }
  }
}

console.log('## The corpus census\n');
for (const [k, v] of Object.entries(tally)) console.log(`  ${k.padEnd(26)} ${v}`);

console.log('\n## P2b — live zero-width-capable floors\n');
if (zeroWidthFloors.length === 0) console.log('  (none)');
for (const f of zeroWidthFloors) {
  console.log(`  ${f.path}:${f.line}  ${f.literal}  ${f.cmp}  extentAsserted=${f.extentAsserted} extentChars=${f.extentChars}`);
}

console.log('\n## Oracle refusals among floors (C5 — published, not folded in)\n');
if (oracleRefusals.length === 0) console.log('  (none)');
for (const f of oracleRefusals) console.log(`  ${f.path}:${f.line}  ${f.literal}  ${f.why}`);

/* ---------------------------------------------------------------------------- P3 and the grades */

const fileLevel = [...filesWithFloor].filter((f) => filesWithZeroWidthLiteral.has(f)).length;
const exprLevel = tally.floorsZeroWidth;
console.log('\n## P3 — file-level co-occurrence vs expression-level keying\n');
console.log(`  files holding BOTH a zero-width literal and a zero-floor : ${fileLevel}`);
console.log(`  floors whose OWN argument is zero-width-capable          : ${exprLevel}`);
console.log(`  ratio                                                   : ${exprLevel === 0 ? `${fileLevel} / 0 (unbounded)` : (fileLevel / exprLevel).toFixed(1)}`);

console.log('\n## GRADES\n');
const c4 = tally.floors > 0;
console.log(`  C3  oracle 8 of 8                      : ${c3pass === 8 ? 'PASS' : 'FAIL'}`);
console.log(`  C1  KP reported                        : ${c1 ? 'PASS' : 'FAIL'}`);
console.log(`  C2  KN not reported as zero-width      : ${c2 ? 'PASS' : 'FAIL'}`);
console.log(`  C4  extractor not dead on real corpus  : ${c4 ? `PASS (${tally.floors} live floors)` : 'FAIL — P2b IS NOT GRADEABLE'}`);
console.log(`  C5  non-literal args refused+counted   : ${c5 ? 'PASS' : 'FAIL'}`);
console.log(`  P1  planted KP in zero-width list      : ${c1 ? 'HIT' : 'REFUTED'}`);
console.log(`  P2a corpus has a zero-width literal    : ${tally.anyLiteralZeroWidth > 0 ? `HIT (${tally.anyLiteralZeroWidth} literals in ${filesWithZeroWidthLiteral.size} files)` : 'REFUTED'}`);
console.log(`  P2b ZERO floors are zero-width-capable : ${!c4 ? 'NOT GRADEABLE (C4 FAIL)' : exprLevel === 0 ? 'HIT' : `REFUTED — ${exprLevel} live`}`);
console.log(`  P3  file-level over-reports by > 2x    : ${exprLevel === 0 ? `NOT GRADEABLE as a ratio (denominator 0); absolute over-report ${fileLevel}` : fileLevel / exprLevel > 2 ? 'HIT' : 'REFUTED'}`);
