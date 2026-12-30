#!/usr/bin/env node
/**
 * unit-708 arm B — POST-HOC, and it indicts arm A's own P3 figure.
 *
 * Arm A's P3 printed `BOTH = 4645` and then printed its first eight members, and
 * ALL EIGHT ARE PNG SCREENSHOTS. Arm A read 120,604,976 bytes over 10,460 tracked
 * files as utf8 — image bytes included — and reading a binary as text manufactures
 * "lines" that satisfy any delimiter shape. Arm A's C4 even PRINTED the evidence
 * ("files containing a raw NUL 32") and the prose beside it argued the opposite:
 * that reading through a NUL was a virtue because it avoided git's binary screen.
 * It is the screen that was right.
 *
 * THIS ARM DOES NOT AMEND ARM A. Arm A and its capture stay as driven. This one
 * re-measures the same classes over TEXT files only and prints both figures.
 *
 * Binary test: git's own — a NUL byte in the first 8000 bytes. Reported with its
 * own limit: it is a heuristic, not a type system.
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const out = [];
const say = (s = '') => { out.push(s); console.log(s); };

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
process.chdir(ROOT);

say('='.repeat(78));
say("unit-708 arm B -- arm A's P3 figure counted binary files as text");
say(`driven: ${new Date().toISOString()}`);
say(`root  : ${ROOT}`);
say('='.repeat(78));

const parenNesting_depth = (s) => {
  let depth = 0, nested = 0;
  for (const ch of s) {
    if (ch === '(') { if (depth >= 1) nested += 1; depth += 1; }
    else if (ch === ')') { if (depth > 0) depth -= 1; }
  }
  return nested;
};
const tickAdjacency = (s) => [...s.matchAll(/`[^`]*`[^`]*`[^`]*`/g)].length;

const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8', maxBuffer: 1 << 28 })
  .split('\0').filter(Boolean);

let binFiles = 0, txtFiles = 0, binBytes = 0, txtBytes = 0;
let bothText = 0, bothBinary = 0, nestOnlyText = 0, adjOnlyText = 0;
const bothTextSample = [];
const binSample = [];

for (const f of tracked) {
  let buf;
  try { buf = fs.readFileSync(f); } catch { continue; }
  // git's own heuristic: NUL within the first 8000 bytes => binary.
  const head = buf.subarray(0, 8000);
  const isBinary = head.includes(0);
  const text = buf.toString('utf8');
  const ls = text.split('\n');
  let localBoth = 0;
  for (let i = 0; i < ls.length; i += 1) {
    const n = parenNesting_depth(ls[i]) >= 1;
    const a = tickAdjacency(ls[i]) >= 1;
    if (n && a) {
      localBoth += 1;
      if (!isBinary && bothTextSample.length < 10) bothTextSample.push(`${f}:${i + 1}`);
    } else if (!isBinary) {
      if (n) nestOnlyText += 1; else if (a) adjOnlyText += 1;
    }
  }
  if (isBinary) {
    binFiles += 1; binBytes += buf.length; bothBinary += localBoth;
    if (localBoth > 0 && binSample.length < 6) binSample.push(`${f}  (+${localBoth})`);
  } else {
    txtFiles += 1; txtBytes += buf.length; bothText += localBoth;
  }
}

say('');
say('POPULATION SPLIT (git heuristic: NUL in the first 8000 bytes)');
say(`  tracked files      : ${tracked.length}`);
say(`  BINARY             : ${binFiles} files, ${binBytes} bytes`);
say(`  TEXT               : ${txtFiles} files, ${txtBytes} bytes`);
say('');
say('THE BOTH CLASS, SPLIT');
say(`  BOTH from BINARY files : ${bothBinary}`);
for (const s of binSample) say(`      ${s}`);
say(`  BOTH from TEXT files   : ${bothText}`);
for (const s of bothTextSample) say(`      ${s}`);
say(`  arm A reported         : ${bothBinary + bothText}   (the two above, summed)`);
say('');
say('TEXT-ONLY SINGLE-PROPERTY CLASSES (arm A conflated these too)');
say(`  nesting ONLY   : ${nestOnlyText}`);
say(`  adjacency ONLY : ${adjOnlyText}`);
say('');
const shareBin = bothBinary / (bothBinary + bothText);
say(`  share of arm A's BOTH that is image bytes: ${(shareBin * 100).toFixed(1)}%`);
say('');
say(`  P3's DIRECTION SURVIVES: ${bothText > 0 ? 'YES -- co-occurrence is non-empty in TEXT alone' : 'NO -- every BOTH member was a binary'}`);
say(`  P3's FIGURE DOES NOT: arm A's ${bothBinary + bothText} is not a count of prose lines.`);
say('');
say('LIMIT, stated not buried: the NUL-in-first-8000 test is git\'s heuristic and');
say('nothing more. A binary with a clean 8000-byte head reads as TEXT here, and a');
say('text file carrying an early NUL reads as BINARY -- docs/COORDINATION.md carries');
say('a raw NUL at byte 683,856, PAST the window, so it correctly reads TEXT.');
say('='.repeat(78));

const dest = 'docs/research/unit-708-two-delimiter-mechanisms-cooccurrence-2026-12-30/captures/arm-b.txt';
fs.writeFileSync(dest, out.join('\n') + '\n');
console.log(`\ncapture written: ${dest}`);
