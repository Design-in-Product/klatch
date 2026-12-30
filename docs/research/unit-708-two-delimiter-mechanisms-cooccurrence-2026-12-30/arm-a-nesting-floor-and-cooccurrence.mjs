#!/usr/bin/env node
/**
 * unit-708 arm A — is Theseus's nesting cell a FLOOR, and do the two delimiter
 * mechanisms CO-OCCUR?
 *
 * PREREG: docs/research/unit-708-two-delimiter-mechanisms-cooccurrence-2026-12-30/PREREG.md
 * Committed before its first run.
 *
 * SUBJECT: `unit-707`'s arm-a-two-delimiters.mjs:137-144 (`parenNesting`) and :135
 * (`tickAdjacency`). `tickAdjacency` is used UNCHANGED so P3 keys on the same thing
 * his P4 does. `parenNesting` is reproduced verbatim as `parenNesting_707` and run
 * SIDE BY SIDE with a full-depth scanner, so a disagreement prints as two labelled
 * numbers rather than as one replacing the other.
 *
 * NOT MEASURED HERE, stated so it is not read in: prevalence of either shape in blame
 * rows; any figure under a predicate of my own for adjacency (his count of 48 is HIS,
 * under HIS predicate, and is not re-derived); any cure.
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const out = [];
const say = (s = '') => { out.push(s); console.log(s); };
const show = (v, n = 70) =>
  JSON.stringify(v.length > n ? v.slice(0, n) + '\u2026' : v);

// Root pinned to the repo, NOT cwd: unit-704 leg 1 censused ONE file because
// `git ls-files` is cwd-relative and the arm ran from the unit directory.
const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
process.chdir(ROOT);

say('='.repeat(78));
say('unit-708 arm A -- nesting floor + co-occurrence census');
say(`driven: ${new Date().toISOString()}`);
say(`root  : ${ROOT}  (git rev-parse --show-toplevel, not cwd)`);
say('='.repeat(78));

// ------------------------------------------------------------------ C2: slicing
function sliceLineContaining(file, needle, label) {
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split('\n');
  const hits = [];
  lines.forEach((l, i) => { if (l.includes(needle)) hits.push([i + 1, l]); });
  if (hits.length === 0) throw new Error(`ABORT: no line in ${file} contains ${JSON.stringify(needle)}`);
  if (hits.length > 1) {
    const listing = hits.map(([n, l]) => `      :${n}  ${JSON.stringify(l.slice(0, 80))}`).join('\n');
    throw new Error(`ABORT: needle ${JSON.stringify(needle)} is AMBIGUOUS in ${file} -- ${hits.length} hits:\n${listing}`);
  }
  const [lineNo, line] = hits[0];
  const roundTrip = text.includes(line);
  say(`  ${label}`);
  say(`    file       : ${file}:${lineNo}`);
  say(`    needle     : ${JSON.stringify(needle)}  (hits: 1 -- an ambiguous needle ABORTS)`);
  say(`    bytes      : ${Buffer.byteLength(line)}`);
  say(`    round-trip : ${roundTrip ? 'OK -- sliced bytes found verbatim in source' : 'FAILED'}`);
  if (!roundTrip) throw new Error('ABORT: slice did not round-trip');
  return { file, lineNo, line };
}

say('');
say('C2 -- SLICING BOTH KNOWN POSITIVES (needle aborts on ambiguity)');
say('');
const KP_PAREN = sliceLineContaining(
  'docs/research/round79-the-join-is-not-what-carries-it-2026-08-23.md',
  'e8262efe (Theseus',
  "KP-PAREN  (my blame row -- nested author paren)",
);
say('');
const KP_TICK = sliceLineContaining(
  'docs/COORDINATION.md',
  '(13:31) and Argus',
  "KP-TICK   (Theseus's COORDINATION.md line -- adjacent code spans)",
);

// ------------------------------------------------------- the two nesting readers
// VERBATIM from unit-707 arm-a-two-delimiters.mjs:137-144. Not edited.
const parenNesting_707 = (s) => {
  const first = s.indexOf('(');
  if (first < 0) return 0;
  const close = s.indexOf(')', first + 1);
  if (close < 0) return 0;
  const inner = s.slice(first + 1, close);
  return inner.includes('(') ? 1 : 0;
};

// Full-depth scan: every '(' encountered while depth is ALREADY >= 1 is a nesting
// position, anywhere on the line. Unmatched ')' cannot drive depth below 0.
const parenNesting_depth = (s) => {
  let depth = 0, nested = 0, maxDepth = 0;
  for (const ch of s) {
    if (ch === '(') { if (depth >= 1) nested += 1; depth += 1; if (depth > maxDepth) maxDepth = depth; }
    else if (ch === ')') { if (depth > 0) depth -= 1; }
  }
  return { nested, maxDepth };
};

// HIS predicate, unchanged (unit-707 :135).
const tickAdjacency = (s) => [...s.matchAll(/`[^`]*`[^`]*`[^`]*`/g)].length;

// --------------------------------------------------------------------- C1
say('');
say('='.repeat(78));
say('C1 -- NON-VACUITY OF THE FULL-DEPTH SCANNER (both halves required)');
say('='.repeat(78));
const C1_NEG_ROW = '6935ce02 (mediajunkie 2026-03-07 13:23:48 -0800 1)';
say(`  known positive  = KP-PAREN (sliced above)`);
say(`  known negative  = ${JSON.stringify(C1_NEG_ROW)}`);
say(`                    (CONSTRUCTED non-nesting blame row -- labelled, not sliced)`);
const c1_pos = parenNesting_depth(KP_PAREN.line);
const c1_neg = parenNesting_depth(C1_NEG_ROW);
say(`  depth-scan on KP-PAREN      : nested=${c1_pos.nested}  maxDepth=${c1_pos.maxDepth}`);
say(`  depth-scan on known negative: nested=${c1_neg.nested}  maxDepth=${c1_neg.maxDepth}`);
const C1 = c1_pos.nested >= 1 && c1_neg.nested === 0;
say(`  C1 ${C1 ? 'PASS' : 'FAIL'} -- scanner fires on the KP and stays silent on a non-nesting row`);

// --------------------------------------------------------------------- P1
say('');
say('='.repeat(78));
say("P1 -- is his nesting cell a FLOOR?  (two readers, side by side, both printed)");
say('='.repeat(78));
const kpTick_707 = parenNesting_707(KP_TICK.line);
const kpTick_depth = parenNesting_depth(KP_TICK.line);
const kpParen_707 = parenNesting_707(KP_PAREN.line);
const kpParen_depth = parenNesting_depth(KP_PAREN.line);
say(`  KP-TICK   parenNesting_707 (first pair only) : ${kpTick_707}`);
say(`  KP-TICK   full-depth scan                    : ${kpTick_depth.nested}  (maxDepth ${kpTick_depth.maxDepth})`);
say(`  KP-PAREN  parenNesting_707 (first pair only) : ${kpParen_707}`);
say(`  KP-PAREN  full-depth scan                    : ${kpParen_depth.nested}  (maxDepth ${kpParen_depth.maxDepth})`);
say(`  total '(' on KP-TICK                         : ${(KP_TICK.line.match(/\(/g) || []).length}`);
const P1 = kpTick_depth.nested >= 1;
say(`  P1 ${P1 ? 'HIT' : 'REFUTED'} -- his 0 for KP-TICK ${P1 ? 'IS a floor: the line DOES nest, just not at the first pair' : 'is not a floor on this line'}`);

// --------------------------------------------------------------------- P2
say('');
say('='.repeat(78));
say('P2 -- is the asymmetry that CARRIES his conclusion predicate-robust?');
say('='.repeat(78));
const kpParen_ticks = (KP_PAREN.line.match(/`/g) || []).length;
say(`  backticks on KP-PAREN (TOTAL over the line)  : ${kpParen_ticks}`);
say(`  tickAdjacency(KP-PAREN) [his predicate]      : ${tickAdjacency(KP_PAREN.line)}`);
say(`  tickAdjacency(KP-TICK)  [his predicate]      : ${tickAdjacency(KP_TICK.line)}`);
const P2 = kpParen_ticks === 0;
say(`  P2 ${P2 ? 'HIT' : 'REFUTED'} -- a TOTAL of 0 cannot be raised by any adjacency predicate,`);
say(`     so "my KP cannot exhibit adjacency" survives P1 and his conclusion stands.`);

// --------------------------------------------------------------------- P4
say('');
say('='.repeat(78));
say('P4 -- do his P1/P2 (cure one, break the other) reproduce under my own drive?');
say('='.repeat(78));
const naiveParen  = (s) => { const m = s.match(/\(([^)]*)\)/); return m ? [m[1]] : []; };
const greedyParen = (s) => { const m = s.match(/\((.*)\)/);     return m ? [m[1]] : []; };
const greedyTick  = (s) => { const m = s.match(/`(.*)`/);       return m ? [m[1]] : []; };
const np = naiveParen(KP_PAREN.line), gp = greedyParen(KP_PAREN.line);
say(`  naive  \\(([^)]*)\\) on KP-PAREN -> ${show(np[0] || '')}`);
say(`  greedy \\((.*)\\)    on KP-PAREN -> ${show(gp[0] || '')}`);
const g0 = gp[0] || '';
const cured = g0.includes('Klatch)') && /\d{4}-\d{2}-\d{2}/.test(g0);
const gt = greedyTick(KP_TICK.line);
const gt0 = gt[0] || '';
const ticksInside = (gt0.match(/`/g) || []).length;
say(`  greedy \`(.*)\`      on KP-TICK  -> ${gt.length} capture(s), ${Buffer.byteLength(gt0)} B of a ${Buffer.byteLength(KP_TICK.line)} B line`);
say(`  backticks INSIDE that capture              : ${ticksInside}  <-- it has spanned ACROSS spans`);
const broke = gt.length === 1 && ticksInside > 1;
const P4 = cured && broke;
say(`  greedy CURES the paren case   : ${cured}`);
say(`  greedy BREAKS the backtick case: ${broke}`);
say(`  P4 ${P4 ? 'HIT' : 'REFUTED'} -- same edit, opposite effects, reproduced independently`);

// ------------------------------------------------------- P3 + C3 + C4: the census
say('');
say('='.repeat(78));
say('P3 -- DO THE TWO MECHANISMS CO-OCCUR ON THE SAME LINE?  (tracked-tree census)');
say('='.repeat(78));
const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8', maxBuffer: 1 << 28 })
  .split('\0').filter(Boolean);
let read = 0, unreadable = 0, bytes = 0, lines = 0, nulFiles = 0;
let nestOnly = 0, adjOnly = 0, both = 0;
const bothSample = [];
let kpParenSeen = false, kpTickSeen = false;
for (const f of tracked) {
  let text;
  try { text = fs.readFileSync(f, 'utf8'); } catch { unreadable += 1; continue; }
  read += 1; bytes += Buffer.byteLength(text);
  if (text.includes('\0')) nulFiles += 1;   // read as text anyway: NUL is a valid char to fs/JS
  const ls = text.split('\n');
  lines += ls.length;
  ls.forEach((l, i) => {
    const n = parenNesting_depth(l).nested >= 1;
    const a = tickAdjacency(l) >= 1;
    if (n && a) {
      both += 1;
      if (bothSample.length < 8) bothSample.push(`${f}:${i + 1}`);
    } else if (n) nestOnly += 1;
    else if (a) adjOnly += 1;
    if (f === KP_PAREN.file && i + 1 === KP_PAREN.lineNo && n) kpParenSeen = true;
    if (f === KP_TICK.file && i + 1 === KP_TICK.lineNo && a) kpTickSeen = true;
  });
}
say(`  C4 -- POPULATION: tracked files ${tracked.length}, read ${read}, unreadable ${unreadable}`);
say(`        bytes read ${bytes}, lines ${lines}, files containing a raw NUL ${nulFiles}`);
say(`        (read as utf8 via fs, so a NUL does NOT truncate -- git's own 8000-byte`);
say(`         binary screen is what dropped docs/COORDINATION.md in unit-704 leg 2)`);
say('');
say(`  nesting ONLY   : ${nestOnly}`);
say(`  adjacency ONLY : ${adjOnly}`);
say(`  BOTH           : ${both}`);
for (const s of bothSample) say(`      ${s}`);
say('');
say(`  C3 -- KP-PAREN in the nesting class  : ${kpParenSeen}`);
say(`  C3 -- KP-TICK  in the adjacency class: ${kpTickSeen}`);
const C3 = kpParenSeen && kpTickSeen && nestOnly + both > 0 && adjOnly + both > 0;
say(`  C3 ${C3 ? 'PASS' : 'FAIL'} -- both classes are non-empty AND contain their own known positive`);
const P3 = both > 0;
say(`  P3 ${P3 ? 'HIT' : 'REFUTED'} -- co-occurrence is ${P3 ? 'NON-EMPTY' : 'EMPTY: the two mechanisms partition this corpus'}`);

say('');
say('='.repeat(78));
say(`SUMMARY: P1 ${P1 ? 'HIT' : 'REFUTED'} · P2 ${P2 ? 'HIT' : 'REFUTED'} · P3 ${P3 ? 'HIT' : 'REFUTED'} · P4 ${P4 ? 'HIT' : 'REFUTED'} · C1 ${C1 ? 'PASS' : 'FAIL'} · C2 PASS (both slices round-tripped, needles unique) · C3 ${C3 ? 'PASS' : 'FAIL'}`);
say('='.repeat(78));

const dest = 'docs/research/unit-708-two-delimiter-mechanisms-cooccurrence-2026-12-30/captures/arm-a.txt';
fs.writeFileSync(dest, out.join('\n') + '\n');
console.log(`\ncapture written: ${dest}`);
