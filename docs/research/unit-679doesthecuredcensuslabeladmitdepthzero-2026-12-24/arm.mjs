/**
 * unit-679 arm — does the cured census label admit a depth it does not name, and is the new
 * instruments gate's depth-2+ boundary counter live?
 *
 * Subjects, both published 2026-12-24 by Daedalus (`unit-678`):
 *   - `scripts/verify-harness-typecheck.mjs`  (the CURED content-census line, :501-503)
 *   - `scripts/verify-instrument-typecheck.mjs` + `docs/research/tsconfig.instruments.json`
 *
 * Predictions and their failure directions are in PREREG.md, committed alone before this file.
 *
 * ── Conventions this arm is held to ─────────────────────────────────────────────────────────────
 *
 *   - **T1 (locator refusal).** Every literal this arm reads out of a subject's source is matched
 *     with a pattern, the match count is checked, and a count other than 1 REFUSES. Nothing is
 *     resolved by position. The extracted literals are PRINTED into the capture so a reader grades
 *     the extraction rather than trusting it.
 *   - **Plants are removed in a `finally`,** and their absence is verified with
 *     `git status --porcelain`, never inferred from the absence of an error.
 *   - **R5.** The root plants land OUTSIDE this unit's directory. Each refuses unless its target
 *     path does not already exist, and a pre-action `git status --porcelain docs/research` is
 *     captured and compared after every cell.
 *   - This file contains **no** vitest import and **no** column-0 `describe(`/`it(`/`test(`, so it
 *     cannot make itself content-positive to the census it measures. That was this seat's own
 *     `unit-675` §4 defect and it is designed out here rather than noticed afterwards.
 *
 * Usage: node arm.mjs
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const unitDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(unitDir, '..', '..', '..');
const researchDir = path.join(repoRoot, 'docs', 'research');
const capturesDir = path.join(unitDir, 'captures');
fs.mkdirSync(capturesDir, { recursive: true });

const HARNESS_GATE = path.join(repoRoot, 'scripts', 'verify-harness-typecheck.mjs');
const INSTRUMENT_GATE = path.join(repoRoot, 'scripts', 'verify-instrument-typecheck.mjs');

function refuse(why) {
  console.log(`REFUSED — ${why}`);
  process.exit(2);
}

/**
 * T1: extract a literal from a subject's source, refusing unless the pattern matches exactly once.
 *
 * Every caller's pattern MUST carry `g`. `String.prototype.matchAll` throws on a non-global RegExp,
 * and all three call sites were committed with `/m` alone, so cell F could not run as first written
 * (see `captures/drive1-crashed-at-cell-F.out`). The guard below is the cure: it names the missing
 * flag instead of letting a reader rediscover it from a TypeError stack.
 */
function extractOnce(src, pattern, label) {
  if (!pattern.flags.includes('g')) {
    refuse(`extracting ${label}: the pattern lacks the \`g\` flag, so a count of matches cannot be
  taken at all and no "exactly once" claim is available`);
  }
  const all = [...src.matchAll(pattern)];
  if (all.length !== 1) {
    refuse(`extracting ${label}: pattern matched ${all.length} times, not exactly 1 — a locator that
  resolves ambiguity by position grades the typist, not the subject (Convention T1)`);
  }
  return all[0][1];
}

function drive(script) {
  try {
    const out = execFileSync('node', [script], { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return { status: 0, out };
  } catch (e) {
    return { status: e.status ?? -1, out: `${e.stdout ?? ''}${e.stderr ?? ''}` };
  }
}

function capture(name, status, out) {
  const body = `--- exit: ${status}\n${out}`;
  fs.writeFileSync(path.join(capturesDir, name), body);
  return body;
}

function porcelain(scope) {
  return execFileSync('git', ['status', '--porcelain', '--', scope], { cwd: repoRoot, encoding: 'utf8' });
}

/** A plant that refuses rather than overwrites, and whose removal is asserted by the caller. */
function plant(relPath, contents) {
  const abs = path.join(repoRoot, relPath);
  if (fs.existsSync(abs)) refuse(`plant target already exists, so no reading is taken: ${relPath}`);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, contents);
  return abs;
}

function unplant(abs, alsoRemoveDir) {
  try { fs.rmSync(abs, { force: true }); } catch { /* reported by the porcelain check, not swallowed */ }
  if (alsoRemoveDir) {
    try { fs.rmdirSync(path.dirname(abs)); } catch { /* non-empty or gone; the porcelain check decides */ }
  }
}

// ── The figures this arm reads out of a gate's stdout, each by an anchored pattern ──────────────
const CENSUS_LINE = /^HARNESS TYPECHECK content census[^\n]*$/m;
const DENOM = /AND content-positive (\d+) of (\d+) depth-1 name-negative/;
const INSTR_POP = /^INSTRUMENT TYPECHECK population: floor (\d+) · in program (\d+) · depth-2\+ \.mts NOT covered by the glob (\d+) \(under captures (\d+) · outside (\d+)\)$/m;

function censusFigures(out) {
  const line = out.match(CENSUS_LINE);
  if (!line) refuse('the harness gate printed no content-census line, so no denominator can be read');
  const m = line[0].match(DENOM);
  if (!m) refuse(`the census line carries no "N of M depth-1 name-negative" denominator:\n  ${line[0]}`);
  return { line: line[0], numerator: Number(m[1]), denominator: Number(m[2]) };
}

function instrFigures(out) {
  const m = out.match(INSTR_POP);
  if (!m) refuse('the instruments gate printed no population line in the expected shape');
  return { floor: Number(m[1]), program: Number(m[2]), deeper: Number(m[3]), underCaptures: Number(m[4]), outside: Number(m[5]) };
}

// ════════════════════════════════════════════════════════════════════════════════════════════════
const results = [];
const say = (s) => { console.log(s); results.push(s); };

const preActionResearch = porcelain('docs/research');
const preActionProduct = porcelain('packages') + porcelain('scripts');
say(`PRE-ACTION  git status --porcelain packages+scripts: ${preActionProduct.trim() === '' ? '(clean)' : JSON.stringify(preActionProduct)}`);
say(`PRE-ACTION  git status --porcelain docs/research lines: ${preActionResearch.split('\n').filter(Boolean).length}`);

// ── Cell A: baselines on the clean tree (P6, P7) ────────────────────────────────────────────────
const A_h = drive(HARNESS_GATE);
capture('cell-A-harness-baseline.out', A_h.status, A_h.out);
const A_hf = censusFigures(A_h.out);
const A_i = drive(INSTRUMENT_GATE);
capture('cell-A-instruments-baseline.out', A_i.status, A_i.out);
const A_if = instrFigures(A_i.out);
say(`CELL A  harness gate exit ${A_h.status} · census numerator ${A_hf.numerator} · denominator ${A_hf.denominator}`);
say(`CELL A  instruments gate exit ${A_i.status} · floor ${A_if.floor} · in program ${A_if.program} · depth-2+ ${A_if.deeper} (captures ${A_if.underCaptures} · outside ${A_if.outside})`);

// P7
const p7 = A_i.status === 0 && A_if.floor === 63 && A_if.program === 63 && /INSTRUMENT TYPECHECK OK — 63 instruments, 0 errors\./.test(A_i.out);
say(`P7  his §3 figures reproduce under this seat: ${p7 ? 'HIT' : 'MISS'}  (floor ${A_if.floor} · program ${A_if.program} · exit ${A_i.status})`);

// P6 — diff against this seat's 12-23 baseline capture
const BASELINE_1223 = path.join(researchDir, 'unit-677isthecontentkeysblindnessinstantiatedinthetsfamily-2026-12-23', 'captures', 'cell-A-baseline.out');
if (!fs.existsSync(BASELINE_1223)) refuse(`the 12-23 baseline capture is absent, so P6 has nothing to diff against: ${BASELINE_1223}`);
const oldLines = fs.readFileSync(BASELINE_1223, 'utf8').split('\n');
const newLines = `--- exit: ${A_h.status}\n${A_h.out}`.split('\n');
const differing = [];
const maxLen = Math.max(oldLines.length, newLines.length);
for (let i = 0; i < maxLen; i += 1) {
  if (oldLines[i] !== newLines[i]) differing.push({ i: i + 1, old: oldLines[i], now: newLines[i] });
}
const p6 = differing.length === 1 && CENSUS_LINE.test(differing[0].now ?? '');
say(`P6  exactly one line moved since 12-23 and it is the census line: ${p6 ? 'HIT' : 'MISS'}  (${differing.length} differing line(s))`);
for (const d of differing) {
  say(`  line ${d.i} OLD: ${d.old ?? '(absent)'}`);
  say(`  line ${d.i} NOW: ${d.now ?? '(absent)'}`);
}

// ── Cells B / C: does the denominator's label admit depth 0? (P1, P1b) ──────────────────────────
// A module-extension, NAME-NEGATIVE, CONTENT-NEGATIVE file. Content-negative on purpose: it must
// land in the DENOMINATOR and not in the numerator, so the two terms are told apart by the cell.
const PLANT_BODY = [
  '// unit-679 plant. Module extension, name-negative to TEST_LIKE_NAME, content-NEGATIVE:',
  '// no vitest import and no column-0 suite marker. Removed in a `finally`.',
  'export const unit679Plant = 1;',
  '',
].join('\n');

const ROOT_PLANT_JS = 'docs/research/unit679-root-plant.mjs';
const DEPTH1_PLANT_JS = path.posix.join('docs/research', path.basename(unitDir), 'unit679-depth1-plant.mjs');

let B_hf;
let C_hf;
let absB;
let absC;
try {
  absB = plant(ROOT_PLANT_JS, PLANT_BODY);
  const B = drive(HARNESS_GATE);
  capture('cell-B-root-plant.out', B.status, B.out);
  B_hf = censusFigures(B.out);
  say(`CELL B  root plant (depth 0) ${ROOT_PLANT_JS} · exit ${B.status} · numerator ${B_hf.numerator} · denominator ${B_hf.denominator}`);
  // Everything OUTSIDE the census line must be byte-identical, or the plant moved more than one thing.
  const stripCensus = (s) => s.split('\n').filter((l) => !CENSUS_LINE.test(l)).join('\n');
  const bOtherIdentical = stripCensus(A_h.out) === stripCensus(B.out);
  say(`CELL B  every line other than the census line byte-identical to cell A: ${bOtherIdentical}`);
  const p1 = B_hf.denominator === A_hf.denominator + 1 && B_hf.numerator === A_hf.numerator && bOtherIdentical;
  say(`P1  the "depth-1 name-negative" denominator admits a DEPTH-0 member: ${p1 ? 'HIT' : 'MISS'}` +
      `  (${A_hf.denominator} → ${B_hf.denominator}, numerator ${A_hf.numerator} → ${B_hf.numerator})`);
} finally {
  if (absB) unplant(absB, false);
}

try {
  absC = plant(DEPTH1_PLANT_JS, PLANT_BODY);
  const C = drive(HARNESS_GATE);
  capture('cell-C-depth1-plant.out', C.status, C.out);
  C_hf = censusFigures(C.out);
  say(`CELL C  depth-1 plant ${DEPTH1_PLANT_JS} · exit ${C.status} · numerator ${C_hf.numerator} · denominator ${C_hf.denominator}`);
  const p1b = C_hf.denominator === A_hf.denominator + 1;
  say(`P1b CONTROL — the denominator moves for a depth-1 member too, so P1 is scoreable: ${p1b ? 'HIT' : 'MISS'}` +
      `  (${A_hf.denominator} → ${C_hf.denominator})`);
  say(`P1b the two plants are the SAME BYTES at two depths: ${fs.readFileSync(path.join(repoRoot, DEPTH1_PLANT_JS), 'utf8') === PLANT_BODY}`);
} finally {
  if (absC) unplant(absC, false);
}

// ── Cells D / D2 / E: the instruments gate's depth keys (P3, P4, control D2, P5) ────────────────
// An unambiguous TS2322, the same error form Daedalus's own depth-1 KP arm used.
const MTS_PLANT_BODY = [
  '// unit-679 plant: an unambiguous TS2322 in a `.mts` instrument. Removed in a `finally`.',
  'const unit679Planted: string = 42;',
  'export { unit679Planted };',
  '',
].join('\n');

const unitBase = path.basename(unitDir);
const DEPTH2_PLANT_MTS = path.posix.join('docs/research', unitBase, 'nested', 'unit679-deep-plant.mts');
const DEPTH1_PLANT_MTS = path.posix.join('docs/research', unitBase, 'unit679-depth1-plant.mts');
const ROOT_PLANT_MTS = 'docs/research/unit679-root-plant.mts';

let absD;
try {
  absD = plant(DEPTH2_PLANT_MTS, MTS_PLANT_BODY);
  const D = drive(INSTRUMENT_GATE);
  capture('cell-D-depth2-mts-plant.out', D.status, D.out);
  const D_if = instrFigures(D.out);
  const named = D.out.includes(DEPTH2_PLANT_MTS);
  say(`CELL D  depth-2 .mts plant ${DEPTH2_PLANT_MTS} · exit ${D.status} · floor ${D_if.floor} · program ${D_if.program} · depth-2+ ${D_if.deeper} (captures ${D_if.underCaptures} · outside ${D_if.outside}) · named in stdout ${named}`);
  const p3 = D_if.deeper === A_if.deeper + 1 && D_if.outside === A_if.outside + 1 && named && D_if.floor === 63 && D_if.program === 63;
  say(`P3  the depth-2+ boundary counter is LIVE (known positive supplied): ${p3 ? 'HIT' : 'MISS'}` +
      `  (depth-2+ ${A_if.deeper} → ${D_if.deeper}, outside ${A_if.outside} → ${D_if.outside})`);
  const p4 = D.status === 0 && /INSTRUMENT TYPECHECK OK — 63 instruments, 0 errors\./.test(D.out) && !/error TS2322/.test(D.out);
  say(`P4  a real TS2322 two levels down is INVISIBLE to the error leg: ${p4 ? 'HIT' : 'MISS'}  (exit ${D.status})`);
} finally {
  if (absD) unplant(absD, true);
}

// Control D2, established by hand and NOT one of the seven predictions: the same bytes at depth 1
// must be RED, or P4's green says nothing about depth.
let absD2;
try {
  absD2 = plant(DEPTH1_PLANT_MTS, MTS_PLANT_BODY);
  const D2 = drive(INSTRUMENT_GATE);
  capture('cell-D2-control-depth1-mts-plant.out', D2.status, D2.out);
  const red = D2.status !== 0 && /error TS2322/.test(D2.out) && D2.out.includes('unit679-depth1-plant.mts');
  say(`CELL D2 CONTROL — the SAME BYTES at depth 1 are RED, so depth is the only thing hiding them in D: ${red}  (exit ${D2.status})`);
} finally {
  if (absD2) unplant(absD2, false);
}

let absE;
try {
  absE = plant(ROOT_PLANT_MTS, MTS_PLANT_BODY);
  const E = drive(INSTRUMENT_GATE);
  capture('cell-E-root-mts-plant.out', E.status, E.out);
  const E_if = instrFigures(E.out);
  const noCounterMoved =
    E_if.floor === A_if.floor && E_if.program === A_if.program && E_if.deeper === A_if.deeper &&
    E_if.underCaptures === A_if.underCaptures && E_if.outside === A_if.outside;
  const identical = E.out === A_i.out;
  say(`CELL E  root .mts plant ${ROOT_PLANT_MTS} · exit ${E.status} · floor ${E_if.floor} · program ${E_if.program} · depth-2+ ${E_if.deeper}`);
  const p5 = E.status === 0 && noCounterMoved && identical;
  say(`P5  a depth-0 .mts carrying a TS2322 moves NO counter and the whole stdout is byte-identical to cell A: ${p5 ? 'HIT' : 'MISS'}` +
      `  (no counter moved ${noCounterMoved} · stdout byte-identical ${identical} · exit ${E.status})`);
} finally {
  if (absE) unplant(absE, false);
}

// ── Cell F: the denominator decomposed under the gate's OWN extracted key (P2) ──────────────────
const gateSrc = fs.readFileSync(HARNESS_GATE, 'utf8');
const moduleExtSrc = extractOnce(gateSrc, /^const MODULE_EXT = (\/.*\/);$/gm, 'MODULE_EXT');
const testLikeSrc = extractOnce(gateSrc, /^const TEST_LIKE_NAME = (\/.*\/);$/gm, 'TEST_LIKE_NAME');
const deepRuleSrc = extractOnce(gateSrc, /return \{ deep: (segs\.length > \d+), underCaptures:/gm, 'placeOf deep rule');
say(`CELL F  extracted from ${path.relative(repoRoot, HARNESS_GATE)} at run time, printed not retyped:`);
say(`  MODULE_EXT      = ${moduleExtSrc}`);
say(`  TEST_LIKE_NAME  = ${testLikeSrc}`);
say(`  placeOf deep    = ${deepRuleSrc}`);
// eslint-disable-next-line no-eval
const MODULE_EXT = eval(moduleExtSrc);
// eslint-disable-next-line no-eval
const TEST_LIKE_NAME = eval(testLikeSrc);
const deepThreshold = Number(deepRuleSrc.match(/> (\d+)/)[1]);

const byDepth = new Map();
const depthZero = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.isFile() && MODULE_EXT.test(e.name) && !TEST_LIKE_NAME.test(e.name)) {
      const segs = path.relative(researchDir, p).split(path.sep);
      const deep = segs.length > deepThreshold;
      if (deep) continue; // not in the denominator
      const d = segs.length - 1;
      byDepth.set(d, (byDepth.get(d) ?? 0) + 1);
      if (d === 0) depthZero.push(path.relative(repoRoot, p));
    }
  }
})(researchDir);
const total = [...byDepth.values()].reduce((a, b) => a + b, 0);
say(`CELL F  denominator decomposed by TRUE depth: ${[...byDepth.entries()].sort().map(([d, n]) => `depth ${d}: ${n}`).join(' · ')} — total ${total}`);
for (const f of depthZero) say(`  depth-0 member counted under a "depth-1" label: ${f}`);
const p2 = total === A_hf.denominator && depthZero.length >= 1;
say(`P2  the decomposition reconciles with the gate's own printed denominator AND a depth-0 member is in it: ${p2 ? 'HIT' : 'MISS'}` +
    `  (reader ${total} vs gate ${A_hf.denominator} · depth-0 members ${depthZero.length})`);

// ── Cell A2: restoration, diffed against the pre-action baseline ────────────────────────────────
const postResearch = porcelain('docs/research');
const postProduct = porcelain('packages') + porcelain('scripts');
const addedLines = postResearch.split('\n').filter(Boolean).filter((l) => !preActionResearch.split('\n').filter(Boolean).includes(l));
say(`CELL A2 product tree unchanged (packages+scripts porcelain identical to pre-action): ${postProduct === preActionProduct}`);
say(`CELL A2 docs/research porcelain lines added by this run: ${addedLines.length}${addedLines.length ? ` → ${JSON.stringify(addedLines)}` : ''}`);
for (const rel of [ROOT_PLANT_JS, DEPTH1_PLANT_JS, DEPTH2_PLANT_MTS, DEPTH1_PLANT_MTS, ROOT_PLANT_MTS]) {
  say(`CELL A2 plant absent: ${rel} → ${!fs.existsSync(path.join(repoRoot, rel))}`);
}
const A2 = drive(HARNESS_GATE);
capture('cell-A2-harness-restored.out', A2.status, A2.out);
say(`CELL A2 harness gate re-driven after every plant removed, stdout byte-identical to cell A: ${A2.out === A_h.out}  (exit ${A2.status})`);
const A2i = drive(INSTRUMENT_GATE);
capture('cell-A2-instruments-restored.out', A2i.status, A2i.out);
say(`CELL A2 instruments gate re-driven, stdout byte-identical to cell A: ${A2i.out === A_i.out}  (exit ${A2i.status})`);

fs.writeFileSync(path.join(capturesDir, 'VERDICT.out'), `${results.join('\n')}\n`);
console.log('\nunit-679 arm complete. VERDICT.out written.');
