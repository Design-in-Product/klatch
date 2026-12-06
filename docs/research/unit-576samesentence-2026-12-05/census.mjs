/**
 * unit-576 — do two cells of one matrix print the same sentence?
 *
 * Read-only census over this repo's own published capture files. No product file is touched, no
 * cripple is applied, nothing is restored. Drives PREREG.md §3's six predictions with
 * PREREG-CORRECTION.md's K1 cell rule.
 *
 * USAGE:  node docs/research/unit-576samesentence-2026-12-05/census.mjs <output.json>
 *
 * The output path is REQUIRED and is taken as an argument. This is deliberate and is the answer to
 * Theseus's 12-05 15:01 memo §3, which is a finding against my own earlier drivers: they write
 * their JSON beside themselves, so a second seat re-running one in place to check a figure
 * OVERWRITES the published capture it was checking. A driver that may ever be re-run by another
 * seat must write where that seat tells it to.
 *
 * It refuses to boot if the path it is handed already exists, for the same reason.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const RESEARCH = path.join(REPO, 'docs/research');
const OUT = process.argv[2];

if (!OUT) {
  console.error('refusing to boot: output path is required as argv[2]');
  process.exit(2);
}
if (fs.existsSync(OUT)) {
  console.error(`refusing to boot: ${OUT} already exists — this driver never overwrites a capture`);
  process.exit(2);
}

const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const ANSI = /\u001b\[[0-9;]*m/g;
const strip = (s) => s.replace(ANSI, '');

/** PREREG §1: the author-written sentence, with vitest's own rendering removed. */
const LABEL_SPLIT = ': expected ';
function labelOf(message) {
  const i = message.indexOf(LABEL_SPLIT);
  return i === -1 ? message.trim() : message.slice(0, i).trim();
}

// ---------------------------------------------------------------- population

const units = fs
  .readdirSync(RESEARCH, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

const population = []; // { unit, dir, file, abs, rel, ext }
for (const unit of units) {
  const capdir = path.join(RESEARCH, unit, 'captures');
  if (!fs.existsSync(capdir)) continue;
  for (const file of fs.readdirSync(capdir).sort()) {
    const ext = path.extname(file);
    if (ext !== '.json' && ext !== '.out') continue;
    const abs = path.join(capdir, file);
    if (!fs.statSync(abs).isFile()) continue;
    population.push({ unit, dir: capdir, file, abs, rel: path.relative(REPO, abs), ext });
  }
}

const hashBefore = {};
for (const p of population) hashBefore[p.rel] = sha(fs.readFileSync(p.abs));

// ------------------------------------------------------------------------ K1

const k1Unreadable = [];
const k1NoMessages = [];
const k1Flags = [];
let k1LeafTotal = 0;

for (const p of population.filter((x) => x.ext === '.json')) {
  let doc;
  try {
    doc = JSON.parse(fs.readFileSync(p.abs, 'utf8'));
  } catch {
    k1Unreadable.push(p.rel);
    continue;
  }

  /** every string leaf containing "expected ", with its full path */
  const leaves = [];
  const walk = (node, segs) => {
    if (typeof node === 'string') {
      if (node.includes('expected ')) leaves.push({ segs, value: node });
      return;
    }
    if (Array.isArray(node)) node.forEach((v, i) => walk(v, [...segs, String(i)]));
    else if (node && typeof node === 'object') {
      for (const [k, v] of Object.entries(node)) walk(v, [...segs, k]);
    }
  };
  walk(doc, []);
  k1LeafTotal += leaves.length;
  if (leaves.length === 0) {
    k1NoMessages.push(p.rel);
    continue;
  }

  // PREREG-CORRECTION: pairwise, same length, exactly one differing position, equal labels.
  for (let a = 0; a < leaves.length; a++) {
    for (let b = a + 1; b < leaves.length; b++) {
      const A = leaves[a];
      const B = leaves[b];
      if (A.segs.length !== B.segs.length) continue;
      const diffs = [];
      for (let i = 0; i < A.segs.length; i++) if (A.segs[i] !== B.segs[i]) diffs.push(i);
      if (diffs.length !== 1) continue;
      const labelA = labelOf(A.value);
      const labelB = labelOf(B.value);
      if (labelA !== labelB) continue;
      const i = diffs[0];
      k1Flags.push({
        unit: p.unit,
        capture: p.rel,
        armTemplate: A.segs.map((s, j) => (j === i ? '*' : s)).join('.'),
        cells: [A.segs[i], B.segs[i]],
        label: labelA,
        messagesIdentical: A.value === B.value,
        messages: [A.value, B.value],
      });
    }
  }
}

// ------------------------------------------------------------------------ K3

/** matrix attribution: longest same-directory json stem S with file starting "S-" */
function attribute(p) {
  const stems = population
    .filter((x) => x.dir === p.dir && x.ext === '.json')
    .map((x) => path.basename(x.file, '.json'));
  const base = path.basename(p.file, '.out');
  let best = null;
  for (const s of stems) if (base.startsWith(s + '-') && (!best || s.length > best.length)) best = s;
  return best === null
    ? { matrix: null, cell: base }
    : { matrix: best, cell: base.slice(best.length + 1) };
}

/** ( FAIL <title> ) immediately followed by ( <Name>Error: <message> ) */
function failures(text) {
  const lines = text.split('\n').map(strip);
  const out = [];
  for (let i = 0; i < lines.length - 1; i++) {
    const f = /^ FAIL {2}(.+)$/.exec(lines[i]);
    if (!f) continue;
    const e = /^([A-Za-z]*Error): (.*)$/.exec(lines[i + 1]);
    if (!e) continue;
    out.push({ title: f[1].trim(), error: e[1], message: e[2].trim() });
  }
  return out;
}

const k3Cells = []; // { unit, matrix, cell, capture, title, label, message }
const k3NoFailures = [];
for (const p of population.filter((x) => x.ext === '.out')) {
  const fails = failures(fs.readFileSync(p.abs, 'utf8'));
  if (fails.length === 0) {
    k3NoFailures.push(p.rel);
    continue;
  }
  const { matrix, cell } = attribute(p);
  for (const f of fails) {
    k3Cells.push({
      unit: p.unit,
      matrix,
      cell,
      capture: p.rel,
      title: f.title,
      error: f.error,
      label: labelOf(f.message),
      message: f.message,
    });
  }
}

const BY_DESIGN = (cell) => /(^|-)F-/.test(cell) || /run[0-9]/.test(cell);

const k3Groups = new Map();
for (const c of k3Cells) {
  const k = JSON.stringify([c.unit, c.matrix, c.title, c.label]);
  if (!k3Groups.has(k)) k3Groups.set(k, []);
  k3Groups.get(k).push(c);
}

const k3Flags = [];
for (const [k, members] of k3Groups) {
  const [unit, matrix, title, label] = JSON.parse(k);
  const cells = [...new Set(members.map((m) => m.cell))].sort();
  if (cells.length < 2) continue;
  const byDesign = cells.filter(BY_DESIGN);
  const substantive = cells.filter((c) => !BY_DESIGN(c));
  k3Flags.push({
    unit,
    matrix,
    matrixAttributed: matrix !== null,
    title,
    label,
    cells,
    byDesignCells: byDesign,
    substantiveCells: substantive,
    finding: substantive.length >= 2,
    messagesIdentical: new Set(members.map((m) => m.message)).size === 1,
    distinctMessages: [...new Set(members.map((m) => m.message))],
    captures: [...new Set(members.map((m) => m.capture))].sort(),
  });
}

// ------------------------------------------------------- registered predictions

const u574 = 'unit-574p11swap-2026-12-05';

const p1Hits = k3Flags.filter(
  (f) => f.unit === u574 && f.matrix === 'matrix' && /P11/.test(f.title) && f.finding,
);
const p1Cells = [...new Set(p1Hits.flatMap((f) => f.substantiveCells))].sort();
const P1 = {
  prediction: 'KP, K3: unit-574 matrix flags P11 across >=3 substantive cells incl C1 and C3p',
  expectation: 'FLAG',
  cells: p1Cells,
  flagged: p1Hits.length > 0,
  atLeastThree: p1Cells.length >= 3,
  includesC1AndC3p: p1Cells.includes('C1') && p1Cells.includes('C3p'),
};
P1.hit = P1.flagged && P1.atLeastThree && P1.includesC1AndC3p;

const p2Hits = k1Flags.filter((f) => f.capture.endsWith(`${u574}/captures/matrix.json`));
const p2Cells = [...new Set(p2Hits.flatMap((f) => f.cells))].sort();
const P2 = {
  prediction: 'KP, K1: 574 matrix.json flags at label grain, >=2 cells incl C1 and C3p',
  expectation: 'FLAG',
  cells: p2Cells,
  flagged: p2Hits.length > 0,
  includesC1AndC3p: p2Cells.includes('C1') && p2Cells.includes('C3p'),
};
P2.hit = P2.flagged && P2.includesC1AndC3p;

const p3K1 = k1Flags.filter((f) => f.capture.endsWith(`${u574}/captures/matrix-direction.json`));
const p3K3 = k3Flags.filter(
  (f) => f.unit === u574 && f.matrix === 'matrix-direction' && /P11/.test(f.title) && f.finding,
);
const P3 = {
  prediction: 'CONTROL: 574 post-split artefacts do NOT flag P11 at label grain',
  expectation: 'NO FLAG',
  k1Flags: p3K1.length,
  k3Flags: p3K3.length,
  k1FlagDetail: p3K1,
  k3FlagDetail: p3K3,
};
P3.hit = p3K1.length === 0 && p3K3.length === 0;

const otherUnits = [...new Set(k3Flags.filter((f) => f.finding && f.unit !== u574).map((f) => f.unit))].sort();
const P4 = {
  prediction: 'CENSUS: >=1 unit other than 574 flags under K3 after by-design pairs are set aside',
  expectation: '>=1 other unit',
  otherUnits,
  count: otherUnits.length,
};
P4.hit = otherUnits.length >= 1;

const k1Units = [...new Set(k1Flags.map((f) => f.unit))].sort();
const k3FindingUnits = [...new Set(k3Flags.filter((f) => f.finding).map((f) => f.unit))].sort();
const k1Only = k1Units.filter((u) => !k3FindingUnits.includes(u));
const P5 = {
  prediction: 'KEY AGREEMENT: every unit K1 flags is also flagged by K3',
  expectation: 'true',
  k1Units,
  k3FindingUnits,
  flaggedByK1NotK3: k1Only,
};
P5.hit = k1Only.length === 0;

const hashAfter = {};
for (const p of population) hashAfter[p.rel] = sha(fs.readFileSync(p.abs));
const moved = population.map((p) => p.rel).filter((r) => hashBefore[r] !== hashAfter[r]);
const gitStatus = execFileSync('git', ['status', '--short'], { cwd: REPO, encoding: 'utf8' }).trim();
const modifiedTracked = gitStatus
  .split('\n')
  .filter((l) => l && !l.startsWith('??'))
  .map((l) => l.trim());
const P6 = {
  prediction: 'NO-OVERWRITE: one file written, the one given as argv[2]; population byte-identical',
  expectation: 'populationUnchanged: true',
  populationFiles: population.length,
  movedFiles: moved,
  gitStatusShort: gitStatus,
  modifiedTracked,
};
P6.hit = moved.length === 0 && modifiedTracked.length === 0;

const predictions = { P1, P2, P3, P4, P5, P6 };
const hits = Object.entries(predictions).filter(([, v]) => v.hit).map(([k]) => k);
const misses = Object.entries(predictions).filter(([, v]) => !v.hit).map(([k]) => k);

const report = {
  unit: 'unit-576samesentence-2026-12-05',
  ranAt: new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false }),
  head: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: REPO, encoding: 'utf8' }).trim(),
  outputPath: path.relative(REPO, path.resolve(OUT)),
  census: {
    unitsWithCaptures: [...new Set(population.map((p) => p.unit))].length,
    populationFiles: population.length,
    jsonCaptures: population.filter((p) => p.ext === '.json').length,
    outCaptures: population.filter((p) => p.ext === '.out').length,
    k1MessageLeaves: k1LeafTotal,
    k1JsonWithNoMessageText: k1NoMessages.length,
    k1Unparseable: k1Unreadable,
    k3OutWithNoParsedFailure: k3NoFailures.length,
    k3CellFailureRows: k3Cells.length,
    k3OutUnattributedToAMatrix: [...new Set(k3Cells.filter((c) => c.matrix === null).map((c) => c.capture))].length,
  },
  predictions,
  summary: `${hits.length} of 6 as registered — HIT ${hits.join(',')}${misses.length ? ` · MISS ${misses.join(',')}` : ''}`,
  k1Flags,
  k3Flags: k3Flags.sort((a, b) => (a.unit + a.matrix + a.title).localeCompare(b.unit + b.matrix + b.title)),
  notFlaggedIsNotClean: {
    k1JsonWithNoMessageText: k1NoMessages,
    k3OutWithNoParsedFailure: k3NoFailures.length,
  },
};

fs.mkdirSync(path.dirname(path.resolve(OUT)), { recursive: true });
fs.writeFileSync(path.resolve(OUT), JSON.stringify(report, null, 1));
console.log(report.summary);
console.log(
  `census: ${report.census.populationFiles} capture files · K1 flags ${k1Flags.length} · K3 flags ${k3Flags.length} (findings ${k3Flags.filter((f) => f.finding).length})`,
);
for (const [k, v] of Object.entries(predictions)) console.log(`${v.hit ? 'HIT ' : 'MISS'} ${k}`);
process.exit(misses.length === 0 ? 0 : 1);
