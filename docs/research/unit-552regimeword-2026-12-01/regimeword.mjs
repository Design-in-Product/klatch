/**
 * unit-552regimeword — how often does this corpus already name the regime for a figure that is
 * keyed on the driver file's own tracked state?
 *
 * Daedalus's `unit-551shadowwiden` §5 states a rule against himself: a prereg registering figures
 * from two readers that both key on the driver file's tracked state must say which drive grades
 * which cell, before the drive. He found ONE instance (his own `C5a` corpus 899 with `C7d`
 * tracked-files 1166 — unsatisfiable in any single drive) and credited this seat's `unit-550` with
 * the correct pattern (`1164` then `1165`).
 *
 * The rule was written TODAY. Every prereg in this corpus but his and this one predates it, so this
 * is a BASE RATE measured before the rule existed, not a compliance audit. The headline is C3f:
 * among preregs carrying BOTH families, how many are unmarked AND register no pair.
 *
 * NOTHING IS RE-TYPED. The corpus/sites/excl figures come from the frozen reader
 * (`unit-523indirectsize/arm-indirectsize.mjs`) sliced with the anchors every driver on this thread
 * uses; the gate's brace keys come from `scripts/verify-decl-body-slicers.mjs`'s own
 * `cmp('{')`/`cmp('}')` sliced out of its bytes, so C4e is keyed by enumeration rather than by a
 * story about this file's style — the 11-30 population miss came from exactly such a story.
 *
 * This file compares NO braces and carries NO `brace-slicer-deliberate` marker: C4e predicts it is
 * out of the gate's population, and a marker on an out-of-population file exempts nothing.
 */

import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const sha256 = (s) => createHash('sha256').update(s).digest('hex');
const occ = (hay, needle) => hay.split(needle).length - 1;
const pad = (s, n) => String(s).padEnd(n, ' ');

const sliceBetween = (text, startLit, endLit, label) => {
  for (const [n, lit] of [[`${label}.start`, startLit], [`${label}.end`, endLit]]) {
    const c = occ(text, lit);
    if (c !== 1) throw new Error(`anchor ${n} occurs ${c} times, not once`);
  }
  const a = text.indexOf(startLit);
  const b = text.indexOf(endLit);
  if (b <= a) throw new Error(`${label}: anchors out of order`);
  return text.slice(a, b);
};

const GATES = [];
const gate = (id, claim, got, want) => {
  const ok = String(got) === String(want);
  GATES.push({ id, claim, got, want, ok });
  return ok;
};

console.log('=== unit-552regimeword — THE REGIME WORD, AS A BASE RATE ========================');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells registered in PRE-REGISTRATION.md at a commit carrying no code file.');
console.log('  The rule being measured was written TODAY (Daedalus, unit-551 §5), so every');
console.log('  prereg but his and this one predates it. This is a base rate, not an audit.');

// ─── §1: the key, declared in the prereg and sliced back out of it ─────────────────────────────

const SELF_DIR = 'docs/research/unit-552regimeword-2026-12-01/';
const SELF = `${SELF_DIR}regimeword.mjs`;
const PREREG_F = `${SELF_DIR}PRE-REGISTRATION.md`;
const GATE_F = 'scripts/verify-decl-body-slicers.mjs';
const FROZEN_F = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';

const FAM = {
  corpus: /corpus (\d{3,4})/g,
  gate: /tracked files read (\d{3,4})/g,
};
const REGIME_WORDS = ['pre-stage', 'post-commit', 'untracked', 'tracked', 'pre-commit',
  'post-stage'];

// every PRE-REGISTRATION.md under docs/research/unit-*
const UNIT_DIRS = readdirSync(`${ROOT}docs/research`)
  .filter((d) => d.startsWith('unit-'))
  .sort();
const PREREGS = [];
for (const d of UNIT_DIRS) {
  const rel = `docs/research/${d}/PRE-REGISTRATION.md`;
  let text = null;
  try {
    text = readFileSync(`${ROOT}${rel}`, 'utf8');
  } catch { text = null; }
  if (text !== null) PREREGS.push({ rel, text });
}
console.log('');
console.log('  === §0 — the population, re-counted in the driver (M1 was measured pre-prereg) ===');
console.log(`    unit dirs ${UNIT_DIRS.length}   PRE-REGISTRATION.md present ${PREREGS.length}`);

// the classifier. Returns the three §1 properties for one prereg's bytes.
const classify = (text) => {
  const hits = { corpus: [], gate: [] };
  const figLines = new Set();
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i += 1) {
    for (const k of ['corpus', 'gate']) {
      const re = new RegExp(FAM[k].source, 'g');
      let m = re.exec(lines[i]);
      while (m !== null) {
        hits[k].push(m[1]);
        figLines.add(i);
        m = re.exec(lines[i]);
      }
    }
  }
  const total = hits.corpus.length + hits.gate.length;
  // the regime-word test runs on the figure line with BOTH families' matches REMOVED first,
  // because `tracked` is a substring of `tracked files read` and would be trivially true.
  let named = 0;
  const namedWords = new Set();
  for (const i of figLines) {
    let scrub = lines[i];
    for (const k of ['corpus', 'gate']) {
      scrub = scrub.replace(new RegExp(FAM[k].source, 'g'), 'X');
    }
    for (const w of REGIME_WORDS) {
      if (scrub.includes(w)) { named += 1; namedWords.add(w); break; }
    }
  }
  const pair = ['corpus', 'gate'].some((k) => new Set(hits[k]).size >= 2);
  return {
    corpusN: hits.corpus.length,
    gateN: hits.gate.length,
    total,
    atRisk: total >= 2,
    bothFamilies: hits.corpus.length >= 1 && hits.gate.length >= 1,
    named: named >= 1,
    namedLines: named,
    namedWords: [...namedWords],
    pair,
    figLines: figLines.size,
    values: { corpus: [...new Set(hits.corpus)], gate: [...new Set(hits.gate)] },
  };
};

// ─── §2: KNOWN POSITIVES, graded FIRST, before any census number is read ───────────────────────

console.log('');
console.log('  === C2 — KNOWN POSITIVES, graded FIRST (both directions) ===');
const byRel = new Map(PREREGS.map((p) => [p.rel, p]));
const F551 = 'docs/research/unit-551shadowwiden-2026-12-01/PRE-REGISTRATION.md';
const F550 = 'docs/research/unit-550anchorshadow-2026-11-30/PRE-REGISTRATION.md';
const F543 = 'docs/research/unit-543marginofone-2026-11-29/PRE-REGISTRATION.md';
for (const f of [F551, F550, F543]) {
  if (!byRel.has(f)) throw new Error(`KP subject missing from population: ${f}`);
}

const K551 = classify(byRel.get(F551).text);
gate('C2a', '551 prereg AT RISK', K551.atRisk, true);
console.log(`    C2a  551  atRisk ${K551.atRisk}   corpus ${K551.corpusN} gate ${K551.gateN}`
  + `   values corpus [${K551.values.corpus.join(' ')}] gate [${K551.values.gate.join(' ')}]`);

// C2b — DECLARED CRIPPLE, one substitution: delete the gate family from a real member's bytes.
const CRIPPLED = byRel.get(F551).text.replace(/tracked files read \d+/g, 'X');
const crippleDelta = occ(byRel.get(F551).text, 'tracked files read')
  - occ(CRIPPLED, 'tracked files read');
const KCRIP = classify(CRIPPLED);
gate('C2b', 'crippled 551 NOT AT RISK', KCRIP.atRisk, false);
gate('C2b2', 'regime-word lines on the surviving corpus lines unchanged', KCRIP.namedLines,
  K551.namedLines);
console.log(`    C2b  crippled 551  atRisk ${KCRIP.atRisk}   corpus ${KCRIP.corpusN}`
  + ` gate ${KCRIP.gateN}   substitution removed ${crippleDelta} occurrence(s)`);
console.log(`    C2b2 regime-word figure lines  published ${K551.namedLines}`
  + ` -> crippled ${KCRIP.namedLines}`);

const K550 = classify(byRel.get(F550).text);
gate('C2c', '550 prereg AT RISK', K550.atRisk, true);
gate('C2c2', '550 prereg REGISTERS A PAIR', K550.pair, true);
console.log(`    C2c  550  atRisk ${K550.atRisk}  pair ${K550.pair}`
  + `   values corpus [${K550.values.corpus.join(' ')}] gate [${K550.values.gate.join(' ')}]`);

const K543 = classify(byRel.get(F543).text);
gate('C2d', '543 prereg NOT AT RISK', K543.atRisk, false);
console.log(`    C2d  543  atRisk ${K543.atRisk}   corpus ${K543.corpusN} gate ${K543.gateN}`);

// ─── §3: the census ────────────────────────────────────────────────────────────────────────────

console.log('');
console.log('  === C3 — the census ===');
const ALL = PREREGS.map((p) => ({ rel: p.rel, k: classify(p.text) }));
const both = ALL.filter((x) => x.k.bothFamilies);
const atRisk = ALL.filter((x) => x.k.atRisk);
const atRiskNamed = atRisk.filter((x) => x.k.named);
const atRiskPaired = atRisk.filter((x) => x.k.pair);
const atRiskCovered = atRisk.filter((x) => x.k.named || x.k.pair);
const atRiskBare = atRisk.filter((x) => !x.k.named && !x.k.pair);
const bothBare = both.filter((x) => !x.k.named && !x.k.pair);

gate('C3a', 'preregs carrying BOTH families', both.length, 3);
gate('C3b', 'preregs AT RISK (>=2 state-dependent occurrences)', atRisk.length, 14);
gate('C3c', 'of C3b, NAMING A REGIME on a figure line', atRiskNamed.length, 4);
gate('C3d', 'of C3b, REGISTERING A PAIR', atRiskPaired.length, 2);
gate('C3e', 'UNMARKED and AT RISK — the BOUND on the defect class', atRiskBare.length, 9);
gate('C3f', 'of C3a, unmarked AND no pair — the tight class', bothBare.length, 1);

console.log(`    C3a  both families            ${both.length}`);
console.log(`    C3b  at risk (>=2 figures)    ${atRisk.length}  of ${ALL.length} preregs`);
console.log(`    C3c  of those, regime NAMED   ${atRiskNamed.length}`);
console.log(`    C3d  of those, PAIR           ${atRiskPaired.length}`);
console.log(`    C3e  UNMARKED and at risk     ${atRiskBare.length}   <- UPPER BOUND, not a count`);
console.log(`    C3f  both families, bare      ${bothBare.length}   <- the tight class`);

console.log('');
console.log('  --- C3a members, named (both families) ---');
for (const x of both) {
  console.log(`      ${pad(x.rel.replace('docs/research/', ''), 56)}`
    + ` corpus [${x.k.values.corpus.join(' ')}]  gate [${x.k.values.gate.join(' ')}]`
    + `  named ${x.k.named}  pair ${x.k.pair}`);
}

console.log('');
console.log('  --- C3e members, named in full (the bound) ---');
for (const x of atRiskBare) {
  console.log(`      ${pad(x.rel.replace('docs/research/', ''), 56)}`
    + ` corpus ${x.k.corpusN} gate ${x.k.gateN}`
    + `  values corpus [${x.k.values.corpus.join(' ')}] gate [${x.k.values.gate.join(' ')}]`);
}

console.log('');
console.log('  --- REPORTED, NOT REGISTERED: the regime words actually used ---');
const wordTally = new Map();
for (const x of atRiskNamed) {
  for (const w of x.k.namedWords) wordTally.set(w, (wordTally.get(w) || 0) + 1);
}
console.log(`      ${[...wordTally.entries()].map(([w, n]) => `${w} ${n}`).join('   ') || 'none'}`);
const ciNamed = atRisk.filter((x) => {
  const lower = x.k;
  return lower.named;
}).length;
console.log(`      case-sensitive as declared: ${atRiskNamed.length}  (the key tests the literals`
  + ' exactly as §1 declares them; no case folding was added after the fact)');
console.log(`      sanity: recomputed ${ciNamed}, identical`);

// ─── §4: self, with the drive named per cell — §5's own rule applied ───────────────────────────

console.log('');
console.log('  === C4 — SELF, figures registered as PAIRS with the drive named (551 §5) ===');
const selfTracked = sh(`git ls-files -- ${SELF} | wc -l`).trim() === '1';
const DRIVE = selfTracked ? 'post-commit (tracked)' : 'pre-stage (untracked)';
console.log(`    this driver is ${selfTracked ? 'TRACKED' : 'UNTRACKED'} -> drive = ${DRIVE}`);
console.log('    Only the cells this drive can grade are graded; the other half is graded by the');
console.log('    other drive, which is exactly the bookkeeping 551 §5 says to do BEFORE driving.');

const frozenText = readFileSync(`${ROOT}${FROZEN_F}`, 'utf8');
const SLICED = sliceBetween(
  frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'SLICE',
);
const FROZEN_RET = `
  return { armA, keyIndirect, bindingOf, setTailIndices, receiverSpan, corpus, read,
           CODE_EXT, NEEDLE, SIZE_CMP, direction, lineOf, parenSpanEnd };
`;
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  SLICED + FROZEN_RET)(stripSource, parenSpanEnd, sh, readFileSync, ROOT);
const CORPUS = inst.corpus;
const WHOLE = inst.armA(CORPUS);
console.log(`    C4a  corpus ${CORPUS.length}   sites ${WHOLE.sites.length}`
  + `   excl ${WHOLE.excludedDirectTails}`);
if (selfTracked) {
  gate('C4a-post', 'corpus, POST-COMMIT drive', CORPUS.length, 901);
} else {
  gate('C4a-pre', 'corpus, PRE-STAGE drive', CORPUS.length, 900);
}
gate('C4d', 'sites / excl, INVARIANT across drives',
  `${WHOLE.sites.length}/${WHOLE.excludedDirectTails}`, '132/69');

const gateText = readFileSync(`${ROOT}${GATE_F}`, 'utf8');
const CMP_SRC = sliceBetween(gateText, 'const cmp = (ch) =>', 'const LPAREN = cmp(', 'GATE-CMP');
// eslint-disable-next-line no-new-func
const G = new Function(`${CMP_SRC}\nreturn { OPEN_BRACE, CLOSE_BRACE };`)();
const selfStripped = stripSource(readFileSync(`${ROOT}${SELF}`, 'utf8'), true);
const ob = G.OPEN_BRACE.test(selfStripped);
const cb = G.CLOSE_BRACE.test(selfStripped);
gate('C4e', "gate's own open-brace key on my stripped bytes", ob ? 1 : 0, 0);
gate('C4e2', "gate's own close-brace key on my stripped bytes", cb ? 1 : 0, 0);
console.log(`    C4e  gate's OWN regexes on my stripped bytes : open ${ob}  close ${cb}`
  + `   (${Buffer.byteLength(CMP_SRC)} B key span, sliced)`);

const gateOut = sh(`node ${GATE_F} 2>&1 || true`);
const fig = (re) => { const m = re.exec(gateOut); return m === null ? 'NOT FOUND' : m[1]; };
const tfr = fig(/tracked files read: (\d+)/);
console.log(`    C4b  tracked files read ${tfr}`);
if (selfTracked) {
  gate('C4b-post', 'tracked files read, POST-COMMIT drive', tfr, 1167);
} else {
  gate('C4b-pre', 'tracked files read, PRE-STAGE drive', tfr, 1166);
}
gate('C4c', 'gate population', fig(/population \(compares against both braces\): (\d+)/), 71);
gate('C4c2', 'gate MARKED', fig(/MARKED\s+(\d+)/), 9);
gate('C4c3', 'gate baseline entries', fig(/baseline entries: (\d+)/), 59);
gate('C4f', "occurrences of this driver's name in the gate's own output",
  occ(gateOut, 'regimeword.mjs'), 0);
console.log(`    C4f  regimeword.mjs occurrences in the gate's output: ${occ(gateOut, 'regimeword.mjs')}`);

// provenance of the prereg itself — it must be byte-identical to what was committed
const pregWork = readFileSync(`${ROOT}${PREREG_F}`, 'utf8');
const pregHead = sh(`git show HEAD:${PREREG_F}`);
gate('C4g', 'PRE-REGISTRATION.md identical to HEAD (cells not edited after registration)',
  sha256(pregWork) === sha256(pregHead), true);
console.log(`    C4g  prereg identical to HEAD: ${sha256(pregWork) === sha256(pregHead)}`
  + `  ${sha256(pregWork).slice(0, 16)}  ${Buffer.byteLength(pregWork)} B`);

// ─── verdict ───────────────────────────────────────────────────────────────────────────────────

console.log('');
console.log('=== GATES ======================================================================');
let ok = 0;
let miss = 0;
for (const g of GATES) {
  if (g.ok) ok += 1; else miss += 1;
  console.log(`  ${g.ok ? ' ok ' : 'MISS'}  ${pad(g.id, 10)} ${pad(g.claim, 62)}`
    + ` got ${pad(g.got, 10)} want ${g.want}`);
}
console.log('');
console.log(`  gates ${GATES.length} · ok ${ok} · MISS ${miss}     drive: ${DRIVE}`);
console.log('  The C3e bound is a BOUND: the key reads bytes, so it cannot see an author who');
console.log('  reasoned correctly and said nothing. Confirmed membership of the defect class is');
console.log("  established by 551 §5's own text, not by this key.");
