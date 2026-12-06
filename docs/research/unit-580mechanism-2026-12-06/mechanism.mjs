/**
 * unit-580 — were the fused cripples the same mechanism, or two?
 *
 * REGISTERED IN THIS DOCBLOCK AND COMMITTED BEFORE IT RAN. PREREG `b6eed4d6`,
 * alone in this directory before this file existed.
 *
 * Takes the item unit-578 §4.1/§6 declared against this seat: red-set
 * arithmetic cannot see forcedness by mechanism identity. So this keys on the
 * BYTES the cripples put on disk, not on the arms' response to them.
 *
 * Population (PREREG §2): the 8 de-duplicated `(unit, capture, cellX, cellY)`
 * pairs whose red sets unit-578 found equal. 1 `fusedWithCapacity`, 7
 * `fusedAndForced`.
 *
 * Key (PREREG §4): each cell's text is RECONSTRUCTED by re-evaluating the
 * construction its own driver used, then sha256-checked against that cell's own
 * published capture (P1, a refusal). A line-level LCS diff against the unit's
 * control yields signed line records keyed on CONTROL-SIDE positions, so records
 * are comparable across cells of one unit. The record set is split into
 * `productEdit` (routes/messages.ts, claude/client.ts) and `instrumentEdit`
 * (the arms file) — unit-574's `F-*` cells differ from their siblings in the
 * MEASURING INSTRUMENT, and folding that in would score a change of instrument
 * as a cripple. Verdict is computed on `productEdit` only:
 *   identicalProductEdit | nestedProductEdit | disjointFiles | overlappingNotNested
 *
 * Predictions, registered in PREREG §5:
 *   P1  fidelity control — every reconstruction matches its published hash, or exit 2
 *   P2  (572, C1, C5)        -> nestedProductEdit, C1 the strict subset
 *   P3  (573, C3p, CB)       -> disjointFiles
 *   P4  DISCRIMINATING: of 574's six pairs, exactly one `identicalProductEdit`
 *       ((C3p, F-C3p)), one `nestedProductEdit` ((C1, F-CB)), four `disjointFiles`
 *   P5  the pair labelled fusedWithCapacity is nested, and >= 3 of the seven
 *       labelled fusedAndForced are disjointFiles — the two keys are OPPOSED
 *   P6  four fixtures through the SAME verdictOf, all four branches reached
 *       (`overlappingNotNested` is predicted to have no real member)
 *   P7  selector's own control, GRADED ALONE: every pair's cells exist in the
 *       source capture and their red sets there really are equal
 *
 * NOT claimed (PREREG §6): `disjointFiles` is not mechanism independence;
 * `nestedProductEdit` is not a forcedness proof; only `identicalProductEdit`
 * licenses an inference, and in one direction only.
 *
 * Writes NO product file. Does not run vitest. Does not cripple the tree. Every
 * reconstruction is an in-memory string operation.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sha = (b) => createHash('sha256').update(b).digest('hex');
const shaStr = (s) => sha(Buffer.from(s, 'utf8'));
const now = () =>
  new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });
const die = (msg) => {
  console.error(`REFUSING: ${msg}`);
  process.exit(2);
};

/* ------------------------------------------------------------------ guard 1 */
const OUT_ARG = process.argv[2];
if (!OUT_ARG) die('usage: node mechanism.mjs <output-dir>');
const OUT = OUT_ARG.endsWith('/') ? OUT_ARG : OUT_ARG + '/';

/* ------------------------------------------------------------------ guard 2 */
if (existsSync(OUT)) die(`output directory ${OUT} already exists`);

/* ------------------------------------------------------------------ guard 3 */
const ROUTE = 'packages/server/src/routes/messages.ts';
const CLIENT = 'packages/server/src/claude/client.ts';
const ARMSF = 'packages/server/src/__tests__/unit570-delete-stops-the-turn.test.ts';
const PRODUCT_FILES = new Set([ROUTE, CLIENT]);

const REGISTERED_INPUT_SHA = {
  [ROUTE]: 'e921d4a07a9751bbec67aaac4ff3ac262aae33cd178152ef8dc5b2c773564f74',
  [CLIENT]: '4e4db99d4335efe91aefbe7b939dc0dc05975ee8900d02b2c6d132ee7a84ef1e',
  [ARMSF]: 'e28c8bd3ca582d331ce05dc58b52df4bee15a9697f2110c81d879d30764d5df9',
};

const routeSrc = readFileSync(ROOT + ROUTE, 'utf8');
const clientSrc = readFileSync(ROOT + CLIENT, 'utf8');
for (const [f, src] of [
  [ROUTE, routeSrc],
  [CLIENT, clientSrc],
]) {
  const got = shaStr(src);
  if (got !== REGISTERED_INPUT_SHA[f]) die(`${f} is ${got}, PREREG registered ${REGISTERED_INPUT_SHA[f]}`);
}

/**
 * The arms file HAS MOVED since unit-574 ran, so its registered bytes are found
 * by CONTENT-ADDRESSED SEARCH over the file's own git history — never typed, and
 * never taken from a commit id chosen by hand. PREREG §3.
 */
const armsHistory = execFileSync('git', ['log', '--format=%H', '--all', '--', ARMSF], {
  cwd: ROOT,
  encoding: 'utf8',
}).trim().split('\n').filter(Boolean);
let armsSwapped = null;
let armsFoundAt = null;
for (const c of armsHistory) {
  let t;
  try {
    t = execFileSync('git', ['show', `${c}:${ARMSF}`], {
      cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024,
    });
  } catch {
    continue;
  }
  if (shaStr(t) === REGISTERED_INPUT_SHA[ARMSF]) {
    armsSwapped = t;
    armsFoundAt = c;
    break;
  }
}
if (armsSwapped === null)
  die(
    `no commit in the ${armsHistory.length}-commit history of ${ARMSF} has sha256 ` +
      `${REGISTERED_INPUT_SHA[ARMSF]}; unit-574's registered arms bytes are unrecoverable`
  );

/* ------------------------------------------------------------------ guard 4 */
const PRECURE_COMMIT = '265fcef2';
let preCure;
try {
  preCure = execFileSync('git', ['show', `${PRECURE_COMMIT}:${CLIENT}`], {
    cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024,
  });
} catch (e) {
  die(`cannot read ${PRECURE_COMMIT}:${CLIENT} — ${e.message}`);
}

/* ------------------------------------------------------------------ guard 5 */
const U572 = 'unit-572deadrow-2026-12-05';
const U573 = 'unit-573p11reproof-2026-12-05';
const U574 = 'unit-574p11swap-2026-12-05';
const U578 = 'unit-578capacity-2026-12-06';

const readJson = (rel) => {
  const p = ROOT + 'docs/research/' + rel;
  if (!existsSync(p)) die(`capture ${rel} does not exist`);
  try {
    return JSON.parse(readFileSync(p, 'utf8'));
  } catch (e) {
    die(`capture ${rel} does not parse — ${e.message}`);
  }
};
const cap572 = readJson(`${U572}/captures/matrix.json`);
const cap573 = readJson(`${U573}/captures/matrix.json`);
const cap574 = readJson(`${U574}/captures/matrix.json`);
const cap578 = readJson(`${U578}/captures/capacity.json`);

/* ------------------------------------------------------------------ guard 6 */
/** De-duplicate unit-578's pairs by (unit, capture, x, y). PREREG §2 says 8. */
const pairs = [];
const seenPair = new Set();
for (const row of cap578.rows ?? []) {
  for (const [x, y] of row.equalRedSetPairs ?? []) {
    const k = `${row.unit}|${row.capture}|${x}|${y}`;
    if (seenPair.has(k)) continue;
    seenPair.add(k);
    pairs.push({ unit: row.unit, capture: row.capture, x, y, priorVerdict: row.verdict });
  }
}
if (pairs.length !== 8) die(`unit-578's capture yields ${pairs.length} de-duplicated pairs, PREREG §2 registered 8`);

/* ------------------------------------------------------------------ guard 8 */
/** Each unit's single-occurrence anchor checks, re-run here. PREREG §7.8. */
const count = (hay, needle) => hay.split(needle).length - 1;
const CURE_NL = '      if (!getMessage(assistantMessageId)) continue;\n';
const CURE_NONL = '      if (!getMessage(assistantMessageId)) continue;';
const ROUTE_ANCHOR = 'if (activeStreams.has(id)) {';
const L_STATUS = "    expect(getMessage(ids[3])!.status).toBe('complete');";
const L_CALL = "    expect(h.call, 'the round was cancelled — entity 4 never spoke').toBe(3);";

for (const [src, needle, label] of [
  [clientSrc, CURE_NL, `the cure line (with newline) in ${CLIENT}`],
  [routeSrc, ROUTE_ANCHOR, `the route anchor in ${ROUTE}`],
]) {
  if (count(src, needle) !== 1) die(`${label} occurs ${count(src, needle)} times, not once`);
}

/** unit-574's pre-swap arms bytes, DERIVED positionally from the swapped file. */
const armsLines = armsSwapped.split('\n');
const occ = (needle) => armsLines.reduce((n, l) => (l === needle ? n + 1 : n), 0);
for (const [needle, label] of [
  [L_STATUS, 'the status read'],
  [L_CALL, 'the h.call read'],
]) {
  if (occ(needle) !== 1) die(`${label} occurs ${occ(needle)} times as a whole line in the arms file, not once`);
}
const iStatus = armsLines.indexOf(L_STATUS);
const iCall = armsLines.indexOf(L_CALL);
if (!(iStatus < iCall)) die(`the recovered arms file is not in the swapped order (status ${iStatus}, call ${iCall})`);
const preLines = armsLines.slice();
preLines[iStatus] = L_CALL;
preLines[iCall] = L_STATUS;
const armsPreSwap = preLines.join('\n');
if (armsPreSwap === armsSwapped) die('the pre-swap reconstruction did not move the two lines');
if (cap574.preSwapSha && shaStr(armsPreSwap) !== cap574.preSwapSha)
  die(`pre-swap reconstruction is ${shaStr(armsPreSwap)}, unit-574 published ${cap574.preSwapSha}`);

/* ---------------------------------------------------- the reconstructions */
/**
 * Every cell of all three units, reconstructed by re-evaluating the construction
 * each unit's own driver used. `files` maps path -> text; a path absent from a
 * cell means that unit does not vary that file.
 */
const UNITS = {
  [U572]: {
    capture: 'matrix',
    control: 'C4',
    publishedSha: (c) => ({ [CLIENT]: cap572.states?.[c]?.onDiskSha }),
    redSet: (c) => cap572.states?.[c]?.arms?.red,
    cells: {
      C1: { [CLIENT]: clientSrc.replace(CURE_NL, '') },
      C2: { [CLIENT]: clientSrc.replace(CURE_NL, '      if (!getMessage(assistantMessageId)) break;\n') },
      C3: {
        [CLIENT]: clientSrc.replace(
          CURE_NL,
          "      if (getMessage(assistantMessageId)?.status !== 'streaming') continue;\n"
        ),
      },
      C4: { [CLIENT]: clientSrc },
      C5: { [CLIENT]: preCure },
    },
  },
  [U573]: {
    capture: 'matrix',
    control: 'U',
    publishedSha: (c) => cap573.states?.[c]?.onDisk ?? {},
    redSet: (c) => cap573.states?.[c]?.arms?.red,
    cells: {
      U: { [ROUTE]: routeSrc, [CLIENT]: clientSrc },
      C2p: { [ROUTE]: routeSrc.replace(ROUTE_ANCHOR, 'if (true) {'), [CLIENT]: clientSrc },
      C3p: {
        [ROUTE]: routeSrc.replace(ROUTE_ANCHOR, "if (getMessage(id)?.status === 'streaming') {"),
        [CLIENT]: clientSrc,
      },
      CB: {
        [ROUTE]: routeSrc,
        [CLIENT]: clientSrc.replace(CURE_NONL, '      if (!getMessage(assistantMessageId)) break;'),
      },
      CC: {
        [ROUTE]: routeSrc.replace(
          ROUTE_ANCHOR,
          `// unit-573 control: this line changes the file's bytes and nothing else.\n  ${ROUTE_ANCHOR}`
        ),
        [CLIENT]: clientSrc,
      },
    },
  },
  [U574]: {
    capture: 'matrix',
    control: 'U',
    publishedSha: (c) => cap574.states?.[c]?.appliedSha ?? {},
    redSet: (c) => cap574.states?.[c]?.red,
    cells: (() => {
      const CELLS = {
        U: { arms: 'post' },
        C2p: { arms: 'post', route: (s) => s.replace(ROUTE_ANCHOR, 'if (true) {') },
        C3p: {
          arms: 'post',
          route: (s) => s.replace(ROUTE_ANCHOR, "if (getMessage(id)?.status === 'streaming') {"),
        },
        'C-B': {
          arms: 'post',
          client: (s) => s.replace(CURE_NL, '      if (!getMessage(assistantMessageId)) break;\n'),
        },
        C1: { arms: 'post', client: (s) => s.replace(CURE_NL, '') },
        'C-C': {
          arms: 'post',
          route: (s) => s.replace(ROUTE_ANCHOR, `// unit-574 C-C: comment-only control.\n  ${ROUTE_ANCHOR}`),
        },
        'F-C3p': {
          arms: 'pre',
          route: (s) => s.replace(ROUTE_ANCHOR, "if (getMessage(id)?.status === 'streaming') {"),
        },
        'F-CB': {
          arms: 'pre',
          client: (s) => s.replace(CURE_NL, '      if (!getMessage(assistantMessageId)) break;\n'),
        },
      };
      const out = {};
      for (const [k, spec] of Object.entries(CELLS)) {
        out[k] = {
          [ROUTE]: spec.route ? spec.route(routeSrc) : routeSrc,
          [CLIENT]: spec.client ? spec.client(clientSrc) : clientSrc,
          [ARMSF]: spec.arms === 'pre' ? armsPreSwap : armsSwapped,
        };
      }
      return out;
    })(),
  },
};

/* ------------------------------------------------------------------ guard 7 */
for (const p of pairs) {
  const u = UNITS[p.unit];
  if (!u) die(`pair names unit ${p.unit}, which this driver does not reconstruct`);
  for (const c of [p.x, p.y]) if (!u.cells[c]) die(`cell ${c} named by a pair does not exist in ${p.unit}`);
}

/* ------------------------------------------------------- guard 9 == P1 */
/** The fidelity control. A hand-typed cripple would grade my typing. */
const fidelity = [];
for (const [unit, u] of Object.entries(UNITS)) {
  for (const [cell, files] of Object.entries(u.cells)) {
    const want = u.publishedSha(cell) ?? {};
    for (const [file, text] of Object.entries(files)) {
      const w = want[file];
      if (w === undefined) {
        fidelity.push({ unit, cell, file, published: null, got: shaStr(text), checked: false });
        continue;
      }
      const got = shaStr(text);
      if (got !== w)
        die(`FIDELITY: ${unit} cell ${cell} file ${file} reconstructs to ${got}, its own capture published ${w}`);
      fidelity.push({ unit, cell, file, published: w, got, checked: true });
    }
  }
}
const P1_checked = fidelity.filter((f) => f.checked).length;
const P1_unchecked = fidelity.filter((f) => !f.checked);

/* ------------------------------------------- all guards passed: first write */
mkdirSync(OUT, { recursive: true });

/* ------------------------------------------------------------ the line diff */
/** LCS line diff. Records are keyed on CONTROL-SIDE positions throughout. */
function lineRecords(file, controlText, cellText) {
  const a = controlText.split('\n');
  const b = cellText.split('\n');
  const n = a.length;
  const m = b.length;
  // DP table of LCS lengths.
  const dp = new Int32Array((n + 1) * (m + 1));
  const at = (i, j) => i * (m + 1) + j;
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[at(i, j)] =
        a[i] === b[j] ? dp[at(i + 1, j + 1)] + 1 : Math.max(dp[at(i + 1, j)], dp[at(i, j + 1)]);
  const recs = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      i++;
      j++;
    } else if (dp[at(i + 1, j)] >= dp[at(i, j + 1)]) {
      recs.push({ file, op: '-', u: i, text: a[i] });
      i++;
    } else {
      // Inserted line: anchored on the control-side position it precedes, so the
      // record is comparable across cells of the same unit.
      recs.push({ file, op: '+', u: i, text: b[j] });
      j++;
    }
  }
  while (i < n) recs.push({ file, op: '-', u: i, text: a[i++] });
  while (j < m) recs.push({ file, op: '+', u: n, text: b[j++] });
  return recs;
}
const keyOf = (r) => `${r.file}\u0000${r.op}\u0000${r.u}\u0000${r.text}`;

function editOf(unit, cell) {
  const u = UNITS[unit];
  const control = u.cells[u.control];
  const files = u.cells[cell];
  const product = new Set();
  const instrument = new Set();
  const productFiles = new Set();
  for (const [file, text] of Object.entries(files)) {
    if (text === control[file]) continue;
    for (const r of lineRecords(file, control[file], text)) {
      (PRODUCT_FILES.has(file) ? product : instrument).add(keyOf(r));
      if (PRODUCT_FILES.has(file)) productFiles.add(file);
    }
  }
  return { product, instrument, productFiles };
}

/* -------------------------------------------------------------- the verdict */
const isSubset = (s, t) => {
  for (const v of s) if (!t.has(v)) return false;
  return true;
};
const sameSet = (s, t) => s.size === t.size && isSubset(s, t);
const disjoint = (s, t) => {
  for (const v of s) if (t.has(v)) return false;
  return true;
};

/**
 * The ONLY place a verdict is assigned. The fixtures of P6 go through this
 * function unchanged; each branch is reached by its own literal, and
 * `overlappingNotNested` is the fall-through, which is why P6 exists.
 */
function verdictOf(ex, ey) {
  if (sameSet(ex.product, ey.product)) return 'identicalProductEdit';
  if (isSubset(ex.product, ey.product) || isSubset(ey.product, ex.product)) return 'nestedProductEdit';
  if (disjoint(ex.productFiles, ey.productFiles)) return 'disjointFiles';
  return 'overlappingNotNested';
}

/* ------------------------------------------------------------- P7, ALONE */
/**
 * The selector's own control. unit-578's pair list is an INPUT here; if it does
 * not reproduce against the captures it was derived from, every verdict is
 * unsafe. Graded on its own line, never conjoined with P2–P5.
 */
const p7Rows = [];
for (const p of pairs) {
  const u = UNITS[p.unit];
  const rx = u.redSet(p.x);
  const ry = u.redSet(p.y);
  const present = Array.isArray(rx) && Array.isArray(ry);
  p7Rows.push({
    pair: `${p.unit}|${p.x}|${p.y}`,
    redX: rx ?? null,
    redY: ry ?? null,
    bothPresent: present,
    equalInSourceCapture: present && JSON.stringify(rx) === JSON.stringify(ry),
  });
}
const P7 = p7Rows.every((r) => r.bothPresent && r.equalInSourceCapture);

/* ------------------------------------------------------------- the real rows */
const rows = pairs.map((p) => {
  const ex = editOf(p.unit, p.x);
  const ey = editOf(p.unit, p.y);
  const verdict = verdictOf(ex, ey);
  const subsetDir = sameSet(ex.product, ey.product)
    ? 'equal'
    : isSubset(ex.product, ey.product)
      ? `${p.x} subset of ${p.y}`
      : isSubset(ey.product, ex.product)
        ? `${p.y} subset of ${p.x}`
        : null;
  return {
    unit: p.unit,
    capture: p.capture,
    pair: [p.x, p.y],
    unit578Verdict: p.priorVerdict,
    verdict,
    subsetDirection: subsetDir,
    productEditSize: { [p.x]: ex.product.size, [p.y]: ey.product.size },
    productFiles: { [p.x]: [...ex.productFiles].sort(), [p.y]: [...ey.productFiles].sort() },
    instrumentEditSize: { [p.x]: ex.instrument.size, [p.y]: ey.instrument.size },
    instrumentDiffers: ex.instrument.size !== ey.instrument.size || !sameSet(ex.instrument, ey.instrument),
  };
});

/* ---------------------------------------------------------- P6, the fixtures */
/**
 * Synthesized edit sets, declared in PREREG §5, driven through the SAME
 * `verdictOf` the real pairs use. `overlappingNotNested` is predicted to have no
 * real member; without `F-OVERLAP` it would be an unfalsifiable fall-through
 * absorbing every future blindness in the three branches above it.
 */
const mk = (recs) => {
  const product = new Set();
  const productFiles = new Set();
  for (const r of recs) {
    product.add(keyOf(r));
    productFiles.add(r.file);
  }
  return { product, instrument: new Set(), productFiles };
};
const FIXTURES = [
  {
    id: 'F-IDENT',
    expect: 'identicalProductEdit',
    x: mk([{ file: CLIENT, op: '-', u: 10, text: 'a' }]),
    y: mk([{ file: CLIENT, op: '-', u: 10, text: 'a' }]),
  },
  {
    id: 'F-NEST',
    expect: 'nestedProductEdit',
    x: mk([{ file: CLIENT, op: '-', u: 10, text: 'a' }]),
    y: mk([
      { file: CLIENT, op: '-', u: 10, text: 'a' },
      { file: CLIENT, op: '+', u: 10, text: 'b' },
    ]),
  },
  {
    id: 'F-DISJOINT',
    expect: 'disjointFiles',
    x: mk([{ file: CLIENT, op: '-', u: 10, text: 'a' }]),
    y: mk([{ file: ROUTE, op: '-', u: 4, text: 'c' }]),
  },
  {
    id: 'F-OVERLAP',
    expect: 'overlappingNotNested',
    x: mk([{ file: CLIENT, op: '-', u: 10, text: 'a' }]),
    y: mk([{ file: CLIENT, op: '-', u: 20, text: 'd' }]),
  },
];
const fixtureRows = FIXTURES.map((f) => {
  const got = verdictOf(f.x, f.y);
  return { id: f.id, expect: f.expect, got, hit: got === f.expect };
});
const P6 = fixtureRows.every((r) => r.hit);
const branchesReached = [...new Set(fixtureRows.map((r) => r.got))].sort();

/* ------------------------------------------------------------- the gradings */
const find = (unit, x, y) => rows.find((r) => r.unit === unit && r.pair[0] === x && r.pair[1] === y);
const byVerdict = {};
for (const r of rows) byVerdict[r.verdict] = (byVerdict[r.verdict] ?? 0) + 1;

const r572 = find(U572, 'C1', 'C5');
const P2 = r572?.verdict === 'nestedProductEdit' && r572?.subsetDirection === 'C1 subset of C5';

const r573 = find(U573, 'C3p', 'CB');
const P3 = r573?.verdict === 'disjointFiles';

const rows574 = rows.filter((r) => r.unit === U574);
const ident574 = rows574.filter((r) => r.verdict === 'identicalProductEdit');
const nest574 = rows574.filter((r) => r.verdict === 'nestedProductEdit');
const disj574 = rows574.filter((r) => r.verdict === 'disjointFiles');
const P4 =
  rows574.length === 6 &&
  ident574.length === 1 &&
  ident574[0].pair.join('|') === 'C3p|F-C3p' &&
  nest574.length === 1 &&
  nest574[0].pair.join('|') === 'C1|F-CB' &&
  disj574.length === 4;

const capacityRows = rows.filter((r) => r.unit578Verdict === 'fusedWithCapacity');
const forcedRows = rows.filter((r) => r.unit578Verdict === 'fusedAndForced');
const forcedDisjoint = forcedRows.filter((r) => r.verdict === 'disjointFiles');
const P5 =
  capacityRows.length === 1 &&
  capacityRows[0].verdict === 'nestedProductEdit' &&
  forcedDisjoint.length >= 3;

const graded = { P1: true, P2, P3, P4, P5, P6, P7 };
const hits = Object.values(graded).filter(Boolean).length;

/* -------------------------------------------- reported, NOT predicted */
/**
 * Derived after the run and published as not-graded: the cross-tab of the two
 * keys, and the one pair whose mechanism forcedness unit-578 could only see as
 * scope-entailment.
 */
const crossTab = {};
for (const r of rows) {
  const k = `${r.unit578Verdict} -> ${r.verdict}`;
  crossTab[k] = (crossTab[k] ?? 0) + 1;
}
const forcedByMechanism = rows.filter((r) => r.verdict === 'identicalProductEdit');
const instrumentOnly = rows.filter((r) => r.verdict === 'identicalProductEdit' && r.instrumentDiffers);

const gitStatusShort = (() => {
  try {
    return execFileSync('git', ['status', '--short'], { cwd: ROOT, encoding: 'utf8' }).trim();
  } catch {
    return 'unreadable';
  }
})();
const gitDiffPackages = (() => {
  try {
    return execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], {
      cwd: ROOT, encoding: 'utf8',
    }).trim();
  } catch {
    return 'unreadable';
  }
})();

const capture = {
  unit: 'unit-580mechanism-2026-12-06',
  leg: 'mechanism identity behind unit-578\'s equal red sets',
  ranAt: now(),
  prereg: 'b6eed4d6',
  head: execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim(),
  inputs: {
    registeredSha: REGISTERED_INPUT_SHA,
    armsBytesFoundAt: armsFoundAt,
    armsHistoryLength: armsHistory.length,
    preCureCommit: PRECURE_COMMIT,
    preSwapSha: shaStr(armsPreSwap),
  },
  population: { pairs: pairs.length, units: [...new Set(pairs.map((p) => p.unit))] },
  fidelity: { filesChecked: P1_checked, unchecked: P1_unchecked },
  byVerdict,
  rows,
  fixtures: fixtureRows,
  branchesReached,
  p7Rows,
  graded,
  summary: `${hits} of 7 as registered`,
  reportedNotPredicted: {
    crossTab,
    forcedByMechanism: forcedByMechanism.map((r) => `${r.unit}|${r.pair.join('|')}`),
    instrumentOnlyDifference: instrumentOnly.map((r) => `${r.unit}|${r.pair.join('|')}`),
    unit578ForcedCount: forcedRows.length,
    unit578ForcedThatAreDisjointFiles: forcedDisjoint.length,
  },
  gate: {
    productFileWritten: false,
    vitestRun: false,
    gitStatusShort,
    gitDiffPackages,
    note: 'git status is read BEFORE mechanism.json is written in this same block — unit-578 §4.2, carried deliberately rather than silently reordered.',
  },
};

writeFileSync(OUT + 'mechanism.json', JSON.stringify(capture, null, 2) + '\n');

console.log(capture.summary);
console.log('byVerdict      ', JSON.stringify(byVerdict));
console.log('crossTab       ', JSON.stringify(crossTab));
console.log('graded         ', JSON.stringify(graded));
console.log('fidelity       ', `${P1_checked} file-hashes matched their own published capture, ${P1_unchecked.length} unchecked`);
console.log('branchesReached', JSON.stringify(branchesReached));
console.log('armsBytes      ', `recovered at ${armsFoundAt} by content-addressed search over ${armsHistory.length} commits`);
for (const r of rows)
  console.log(
    `  ${r.unit.slice(4, 7)} ${r.pair.join('|').padEnd(12)} ${r.unit578Verdict.padEnd(18)} -> ${r.verdict}` +
      (r.subsetDirection ? `  (${r.subsetDirection})` : '')
  );
