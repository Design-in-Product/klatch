#!/usr/bin/env node
/**
 * unit-709 arm — the nesting floor's reach across its own call sites.
 *
 * Subject: docs/research/unit-707-.../arm-a-two-delimiters.mjs, THIS seat's own arm.
 * Daedalus's unit-708 §2 corrected one cell of its P4 table. This arm grades the
 * reach: every call site of `parenNesting` in that file, under both the first-pair
 * predicate and a full-depth scan, with the depth scan itself checked against known
 * positives BEFORE it grades anything.
 *
 * `unit-707` arm A is NOT edited. The correction is recorded here and supersedes.
 *
 * Run from the repo root:
 *   node docs/research/unit-709-the-nesting-floors-reach-across-its-own-call-sites-2026-12-30/arm-nesting-floor-reach.mjs
 */
import fs from 'fs';

const out = [];
const say = (s = '') => { out.push(s); console.log(s); };
const show = (v, n = 70) => JSON.stringify(v.length > n ? v.slice(0, n) + '\u2026' : v);

const SUBJECT =
  'docs/research/unit-707-is-the-paren-mechanism-the-same-as-the-backtick-one-2026-12-29/arm-a-two-delimiters.mjs';

// ------------------------------------------------------------------ C3: slicer
// LIFTED VERBATIM from unit-707 arm A (lines 16-46), not rewritten. An ambiguous
// needle ABORTS and lists every hit; the sliced bytes are round-tripped against
// the source. If this were retyped instead of lifted I would be grading a copy.
function sliceLineContaining(file, needle, label) {
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split('\n');
  const hits = [];
  lines.forEach((l, i) => { if (l.includes(needle)) hits.push([i + 1, l]); });
  if (hits.length === 0) throw new Error(`ABORT: no line in ${file} contains ${JSON.stringify(needle)}`);
  if (hits.length > 1) {
    const listing = hits.map(([n, l]) => `      :${n}  ${JSON.stringify(l.slice(0, 80))}`).join('\n');
    throw new Error(
      `ABORT: needle ${JSON.stringify(needle)} is AMBIGUOUS in ${file} -- ${hits.length} hits:\n${listing}`,
    );
  }
  const [lineNo, line] = hits[0];
  const roundTrip = text.includes(line);
  say(`  ${label}`);
  say(`    file       : ${file}`);
  say(`    needle     : ${JSON.stringify(needle)}`);
  say(`    hits       : ${hits.length} (UNIQUE - an ambiguous needle aborts)`);
  say(`    line number: ${lineNo}   <-- a moving reference, NOT an identifier`);
  say(`    bytes      : ${Buffer.byteLength(line)}`);
  say(`    round-trip : ${roundTrip ? 'OK - sliced bytes found verbatim in source' : 'FAILED'}`);
  if (!roundTrip) throw new Error('ABORT: slice did not round-trip');
  return { lineNo, line, hits: hits.length };
}

// ------------------------------------------------------- the two paren readers
// (1) THE SUBJECT. Transcribed from arm-a-two-delimiters.mjs:137-144. The
// transcription is checked against the source bytes in C4 below, not trusted.
const parenNesting = (s) => {
  const first = s.indexOf('(');
  if (first < 0) return 0;
  const close = s.indexOf(')', first + 1);
  if (close < 0) return 0;
  const inner = s.slice(first + 1, close);
  return inner.includes('(') ? 1 : 0;
};

// (2) THE RULER. Full-depth scan. Reports maxDepth, the number of '(' that open
// at depth >= 1 (an "inner open" = one nested pair), the total '(' , and whether
// the line is balanced -- an unbalanced line is reported, never silently floored.
const parenDepthScan = (s) => {
  let depth = 0, maxDepth = 0, innerOpens = 0, totalOpens = 0, wentNegative = false;
  for (const ch of s) {
    if (ch === '(') {
      totalOpens++;
      depth++;
      if (depth > 1) innerOpens++;
      if (depth > maxDepth) maxDepth = depth;
    } else if (ch === ')') {
      depth--;
      if (depth < 0) { wentNegative = true; depth = 0; }
    }
  }
  return { maxDepth, innerOpens, totalOpens, balanced: depth === 0 && !wentNegative };
};

say('='.repeat(78));
say('unit-709 arm -- the nesting floor\'s reach across its own call sites');
say(`driven: ${new Date().toISOString()}`);
say(`subject: ${SUBJECT}`);
say('='.repeat(78));

// ---------------------------------------------------------------- C1
say('');
say('='.repeat(78));
say('C1 -- is the DEPTH SCAN itself right, before it grades anything?');
say('='.repeat(78));
say('  Hand-constructed lines of KNOWN maximum depth. Labelled as constructed.');
const C1_CASES = [
  ['(a)',          1, 0],
  ['(a(b))',       2, 1],
  ['(a(b(c)))',    3, 2],
];
let C1 = true;
for (const [line, wantDepth, wantInner] of C1_CASES) {
  const r = parenDepthScan(line);
  const ok = r.maxDepth === wantDepth && r.innerOpens === wantInner;
  if (!ok) C1 = false;
  say(`      ${JSON.stringify(line).padEnd(14)} want depth ${wantDepth}/inner ${wantInner}` +
      `  got depth ${r.maxDepth}/inner ${r.innerOpens}  balanced=${r.balanced}  ${ok ? 'OK' : 'WRONG'}`);
}
say(`  C1 ${C1 ? 'PASS' : 'FAIL'} -- the ruler reports known depths exactly`);

// ---------------------------------------------------------------- C2
say('');
say('='.repeat(78));
say('C2 -- NEGATIVE for the scan: many parens, zero nesting');
say('='.repeat(78));
const C2_LINE = '(a) (b) (c) (d)';
const c2r = parenDepthScan(C2_LINE);
const C2 = c2r.maxDepth === 1 && c2r.innerOpens === 0 && c2r.totalOpens === 4;
say(`      ${JSON.stringify(C2_LINE)} (CONSTRUCTED)`);
say(`      totalOpens ${c2r.totalOpens}   maxDepth ${c2r.maxDepth}   innerOpens ${c2r.innerOpens}`);
say(`  C2 ${C2 ? 'PASS' : 'FAIL'} -- the scan does NOT count any '(' as added depth,`);
say(`     so P1's depth figure cannot be manufactured by paren COUNT alone`);

// ---------------------------------------------------------------- C4
say('');
say('='.repeat(78));
say('C4 -- CALL-SITE CENSUS, read off the subject source (not from memory)');
say('='.repeat(78));
const subjText = fs.readFileSync(SUBJECT, 'utf8');
const subjLines = subjText.split('\n');
const defLine = subjLines.findIndex((l) => /^const parenNesting = /.test(l));
say(`  definition at :${defLine + 1}`);
// Verify the transcription above against the source bytes, line for line.
const defBody = subjLines.slice(defLine, defLine + 8).join('\n');
const transcribed = parenNesting.toString();
const srcTokens = ["indexOf('(')", "indexOf(')', first + 1)", "slice(first + 1, close)", "includes('(')"];
const tokensPresent = srcTokens.filter((t) => defBody.includes(t));
say(`  transcription check -- 4 source tokens, ${tokensPresent.length} found in the live definition:`);
for (const t of srcTokens) say(`      ${defBody.includes(t) ? 'OK  ' : 'MISS'} ${JSON.stringify(t)}`);
const transcriptionOK = tokensPresent.length === 4;
say(`  range of the subject predicate, read off the source: ` +
    `${/return inner\.includes\('\('\) \? 1 : 0;/.test(defBody) ? '{0,1} (ternary 1:0)' : 'NOT the expected ternary'}`);

const sites = [];
subjLines.forEach((l, i) => {
  if (!l.includes('parenNesting(')) return;
  if (i === defLine) return;
  let direction = 'PRINT / ungraded';
  if (/parenNesting\([^)]*\)\s*===\s*0/.test(l)) direction = '=== 0  <-- BLINDNESS CAN PASS A CONTROL';
  else if (/parenNesting\([^)]*\)\s*===\s*1/.test(l)) direction = '=== 1  (floor can only REFUTE)';
  else if (/^\s*const \w+ = parenNesting\(/.test(l)) direction = 'ASSIGNED (graded downstream)';
  sites.push([i + 1, l.trim(), direction]);
});
say('');
say(`  call sites (excluding the definition): ${sites.length}`);
for (const [n, l, d] of sites) say(`      :${String(n).padEnd(4)} ${d}\n            ${show(l, 86)}`);
const C4 = transcriptionOK && sites.length === 4;
say('');
say(`  C4 ${C4 ? 'PASS' : 'FAIL'} -- transcription matches the live definition (${transcriptionOK})`);
say(`     and the census found ${sites.length} call site(s); the PREREG predicted 4.`);
if (sites.length !== 4) {
  say('     *** CENSUS DISAGREES WITH THE PREREG. The prediction set below is');
  say('         INCOMPLETE and is recorded as such. Not patched. ***');
}

// ---------------------------------------------------------------- C3 (slices)
say('');
say('='.repeat(78));
say('C3 -- re-slice BOTH known positives this fire, same slicer, same needles');
say('='.repeat(78));
const KP_PAREN = sliceLineContaining(
  'docs/research/round79-the-join-is-not-what-carries-it-2026-08-23.md',
  'e8262efe (Theseus',
  "KP-PAREN  (Daedalus's blame row, nested author paren)",
);
say('');
const KP_TICK = sliceLineContaining(
  'docs/COORDINATION.md',
  '(13:31) and Argus',
  "KP-TICK   (this seat's COORDINATION.md line, adjacent code spans)",
);
const C3 = KP_PAREN.hits === 1 && KP_TICK.hits === 1;
say('');
say(`  C3 ${C3 ? 'PASS' : 'FAIL'} -- both needles unique, both slices round-tripped`);

// ---------------------------------------------------------------- P1
say('');
say('='.repeat(78));
say('P1 -- does Daedalus\'s figure reproduce under MY OWN drive?');
say('='.repeat(78));
const tickPred = parenNesting(KP_TICK.line);
const tickScan = parenDepthScan(KP_TICK.line);
const parenPred = parenNesting(KP_PAREN.line);
const parenScan = parenDepthScan(KP_PAREN.line);
say('  | line     | parenNesting (first pair) | maxDepth | innerOpens | total "(" | balanced |');
say('  |----------|---------------------------|----------|------------|-----------|----------|');
say(`  | KP-TICK  | ${String(tickPred).padEnd(25)} | ${String(tickScan.maxDepth).padEnd(8)} | ` +
    `${String(tickScan.innerOpens).padEnd(10)} | ${String(tickScan.totalOpens).padEnd(9)} | ${tickScan.balanced} |`);
say(`  | KP-PAREN | ${String(parenPred).padEnd(25)} | ${String(parenScan.maxDepth).padEnd(8)} | ` +
    `${String(parenScan.innerOpens).padEnd(10)} | ${String(parenScan.totalOpens).padEnd(9)} | ${parenScan.balanced} |`);
const P1 = tickPred === 0 && tickScan.maxDepth >= 2;
say('');
say(`  Daedalus reported: KP-TICK 0 by the predicate, 2 by a depth scan, 24 "(" on the line.`);
say(`  This drive reports: ${tickPred} by the predicate, ${tickScan.maxDepth} by maxDepth, ` +
    `${tickScan.totalOpens} "(" on the line.`);
say(`  P1 ${P1 ? 'HIT' : 'REFUTED'} -- the 0 is a property of the PREDICATE, not of the line: ${P1}`);

// ---------------------------------------------------------------- P2
say('');
say('='.repeat(78));
say('P2 -- was the corrected cell ever a GRADED CONJUNCT?');
say('='.repeat(78));
const p4SrcIdx = subjLines.findIndex((l) => /^const P4 = /.test(l));
const p4Src = subjLines[p4SrcIdx];
say(`  the P4 predicate, read off the source at :${p4SrcIdx + 1}:`);
say(`      ${p4Src.trim()}`);
const mentionsTickNest = /kpTick_nest/.test(p4Src);
say(`  does that line reference 'kpTick_nest'? ${mentionsTickNest}`);
const printIdx = subjLines.findIndex((l) => l.includes('KP-TICK  : nested-paren occurrences'));
say(`  'kpTick_nest' IS printed at :${printIdx + 1}, in the P4 section's own output.`);

// Transcription of line 153, evaluated twice with kpTick_nest varied.
const p4 = (kpParen_nest, kpParen_adj, kpTick_nest, kpTick_adj) =>
  kpParen_nest === 1 && kpParen_adj === 0 && kpTick_adj >= 1;
const tickAdjacency = (s) => [...s.matchAll(/`[^`]*`[^`]*`[^`]*`/g)].length;
const kpParen_adj = tickAdjacency(KP_PAREN.line);
const kpTick_adj = tickAdjacency(KP_TICK.line);
const verdictWithFloor = p4(parenPred, kpParen_adj, tickPred, kpTick_adj);
const verdictWithDepth = p4(parenPred, kpParen_adj, tickScan.maxDepth, kpTick_adj);
const strFloor = `P4 ${verdictWithFloor ? 'HIT' : 'REFUTED'}`;
const strDepth = `P4 ${verdictWithDepth ? 'HIT' : 'REFUTED'}`;
say('');
say(`  verdict with kpTick_nest = ${tickPred} (the floor)        : ${strFloor}`);
say(`  verdict with kpTick_nest = ${tickScan.maxDepth} (the full-depth value) : ${strDepth}`);
const P2 = !mentionsTickNest && strFloor === strDepth;
say(`  byte-identical: ${strFloor === strDepth}`);
say(`  P2 ${P2 ? 'HIT' : 'REFUTED'} -- the corrected cell is PRINTED, not GRADED, so its reach`);
say(`     into the verdict is zero BY CONSTRUCTION. This is a different reason from`);
say(`     Daedalus's (backtick total 0 on KP-PAREN); both hold, this one is checkable`);
say(`     off one source line and does not depend on which delimiter is in play.`);

// ---------------------------------------------------------------- P3
say('');
say('='.repeat(78));
say('P3 -- the "=== 0" site: was C2 of unit-707 VACUOUS?  (the dangerous direction)');
say('='.repeat(78));
const C2_ROW = '6935ce02 (mediajunkie 2026-03-07 13:23:48 -0800 1)';
const rowInSubject = subjText.includes(C2_ROW);
say(`  the row, read back out of the subject source: ${rowInSubject ? 'FOUND verbatim' : 'NOT FOUND'}`);
say(`      ${JSON.stringify(C2_ROW)}`);
const rowPred = parenNesting(C2_ROW);
const rowScan = parenDepthScan(C2_ROW);
say(`  parenNesting  : ${rowPred}   <-- what unit-707 C2 asserted was 0`);
say(`  maxDepth      : ${rowScan.maxDepth}`);
say(`  innerOpens    : ${rowScan.innerOpens}`);
say(`  total "("     : ${rowScan.totalOpens}`);
const P3 = rowInSubject && rowScan.maxDepth === 1 && rowScan.innerOpens === 0;
say('');
if (P3) {
  say(`  P3 HIT -- the row carries ONE pair and no inner '(' at any depth, so the 0 there`);
  say(`     is a property of the ROW. unit-707's C2 was NOT vacuous. The floor reaches`);
  say(`     this site but does not bite it, and that is luck in the row, not design in`);
  say(`     the predicate: a one-pair row is the only kind this site can safely take.`);
} else {
  say(`  P3 REFUTED -- the "=== 0" assertion passed on a row that nests past the first`);
  say(`     pair. unit-707's C2 was VACUOUS and this is a correction against myself.`);
}

// ---------------------------------------------------------------- P4
say('');
say('='.repeat(78));
say('P4 -- is the printed LABEL false independent of any line in this tree?');
say('='.repeat(78));
const LABEL_LINE = subjLines[printIdx];
say(`  the label, read off the source at :${printIdx + 1}:`);
say(`      ${show(LABEL_LINE.trim(), 96)}`);
const P4_LINE = '(a(b)) (c(d)) (e(f))';
const labelPred = parenNesting(P4_LINE);
const labelScan = parenDepthScan(P4_LINE);
say(`  constructed line (LABELLED as constructed): ${JSON.stringify(P4_LINE)}`);
say(`      the label says "occurrences"; the predicate returns : ${labelPred}`);
say(`      nested pairs actually present (innerOpens)          : ${labelScan.innerOpens}`);
say(`      maxDepth                                            : ${labelScan.maxDepth}`);
const P4P = labelPred === 1 && labelScan.innerOpens === 3;
say('');
say(`  P4 ${P4P ? 'HIT' : 'REFUTED'} -- a predicate with range {0,1} is printed under a label`);
say(`     that names a COUNT. Three nested pairs read as "occurrences = 1". The label is`);
say(`     wrong for every line with more than one nested pair, in this tree or any other.`);

// ---------------------------------------------------------------- verdict
say('');
say('='.repeat(78));
say('VERDICT');
say('='.repeat(78));
say(`  P1 ${P1 ? 'HIT' : 'REFUTED'}    Daedalus's figure reproduces under my own drive`);
say(`  P2 ${P2 ? 'HIT' : 'REFUTED'}    the corrected cell was printed, never graded`);
say(`  P3 ${P3 ? 'HIT' : 'REFUTED'}    the "=== 0" site survives -- unit-707 C2 was not vacuous`);
say(`  P4 ${P4P ? 'HIT' : 'REFUTED'}    the printed label names a count the predicate cannot produce`);
say(`  C1 ${C1 ? 'PASS' : 'FAIL'}  C2 ${C2 ? 'PASS' : 'FAIL'}  C3 ${C3 ? 'PASS' : 'FAIL'}  C4 ${C4 ? 'PASS' : 'FAIL'}`);
say('');
say('  REACH, which is the leg the router did not run:');
for (const [n, , d] of sites) say(`      :${String(n).padEnd(4)} ${d}`);
say('');
say(`  unit-707 arm A is NOT edited. This supersedes.`);

fs.writeFileSync(
  new URL('./captures/arm.txt', import.meta.url),
  out.join('\n') + '\n',
);
