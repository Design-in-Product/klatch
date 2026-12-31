#!/usr/bin/env node
/**
 * unit-712 post-hoc — the same census, with the arm's own defect cured.
 *
 * Committed before its first run. The arm (`46dcf569`) is a dated record and is NOT edited.
 *
 * ## What run 1 proved, and it was about the instrument
 *
 * `regexLiteralArgs` was 0 of 1,993 match calls. Measured cause:
 *
 *     raw      "const f = (s) => (s.match(/x*\/g) || []).length === 0;"
 *     stripped "const f = (s) => (s.match(    g) || []).length === 0;"
 *
 * `stripSource` blanks a regex literal ENTIRELY — body AND both delimiters — and `blankStrings`
 * does not control it (byte-identical under `true` and `false`). The arm tested `stripped[i] === '/'`
 * and ran `regexLiteralEnd` on the stripped text, where the `/` has been replaced by a space.
 * The PREREG said the literal's bytes come from the RAW text at the stripped match's offset. The arm
 * did not do that. The defect is mine and it is a slip against my own prereg, not a lib fault.
 *
 * ## The cure, and why it is stronger than what the PREREG asked for
 *
 * `raw[at] === '/' && stripped[at] === ' '` is not merely a workaround — it is a PRECISE detector
 * for "a regex literal that `stripSource`'s own scanner recognised here". It keeps the whole point of
 * reading the call site out of stripped text (a regex inside a comment or a string cannot supply a
 * false site, because the stripper blanked it as a comment/string first and its `/` is then NOT at a
 * position the scanner marked as a regex) while reading the argument from bytes that can be compiled.
 *
 * The denominator leg is re-keyed on the same detector instead of the arm's hand-rolled opener
 * regex, which found 10 literals in 1,055 files and is self-evidently dead too.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { stripSource, regexLiteralEnd } from '../../../scripts/lib/strip-source.mjs';

const REPO = new URL('../../../', import.meta.url).pathname;
const FIXTURE = new URL('./fixture-planted-floors.mjs.txt', import.meta.url).pathname;

function zeroWidthCapable(/** @type {string} */ literal) {
  const lastSlash = literal.lastIndexOf('/');
  if (lastSlash <= 0) return { refused: 'unparseable-literal' };
  try {
    return { zeroWidth: new RegExp(literal.slice(1, lastSlash), literal.slice(lastSlash + 1)).test('') };
  } catch (e) {
    return { refused: `uncompilable: ${e.message.slice(0, 50)}` };
  }
}

/** C0 — the cure's own known positive, checked before it grades anything. */
const C0_SRC = "const f = (s) => (s.match(/x*/g) || []).length === 0;";
const C0_STRIPPED = stripSource(C0_SRC, true);
const c0at = C0_SRC.indexOf('/x*/');
const c0 = C0_SRC[c0at] === '/' && C0_STRIPPED[c0at] === ' '
  && C0_SRC.slice(c0at, regexLiteralEnd(C0_SRC, c0at)) === '/x*/g';
console.log(`## C0 — raw-offset detector on a hand-built line: ${c0 ? 'PASS' : 'FAIL'}`);
console.log(`   raw[at]='${C0_SRC[c0at]}' stripped[at]='${C0_STRIPPED[c0at]}' literal='${C0_SRC.slice(c0at, regexLiteralEnd(C0_SRC, c0at))}'\n`);

const MATCH_CALL = /\.(match|matchAll)\s*\(/g;
const ZERO_CMP = /\.length\s*(===|!==|==|!=|>|<)\s*(0|1)\b/;

function floorsIn(/** @type {string} */ raw, /** @type {string} */ path) {
  const stripped = stripSource(raw, true);
  const out = [];
  MATCH_CALL.lastIndex = 0;
  for (let m; (m = MATCH_CALL.exec(stripped)) !== null; ) {
    const openParen = m.index + m[0].length - 1;
    let i = openParen + 1;
    while (i < raw.length && /\s/.test(raw[i])) i += 1;

    let literal = null;
    let argKind;
    // THE CURE: the site came from `stripped`, the argument's bytes come from `raw`.
    if (raw[i] === '/' && stripped[i] === ' ') {
      const end = regexLiteralEnd(raw, i);
      if (end === -1) argKind = 'regex-unterminated-on-line';
      else { literal = raw.slice(i, end); argKind = 'regex-literal'; }
    } else if (raw[i] === '/') {
      argKind = 'slash-not-marked-as-regex';   // a division, or a position the scanner declined
    } else if (raw.startsWith('new RegExp', i)) {
      argKind = 'new-RegExp';
    } else {
      argKind = 'non-literal';
    }

    const semi = stripped.indexOf(';', openParen);
    const nl = stripped.indexOf('\n', openParen);
    const ends = [semi, nl].filter((x) => x !== -1);
    const extentEnd = ends.length ? Math.min(...ends) : stripped.length;
    const cmp = ZERO_CMP.exec(stripped.slice(openParen, extentEnd));

    out.push({
      path, line: raw.slice(0, m.index).split('\n').length, argKind, literal,
      extentAsserted: ends.length > 0, extentChars: extentEnd - openParen,
      cmp: cmp ? cmp[0].replace(/\s+/g, ' ') : null,
      flooredAgainstZero: Boolean(cmp) && (cmp[2] === '0'
        ? ['===', '!==', '==', '!=', '>'].includes(cmp[1])
        : cmp[1] === '<'),
    });
  }
  return out;
}

console.log('## C1 / C2 / C5 — the planted fixture (NOT in the population)\n');
const fx = floorsIn(readFileSync(FIXTURE, 'utf8'), 'fixture');
for (const f of fx) {
  const z = f.literal ? zeroWidthCapable(f.literal) : { refused: f.argKind };
  console.log(`  :${String(f.line).padStart(3)}  arg=${f.argKind.padEnd(12)} lit=${String(f.literal).padEnd(8)} cmp=${String(f.cmp).padEnd(15)} floor=${f.flooredAgainstZero} -> ${JSON.stringify(z)}`);
}
const kp = fx.find((f) => f.line === 6);
const kn = fx.find((f) => f.line === 12);
const kpZ = kp && kp.literal ? zeroWidthCapable(kp.literal) : null;
const knZ = kn && kn.literal ? zeroWidthCapable(kn.literal) : null;
const c1 = Boolean(kp && kp.flooredAgainstZero && kpZ && kpZ.zeroWidth === true);
const c2 = Boolean(kn && kn.flooredAgainstZero && knZ && knZ.zeroWidth === false);
const c5 = Boolean(fx.find((f) => f.argKind === 'new-RegExp') && fx.find((f) => f.argKind === 'non-literal'));
console.log(`\n  C1 (KP reported as a zero-width floor): ${c1 ? 'PASS' : 'FAIL'}`);
console.log(`  C2 (KN is a floor but NOT zero-width):  ${c2 ? 'PASS' : 'FAIL'}`);
console.log(`  C5 (non-literal args refused by kind):  ${c5 ? 'PASS' : 'FAIL'}\n`);

const files = execFileSync('git', ['ls-files', '*.mjs'], { cwd: REPO, encoding: 'utf8' }).split('\n').filter(Boolean);
const t = {
  files: files.length, matchCalls: 0, regexLiteralArgs: 0, newRegExpArgs: 0, nonLiteralArgs: 0,
  slashNotRegex: 0, unterminated: 0, floors: 0, floorsWithLiteral: 0,
  floorsExtentAsserted: 0, floorsZeroWidth: 0, floorsRefusedByOracle: 0,
  anyLiteralTotal: 0, anyLiteralZeroWidth: 0, anyLiteralRefused: 0,
};
const zeroWidthFloors = []; const oracleRefusals = []; const allFloors = [];
const filesWithZW = new Set(); const filesWithFloor = new Set();

for (const rel of files) {
  const raw = readFileSync(REPO + rel, 'utf8');
  const stripped = stripSource(raw, true);

  // Denominator, same detector.
  for (let at = 0; at < raw.length; at += 1) {
    if (raw[at] !== '/' || stripped[at] !== ' ') continue;
    const end = regexLiteralEnd(raw, at);
    if (end === -1) continue;
    const z = zeroWidthCapable(raw.slice(at, end));
    t.anyLiteralTotal += 1;
    if ('refused' in z) t.anyLiteralRefused += 1;
    else if (z.zeroWidth) { t.anyLiteralZeroWidth += 1; filesWithZW.add(rel); }
    at = end - 1;
  }

  for (const f of floorsIn(raw, rel)) {
    t.matchCalls += 1;
    if (f.argKind === 'regex-literal') t.regexLiteralArgs += 1;
    else if (f.argKind === 'new-RegExp') t.newRegExpArgs += 1;
    else if (f.argKind === 'non-literal') t.nonLiteralArgs += 1;
    else if (f.argKind === 'slash-not-marked-as-regex') t.slashNotRegex += 1;
    else t.unterminated += 1;

    if (!f.flooredAgainstZero) continue;
    t.floors += 1; filesWithFloor.add(rel); allFloors.push(f);
    if (f.extentAsserted) t.floorsExtentAsserted += 1;
    if (!f.literal) continue;
    t.floorsWithLiteral += 1;
    const z = zeroWidthCapable(f.literal);
    if ('refused' in z) { t.floorsRefusedByOracle += 1; oracleRefusals.push({ ...f, why: z.refused }); }
    else if (z.zeroWidth) { t.floorsZeroWidth += 1; zeroWidthFloors.push(f); }
  }
}

console.log('## The corpus census\n');
for (const [k, v] of Object.entries(t)) console.log(`  ${k.padEnd(24)} ${v}`);

console.log('\n## Every floor found, with its argument kind (C4 is read off THIS, not off a total)\n');
for (const f of allFloors) console.log(`  ${f.path}:${f.line}  arg=${f.argKind.padEnd(12)} lit=${String(f.literal).padEnd(26)} ${f.cmp}`);

console.log('\n## P2b — live zero-width-capable floors\n');
if (!zeroWidthFloors.length) console.log('  (none)');
for (const f of zeroWidthFloors) console.log(`  ${f.path}:${f.line}  ${f.literal}  ${f.cmp}`);

console.log('\n## Oracle refusals among floors (published, not folded in)\n');
if (!oracleRefusals.length) console.log('  (none)');
for (const f of oracleRefusals) console.log(`  ${f.path}:${f.line}  ${f.literal}  ${f.why}`);

const fileLevel = [...filesWithFloor].filter((f) => filesWithZW.has(f)).length;
console.log('\n## P3 — file-level co-occurrence vs expression-level keying\n');
console.log(`  files holding BOTH a zero-width literal and a zero-floor : ${fileLevel}`);
console.log(`  floors whose OWN argument is zero-width-capable          : ${t.floorsZeroWidth}`);

console.log('\n## GRADES\n');
// C4 RE-KEYED: the arm's C4 was `floors > 0`, one stage upstream of the leg P2b rests on.
const c4 = t.floorsWithLiteral > 0;
console.log(`  C0  raw-offset detector                : ${c0 ? 'PASS' : 'FAIL'}`);
console.log(`  C1  KP reported                        : ${c1 ? 'PASS' : 'FAIL'}`);
console.log(`  C2  KN not in zero-width list          : ${c2 ? 'PASS' : 'FAIL'}`);
console.log(`  C4' floors WITH A LITERAL > 0          : ${c4 ? `PASS (${t.floorsWithLiteral} of ${t.floors})` : `FAIL — P2b NOT GRADEABLE (${t.floors} floors, 0 with a literal)`}`);
console.log(`  C5  non-literal args refused+counted   : ${c5 ? 'PASS' : 'FAIL'}`);
console.log(`  P1  planted KP in zero-width list      : ${c1 ? 'HIT' : 'REFUTED'}`);
console.log(`  P2a corpus has a zero-width literal    : ${t.anyLiteralZeroWidth > 0 ? `HIT (${t.anyLiteralZeroWidth} literals, ${filesWithZW.size} files)` : 'REFUTED'}`);
console.log(`  P2b ZERO floors are zero-width-capable : ${!c4 ? 'NOT GRADEABLE' : t.floorsZeroWidth === 0 ? 'HIT' : `REFUTED — ${t.floorsZeroWidth} live`}`);
console.log(`  P3  file-level over-reports by > 2x    : ${t.floorsZeroWidth === 0 ? `NOT GRADEABLE as a ratio (denominator 0); absolute over-report ${fileLevel}` : fileLevel / t.floorsZeroWidth > 2 ? 'HIT' : 'REFUTED'}`);
