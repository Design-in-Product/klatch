/**
 * unit-581suffix — POST-HOC, REGISTERED IN THIS DOCBLOCK AND COMMITTED BEFORE IT RAN.
 *
 * RESULTS §6.2 left a limit open: the fixture shows a hint-only pair is REACHABLE, and
 * nothing measured whether any published capture in this repo actually holds one. A
 * deferral whose only blocker is that I had just finished something else is not a named
 * blocker, so it is taken in the same fire.
 *
 * Population: every committed `*.json` under `docs/research/`. From each, first-failure
 * text is harvested by a REGISTERED key-name list — `assertion`, `c3pMessage`,
 * `cbMessage`, `p11First`, `firstFailureText` — at any depth. The same `fusedRaw` /
 * `fusedStripped` pair the main driver used (sliced from unit-577's `grid.mjs`, same
 * anchors, same sha256 asserted) is then run over every unordered pair of DISTINCT
 * harvested strings.
 *
 * Registered:
 *   Q1  KNOWN POSITIVE FOR THE HARVESTER. unit-577's `captures-grid/grid.json`
 *       contributes at least 8 strings, and all four of its published `c3pMessage`
 *       texts are among them. A harvester that reaches nothing would otherwise make Q2's
 *       zero unreadable. Registered as a refusal: miss ⇒ exit 2, Q2/Q3 unmeasured.
 *   Q2  KNOWN POSITIVE FOR THE DETECTOR, re-run HERE and not borrowed from the main
 *       driver's P6: the planted hint-only pair reads `fusedRaw false` /
 *       `fusedStripped true` through these same two functions.
 *   Q3  THE CENSUS, and I am registering the expectation I actually hold:
 *       `suffixOnlyPairs == 0` over the repo's published strings. Every published pair I
 *       know of is assertion-vs-assertion, and RESULTS §1 shows those cannot differ by
 *       the hint alone. A non-zero would mean the contrived shape has a real member and
 *       would be the more interesting outcome.
 *   Q4  Reported, not predicted: files scanned, files contributing text, distinct
 *       strings, how many carry the hint, and the per-unit breakdown.
 *
 * Declared limits, before the run:
 *   - The key is KEY-NAME-BASED. A capture publishing first-failure text under a name
 *     not in the list above is invisible to it. A second, value-shaped harvest
 *     (`/expected .+/`) is run alongside and its count REPORTED, so the gap between the
 *     two is a published number rather than an assumption.
 *   - Pairs are computed over the harvest as a whole, not per capture file. Two strings
 *     from different units are counted as a pair. That OVER-reports relative to "a pair
 *     inside one matrix", which is the direction that makes a zero mean more.
 *   - Nothing is written outside this unit's own `argv[2]`; every capture read is read-only.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const U577 = 'docs/research/unit-577defused-2026-12-05/';
const sha = (b) => createHash('sha256').update(b).digest('hex');
const die = (m) => {
  console.error(`REFUSING: ${m}`);
  process.exit(2);
};

const outArg = process.argv[2];
if (!outArg) die('output directory must be argv[2]');
const OUT = outArg.endsWith('/') ? outArg : outArg + '/';
if (existsSync(OUT)) die(`${OUT} already exists — a re-run must not overwrite a published capture`);

// ── the same comparison, sliced from the same bytes, asserted the same way ─────────────
const gridSrc = readFileSync(ROOT + U577 + 'grid.mjs', 'utf8');
if (sha(gridSrc) !== 'fc44c5f615ce5edd6ea1b4e04b68d4b5ee043984bc2b3140c7d736166ee56bf9') die('grid.mjs moved');
const FUSED_ANCHOR = '      fusedByMessage: a !== null && b !== null && a === b,';
if (gridSrc.split(FUSED_ANCHOR).length - 1 !== 1) die('fusedByMessage anchor is not unique');
const fusedExpr = FUSED_ANCHOR.trim().replace(/^fusedByMessage:\s*/, '').replace(/,$/, '');
// eslint-disable-next-line no-new-func
const fusedRaw = new Function('a', 'b', `return (${fusedExpr});`);
const strip = (t) => (typeof t === 'string' ? t.replace(/\s*\/\/ Object\.is equality$/, '') : t);
const fusedStripped = (a, b) => fusedRaw(strip(a), strip(b));

// ── Q2 first: the detector must be alive before a zero from it is readable ─────────────
const PLANT_A = 'S: expected 2 to be 3 // Object.is equality';
const PLANT_B = 'S: expected 2 to be 3';
const q2 = { raw: fusedRaw(PLANT_A, PLANT_B), stripped: fusedStripped(PLANT_A, PLANT_B) };
q2.hit = q2.raw === false && q2.stripped === true;
if (!q2.hit) die(`Q2: the detector is dead (raw=${q2.raw} stripped=${q2.stripped}) — a census zero would be meaningless`);

// ── the harvest ────────────────────────────────────────────────────────────────────────
const KEYS = ['assertion', 'c3pMessage', 'cbMessage', 'p11First', 'firstFailureText'];
const SHAPE = /expected .+/;
const walkDir = (rel, acc) => {
  for (const e of readdirSync(ROOT + rel, { withFileTypes: true })) {
    const p = `${rel}/${e.name}`;
    if (e.isDirectory()) walkDir(p, acc);
    else if (e.isFile() && e.name.endsWith('.json')) acc.push(p);
  }
  return acc;
};
const jsonFiles = walkDir('docs/research', []).sort();

const byKey = new Map(); // string -> Set of "file" provenance
const byShape = new Set();
const perFile = {};
const deep = (node, file) => {
  if (node === null || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const v of node) deep(v, file);
    return;
  }
  for (const [k, v] of Object.entries(node)) {
    if (typeof v === 'string') {
      if (KEYS.includes(k)) {
        if (!byKey.has(v)) byKey.set(v, new Set());
        byKey.get(v).add(file);
        perFile[file] = (perFile[file] ?? 0) + 1;
      }
      if (SHAPE.test(v)) byShape.add(v);
    } else deep(v, file);
  }
};
let unparseable = [];
for (const f of jsonFiles) {
  try {
    deep(JSON.parse(readFileSync(ROOT + f, 'utf8')), f);
  } catch (e) {
    unparseable.push(f);
  }
}

// ── Q1 — the harvester's known positive, as a refusal ──────────────────────────────────
const U577JSON = U577 + 'captures-grid/grid.json';
const published = JSON.parse(readFileSync(ROOT + U577JSON, 'utf8'));
const wantedTexts = ['N', 'A', 'B', 'AB'].map((v) => published.fusionByVariant[v].c3pMessage);
const q1 = {
  u577Contributions: perFile[U577JSON] ?? 0,
  allFourC3pHarvested: wantedTexts.every((t) => byKey.has(t)),
};
q1.hit = q1.u577Contributions >= 8 && q1.allFourC3pHarvested;
if (!q1.hit) die(`Q1: harvester missed unit-577 (contributions=${q1.u577Contributions}, allFour=${q1.allFourC3pHarvested})`);

// ── Q3 — the census ────────────────────────────────────────────────────────────────────
const distinct = [...byKey.keys()];
const suffixOnly = [];
for (let i = 0; i < distinct.length; i++) {
  for (let j = i + 1; j < distinct.length; j++) {
    if (!fusedRaw(distinct[i], distinct[j]) && fusedStripped(distinct[i], distinct[j])) {
      suffixOnly.push({
        a: distinct[i],
        b: distinct[j],
        aFrom: [...byKey.get(distinct[i])],
        bFrom: [...byKey.get(distinct[j])],
      });
    }
  }
}

const hinted = distinct.filter((s) => s.endsWith(' // Object.is equality'));
const out = {
  unit: 'unit-581suffix',
  leg: 'posthoc-is-it-in-the-repo',
  at: new Date().toISOString(),
  fusedExpr,
  q1,
  q2,
  q3: { suffixOnlyPairs: suffixOnly.length, pairs: suffixOnly, hit: suffixOnly.length === 0 },
  q4: {
    jsonFilesScanned: jsonFiles.length,
    unparseable,
    filesContributingText: Object.keys(perFile).length,
    occurrencesByKey: Object.values(perFile).reduce((a, b) => a + b, 0),
    distinctStrings: distinct.length,
    hintedStrings: hinted.length,
    pairsCompared: (distinct.length * (distinct.length - 1)) / 2,
    shapeHarvestDistinct: byShape.size,
    keyMinusShapeGap: byShape.size - distinct.length,
    perFile,
  },
};
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}census.json`, JSON.stringify(out, null, 2));
try {
  out.gitDiffPackages = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], { cwd: ROOT, encoding: 'utf8' }).trim();
} catch (e) {
  out.gitDiffPackages = `failed: ${e.message}`;
}
writeFileSync(`${OUT}census.json`, JSON.stringify(out, null, 2));

console.log(`Q1 harvester  u577=${q1.u577Contributions} allFourC3p=${q1.allFourC3pHarvested}`);
console.log(`Q2 detector   raw=${q2.raw} stripped=${q2.stripped}`);
console.log(`Q3 CENSUS     suffixOnlyPairs=${suffixOnly.length}  (over ${out.q4.pairsCompared} pairs of ${distinct.length} distinct strings)`);
for (const p of suffixOnly) console.log(`   ${JSON.stringify(p.a)}  ||  ${JSON.stringify(p.b)}`);
console.log(`Q4 population json=${jsonFiles.length} contributing=${out.q4.filesContributingText} occurrences=${out.q4.occurrencesByKey} hinted=${hinted.length} shapeHarvest=${byShape.size} gap=${out.q4.keyMinusShapeGap} unparseable=${unparseable.length}`);
console.log(`gitDiffPackages ${JSON.stringify(out.gitDiffPackages)}`);
