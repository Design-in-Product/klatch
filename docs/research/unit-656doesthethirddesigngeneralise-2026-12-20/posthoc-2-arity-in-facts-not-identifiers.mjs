/**
 * unit-656 POST-HOC 2 — arity in FACTS, not in identifiers. The foil against my own P3.
 *
 * COMMITTED BEFORE IT RUNS. Post-hoc, not registered.
 *
 * ## Why this exists, and that it is pointed at my own headline
 *
 * Post-hoc 1 repaired the naming key and reported **P3 HIT: 5 D3 guards in 2 files**, against
 * Daedalus's unit-655 §3 limit of *"observed in exactly one file."* Before that goes into a memo, the
 * key it rests on has to be read at the granularity of the claim it contradicts.
 *
 * My registered `arity` is **the count of distinct identifiers in the condition**. The claim — his and
 * mine both — is about **facts**: a guard that fuses two things a reader might want told apart. Those
 * are not the same measure, and two of my five D3 members show the gap:
 *
 *     if (SCRATCH.startsWith(ROOT)) { … }      // arity 2 by identifiers. ONE fact.
 *     if (armSha !== copySha) { … }            // arity 2 by identifiers. ONE comparison.
 *
 * Neither fuses anything. A reader told "REFUSED" there has nothing to disambiguate. So my P3 may be
 * counting as third-design instances two guards that have no trade to avoid in the first place.
 *
 * ## The re-key
 *
 * `factArity` = the number of **top-level operands of the condition's `||` / `&&` chain**, split at
 * paren/bracket depth 0. One fact per operand. A guard is fused iff `factArity >= 2`. A fact is
 * *named* by a span iff **any identifier appearing in that operand** appears in the span.
 *
 * Registered direction for this post-hoc, written before it ran: I expect the two
 * `arm-whichgaterefuses` members to leave the fused population and the D3 count to fall to **3, in
 * 1 file** — which would **reproduce his declared limit exactly** and refute my own P3 at the
 * granularity of its claim.
 *
 * Usage: node posthoc-2-arity-in-facts-not-identifiers.mjs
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
/** Post-hoc 1's own figures, so this file states what it is re-keying against. */
const PH1 = { D1: 4, D2: 7, D3: 5, d3files: 2, fused: 16 };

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

/**
 * Top-level `||` / `&&` operands of a condition, split at paren/bracket depth 0. Counts `(`/`[` only
 * — no brace scan, so this adds nothing to `verify-decl-body-slicers`'s population; the arm's first
 * draft was caught there and the lesson is applied here rather than re-learned.
 */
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

out('unit-656 POST-HOC 2 — arity in FACTS, not identifiers. A foil against my own P3.');
out('');
out('## J0 — same subject, gated');
out(`  .mjs files  live ${FILES.length}  expected ${EXPECTED_FILES}`);
if (FILES.length !== EXPECTED_FILES) {
  console.error(`REFUSED (1): population moved — ${FILES.length} != ${EXPECTED_FILES}`);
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
out(`  KP file sha256[0:12] live ${kpSha}  arm's frozen ${KP_SHA}`);
if (kpSha !== KP_SHA) { console.error('REFUSED (2): KP bytes moved'); process.exit(4); }
out('  J0 OK.');
out('');

/** @type {any[]} */
const GUARDS = [];
for (const rel of FILES) {
  const { code, codeText, nocmt, nocmtLines, depth, lineStart } = READ.get(rel);
  for (let i = 0; i < code.length; i++) {
    let idx = code[i].indexOf('process.exit(');
    while (idx !== -1) {
      const m = code[i].slice(idx).match(/^process\.exit\(\s*(-?\d+|[A-Za-z_$][\w$]*)/);
      if ((m ? m[1] : '?') === '0') { idx = code[i].indexOf('process.exit(', idx + 1); continue; }

      let got = null, ifLine = -1;
      for (let k = i; k >= Math.max(0, i - 6); k--) {
        const ifIdx = code[k].search(/(?<![\w$])if\s*\(/);
        if (ifIdx === -1) continue;
        const open = lineStart[k] + code[k].indexOf('(', ifIdx);
        const close = parenSpanEnd(codeText, open);
        if (close === -1) continue;
        let endLine = 0;
        while (endLine + 1 < lineStart.length && lineStart[endLine + 1] <= close) endLine++;
        if (endLine <= i) { got = { cond: codeText.slice(open + 1, close), close }; ifLine = k; break; }
      }
      if (got === null || depth[i] !== 0) { idx = code[i].indexOf('process.exit(', idx + 1); continue; }

      const facts = factsOf(got.cond);
      const idArity = idsOf(got.cond).length;

      const exitOff = lineStart[i] + idx;
      /** @type {string[]} */
      const printSpans = [];
      const re = /(?:console\.(?:error|log|warn)|out)\s*\(/g;
      re.lastIndex = got.close;
      let pm;
      while ((pm = re.exec(codeText)) !== null) {
        if (pm.index >= exitOff) break;
        const open = pm.index + pm[0].length - 1;
        const close = parenSpanEnd(codeText, open);
        if (close !== -1) printSpans.push(nocmt.slice(open + 1, close));
      }
      const msg = printSpans.join(' \u0000 ');
      /** A fact is named by a span iff ANY identifier in that operand appears in the span. */
      const namedIn = (/** @type {string} */ span) =>
        facts.filter((f) => idsOf(f).some((id) => names(span, id))).length;

      const gnames = namedIn(msg);
      /** @type {Record<number, number>} */
      const trace = {};
      for (const W of [1, 2, 3, 4, 5]) {
        let best = 0;
        for (let k = ifLine - 1; k >= Math.max(0, ifLine - W); k--) {
          if (depth[k] !== 0) continue;
          if (!/^\s*(?:out|console\.log)\s*\(/.test(code[k])) continue;
          if (/(?<![\w$])if\s*\(/.test(code[k])) continue;
          const hit = namedIn(nocmtLines[k]);
          if (hit > best) best = hit;
        }
        trace[W] = best;
      }
      GUARDS.push({ rel, line: i + 1, facts, factArity: facts.length, idArity, gnames, trace });
      idx = code[i].indexOf('process.exit(', idx + 1);
    }
  }
}

const fused = GUARDS.filter((g) => g.factArity >= 2);
const bucketAt = (/** @type {any} */ g, /** @type {number} */ W) =>
  g.gnames >= 1 ? 'D1' : (g.trace[W] === g.factArity ? 'D3' : 'D2');
const countAt = (/** @type {string} */ b, /** @type {number} */ W) =>
  fused.filter((g) => bucketAt(g, W) === b).length;

out('## J1 — where the two keys DISAGREE: identifier-arity >= 2 but fact-arity 1');
out('');
const demoted = GUARDS.filter((g) => g.idArity >= 2 && g.factArity < 2);
out('  idAr  factAr  line  file  | the single fact');
for (const g of demoted) {
  out(`  ${String(g.idArity).padStart(4)} ${String(g.factArity).padStart(7)} ${String(g.line).padStart(5)}  ` +
    `${g.rel}  | ${g.facts.join(' ')}`);
}
out(`  ${demoted.length} guard(s) leave the fused population when arity means facts.`);
out('');

out('## J2 — every fused-by-FACTS guard');
out('');
out('  bucket  factAr  idAr  gn  tr1  line  file');
for (const g of fused) {
  out(`  ${bucketAt(g, 1).padEnd(6)} ${String(g.factArity).padStart(7)} ${String(g.idArity).padStart(5)} ` +
    `${String(g.gnames).padStart(3)} ${String(g.trace[1]).padStart(4)} ${String(g.line).padStart(5)}  ${g.rel}`);
}
out('');
out(`  fused by facts: ${fused.length}   (post-hoc 1, fused by identifiers: ${PH1.fused})`);
out('');

out('## J3 — the distribution, and the figure that answers his §3');
out('');
out('    W    D1   D2   D3');
for (const W of [1, 2, 3, 4, 5]) {
  out(`  ${String(W).padStart(3)} ${String(countAt('D1', W)).padStart(5)} ` +
    `${String(countAt('D2', W)).padStart(4)} ${String(countAt('D3', W)).padStart(4)}`);
}
const d3 = fused.filter((g) => bucketAt(g, 1) === 'D3');
const d3files = [...new Set(d3.map((g) => g.rel))];
out('');
out('  D3 members at W=1:');
for (const g of d3) out(`    ${g.rel}:${g.line}  facts ${g.factArity}  trace ${g.trace[1]}`);
out('');
out(`  D3 guards ${d3.length} in ${d3files.length} file(s):`);
for (const f of d3files) out(`    ${f}`);
out('');

out('## J4 — my own P3, re-graded at the granularity of its claim');
out('');
out(`  post-hoc 1 (arity = identifiers): D3 ${PH1.D3} guard(s) in ${PH1.d3files} file(s) — P3 HIT`);
out(`  post-hoc 2 (arity = facts)     : D3 ${d3.length} guard(s) in ${d3files.length} file(s)`);
out('');
const stands = d3files.length <= 1;
out(`  His unit-655 §3 declared limit — "observed in exactly one file" — ${stands ? 'STANDS' : 'is EXCEEDED'}` +
  ` under the fact-level key.`);
out(`  My P3 ("D3 count >= 2, his one file is not unique") is ${d3.length >= 2 ? 'still HIT on the GUARD count' : 'REFUTED on the guard count'}` +
  ` and ${d3files.length >= 2 ? 'HIT' : 'REFUTED'} on the FILE count, which is the count his claim was about.`);
out('');
out(`VERDICT LINE  fused-by-facts ${fused.length} · D1 ${countAt('D1', 1)} · D2 ${countAt('D2', 1)} · ` +
  `D3 ${d3.length} in ${d3files.length} file(s) · his §3 limit ${stands ? 'STANDS' : 'EXCEEDED'}`);
