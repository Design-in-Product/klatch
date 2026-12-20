/**
 * unit-656 POST-HOC 1 — the guard's own STRING, not the guard's own LINE.
 *
 * COMMITTED BEFORE IT RUNS. Not pre-registered: this exists because the arm's P1 refuted, and what
 * it measures is a repair the arm's result demanded. Its verdicts are post-hoc and are labelled as
 * such in `RESULTS.md` — they are not registered predictions and must not be quoted as if they were.
 *
 * ## The defect it repairs
 *
 * The arm computed `guard_names` by scanning, for an operand's name, every LINE between the `if` and
 * the `process.exit` that contains a print call. In this corpus almost every refusal guard is written
 * on ONE line:
 *
 *     if (!mPair || !mZero || !mTwo || !mCarry) { console.error('REFUSED (d): …'); process.exit(6); }
 *
 * so the condition and the printed string share a line, and every operand in the condition was
 * counted as named by the guard's own message. `guard_names` therefore measured *the condition*, not
 * *the message* — the two mechanisms this unit exists to tell apart — and D1 absorbed 12 guards while
 * D3 went to 0. It is the containment-match failure in its purest form: the key matched the right
 * token in the wrong span.
 *
 * ## The repair
 *
 * `guard_names` is now computed over the ARGUMENT SPAN of each print call inside the guard body,
 * sliced with `parenSpanEnd` — the same sanctioned reader the arm uses for conditions. Nothing
 * outside a print call's parentheses can contribute a name.
 *
 * ## And two grader defects the cripple captures exposed, repaired here as well
 *
 * - P2 had no absent-from-population check while P1 had one, so under `--cripple=arity1` the arm
 *   printed REFUTED for a row that was merely NOT-FUSED. Both controls now get the same check.
 * - `--cripple=blindtrace` moved not one bucket against the broken instrument, because
 *   `guard_names >= 1` excluded every state the trace key decides. It is re-driven here against the
 *   repaired instrument to find out whether it bites once the outer branch stops absorbing.
 *
 * Usage:
 *   node posthoc-1-the-guards-own-string-not-its-line.mjs
 *   node posthoc-1-the-guards-own-string-not-its-line.mjs --cripple=blindtrace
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
if (!['none', 'blindtrace'].includes(CRIPPLE)) {
  console.error(`REFUSED (0): unknown cripple "${CRIPPLE}"`);
  process.exit(2);
}

const EXPECTED_FILES = 28;
const KP_FILE = 'unit-650thearityisclosed-2026-12-19/derive-the-map.mjs';
const KP_POS_LINE = 91;
const KN_NEG_LINE = 82;
/** Read off the arm's own frozen G4 block, so this post-hoc is gated to the SAME subject bytes. */
const KP_SHA = '644853dd6cf2';

const JS_KEYWORDS = new Set([
  'if', 'else', 'return', 'const', 'let', 'var', 'function', 'new', 'typeof', 'instanceof', 'in',
  'of', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'try', 'catch', 'finally',
  'throw', 'this', 'true', 'false', 'null', 'undefined', 'void', 'delete', 'await', 'async',
  'class', 'extends', 'super', 'yield', 'import', 'export', 'default', 'from', 'process', 'Number',
  'String', 'Boolean', 'Object', 'Array', 'Math', 'JSON', 'console', 'length',
]);

const names = (/** @type {string} */ hay, /** @type {string} */ name) =>
  new RegExp(`(?<![\\w$])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w$])`).test(hay);

const operandsOf = (/** @type {string} */ cond) => {
  const noProps = cond.replace(/\.\s*([A-Za-z_$][\w$]*)/g, '.');
  const ids = noProps.match(/[A-Za-z_$][\w$]*/g) || [];
  return [...new Set(ids.filter((i) => !JS_KEYWORDS.has(i)))];
};

const dirs = readdirSync(RESEARCH).filter((d) => /^unit-6(4[5-9]|5[0-5])/.test(d)).sort();
/** @type {string[]} */
const FILES = [];
for (const d of dirs) {
  const full = join(RESEARCH, d);
  if (!statSync(full).isDirectory()) continue;
  for (const f of readdirSync(full).sort()) if (f.endsWith('.mjs')) FILES.push(`${d}/${f}`);
}

out('unit-656 POST-HOC 1 — the guard\'s own STRING, not the guard\'s own LINE.');
out(`cripple: ${CRIPPLE}`);
out('');
out('## H0 — same subject as the arm, gated not assumed');
out(`  .mjs files  live ${FILES.length}  arm's ${EXPECTED_FILES}`);
if (FILES.length !== EXPECTED_FILES) {
  console.error(`REFUSED (1): population moved — live ${FILES.length} != arm's ${EXPECTED_FILES}`);
  process.exit(3);
}

/** @type {Map<string, any>} */
const READ = new Map();
for (const rel of FILES) {
  const src = readFileSync(join(RESEARCH, rel), 'utf8');
  const sha = createHash('sha256').update(src).digest('hex').slice(0, 12);
  const code = stripSource(src, true);
  const nocmt = stripSource(src, false);
  const codeLines = code.split('\n');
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
    lineStart.push(off);
    const here = off;
    depth.push(spans.filter(([s, e]) => s < here && here < e).length);
    off += L.length + 1;
  }
  READ.set(rel, { code: codeLines, codeText: code, nocmt, nocmtLines: nocmt.split('\n'), depth, lineStart, sha });
}
const kpSha = READ.get(KP_FILE).sha;
out(`  KP file sha256[0:12] live ${kpSha}  arm's frozen G4 ${KP_SHA}`);
if (kpSha !== KP_SHA) {
  console.error(`REFUSED (2): the KP file's bytes moved since the arm ran — not the same subject`);
  process.exit(4);
}
out('  H0 OK — same 28 files, and the KP file is byte-identical to the arm\'s reading.');
out('');

const condAt = (/** @type {string} */ code, /** @type {number} */ open, /** @type {number[]} */ lineStart) => {
  const close = parenSpanEnd(code, open);
  if (close === -1) return null;
  let endLine = 0;
  while (endLine + 1 < lineStart.length && lineStart[endLine + 1] <= close) endLine++;
  return { cond: code.slice(open + 1, close), endLine, close };
};

/** @type {any[]} */
const GUARDS = [];
for (const rel of FILES) {
  const { code, codeText, nocmt, nocmtLines, depth, lineStart } = READ.get(rel);
  for (let i = 0; i < code.length; i++) {
    let idx = code[i].indexOf('process.exit(');
    while (idx !== -1) {
      const m = code[i].slice(idx).match(/^process\.exit\(\s*(-?\d+|[A-Za-z_$][\w$]*)/);
      const exitCode = m ? m[1] : '?';
      if (exitCode === '0') { idx = code[i].indexOf('process.exit(', idx + 1); continue; }

      let got = null, ifLine = -1;
      for (let k = i; k >= Math.max(0, i - 6); k--) {
        const ifIdx = code[k].search(/(?<![\w$])if\s*\(/);
        if (ifIdx === -1) continue;
        const open = lineStart[k] + code[k].indexOf('(', ifIdx);
        const g = condAt(codeText, open, lineStart);
        if (g && g.endLine <= i) { got = g; ifLine = k; break; }
      }
      if (got === null || depth[i] !== 0) {
        idx = code[i].indexOf('process.exit(', idx + 1);
        continue; // NO-CONDITION / DEPTH-UNDETERMINED — the arm reports these; not re-litigated here
      }
      const ops = operandsOf(got.cond);
      if (ops.length < 2) { idx = code[i].indexOf('process.exit(', idx + 1); continue; }

      /**
       * THE REPAIR. Every print call between the condition's `)` and the exit site contributes ONLY
       * the text inside its own parentheses, sliced with `parenSpanEnd`. The condition is outside
       * every such span by construction, so it cannot be counted as the message naming a fact.
       */
      const exitOff = lineStart[i] + idx;
      let printArgs = '';
      /** @type {string[]} */
      const printSpans = [];
      const re = /(?:console\.(?:error|log|warn)|out)\s*\(/g;
      re.lastIndex = got.close;
      let pm;
      while ((pm = re.exec(codeText)) !== null) {
        if (pm.index >= exitOff) break;
        const open = pm.index + pm[0].length - 1;
        const close = parenSpanEnd(codeText, open);
        if (close === -1) continue;
        printSpans.push(nocmt.slice(open + 1, close));
      }
      printArgs = printSpans.join(' \u0000 ');
      const gnames = ops.filter((o) => names(printArgs, o)).length;

      /** @type {Record<number, number>} */
      const trace = {};
      for (const W of [1, 2, 3, 4, 5]) {
        let best = 0;
        for (let k = ifLine - 1; k >= Math.max(0, ifLine - W); k--) {
          if (depth[k] !== 0) continue;
          if (!/^\s*(?:out|console\.log)\s*\(/.test(code[k])) continue;
          if (/(?<![\w$])if\s*\(/.test(code[k])) continue;
          const hit = ops.filter((o) => names(nocmtLines[k], o)).length;
          if (hit > best) best = hit;
        }
        trace[W] = CRIPPLE === 'blindtrace' ? 0 : best;
      }

      GUARDS.push({
        rel, line: i + 1, exitCode, arity: ops.length, ops, gnames, trace,
        nprints: printSpans.length,
      });
      idx = code[i].indexOf('process.exit(', idx + 1);
    }
  }
}

const bucketAt = (/** @type {any} */ g, /** @type {number} */ W) =>
  g.gnames >= 1 ? 'D1' : (g.trace[W] === g.arity ? 'D3' : 'D2');
const countAt = (/** @type {string} */ b, /** @type {number} */ W) =>
  GUARDS.filter((g) => bucketAt(g, W) === b).length;

out('## H1 — the 16 fused, depth-0 guards under the REPAIRED naming key');
out('');
out('  bucket  exit  arity  gn  tr1  prints  line  file');
for (const g of GUARDS) {
  out(`  ${bucketAt(g, 1).padEnd(6)} ${String(g.exitCode).padStart(5)} ${String(g.arity).padStart(6)} ` +
    `${String(g.gnames).padStart(3)} ${String(g.trace[1]).padStart(4)} ${String(g.nprints).padStart(7)} ` +
    `${String(g.line).padStart(5)}  ${g.rel}`);
}
out('');
out(`  fused depth-0 guards: ${GUARDS.length}`);
out('');

out('## H2 — distribution at every W, repaired key');
out('');
out('    W    D1   D2   D3');
for (const W of [1, 2, 3, 4, 5]) {
  out(`  ${String(W).padStart(3)} ${String(countAt('D1', W)).padStart(5)} ` +
    `${String(countAt('D2', W)).padStart(4)} ${String(countAt('D3', W)).padStart(4)}`);
}
out('');
out('  D3 members at W=1 — the third design, wherever it occurs:');
const d3 = GUARDS.filter((g) => bucketAt(g, 1) === 'D3');
if (d3.length === 0) out('    (none)');
for (const g of d3) out(`    ${g.rel}:${g.line}  arity ${g.arity}  trace ${g.trace[1]}`);
out('');
out('  D3 members by FILE (his §3 keyed on files; this is the same figure at his granularity):');
const d3files = [...new Set(d3.map((g) => g.rel))];
if (d3files.length === 0) out('    (none)');
for (const f of d3files) out(`    ${f}  (${d3.filter((g) => g.rel === f).length} guard(s))`);
out('');

const kpPos = GUARDS.find((g) => g.rel === KP_FILE && g.line === KP_POS_LINE);
const kpNeg = GUARDS.find((g) => g.rel === KP_FILE && g.line === KN_NEG_LINE);

out('## H3 — the same five claims, re-graded. POST-HOC, not registered.');
out('');
let p1 = 'REFUTED', p1note = '';
if (!kpPos) { p1 = 'UNGRADEABLE'; p1note = 'KP absent from the fused depth-0 population'; }
else if (bucketAt(kpPos, 1) === 'D3' && kpPos.arity === 4 && kpPos.gnames === 0 && kpPos.trace[1] === 4) {
  p1 = 'HIT'; p1note = 'D3, arity 4, guard_names 0, trace(W=1) 4 — as the PREREG registered';
} else p1note = `classified ${bucketAt(kpPos, 1)} — arity ${kpPos.arity} · gn ${kpPos.gnames} · tr1 ${kpPos.trace[1]}`;
out(`  P1  KP ${KP_POS_LINE} is D3   ${p1}`);
out(`      ${p1note}`);

/** Both controls now get the SAME absent-from-population check. */
let p2 = 'REFUTED', p2note = '';
if (!kpNeg) { p2 = 'UNGRADEABLE'; p2note = 'KN absent from the fused depth-0 population'; }
else if ([1, 2, 3, 4, 5].every((W) => bucketAt(kpNeg, W) === 'D2')) {
  p2 = 'HIT'; p2note = `D2 at every W — arity ${kpNeg.arity} · gn ${kpNeg.gnames} · tr1 ${kpNeg.trace[1]}`;
} else p2note = `by W: ${[1, 2, 3, 4, 5].map((W) => `${W}:${bucketAt(kpNeg, W)}`).join(' ')} — ` +
  `arity ${kpNeg.arity} · gn ${kpNeg.gnames} · tr1 ${kpNeg.trace[1]}`;
out(`  P2  KN ${KN_NEG_LINE} is D2 at every W   ${p2}`);
out(`      ${p2note}`);

const dead = p1 !== 'HIT';
const d3at1 = countAt('D3', 1), d3at5 = countAt('D3', 5);
const f = { D1: countAt('D1', 1), D2: countAt('D2', 1), D3: d3at1 };
out(`  P3  D3 count at W=1 >= 2   ${dead ? 'UNGRADEABLE' : (d3at1 >= 2 ? 'HIT' : 'REFUTED')}`);
out(`      D3 at W=1 = ${d3at1}, in ${d3files.length} file(s)`);
out(`  P4  D2 largest of the three fused buckets   ${dead ? 'UNGRADEABLE' : (f.D2 > f.D1 && f.D2 > f.D3 ? 'HIT' : 'REFUTED')}`);
out(`      D1 ${f.D1} · D2 ${f.D2} · D3 ${f.D3}`);
out(`  P5  D3 at W=1 == D3 at W=5   ${dead ? 'UNGRADEABLE' : (d3at1 === d3at5 ? 'HIT' : 'REFUTED')}`);
out(`      W=1 ${d3at1} · W=5 ${d3at5}`);
out('');
out(`VERDICT LINE  P1 ${p1} · P2 ${p2} · D3count ${d3at1} in ${d3files.length} file(s) · cripple ${CRIPPLE}`);
