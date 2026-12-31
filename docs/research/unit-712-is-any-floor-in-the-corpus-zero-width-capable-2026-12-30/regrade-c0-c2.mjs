#!/usr/bin/env node
/**
 * unit-712 re-grade — C0 and C2 read FAIL in `posthoc-run-1.txt` and BOTH are defects in my own
 * control predicates, not in the thing they grade. Re-graded by RUNNING a corrected predicate, not
 * by re-typing the verdict off the printed row.
 *
 * C0 asserted the captured literal equals slash-x-star-slash-g. `regexLiteralEnd` returns the index just past the
 * CLOSING SLASH and does NOT include flags — so the capture has no `g`, and C0's expectation was wrong.
 * This is material and is re-measured here, not waved through: does dropping the flags change the
 * oracle's answer on the whole flag set?
 *
 * C2 keyed the known negative on `line === 12`. It is on line 11 of the fixture. Re-keyed on the
 * literal's own bytes, which is what the control is actually about.
 *
 * It also measures the denominator leg's over-report, which NOTHING in the post-hoc graded:
 * `stripped[at] === ' '` is true for every blanked byte, including a `/` inside a blanked COMMENT or
 * STRING, so `anyLiteralTotal` is not a count of regex literals.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { stripSource, regexLiteralEnd, blankLongStrings } from '../../../scripts/lib/strip-source.mjs';

const REPO = new URL('../../../', import.meta.url).pathname;
const FIXTURE = new URL('./fixture-planted-floors.mjs.txt', import.meta.url).pathname;

/* ---- C0' : what does regexLiteralEnd actually return, and do flags move the oracle? ---- */

const SRC = "const f = (s) => (s.match(/x*/g) || []).length === 0;";
const at = SRC.indexOf('/x*/');
const end = regexLiteralEnd(SRC, at);
const captured = SRC.slice(at, end);
console.log('## C0\u2032 — regexLiteralEnd\u2019s extent, stated rather than assumed\n');
console.log(`  captured            : ${JSON.stringify(captured)}`);
console.log(`  next byte in source : ${JSON.stringify(SRC[end])}   <- the flag, OUTSIDE the capture`);
const c0a = captured === '/x*/';
console.log(`  C0\u2032a capture is the literal without flags : ${c0a ? 'PASS' : 'FAIL'}`);

// Do flags change `.test('')` for a zero-width-capable body, or for a non-capable one?
const FLAGS = ['', 'g', 'i', 'm', 's', 'u', 'y', 'gim', 'gy'];
let flagInvariant = true;
const rows = [];
for (const body of ['x*', 'x+', '(?:)', '^$', 'a?b?']) {
  const base = new RegExp(body, '').test('');
  for (const fl of FLAGS) {
    let got;
    try { got = new RegExp(body, fl).test(''); } catch (e) { got = `throw:${e.constructor.name}`; }
    if (got !== base) { flagInvariant = false; rows.push(`${body} + '${fl}' -> ${got} (base ${base})`); }
  }
}
console.log(`  C0\u2032b .test('') is flag-invariant over ${FLAGS.length} flag sets x 5 bodies : ${flagInvariant ? 'PASS' : 'FAIL'}`);
for (const r of rows) console.log(`      divergence: ${r}`);
console.log(`  => dropping flags is immaterial to THIS oracle. ${flagInvariant ? 'C0 re-graded MIS-SPECIFIED, detector sound.' : 'C0 is a REAL failure.'}\n`);

/* ---- C2' : the known negative, keyed on its bytes ---- */

const raw = readFileSync(FIXTURE, 'utf8');
const stripped = stripSource(raw, true);
const MATCH_CALL = /\.(match|matchAll)\s*\(/g;
const ZERO_CMP = /\.length\s*(===|!==|==|!=|>|<)\s*(0|1)\b/;
const fx = [];
for (let m; (m = MATCH_CALL.exec(stripped)) !== null; ) {
  const open = m.index + m[0].length - 1;
  let i = open + 1;
  while (i < raw.length && /\s/.test(raw[i])) i += 1;
  let literal = null;
  if (raw[i] === '/' && stripped[i] === ' ') {
    const e = regexLiteralEnd(raw, i);
    if (e !== -1) literal = raw.slice(i, e);
  }
  const semi = stripped.indexOf(';', open); const nl = stripped.indexOf('\n', open);
  const ends = [semi, nl].filter((x) => x !== -1);
  const cmp = ZERO_CMP.exec(stripped.slice(open, ends.length ? Math.min(...ends) : stripped.length));
  fx.push({ line: raw.slice(0, m.index).split('\n').length, literal, floor: Boolean(cmp) });
}
const zw = (l) => { const s = l.lastIndexOf('/'); return new RegExp(l.slice(1, s), l.slice(s + 1)).test(''); };
const kp = fx.find((f) => f.literal === '/x*/');
const kn = fx.find((f) => f.literal === '/x+/');
console.log('## C2\u2032 — the known negative, keyed on its own bytes and not on a line number\n');
console.log(`  fixture lines found : ${fx.map((f) => f.line).join(', ')}  (C2 as written looked for 12)`);
console.log(`  KP /x*/ : line ${kp ? kp.line : '-'} floor=${kp && kp.floor} zeroWidth=${kp ? zw(kp.literal) : '-'}`);
console.log(`  KN /x+/ : line ${kn ? kn.line : '-'} floor=${kn && kn.floor} zeroWidth=${kn ? zw(kn.literal) : '-'}`);
const c1p = Boolean(kp && kp.floor && zw(kp.literal) === true);
const c2p = Boolean(kn && kn.floor && zw(kn.literal) === false);
console.log(`  C1\u2032 : ${c1p ? 'PASS' : 'FAIL'}`);
console.log(`  C2\u2032 : ${c2p ? 'PASS — the two directions split' : 'FAIL'}\n`);

/* ---- C6 (NEW, ungraded in the post-hoc): the denominator leg over-reports ---- */

console.log('## C6 — the denominator key counts blanked COMMENT/STRING slashes as regex literals\n');
const files = execFileSync('git', ['ls-files', '*.mjs'], { cwd: REPO, encoding: 'utf8' }).split('\n').filter(Boolean);
let loose = 0, tight = 0, looseZW = 0, tightZW = 0, looseRefused = 0;
for (const rel of files) {
  const r = readFileSync(REPO + rel, 'utf8');
  const sAll = stripSource(r, true);     // comments AND strings blanked
  const sCmt = stripSource(r, false);    // the other reading
  for (let k = 0; k < r.length; k += 1) {
    if (r[k] !== '/' || sAll[k] !== ' ') continue;
    const e = regexLiteralEnd(r, k);
    if (e === -1) continue;
    const lit = r.slice(k, e);
    loose += 1;
    let z = null;
    try { z = zw(lit); } catch { looseRefused += 1; }
    if (z === true) looseZW += 1;
    // TIGHT: a genuine regex literal is blanked under BOTH readings. A `/` inside a STRING body is
    // blanked only under blankStrings:true; a `/` inside a COMMENT is blanked under both, so this
    // narrows the string case and not the comment case — stated, not overclaimed.
    if (sCmt[k] === ' ') { tight += 1; if (z === true) tightZW += 1; }
  }
}
console.log(`  loose key (stripped[at] === ' ')                : ${loose} candidates, ${looseRefused} uncompilable, ${looseZW} zero-width`);
console.log(`  tight key (blanked under BOTH stripSource reads): ${tight} candidates, ${tightZW} zero-width`);
console.log(`  over-report of the loose key                   : ${loose - tight} candidates (${((1 - tight / loose) * 100).toFixed(1)}%)`);
console.log(`\n  C6 : ${loose !== tight ? 'the loose key DOES over-report — P2a\u2019s 19,256/74 are not a count of regex literals' : 'no difference measured'}`);
console.log(`  P2a re-read under the tight key : ${tightZW > 0 ? `HIT (${tightZW} zero-width candidates)` : 'REFUTED'}`);
console.log(`\n  NOTE: neither key touches P2b. P2b\u2019s liveness rests on C1\u2032 + the 8-of-8 floors that`);
console.log(`  carried a literal and went through the oracle, not on this denominator.`);
