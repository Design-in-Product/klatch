#!/usr/bin/env node
/**
 * unit-610v1adjacency POST-HOC — **how much of `unit-481disjunctiononly`'s `V2 = 16 of 16` is
 * carried by ALT3 rather than by the mirror bracket class the V2 leg was built to test?**
 *
 * UNREGISTERED. Not in `PRE-REGISTRATION.md` — it was boarded by this unit's own RESULTS §5.5 as a
 * declared blindness ("UNASKED, not zero") and is driven in the same fire rather than parked,
 * because its only blocker was the 11:30 history-rewrite freeze and there is time before it. Every
 * row below is labelled POST-HOC in the output for the same reason: a leg added after the result is
 * known is weaker evidence than a registered one, and hiding that is the only way it becomes a lie.
 *
 * Same pin, same bytes, same captured keys as `arm-v1adjacency.mjs` (PIN = fcab5c73, a pre-rewrite
 * SHA). Nothing here re-scores `unit-481`; it attributes a number that unit published.
 *
 * THE MEASUREMENT, and it is a subtraction rather than an attribution, on purpose. `unit-481`'s V2
 * key is `DEPTH_LINE` with the bracket class `[([{]` replaced by `[)\]}]` — 4 occurrences, all of
 * them inside ALT1 and ALT2. **ALT3, `(?:\.includes\s*\(\s*c\s*\))`, is byte-identical in both
 * keys.** So the load ALT3 carries is exactly what the V2 count loses when ALT3 is removed from the
 * mirror key. Attribution sets are printed beside it, but the count that answers the question is
 * the drop.
 *
 * brace-slicer-deliberate: fixture strings here carry brace comparisons on purpose — they are the
 * subject being classified, not a reader being used. (Requirement 3 of the gate.)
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

const die = (code, msg) => { console.error(`\n${msg}`); process.exit(code); };
const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const show = (p, rev = PIN) => git('show', `${rev}:${p}`);

console.log('=== POST-HOC: ALT3\'s load on unit-481\'s V2 = 16 of 16 (UNREGISTERED, see docblock) ===');
console.log(`  PIN ${PIN} (pre-rewrite SHA) · HEAD ${git('log', '-1', '--format=%h', 'HEAD').trim()}`);

const gateSrc = show('scripts/verify-decl-body-slicers.mjs');
const hisSrc = show('docs/research/unit-480guardorder-2026-11-18/arm-b.mjs');
const capture = (label, re, src) => { const m = src.match(re); if (!m) die(3, `CAPTURE-FAILED — ${label}`); return m[1]; };

const cmpSrc = capture('cmp factory', /const cmp = (\(ch\) => new RegExp\([\s\S]*?\));\n/, gateSrc);
// eslint-disable-next-line no-eval
const cmpRaw = eval(cmpSrc);
const g = (ch) => new RegExp(cmpRaw(ch).source, 'g');
const chars = {};
for (const n of ['OPEN_BRACE', 'CLOSE_BRACE', 'LPAREN', 'RPAREN', 'COLON']) {
  chars[n] = capture(n, new RegExp(`const ${n} = cmp\\('(.)'\\)`), gateSrc);
}
const K = Object.fromEntries(Object.entries(chars).map(([k, c]) => [k, g(c)]));
const EXTS = new Set(capture('EXTS', /const EXTS = new Set\(\[([^\]]*)\]\)/, gateSrc)
  .split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean));
const SELF = new Set(capture('SELF', /const SELF = new Set\(\[([\s\S]*?)\]\)/, gateSrc)
  .split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean));

const depthLineSrc = capture('DEPTH_LINE', /const DEPTH_LINE = (\/[\s\S]*?\/);\n/, hisSrc);
// eslint-disable-next-line no-eval
const DEPTH_LINE = eval(depthLineSrc);
const WINDOW = Number(capture('window', /lineEnd \+ (\d+)\)/, hisSrc));
const OPEN_CLASS = '[([{]', CLOSE_CLASS = '[)\\]}]';
const occ = depthLineSrc.split(OPEN_CLASS).length - 1;
if (occ !== 4) die(3, `CAPTURE-FAILED — expected 4 bracket-class occurrences, saw ${occ}`);
const mirrorSrc = depthLineSrc.split(OPEN_CLASS).join(CLOSE_CLASS);
// eslint-disable-next-line no-eval
const DEPTH_LINE_CLOSE = eval(mirrorSrc);

// Split the MIRROR key into its three alternatives, asserted at 3.
const inner = mirrorSrc.replace(/^\//, '').replace(/\/$/, '');
const parts = inner.split(')|(?:').map((s, i) => (i === 0 ? s : '(?:' + s))
  .map((s, i, a) => (i === a.length - 1 ? s : s + ')'));
if (parts.length !== 3) die(3, `CAPTURE-FAILED — expected 3 alternatives, saw ${parts.length}`);
const MALTS = parts.map((p) => new RegExp(p));
// The same key with ALT3 REMOVED — the subtraction that answers the question.
// eslint-disable-next-line no-eval
const MIRROR_NO_ALT3 = new RegExp(`${parts[0]}|${parts[1]}`);
for (const [i, a] of MALTS.entries()) {
  console.log(`  MIRROR-ALT${i + 1}  isByteIdenticalToOriginalAlt=${depthLineSrc.includes(a.source)}  ${a.source.slice(0, 64)}${a.source.length > 64 ? '…' : ''}`);
}
console.log(`  MIRROR minus ALT3: ${MIRROR_NO_ALT3.source.length} B (full mirror ${DEPTH_LINE_CLOSE.source.length} B)`);

const tmp = mkdtempSync(join(tmpdir(), 'unit610ph-'));
const stripPath = join(tmp, 'strip-source.pinned.mjs');
writeFileSync(stripPath, show('scripts/lib/strip-source.mjs'), 'utf8');
const { stripSource } = await import(stripPath);

const all = (re, s) => { const o = []; re.lastIndex = 0; let m; while ((m = re.exec(s))) o.push(m.index); return o; };
const siteWindow = (code, i) => {
  const ls = code.lastIndexOf('\n', i) + 1;
  let le = code.indexOf('\n', i); if (le < 0) le = code.length;
  return code.slice(ls, Math.min(code.length, le + WINDOW));
};
const siteTest = (code, sites, re) => sites.every((i) => re.test(siteWindow(code, i)));

const classify = (raw) => {
  const code = stripSource(raw, false);
  const ob = all(K.OPEN_BRACE, code), cb = all(K.CLOSE_BRACE, code);
  const inPop = ob.length > 0 && cb.length > 0;
  const depthOnly = inPop && siteTest(code, ob, DEPTH_LINE);
  return {
    inPop, depthOnly, code, cb,
    v2: depthOnly && siteTest(code, cb, DEPTH_LINE_CLOSE),
    v2NoAlt3: depthOnly && siteTest(code, cb, MIRROR_NO_ALT3),
  };
};

/* ---------------------------------------------------------------- KPs, before any figure */
console.log('\n--- POST-HOC KPs — can the subtraction report both answers? ---');
const PHFIX = {
  // Close-brace site whose own line satisfies MIRROR-ALT1: survives V2 with ALT3 removed.
  'PK-1 mirror-alt1': { src: "for (const c of s) {\n  if (c === '(' || c === '{') d += 1;\n  else if (c === ')' || c === '}') d -= 1;\n}\n", wantV2: true, wantNoAlt3: true },
  // The survivors' real shape: close-brace sites carried by ALT3 only.
  'PK-2 alt3 only': { src: "for (const c of s) {\n  if (c === '(' || c === '{') d += 1;\n  else if (')]'.includes(c) || c === '}') d -= 1;\n}\n", wantV2: true, wantNoAlt3: false },
};
let phOk = true;
for (const [name, f] of Object.entries(PHFIX)) {
  const c = classify(f.src);
  const pass = c.v2 === f.wantV2 && c.v2NoAlt3 === f.wantNoAlt3;
  if (!pass) phOk = false;
  console.log(`  ${name.padEnd(18)} depthOnly=${String(c.depthOnly).padEnd(5)} v2=${String(c.v2).padEnd(5)} v2NoAlt3=${String(c.v2NoAlt3).padEnd(5)}`
    + `  want v2=${f.wantV2}/noAlt3=${f.wantNoAlt3}  ${pass ? 'PASS' : 'FAIL'}`);
}
if (!phOk) die(4, 'POST-HOC KP-FAILED — the subtraction cannot distinguish ALT3-carried from mirror-carried. Nothing published.');

/* ---------------------------------------------------------------- the 16, at the pin */
const lsTree = git('ls-tree', '-r', PIN).split('\n').filter(Boolean).map((l) => {
  const [meta, path] = l.split('\t'); const [, type, sha] = meta.split(/\s+/); return { type, sha, path };
});
const wanted = lsTree.filter((e) => e.type === 'blob' && !SELF.has(e.path) && EXTS.has(extname(e.path)));
const batch = execFileSync('git', ['-C', ROOT, 'cat-file', '--batch'],
  { input: wanted.map((e) => e.sha).join('\n') + '\n', maxBuffer: 1 << 30 });
const blobs = new Map();
{
  let off = 0, n = 0;
  while (off < batch.length) {
    const nl = batch.indexOf(0x0a, off); if (nl < 0) break;
    const size = Number(batch.slice(off, nl).toString('utf8').split(' ')[2]);
    blobs.set(wanted[n].path, batch.slice(nl + 1, nl + 1 + size).toString('utf8'));
    off = nl + 1 + size + 1; n += 1;
  }
  if (n !== wanted.length) die(3, `CAPTURE-FAILED — ${n} blobs for ${wanted.length} requests`);
}

const d1 = show(CAPTURE, 'aaf4c1e5');
const members = [...d1.matchAll(/^\s+UNGUARDED (\S+)$/gm)].map((m) => m[1]);
if (members.length !== 58) die(3, `CAPTURE-FAILED — census column is ${members.length}, not 58`);

const rows = members.map((rel) => {
  const raw = blobs.get(rel);
  return raw === undefined ? { rel, missing: true } : { rel, ...classify(raw) };
});
const dj = rows.filter((r) => r.depthOnly);
const v2 = dj.filter((r) => r.v2);
const v2NoAlt3 = dj.filter((r) => r.v2NoAlt3);
console.log('\n--- CONTROL — the population this post-hoc attributes ---');
console.log(`  disjunction-only ${dj.length} (unit-481: 16) · V2 ${v2.length} (unit-481: 16)  ${dj.length === 16 && v2.length === 16 ? 'OK' : 'MISMATCH — nothing below is published'}`);
if (dj.length !== 16 || v2.length !== 16) die(3, 'CAPTURE-FAILED — the attributed population is not unit-481\'s.');

console.log('\n--- THE ANSWER — V2 with ALT3 removed from the mirror key ---');
console.log(`  V2 (mirror key as unit-481 built it):   ${v2.length} of ${dj.length}`);
console.log(`  V2 (mirror key MINUS ALT3):             ${v2NoAlt3.length} of ${dj.length}`);
console.log(`  members whose V2 survival REQUIRES ALT3: ${v2.length - v2NoAlt3.length}`);
for (const r of dj) {
  if (r.v2 && !r.v2NoAlt3) console.log(`      ALT3-CARRIED   ${r.rel}`);
}

console.log('\n--- per-site attribution, for the ALT3-carried members only ---');
for (const r of dj.filter((x) => x.v2 && !x.v2NoAlt3)) {
  console.log(`  ${r.rel}`);
  for (const i of r.cb) {
    const w = siteWindow(r.code, i);
    const hits = MALTS.map((a, k) => (a.test(w) ? `MALT${k + 1}` : null)).filter(Boolean);
    const lineNo = r.code.slice(0, r.code.lastIndexOf('\n', i) + 1).split('\n').length;
    console.log(`     L${String(lineNo).padStart(4)}  matching mirror alternatives: [${hits.join(',')}]${hits.length === 1 && hits[0] === 'MALT3' ? '   <- ALT3 ALONE' : ''}`);
  }
}

console.log('\n=== END POST-HOC ===');
