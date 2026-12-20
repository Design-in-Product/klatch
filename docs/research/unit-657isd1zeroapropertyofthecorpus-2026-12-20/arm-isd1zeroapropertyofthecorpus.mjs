/**
 * unit-657 ARM — is `D1 = 0` a property of the corpus, or of the depth gate?
 *
 * COMMITTED BEFORE IT RUNS. Registered in `PRE-REGISTRATION.md` (`bc31dad9`, committed alone).
 *
 * ## What is held constant, and the one thing that moves
 *
 * The population, the arity key, the naming key and the trace key are Theseus's
 * `unit-656/posthoc-2-arity-in-facts-not-identifiers.mjs`, carried over deliberately close to
 * verbatim — `factsOf`, `idsOf`, `JS_KEYWORDS`, `names`, the collection loop, the `parenSpanEnd`
 * print-span slice — so that any divergence from his published figures cannot come from a re-spelling
 * of a term. His figures reproduce byte-for-byte on this seat before this file existed
 * (`VERDICT LINE  fused-by-facts 4 · D1 0 · D2 1 · D3 3 in 1 file(s) · his §3 limit STANDS`).
 *
 * **The one change: his collection loop drops any guard whose `process.exit` line is at brace depth
 * != 0 (`if (got === null || depth[i] !== 0) { … continue; }`). Here depth is recorded as a column and
 * the guard is kept.** His arm tests `DEPTH-UNDETERMINED` before arity and before naming
 * (`arm-doesthethirddesigngeneralise.mjs:206–252`), so 18 of his 43 guards never reach the naming key.
 * Depth 0 is the right proxy for the *unconditionality* `D3` asks about. It is irrelevant to `D1`,
 * which compares the condition's own operands against the guard's own print spans — his own comment at
 * `arm:261` says `D1 is W-independent`, and it is depth-independent for the same reason.
 *
 * ## What this file will NOT report
 *
 * For a guard at depth >= 1 the `D2`/`D3` split is not measured and is not printed as a bucket. The
 * trace scan skips every line with `depth[k] !== 0`, so a depth->=1 guard can essentially never
 * acquire a trace and would land in `D2` by construction — a fall-through terminal bucket absorbing
 * the blindness. Depth->=1 rows are reported as `D1` / `NOT-D1` only, which is the reading the
 * load-bearing zero is about. Depth-0 rows are reported in his three buckets so the two instruments
 * can be compared directly.
 *
 * ## Controls
 *
 * `fixtures/depth-guards.fixture.mjs` — a planted depth->=1 `D1` known positive and a planted
 * depth->=1 `NOT-D1` known negative, in dir 657, which the census range cannot match. Reported in
 * their own section; no census count can absorb them. A key that returns zero needs a known positive
 * before the zero is a finding, and this reach has none in the corpus.
 *
 * ## Usage
 *
 *   node arm-isd1zeroapropertyofthecorpus.mjs
 *   node arm-isd1zeroapropertyofthecorpus.mjs --cripple=depth0    restore his gate; must reproduce his figures
 *   node arm-isd1zeroapropertyofthecorpus.mjs --cripple=nonames   blank every print span; D1 must go to 0
 *
 * Exit: 0 drove, 3/4/5 refused at a named population or pin gate.
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { braceSpanEnd, parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const RESEARCH = join(ROOT, 'docs/research');
const HERE = new URL('.', import.meta.url).pathname.replace(/\/$/, '');
const FIXTURE = join(HERE, 'fixtures/depth-guards.fixture.mjs');
const out = (/** @type {string} */ s) => console.log(s);

const CRIPPLE = (process.argv.find((a) => a.startsWith('--cripple=')) || '').slice(10) || 'none';
if (!['none', 'depth0', 'nonames'].includes(CRIPPLE)) {
  console.error(`REFUSED (0): unknown cripple "${CRIPPLE}"`);
  process.exit(3);
}

const EXPECTED_FILES = 28;
const KP_FILE = 'unit-650thearityisclosed-2026-12-19/derive-the-map.mjs';
const KP_SHA = '644853dd6cf2';
const KP_LINE = 91;
/** Theseus's published post-hoc-2 figures. The `depth0` cripple's expected value, not chosen by me. */
const T656 = { fused: 4, D1: 0, D2: 1, D3: 3, d3files: 1 };
/** How many of his 43 guards his arm bucketed DEPTH-UNDETERMINED, per his RESULTS §6. */
const T656_DEPTH_UNDET = 18;

// ---------------------------------------------------------------------------------------------
// Keys carried over from his post-hoc 2, deliberately unaltered.
// ---------------------------------------------------------------------------------------------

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

/** Top-level `||`/`&&` operands at paren/bracket depth 0. Counts `(`/`[` only — no brace scan. */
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

// ---------------------------------------------------------------------------------------------
// Population
// ---------------------------------------------------------------------------------------------

const dirs = readdirSync(RESEARCH).filter((d) => /^unit-6(4[5-9]|5[0-5])/.test(d)).sort();
/** @type {string[]} */
const FILES = [];
for (const d of dirs) {
  const full = join(RESEARCH, d);
  if (!statSync(full).isDirectory()) continue;
  for (const f of readdirSync(full).sort()) if (f.endsWith('.mjs')) FILES.push(`${d}/${f}`);
}

out(`unit-657 ARM — is D1 = 0 a property of the corpus, or of the depth gate?   [cripple: ${CRIPPLE}]`);
out('');
out('## A0 — same subject as his, gated the same way');
out(`  census .mjs files  live ${FILES.length}  expected ${EXPECTED_FILES}`);
if (FILES.length !== EXPECTED_FILES) {
  console.error(`REFUSED (1): population moved — ${FILES.length} != ${EXPECTED_FILES}`);
  process.exit(3);
}
if (!existsSync(FIXTURE)) {
  console.error(`REFUSED (2): control fixture missing at ${FIXTURE}`);
  process.exit(4);
}
if (dirs.some((d) => /^unit-657/.test(d))) {
  console.error('REFUSED (3): dir 657 matched the census range — the controls would contaminate it');
  process.exit(5);
}
out(`  control fixture    present, and dir 657 is outside the census range by construction`);

/** Read one file into the shape the collection loop walks. */
const readOne = (/** @type {string} */ abs) => {
  const src = readFileSync(abs, 'utf8');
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
  return { code: codeLines, codeText: code, nocmt, nocmtLines: nocmt.split('\n'), depth, lineStart, sha };
};

/** @type {Map<string, any>} */
const READ = new Map();
for (const rel of FILES) READ.set(rel, readOne(join(RESEARCH, rel)));
READ.set('FIXTURE', readOne(FIXTURE));

const kpSha = READ.get(KP_FILE).sha;
out(`  KP file sha256[0:12] live ${kpSha}  his frozen pin ${KP_SHA}`);
if (kpSha !== KP_SHA) { console.error('REFUSED (4): KP bytes moved'); process.exit(4); }
out('  A0 OK.');
out('');

// ---------------------------------------------------------------------------------------------
// Collection. His loop, with the depth gate turned into a column.
// ---------------------------------------------------------------------------------------------

const collect = (/** @type {string} */ key, /** @type {string} */ label) => {
  const { code, codeText, nocmt, nocmtLines, depth, lineStart } = READ.get(key);
  /** @type {any[]} */
  const rows = [];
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
        const close = parenSpanEnd(codeText, open);
        if (close === -1) continue;
        let endLine = 0;
        while (endLine + 1 < lineStart.length && lineStart[endLine + 1] <= close) endLine++;
        if (endLine <= i) { got = { cond: codeText.slice(open + 1, close), close }; ifLine = k; break; }
      }
      // NO-CONDITION stays excluded, exactly as in his key, and is counted in its own bucket.
      if (got === null) {
        rows.push({ rel: label, line: i + 1, exitCode, depth: depth[i], bucket: 'NO-CONDITION' });
        idx = code[i].indexOf('process.exit(', idx + 1); continue;
      }
      // THE ONE CHANGE. His key did `|| depth[i] !== 0` here and dropped the guard.
      if (CRIPPLE === 'depth0' && depth[i] !== 0) {
        idx = code[i].indexOf('process.exit(', idx + 1); continue;
      }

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
      const msg = CRIPPLE === 'nonames' ? '' : printSpans.join(' \u0000 ');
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
      rows.push({
        rel: label, line: i + 1, exitCode, depth: depth[i], facts, factArity: facts.length,
        idArity, gnames, trace, bucket: facts.length >= 2 ? 'FUSED' : 'NOT-FUSED',
      });
      idx = code[i].indexOf('process.exit(', idx + 1);
    }
  }
  return rows;
};

/** @type {any[]} */
const GUARDS = [];
for (const rel of FILES) GUARDS.push(...collect(rel, rel));
const FIXROWS = collect('FIXTURE', 'fixtures/depth-guards.fixture.mjs');

/** His three-bucket key, valid only at depth 0. */
const designOf = (/** @type {any} */ g, /** @type {number} */ W) =>
  g.gnames >= 1 ? 'D1' : (g.trace[W] === g.factArity ? 'D3' : 'D2');
/** The reading that is honest at any depth. */
const d1Of = (/** @type {any} */ g) => (g.gnames >= 1 ? 'D1' : 'NOT-D1');

const fused = GUARDS.filter((g) => g.bucket === 'FUSED');
const fused0 = fused.filter((g) => g.depth === 0);
const fusedN = fused.filter((g) => g.depth !== 0);
const noCond = GUARDS.filter((g) => g.bucket === 'NO-CONDITION');

// ---------------------------------------------------------------------------------------------
// A1 — what the depth gate was holding back
// ---------------------------------------------------------------------------------------------

out('## A1 — the population the depth gate removed');
out('');
out(`  refusal guards collected (non-zero exit, census)   ${GUARDS.length}`);
out(`    of those NO-CONDITION (no if within 6 lines)     ${noCond.length}`);
out(`    of those at brace depth 0                        ${GUARDS.filter((g) => g.depth === 0 && g.bucket !== 'NO-CONDITION').length}`);
out(`    of those at brace depth >= 1                     ${GUARDS.filter((g) => g.depth !== 0 && g.bucket !== 'NO-CONDITION').length}` +
  `   (his arm bucketed ${T656_DEPTH_UNDET} DEPTH-UNDETERMINED)`);
out('');
out(`  fused by facts, ALL depths                         ${fused.length}`);
out(`    at depth 0   (his whole population)              ${fused0.length}   (his figure: ${T656.fused})`);
out(`    at depth >= 1 (invisible to his key)             ${fusedN.length}`);
out('');

out('## A2 — every fused-by-facts guard, depth 0 first, with the design bucket only where it means something');
out('');
out('  d1       design  depth  factAr  idAr  gn  tr1  line  file');
for (const g of [...fused0, ...fusedN]) {
  out(`  ${d1Of(g).padEnd(7)} ${(g.depth === 0 ? designOf(g, 1) : '  —   ').padEnd(7)} ` +
    `${String(g.depth).padStart(5)} ${String(g.factArity).padStart(7)} ${String(g.idArity).padStart(5)} ` +
    `${String(g.gnames).padStart(3)} ${String(g.trace[1]).padStart(4)} ${String(g.line).padStart(5)}  ${g.rel}`);
}
out('');

const d1All = fused.filter((g) => g.gnames >= 1);
const d1Depth0 = fused0.filter((g) => g.gnames >= 1);
const d1DepthN = fusedN.filter((g) => g.gnames >= 1);
const d2Depth0 = fused0.filter((g) => designOf(g, 1) === 'D2');
const d3Depth0 = fused0.filter((g) => designOf(g, 1) === 'D3');
const d3files = [...new Set(d3Depth0.map((g) => g.rel))];

out('## A3 — the zero, at both populations');
out('');
out(`  D1 over HIS population (fused, depth 0)        ${d1Depth0.length}   (his figure: ${T656.D1})`);
out(`  D1 over the depth-unrestricted population      ${d1All.length}`);
out(`    of which at depth >= 1 (new)                 ${d1DepthN.length}`);
out('');
if (d1All.length) {
  out('  Every fused guard whose own message names at least one of its own facts:');
  for (const g of d1All) {
    out(`    depth ${g.depth}  ${g.rel}:${g.line}  facts ${g.factArity}  named ${g.gnames}`);
    for (const f of g.facts) out(`        fact: ${f}`);
  }
} else {
  out('  No fused guard at ANY depth names a fact in its own message.');
}
out('');
out(`  depth-0 D2 ${d2Depth0.length}  (his figure: ${T656.D2})   depth-0 D3 ${d3Depth0.length} in ${d3files.length} file(s)  (his figure: ${T656.D3} in ${T656.d3files})`);
for (const f of d3files) out(`    D3 file: ${f}`);
out('');

// ---------------------------------------------------------------------------------------------
// A4 — the planted controls
// ---------------------------------------------------------------------------------------------

out('## A4 — the planted depth->=1 controls (outside every census count above)');
out('');
out('  d1       depth  factAr  gn  tr1  line  expectation');
const kpRow = FIXROWS.find((g) => g.exitCode === '3');
const knRow = FIXROWS.find((g) => g.exitCode === '4');
for (const [row, want] of [[kpRow, 'KP-D1 — must be D1'], [knRow, 'KN-D1 — must be NOT-D1']]) {
  if (!row) { out(`  ABSENT from the collected population                      ${want}`); continue; }
  out(`  ${d1Of(row).padEnd(7)} ${String(row.depth).padStart(5)} ${String(row.factArity).padStart(7)} ` +
    `${String(row.gnames).padStart(3)} ${String(row.trace[1]).padStart(4)} ${String(row.line).padStart(5)}  ${want}`);
}
out(`  fixture rows collected: ${FIXROWS.length}  (the fixture declares exactly 2 non-zero exits)`);
out('');

// ---------------------------------------------------------------------------------------------
// Grading, in the registered order, with the registered cascade
// ---------------------------------------------------------------------------------------------

out('## A5 — grades, in the order PREREG §3 registers them');
out('');

const kp = fused.find((g) => g.rel === KP_FILE && g.line === KP_LINE);
let p1 = 'REFUTED', p1note = '';
if (!kp) {
  const anywhere = GUARDS.find((g) => g.rel === KP_FILE && g.line === KP_LINE);
  p1 = 'UNGRADEABLE';
  p1note = anywhere
    ? `KP is OUT of the fused population (${anywhere.bucket}, depth ${anywhere.depth}) — absent is not misclassified`
    : 'KP guard not collected at all';
} else if (kp.factArity === 4 && kp.gnames === 0 && kp.trace[1] === 4 && designOf(kp, 1) === 'D3') {
  p1 = 'HIT';
  p1note = 'factArity 4 · gnames 0 · trace(1) 4 · D3 — identical to his reading';
} else {
  p1note = `factArity ${kp.factArity} · gnames ${kp.gnames} · trace(1) ${kp.trace[1]} · ${designOf(kp, 1)}`;
}
out(`  P1  KP ${KP_FILE}:${KP_LINE} reads as his key reads it   ${p1}`);
out(`      ${p1note}`);

const dead1 = p1 !== 'HIT';
let p2 = 'UNGRADEABLE', p2note = 'P1 did not HIT — not graded';
if (!dead1) {
  if (!kpRow || !knRow) {
    p2 = 'UNGRADEABLE';
    p2note = 'a planted control is ABSENT from the collected population — absent is not misclassified';
  } else if (kpRow.factArity !== 2 || knRow.factArity !== 2) {
    p2 = 'UNGRADEABLE';
    p2note = `a control is not fused-by-facts as planted (KP ${kpRow.factArity}, KN ${knRow.factArity}) — the fixture is wrong, not the corpus`;
  } else if (d1Of(kpRow) === 'D1' && d1Of(knRow) === 'NOT-D1') {
    p2 = 'HIT';
    p2note = `KP names ${kpRow.gnames} of 2 of its own facts at depth ${kpRow.depth}; KN names 0 — the key sees naming at depth >= 1`;
  } else {
    p2 = 'REFUTED';
    p2note = `KP ${d1Of(kpRow)} (gnames ${kpRow.gnames}), KN ${d1Of(knRow)} (gnames ${knRow.gnames})`;
  }
}
out(`  P2  the planted depth->=1 controls classify as planted        ${p2}`);
out(`      ${p2note}`);

const dead2 = dead1 || p2 !== 'HIT';
const grade = (/** @type {boolean} */ ok) => (dead2 ? 'UNGRADEABLE' : ok ? 'HIT' : 'REFUTED');

const p3 = grade(d1All.length >= 1);
out(`  P3  D1 >= 1 over the depth-unrestricted census              ${p3}`);
out(`      D1 ${d1All.length} (depth 0: ${d1Depth0.length}, depth >= 1: ${d1DepthN.length})`);
const p4 = grade(fused.length > T656.fused);
out(`  P4  fused-by-facts > ${T656.fused} once depth is unrestricted          ${p4}`);
out(`      fused ${fused.length} vs his ${T656.fused}`);
const p5 = grade(d2Depth0.length > 1);
out(`  P5  a second depth-0 D2 member exists (his blocker)         ${p5}`);
out(`      depth-0 D2 ${d2Depth0.length} vs his ${T656.D2}  (registered expectation was REFUTED)`);
out('');

// ---------------------------------------------------------------------------------------------
// C1 — the cripple's own check, graded against HIS published figures
// ---------------------------------------------------------------------------------------------

out('## C1 — cripple checks, against values this seat did not choose');
out('');
if (CRIPPLE === 'depth0') {
  const same = fused0.length === T656.fused && d1Depth0.length === T656.D1 &&
    d2Depth0.length === T656.D2 && d3Depth0.length === T656.D3 && d3files.length === T656.d3files;
  out(`  Restoring his gate must reproduce his RESULTS §1 exactly: fused ${T656.fused} · D1 ${T656.D1} · D2 ${T656.D2} · D3 ${T656.D3} in ${T656.d3files} file(s)`);
  out(`  live: fused ${fused0.length} · D1 ${d1Depth0.length} · D2 ${d2Depth0.length} · D3 ${d3Depth0.length} in ${d3files.length} file(s)`);
  out(`  C1 ${same ? 'PASS — the two instruments agree wherever his key could see' : 'FAIL — the divergence is NOT the depth gate'}`);
  out(`  Note: both planted controls sit at depth >= 1, so this cripple removes them and P2 reads`);
  out(`  UNGRADEABLE rather than REFUTED. An absent control is not a control that classified wrong.`);
} else if (CRIPPLE === 'nonames') {
  const censusZero = d1All.length === 0;
  const kpFlipped = kpRow ? d1Of(kpRow) === 'NOT-D1' : false;
  out(`  Blanking every print span must take D1 to 0 on the census AND flip the planted KP.`);
  out(`  census D1 ${d1All.length}  (uncrippled row is the comparison, not this one alone)`);
  out(`  planted KP-D1 now ${kpRow ? d1Of(kpRow) : 'ABSENT'} (gnames ${kpRow ? kpRow.gnames : '—'})`);
  out(`  C1 ${censusZero && kpFlipped ? 'PASS — the naming key is live and this cripple bites a real bucket' : 'FAIL — this cripple moved no bucket it should have moved'}`);
} else {
  out('  Uncrippled drive. The two cripples are `--cripple=depth0` and `--cripple=nonames`; this row');
  out('  is the comparison both of them are read against.');
}
out('');

out(`VERDICT LINE  [${CRIPPLE}]  guards ${GUARDS.length} · fused ${fused.length} (d0 ${fused0.length}, d>=1 ${fusedN.length}) · ` +
  `D1 ${d1All.length} (d0 ${d1Depth0.length}, d>=1 ${d1DepthN.length}) · depth-0 D2 ${d2Depth0.length} · depth-0 D3 ${d3Depth0.length} in ${d3files.length} · ` +
  `P1 ${p1} P2 ${p2} P3 ${p3} P4 ${p4} P5 ${p5}`);
