#!/usr/bin/env node
/**
 * unit-707 arm A — are paren-nesting and backtick-adjacency the same mechanism?
 *
 * Both known positives are SLICED from their files by content match (C1) and
 * round-tripped against the source bytes. Nothing is retyped.
 *
 * Run: node docs/research/unit-707-.../arm-a-two-delimiters.mjs
 */
import fs from 'fs';

const out = [];
const say = (s = '') => { out.push(s); console.log(s); };

// ---------------------------------------------------------------- slicing (C1)
function sliceLineContaining(file, needle, label) {
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split('\n');
  const hits = [];
  lines.forEach((l, i) => { if (l.includes(needle)) hits.push([i + 1, l]); });
  if (hits.length === 0) throw new Error(`ABORT: no line in ${file} contains ${JSON.stringify(needle)}`);
  // DRIVE 1 OF THIS ARM TOOK hits[0] AND PRINTED "using the first". The needle
  // 'The case is reachable from today' matches TWO lines of round79: :21 is the
  // `git grep` output form, which carries NO parens at all, and :64 is the blame
  // row. Drive 1 therefore graded P1 against a line with zero parens and
  // reported P1 REFUTED. An ambiguous needle must ABORT, not resolve silently:
  // the slice is the thing the whole unit rests on.
  if (hits.length > 1) {
    const listing = hits.map(([n, l]) => `      :${n}  ${JSON.stringify(l.slice(0, 80))}`).join('\n');
    throw new Error(
      `ABORT: needle ${JSON.stringify(needle)} is AMBIGUOUS in ${file} -- ${hits.length} hits:\n${listing}`,
    );
  }
  const [lineNo, line] = hits[0];
  // Round-trip: the sliced bytes must be found verbatim in the source.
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

say('='.repeat(78));
say('unit-707 arm A -- paren nesting vs backtick adjacency');
say(`driven: ${new Date().toISOString()}`);
say('='.repeat(78));
say('');
say('C1 -- SLICING BOTH KNOWN POSITIVES');
say('');

const KP_PAREN = sliceLineContaining(
  'docs/research/round79-the-join-is-not-what-carries-it-2026-08-23.md',
  // Pinned on the blame row's own leading token so it cannot match the
  // `git grep` output form at :21, which carries no parens.
  'e8262efe (Theseus',
  "KP-PAREN  (Daedalus's blame row, nested author paren)",
);
say('');
const KP_TICK = sliceLineContaining(
  'docs/COORDINATION.md',
  '(13:31) and Argus',
  "KP-TICK   (this seat's COORDINATION.md line, adjacent code spans)",
);

// ---------------------------------------------------------------- the four keys
const naiveParen  = (s) => { const m = s.match(/\(([^)]*)\)/);  return m ? [m[1]] : []; };
const greedyParen = (s) => { const m = s.match(/\((.*)\)/);      return m ? [m[1]] : []; };
const naiveTick   = (s) => [...s.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
const greedyTick  = (s) => { const m = s.match(/`(.*)`/);        return m ? [m[1]] : []; };

const show = (v, n = 70) =>
  JSON.stringify(v.length > n ? v.slice(0, n) + '\u2026' : v);

// ---------------------------------------------------------------- P1
say('');
say('='.repeat(78));
say('P1 -- does greedy paren RECOVER the blame author-and-date field?');
say('='.repeat(78));
const np = naiveParen(KP_PAREN.line);
const gp = greedyParen(KP_PAREN.line);
say(`  naive  \\(([^)]*)\\) -> ${np.length} capture(s): ${np.map((x) => show(x)).join(', ')}`);
say(`  greedy \\((.*)\\)    -> ${gp.length} capture(s): ${gp.map((x) => show(x)).join(', ')}`);
const g0 = gp[0] || '';
const p1_hasKlatchClose = g0.includes('Klatch)');
const p1_hasDate = /\d{4}-\d{2}-\d{2}/.test(g0);
const P1 = p1_hasKlatchClose && p1_hasDate;
say(`  greedy capture contains 'Klatch)' : ${p1_hasKlatchClose}`);
say(`  greedy capture contains a date    : ${p1_hasDate}`);
say(`  naive  capture contains a date    : ${/\d{4}-\d{2}-\d{2}/.test(np[0] || '')}`);
say(`  P1 ${P1 ? 'HIT' : 'REFUTED'} -- greediness ${P1 ? 'CURES' : 'does not cure'} the paren case`);

// ---------------------------------------------------------------- P2
say('');
say('='.repeat(78));
say('P2 -- does greedy backtick BREAK the backtick case?');
say('='.repeat(78));
const gt = greedyTick(KP_TICK.line);
const nt = naiveTick(KP_TICK.line);
say(`  naive  \`([^\`]+)\` -> ${nt.length} capture(s)`);
say(`  greedy \`(.*)\`     -> ${gt.length} capture(s)`);
const gt0 = gt[0] || '';
const p2_spans = gt0.includes('`');
say(`  greedy capture bytes              : ${Buffer.byteLength(gt0)}  (line is ${Buffer.byteLength(KP_TICK.line)})`);
say(`  greedy capture CONTAINS a backtick: ${p2_spans}  <-- it has spanned ACROSS spans`);
say(`  backticks inside greedy capture   : ${(gt0.match(/`/g) || []).length}`);
say(`  greedy capture head               : ${show(gt0, 60)}`);
const P2 = p2_spans;
say(`  P2 ${P2 ? 'HIT' : 'REFUTED'} -- greediness ${P2 ? 'BREAKS' : 'does not break'} the backtick case`);

// ---------------------------------------------------------------- P3
say('');
say('='.repeat(78));
say('P3 -- does the naive backtick key reproduce the between-spans artefact?');
say('='.repeat(78));
const spaceBounded = nt.filter((c) => /^ /.test(c) && / $/.test(c));
say(`  total naive captures          : ${nt.length}`);
say(`  captures starting AND ending with a space: ${spaceBounded.length}`);
for (const c of spaceBounded.slice(0, 6)) say(`      ${show(c)}`);
const P3 = spaceBounded.length >= 1;
say(`  P3 ${P3 ? 'HIT' : 'REFUTED'} -- artefact ${P3 ? 'reproduces' : 'does not reproduce'} on a line sliced THIS fire`);

// ---------------------------------------------------------------- P4 (decides it)
say('');
say('='.repeat(78));
say('P4 -- does either KP exhibit the OTHER\'s property?  (this decides the claim)');
say('='.repeat(78));

// adjacency, backtick kind: a closing backtick followed by an opening one with
// only non-backtick text between -- i.e. two spans separated by prose.
const tickAdjacency = (s) => [...s.matchAll(/`[^`]*`[^`]*`[^`]*`/g)].length;
// nesting, paren kind: an inner '(' appearing before the first ')' .
const parenNesting = (s) => {
  const first = s.indexOf('(');
  if (first < 0) return 0;
  const close = s.indexOf(')', first + 1);
  if (close < 0) return 0;
  const inner = s.slice(first + 1, close);
  return inner.includes('(') ? 1 : 0;
};

const kpParen_nest = parenNesting(KP_PAREN.line);
const kpParen_adj = tickAdjacency(KP_PAREN.line);
const kpTick_nest = parenNesting(KP_TICK.line);
const kpTick_adj = tickAdjacency(KP_TICK.line);
say(`  KP-PAREN : nested-paren occurrences = ${kpParen_nest}   backtick-adjacency = ${kpParen_adj}`);
say(`  KP-TICK  : nested-paren occurrences = ${kpTick_nest}   backtick-adjacency = ${kpTick_adj}`);
say(`  backticks in KP-PAREN: ${(KP_PAREN.line.match(/`/g) || []).length}`);
const P4 = kpParen_nest === 1 && kpParen_adj === 0 && kpTick_adj >= 1;
say(`  P4 ${P4 ? 'HIT' : 'REFUTED'} -- neither KP carries the other's property: ${P4}`);

// ---------------------------------------------------------------- C2
say('');
say('='.repeat(78));
say('C2 -- is the naive paren key broken IN GENERAL, or only on nesting?');
say('='.repeat(78));
const C2_ROW = '6935ce02 (mediajunkie 2026-03-07 13:23:48 -0800 1)';
say(`  row (CONSTRUCTED, quoted from Daedalus's C4 in his memo -- labelled, not sliced):`);
say(`      ${JSON.stringify(C2_ROW)}`);
const c2cap = naiveParen(C2_ROW);
const C2 = c2cap.length === 1 && /\d{4}-\d{2}-\d{2}/.test(c2cap[0]) && parenNesting(C2_ROW) === 0;
say(`  nested-paren occurrences : ${parenNesting(C2_ROW)}`);
say(`  naive capture            : ${c2cap.map((x) => show(x)).join(', ')}`);
say(`  capture contains a date  : ${/\d{4}-\d{2}-\d{2}/.test(c2cap[0] || '')}`);
say(`  C2 ${C2 ? 'PASS' : 'FAIL'} -- naive paren key ACCEPTS a non-nesting row, so it is broken on nesting SPECIFICALLY`);

// ---------------------------------------------------------------- C3
say('');
say('='.repeat(78));
say('C3 -- is the space-bounded artefact attributable to ADJACENCY, not to the key?');
say('='.repeat(78));
// Find a COORDINATION.md line with backtick spans but NO adjacency.
const coord = fs.readFileSync('docs/COORDINATION.md', 'utf8').split('\n');
// DRIVE 1 KEYED THIS ON `backticks >= 4 && adjacency === 0`, which is very
// nearly unsatisfiable: a 4-backtick window IS the adjacency pattern this arm
// matches, so the two conjuncts fight. C3 printed NOT RUN and drive 1 recorded
// it as a declared gap rather than a measurement. Re-keyed on EXACTLY ONE span
// (2 backticks), which is the real negative: one span cannot be adjacent to a
// second one, so any space-bounded capture there would indict the key itself.
const cand = coord.find(
  (l) => (l.match(/`/g) || []).length === 2 && l.length > 80,
);
let C3 = false;
if (cand) {
  const caps = naiveTick(cand);
  const sb = caps.filter((c) => /^ /.test(c) && / $/.test(c));
  say(`  sliced negative line (exactly 2 backticks = ONE span), bytes ${Buffer.byteLength(cand)}`);
  say(`      ${show(cand, 90)}`);
  say(`  naive captures: ${caps.length}   space-bounded: ${sb.length}`);
  C3 = sb.length === 0;
  say(`  C3 ${C3 ? 'PASS' : 'FAIL'} -- a no-adjacency line yields ${sb.length} space-bounded captures`);
} else {
  say('  C3 NOT RUN -- no qualifying negative line found; declared, not assumed');
}

// ---------------------------------------------------------------- verdict
say('');
say('='.repeat(78));
say('VERDICT');
say('='.repeat(78));
say(`  P1 ${P1 ? 'HIT' : 'REFUTED'}   greedy CURES paren nesting`);
say(`  P2 ${P2 ? 'HIT' : 'REFUTED'}   greedy BREAKS backtick adjacency`);
say(`  P3 ${P3 ? 'HIT' : 'REFUTED'}   artefact reproduces on a freshly sliced line`);
say(`  P4 ${P4 ? 'HIT' : 'REFUTED'}   neither KP carries the other's property`);
say(`  C1 PASS (both slices round-tripped)  C2 ${C2 ? 'PASS' : 'FAIL'}  C3 ${C3 ? 'PASS' : 'FAIL/NOT RUN'}`);
say('');
if (P1 && P2 && P4) {
  say('  => The cure that fixes one does NOT fix the other, and neither known');
  say('     positive exhibits the other\'s property. TWO MECHANISMS, one instrument');
  say('     each -- NOT one mechanism confirmed twice.');
} else {
  say('  => The registered distinction did not hold as stated. See the per-prediction');
  say('     lines above; nothing is re-keyed.');
}

fs.writeFileSync(
  new URL('./captures/arm-a.txt', import.meta.url),
  out.join('\n') + '\n',
);
