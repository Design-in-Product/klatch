/**
 * unit-581suffix — POST-HOC 2. REGISTERED IN THIS DOCBLOCK AND COMMITTED BEFORE IT RAN.
 *
 * ADDENDUM §4 named one unblocked item: the first census's harvest was KEY-NAME based and
 * reached 6 distinct strings where a value-shaped harvest found 23, so its zero was a zero
 * over 6. This widens it, and it also tests a CLAIM I did not have when I wrote that
 * addendum — that the shape key is not merely wider but COMPLETE for this question:
 *
 *   A suffix-only pair needs one member ending in ` // Object.is equality` and the other
 *   equal to it with that removed. The hinted member is an Object.is comparison failure,
 *   whose text contains `expected `; its partner is that same text minus the hint, so it
 *   contains `expected ` too. Therefore BOTH members of any suffix-only pair match the
 *   shape key, and a shape-filtered harvest cannot miss a pair the full harvest holds.
 *
 * That is an entailment, which is exactly the kind of thing unit-579 §7 says not to grade
 * against a verdict derived from it. So it is NOT graded against the hint's definition —
 * it is MEASURED against two independently harvested populations, where it could fail by
 * the harvest finding a hinted string whose text does not contain `expected ` at all:
 *
 *   A  every committed `*.json` under `docs/research/`: all string values, at any depth,
 *      with their key names recorded (this is what answers "under what names").
 *   B  every committed `*.out` under `docs/research/`: parsed with the SAME sliced parser
 *      from unit-577's `grid.mjs` the main driver used and P1 showed faithful 12/12.
 *      This is the population the first census could not see at all — Argus's figure says
 *      60 of 65 captures publish no message text in JSON, and their `.out` recordings are
 *      where that text actually is.
 *
 * Registered:
 *   R1  REFUSAL. The detector plant is alive here, re-run in this leg: `fusedRaw false` /
 *       `fusedStripped true`. A census zero off a dead comparison is not a finding.
 *   R2  REFUSAL, known positive for the widened harvest. The union contains all four of
 *       unit-577's published `c3pMessage` texts, and population B recovers at least 8
 *       `P11` assertions from that unit's twelve `.out` recordings.
 *   R3  COMPLETENESS, measured not derived: `suffixOnlyPairs` over the shape-filtered
 *       harvest equals `suffixOnlyPairs` over the FULL harvest, and every hinted string in
 *       the harvest contains `expected `. A hinted string without it falsifies this.
 *   R4  THE CENSUS: `suffixOnlyPairs` over the union. Registered expectation 0; non-zero
 *       is the more interesting outcome and would mean the contrived shape has a real
 *       member in this repo.
 *   R5  Reported, not predicted: the JSON key-name histogram, per-population counts,
 *       hinted counts, bytes read, elapsed.
 *
 * Declared limits, before the run:
 *   - The hint's exact wording is the one leg 1 measured (`otherHints: {}`, ten arms,
 *     `vitest/4.0.18`). A differently-worded hint is invisible to both keys, and R3's
 *     completeness is stated FOR THAT WORDING.
 *   - Committed `.json` and `.out` under `docs/research/` only. `.round*`, `.scratch` and
 *     each unit's own `scratch` directory are gitignored and out of scope by
 *     construction, not by oversight. (Written without the glob: see CORRECTION-2.md —
 *     the first form of this line closed the docblock and the file would not parse.)
 *   - Pairs are global, not per-capture: two strings from different units count. That
 *     OVER-reports, the direction that makes a zero mean more.
 *   - Nothing outside `argv[2]` is written; every file read is read-only.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const U577 = 'docs/research/unit-577defused-2026-12-05/';
const sha = (b) => createHash('sha256').update(b).digest('hex');
const die = (m) => {
  console.error(`REFUSING: ${m}`);
  process.exit(2);
};
const t0 = Date.now();

const outArg = process.argv[2];
if (!outArg) die('output directory must be argv[2]');
const OUT = outArg.endsWith('/') ? outArg : outArg + '/';
if (existsSync(OUT)) die(`${OUT} already exists — a re-run must not overwrite a published capture`);

// ── the same two instruments, sliced from the same bytes, asserted the same way ─────────
const gridSrc = readFileSync(ROOT + U577 + 'grid.mjs', 'utf8');
if (sha(gridSrc) !== 'fc44c5f615ce5edd6ea1b4e04b68d4b5ee043984bc2b3140c7d736166ee56bf9') die('grid.mjs moved');
const count = (h, n) => h.split(n).length - 1;
const PARSER_ANCHOR = "  const clean = out.replace(/\\u001b\\[[0-9;]*m/g, '');";
const PARSER_TAIL = '    failures.push({ arm: m[1], assertion, pinned });';
const FUSED_ANCHOR = '      fusedByMessage: a !== null && b !== null && a === b,';
for (const [name, a] of [['parser', PARSER_ANCHOR], ['tail', PARSER_TAIL], ['fused', FUSED_ANCHOR]]) {
  if (count(gridSrc, a) !== 1) die(`${name} anchor occurs ${count(gridSrc, a)} times, not once`);
}
const i0 = gridSrc.indexOf(PARSER_ANCHOR);
const iEnd = gridSrc.indexOf('\n  }', gridSrc.indexOf(PARSER_TAIL));
const parserSlice = gridSrc.slice(i0, iEnd + '\n  }'.length);
if (sha(parserSlice) !== '387f6eda1dea62b90601eca29c7c01568daa47e798f53e4835119f95697dd94c') die(`parser slice sha256 is ${sha(parserSlice)} — not the slice RESULTS §2 published`);
for (const forbidden of ['writeFileSync', 'OUT', 'spawnSync', 'execFileSync', 'readFileSync']) {
  if (parserSlice.includes(forbidden)) die(`slice reaches \`${forbidden}\``);
}
const fusedExpr = FUSED_ANCHOR.trim().replace(/^fusedByMessage:\s*/, '').replace(/,$/, '');
/* eslint-disable no-new-func */
const parse = new Function('out', parserSlice + '\n  return { failures };');
const fusedRaw = new Function('a', 'b', `return (${fusedExpr});`);
/* eslint-enable no-new-func */
const HINT = ' // Object.is equality';
const strip = (t) => (typeof t === 'string' ? t.replace(/\s*\/\/ Object\.is equality$/, '') : t);
const fusedStripped = (a, b) => fusedRaw(strip(a), strip(b));

// ── R1 first: a zero is unreadable until the detector is shown alive ───────────────────
const r1 = { raw: fusedRaw('S: expected 2 to be 3 // Object.is equality', 'S: expected 2 to be 3') };
r1.stripped = fusedStripped('S: expected 2 to be 3 // Object.is equality', 'S: expected 2 to be 3');
r1.hit = r1.raw === false && r1.stripped === true;
if (!r1.hit) die(`R1: detector dead (raw=${r1.raw} stripped=${r1.stripped})`);

// ── the two populations, from `git ls-files` so "committed" is the git index's word ─────
const tracked = (glob) =>
  execFileSync('git', ['ls-files', '-z', '--', glob], { cwd: ROOT, encoding: 'utf8' })
    .split('\0')
    .filter(Boolean);
const jsonFiles = [...new Set([...tracked('docs/research/*/*.json'), ...tracked('docs/research/*/*/*.json'), ...tracked('docs/research/*/*/*/*.json')])].sort();
const outFiles = [...new Set([...tracked('docs/research/*/*.out'), ...tracked('docs/research/*/*/*.out'), ...tracked('docs/research/*/*/*/*.out')])].sort();

const SHAPE = /expected /;
const harvest = new Map(); // string -> { pops: Set, keys: Set, files: Set }
const add = (s, pop, key, file) => {
  if (typeof s !== 'string' || s.length === 0) return;
  if (!harvest.has(s)) harvest.set(s, { pops: new Set(), keys: new Set(), files: new Set() });
  const h = harvest.get(s);
  h.pops.add(pop);
  if (key) h.keys.add(key);
  if (h.files.size < 4) h.files.add(file);
};

// population A — every string value in every committed JSON, key names recorded
const keyHist = {};
const deep = (node, file) => {
  if (node === null || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const v of node) deep(v, file);
    return;
  }
  for (const [k, v] of Object.entries(node)) {
    if (typeof v === 'string') {
      if (SHAPE.test(v)) {
        add(v, 'A', k, file);
        keyHist[k] = (keyHist[k] ?? 0) + 1;
      }
    } else deep(v, file);
  }
};
let bytesA = 0;
const unparseable = [];
for (const f of jsonFiles) {
  const raw = readFileSync(ROOT + f, 'utf8');
  bytesA += Buffer.byteLength(raw);
  try {
    deep(JSON.parse(raw), f);
  } catch {
    unparseable.push(f);
  }
}

// population B — every committed `.out`, through the sliced parser
let bytesB = 0;
let armsB = 0;
const u577P11 = [];
for (const f of outFiles) {
  const raw = readFileSync(ROOT + f, 'utf8');
  bytesB += Buffer.byteLength(raw);
  let got;
  try {
    got = parse(raw);
  } catch (e) {
    die(`parser threw on ${f}: ${e.message}`);
  }
  for (const fl of got.failures) {
    if (typeof fl.assertion === 'string') {
      armsB++;
      add(fl.assertion, 'B', null, f);
      if (f.startsWith(U577 + 'captures-grid/') && fl.arm === 'P11') u577P11.push(fl.assertion);
    }
  }
}

// ── R2 — the widened harvest's known positive, as a refusal ────────────────────────────
const published = JSON.parse(readFileSync(ROOT + U577 + 'captures-grid/grid.json', 'utf8'));
const wanted = ['N', 'A', 'B', 'AB'].map((v) => published.fusionByVariant[v].c3pMessage);
const r2 = { allFourC3pInUnion: wanted.every((t) => harvest.has(t)), u577P11FromOutFiles: u577P11.length };
r2.hit = r2.allFourC3pInUnion && r2.u577P11FromOutFiles >= 8;
if (!r2.hit) die(`R2: widened harvest missed its known positive (${JSON.stringify(r2)})`);

// ── R3 / R4 — the pair census, over the full harvest and over the shape-filtered one ────
const all = [...harvest.keys()];
const shaped = all.filter((s) => SHAPE.test(s));
const pairsOf = (list) => {
  const found = [];
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (!fusedRaw(list[i], list[j]) && fusedStripped(list[i], list[j])) found.push([list[i], list[j]]);
    }
  }
  return found;
};
const pairsAll = pairsOf(all);
const pairsShaped = pairsOf(shaped);
const hinted = all.filter((s) => s.endsWith(HINT));
const hintedWithoutExpected = hinted.filter((s) => !SHAPE.test(s));
const r3 = {
  pairsAll: pairsAll.length,
  pairsShaped: pairsShaped.length,
  equal: pairsAll.length === pairsShaped.length,
  hintedStrings: hinted.length,
  hintedWithoutExpected,
};
r3.hit = r3.equal && hintedWithoutExpected.length === 0;
const r4 = { suffixOnlyPairs: pairsAll.length, pairs: pairsAll, hit: pairsAll.length === 0 };

const out = {
  unit: 'unit-581suffix',
  leg: 'posthoc2-widen-the-harvest',
  at: new Date().toISOString(),
  slice: { parserSha256: sha(parserSlice), fusedExpr },
  r1,
  r2,
  r3,
  r4,
  r5: {
    jsonFilesTracked: jsonFiles.length,
    outFilesTracked: outFiles.length,
    unparseable,
    bytesReadJson: bytesA,
    bytesReadOut: bytesB,
    armAssertionsFromOutFiles: armsB,
    distinctUnion: all.length,
    distinctShaped: shaped.length,
    fromAOnly: all.filter((s) => harvest.get(s).pops.has('A') && !harvest.get(s).pops.has('B')).length,
    fromBOnly: all.filter((s) => harvest.get(s).pops.has('B') && !harvest.get(s).pops.has('A')).length,
    fromBoth: all.filter((s) => harvest.get(s).pops.size === 2).length,
    jsonKeyHistogram: Object.fromEntries(Object.entries(keyHist).sort((a, b) => b[1] - a[1])),
    pairsCompared: (all.length * (all.length - 1)) / 2,
    elapsedMs: Date.now() - t0,
  },
};
try {
  out.gitDiffPackages = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], { cwd: ROOT, encoding: 'utf8' }).trim();
} catch (e) {
  out.gitDiffPackages = `failed: ${e.message}`;
}
out.verdict = { R1: r1.hit, R2: r2.hit, R3: r3.hit, R4: r4.hit };
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}widened.json`, JSON.stringify(out, null, 2));

console.log(`R1 detector   raw=${r1.raw} stripped=${r1.stripped}`);
console.log(`R2 knownpos   allFourC3pInUnion=${r2.allFourC3pInUnion} u577P11FromOut=${r2.u577P11FromOutFiles}`);
console.log(`R3 complete   pairsAll=${r3.pairsAll} pairsShaped=${r3.pairsShaped} equal=${r3.equal} hinted=${r3.hintedStrings} hintedWithoutExpected=${r3.hintedWithoutExpected.length}`);
console.log(`R4 CENSUS     suffixOnlyPairs=${r4.suffixOnlyPairs} over ${out.r5.pairsCompared} pairs of ${all.length} distinct`);
for (const p of pairsAll) console.log(`   ${JSON.stringify(p[0])}\n   ${JSON.stringify(p[1])}`);
console.log(`R5 population json=${jsonFiles.length} out=${outFiles.length} armAssertions=${armsB} A-only=${out.r5.fromAOnly} B-only=${out.r5.fromBOnly} both=${out.r5.fromBoth} elapsed=${out.r5.elapsedMs}ms`);
console.log(`   keys ${JSON.stringify(out.r5.jsonKeyHistogram)}`);
console.log(`gitDiffPackages ${JSON.stringify(out.gitDiffPackages)}`);
console.log(`VERDICT ${JSON.stringify(out.verdict)}`);
