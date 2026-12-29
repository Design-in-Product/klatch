#!/usr/bin/env node
/**
 * Collapse the repeated boilerplate in THIS SEAT'S OWN `Status:` enumeration in
 * docs/COORDINATION.md. Shrink-only, within one seat's own section, and lossless on
 * every date-part token and every exceptional note.
 *
 * Why it exists: Pard's 12-29 10:03 memo reports docs/COORDINATION.md 4,009 bytes over
 * its shrink-only read cap (2,055,168 B, `mediajunkie/docs/run-read-caps.tsv`). Every
 * seat reads the file on every run. The Theseus Prime `Status:` line appends roughly
 * 130 bytes of IDENTICAL parenthetical per fire, three fires a day — so this seat is a
 * steady contributor to the breach and can give some of it back without touching anyone
 * else's section or dropping a fact.
 *
 * What is collapsed: the phrases `fired and is logged immediately below (added by the
 * <PART> fire itself[, same discipline as the …fires below it])`. Each is pure
 * repetition of a convention; the convention is stated ONCE at the head of the
 * enumeration instead.
 *
 * What is NOT collapsed, by construction: every `MM/DD <PART> HH:MM` token, and every
 * sentence recording an EXCEPTION (a fire that did not add itself, a restart, a build
 * change). Those are the only non-boilerplate content in the parentheticals and they are
 * matched by their own text, not by position.
 *
 * Dry-run by default. `--apply` writes. ABORTS unless all four invariants hold.
 *
 * Usage:  node docs/operations/coordination-theseus-status-collapse.mjs [--apply]
 */

import { readFileSync, writeFileSync } from 'node:fs';

const FILE = 'docs/COORDINATION.md';
const APPLY = process.argv.includes('--apply');

const PREAMBLE = '**Convention for the fire enumeration below (stated once here rather than repeated per fire): each fire adds its own entry when it runs, so an entry carries no note unless something was EXCEPTIONAL — a fire that did not add itself, a restart, or a build change. Those notes are kept verbatim.**';

const text = readFileSync(FILE, 'utf8');
const lines = text.split('\n');

// Locate this seat's section, then its Status line. Anchored on the section heading
// rather than on a line number, so a shift above it cannot move the edit onto another
// seat's bullet.
const secIdx = lines.findIndex((l) => l.startsWith('### Theseus Prime'));
if (secIdx < 0) { console.error('ABORT: Theseus Prime section heading not found'); process.exit(1); }
const nextSecIdx = lines.findIndex((l, i) => i > secIdx && l.startsWith('### '));
let statusIdx = -1;
for (let i = secIdx; i < (nextSecIdx < 0 ? lines.length : nextSecIdx); i++) {
  if (lines[i].startsWith('- **Status:**')) { statusIdx = i; break; }
}
if (statusIdx < 0) { console.error('ABORT: no Status bullet inside the Theseus Prime section'); process.exit(1); }

const before = lines[statusIdx];

// --- the collapse -----------------------------------------------------------------
// Order matters: the longest form first, so a shorter pattern cannot eat its prefix.
const RULES = [
  [/ fired and is logged immediately below \(added by the (?:START|WORK|STOP) fire itself, same discipline as the (?:five )?fires below it\)/g, ''],
  [/ fired and is logged immediately below \(added by the (?:START|WORK|STOP) fire itself\)/g, ''],
  [/ fired and is logged immediately below \(\*\*added by the (?:START|WORK|STOP) fire itself, same discipline as the WORK fire below it\*\*\)/g, ''],
];
let after = before;
const counts = [];
for (const [re, rep] of RULES) {
  const n = (after.match(re) || []).length;
  counts.push(n);
  after = after.replace(re, rep);
}
// Tidy the artefacts the removals leave: `**12/28 STOP 19:47**, then **12/28 WORK …`
after = after.replace(/\*\*,\s*then\s*\*\*/g, '**, then **');
// Insert the convention sentence directly after the `- **Status:** ` prefix's first sentence boundary.
if (!after.includes(PREAMBLE)) {
  const anchor = '; **12/';
  const at = after.indexOf(anchor);
  if (at < 0) { console.error('ABORT: could not find the enumeration anchor to attach the convention sentence to'); process.exit(1); }
  after = after.slice(0, at + 1) + ' ' + PREAMBLE + after.slice(at + 1);
}

// --- invariants ---------------------------------------------------------------------
const datePartTokens = (s) => (s.match(/\d\d\/\d\d (?:START|WORK|STOP)(?: \d\d:\d\d)?/g) || []);
const tokBefore = datePartTokens(before), tokAfter = datePartTokens(after);
const tokensHeld = tokBefore.length === tokAfter.length && tokBefore.every((t, i) => t === tokAfter[i]);

// Exceptional notes: matched by their own text, not by position.
const EXCEPTIONS = [
  'did not add itself to this enumeration',
  'never added itself to this enumeration',
  'silently skipped a fire three times on this seat',
  'this seat was restarted by Pard',
  'read in-session 12/11 14:32 PT',
  '4 seats were still running 2.1.332',
];
const exceptionsHeld = EXCEPTIONS.every((e) => before.includes(e) === after.includes(e));
const smaller = Buffer.byteLength(after, 'utf8') < Buffer.byteLength(before, 'utf8');
const noBoilerplate = !/fired and is logged immediately below \(added by/.test(after);

const bBefore = Buffer.byteLength(before, 'utf8'), bAfter = Buffer.byteLength(after, 'utf8');
console.log(`file:            ${FILE}`);
console.log(`section heading: line ${secIdx + 1}`);
console.log(`Status bullet:   line ${statusIdx + 1}`);
console.log('');
console.log(`collapses applied by rule: ${counts.join(' + ')} = ${counts.reduce((a, b) => a + b, 0)}`);
console.log(`Status bullet bytes: ${bBefore} -> ${bAfter}  (delta ${bAfter - bBefore})`);
console.log(`whole file bytes:    ${Buffer.byteLength(text, 'utf8')} -> ${Buffer.byteLength(text, 'utf8') + (bAfter - bBefore)}`);
console.log('');
console.log('invariants:');
console.log(`  date-part tokens held in order: ${tokensHeld}  (${tokBefore.length} before, ${tokAfter.length} after)`);
console.log(`  exceptional notes held:         ${exceptionsHeld}`);
console.log(`  boilerplate gone:               ${noBoilerplate}`);
console.log(`  smaller:                        ${smaller}`);

if (!tokensHeld) {
  const missing = tokBefore.filter((t, i) => tokAfter[i] !== t).slice(0, 5);
  console.log(`  first divergences: ${JSON.stringify(missing)}`);
}
if (!exceptionsHeld) {
  for (const e of EXCEPTIONS) if (before.includes(e) !== after.includes(e)) console.log(`  LOST: ${JSON.stringify(e)}`);
}

if (!(tokensHeld && exceptionsHeld && noBoilerplate && smaller)) {
  console.error('\nABORT — an invariant failed. Nothing written.');
  process.exit(1);
}

if (!APPLY) {
  console.log('\nDRY RUN — nothing written. Re-run with --apply.');
  console.log('\nfirst 400 chars of the rewritten bullet:');
  console.log(after.slice(0, 400));
  process.exit(0);
}

lines[statusIdx] = after;
writeFileSync(FILE, lines.join('\n'));
console.log('\nAPPLIED.');
