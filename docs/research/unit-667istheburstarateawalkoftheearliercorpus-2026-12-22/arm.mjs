#!/usr/bin/env node
/**
 * unit-667 — Is T1's burst a rate? A walk of the earlier arm corpus.
 *
 * Subject: every `*.mjs` under `docs/research/unit-*\/`, excluding this unit's own directory.
 * Question: how many of those arms carry an UNGUARDED positional locator — the shape T1
 * (`docs/operations/arm-locator-conventions-theseus-2026-12-21.md`) is about?
 *
 * CONVENTION T1 APPLIED TO THIS ARM ITSELF (PREREG P7). Every locator in this file counts its
 * matches and refuses:
 *   - the self-exclusion anchor must match exactly one directory, or the walk refuses;
 *   - the three known-positive paths must each resolve to exactly one file, or the walk refuses;
 *   - no `indexOf`-shaped locator is used to find anything in this file.
 * unit-663's defect was a census counting its own documentation. A census OF that defect that
 * committed it would be unreadable, so the exclusion is counted and printed rather than assumed.
 *
 * WHAT IS AND IS NOT IN THE HEADLINE, declared here and repeated in stdout:
 *   HEADLINE kinds (string-position locators): `.indexOf(` / `.lastIndexOf(` used for POSITION,
 *     `.search(`, `.match(` consumed as a single match, `.exec(` consumed as a single match.
 *   DIFFERENTIATED OUT, not fused into the headline:
 *     - MEMBERSHIP `indexOf`: a site whose result is compared against -1 / 0 (`=== -1`, `!== -1`,
 *       `< 0`, `>= 0`). That is a predicate, not a locator; a wrong predicate shows up as a MISS,
 *       which T1 §"Scope and limits" explicitly excludes from the class.
 *     - ARRAY kinds (`.find(`, `.findIndex(`): reported in their own bucket and NOT in the headline.
 *       Ordinary JS collection access would otherwise make a fall-through bucket absorb the corpus.
 *
 * GUARD MEASURE — needle-level, not proximity, and the limit is stated rather than hidden:
 *   A site is GUARDED iff the *text of its needle argument* also appears inside a count-and-refuse
 *   form in the same file (`<hay>.split(<needle>).length - 1`, or a `matchAll(<needle>)` whose
 *   result's length is taken). A proximity window would over-report; needle identity is decidable.
 *   It still does NOT prove the guard dominates the call — that is the closure-depth problem T1
 *   names as unattempted. `fileHasCountGuard` is reported separately for exactly that reason, and
 *   PREREG P3 predicts the two disagree inside unit-665's own arm.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const RESEARCH = join(ROOT, 'docs/research');
const SELF_DIR = 'unit-667istheburstarateawalkoftheearliercorpus-2026-12-22';
const BURST_DIRS_RE = /-2026-12-2[12]$/; // the burst day + Daedalus's 12-22 application unit

const KNOWN = {
  'unit-665 §4.1 (indexOf locator)': 'docs/research/unit-665canaclosingparenjointhestatementpositionkey-2026-12-21/arm.mjs',
  'unit-664 §4 (prose regex)': 'docs/research/unit-664doesawrappedverdictsurvivestatementposition-2026-12-21/arm.mjs',
  'unit-663 §P6 (grep-scope census)': 'docs/research/unit-663doesawrappedverdictmeanthecallisheld-2026-12-21/arm.mjs',
};

function refuse(msg) {
  console.error(`REFUSED: ${msg}`);
  process.exit(3);
}

/** Count-and-refuse, T1's mechanical form, used for every locator in this file. */
function exactlyOne(list, what) {
  if (list.length !== 1) refuse(`${what} matched ${list.length} time(s), expected exactly 1`);
  return list[0];
}

// ---- population -------------------------------------------------------------------------------

const allDirs = readdirSync(RESEARCH).filter((d) => d.startsWith('unit-'));
const selfHits = allDirs.filter((d) => d === SELF_DIR);
const selfDir = exactlyOne(selfHits, "this unit's own directory (self-exclusion anchor)");

const burstDirs = allDirs.filter((d) => BURST_DIRS_RE.test(d) && d !== selfDir);
const earlierDirs = allDirs.filter((d) => !BURST_DIRS_RE.test(d) && d !== selfDir);

function mjsUnder(dir) {
  const out = [];
  const walk = (p) => {
    for (const e of readdirSync(p)) {
      const full = join(p, e);
      if (statSync(full).isDirectory()) walk(full);
      else if (e.endsWith('.mjs')) out.push(full);
    }
  };
  walk(dir);
  return out;
}

const earlierFiles = earlierDirs.flatMap((d) => mjsUnder(join(RESEARCH, d))).sort();
const burstFiles = burstDirs.flatMap((d) => mjsUnder(join(RESEARCH, d))).sort();
const selfFiles = mjsUnder(join(RESEARCH, selfDir));

// ---- the detector -----------------------------------------------------------------------------

/** Extract the balanced first-argument source text starting at the `(` index. */
function firstArg(src, openIdx) {
  let depth = 0;
  for (let i = openIdx; i < src.length; i++) {
    const c = src[i];
    if (c === '(') depth++;
    else if (c === ')') {
      depth--;
      if (depth === 0) return src.slice(openIdx + 1, i).trim();
    } else if (depth === 1 && c === ',') return src.slice(openIdx + 1, i).trim();
  }
  return null;
}

const MEMBERSHIP_TAIL = /^\s*(?:[!=]==?\s*-\s*1|<\s*0|>=\s*0|>\s*-\s*1|===\s*-1|!==\s*-1)/;

const KINDS = [
  { kind: 'indexOf', re: /\.indexOf\s*\(/g, headline: true },
  { kind: 'lastIndexOf', re: /\.lastIndexOf\s*\(/g, headline: true },
  { kind: 'search', re: /\.search\s*\(/g, headline: true },
  { kind: 'match', re: /\.match\s*\(/g, headline: true },
  { kind: 'exec', re: /\.exec\s*\(/g, headline: true },
  { kind: 'find', re: /\.find\s*\(/g, headline: false },
  { kind: 'findIndex', re: /\.findIndex\s*\(/g, headline: false },
];

/** Needles appearing inside a count-and-refuse form in this file. */
function guardedNeedles(src) {
  const needles = new Set();
  const splitRe = /\.split\s*\(/g;
  let m;
  while ((m = splitRe.exec(src)) !== null) {
    const open = m.index + m[0].length - 1;
    const arg = firstArg(src, open);
    if (arg === null) continue;
    // does a `.length - 1` follow the close of this split call?
    const close = src.indexOf(')', open + arg.length);
    const tail = src.slice(close + 1, close + 40);
    if (/^\s*\.length\s*-\s*1/.test(tail)) needles.add(arg);
  }
  const allRe = /\.matchAll\s*\(/g;
  while ((m = allRe.exec(src)) !== null) {
    const open = m.index + m[0].length - 1;
    const arg = firstArg(src, open);
    if (arg !== null) needles.add(arg);
  }
  return needles;
}

const FILE_GUARD_RE = /(?:\.length\s*-\s*1|matched\s+\$\{[^}]*\}\s*time|expected exactly 1|expected exactly one)/;

function scan(absPath) {
  const src = readFileSync(absPath, 'utf8');
  const guarded = guardedNeedles(src);
  const fileHasCountGuard = FILE_GUARD_RE.test(src);
  const sites = [];
  for (const { kind, re, headline } of KINDS) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(src)) !== null) {
      const open = m.index + m[0].length - 1;
      const arg = firstArg(src, open);
      const line = src.slice(0, m.index).split('\n').length;
      let role = 'POSITION';
      if (kind === 'indexOf' || kind === 'lastIndexOf' || kind === 'findIndex') {
        const close = src.indexOf(')', open + (arg === null ? 0 : arg.length));
        if (MEMBERSHIP_TAIL.test(src.slice(close + 1, close + 20))) role = 'MEMBERSHIP';
      }
      sites.push({
        kind,
        headline,
        role,
        line,
        needle: arg === null ? '<unparsed>' : arg,
        guarded: arg !== null && guarded.has(arg),
      });
    }
  }
  const headlineSites = sites.filter((s) => s.headline && s.role === 'POSITION');
  return {
    path: relative(ROOT, absPath),
    fileHasCountGuard,
    sites,
    locators: headlineSites.length,
    unguarded: headlineSites.filter((s) => !s.guarded).length,
    membership: sites.filter((s) => s.role === 'MEMBERSHIP').length,
    arrayKind: sites.filter((s) => !s.headline).length,
  };
}

// ---- drive ------------------------------------------------------------------------------------

const rows = earlierFiles.map(scan);
const burstRows = burstFiles.map(scan);

console.log('U667 POPULATION');
console.log(`U667 CONTROL  excludedSelf=${selfFiles.length} selfDir=${selfDir}`);
console.log(`U667 CONTROL  dirs=${allDirs.length} earlierDirs=${earlierDirs.length} burstDirs=${burstDirs.length}`);
console.log(`U667 CONTROL  files=${earlierFiles.length} burstFiles=${burstFiles.length}`);

const withUnguarded = rows.filter((r) => r.unguarded > 0);
const zeroLocators = rows.filter((r) => r.locators === 0);
const totalHeadline = rows.reduce((a, r) => a + r.locators, 0);
const totalUnguarded = rows.reduce((a, r) => a + r.unguarded, 0);
const totalGuarded = totalHeadline - totalUnguarded;
const totalMembership = rows.reduce((a, r) => a + r.membership, 0);
const totalArray = rows.reduce((a, r) => a + r.arrayKind, 0);
const guardFilesButUnguardedSites = rows.filter((r) => r.fileHasCountGuard && r.unguarded > 0);

console.log('');
console.log('U667 HEADLINE');
console.log(`U667 ROW  earlierCorpus files=${earlierFiles.length} withUnguardedLocator=${withUnguarded.length} zeroLocatorFiles=${zeroLocators.length}`);
console.log(`U667 ROW  sites headline=${totalHeadline} unguarded=${totalUnguarded} guarded=${totalGuarded}`);
console.log(`U667 ROW  differentiatedOut membershipIndexOf=${totalMembership} arrayKinds=${totalArray}`);
console.log(`U667 ROW  disagreement fileHasCountGuard&&unguardedSite=${guardFilesButUnguardedSites.length}`);

console.log('');
console.log('U667 PER-KIND (headline sites only, POSITION role)');
for (const { kind, headline } of KINDS) {
  if (!headline) continue;
  const n = rows.reduce((a, r) => a + r.sites.filter((s) => s.kind === kind && s.role === 'POSITION').length, 0);
  const u = rows.reduce((a, r) => a + r.sites.filter((s) => s.kind === kind && s.role === 'POSITION' && !s.guarded).length, 0);
  console.log(`U667 KIND  ${kind.padEnd(12)} sites=${String(n).padStart(4)} unguarded=${String(u).padStart(4)}`);
}

console.log('');
console.log('U667 KNOWN POSITIVES / REACH (PREREG P2, P3, P6)');
for (const [label, p] of Object.entries(KNOWN)) {
  const hits = [...earlierFiles, ...burstFiles].filter((f) => relative(ROOT, f) === p);
  const abs = exactlyOne(hits, `known-positive path ${p}`);
  const r = scan(abs);
  console.log(
    `U667 KP  ${label.padEnd(34)} locators=${r.locators} unguarded=${r.unguarded} fileHasCountGuard=${r.fileHasCountGuard}`,
  );
}

console.log('');
console.log('U667 TOP FILES BY UNGUARDED SITE COUNT (first 15)');
for (const r of [...withUnguarded].sort((a, b) => b.unguarded - a.unguarded).slice(0, 15)) {
  console.log(`U667 FILE  unguarded=${String(r.unguarded).padStart(3)} guard=${r.fileHasCountGuard ? 'Y' : 'N'} ${r.path}`);
}

console.log('');
console.log('U667 LIMITS, printed with the figures and not only in the docblock');
console.log('U667 LIMIT  GUARDED is needle-identity inside one file. It does NOT prove a guard dominates the call.');
console.log('U667 LIMIT  One call-level key approximates T1\'s class. A prose regex or a grep scope is in the class and invisible here.');
console.log('U667 LIMIT  A POSITION site is not automatically a DEFECT: a locator over a needle that genuinely occurs once is correct-by-luck, not refused. This is an UPPER BOUND on T1 exposure, never a defect count.');
console.log('U667 LIMIT  Membership indexOf and array find/findIndex are reported above and deliberately kept OUT of the headline.');
