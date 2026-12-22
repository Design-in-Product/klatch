#!/usr/bin/env node
/**
 * unit-667 post-hoc re-key — two defects found by driving `arm.mjs`, measured rather than described.
 *
 * DEFECT 1 (my own headline over-reports). The PREREG says the headline counts "`.match(` consumed
 * as a single match" and "`.exec(` consumed as a single match". `arm.mjs` counts EVERY `.match(` and
 * EVERY `.exec(`, including the two forms that are the OPPOSITE of a positional locator:
 *   - `while ((m = re.exec(src)) !== null)` — an iteration over all matches;
 *   - `.match(/…/g)` — returns every match, not a position.
 * An iteration is not a resolution by position and cannot resolve wrongly, so counting it inflates
 * exposure. This re-key reports both the inflated and the strict figure; the strict one is the claim.
 *
 * DEFECT 2 (my P6 reach measure is at the wrong granularity). P6 predicted the detector's reach over
 * T1's three named instances is 1 of 3. `arm.mjs` reports all three FILES with unguarded sites — but
 * a file-level row cannot say whether the site it found is the site T1 names. This re-key prints the
 * per-site lines for the two files whose named instance is NOT an indexOf, so the distinction between
 * "found the file" and "found the instance" is readable off the output instead of argued in prose.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const RESEARCH = join(ROOT, 'docs/research');
const SELF_DIR = 'unit-667istheburstarateawalkoftheearliercorpus-2026-12-22';
const BURST_RE = /-2026-12-2[12]$/;

function refuse(m) { console.error(`REFUSED: ${m}`); process.exit(3); }
function exactlyOne(l, what) { if (l.length !== 1) refuse(`${what} matched ${l.length} time(s), expected exactly 1`); return l[0]; }

const dirs = readdirSync(RESEARCH).filter((d) => d.startsWith('unit-'));
exactlyOne(dirs.filter((d) => d === SELF_DIR), 'self-exclusion anchor');
const earlier = dirs.filter((d) => !BURST_RE.test(d) && d !== SELF_DIR);

function mjsUnder(dir) {
  const out = [];
  const walk = (p) => { for (const e of readdirSync(p)) { const f = join(p, e); if (statSync(f).isDirectory()) walk(f); else if (e.endsWith('.mjs')) out.push(f); } };
  walk(dir); return out;
}
const files = earlier.flatMap((d) => mjsUnder(join(RESEARCH, d))).sort();

function firstArg(src, open) {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    const c = src[i];
    if (c === '(') depth++;
    else if (c === ')') { depth--; if (depth === 0) return src.slice(open + 1, i).trim(); }
    else if (depth === 1 && c === ',') return src.slice(open + 1, i).trim();
  }
  return null;
}

const MEMBERSHIP_TAIL = /^\s*(?:[!=]==?\s*-\s*1|<\s*0|>=\s*0|>\s*-\s*1)/;

function guardedNeedles(src) {
  const s = new Set(); const re = /\.split\s*\(/g; let m;
  while ((m = re.exec(src)) !== null) {
    const open = m.index + m[0].length - 1; const arg = firstArg(src, open);
    if (arg === null) continue;
    const close = src.indexOf(')', open + arg.length);
    if (/^\s*\.length\s*-\s*1/.test(src.slice(close + 1, close + 40))) s.add(arg);
  }
  const ma = /\.matchAll\s*\(/g;
  while ((m = ma.exec(src)) !== null) { const a = firstArg(src, m.index + m[0].length - 1); if (a !== null) s.add(a); }
  return s;
}

/** Is this `.exec(` an iteration (a while-loop header), rather than a single-match consumption? */
function isExecIteration(src, idx) {
  const stmtStart = Math.max(src.lastIndexOf('\n', idx), 0);
  const head = src.slice(stmtStart, idx);
  return /\bwhile\s*\(/.test(head) || /\bfor\s*\(/.test(head);
}

/** Is this `.match(` an all-matches call (a /g regex), rather than a position? */
function isMatchAllFlagged(arg) {
  return arg !== null && /^\/.*\/[a-z]*g[a-z]*$/s.test(arg.trim());
}

const KINDS = [
  ['indexOf', /\.indexOf\s*\(/g],
  ['lastIndexOf', /\.lastIndexOf\s*\(/g],
  ['search', /\.search\s*\(/g],
  ['match', /\.match\s*\(/g],
  ['exec', /\.exec\s*\(/g],
];

function scanStrict(abs) {
  const src = readFileSync(abs, 'utf8');
  const guarded = guardedNeedles(src);
  const sites = [];
  for (const [kind, re] of KINDS) {
    re.lastIndex = 0; let m;
    while ((m = re.exec(src)) !== null) {
      const open = m.index + m[0].length - 1;
      const arg = firstArg(src, open);
      const line = src.slice(0, m.index).split('\n').length;
      let role = 'POSITION';
      if (kind === 'indexOf' || kind === 'lastIndexOf') {
        const close = src.indexOf(')', open + (arg === null ? 0 : arg.length));
        if (MEMBERSHIP_TAIL.test(src.slice(close + 1, close + 20))) role = 'MEMBERSHIP';
      }
      if (kind === 'exec' && isExecIteration(src, m.index)) role = 'ITERATION';
      if (kind === 'match' && isMatchAllFlagged(arg)) role = 'ALL_MATCHES';
      sites.push({ kind, role, line, needle: arg === null ? '<unparsed>' : arg, guarded: arg !== null && guarded.has(arg) });
    }
  }
  const pos = sites.filter((s) => s.role === 'POSITION');
  return { path: relative(ROOT, abs), sites, strict: pos.length, strictUnguarded: pos.filter((s) => !s.guarded).length };
}

const rows = files.map(scanStrict);
const inflated = rows.reduce((a, r) => a + r.sites.filter((s) => s.role !== 'MEMBERSHIP').length, 0);
const strict = rows.reduce((a, r) => a + r.strict, 0);
const iter = rows.reduce((a, r) => a + r.sites.filter((s) => s.role === 'ITERATION').length, 0);
const allm = rows.reduce((a, r) => a + r.sites.filter((s) => s.role === 'ALL_MATCHES').length, 0);
const memb = rows.reduce((a, r) => a + r.sites.filter((s) => s.role === 'MEMBERSHIP').length, 0);
const filesStrict = rows.filter((r) => r.strictUnguarded > 0);
const filesZeroStrict = rows.filter((r) => r.strict === 0);

console.log('U667P DEFECT 1 — the headline re-keyed strictly');
console.log(`U667P ROW  inflated(sites arm.mjs called headline) = ${inflated}`);
console.log(`U667P ROW  removed  execIteration=${iter} matchAllFlagged=${allm}   (membership already out: ${memb})`);
console.log(`U667P ROW  STRICT positional-locator sites = ${strict}  unguarded = ${rows.reduce((a, r) => a + r.strictUnguarded, 0)}`);
console.log(`U667P ROW  STRICT files with >=1 unguarded positional locator = ${filesStrict.length} of ${files.length}  (zero-locator files = ${filesZeroStrict.length})`);

console.log('');
console.log('U667P DEFECT 2 — reach at the granularity of T1\'s named instance, not of the file');
const named = {
  'unit-664 §4 — named instance is a PROSE REGEX over gate output': 'docs/research/unit-664doesawrappedverdictsurvivestatementposition-2026-12-21/arm.mjs',
  'unit-663 §P6 — named instance is a GREP SCOPE over the repo': 'docs/research/unit-663doesawrappedverdictmeanthecallisheld-2026-12-21/arm.mjs',
};
for (const [label, p] of Object.entries(named)) {
  const abs = exactlyOne([join(ROOT, p)].filter((f) => { try { return statSync(f).isFile(); } catch { return false; } }), `named-instance path ${p}`);
  const r = scanStrict(abs);
  console.log(`U667P NAMED  ${label}`);
  console.log(`U667P NAMED    file rows: strict=${r.strict} strictUnguarded=${r.strictUnguarded}  <- arm.mjs counted this file as FOUND`);
  for (const s of r.sites.filter((x) => x.role === 'POSITION')) {
    console.log(`U667P SITE     ${s.kind}@${relative(ROOT, abs)}:${s.line} needle=${JSON.stringify(s.needle).slice(0, 60)}`);
  }
  console.log('U667P NAMED    none of the sites above IS the instance T1 names for this unit.');
}
