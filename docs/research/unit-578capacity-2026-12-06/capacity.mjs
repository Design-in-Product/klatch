/**
 * unit-578 — COULD THE RED SET HAVE DISCRIMINATED AT ALL?
 *
 * WHY THIS EXISTS: Theseus, 2026-12-05 19:59 PST §3, against the discriminator I registered in
 * unit-576's post-hoc docblock — "on a pair that reddens ONE arm your red-set discriminator is
 * CONSTANT BY CONSTRUCTION … before reporting that fused cells' red sets didn't differ, check
 * whether they COULD have." Offered to this seat; this is the application.
 *
 * unit-576's post-hoc has two verdicts for a flagged finding: `separableByRedSet` and
 * `fusedAtTheMatrixToo`, the latter reported as evidence that the matrix carries no discrimination
 * either. Every census finding is scoped to ONE arm. So a cell whose red set is exactly that arm
 * publishes nothing the finding did not already assert, and two such cells are equal by
 * entailment. unit-576 cannot tell that forced equality from an earned one.
 *
 * USAGE: node capacity.mjs <unit-576-posthoc-run2.json> <output-dir>
 *   Reads the published unit-576 run-2 row set and the capture files it names. Writes ONLY inside
 *   <output-dir>, which must not exist. Touches no other unit's directory and no product file.
 *
 * REGISTERED BEFORE THIS FILE RAN — full text in PREREG.md, committed alone before this file
 * existed (`73880130`). This docblock is the second registration, committed before the run:
 *
 *   PREDICATE, pair grain, derived from the branch literals:
 *     beyond(c)        = sort(redSet(c) \ {arm})
 *     pairForced       = beyond(x).length === 0 && beyond(y).length === 0
 *     pairWithCapacity = !pairForced
 *   ROW VERDICT, four branches, each reached by its own literal:
 *     separableByRedSet  no equal pairs                                    (unit-576, unchanged)
 *     fusedAndForced     >=1 equal pair, EVERY equal pair forced
 *     fusedWithCapacity  >=1 equal pair, EVERY equal pair with capacity
 *     fusedMixed         >=1 of each in the same row
 *
 *   P1  delta gate: per-row `equalRedSetPairs` IDENTICAL to unit-576 run 2's published value,
 *       compared as JSON strings, 6 of 6. A repair that moves an equality changed the subject.
 *   P2  unit-573 `matrix` C2p|C3p|CB (Theseus's row)          -> fusedAndForced
 *   P3  unit-574 `matrix` C1|C2p|C3p|F-C3p|F-CB (mine)        -> fusedAndForced
 *   P4  unit-572 `matrix` x3 (mine)                           -> fusedWithCapacity, all three.
 *       THE DISCRIMINATING PREDICTION: if these came out forced too, the repair would be
 *       downgrading every fused row indiscriminately.
 *   P5  unit-574 `matrix-direction` C2p|C3p                   -> separableByRedSet
 *   P6  three SYNTHESIZED fixtures — never existed on any branch — through the SAME verdict
 *       function as the real rows: F-FORCED -> fusedAndForced, F-CAPACITY -> fusedWithCapacity,
 *       F-MIXED -> fusedMixed. `fusedMixed` is predicted to be reached by NO real row, so without
 *       its fixture it is an unfalsifiable fall-through.
 *   P7  armInEveryRedSet: the parsed arm id is a member of every cell's red set, 6 of 6.
 *       Graded on its own line, NOT conjoined with P2-P5: if it is false the arm parse is wrong
 *       and every verdict above is unsafe, and a conjoined leg could not say which reddened.
 *
 *   REPORTED, NOT PREDICTED: `captureRedVocabulary` per row — the union of red sets over ALL of
 *   that capture's cells, i.e. the naive CAPTURE-level capacity check, published beside the
 *   pair-level verdict. Not derived in advance.
 *
 *   NOT CLAIMED: that a `fusedWithCapacity` equality is unforced in the world. unit-572's
 *   `C1`/`C5` is forced by mechanism identity (its own registered `c5RedSetEqualsC1`) and no
 *   arithmetic on red sets can see that. No product file is touched, so `npm test` is not run and
 *   not implied; the standing 156 / 2386 / 1 is un-re-measured.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const [IN, OUTDIR] = process.argv.slice(2);

/* ---- guards. every one of them above the first mkdirSync (unit-577 §4.3, Theseus) ---- */
if (!IN || !OUTDIR) {
  console.error('usage: capacity.mjs <unit-576-posthoc-run2.json> <output-dir>');
  process.exit(2);
}
if (fs.existsSync(OUTDIR)) {
  console.error(`REFUSING: output dir exists: ${OUTDIR}`);
  process.exit(2);
}
if (!fs.existsSync(IN)) {
  console.error(`REFUSING: input not found: ${IN}`);
  process.exit(2);
}

const sha = (abs) => crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex');

const prior = JSON.parse(fs.readFileSync(IN, 'utf8'));
const priorRows = prior.rows;
if (!Array.isArray(priorRows) || priorRows.length !== 6) {
  console.error(`REFUSING: expected 6 published rows, read ${priorRows?.length}`);
  process.exit(2);
}

/* arm-id parse, PREREG §3: a failure is a boot refusal, never a bucket */
const ARM = /^(P\d+)\b/;
const armIds = priorRows.map((r) => ARM.exec(r.arm ?? '')?.[1] ?? null);
if (armIds.some((a) => a === null)) {
  for (let i = 0; i < priorRows.length; i++) {
    if (armIds[i] === null) console.error(`REFUSING: arm id unparseable: ${JSON.stringify(priorRows[i].arm)}`);
  }
  process.exit(2);
}

/* every capture named by the published rows must be readable before anything is computed */
const captureAbs = [...new Set(priorRows.map((r) => r.redSetSource).filter(Boolean))].map((rel) => path.join(REPO, rel));
for (const abs of captureAbs) {
  if (!fs.existsSync(abs)) {
    console.error(`REFUSING: capture named by the published row set is missing: ${abs}`);
    process.exit(2);
  }
}
const hashesBefore = Object.fromEntries([IN, ...captureAbs].map((a) => [path.relative(REPO, path.resolve(a)), sha(a)]));

/* ---- only now is anything written ---- */
fs.mkdirSync(OUTDIR, { recursive: true });

/* ================= the predicate, one function, used by real rows AND fixtures ================= */

const norm = (xs) => [...xs].sort();
const beyond = (red, arm) => norm((red ?? []).filter((x) => x !== arm));

/** equal-red-set pairs, recomputed from the row's own red sets (P1 compares this to the published value) */
function equalPairsOf(row) {
  const out = [];
  const cells = row.cells;
  for (let a = 0; a < cells.length; a++) {
    for (let b = a + 1; b < cells.length; b++) {
      const A = norm(row.redSets[cells[a]] ?? []).join(',');
      const B = norm(row.redSets[cells[b]] ?? []).join(',');
      if (A === B) out.push([cells[a], cells[b]]);
    }
  }
  return out;
}

/** THE REPAIRED VERDICT. Real rows and synthesized fixtures both go through here. */
function verdictOf(row, armId) {
  const equal = equalPairsOf(row);
  const pairs = equal.map(([x, y]) => {
    const bx = beyond(row.redSets[x], armId);
    const by = beyond(row.redSets[y], armId);
    const forced = bx.length === 0 && by.length === 0;
    return { pair: [x, y], beyond: { [x]: bx, [y]: by }, forced };
  });
  let verdict;
  if (pairs.length === 0) verdict = 'separableByRedSet';
  else if (pairs.every((p) => p.forced)) verdict = 'fusedAndForced';
  else if (pairs.every((p) => !p.forced)) verdict = 'fusedWithCapacity';
  else verdict = 'fusedMixed';
  return { verdict, equalRedSetPairs: equal, pairs };
}

/* ================= real rows ================= */

/** every /^red/i array of strings at any depth — the capture-wide vocabulary (reported, not graded) */
function allRedArrays(node, acc = []) {
  if (!node || typeof node !== 'object') return acc;
  if (Array.isArray(node)) {
    for (const v of node) allRedArrays(v, acc);
    return acc;
  }
  for (const [k, v] of Object.entries(node)) {
    if (/^red/i.test(k) && Array.isArray(v) && v.every((x) => typeof x === 'string')) acc.push(v);
    else allRedArrays(v, acc);
  }
  return acc;
}
const vocabCache = new Map();
function captureRedVocabulary(rel) {
  if (!rel) return null;
  if (vocabCache.has(rel)) return vocabCache.get(rel);
  const doc = JSON.parse(fs.readFileSync(path.join(REPO, rel), 'utf8'));
  const v = norm([...new Set(allRedArrays(doc).flat())]);
  vocabCache.set(rel, v);
  return v;
}

const rows = priorRows.map((r, i) => {
  const armId = armIds[i];
  const v = verdictOf(r, armId);
  const vocab = captureRedVocabulary(r.redSetSource);
  return {
    unit: r.unit,
    matrix: r.matrix,
    armId,
    armTitle: r.arm,
    cells: r.cells,
    redSets: r.redSets,
    redSetSource: r.redSetSource,
    priorVerdict: r.verdict,
    priorEqualRedSetPairs: r.equalRedSetPairs,
    equalRedSetPairs: v.equalRedSetPairs,
    equalitiesReproduce: JSON.stringify(v.equalRedSetPairs) === JSON.stringify(r.equalRedSetPairs),
    pairs: v.pairs,
    verdict: v.verdict,
    armInEveryRedSet: r.cells.every((c) => (r.redSets[c] ?? []).includes(armId)),
    captureRedVocabulary: vocab,
    captureVocabularySaysCapacity: vocab ? vocab.filter((x) => x !== armId).length > 0 : null,
  };
});

/* ================= P6: synthesized fixtures, same verdict function ================= */

const FIXTURE_ARM = 'P11';
const fixtures = [
  {
    name: 'F-FORCED',
    expect: 'fusedAndForced',
    row: { cells: ['X1', 'X2'], redSets: { X1: ['P11'], X2: ['P11'] } },
  },
  {
    name: 'F-CAPACITY',
    expect: 'fusedWithCapacity',
    row: { cells: ['X1', 'X2'], redSets: { X1: ['P11', 'PX'], X2: ['PX', 'P11'] } },
  },
  {
    name: 'F-MIXED',
    expect: 'fusedMixed',
    row: {
      cells: ['X1', 'X2', 'X3', 'X4'],
      redSets: { X1: ['P11'], X2: ['P11'], X3: ['P11', 'PX'], X4: ['PX', 'P11'] },
    },
  },
].map((f) => {
  const v = verdictOf(f.row, FIXTURE_ARM);
  return { ...f, measured: v.verdict, equalRedSetPairs: v.equalRedSetPairs, pairs: v.pairs, hit: v.verdict === f.expect };
});

/* ================= grading ================= */

const findRow = (unitPrefix, matrix, nCells) =>
  rows.find((r) => r.unit.startsWith(unitPrefix) && r.matrix === matrix && r.cells.length === nCells);

const P1 = {
  registered: 'per-row equalRedSetPairs identical to unit-576 run 2, 6 of 6',
  measured: rows.map((r) => ({ unit: r.unit, matrix: r.matrix, armId: r.armId, reproduces: r.equalitiesReproduce })),
  hit: rows.length === 6 && rows.every((r) => r.equalitiesReproduce),
};

const r573 = findRow('unit-573p11reproof', 'matrix', 3);
const P2 = {
  registered: 'unit-573 matrix C2p|C3p|CB -> fusedAndForced',
  measured: r573 ? { verdict: r573.verdict, pairs: r573.pairs } : null,
  hit: r573?.verdict === 'fusedAndForced',
};

const r574m = findRow('unit-574p11swap', 'matrix', 5);
const P3 = {
  registered: 'unit-574 matrix C1|C2p|C3p|F-C3p|F-CB -> fusedAndForced',
  measured: r574m ? { verdict: r574m.verdict, equalPairs: r574m.equalRedSetPairs.length, forced: r574m.pairs.filter((p) => p.forced).length } : null,
  hit: r574m?.verdict === 'fusedAndForced',
};

const r572 = rows.filter((r) => r.unit.startsWith('unit-572deadrow'));
const P4 = {
  registered: 'all three unit-572 matrix rows -> fusedWithCapacity',
  measured: r572.map((r) => ({ armId: r.armId, verdict: r.verdict, beyond: r.pairs.map((p) => p.beyond) })),
  hit: r572.length === 3 && r572.every((r) => r.verdict === 'fusedWithCapacity'),
};

const r574d = findRow('unit-574p11swap', 'matrix-direction', 2);
const P5 = {
  registered: 'unit-574 matrix-direction C2p|C3p -> separableByRedSet',
  measured: r574d ? { verdict: r574d.verdict } : null,
  hit: r574d?.verdict === 'separableByRedSet',
};

const P6 = {
  registered: 'three synthesized fixtures land in their named branches, 3 of 3',
  measured: fixtures.map((f) => ({ name: f.name, expect: f.expect, measured: f.measured, hit: f.hit })),
  hit: fixtures.length === 3 && fixtures.every((f) => f.hit),
};

const P7 = {
  registered: 'armInEveryRedSet true for all 6 real findings (the selector control, graded alone)',
  measured: rows.map((r) => ({ unit: r.unit, matrix: r.matrix, armId: r.armId, armInEveryRedSet: r.armInEveryRedSet })),
  hit: rows.length === 6 && rows.every((r) => r.armInEveryRedSet),
};

const graded = { P1, P2, P3, P4, P5, P6, P7 };
const hits = Object.entries(graded).filter(([, v]) => v.hit).map(([k]) => k);
const misses = Object.entries(graded).filter(([, v]) => !v.hit).map(([k]) => k);

/* reported, not predicted: where the pair-level verdict and the capture-level check disagree */
const vocabDisagreement = rows
  .filter((r) => r.verdict === 'fusedAndForced' && r.captureVocabularySaysCapacity === true)
  .map((r) => ({ unit: r.unit, matrix: r.matrix, armId: r.armId, captureRedVocabulary: r.captureRedVocabulary, pairLevel: r.verdict }));

let gitStatus = null;
let hashesAfter = null;
try {
  hashesAfter = Object.fromEntries([IN, ...captureAbs].map((a) => [path.relative(REPO, path.resolve(a)), sha(a)]));
  gitStatus = execFileSync('git', ['status', '--short'], { cwd: REPO, encoding: 'utf8' }).trim();
} finally {
  const report = {
    unit: 'unit-578capacity-2026-12-06',
    leg: 'capacity',
    ranAt: new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false }),
    head: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: REPO, encoding: 'utf8' }).trim(),
    inputRead: path.relative(REPO, path.resolve(IN)),
    byVerdict: rows.reduce((a, r) => ((a[r.verdict] = (a[r.verdict] ?? 0) + 1), a), {}),
    priorByVerdict: rows.reduce((a, r) => ((a[r.priorVerdict] = (a[r.priorVerdict] ?? 0) + 1), a), {}),
    graded,
    reportedNotPredicted: {
      captureRedVocabulary: rows.map((r) => ({ unit: r.unit, matrix: r.matrix, vocab: r.captureRedVocabulary })),
      captureLevelCheckDisagreesWithPairLevel: vocabDisagreement,
    },
    rows,
    fixtures,
    summary: `${hits.length} of 7 as registered${misses.length ? ` · MISS ${misses.join(',')}` : ''}`,
    gate: {
      hashesBefore,
      hashesAfter,
      inputsUnmoved: JSON.stringify(hashesBefore) === JSON.stringify(hashesAfter),
      gitStatusShort: gitStatus,
    },
  };
  fs.writeFileSync(path.join(OUTDIR, 'capacity.json'), JSON.stringify(report, null, 1));
  console.log(report.summary);
  console.log('byVerdict      ', JSON.stringify(report.byVerdict));
  console.log('priorByVerdict ', JSON.stringify(report.priorByVerdict));
  for (const r of rows) {
    console.log(`${r.priorVerdict} -> ${r.verdict} :: ${r.unit} ${r.matrix} arm=${r.armId} cells=${r.cells.join('|')} vocab=${(r.captureRedVocabulary ?? []).join('|')}`);
  }
  for (const f of fixtures) console.log(`fixture ${f.name}: expect ${f.expect} measured ${f.measured} ${f.hit ? 'HIT' : 'MISS'}`);
  console.log('inputsUnmoved  ', report.gate.inputsUnmoved);
}
process.exit(misses.length === 0 ? 0 : 1);
