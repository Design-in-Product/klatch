#!/usr/bin/env node
/**
 * unit-610v1adjacency arm — **do the 3 V1 survivors of `unit-481disjunctiononly` survive by the
 * `+WINDOW` lookahead reaching into a NEIGHBOURING line, or on their own line?**
 *
 * The item is `docs/operations/duty-cycle/theseus-tasks.md:282`, boarded 2026-11-18 STOP as the
 * declared UNMEASURED residual of that unit's §3. Predictions, controls, the land-or-refuse rule
 * and the WINDOW=0 cripple are in `PRE-REGISTRATION.md`, committed alone before this file existed.
 *
 * EVERYTHING IS PINNED. `unit-481`'s figures were driven 2026-11-18 ~19:52-19:54 PST and the gate's
 * population key has been narrowed since (`unit-484popnarrow`, `60ac5efc`), `strip-source.mjs` has
 * two commits since, and the live gate's population now reads 72 against the pin's 68. So every
 * subject byte, every captured key AND the `stripSource` implementation are read at
 * PIN = fcab5c73 (unit-481's PREREG commit, the last commit before its drives ran) and never off
 * the working tree. The pinned module is materialised in the OS temp dir, never in this repo.
 *
 * The 58-member census column is captured off `unit-481`'s own committed capture
 * `drive1.census-at-head.out`, whose single commit (aaf4c1e5) is printed below. It is read, never
 * reopened.
 *
 * Declared: `classify()` below is unit-481's classifier, carried over deliberately so that P1 can
 * assert equivalence on 58 + 68 real members rather than on my say-so. The capture regexes are
 * re-typed from that arm; the guard against a re-typed verdict is P1, which must reproduce
 * 16 / 3 / 16 exactly or nothing downstream is published (PREREG §3).
 *
 * brace-slicer-deliberate: this file carries brace comparisons inside fixture strings on purpose —
 * they are the subject being classified, not a reader being used. (Requirement 3 of the gate.)
 */

import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname, resolve, extname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '../../..');
const PIN = 'fcab5c73';
const CAPTURE = 'docs/research/unit-481disjunctiononly-2026-11-18/drive1.census-at-head.out';
const ARM481 = 'docs/research/unit-481disjunctiononly-2026-11-18/arm-disjunctiononly.mjs';

const die = (code, msg) => { console.error(`\n${msg}`); process.exit(code); };
const git = (...args) => execFileSync('git', ['-C', ROOT, ...args], { encoding: 'utf8', maxBuffer: 1 << 28 });
const show = (p, rev = PIN) => git('show', `${rev}:${p}`);

console.log('=== 0. PROVENANCE — what is pinned, and read off git rather than stated ===');
console.log(`  PIN                 ${git('log', '-1', '--format=%h %ad %s', '--date=iso', PIN).trim()}`);
console.log(`  HEAD                ${git('log', '-1', '--format=%h %ad', '--date=iso', 'HEAD').trim()}`);
const capLog = git('log', '--format=%h', '--', CAPTURE).trim().split('\n').filter(Boolean);
console.log(`  census capture      ${CAPTURE}`);
console.log(`     commits touching it: ${capLog.length} [${capLog.join(' ')}]  ${capLog.length === 1 ? 'UNMODIFIED since it was stamped' : 'MODIFIED — read §R'}`);

/* ================================================================ captured keys, at the pin */
const gateSrc = show('scripts/verify-decl-body-slicers.mjs');
const hisSrc = show('docs/research/unit-480guardorder-2026-11-18/arm-b.mjs');
const capture = (label, re, src) => {
  const m = src.match(re);
  if (!m) die(3, `CAPTURE-FAILED — ${label}`);
  return m[1];
};

const cmpSrc = capture('cmp factory', /const cmp = (\(ch\) => new RegExp\([\s\S]*?\));\n/, gateSrc);
// eslint-disable-next-line no-eval
const cmpRaw = eval(cmpSrc);
const g = (ch) => new RegExp(cmpRaw(ch).source, 'g');
const chars = {};
for (const n of ['OPEN_BRACE', 'CLOSE_BRACE', 'LPAREN', 'RPAREN', 'COLON']) {
  chars[n] = capture(n, new RegExp(`const ${n} = cmp\\('(.)'\\)`), gateSrc);
}
const K = Object.fromEntries(Object.entries(chars).map(([k, c]) => [k, g(c)]));
const MARKER = new RegExp(capture('MARKER', /const MARKER = \/(.*?)\/;/, gateSrc));
const EXTS = new Set(capture('EXTS', /const EXTS = new Set\(\[([^\]]*)\]\)/, gateSrc)
  .split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean));
const SELF = new Set(capture('SELF', /const SELF = new Set\(\[([\s\S]*?)\]\)/, gateSrc)
  .split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean));

const depthLineSrc = capture('DEPTH_LINE', /const DEPTH_LINE = (\/[\s\S]*?\/);\n/, hisSrc);
// eslint-disable-next-line no-eval
const DEPTH_LINE = eval(depthLineSrc);
const WINDOW = Number(capture('his window constant', /lineEnd \+ (\d+)\)/, hisSrc));
if (!Number.isFinite(WINDOW) || WINDOW <= 0) die(3, 'CAPTURE-FAILED — window constant');

// The mirror class, by substitution out of his source text, exactly as unit-481 built it.
const OPEN_CLASS = '[([{]';
const CLOSE_CLASS = '[)\\]}]';
const occ = depthLineSrc.split(OPEN_CLASS).length - 1;
if (occ !== 4) die(3, `CAPTURE-FAILED — expected 4 occurrences of the bracket class, saw ${occ}`);
// eslint-disable-next-line no-eval
const DEPTH_LINE_CLOSE = eval(depthLineSrc.split(OPEN_CLASS).join(CLOSE_CLASS));

// POST-HOC-LABELLED SUB-READING, not registered in the PREREG: his key is a 3-way alternation and
// the THIRD alternative carries no bracket class at all. Split it so a match can be attributed.
// The split is asserted at 3 parts so a silent failure cannot pass as attribution.
const inner = depthLineSrc.replace(/^\//, '').replace(/\/$/, '');
const parts = inner.split(')|(?:').map((s, i, a) => (i === 0 ? s : '(?:' + s)).map((s, i, a) => (i === a.length - 1 ? s : s + ')'));
if (parts.length !== 3) die(3, `CAPTURE-FAILED — expected a 3-way alternation in DEPTH_LINE, saw ${parts.length}`);
const ALTS = parts.map((p) => new RegExp(p));
console.log(`  DEPTH_LINE          ${depthLineSrc.length} B, WINDOW = ${WINDOW}, ${ALTS.length} alternatives split out`);
for (const [i, a] of ALTS.entries()) console.log(`     ALT${i + 1}  hasOpenBracketClass=${a.source.includes(OPEN_CLASS)}  ${a.source.slice(0, 72)}${a.source.length > 72 ? '…' : ''}`);

/* ================================================================ pinned stripSource */
const tmp = mkdtempSync(join(tmpdir(), 'unit610-'));
const stripPath = join(tmp, 'strip-source.pinned.mjs');
writeFileSync(stripPath, show('scripts/lib/strip-source.mjs'), 'utf8');
const { stripSource } = await import(stripPath);
console.log(`  stripSource         pinned copy at ${stripPath} (outside the repo, OS temp dir)`);
console.log(`     commits to that file since the pin: ${git('log', '--format=%h', `${PIN}..HEAD`, '--', 'scripts/lib/strip-source.mjs').trim().split('\n').filter(Boolean).length} — which is why it is pinned and not imported live`);

/* ================================================================ unit-481's classifier */
const all = (re, s) => { const out = []; re.lastIndex = 0; let m; while ((m = re.exec(s))) out.push(m.index); return out; };

const siteTest = (code, sites, re, window = WINDOW) => {
  for (const i of sites) {
    const lineStart = code.lastIndexOf('\n', i) + 1;
    let lineEnd = code.indexOf('\n', i); if (lineEnd < 0) lineEnd = code.length;
    const win = code.slice(lineStart, Math.min(code.length, lineEnd + window));
    if (!re.test(win)) return false;
  }
  return true;
};

const classify = (raw, window = WINDOW) => {
  const code = stripSource(raw, false);
  const ob = all(K.OPEN_BRACE, code), cb = all(K.CLOSE_BRACE, code);
  const inPop = ob.length > 0 && cb.length > 0;
  const lp = all(K.LPAREN, code), rp = all(K.RPAREN, code), co = all(K.COLON, code);
  const gateVerdict = !inPop ? 'OUT' : MARKER.test(raw) ? 'MARKED'
    : (lp.length && rp.length && co.length) ? 'GUARDED' : 'UNGUARDED';
  const depthOnly = inPop && siteTest(code, ob, DEPTH_LINE, window);
  const depthOnlyV1 = depthOnly && siteTest(code, cb, DEPTH_LINE, window);
  const depthOnlyV2 = depthOnly && siteTest(code, cb, DEPTH_LINE_CLOSE, window);
  return { inPop, nOb: ob.length, nCb: cb.length, gateVerdict, depthOnly, depthOnlyV1, depthOnlyV2, code };
};

/* ================================================================ the discriminator + KPs */
// For one comparison site: does the key match on the site's OWN line, or only once the +WINDOW
// lookahead is added? And where does the match land relative to the line's end?
const siteDetail = (code, i) => {
  const lineStart = code.lastIndexOf('\n', i) + 1;
  let lineEnd = code.indexOf('\n', i); if (lineEnd < 0) lineEnd = code.length;
  const ownLine = code.slice(lineStart, lineEnd);
  const win = code.slice(lineStart, Math.min(code.length, lineEnd + WINDOW));
  const own = DEPTH_LINE.test(ownLine);
  const windowed = DEPTH_LINE.test(win);
  const out = {
    lineNo: code.slice(0, lineStart).split('\n').length,
    own, windowed, adjacencyOnly: windowed && !own,
    alt: null, matchStartForwardChars: null, matchEndForwardChars: null, forwardLines: null,
    ownLineText: ownLine.trim().slice(0, 120),
  };
  if (windowed) {
    const m = DEPTH_LINE.exec(win);
    const absStart = lineStart + m.index, absEnd = lineStart + m.index + m[0].length;
    out.matchStartForwardChars = absStart - lineEnd;
    out.matchEndForwardChars = absEnd - lineEnd;
    out.forwardLines = absStart <= lineEnd ? 0 : code.slice(lineEnd, absStart).split('\n').length - 1;
    out.spansLineEnd = absStart <= lineEnd && absEnd > lineEnd;
    out.alt = ALTS.findIndex((a) => a.test(m[0])) + 1 || null;
    out.matchText = m[0].replace(/\n/g, '\\n').slice(0, 110);
  }
  return out;
};

console.log('\n=== KPs — is the own-line / adjacency-only discriminator falsifiable at all? (PREREG §4) ===');
// DRIVE-1 KP-A WAS THE WRONG FIXTURE AND THE GATE CAUGHT IT. `drive1.arm.out` is kept unmodified:
// it exits 4 on `KP-A own-line cbSites=0`. The reason is a finding in its own right and is printed
// below as NOTE-D rather than quietly dropped — the gate's CLOSE_BRACE key is
// `[=!]==?\s*['"`]\}['"`]` i.e. a COMPARISON, so a file that tests brackets with
// `')]}'.includes(c)` has NO comparison site at all and is not in the gate's population. A fixture
// with no site cannot demonstrate an own-line match. KP-A is re-built on ALT1 instead: a one-line
// two-sided counter, where the close-brace comparison's own line carries the open disjunction.
const FIX = {
  'KP-A own-line': "for (const c of s) {\n  if (c === '(' || c === '{') d += 1; else if (c === '}') d -= 1;\n}\n",
  // The close-brace comparison's own line has no key match; the NEXT line carries the disjunction.
  'KP-B adjacency': "for (const c of s) {\n  if (c === '}') d -= 1;\n  if (c === '(' || c === '[' || c === '{') d += 1;\n}\n",
  // No key match anywhere in the window of the close-brace site.
  'KN-C nomatch': "for (const c of s) {\n  if (c === '}') d -= 1;\n}\nconst z = 1;\nconst y = 2;\nconst x = 3;\n",
};
const WANT = {
  'KP-A own-line': { own: true, adjacencyOnly: false },
  'KP-B adjacency': { own: false, adjacencyOnly: true },
  'KN-C nomatch': { own: false, adjacencyOnly: false },
};
let kpOk = true;
for (const [name, src] of Object.entries(FIX)) {
  const code = stripSource(src, false);
  const cbs = all(K.CLOSE_BRACE, code);
  const d = cbs.length ? siteDetail(code, cbs[0]) : null;
  const want = WANT[name];
  const pass = !!d && d.own === want.own && d.adjacencyOnly === want.adjacencyOnly;
  if (!pass) kpOk = false;
  console.log(`  ${name.padEnd(16)} cbSites=${cbs.length} own=${String(d?.own).padEnd(5)} windowed=${String(d?.windowed).padEnd(5)}`
    + ` adjacencyOnly=${String(d?.adjacencyOnly).padEnd(5)} alt=${d?.alt}  want own=${want.own}/adj=${want.adjacencyOnly}  ${pass ? 'PASS' : 'FAIL'}`);
}
// NOTE-D — reported, not graded: drive-1's rejected KP-A fixture, kept so the reason is on the record.
{
  const src = "for (const c of s) {\n  if ('([{'.includes(c)) d += 1;\n  else if (')]}'.includes(c)) d -= 1;\n}\n";
  const code = stripSource(src, false);
  const ob = all(K.OPEN_BRACE, code), cb = all(K.CLOSE_BRACE, code);
  const c = classify(src);
  console.log(`  NOTE-D includes-only  openBraceSites=${ob.length} closeBraceSites=${cb.length} inPop=${c.inPop}`
    + `  — a two-sided counter written with .includes(c) has NO comparison site, so it is OUT of the`);
  console.log('           gate population entirely. Reported, not graded: it is why drive-1\'s KP-A failed.');
}
if (!kpOk) die(4, 'KP-FAILED — the discriminator is not demonstrably able to report both answers. Nothing published.');

/* ================================================================ C1 — the pinned population */
console.log('\n=== C1 — tracked population and depthOnly at the PIN (PREREG §4: want 68 / 18) ===');
const lsTree = git('ls-tree', '-r', PIN).split('\n').filter(Boolean).map((l) => {
  const [meta, path] = l.split('\t');
  const [, type, sha] = meta.split(/\s+/);
  return { type, sha, path };
});
const wanted = lsTree.filter((e) => e.type === 'blob' && !SELF.has(e.path) && EXTS.has(extname(e.path)));
console.log(`  tree entries ${lsTree.length} · in-scope by EXTS less SELF ${wanted.length}`);

// One `git cat-file --batch` for every blob, parsed as bytes so no content can be mangled.
const batchOut = execFileSync('git', ['-C', ROOT, 'cat-file', '--batch'],
  { input: wanted.map((e) => e.sha).join('\n') + '\n', maxBuffer: 1 << 30 });
const blobs = new Map();
{
  let off = 0, n = 0;
  while (off < batchOut.length) {
    const nl = batchOut.indexOf(0x0a, off);
    if (nl < 0) break;
    const header = batchOut.slice(off, nl).toString('utf8').split(' ');
    const size = Number(header[2]);
    const body = batchOut.slice(nl + 1, nl + 1 + size).toString('utf8');
    blobs.set(wanted[n].path, body);
    off = nl + 1 + size + 1;
    n += 1;
  }
  if (n !== wanted.length) die(3, `CAPTURE-FAILED — cat-file returned ${n} blobs for ${wanted.length} requests`);
}

const trackedRows = new Map();
for (const e of wanted) trackedRows.set(e.path, classify(blobs.get(e.path)));
const trackedPop = [...trackedRows].filter(([, r]) => r.inPop);
const mine = trackedPop.filter(([, r]) => r.depthOnly);
const okPop = trackedPop.length === 68, okDepth = mine.length === 18;
console.log(`  population   mine ${String(trackedPop.length).padStart(3)}   unit-481 C1  68   ${okPop ? 'OK' : 'MISMATCH'}`);
console.log(`  depthOnly    mine ${String(mine.length).padStart(3)}   unit-481 C1  18   ${okDepth ? 'OK' : 'MISMATCH'}`);

/* ================================================================ C2 — the census column */
console.log('\n=== C2 — the 58-member census UNGUARDED column, off unit-481\'s own capture ===');
const d1 = show(CAPTURE, 'aaf4c1e5');
const total = d1.match(/^\s+UNGUARDED:\s+(\d+)$/m);
if (!total) die(3, 'CAPTURE-FAILED — census UNGUARDED total line not found');
const censusUnguarded = [...d1.matchAll(/^\s+UNGUARDED (\S+)$/gm)].map((m) => m[1]);
const okC2 = +total[1] === censusUnguarded.length && censusUnguarded.length === 58;
console.log(`  printed total ${total[1]} · captured members ${censusUnguarded.length} · unit-481 published 58   ${okC2 ? 'OK' : 'MISMATCH'}`);

/* ================================================================ P1 — 16 / 3 / 16 */
console.log('\n=== P1 — reproduce unit-481 drive3: disjunction-only 16 · V1 3 · V2 16 ===');
const rows = [];
for (const rel of censusUnguarded) {
  const raw = blobs.has(rel) ? blobs.get(rel) : (() => { try { return show(rel); } catch { return null; } })();
  if (raw === null) { rows.push({ rel, missing: true }); continue; }
  rows.push({ rel, raw, ...classify(raw), tracked: trackedRows.has(rel) });
}
const missing = rows.filter((r) => r.missing);
const dj = rows.filter((r) => r.depthOnly);
const v1 = dj.filter((r) => r.depthOnlyV1);
const v2 = dj.filter((r) => r.depthOnlyV2);
const okP1 = dj.length === 16 && v1.length === 3 && v2.length === 16;
console.log(`  unreadable at the pin: ${missing.length} ${missing.map((r) => r.rel).join(' · ')}`);
console.log(`  disjunction-only  mine ${String(dj.length).padStart(2)}   unit-481  16`);
console.log(`  V1 survivors      mine ${String(v1.length).padStart(2)}   unit-481   3`);
console.log(`  V2 survivors      mine ${String(v2.length).padStart(2)}   unit-481  16`);
console.log(`  P1 ${okP1 ? 'LANDED' : 'MISSED'}`);

if (!okPop || !okDepth || !okC2 || !okP1) {
  console.log('\n=== REFUSED under PREREG §3 ===');
  console.log('  The re-derivation is not demonstrably the same classifier on the same population.');
  console.log('  Nothing in §4/§5 of the pre-registration is published. The two member lists:');
  for (const [rel, r] of trackedPop) if (r.depthOnly) console.log(`    MINE-depthOnly  ${rel}`);
  for (const r of dj) console.log(`    MINE-disjOnly   ${r.rel}`);
  die(5, 'REFUSED — land-or-refuse rule fired (PREREG §3).');
}

/* ================================================================ P2 — name the 3 */
console.log('\n=== P2 — the 3 V1 survivors, NAMED for the first time (unit-481 printed only the count) ===');
for (const r of v1) console.log(`  V1-SURVIVOR  ob=${String(r.nOb).padStart(2)} cb=${String(r.nCb).padStart(2)}  ${r.rel}`);

/* ================================================================ P3/P4/P5 — the mechanism */
console.log('\n=== P3 / P4 / P5 — site by site, for every close-brace comparison of every survivor ===');
let ownLineTotal = 0, maxForwardLines = -1, spanning = 0, adjTotal = 0, cbTotal = 0;
const perMember = [];
const altTally = {};
for (const r of v1) {
  const cbs = all(K.CLOSE_BRACE, r.code);
  const details = cbs.map((i) => siteDetail(r.code, i));
  const own = details.filter((d) => d.own).length;
  const adj = details.filter((d) => d.adjacencyOnly).length;
  ownLineTotal += own; adjTotal += adj; cbTotal += details.length;
  for (const d of details) {
    if (d.windowed) altTally[`ALT${d.alt}`] = (altTally[`ALT${d.alt}`] || 0) + 1;
    if (d.forwardLines !== null && d.forwardLines > maxForwardLines) maxForwardLines = d.forwardLines;
    if (d.spansLineEnd) spanning += 1;
  }
  perMember.push({ rel: r.rel, nCb: details.length, own, adj, hasAdj: adj > 0 });
  console.log(`\n  ${r.rel}   close-brace sites ${details.length} · own-line ${own} · adjacency-only ${adj}`);
  for (const d of details) {
    console.log(`     L${String(d.lineNo).padStart(4)}  own=${String(d.own).padEnd(5)} adjOnly=${String(d.adjacencyOnly).padEnd(5)}`
      + ` alt=${String(d.alt).padEnd(4)} fwdChars=${String(d.matchStartForwardChars).padStart(5)} fwdLines=${String(d.forwardLines).padStart(3)}`
      + ` spans=${String(!!d.spansLineEnd).padEnd(5)}`);
    console.log(`            site: ${d.ownLineText}`);
    if (d.windowed) console.log(`            match: ${d.matchText}`);
  }
}
const p3 = perMember.every((m) => m.hasAdj);
console.log(`\n  P3 — every survivor has >=1 adjacency-only close-brace site: ${p3} (want true, 3 of 3)`
  + `  ->  ${p3 ? 'LANDED' : 'REFUTED'}`);
console.log(`  P3 detail — survivors with >=1 adjacency-only site: ${perMember.filter((m) => m.hasAdj).length} of ${perMember.length}`);
console.log(`  P4 — close-brace sites matching DEPTH_LINE on their OWN line, across all survivors: ${ownLineTotal} (want 0)`
  + `  ->  ${ownLineTotal === 0 ? 'LANDED' : 'REFUTED — the survivors are MIXED (PREREG §1 third outcome)'}`);
console.log(`  P5 — max forward LINE distance of any match: ${maxForwardLines} (want <= 2)`
  + `  ->  ${maxForwardLines <= 2 ? 'LANDED' : 'REFUTED'}`);
console.log(`  totals — close-brace sites ${cbTotal} · own-line ${ownLineTotal} · adjacency-only ${adjTotal}`);
console.log(`  UNREGISTERED sub-readings: matches spanning the line end ${spanning} · alternative tally ${JSON.stringify(altTally)}`);

/* ================================================================ C3 — the WINDOW=0 cripple */
console.log('\n=== C3 — declared WINDOW=0 cripple (PREREG §5): own line only ===');
// Same bytes P1 classified, re-classified with the window forced to 0 — not a second read.
const crippled = rows.map((r) => (r.missing ? r : { rel: r.rel, ...classify(r.raw, 0) }));
const cDj = crippled.filter((r) => r.depthOnly);
const cV1 = cDj.filter((r) => r.depthOnlyV1);
const cTrackedDepth = [...trackedRows.keys()].filter((p) => classify(blobs.get(p), 0).depthOnly).length;
console.log(`  WINDOW=0: disjunction-only ${cDj.length} (was ${dj.length}) · V1 ${cV1.length} (was ${v1.length})`);
console.log(`  WINDOW=0 over the tracked population: depthOnly ${cTrackedDepth} (was ${mine.length})`);
console.log(`  C3 — V1 goes to 0 under WINDOW=0: ${cV1.length === 0} (want true)  ->  ${cV1.length === 0 ? 'LANDED' : 'REFUTED'}`);
console.log(`  C3 honesty leg — the same cripple's effect on the OPEN-brace leg is printed above, so a`);
console.log(`     cripple that reddens the whole population cannot be read as evidence about the close-brace leg.`);
for (const r of cV1) console.log(`     STILL-V1-AT-WINDOW-0  ${r.rel}`);

/* ================================================================ drift at HEAD, grading nothing */
console.log('\n=== DRIFT at HEAD — reported, grading nothing (PREREG §2) ===');
const headTree = git('ls-tree', '-r', '--name-only', 'HEAD').split('\n').filter(Boolean);
const headScope = headTree.filter((p) => !SELF.has(p) && EXTS.has(extname(p)));
console.log(`  in-scope tracked files: pin ${wanted.length} -> HEAD ${headScope.length}`);
console.log(`  the 58 census members still tracked at HEAD: ${censusUnguarded.filter((p) => headTree.includes(p)).length} of 58`);
console.log(`  the 3 V1 survivors still tracked at HEAD: ${v1.filter((r) => headTree.includes(r.rel)).length} of ${v1.length}`);
for (const r of v1) {
  const n = git('log', '--format=%h', `${PIN}..HEAD`, '--', r.rel).trim().split('\n').filter(Boolean).length;
  console.log(`     commits since the pin on ${r.rel}: ${n}`);
}

console.log('\n=== END ===');
