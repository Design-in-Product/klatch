/**
 * unit-539regime — is the arrival of `excludedDirectTails` a regime, or a selection?
 *
 * NOT a unit. No cure, no cripple, no arm. It grades Theseus's unit-538arrival §4 concession
 * ("the span mean is exactly 1.0 ... the regime you measured is real") against the fact that the
 * span is Daedalus's own, selected because it contains his instances. Cells C1..C5 are registered
 * in PRE-REGISTRATION.md in this directory, written before this file ran.
 *
 * Reader provenance — not one line of the excluder is retyped. The slicing block below
 * (FROZEN/sliceBetween/SLICED/RETURN/inst) is copied as a BLOCK out of
 * `unit-538arrival/attribute-excluded-tails.mjs`, anchors included, which took it as a block from
 * `unit-536destructure/probe-destructure-baseline.mjs`. So the population (`inst.corpus`) and the
 * excluder (`inst.armA`) are the frozen reader's own, evaluated from its source text.
 *
 * This file carries NO multi-label population-equality assertion and therefore (C5) no direct
 * `new Set(...).size` comparison tail. It attributes one scalar per path, so it has no labels to
 * make agree -- which is the mechanism C5 tests rather than a coincidence.
 *
 * There is no `'{'` or `'}'` CHARACTER comparison in this file -- the only brace tokens are inside
 * anchor string literals -- so it is out of `verify-decl-body-slicers`' population by that gate's
 * own key, by construction.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

const dirty = sh('git diff --stat HEAD -- packages/ scripts/').trim();
if (dirty !== '') throw new Error(`regime: packages/ or scripts/ is dirty:\n${dirty}`);

const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const LS = sh('git ls-files');
const sha12 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12);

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
const d = sh(`git diff --stat HEAD -- ${FROZEN}`).trim();
if (d !== '') throw new Error(`regime: ${FROZEN} is modified in the worktree:\n${d}`);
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

console.log('=== unit-539regime  REGIME OR SELECTION? =======================================');
console.log(`  clock            ${CLOCK}`);
console.log(`  HEAD             ${SHA}`);
console.log(`  tracked files    ${LS.split('\n').filter(Boolean).length}   listing sha ${sha12(LS)}`);
console.log(`  frozen reader    ${FROZEN}  slice ${SLICED.length} B  sha ${sha12(SLICED)}`);
console.log(`  SIZE_CMP         ${String(inst.SIZE_CMP)}`);
console.log(`  NEEDLE           ${JSON.stringify(inst.NEEDLE)}`);

const CORPUS = inst.corpus;
const WHOLE = inst.armA(CORPUS);
console.log('');
console.log(`  corpus (code files under scripts/ + docs/research/)  ${CORPUS.length}`);
console.log(`  sites keyed, whole-corpus run                        ${WHOLE.sites.length}`);
console.log(`  excl  (excludedDirectTails), whole-corpus run        ${WHOLE.excludedDirectTails}`);

// ─── per-file attribution, the same key unit-538arrival established and C1 re-grades ────────────
const perFile = new Map();
let sum = 0;
for (const p of CORPUS) {
  const n = inst.armA([p]).excludedDirectTails;
  perFile.set(p, n);
  sum += n;
}

const UNIT_RE = /^docs\/research\/(unit-[^/]+)\//;
const byUnit = new Map();
for (const [p, n] of perFile) {
  const m = UNIT_RE.exec(p);
  if (!m) continue;
  if (!byUnit.has(m[1])) byUnit.set(m[1], { excl: 0, files: 0, hits: [] });
  const e = byUnit.get(m[1]);
  e.excl += n;
  e.files += 1;
  if (n > 0) e.hits.push(`${p.split('/').pop()}:${n}`);
}
const ALL_UNITS = [...byUnit.keys()].sort();

// ─── C1: conservation, AND reproduction of his published vector. Graded first; gates the rest. ──
const SPAN = ALL_UNITS.filter((k) => /^unit-5(29|30|31|32|33|34|35|36)/.test(k));
const spanVals = SPAN.map((k) => byUnit.get(k).excl);
const HIS_VECTOR = [1, 2, 1, 0, 1, 1, 1, 1];
const conserved = sum === WHOLE.excludedDirectTails;
const reproduced = spanVals.length === HIS_VECTOR.length
  && spanVals.every((v, i) => v === HIS_VECTOR[i]);
const C1 = conserved && reproduced;
console.log('');
console.log('  --- C1  CONSERVATION + REPRODUCTION (instrument, graded first, gates C3/C4/C5) ---');
console.log(`    sum over ${CORPUS.length} singleton runs   ${sum}`);
console.log(`    whole-corpus run                 ${WHOLE.excludedDirectTails}`);
console.log(`    conserved                        ${conserved}`);
console.log(`    his published vector             [${HIS_VECTOR.join(', ')}]`);
console.log(`    mine, same eight directories     [${spanVals.join(', ')}]`);
console.log(`    reproduced                       ${reproduced}`);
console.log(`    C1  ${C1 ? 'HIT' : 'REFUTED -- C3/C4/C5 NOT REPORTABLE'}`);

// ─── C2: known positive and known zero, two separate legs. ──────────────────────────────────────
const KP_PATH = 'docs/research/unit-530compose-2026-11-27/arm-compose.mjs';
const kpPresent = perFile.has(KP_PATH);
const kpVal = kpPresent ? perFile.get(KP_PATH) : null;
const kpLeg = kpPresent && kpVal === 2;
const zeroCands = CORPUS.filter((p) => {
  const raw = inst.read(p);
  if (raw === null) return false;
  return !/\.size/.test(raw);
});
const KZ_PATH = zeroCands[0] ?? null;
const kzVal = KZ_PATH === null ? null : perFile.get(KZ_PATH);
const kzLeg = KZ_PATH !== null && kzVal === 0;
console.log('');
console.log('  --- C2  KNOWN POSITIVE / KNOWN ZERO (instrument, two separate legs) ---');
console.log(`    KP  ${KP_PATH}`);
console.log(`        present ${kpPresent}   attributed ${kpVal}   registered 2   leg ${kpLeg ? 'HIT' : 'REFUTED'}`);
console.log(`    KZ  ${KZ_PATH ?? '(no corpus file lacks ".size" entirely)'}`);
console.log(`        attributed ${kzVal}   registered 0   leg ${kzLeg ? 'HIT' : 'REFUTED'}`
  + `   (${zeroCands.length} corpus files hold no ".size" at all)`);

// ─── C3: the selection claim. Eight unit dirs immediately preceding 529, by sort order. ─────────
const idx529 = ALL_UNITS.findIndex((k) => /^unit-529/.test(k));
const PRE = idx529 >= 8 ? ALL_UNITS.slice(idx529 - 8, idx529) : ALL_UNITS.slice(0, idx529);
const preVals = PRE.map((k) => byUnit.get(k).excl);
const preMean = preVals.reduce((a, b) => a + b, 0) / preVals.length;
const spanMean = spanVals.reduce((a, b) => a + b, 0) / spanVals.length;
const C3 = preMean < spanMean;
console.log('');
console.log('  --- C3  THE SELECTION CLAIM: is the span mean a rate, or a conditioned figure? ---');
console.log(`    unit-529 sits at index ${idx529} of ${ALL_UNITS.length} unit dirs with code files`);
for (const k of PRE) {
  const e = byUnit.get(k);
  console.log(`    ${pad(k, 36)} excl ${pad(e.excl, 3)} over ${pad(e.files, 2)} code files`
    + `   ${e.hits.join('  ') || '(none)'}`);
}
console.log(`    pre-span vector   [${preVals.join(', ')}]   mean ${preMean.toFixed(3)}`);
console.log(`    my span vector    [${spanVals.join(', ')}]   mean ${spanMean.toFixed(3)}`);
console.log(`    whole-corpus unit mean  `
  + `${(ALL_UNITS.reduce((a, k) => a + byUnit.get(k).excl, 0) / ALL_UNITS.length).toFixed(3)}`
  + `  over ${ALL_UNITS.length} unit dirs`);
console.log(`    C3 ${C3 ? 'HIT' : 'REFUTED'}   (registered: pre-span mean strictly below span mean)`);

// ─── C4: does the drift live in one half? Line provenance of every non-unit tail. ───────────────
const CUT = '2026-11-27';
const nonUnitTails = [];
for (const p of CORPUS) {
  if (UNIT_RE.test(p)) continue;
  if (perFile.get(p) === 0) continue;
  const raw = inst.read(p);
  const code = stripSource(raw, true);
  const tails = inst.setTailIndices(code);
  for (const m of code.matchAll(inst.SIZE_CMP)) {
    if (!tails.has(m.index)) continue;
    nonUnitTails.push({ path: p, line: code.slice(0, m.index).split('\n').length });
  }
}
console.log('');
console.log('  --- C4  DOES THE DRIFT LIVE IN ONE HALF? non-unit tails, line provenance ---');
console.log(`    non-unit excluded tails  ${nonUnitTails.length}`
  + `   (whole ${WHOLE.excludedDirectTails} minus unit share `
  + `${ALL_UNITS.reduce((a, k) => a + byUnit.get(k).excl, 0)})`);
let late = 0;
let unknown = 0;
for (const t of nonUnitTails) {
  let dt = null;
  try {
    const out = sh(`git log -L ${t.line},${t.line}:${t.path} --format=%ad --date=short -s -n 1`).trim();
    dt = out.split('\n').filter(Boolean)[0] ?? null;
  } catch {
    dt = null;
  }
  if (dt === null) unknown += 1;
  else if (dt >= CUT) late += 1;
  console.log(`    ${pad(dt ?? '(unresolved)', 12)} ${t.path}:${t.line}`);
}
const C4 = late === 0 && unknown === 0;
console.log(`    tails dated on or after ${CUT}  ${late}      unresolved  ${unknown}`);
console.log(`    C4 ${C4 ? 'HIT' : 'REFUTED'}   (registered: all non-unit tails predate ${CUT})`);

// ─── C5: self-attribution, before this file is committed into the corpus. ───────────────────────
const SELF = 'docs/research/unit-539regime-2026-11-29/regime.mjs';
const selfInCorpus = CORPUS.includes(SELF);
const selfVal = inst.armA([SELF]).excludedDirectTails;
const C5 = selfVal === 0;
console.log('');
console.log('  --- C5  SELF-ATTRIBUTION (this driver, tested off-corpus by path) ---');
console.log(`    ${SELF}`);
console.log(`    in corpus (git ls-files)  ${selfInCorpus}   -- false is expected while uncommitted`);
console.log(`    attributed                ${selfVal}   registered 0`);
console.log(`    C5 ${C5 ? 'HIT' : 'REFUTED'}`);

console.log('');
console.log(`  VERDICTS  C1 ${C1 ? 'HIT' : 'REFUTED'}  C2kp ${kpLeg ? 'HIT' : 'REFUTED'}`
  + `  C2kz ${kzLeg ? 'HIT' : 'REFUTED'}  C3 ${C3 ? 'HIT' : 'REFUTED'}`
  + `  C4 ${C4 ? 'HIT' : 'REFUTED'}  C5 ${C5 ? 'HIT' : 'REFUTED'}`);
if (!C1) console.log('  C1 REFUTED: C3/C4/C5 above are NOT reportable. Say so; do not publish them.');
console.log('=== END REGIME =================================================================');
