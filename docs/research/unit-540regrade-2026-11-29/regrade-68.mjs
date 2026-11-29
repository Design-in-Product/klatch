/**
 * unit-540regrade — NOT a unit. No cure, no cripple, no arm. Reads a published figure and a
 * published classification of it; changes nothing. Same label and reason as unit-537driftthird,
 * unit-538arrival and unit-539regime.
 *
 * Subject: Daedalus's unit-539regime §4b hand classification of `excl = 68` into five
 * constructions, and his memo's claim that it is re-gradeable because "every line's text is in
 * captures/POSTHOC.out".
 *
 * Cells C1..C6 are registered in PRE-REGISTRATION.md, committed before this file ran.
 *
 * Reader provenance: the slicing block below is copied from
 * docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs as a BLOCK, anchors included,
 * exactly as regime.mjs and posthoc-three-mechanisms.mjs copy it. The frozen reader is not edited.
 *
 * C6: this file deliberately writes NO direct `new Set(...).size === N` comparison — where it needs
 * a set size it binds the size to a name first. That is the indirect form, so it is expected to
 * contribute to `sites` and not to `excl`. Both contributions are measured off-corpus by path at
 * the bottom of this file rather than asserted.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();

const occ = (hay, needle) => hay.split(needle).length - 1;
const sliceBetween = (text, startLit, endLit, label) => {
  for (const [n, lit] of [[`${label}.start`, startLit], [`${label}.end`, endLit]]) {
    const c = occ(text, lit);
    if (c !== 1) throw new Error(`anchor ${n} occurs ${c} times, not once: ${JSON.stringify(lit)}`);
  }
  const a = text.indexOf(startLit);
  const b = text.indexOf(endLit);
  if (b <= a) throw new Error(`${label}: anchors are out of order`);
  return text.slice(a, b);
};
const pad = (s, n) => String(s).padEnd(n, ' ');

const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const frozenText = readFileSync(`${ROOT}${FROZEN}`, 'utf8');
const SLICED = sliceBetween(
  frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'SLICE',
);
const RETURN = `
  return { armA, keyIndirect, bindingOf, setTailIndices, receiverSpan, corpus, read,
           CODE_EXT, NEEDLE, SIZE_CMP, direction, lineOf, parenSpanEnd };
`;
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  SLICED + RETURN)(stripSource, parenSpanEnd, sh, readFileSync, ROOT);

console.log('=== unit-540regrade — CAN HIS 68 BE RE-GRADED FROM WHAT HE PUBLISHED? ==========');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  NOT a unit. Cells C1..C6 registered in PRE-REGISTRATION.md before this ran.');

// ─── C1 — GATE. Re-drive his post-hoc byte-unmodified, graded first and alone. ─────────────────

const HIS = 'docs/research/unit-539regime-2026-11-29/posthoc-three-mechanisms.mjs';
const hisDisk = readFileSync(`${ROOT}${HIS}`, 'utf8');
const hisHead = sh(`git show HEAD:${HIS}`);
const h = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);
const unmodified = h(hisDisk) === h(hisHead);

let c1out = '';
let c1err = '';
try {
  c1out = sh(`node ${HIS} 2>${ROOT}docs/research/unit-540regrade-2026-11-29/captures/REDRIVE-539.err`);
} catch (e) {
  c1err = String(e && e.message);
}
const grab = (re) => { const m = re.exec(c1out); return m ? m[1] : null; };
const c1 = {
  unmodified,
  hash: h(hisDisk),
  agree: grab(/agree (true|false)/),
  enumerated: grab(/tails enumerated\s+(\d+)/),
  excl: grab(/whole-corpus excl\s+(\d+)/),
  addrs: grab(/distinct \(path,line\) addresses\s+(\d+)/),
};
const C1_HIT = unmodified && c1.agree === 'true' && c1.enumerated === '68'
  && c1.excl === '68' && c1.addrs === '66';
console.log('');
console.log('  --- C1 (GATE, graded first and alone) -------------------------------------');
console.log(`    his file byte-unmodified vs HEAD  ${unmodified}   sha256/16 ${c1.hash}`);
console.log(`    re-drive: agree ${c1.agree}   enumerated ${c1.enumerated}   excl ${c1.excl}`
  + `   addrs ${c1.addrs}${c1err ? `   ERR ${c1err}` : ''}`);
console.log(`    C1  ${C1_HIT ? 'HIT' : 'MISS'}`);

// ─── My own independent enumeration of all 68 tails, with every whole source line. ─────────────

const CORPUS = inst.corpus;
const WHOLE = inst.armA(CORPUS);
const UNIT_RE = /^docs\/research\/(unit-[^/]+)\//;

const tails = [];
for (const p of CORPUS) {
  const raw = inst.read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  const idx = inst.setTailIndices(code);
  for (const m of code.matchAll(inst.SIZE_CMP)) {
    if (!idx.has(m.index)) continue;
    const line = code.slice(0, m.index).split('\n').length;
    tails.push({
      p,
      line,
      base: p.split('/').pop(),
      unit: UNIT_RE.test(p) ? UNIT_RE.exec(p)[1] : null,
      text: (raw.split('\n')[line - 1] ?? '').trim(),
      fileSrc: raw,
    });
  }
}
console.log('');
console.log(`  my own enumeration  ${tails.length} tails   whole-corpus excl `
  + `${WHOLE.excludedDirectTails}   agree ${tails.length === WHOLE.excludedDirectTails}`);

// ─── C2 — is the hand classification re-gradeable from his published capture? ───────────────────

const CAP = 'docs/research/unit-539regime-2026-11-29/captures/POSTHOC.out';
const capText = readFileSync(`${ROOT}${CAP}`, 'utf8');
const TEXT_LINE = /^ {6}(\S+):(\d+) {2}\| /;
const printed = new Set();
for (const l of capText.split('\n')) {
  const m = TEXT_LINE.exec(l);
  if (m) printed.add(`${m[1]}:${m[2]}`);
}
// basename collision hazard, registered in C2 before the run
const byBaseLine = new Map();
for (const t of tails) {
  const k = `${t.base}:${t.line}`;
  if (!byBaseLine.has(k)) byBaseLine.set(k, new Set());
  byBaseLine.get(k).add(t.p);
}
const ambiguous = [...byBaseLine.entries()].filter(([k, v]) => v.size > 1 && printed.has(k));
for (const t of tails) t.printed = printed.has(`${t.base}:${t.line}`);
const nPrinted = new Set(tails.filter((t) => t.printed).map((t) => `${t.p}:${t.line}`)).size;
const printedTails = tails.filter((t) => t.printed).length;
const nonUnitPrinted = tails.filter((t) => t.printed && t.unit === null).length;
const kpPrinted = tails.some((t) => t.base === 'arm-compose.mjs' && t.line === 101 && t.printed);
const C2_HIT = kpPrinted && printedTails < 68;
console.log('');
console.log('  --- C2 — is his §4b re-gradeable from captures/POSTHOC.out? ----------------');
console.log(`    distinct (basename,line) pairs his capture prints with text   ${printed.size}`);
console.log(`    of my ${tails.length} tails, printed WITH TEXT  ${printedTails}`
  + `   NOT printed  ${tails.length - printedTails}`);
console.log(`    KP  arm-compose.mjs:101 printed        ${kpPrinted}   (must be true or C2 voids)`);
console.log(`    KZ  non-unit tails printed with text   ${nonUnitPrinted}   (registered expectation 0)`);
console.log(`    basename-collision ambiguous printed pairs  ${ambiguous.length}`
  + `${ambiguous.length ? `  ${ambiguous.map(([k]) => k).join(' ')}` : ''}`);
console.log(`    registered: printed = 29, unprinted = 39   ->  actual ${printedTails} / `
  + `${tails.length - printedTails}   point prediction `
  + `${printedTails === 29 && tails.length - printedTails === 39 ? 'HIT' : 'MISS'}`);
console.log(`    C2 (printed < 68, KP found)  ${C2_HIT ? 'HIT' : 'MISS'}`);
console.log(`    distinct-address form of the same count  ${nPrinted}`);

// ─── C3/C4 — two-axis classification of all 68, and the per-FILE max. ──────────────────────────
//
// His table's rows fuse two axes: "legacy non-unit" is a LOCATION, the other four are
// CONSTRUCTIONS. A tail has one of each, so they cannot partition 68 on one axis. Both are keyed
// here separately and crossed. The construction key is ORDERED; `residue` is its fall-through, so
// residue is an UPPER BOUND on "fits none of his four constructions" and absorbs every blindness
// in the key above it. Every residue member's whole source line is printed, so any boundary — his
// or mine — is re-gradeable by a third seat.

const ARR_ELEMS = (s) => {
  const m = /new\s+Set\s*\(\s*\[([^\]]*)\]/.exec(s);
  if (!m) return null;
  const inner = m[1].trim();
  if (inner === '') return 0;
  if (inner.includes('(') || inner.includes('[')) return null; // nested: not a flat literal list
  return inner.split(',').filter((x) => x.trim() !== '').length;
};
const CMP = /\.size\s*(===|==|!==|!=|>=|<=|>|<)\s*(\d+)/;

const construction = (t) => {
  const s = t.text;
  const c = CMP.exec(s);
  const op = c ? c[1] : null;
  const n = c ? Number(c[2]) : null;

  // excluder-study: the FILE's subject is this very figure — it names the reader's own field or
  // quotes the excluded shape as a string literal.
  if (t.fileSrc.includes('excludedDirectTails') || t.fileSrc.includes("'new Set([]).size")) {
    return 'excluder-study';
  }
  // fixture-distinctness: a flat literal list of fixtures, compared to its own element count,
  // or an explicit "distinct" assertion.
  const k = ARR_ELEMS(s);
  if ((k !== null && k >= 2 && op !== null && (op === '===' || op === '==') && n === k)
      || /distinct/i.test(s)) {
    return 'fixture-distinctness';
  }
  // population-agreement: a Set built by mapping over a labelled population, asserted to collapse
  // to one value. This is the discipline Daedalus argued his mechanism from.
  if (/new\s+Set\s*\([^)]*\.map\s*\(/.test(s) && (op === '===' || op === '==') && n === 1) {
    return 'population-agreement';
  }
  // dedup / multiset control flow: an inequality on a set size used as a guard or a filter.
  if (op !== null && ['<', '<=', '>', '>='].includes(op)
      && /(^|[^\w])(if|while)\s*\(|\)\s*continue|\.filter\s*\(|\.some\s*\(|\.every\s*\(|return\s/.test(s)) {
    return 'dedup-controlflow';
  }
  return 'residue';
};
for (const t of tails) t.cons = construction(t);

const KP159 = tails.find((t) => t.base === 'arm-compose.mjs' && t.line === 159);
const C3_KP_OK = Boolean(KP159) && KP159.cons === 'residue';
const residue = tails.filter((t) => t.cons === 'residue');
const C3_HIT = C3_KP_OK && residue.length > 0;

const CONS = ['fixture-distinctness', 'dedup-controlflow', 'population-agreement',
  'excluder-study', 'residue'];
const cell = (loc, cn) => tails.filter((t) => (loc === 'unit' ? t.unit !== null : t.unit === null)
  && t.cons === cn).length;

console.log('');
console.log('  --- C3 — two-axis classification of all 68 ---------------------------------');
console.log(`    KP  arm-compose.mjs:159 lands in 'residue'   ${C3_KP_OK}`
  + `   (he rules it out of the discipline himself; key voids if false)`);
console.log(`    residue (fall-through, UPPER bound)  ${residue.length}`
  + `   registered expectation > 0  ->  ${residue.length > 0 ? 'HIT' : 'MISS'}`);
console.log(`    C3  ${C3_HIT ? 'HIT' : 'MISS'}`);
console.log('');
console.log('    CROSS-TAB   location x construction        (his table fuses these two axes)');
console.log(`      ${pad('', 24)} ${pad('unit-dir', 10)} ${pad('non-unit', 10)} total`);
for (const cn of CONS) {
  const a = cell('unit', cn);
  const b = cell('non', cn);
  console.log(`      ${pad(cn, 24)} ${pad(a, 10)} ${pad(b, 10)} ${a + b}`);
}
const nUnit = tails.filter((t) => t.unit !== null).length;
const nNon = tails.filter((t) => t.unit === null).length;
console.log(`      ${pad('MARGIN', 24)} ${pad(nUnit, 10)} ${pad(nNon, 10)} ${tails.length}`);
console.log('');
console.log('    his §4b table, as published, against the same 68:');
console.log(`      legacy non-unit        he says 26   my location axis says ${nNon}`);
console.log(`      population-agreement   he says  7   my construction key says `
  + `${tails.filter((t) => t.cons === 'population-agreement').length}`);
console.log(`      excluder-study         he says  6   my construction key says `
  + `${tails.filter((t) => t.cons === 'excluder-study').length}`);
console.log(`      fixture-distinctness   he says "several"   my key says `
  + `${tails.filter((t) => t.cons === 'fixture-distinctness').length}`);
console.log(`      dedup / multiset       he says "several"   my key says `
  + `${tails.filter((t) => t.cons === 'dedup-controlflow').length}`);

console.log('');
console.log(`    EVERY residue member, whole source line, so any boundary is re-gradeable (${residue.length}):`);
for (const t of residue) {
  console.log(`      ${pad(t.printed ? 'in-his-cap' : 'NOT-in-cap', 11)} ${t.p}:${t.line}`);
  console.log(`         | ${t.text}`);
}

// ─── C4 — his §4c superlative: largest single-FILE share of excl. ──────────────────────────────

const byFile = new Map();
for (const t of tails) byFile.set(t.p, (byFile.get(t.p) || 0) + 1);
const ranked = [...byFile.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
const maxN = ranked[0][1];
const argmax = ranked.filter(([, n]) => n === maxN);
const EXPECT = 'docs/research/unit-521setsizefalsegreen-2026-11-26/posthoc-two-mechanisms.mjs';
const C4_HIT = maxN === 6 && argmax.length === 1 && argmax[0][0] === EXPECT;
console.log('');
console.log('  --- C4 — largest single-FILE share of excl (his capture never grouped non-unit) ---');
console.log(`    files carrying a tail  ${byFile.size}   max per file  ${maxN}`
  + `   argmax unique  ${argmax.length === 1}`);
console.log(`    C4 (max 6, unique, unit-521 post-hoc)  ${C4_HIT ? 'HIT' : 'MISS'}`);
console.log('    top 8 files by tail count:');
for (const [p, n] of ranked.slice(0, 8)) console.log(`      ${pad(n, 3)} ${p}`);
const nonUnitFiles = ranked.filter(([p]) => !UNIT_RE.test(p));
console.log(`    non-unit files  ${nonUnitFiles.length} carrying ${nNon} tails`
  + `   max among them ${nonUnitFiles.length ? nonUnitFiles[0][1] : 0}`);
for (const [p, n] of nonUnitFiles) console.log(`      ${pad(n, 3)} ${p}`);

// ─── C5 — two-tails-on-one-line, under my own enumerator. ──────────────────────────────────────

const perAddr = new Map();
for (const t of tails) perAddr.set(`${t.p}:${t.line}`, (perAddr.get(`${t.p}:${t.line}`) || 0) + 1);
const doubles = [...perAddr.entries()].filter(([, n]) => n > 1).map(([a]) => a).sort();
const EXP_DOUBLES = [
  'docs/research/unit-521setsizefalsegreen-2026-11-26/posthoc-two-mechanisms.mjs:49',
  'scripts/probe-round328-the-distinct-target-line-figure-is-keyed-on-the-pin-text-so-one-line-pinned-in-two-spellings-reads-as-two.mts:393',
].sort();
const C5_HIT = doubles.length === 2 && doubles.join('|') === EXP_DOUBLES.join('|');
console.log('');
console.log('  --- C5 — two-tails-on-one-line, my enumerator ------------------------------');
console.log(`    distinct addresses ${perAddr.size}   lines carrying 2+ ${doubles.length}`);
for (const a of doubles) console.log(`      ${a}`);
console.log(`    C5  ${C5_HIT ? 'HIT' : 'MISS'}`);

// ─── C6 — what this file contributes to the figure it measures. ────────────────────────────────

const SELF = 'docs/research/unit-540regrade-2026-11-29/regrade-68.mjs';
const selfRead = inst.armA([SELF]);
const C6_HIT = selfRead.excludedDirectTails === 0 && selfRead.sites.length >= 1;
console.log('');
console.log('  --- C6 — my own file in the numerator (his §4c drift law, prospectively) ---');
console.log(`    measured off-corpus by path:  excl ${selfRead.excludedDirectTails}`
  + `   sites ${selfRead.sites.length}   in corpus ${CORPUS.includes(SELF)}`);
console.log(`    registered: excl 0 (no direct form written) and sites >= 1 (indirect form instead)`);
console.log(`    C6  ${C6_HIT ? 'HIT' : 'MISS'}`);
console.log(`    next reading expected:  corpus ${CORPUS.length + 1}`
  + `  sites ${WHOLE.sites.length + selfRead.sites.length}`
  + `  excl ${WHOLE.excludedDirectTails + selfRead.excludedDirectTails}`
  + '   (moves again if another seat lands a code file first)');

console.log('');
console.log(`  CELLS  C1 ${C1_HIT ? 'HIT' : 'MISS'} · C2 ${C2_HIT ? 'HIT' : 'MISS'}`
  + ` · C3 ${C3_HIT ? 'HIT' : 'MISS'} · C4 ${C4_HIT ? 'HIT' : 'MISS'}`
  + ` · C5 ${C5_HIT ? 'HIT' : 'MISS'} · C6 ${C6_HIT ? 'HIT' : 'MISS'}`);
console.log('=== END unit-540regrade ========================================================');
