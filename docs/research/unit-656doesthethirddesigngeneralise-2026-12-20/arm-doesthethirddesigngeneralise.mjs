/**
 * unit-656 — Does the third design generalise? A census at GUARD granularity.
 *
 * Registered in `PRE-REGISTRATION.md`, committed alone before this file existed. This file is
 * committed BEFORE IT RUNS. Read that file for the question, the classification, P1–P5 with their
 * registered directions, both cripples with their registered expected verdicts, and five declared
 * limits written down before the result was known.
 *
 * READS ONLY. No file in any prior unit is edited — they all have committed captures. Both cripples
 * are applied to an IN-MEMORY copy of the read text; `sha256` of every file read is printed.
 *
 * WHICH READER, AND WHY NOT A HAND-ROLLED ONE. Brace depth and operand extraction run over
 * `stripSource(src, true)` (strings AND comments blanked, length preserved) and the fact-naming scan
 * runs over `stripSource(src, false)` (comments blanked, string bodies KEPT) — both from
 * `scripts/lib/strip-source.mjs`, which is the tree's shared answer to 'which bytes are code?' and
 * the only one of the three former readers not fooled by a regex literal containing an apostrophe.
 * The two readings are exactly the two this census needs: a `{` inside a string must not move depth,
 * and an operand named inside a printed string must count.
 *
 * AND A CORRECTION TO WHAT THIS HEADER FIRST CLAIMED, kept because the claim was wrong and the gate
 * is what found it. The first draft of this paragraph said that using `stripSource` was what kept
 * this arm out of `verify-decl-body-slicers`'s population. It did not: cleaning the INPUT is not the
 * same as not hand-rolling the SCAN, and the per-character `{`/`}` accumulator that computed line
 * depth was itself a brace-balance slicer. The gate went RED at the arm's own commit, naming this
 * file as a 74th population member. Depth and condition spans now come from `braceSpanEnd` and
 * `parenSpanEnd` in `scripts/lib/decl-body.mjs`. The marker route was available and would have been
 * dishonest — this file's job is not to reproduce that defect — so the repair is a real adoption.
 *
 * Usage:
 *   node arm-doesthethirddesigngeneralise.mjs
 *   node arm-doesthethirddesigngeneralise.mjs --cripple=blindtrace
 *   node arm-doesthethirddesigngeneralise.mjs --cripple=arity1
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { braceSpanEnd, parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const RESEARCH = join(ROOT, 'docs/research');
const out = (/** @type {string} */ s) => console.log(s);

const CRIPPLE = (process.argv.find((a) => a.startsWith('--cripple=')) || '').split('=')[1] || 'none';
if (!['none', 'blindtrace', 'arity1'].includes(CRIPPLE)) {
  console.error(`REFUSED (0): unknown cripple "${CRIPPLE}"`);
  process.exit(2);
}

/** Registered in §2 of the PREREG, read live at 10:49 PST before any driver existed. */
const EXPECTED_FILES = 28;
const EXPECTED_EXITS = 48;

/** P1/P2 addresses, registered in §4. Line numbers are 1-indexed. */
const KP_FILE = 'unit-650thearityisclosed-2026-12-19/derive-the-map.mjs';
const KP_POS_LINE = 91;
const KN_NEG_LINE = 82;

const JS_KEYWORDS = new Set([
  'if', 'else', 'return', 'const', 'let', 'var', 'function', 'new', 'typeof', 'instanceof', 'in',
  'of', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'try', 'catch', 'finally',
  'throw', 'this', 'true', 'false', 'null', 'undefined', 'void', 'delete', 'await', 'async',
  'class', 'extends', 'super', 'yield', 'import', 'export', 'default', 'from', 'process', 'Number',
  'String', 'Boolean', 'Object', 'Array', 'Math', 'JSON', 'console', 'length',
]);

// ---------------------------------------------------------------- population

/** @returns {string[]} repo-relative paths, sorted */
const population = () => {
  const dirs = readdirSync(RESEARCH).filter((d) => /^unit-6(4[5-9]|5[0-5])/.test(d)).sort();
  /** @type {string[]} */
  const files = [];
  for (const d of dirs) {
    const full = join(RESEARCH, d);
    if (!statSync(full).isDirectory()) continue;
    for (const f of readdirSync(full).sort()) if (f.endsWith('.mjs')) files.push(`${d}/${f}`);
  }
  return files;
};

const FILES = population();

out('unit-656 — does the third design generalise? A census at GUARD granularity.');
out(`cripple: ${CRIPPLE}`);
out('');
out('## G0 — population gate (registered constants, not re-keyed to fit)');
out(`  dirs matched /^unit-6(4[5-9]|5[0-5])/ : ${new Set(FILES.map((f) => f.split('/')[0])).size}`);
out(`  .mjs files  live ${FILES.length}  registered ${EXPECTED_FILES}`);
if (FILES.length !== EXPECTED_FILES) {
  console.error(`REFUSED (1): live file count ${FILES.length} != registered ${EXPECTED_FILES}`);
  process.exit(3);
}

// ---------------------------------------------------------------- per-file readings

/** @type {Map<string, {raw: string[], code: string[], nocmt: string[], depth: number[], sha: string}>} */
const READ = new Map();
let rawExits = 0;
for (const rel of FILES) {
  const src = readFileSync(join(RESEARCH, rel), 'utf8');
  const sha = createHash('sha256').update(src).digest('hex').slice(0, 12);
  const code = stripSource(src, true);
  const nocmt = stripSource(src, false);
  if (code.length !== src.length || nocmt.length !== src.length) {
    console.error(`REFUSED (2): stripSource changed length for ${rel} — offsets would be wrong`);
    process.exit(4);
  }
  const rawLines = src.split('\n');
  const codeLines = code.split('\n');

  /**
   * Brace depth AT THE START of each line — computed from `braceSpanEnd`, the tree's sanctioned
   * brace-balance reader, NOT from a hand-rolled accumulator. Every `{` in the code-only reading is
   * asked for its closing `}`; depth at an offset is then the number of spans containing it. The
   * first draft of this arm accumulated `{`/`}` per character and `verify-decl-body-slicers` caught
   * it as a 74th population member and went RED at the commit. That refusal was correct and the
   * repair is this block; the defect is reported in RESULTS rather than quietly fixed.
   */
  /** @type {[number, number][]} */
  const spans = [];
  for (let i = 0; i < code.length; i++) {
    if (code[i] !== '{') continue;
    const end = braceSpanEnd(code, i);
    if (end !== -1) spans.push([i, end]);
  }
  /** @type {number[]} */
  const depth = [];
  /** @type {number[]} */
  const lineStart = [];
  let off = 0;
  for (const L of codeLines) {
    const here = off;
    lineStart.push(here);
    depth.push(spans.filter(([s, e]) => s < here && here < e).length);
    off += L.length + 1;
  }
  READ.set(rel, { raw: rawLines, code: codeLines, nocmt: nocmt.split('\n'), depth, lineStart, codeText: code, sha });
  rawExits += (src.match(/process\.exit\(/g) || []).length;
}

out(`  process.exit( sites, RAW reading  live ${rawExits}  registered ${EXPECTED_EXITS}`);
if (rawExits !== EXPECTED_EXITS) {
  console.error(`REFUSED (3): live exit count ${rawExits} != registered ${EXPECTED_EXITS}`);
  process.exit(5);
}
out('  G0 OK — population is the registered one.');
out('');

// ---------------------------------------------------------------- classification

/** Word-bounded occurrence of `name` in `hay`. */
const names = (/** @type {string} */ hay, /** @type {string} */ name) =>
  new RegExp(`(?<![\\w$])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w$])`).test(hay);

/** Identifiers in a condition, minus keywords and property names after a dot. */
const operandsOf = (/** @type {string} */ cond) => {
  const noProps = cond.replace(/\.\s*([A-Za-z_$][\w$]*)/g, '.');
  const ids = noProps.match(/[A-Za-z_$][\w$]*/g) || [];
  return [...new Set(ids.filter((i) => !JS_KEYWORDS.has(i)))];
};

/**
 * Condition text for the `if (` whose `(` sits at offset `open` in the code-only reading — the span
 * found by `parenSpanEnd`, the same sanctioned reader as `braceSpanEnd` above, for the same reason.
 * Returns the condition and the line the `)` lands on.
 */
const condAt = (/** @type {string} */ code, /** @type {number} */ open, /** @type {number[]} */ lineStart) => {
  const close = parenSpanEnd(code, open);
  if (close === -1) return null;
  let endLine = 0;
  while (endLine + 1 < lineStart.length && lineStart[endLine + 1] <= close) endLine++;
  return { cond: code.slice(open + 1, close), endLine };
};

/** @type {{rel:string,line:number,exitCode:string,arity:number,ops:string[],gnames:number,trace:Record<number,number>,bucket:string,why:string}[]} */
const GUARDS = [];
let zeroExits = 0;

for (const rel of FILES) {
  const { raw, code, nocmt, depth, lineStart, codeText } = /** @type {any} */ (READ.get(rel));
  for (let i = 0; i < code.length; i++) {
    let idx = code[i].indexOf('process.exit(');
    while (idx !== -1) {
      const m = code[i].slice(idx).match(/^process\.exit\(\s*(-?\d+|[A-Za-z_$][\w$]*)/);
      const exitCode = m ? m[1] : '?';
      if (exitCode === '0') { zeroExits++; idx = code[i].indexOf('process.exit(', idx + 1); continue; }

      // governing `if (` — nearest at or above, within 6 lines
      let cond = null, ifLine = -1;
      for (let k = i; k >= Math.max(0, i - 6); k--) {
        const ifIdx = code[k].search(/(?<![\w$])if\s*\(/);
        if (ifIdx === -1) continue;
        const open = lineStart[k] + code[k].indexOf('(', ifIdx);
        const got = condAt(codeText, open, lineStart);
        if (got && got.endLine <= i) { cond = got.cond; ifLine = k; break; }
      }

      const rec = {
        rel, line: i + 1, exitCode, arity: 0, ops: /** @type {string[]} */ ([]), gnames: 0,
        trace: /** @type {Record<number, number>} */ ({}), bucket: '', why: '',
      };

      if (cond === null) {
        rec.bucket = 'NO-CONDITION';
        rec.why = 'no `if (` with a balanced condition in the 6 lines at or above';
        GUARDS.push(rec);
        idx = code[i].indexOf('process.exit(', idx + 1);
        continue;
      }

      const ops = operandsOf(cond);
      rec.ops = ops;
      rec.arity = CRIPPLE === 'arity1' ? Math.min(1, ops.length) : ops.length;

      if (depth[i] !== 0) {
        rec.bucket = 'DEPTH-UNDETERMINED';
        rec.why = `exit at brace depth ${depth[i]}, not 0 — cannot speak to unconditionality above it`;
        GUARDS.push(rec);
        idx = code[i].indexOf('process.exit(', idx + 1);
        continue;
      }
      if (rec.arity < 2) {
        rec.bucket = 'NOT-FUSED';
        rec.why = `arity ${rec.arity}`;
        GUARDS.push(rec);
        idx = code[i].indexOf('process.exit(', idx + 1);
        continue;
      }

      // the guard's OWN printed string: prints inside the guard body, `if` line .. exit line
      let guardPrint = '';
      for (let k = Math.max(0, ifLine); k <= i; k++) {
        if (/(?:console\.(?:error|log|warn)|out)\s*\(/.test(nocmt[k])) guardPrint += nocmt[k] + '\n';
      }
      rec.gnames = ops.filter((o) => names(guardPrint, o)).length;

      // trace_names(W): statement-level print lines strictly above the `if`, same depth 0, no `if (`
      for (const W of [1, 2, 3, 4, 5]) {
        let best = 0;
        for (let k = ifLine - 1; k >= Math.max(0, ifLine - W); k--) {
          if (depth[k] !== 0) continue;
          if (!/^\s*(?:out|console\.log)\s*\(/.test(code[k])) continue;
          if (/(?<![\w$])if\s*\(/.test(code[k])) continue;
          const hit = ops.filter((o) => names(nocmt[k], o)).length;
          if (hit > best) best = hit;
        }
        rec.trace[W] = CRIPPLE === 'blindtrace' ? 0 : best;
      }

      rec.bucket = rec.gnames >= 1 ? 'D1' : (rec.trace[1] === rec.arity ? 'D3' : 'D2');
      rec.why = `arity ${rec.arity} · guard_names ${rec.gnames} · trace(W=1) ${rec.trace[1]}`;
      GUARDS.push(rec);
      idx = code[i].indexOf('process.exit(', idx + 1);
    }
  }
}

// bucket at a given W (D1 is W-independent)
const bucketAt = (/** @type {any} */ g, /** @type {number} */ W) =>
  !['D1', 'D2', 'D3'].includes(g.bucket) ? g.bucket
    : g.gnames >= 1 ? 'D1' : (g.trace[W] === g.arity ? 'D3' : 'D2');

const countAt = (/** @type {string} */ b, /** @type {number} */ W) =>
  GUARDS.filter((g) => bucketAt(g, W) === b).length;

out('## G1 — every refusal guard, one row each (W=1 bucket)');
out('');
out('  bucket               exit  arity  gn  tr1  line  file');
for (const g of GUARDS) {
  out(`  ${g.bucket.padEnd(20)} ${String(g.exitCode).padStart(4)} ${String(g.arity).padStart(6)} ` +
    `${String(g.gnames).padStart(3)} ${String(g.trace[1] ?? '-').padStart(4)} ` +
    `${String(g.line).padStart(5)}  ${g.rel}`);
}
out('');
out(`  refusal guards (exit != 0): ${GUARDS.length}   exit(0) sites excluded and counted: ${zeroExits}`);
out(`  sum check: ${GUARDS.length} + ${zeroExits} = ${GUARDS.length + zeroExits}  (raw exit sites ${rawExits})`);
out('');

out('## G2 — bucket distribution, at every W in 1..5');
out('');
out('    W    D1   D2   D3  | NOT-FUSED  DEPTH-UNDET  NO-COND');
for (const W of [1, 2, 3, 4, 5]) {
  out(`  ${String(W).padStart(3)} ${String(countAt('D1', W)).padStart(5)} ${String(countAt('D2', W)).padStart(4)} ` +
    `${String(countAt('D3', W)).padStart(4)}  | ${String(countAt('NOT-FUSED', W)).padStart(9)} ` +
    `${String(countAt('DEPTH-UNDETERMINED', W)).padStart(12)} ${String(countAt('NO-CONDITION', W)).padStart(8)}`);
}
out('');
out('  D3 members at W=1:');
const d3 = GUARDS.filter((g) => bucketAt(g, 1) === 'D3');
if (d3.length === 0) out('    (none)');
for (const g of d3) out(`    ${g.rel}:${g.line}  arity ${g.arity}  trace ${g.trace[1]}`);
out('');

// ---------------------------------------------------------------- grading

const kpPos = GUARDS.find((g) => g.rel === KP_FILE && g.line === KP_POS_LINE);
const kpNeg = GUARDS.find((g) => g.rel === KP_FILE && g.line === KN_NEG_LINE);

out('## G3 — predictions, graded in registered order (P1 FIRST)');
out('');

let p1 = 'REFUTED', p1note = '';
if (!kpPos) {
  p1 = 'UNGRADEABLE';
  p1note = `no guard row at ${KP_FILE}:${KP_POS_LINE} at all — the address itself did not resolve`;
} else if (!['D1', 'D2', 'D3'].includes(kpPos.bucket)) {
  p1 = 'UNGRADEABLE';
  p1note = `KP is OUT of the fused population (${kpPos.bucket}: ${kpPos.why}) — absent from the ` +
    `population is NOT the same as classified wrong, and §5 registered that this must read ` +
    `UNGRADEABLE rather than REFUTED`;
} else if (kpPos.bucket === 'D3' && kpPos.arity === 4 && kpPos.gnames === 0 && kpPos.trace[1] === 4) {
  p1 = 'HIT';
  p1note = 'D3, arity 4, guard_names 0, trace(W=1) 4 — exactly as registered';
} else {
  p1note = `classified ${kpPos.bucket} — ${kpPos.why}`;
}
out(`  P1  known positive ${KP_FILE}:${KP_POS_LINE} is D3     ${p1}`);
out(`      ${p1note}`);

/**
 * P2 IS GRADED EVEN WHEN P1 IS NOT HIT. My own PREREG says two incompatible things about this —
 * §4's P1 says "P2–P5 must print UNGRADEABLE" and §5's blindtrace row says "P2 still HIT and
 * unmoved". The arm resolves it in §5's direction and RESULTS reports the conflict as my defect.
 * The reason §5 is the right half: a cripple table whose NEGATIVE control goes silent when the
 * positive dies has no uncrippled row to read, and scores a dead detector green.
 */
let p2 = 'REFUTED', p2note = '';
if (!kpNeg) { p2 = 'UNGRADEABLE'; p2note = `no guard row at ${KP_FILE}:${KN_NEG_LINE}`; }
else {
  const allW = [1, 2, 3, 4, 5].every((W) => bucketAt(kpNeg, W) === 'D2');
  if (allW) { p2 = 'HIT'; p2note = `D2 at every W in 1..5 — ${kpNeg.why}`; }
  else p2note = `buckets by W: ${[1, 2, 3, 4, 5].map((W) => `${W}:${bucketAt(kpNeg, W)}`).join(' ')} — ${kpNeg.why}`;
}
out(`  P2  known NEGATIVE ${KP_FILE}:${KN_NEG_LINE} is D2 at every W   ${p2}`);
out(`      ${p2note}`);

const dead = p1 !== 'HIT';
const d3at1 = countAt('D3', 1);
const d3at5 = countAt('D3', 5);

const p3 = dead ? 'UNGRADEABLE' : (d3at1 >= 2 ? 'HIT' : 'REFUTED');
out(`  P3  D3 count at W=1 is >= 2 (his one file is not unique)   ${p3}`);
out(`      D3 at W=1 = ${d3at1}${dead ? '  [P1 not HIT — no verdict is reportable from a dead instrument]' : ''}`);

const fused = { D1: countAt('D1', 1), D2: countAt('D2', 1), D3: countAt('D3', 1) };
const p4 = dead ? 'UNGRADEABLE'
  : (fused.D2 > fused.D1 && fused.D2 > fused.D3 ? 'HIT' : 'REFUTED');
out(`  P4  D2 is the largest of the three fused buckets at W=1   ${p4}`);
out(`      D1 ${fused.D1} · D2 ${fused.D2} · D3 ${fused.D3}${dead ? '  [vacuous under a cripple that empties trace — UNGRADEABLE]' : ''}`);

const p5 = dead ? 'UNGRADEABLE' : (d3at1 === d3at5 ? 'HIT' : 'REFUTED');
out(`  P5  D3 count at W=1 equals D3 count at W=5 (not knife-edge)   ${p5}`);
out(`      W=1 ${d3at1} · W=5 ${d3at5}${dead ? '  [UNGRADEABLE]' : ''}`);
out('');

out('## G4 — provenance');
out('');
for (const rel of FILES) out(`  sha256[0:12] ${/** @type {any} */ (READ.get(rel)).sha}  ${rel}`);
out('');
out(`  reader: scripts/lib/strip-source.mjs (stripSource(src,true) for depth+operands, ` +
  `stripSource(src,false) for the naming scan) — not hand-rolled, see this file's header`);
out(`  cripple applied: ${CRIPPLE} — IN MEMORY ONLY, no file on disk was written by this arm`);
out('');
out(`VERDICT LINE  P1 ${p1} · P2 ${p2} · P3 ${p3} · P4 ${p4} · P5 ${p5}`);
