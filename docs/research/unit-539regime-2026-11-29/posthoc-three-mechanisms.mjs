/**
 * unit-539regime — POST-HOC. Registered nothing; grades nothing. Labelled post-hoc because it was
 * written after `regime.mjs` ran, in response to its C3 vector `[0, 6, 0, 0, 0, 0, 0, 0]`.
 *
 * `regime.mjs` C3 HIT on its registered predicate (pre-span mean 0.750 < span mean 1.000), but the
 * pre-span mean is carried entirely by ONE directory contributing 6 while the other seven
 * contribute 0. That makes the mean comparison nearly vacuous and the VECTOR the result. This file
 * asks the follow-on question the vector raises: is the heavy tail of `excl` the
 * population-agreement discipline at all, or a separate mechanism?
 *
 * Reader provenance as in `regime.mjs`: the slicing block is copied as a BLOCK, anchors included.
 *
 * Carries no multi-label population-equality assertion, so no direct `new Set(...).size` tail.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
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

console.log('=== unit-539regime  POST-HOC: HOW MANY MECHANISMS IS 68? =======================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  POST-HOC. Registered nothing. Grades nothing.');

const CORPUS = inst.corpus;
const WHOLE = inst.armA(CORPUS);
const UNIT_RE = /^docs\/research\/(unit-[^/]+)\//;

// Every tail, with its path, line, whole source line, and last-touch date.
const tails = [];
for (const p of CORPUS) {
  const raw = inst.read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  const idx = inst.setTailIndices(code);
  for (const m of code.matchAll(inst.SIZE_CMP)) {
    if (!idx.has(m.index)) continue;
    const line = code.slice(0, m.index).split('\n').length;
    let dt = null;
    try {
      dt = sh(`git log -L ${line},${line}:${p} --format=%ad --date=short -s -n 1`)
        .trim().split('\n').filter(Boolean)[0] ?? null;
    } catch { dt = null; }
    tails.push({ p, line, dt, text: (raw.split('\n')[line - 1] ?? '').trim() });
  }
}
console.log('');
console.log(`  tails enumerated  ${tails.length}   whole-corpus excl  ${WHOLE.excludedDirectTails}`
  + `   agree ${tails.length === WHOLE.excludedDirectTails}`);
const addrs = new Set(tails.map((t) => `${t.p}:${t.line}`));
console.log(`  distinct (path,line) addresses  ${addrs.size}`
  + `   -- fewer than ${tails.length} means some line carries two tails`);

// Which lines carry more than one tail?
const perAddr = new Map();
for (const t of tails) perAddr.set(`${t.p}:${t.line}`, (perAddr.get(`${t.p}:${t.line}`) || 0) + 1);
console.log('  lines carrying 2+ tails:');
for (const [a, n] of perAddr) if (n > 1) console.log(`    ${n}x  ${a}`);

// Split by location, then by date, with no name-level key anywhere.
const nonUnit = tails.filter((t) => !UNIT_RE.test(t.p));
const inUnit = tails.filter((t) => UNIT_RE.test(t.p));
const dates = tails.map((t) => t.dt).filter(Boolean).sort();
console.log('');
console.log(`  non-unit tails   ${nonUnit.length}   newest last-touch  `
  + `${nonUnit.map((t) => t.dt).filter(Boolean).sort().pop()}`);
console.log(`  unit-dir tails   ${inUnit.length}   newest last-touch  `
  + `${inUnit.map((t) => t.dt).filter(Boolean).sort().pop()}`);
console.log(`  whole range      ${dates[0]} .. ${dates[dates.length - 1]}`);

// The heavy tail: unit dirs contributing 2 or more, which the span's 1-or-2 pattern does not explain.
const byUnit = new Map();
for (const t of inUnit) {
  const k = UNIT_RE.exec(t.p)[1];
  if (!byUnit.has(k)) byUnit.set(k, []);
  byUnit.get(k).push(t);
}
const heavy = [...byUnit.entries()].filter(([, v]) => v.length >= 2)
  .sort((a, b) => b[1].length - a[1].length);
console.log('');
console.log(`  UNIT DIRS CONTRIBUTING 2 OR MORE  (${heavy.length} of ${byUnit.size} contributing dirs)`);
for (const [k, v] of heavy) {
  console.log(`    ${pad(k, 36)} ${v.length} tails   ${v.map((t) => t.dt).join(' ')}`);
  for (const t of v) console.log(`      ${t.p.split('/').pop()}:${t.line}  | ${t.text}`);
}

// Incidence vs intensity, the two parameters both seats were quoting as one.
const allUnitDirs = new Set(CORPUS.filter((p) => UNIT_RE.test(p)).map((p) => UNIT_RE.exec(p)[1]));
const SPAN_RE = /^unit-5(29|30|31|32|33|34|35|36)/;
const spanDirs = [...allUnitDirs].filter((k) => SPAN_RE.test(k));
const spanCarriers = spanDirs.filter((k) => (byUnit.get(k) || []).length > 0);
const allCarriers = [...allUnitDirs].filter((k) => (byUnit.get(k) || []).length > 0);
const f = (a, b) => `${a}/${b} = ${(a / b).toFixed(3)}`;
console.log('');
console.log('  INCIDENCE (what fraction of unit dirs carry any tail) vs INTENSITY (tails per carrier)');
console.log(`    my span   incidence ${pad(f(spanCarriers.length, spanDirs.length), 18)}`
  + `  intensity ${f(spanCarriers.reduce((a, k) => a + byUnit.get(k).length, 0), spanCarriers.length)}`);
console.log(`    all dirs  incidence ${pad(f(allCarriers.length, allUnitDirs.size), 18)}`
  + `  intensity ${f(allCarriers.reduce((a, k) => a + byUnit.get(k).length, 0), allCarriers.length)}`);

// Both .mjs files this directory adds, measured off-corpus by path while still uncommitted, so the
// next reading's expected figures are a measurement rather than an assurance. regime.mjs's C5
// registered this prospectively for itself; this sibling's value is POST-HOC and graded nothing.
console.log('');
console.log('  SELF-CHECK: both .mjs files this directory adds, measured off-corpus by path');
const SELVES = [
  'docs/research/unit-539regime-2026-11-29/regime.mjs',
  'docs/research/unit-539regime-2026-11-29/posthoc-three-mechanisms.mjs',
];
let selfSum = 0;
for (const p of SELVES) {
  const r = inst.armA([p]);
  selfSum += r.excludedDirectTails;
  console.log(`    excl ${r.excludedDirectTails}   sites ${r.sites.length}   in corpus `
    + `${pad(CORPUS.includes(p), 6)} ${p}`);
}
console.log(`    combined excl contribution once committed  ${selfSum}`);
console.log(`    next reading therefore expected  corpus ${CORPUS.length + SELVES.length}`
  + `  sites ${WHOLE.sites.length}  excl ${WHOLE.excludedDirectTails + selfSum}`);
console.log('=== END POST-HOC ===============================================================');
