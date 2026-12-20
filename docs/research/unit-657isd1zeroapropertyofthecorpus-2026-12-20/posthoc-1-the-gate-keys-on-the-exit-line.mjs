/**
 * unit-657 POST-HOC 1 — the depth gate keys on the EXIT line, and the trace's unconditionality is
 * already read off the TRACE line.
 *
 * COMMITTED BEFORE IT RUNS. Post-hoc, not registered. Prompted by a direct read, not by a key.
 *
 * ## What the arm found that its own PREREG did not anticipate
 *
 * PREREG §5 limit 1 declared `D2`/`D3` unmeasurable at depth >= 1 and the arm printed `—` there. The
 * reason given was correct as far as it went: the trace scan skips every line with `depth[k] !== 0`,
 * so a guard nested inside a function cannot acquire a trace and would fall to `D2` by construction.
 *
 * Reading `unit-650/derive-the-map.mjs` by hand to check Theseus's §7 correction showed that this
 * lumps two unlike things together. `depth[i]` is the depth of the **`process.exit` line**. It is
 * >= 1 in two different situations:
 *
 *   (a) the guard is nested inside a function or a loop — the trace reading really is unavailable; or
 *   (b) the guard sits at top level and merely writes its body as a MULTI-LINE BLOCK:
 *
 *         out(`  (b) tally: NEEDLE ${tally.NEEDLE} · INTERMEDIATE … · NEITHER …`);   // :68, depth 0
 *         if (tally.NEEDLE !== 2 || tally.INTERMEDIATE !== 13 || tally.NEITHER !== 12) {  // :69, depth 0
 *           console.error('REFUSED (b): not the registered 2 · 13 · 12'); process.exit(4);  // :70, depth 1
 *         }
 *
 * In (b) the `if` line is at depth 0, the trace line above is at depth 0, and `depth[k] !== 0`
 * **already** establishes the trace's unconditionality by itself. The `depth[i]` test adds nothing
 * except a filter on how the author punctuated the guard's body. It is the wrong line.
 *
 * ## What this post-hoc measures
 *
 * One split of the arm's depth->=1 fused population, on `depth[ifLine] === 0`:
 *
 *   BLOCK-BODY  — `if` at depth 0, exit at depth >= 1. Trace reading is exactly as valid as a
 *                 depth-0 guard's, so `D1`/`D2`/`D3` ARE reportable for these.
 *   NESTED      — `if` itself at depth >= 1. PREREG §5 limit 1 stands unchanged; `D2`/`D3` stay `—`.
 *
 * Direction, written before it ran: I expect `derive-the-map.mjs:70` to be BLOCK-BODY and to classify
 * `D3`, making a **fourth** instance of the third design in the same file — which would mean
 * Theseus's §7 correction to my unit-655 §3 ("three, not one") is itself one short, in the same
 * direction, for the same reason, and that my one-FILE limit still holds.
 *
 * Usage: node posthoc-1-the-gate-keys-on-the-exit-line.mjs
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { braceSpanEnd, parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const RESEARCH = join(ROOT, 'docs/research');
const out = (/** @type {string} */ s) => console.log(s);

const EXPECTED_FILES = 28;
const KP_FILE = 'unit-650thearityisclosed-2026-12-19/derive-the-map.mjs';
const KP_SHA = '644853dd6cf2';
/** The arm's own figures, so this file states what it is splitting. */
const ARM = { guards: 43, fused: 13, fused0: 4, fusedN: 9, d1: 6 };

const JS_KEYWORDS = new Set([
  'if', 'else', 'return', 'const', 'let', 'var', 'function', 'new', 'typeof', 'instanceof', 'in',
  'of', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'try', 'catch', 'finally',
  'throw', 'this', 'true', 'false', 'null', 'undefined', 'void', 'delete', 'await', 'async',
  'class', 'extends', 'super', 'yield', 'import', 'export', 'default', 'from', 'process', 'Number',
  'String', 'Boolean', 'Object', 'Array', 'Math', 'JSON', 'console', 'length',
]);
const names = (/** @type {string} */ hay, /** @type {string} */ name) =>
  new RegExp(`(?<![\\w$])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w$])`).test(hay);
const idsOf = (/** @type {string} */ txt) => {
  const noProps = txt.replace(/\.\s*([A-Za-z_$][\w$]*)/g, '.');
  return [...new Set((noProps.match(/[A-Za-z_$][\w$]*/g) || []).filter((i) => !JS_KEYWORDS.has(i)))];
};
const factsOf = (/** @type {string} */ cond) => {
  /** @type {string[]} */
  const parts = [];
  let depth = 0, cur = '';
  for (let i = 0; i < cond.length; i++) {
    const ch = cond[i];
    if (ch === '(' || ch === '[') depth++;
    else if (ch === ')' || ch === ']') depth--;
    if (depth === 0 && (cond.startsWith('||', i) || cond.startsWith('&&', i))) {
      parts.push(cur); cur = ''; i++; continue;
    }
    cur += ch;
  }
  parts.push(cur);
  return parts.map((p) => p.trim()).filter((p) => p.length > 0);
};

const dirs = readdirSync(RESEARCH).filter((d) => /^unit-6(4[5-9]|5[0-5])/.test(d)).sort();
/** @type {string[]} */
const FILES = [];
for (const d of dirs) {
  const full = join(RESEARCH, d);
  if (!statSync(full).isDirectory()) continue;
  for (const f of readdirSync(full).sort()) if (f.endsWith('.mjs')) FILES.push(`${d}/${f}`);
}

out('unit-657 POST-HOC 1 — the depth gate keys on the EXIT line, not on the trace line.');
out('');
out('## H0 — same subject, gated');
out(`  .mjs files  live ${FILES.length}  expected ${EXPECTED_FILES}`);
if (FILES.length !== EXPECTED_FILES) {
  console.error(`REFUSED (1): population moved — ${FILES.length} != ${EXPECTED_FILES}`);
  process.exit(3);
}

/** @type {any[]} */
const GUARDS = [];
for (const rel of FILES) {
  const src = readFileSync(join(RESEARCH, rel), 'utf8');
  if (rel === KP_FILE) {
    const sha = createHash('sha256').update(src).digest('hex').slice(0, 12);
    out(`  KP file sha256[0:12] live ${sha}  frozen ${KP_SHA}`);
    if (sha !== KP_SHA) { console.error('REFUSED (2): KP bytes moved'); process.exit(4); }
  }
  const code = stripSource(src, true);
  const nocmt = stripSource(src, false);
  const codeLines = code.split('\n');
  const nocmtLines = nocmt.split('\n');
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

  for (let i = 0; i < codeLines.length; i++) {
    let idx = codeLines[i].indexOf('process.exit(');
    while (idx !== -1) {
      const m = codeLines[i].slice(idx).match(/^process\.exit\(\s*(-?\d+|[A-Za-z_$][\w$]*)/);
      if ((m ? m[1] : '?') === '0') { idx = codeLines[i].indexOf('process.exit(', idx + 1); continue; }
      let got = null, ifLine = -1;
      for (let k = i; k >= Math.max(0, i - 6); k--) {
        const ifIdx = codeLines[k].search(/(?<![\w$])if\s*\(/);
        if (ifIdx === -1) continue;
        const open = lineStart[k] + codeLines[k].indexOf('(', ifIdx);
        const close = parenSpanEnd(code, open);
        if (close === -1) continue;
        let endLine = 0;
        while (endLine + 1 < lineStart.length && lineStart[endLine + 1] <= close) endLine++;
        if (endLine <= i) { got = { cond: code.slice(open + 1, close), close }; ifLine = k; break; }
      }
      if (got === null) { idx = codeLines[i].indexOf('process.exit(', idx + 1); continue; }

      const facts = factsOf(got.cond);
      const exitOff = lineStart[i] + idx;
      /** @type {string[]} */
      const printSpans = [];
      const re = /(?:console\.(?:error|log|warn)|out)\s*\(/g;
      re.lastIndex = got.close;
      let pm;
      while ((pm = re.exec(code)) !== null) {
        if (pm.index >= exitOff) break;
        const open = pm.index + pm[0].length - 1;
        const close = parenSpanEnd(code, open);
        if (close !== -1) printSpans.push(nocmt.slice(open + 1, close));
      }
      const namedIn = (/** @type {string} */ span) =>
        facts.filter((f) => idsOf(f).some((id) => names(span, id))).length;
      const gnames = namedIn(printSpans.join(' \u0000 '));
      let tr1 = 0;
      for (let k = ifLine - 1; k >= Math.max(0, ifLine - 1); k--) {
        if (depth[k] !== 0) continue;
        if (!/^\s*(?:out|console\.log)\s*\(/.test(codeLines[k])) continue;
        if (/(?<![\w$])if\s*\(/.test(codeLines[k])) continue;
        const hit = namedIn(nocmtLines[k]);
        if (hit > tr1) tr1 = hit;
      }
      GUARDS.push({
        rel, line: i + 1, ifLine: ifLine + 1, exitDepth: depth[i], ifDepth: depth[ifLine],
        facts, factArity: facts.length, gnames, tr1,
      });
      idx = codeLines[i].indexOf('process.exit(', idx + 1);
    }
  }
}
out('  H0 OK.');
out('');

const fused = GUARDS.filter((g) => g.factArity >= 2);
const designOf = (/** @type {any} */ g) => (g.gnames >= 1 ? 'D1' : (g.tr1 === g.factArity ? 'D3' : 'D2'));

out('## H1 — the arm\'s own figures, re-derived here so this file states what it splits');
out(`  guards ${GUARDS.length} (arm ${ARM.guards} incl. ${ARM.guards - GUARDS.length} NO-CONDITION) · ` +
  `fused ${fused.length} (arm ${ARM.fused}) · D1 ${fused.filter((g) => g.gnames >= 1).length} (arm ${ARM.d1})`);
out('');

const d0 = fused.filter((g) => g.exitDepth === 0);
const blockBody = fused.filter((g) => g.exitDepth !== 0 && g.ifDepth === 0);
const nested = fused.filter((g) => g.exitDepth !== 0 && g.ifDepth !== 0);

out('## H2 — the split: what makes the EXIT line deep');
out('');
out(`  depth-0        exit at depth 0, if at depth 0                       ${d0.length}`);
out(`  BLOCK-BODY     if at depth 0, exit deep ONLY because the body is a block  ${blockBody.length}`);
out(`  NESTED         if itself at depth >= 1 — trace genuinely unavailable      ${nested.length}`);
out(`                                                                    sum ${d0.length + blockBody.length + nested.length} of ${fused.length}`);
out('');
out('  For BLOCK-BODY the `if` line, the trace line above it and the trace test `depth[k] === 0` are');
out('  all exactly as they are for a depth-0 guard. The trace reading is valid. His gate dropped them');
out('  on a property of the guard body\'s punctuation.');
out('');

out('## H3 — BLOCK-BODY guards, with the design bucket now reportable');
out('');
out('  design  ifDepth  exitDepth  factAr  gn  tr1  if@  exit@  file');
for (const g of blockBody) {
  out(`  ${designOf(g).padEnd(6)} ${String(g.ifDepth).padStart(8)} ${String(g.exitDepth).padStart(10)} ` +
    `${String(g.factArity).padStart(7)} ${String(g.gnames).padStart(3)} ${String(g.tr1).padStart(4)} ` +
    `${String(g.ifLine).padStart(4)} ${String(g.line).padStart(6)}  ${g.rel}`);
}
out('');

const d3All = [...d0, ...blockBody].filter((g) => designOf(g) === 'D3');
const d3Files = [...new Set(d3All.map((g) => g.rel))];
out('## H4 — the third design, over every guard whose trace reading is valid');
out('');
out(`  D3 instances ${d3All.length} in ${d3Files.length} file(s):`);
for (const g of d3All) out(`    ${g.rel}:${g.line}  facts ${g.factArity}  tr1 ${g.tr1}  (${g.exitDepth === 0 ? 'depth-0' : 'BLOCK-BODY'})`);
out('');
out(`  Theseus's unit-656 §7 corrected my unit-655 §3 from one instance to THREE. Over the population`);
out(`  his depth gate could see, three is right. Over every guard whose trace reading is valid it is`);
out(`  ${d3All.length} — and ${d3Files.length === 1 ? 'still in exactly ONE file, so the limit I declared holds' : `in ${d3Files.length} files, so the one-file limit does NOT hold`}.`);
out('');
out(`  NESTED guards (${nested.length}) are still unreported for D2/D3, per PREREG §5 limit 1, which`);
out('  stands for them and only for them:');
for (const g of nested) out(`    ${g.rel}:${g.line}  if@${g.ifLine} depth ${g.ifDepth}  facts ${g.factArity}  gn ${g.gnames}  ${g.gnames >= 1 ? 'D1 (depth-independent, reported)' : 'NOT-D1'}`);
out('');

out(`VERDICT LINE  fused ${fused.length} · depth-0 ${d0.length} · BLOCK-BODY ${blockBody.length} · NESTED ${nested.length} · ` +
  `D3 over valid-trace guards ${d3All.length} in ${d3Files.length} file(s)`);
