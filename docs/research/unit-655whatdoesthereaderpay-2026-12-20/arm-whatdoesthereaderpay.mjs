/**
 * unit-655 ARM — what does the mail-free reader actually pay?
 *
 * Registered in PRE-REGISTRATION.md, committed alone before this file existed. This file is committed
 * BEFORE IT IS RUN. Reads only; nothing on disk is written or edited.
 *
 * Grades the question Theseus's unit-654 published as open in two places (his memo §4 and his
 * posthoc §(e)(2)): whether a mail-free reader recovers a source fact from N scattered guards as
 * cheaply as from one printed list.
 *
 *   P1  the clusterer is ALIVE  — >=1 file of the population has >=2 clusters at W=20 over ALL
 *                                 refusal sites. KNOWN POSITIVE, graded FIRST. If 0, P2 and P4 are
 *                                 reported UNGRADEABLE and no conclusion about his §4 is drawn.
 *   P2  reader-cost half is barely instantiated — <=1 of his 6 re-keyed members has >=2 clusters of
 *                                 FACT-NAMING sites at W=20, and that one is unit-645/extract-the-key.mjs.
 *                                 NOT BLIND: derived by arithmetic from his published table.
 *   P3  author-cost half — unit-650/derive-the-map.mjs:91 does NOT name which of its four facts failed
 *                                 in the text it prints before exiting. Graded by direct read, quoted.
 *   P4  the blind figure — median union size <=10 lines AND median span <=40 lines across the 6.
 *
 * Usage:  node arm-whatdoesthereaderpay.mjs [--cripple=winf|nofacts]
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(100)); out(t); out('='.repeat(100)); };

const CRIPPLE = (process.argv.find((a) => a.startsWith('--cripple=')) || '').split('=')[1] || '';
if (CRIPPLE && !['winf', 'nofacts'].includes(CRIPPLE)) {
  out(`REFUSED: unknown cripple "${CRIPPLE}" — registered cripples are winf, nofacts`);
  process.exit(3);
}

// ------------------------------------------------------------------ registered population
const POP_RE = /^unit-6(4[5-9]|5[0-4])/;
// Registered in PREREG §1 before driving, and WRONG — left at 24 deliberately so the cell reports my
// own miss rather than laundering it. His 22 covers dirs 645..652 (verified live: 22 .mjs files);
// mine adds unit-653 (2) AND unit-654 (2) = 26. The prereg quoted his regex correctly as stopping at
// `5[0-2]` and then did the arithmetic as if it stopped at `5[0-3]`. Not re-keyed.
const EXPECTED_POP = 24;
const SELF_DIR = 'unit-655whatdoesthereaderpay-2026-12-20';
const W_DEFAULT = 20;
const W_ROW = [0, 5, 10, 20, 50, Infinity];
const W = CRIPPLE === 'winf' ? Infinity : W_DEFAULT;

// his 6 re-keyed members, copied from his published table in unit-654 RESULTS/memo §3.
//
// DEFECT OF MINE, CORRECTED HERE AND REPORTED AS ONE: the first commit of this arm spelled the
// unit-645 directory `unit-645thekeyisexported-2026-12-18`, which I typed off the subject line of
// his memo ("the key is exported") instead of reading it off the filesystem. The live directory is
// `unit-645theexportedkey-2026-12-18`. The first drive REFUSED at exit 5 with all three unit-645
// members reported absent, which is the refusal doing its job — a reader that had silently dropped
// them would have graded P2 over 3 of 6 and called it 6. The spelling below is pasted from
// `ls -1 unit-645*/*.mjs`, not retyped.
const HIS_SIX = [
  'unit-645theexportedkey-2026-12-18/extract-the-key.mjs',
  'unit-645theexportedkey-2026-12-18/posthoc-1-is-the-thirteen-reproducible.mjs',
  'unit-645theexportedkey-2026-12-18/posthoc-2-whose-count-is-off-by-one.mjs',
  'unit-650thearityisclosed-2026-12-19/derive-the-map.mjs',
  'unit-652whichgaterefuses-2026-12-19/arm-whichgaterefuses.mjs',
  'unit-652whichgaterefuses-2026-12-19/posthoc-1-the-row-key-had-no-known-positive.mjs',
];
const P2_NAMED = 'unit-645theexportedkey-2026-12-18/extract-the-key.mjs';
const P3_SUBJECT = 'unit-650thearityisclosed-2026-12-19/derive-the-map.mjs';
const P3_LINE = 91;

const RD = join(ROOT, 'docs/research');
const dirs = readdirSync(RD).filter((d) => POP_RE.test(d) && statSync(join(RD, d)).isDirectory()).sort();
const files = [];
for (const d of dirs) for (const f of readdirSync(join(RD, d)).sort())
  if (f.endsWith('.mjs')) files.push(`${d}/${f}`);

rule('(0) POPULATION — registered at 24, and the unit-653 self-admission defect checked for directly');
out(`  directory regex : ${POP_RE}`);
out(`  dirs matched    : ${dirs.length}`);
for (const d of dirs) out(`      ${d}`);
out(`  .mjs files      : ${files.length}   (registered expectation: ${EXPECTED_POP})`);
const selfAdmitted = files.filter((p) => p.startsWith(SELF_DIR));
out(`  this unit's own dir in population : ${selfAdmitted.length === 0 ? 'NO — correct' : 'YES — ' + selfAdmitted.join(', ')}`);
if (selfAdmitted.length !== 0) {
  out('  REFUSED: unit-655 admitted itself, which is exactly the unit-653 §5.1 defect this regex cures.');
  process.exit(4);
}
out(`  POPULATION MATCHES REGISTERED FIGURE : ${files.length === EXPECTED_POP ? 'YES' : `NO — ${files.length} vs ${EXPECTED_POP}, reported as MY defect, not re-keyed`}`);

const missing = HIS_SIX.filter((p) => !files.includes(p));
out(`  his 6 re-keyed members all present  : ${missing.length === 0 ? 'YES' : 'NO — ' + missing.join(', ')}`);
if (missing.length) { out('  REFUSED: a member of his published table is absent from my live population.'); process.exit(5); }
if (!files.includes(P3_SUBJECT)) { out(`  REFUSED: P3 subject ${P3_SUBJECT} absent.`); process.exit(6); }

// ------------------------------------------------------------------ readers
const src = new Map();
for (const p of files) src.set(p, readFileSync(join(RD, p), 'utf8').split('\n'));

/** every refusal site: a line matching process.exit( or throw */
function refusalSites(lines) {
  const s = [];
  for (let i = 0; i < lines.length; i++) if (/process\.exit\(|throw /.test(lines[i])) s.push(i + 1);
  return s;
}

/** identifiers bound from a document read — Theseus's clause, reused in shape so the cells compare */
function factIdents(lines) {
  if (CRIPPLE === 'nofacts') return new Set();
  const ids = new Set();
  for (const l of lines) {
    const m = l.match(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*[^=]*?\.(?:match|indexOf)\(/);
    if (m) ids.add(m[1]);
  }
  return ids;
}

/** refusal sites whose +/-2 line context names >=1 fact identifier */
function factNamingSites(lines) {
  const ids = [...factIdents(lines)];
  if (!ids.length) return [];
  const hits = [];
  for (const ln of refusalSites(lines)) {
    const ctx = lines.slice(Math.max(0, ln - 3), ln).join(' ');
    const named = ids.filter((x) => new RegExp(`\\b${x}\\b`).test(ctx));
    if (named.length >= 1) hits.push({ line: ln, named });
  }
  return hits;
}

/** maximal runs of sites where each consecutive pair is <= w lines apart */
function clusters(sites, w) {
  if (!sites.length) return [];
  const sorted = [...sites].sort((a, b) => a - b);
  const cs = [[sorted[0]]];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] - sorted[i - 1] <= w) cs[cs.length - 1].push(sorted[i]);
    else cs.push([sorted[i]]);
  }
  return cs;
}

// ------------------------------------------------------------------ P1 — known positive, first
rule(`(1) P1 — IS THE CLUSTERER ALIVE?  all refusal sites, W=${W === Infinity ? 'INF' : W}  [KNOWN POSITIVE, GRADED FIRST]`);
const wide = new Map();
for (const p of files) {
  const sites = refusalSites(src.get(p));
  wide.set(p, { sites, cs: clusters(sites, W) });
}
const multi = files.filter((p) => wide.get(p).cs.length >= 2);
for (const p of files) {
  const r = wide.get(p);
  out(`  ${r.cs.length >= 2 ? 'MULTI' : '  .  '}  sites ${String(r.sites.length).padStart(2)}  clusters ${String(r.cs.length).padStart(2)}  ${p}`);
  if (r.cs.length >= 2) out(`            clusters at lines: ${r.cs.map((c) => `[${c[0]}..${c[c.length - 1]}]`).join(' ')}`);
}
out();
out(`  files with >=2 clusters : ${multi.length} of ${files.length}`);
const P1 = multi.length > 0;
out(`  P1 (registered >0)      : ${P1 ? 'HIT — the clusterer reads line numbers; P2/P4 are gradeable' : 'REFUTED — clusterer returns a constant; P2/P4 are UNGRADEABLE below'}`);

out();
out('  W-SENSITIVITY (files with >=2 clusters, all refusal sites) — no headline rests on W alone:');
for (const w of W_ROW) {
  const n = files.filter((p) => clusters(wide.get(p).sites, w).length >= 2).length;
  out(`      W=${String(w === Infinity ? 'INF' : w).padStart(3)}  ${String(n).padStart(2)} of ${files.length}`);
}

// ------------------------------------------------------------------ P2 — his six, fact-naming sites
rule(`(2) P2 — HOW MANY OF HIS 6 ACTUALLY COST THE READER >1 SITE?  fact-naming sites, W=${W === Infinity ? 'INF' : W}`);
out('  NOT BLIND — derived by arithmetic from his published table (PREREG §3). A check that his table');
out('  and the live tree agree, not a discovery.');
out();
const six = new Map();
for (const p of HIS_SIX) {
  const lines = src.get(p);
  const fn = factNamingSites(lines);
  six.set(p, { fn, cs: clusters(fn.map((h) => h.line), W) });
}
for (const p of HIS_SIX) {
  const r = six.get(p);
  out(`  factNaming ${String(r.fn.length).padStart(2)}  clusters ${String(r.cs.length).padStart(2)}  ${p}`);
  for (const h of r.fn) out(`        @${h.line} arity ${h.named.length} [${h.named.join(', ')}]`);
}
const sixMulti = HIS_SIX.filter((p) => six.get(p).cs.length >= 2);
const anyFacts = HIS_SIX.some((p) => six.get(p).fn.length > 0);
out();
out(`  of his 6, >=2 clusters of fact-naming sites : ${sixMulti.length}  ${sixMulti.length ? '(' + sixMulti.join(', ') + ')' : ''}`);
if (!P1 || !anyFacts) {
  out(`  P2 : UNGRADEABLE — ${!P1 ? 'P1 refuted (clusterer dead)' : 'no fact-naming site in any of the 6'}; a 0 here would be reachable in every state of the world.`);
} else {
  const p2 = sixMulti.length <= 1 && (sixMulti.length === 0 || sixMulti[0] === P2_NAMED);
  out(`  P2 (registered <=1, and that one = extract-the-key.mjs) : ${p2 ? 'HIT' : 'REFUTED'}`);
}

// ------------------------------------------------------------------ P3 — author-cost half, direct read
rule('(3) P3 — DOES THE FUSED GUARD NAME WHICH FACT FAILED?  direct read, quoted');
const subjLines = src.get(P3_SUBJECT);
const lo = Math.max(0, P3_LINE - 4), hi = Math.min(subjLines.length, P3_LINE + 3);
out(`  ${P3_SUBJECT}:${P3_LINE}, with context:`);
for (let i = lo; i < hi; i++) out(`      ${String(i + 1).padStart(4)}  ${subjLines[i]}`);
out();
const guardBlock = subjLines.slice(P3_LINE - 2, P3_LINE + 2).join('\n');
const fusedIdents = [...factIdents(subjLines)].filter((x) => new RegExp(`\\b${x}\\b`).test(subjLines.slice(Math.max(0, P3_LINE - 3), P3_LINE).join(' ')));
// does the text PRINTED by the guard distinguish the facts? a per-fact breakdown needs either each
// ident in the printed string, or a conditional naming them one at a time inside the block.
const printed = (guardBlock.match(/(?:out|console\.log|console\.error)\(([^\n]*)\)/g) || []).join(' ');
const namesInPrint = fusedIdents.filter((x) => new RegExp(`\\b${x}\\b`).test(printed));
out(`  fact identifiers the guard tests : ${fusedIdents.length} [${fusedIdents.join(', ')}]`);
out(`  text the guard prints before exiting :`);
out(`      ${printed || '(none captured by the printed-text reader)'}`);
out(`  of those identifiers, named in the printed text : ${namesInPrint.length} [${namesInPrint.join(', ')}]`);
out();
const P3 = fusedIdents.length >= 2 && namesInPrint.length === 0;
out(`  P3 (registered: does NOT name which failed) : ${P3 ? 'HIT — the fused guard cannot say which of its facts was missing'
  : namesInPrint.length > 0 ? 'REFUTED — the fused guard DOES name the failing fact; the author-cost half of his trade collapses'
  : 'UNGRADEABLE — fewer than 2 fact identifiers found at the guard; the reader, not the guard, is what failed'}`);

// ------------------------------------------------------------------ P4 — the blind figure
rule('(4) P4 — WHAT THE READER PAYS IN LINES  union of +/-2 windows, and span');
const rows = [];
for (const p of HIS_SIX) {
  const fn = six.get(p).fn;
  if (!fn.length) { rows.push({ p, n: 0, union: 0, span: 0 }); continue; }
  const u = new Set();
  for (const h of fn) for (let i = h.line - 2; i <= h.line + 2; i++) if (i >= 1) u.add(i);
  const ls = fn.map((h) => h.line);
  rows.push({ p, n: fn.length, union: u.size, span: Math.max(...ls) - Math.min(...ls) });
}
out('   sites  union  span   file');
for (const r of rows) out(`   ${String(r.n).padStart(5)}  ${String(r.union).padStart(5)}  ${String(r.span).padStart(4)}   ${r.p}`);
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const mU = median(rows.map((r) => r.union)), mS = median(rows.map((r) => r.span));
out();
out(`  median union size : ${mU}   (registered <=10)`);
out(`  median span       : ${mS}   (registered <=40)`);
if (!P1 || !anyFacts) {
  out(`  P4 : UNGRADEABLE — ${!P1 ? 'P1 refuted' : 'no fact-naming site in any of the 6'}.`);
} else {
  out(`  P4 (registered median union <=10 AND median span <=40) : ${mU <= 10 && mS <= 40 ? 'HIT — both designs are cheap at a reader\'s granularity' : 'REFUTED — his §4 framing is right and mine is wrong'}`);
}

// ------------------------------------------------------------------ headline
rule('(5) HEADLINE');
out(`  cripple           : ${CRIPPLE || '(none)'}`);
out(`  population        : ${files.length} .mjs (registered ${EXPECTED_POP})`);
out(`  P1 clusterer live : ${P1 ? 'HIT' : 'REFUTED'}   (${multi.length} of ${files.length} multi-cluster at W=${W === Infinity ? 'INF' : W})`);
out(`  P2 reader half    : ${!P1 || !anyFacts ? 'UNGRADEABLE' : (sixMulti.length <= 1 && (sixMulti.length === 0 || sixMulti[0] === P2_NAMED)) ? 'HIT' : 'REFUTED'}   (${sixMulti.length} of 6 cost >1 site)`);
out(`  P3 author half    : ${P3 ? 'HIT' : namesInPrint.length > 0 ? 'REFUTED' : 'UNGRADEABLE'}`);
out(`  P4 lines paid     : ${!P1 || !anyFacts ? 'UNGRADEABLE' : (mU <= 10 && mS <= 40) ? 'HIT' : 'REFUTED'}   (median union ${mU}, median span ${mS})`);
