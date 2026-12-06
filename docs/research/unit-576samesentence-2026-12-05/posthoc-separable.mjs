/**
 * unit-576 POST-HOC — is a fused pair separable by its RED SET?
 *
 * WHY THIS EXISTS: P3, the registered negative control, MISSED. unit-574's post-split
 * `matrix-direction` still prints one label for cells `C2p` and `C3p` — both cripples of
 * `routes/messages.ts`, both of which cancel the round, so P11's cancellation claim is falsified
 * identically by each. That is a different class from the fusion the split cured (`C1`, a
 * `claude/client.ts` change, against `C3p`, a route change — two different propositions). The key
 * as registered cannot tell the two classes apart, so it OVER-REPORTS.
 *
 * The discriminator tested here: a matrix row carries more than its message. If the fused cells'
 * RED SETS differ, the matrix still says which cripple fired and only the sentence is ambiguous.
 * If they are equal, nothing in the matrix separates them.
 *
 * USAGE: node .../posthoc-separable.mjs <census.json> <output.json>
 *   Reads the census output; writes nowhere but the path given. Never overwrites.
 *
 * REGISTERED BEFORE THIS FILE RAN (this docblock is the registration; committed before the run):
 *   Q1  unit-574 `matrix`          C2p vs C3p  -> SEPARABLE (C2p carries P10, C3p does not)
 *   Q2  unit-574 `matrix-direction` C2p vs C3p -> SEPARABLE (same two cripples, same red sets)
 *   Q3  unit-572 `matrix`          C1 vs C5    -> NOT SEPARABLE, and by construction: my own
 *                                                 unit-572 driver registered and measured
 *                                                 `c5RedSetEqualsC1`, C5 being a whole-file
 *                                                 pre-cure revert of the same line C1 removes
 *   Q4  unit-573 `matrix`          C2p|C3p|CB  -> REPORTED, NOT PREDICTED. Theseus's unit; I have
 *                                                 not read its red sets and will not register a
 *                                                 prediction about a figure I would be reading for
 *                                                 the first time in the same breath
 *   Q5  any finding whose unit publishes no per-cell red set -> `redSetUnavailable`, claimed
 *                                                 neither separable nor fused
 *
 * Red-set extraction is generic on purpose: inside a capture's `states`-like container, a cell's
 * red set is the first property whose key matches /^red/i and whose value is an array of strings.
 * A capture that does not publish one gets Q5's bucket rather than a guess.
 *
 * ---------------------------------------------------------------------------------------------
 * ADDENDUM-CORRECTION, registered 2026-12-05 17:4x PST, after run 1 and BEFORE run 2, committed
 * before run 2 and writing to a NEW path (run 1's capture is never overwritten):
 *
 * Run 1 came back `3 of 4 · MISS Q3`, and the MISS is this reader, not the subject. The walk
 * above attributes a red array to the key of the object it sits IN. unit-574 publishes
 * `states.<cell>.red`, so the cell name is right there; unit-572 and unit-573 publish
 * `states.<cell>.arms.red`, one level deeper, so the walk attributed those red sets to the cell
 * name "arms" and all four of their findings fell into Q5's `redSetUnavailable` bucket. A reader
 * blind to one nesting depth reported four subjects as not publishing a figure they publish.
 *
 * REPAIR, cell-directed rather than shape-guessing: for each cell the finding already names, find
 * the object at any path whose LAST segment equals that cell name, then take the first /^red/i
 * array of strings at any depth inside it. Nothing is inferred about where cells live.
 *
 * Q1, Q2, Q3's and Q5's registered expectations are UNCHANGED — Q3's `fusedAtTheMatrixToo` for
 * C1-vs-C5 was registered before run 1 and is not edited; Q4 stays reported-not-predicted. The
 * run-1 capture and this file's run-1 bytes stay in the repo as the record of the blindness.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const [CENSUS, OUT] = process.argv.slice(2);
if (!CENSUS || !OUT) {
  console.error('usage: posthoc-separable.mjs <census.json> <output.json>');
  process.exit(2);
}
if (fs.existsSync(OUT)) {
  console.error(`refusing to boot: ${OUT} exists`);
  process.exit(2);
}

const census = JSON.parse(fs.readFileSync(CENSUS, 'utf8'));

/** first /^red/i array of strings at any depth inside a node */
function redInside(node) {
  if (!node || typeof node !== 'object' || Array.isArray(node)) return null;
  for (const [k, v] of Object.entries(node)) {
    if (/^red/i.test(k) && Array.isArray(v) && v.every((x) => typeof x === 'string')) return v;
  }
  for (const v of Object.values(node)) {
    const hit = redInside(v);
    if (hit) return hit;
  }
  return null;
}

/**
 * cell-directed extraction (see ADDENDUM-CORRECTION in the docblock): the object whose path's last
 * segment is the cell name, then the first red array at any depth inside it.
 */
function redSetsOf(captureAbs, cells) {
  let doc;
  try {
    doc = JSON.parse(fs.readFileSync(captureAbs, 'utf8'));
  } catch {
    return null;
  }
  const found = {};
  const walk = (node, lastSeg) => {
    if (!node || typeof node !== 'object' || Array.isArray(node)) return;
    if (cells.includes(lastSeg) && !(lastSeg in found)) {
      const red = redInside(node);
      if (red) found[lastSeg] = red;
    }
    for (const [k, v] of Object.entries(node)) walk(v, k);
  };
  walk(doc, null);
  return Object.keys(found).length ? found : null;
}

const rows = [];
for (const f of census.k3Flags.filter((x) => x.finding)) {
  const dir = path.join(REPO, 'docs/research', f.unit, 'captures');
  const capture = f.matrix ? path.join(dir, `${f.matrix}.json`) : null;
  const cells = f.cells;
  const red = capture && fs.existsSync(capture) ? redSetsOf(capture, cells) : null;
  const perCell = {};
  let available = red !== null;
  for (const c of cells) {
    if (red && c in red) perCell[c] = red[c];
    else available = false;
  }
  let verdict = 'redSetUnavailable';
  const equalPairs = [];
  if (available) {
    verdict = 'separableByRedSet';
    for (let a = 0; a < cells.length; a++) {
      for (let b = a + 1; b < cells.length; b++) {
        const A = [...perCell[cells[a]]].sort().join(',');
        const B = [...perCell[cells[b]]].sort().join(',');
        if (A === B) {
          equalPairs.push([cells[a], cells[b]]);
          verdict = 'fusedAtTheMatrixToo';
        }
      }
    }
  }
  rows.push({
    unit: f.unit,
    matrix: f.matrix,
    arm: f.title.split(' > ').pop(),
    label: f.label,
    cells,
    redSetSource: capture ? path.relative(REPO, capture) : null,
    redSets: perCell,
    equalRedSetPairs: equalPairs,
    verdict,
  });
}

const find = (unit, matrix, cells) =>
  rows.find(
    (r) =>
      r.unit.startsWith(unit) &&
      r.matrix === matrix &&
      cells.every((c) => r.cells.includes(c)) &&
      r.cells.length === cells.length,
  );

const q1 = find('unit-574p11swap', 'matrix', ['C1', 'C2p', 'C3p', 'F-C3p', 'F-CB']);
const q1pair = q1
  ? {
      c2pVsC3pEqual: JSON.stringify([...(q1.redSets.C2p ?? [])].sort()) === JSON.stringify([...(q1.redSets.C3p ?? [])].sort()),
      redSets: q1.redSets,
    }
  : null;
const Q1 = {
  registered: 'unit-574 matrix: C2p vs C3p SEPARABLE',
  measured: q1pair,
  hit: q1pair ? q1pair.c2pVsC3pEqual === false : false,
};

const q2 = find('unit-574p11swap', 'matrix-direction', ['C2p', 'C3p']);
const Q2 = {
  registered: 'unit-574 matrix-direction: C2p vs C3p SEPARABLE',
  measured: q2 ? { verdict: q2.verdict, redSets: q2.redSets } : null,
  hit: q2 ? q2.verdict === 'separableByRedSet' : false,
};

const q3rows = rows.filter((r) => r.unit.startsWith('unit-572deadrow') && r.cells.includes('C5'));
const Q3 = {
  registered: 'unit-572 matrix: every finding pairing C1 with C5 is fusedAtTheMatrixToo',
  measured: q3rows.map((r) => ({ arm: r.arm, verdict: r.verdict, equal: r.equalRedSetPairs })),
  hit: q3rows.length > 0 && q3rows.every((r) => r.equalRedSetPairs.some((p) => p.includes('C5') && p.includes('C1'))),
};

const q4 = find('unit-573p11reproof', 'matrix', ['C2p', 'C3p', 'CB']);
const Q4 = {
  registered: 'REPORTED, NOT PREDICTED — Theseus unit-573',
  measured: q4 ? { verdict: q4.verdict, redSets: q4.redSets, equal: q4.equalRedSetPairs } : null,
  hit: null,
};

const Q5 = {
  registered: 'findings with no published per-cell red set are bucketed, not guessed',
  measured: rows.filter((r) => r.verdict === 'redSetUnavailable').map((r) => ({ unit: r.unit, matrix: r.matrix, arm: r.arm })),
  hit: true,
};

const graded = { Q1, Q2, Q3, Q5 };
const hits = Object.entries(graded).filter(([, v]) => v.hit).map(([k]) => k);
const misses = Object.entries(graded).filter(([, v]) => !v.hit).map(([k]) => k);

const report = {
  unit: 'unit-576samesentence-2026-12-05',
  leg: 'posthoc-separable',
  ranAt: new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false }),
  censusRead: path.relative(REPO, path.resolve(CENSUS)),
  findings: rows.length,
  byVerdict: rows.reduce((a, r) => ((a[r.verdict] = (a[r.verdict] ?? 0) + 1), a), {}),
  graded,
  Q4,
  rows,
  summary: `${hits.length} of 4 graded as registered${misses.length ? ` · MISS ${misses.join(',')}` : ''} · Q4 reported not predicted`,
  gitStatusShort: execFileSync('git', ['status', '--short'], { cwd: REPO, encoding: 'utf8' }).trim(),
};

fs.writeFileSync(path.resolve(OUT), JSON.stringify(report, null, 1));
console.log(report.summary);
console.log('byVerdict', JSON.stringify(report.byVerdict));
for (const r of rows) console.log(`${r.verdict} :: ${r.unit} ${r.matrix} ${r.arm.slice(0, 40)} :: ${r.cells.join('|')}`);
process.exit(misses.length === 0 ? 0 : 1);
