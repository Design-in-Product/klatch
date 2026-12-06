/**
 * unit-581suffix — driver. REGISTERED IN THIS DOCBLOCK AND COMMITTED BEFORE IT RAN.
 *
 * Question (PREREG §1): is my declared `// Object.is equality` defect reachable, and by
 * which route? A pair the key calls DE-FUSED whose texts are separated by nothing but
 * vitest's hint.
 *
 * What this drives, in order:
 *
 *   P1  fidelity, and a REFUSAL. unit-577's own first-failure parser and its
 *       `fusedByMessage` comparison, SLICED out of `grid.mjs` (sha256 registered in
 *       PREREG §2), run over unit-577's twelve published `cell-*.out` recordings:
 *       8 of 8 published message strings byte-for-byte, 4 of 4 published verdicts.
 *       Any mismatch is exit 2 naming cell/wanted/got, with EVERYTHING below unmeasured.
 *   P2  the hint is a function of the matcher: present on exactly {P1,P3,P7}, absent on
 *       exactly {P2,P4,P9,P10}. P5/P6/P8 reported either way (PREREG §4).
 *   P3  the route I NAMED does not reach it: `suffixOnlyPairs == 0` over assertion arms.
 *   P4  the route I did NOT name does: (P3,P10) is a suffix-only pair. Discriminating.
 *   P5  the repair is inert on the population that exists: unit-577's four verdicts
 *       recomputed under the stripped key are {N:true,A:false,B:true,AB:false}.
 *   P6  the detector has a known positive in BOTH directions, so P3's zero is not
 *       vacuous: planted strings differing only in the hint, through the same functions.
 *
 * NOT graded, and that is a choice on the record (PREREG §6): `fusedRaw ⇒ fusedStripped`
 * is entailed by the strip being one function applied to both sides.
 *
 * Boot discipline, each from a named prior finding:
 *   - output dir is `argv[2]` and this driver REFUSES if it already exists (unit-577 §6);
 *   - `mkdirSync` sits BELOW every guard, so a refused run leaves no directory behind
 *     (my own unit-577 finding (3) against myself);
 *   - the instrument is a SLICE with a once-only anchor and its own published sha256,
 *     never a retype (unit-579 §3);
 *   - unit-577 is READ-ONLY: nothing under its directory is written, moved or re-run.
 *
 * ONE ADDITION TO PREREG §4, declared rather than slipped in: the fixture run needs its
 * own vitest config (`fixture-vitest.config.mjs`, committed beside the fixture). A bare
 * `--root <scratch>` run does not boot, because the repo's root config defines `projects`
 * and vitest resolves those relative to the new root. Found by probe before this file
 * existed; the error text goes in RESULTS §0.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, copyFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const UNIT = 'docs/research/unit-581suffix-2026-12-06/';
const U577 = 'docs/research/unit-577defused-2026-12-05/';

const sha = (b) => createHash('sha256').update(b).digest('hex');
const now = () => new Date().toISOString();
const die = (m) => {
  console.error(`REFUSING: ${m}`);
  process.exit(2);
};

const outArg = process.argv[2];
if (!outArg) die('output directory must be argv[2] (PREREG §4, unit-577 §6)');
const OUT = (outArg.endsWith('/') ? outArg : outArg + '/');
if (existsSync(OUT)) die(`${OUT} already exists — a re-run must not overwrite a published capture`);

// ── PREREG §2: the subject's bytes, by hash, before anything is sliced out of them ─────
const REGISTERED = {
  gridMjs: 'fc44c5f615ce5edd6ea1b4e04b68d4b5ee043984bc2b3140c7d736166ee56bf9',
  gridJson: 'aba35d8f298b07f1cb4be06bdfcd364deb0380b051f4a5e26a638f42e6e52feb',
  fused: { N: true, A: false, B: true, AB: false },
  hintPresent: ['P1', 'P3', 'P7'],
  hintAbsent: ['P2', 'P4', 'P9', 'P10'],
  unregisteredArms: ['P5', 'P6', 'P8'],
};

const gridSrc = readFileSync(ROOT + U577 + 'grid.mjs', 'utf8');
const gridJsonRaw = readFileSync(ROOT + U577 + 'captures-grid/grid.json', 'utf8');
if (sha(gridSrc) !== REGISTERED.gridMjs) die(`grid.mjs sha256 is ${sha(gridSrc)}, registered ${REGISTERED.gridMjs}`);
if (sha(gridJsonRaw) !== REGISTERED.gridJson) die(`grid.json sha256 is ${sha(gridJsonRaw)}, registered ${REGISTERED.gridJson}`);
const published = JSON.parse(gridJsonRaw);

// ── The slice. PREREG §3. ──────────────────────────────────────────────────────────────
const count = (h, n) => h.split(n).length - 1;
const PARSER_ANCHOR = "  const clean = out.replace(/\\u001b\\[[0-9;]*m/g, '');";
const PARSER_TAIL = '    failures.push({ arm: m[1], assertion, pinned });';
if (count(gridSrc, PARSER_ANCHOR) !== 1) die(`parser start anchor occurs ${count(gridSrc, PARSER_ANCHOR)} times, not once`);
if (count(gridSrc, PARSER_TAIL) !== 1) die(`parser tail anchor occurs ${count(gridSrc, PARSER_TAIL)} times, not once`);
const i0 = gridSrc.indexOf(PARSER_ANCHOR);
const iPush = gridSrc.indexOf(PARSER_TAIL);
const iEnd = gridSrc.indexOf('\n  }', iPush);
if (iEnd < 0) die('could not find the loop close after the parser tail anchor');
const parserSlice = gridSrc.slice(i0, iEnd + '\n  }'.length);
if (!parserSlice.startsWith(PARSER_ANCHOR)) die('slice does not start at the anchor');
if (!parserSlice.trimEnd().endsWith('}')) die('slice does not end on a close brace');
for (const forbidden of ['writeFileSync', 'OUT', 'spawnSync', 'execFileSync', 'readFileSync']) {
  if (parserSlice.includes(forbidden)) die(`slice reaches \`${forbidden}\` — it must be a pure function of a string`);
}
for (const required of ['AssertionError', 'const failures = []', 'matchAll']) {
  if (!parserSlice.includes(required)) die(`slice is missing \`${required}\` — wrong span`);
}

const FUSED_ANCHOR = '      fusedByMessage: a !== null && b !== null && a === b,';
if (count(gridSrc, FUSED_ANCHOR) !== 1) die(`fusedByMessage anchor occurs ${count(gridSrc, FUSED_ANCHOR)} times, not once`);
const fusedExpr = FUSED_ANCHOR.trim().replace(/^fusedByMessage:\s*/, '').replace(/,$/, '');

/* eslint-disable no-new-func */
const parse = new Function(
  'out',
  parserSlice + '\n  return { red: [...new Set(red)].sort(), green: [...new Set(green)].sort(), failures };'
);
const fusedRaw = new Function('a', 'b', `return (${fusedExpr});`);
/* eslint-enable no-new-func */

// PREREG §5 — the strip, in the narrow registered form and nothing more general.
const HINT = ' // Object.is equality';
const strip = (t) => (typeof t === 'string' ? t.replace(/\s*\/\/ Object\.is equality$/, '') : t);
const fusedStripped = (a, b) => fusedRaw(strip(a), strip(b));

const results = {
  unit: 'unit-581suffix',
  prereg: '3d28dfec',
  startedAt: now(),
  slice: {
    parserBytes: Buffer.byteLength(parserSlice),
    parserLines: parserSlice.split('\n').length,
    parserSha256: sha(parserSlice),
    fusedExpr,
    anchorsOccurOnce: true,
  },
  fusedExprSource: `${U577}grid.mjs:${gridSrc.slice(0, gridSrc.indexOf(FUSED_ANCHOR)).split('\n').length}`,
};

// ── P1 — fidelity over unit-577's twelve published recordings, as a refusal ────────────
const cellFiles = readdirSync(ROOT + U577 + 'captures-grid').filter((f) => f.startsWith('cell-') && f.endsWith('.out')).sort();
const reparsed = {};
for (const f of cellFiles) {
  const label = f.replace(/^cell-/, '').replace(/\.out$/, '');
  const got = parse(readFileSync(ROOT + U577 + 'captures-grid/' + f, 'utf8'));
  reparsed[label] = {
    red: got.red,
    p11Assertion: got.failures.find((x) => x.arm === 'P11')?.assertion ?? null,
    armsSeen: got.failures.map((x) => x.arm),
  };
}
const p1 = { strings: [], verdicts: [], redSets: [] };
for (const v of ['N', 'A', 'B', 'AB']) {
  for (const [state, field] of [['C3p', 'c3pMessage'], ['CB', 'cbMessage']]) {
    const label = `${v}-${state}`;
    const wanted = published.fusionByVariant[v][field];
    const got = reparsed[label]?.p11Assertion ?? null;
    p1.strings.push({ label, ok: wanted === got, wanted, got });
    if (wanted !== got) die(`P1 message mismatch at ${label}\n  wanted: ${JSON.stringify(wanted)}\n  got:    ${JSON.stringify(got)}`);
  }
  const wantedVerdict = published.fusionByVariant[v].fusedByMessage;
  const gotVerdict = fusedRaw(reparsed[`${v}-C3p`].p11Assertion, reparsed[`${v}-CB`].p11Assertion);
  p1.verdicts.push({ variant: v, ok: wantedVerdict === gotVerdict, wanted: wantedVerdict, got: gotVerdict });
  if (wantedVerdict !== gotVerdict) die(`P1 verdict mismatch at ${v}: wanted ${wantedVerdict}, got ${gotVerdict}`);
}
// Reported, NOT predicted: the same slice's red-set reader over all twelve cells.
for (const label of Object.keys(reparsed).sort()) {
  const wanted = published.cells[label]?.arms.red ?? null;
  p1.redSets.push({ label, wanted, got: reparsed[label].red, equal: JSON.stringify(wanted) === JSON.stringify(reparsed[label].red) });
}
results.p1 = {
  cellFilesRead: cellFiles.length,
  stringsChecked: p1.strings.length,
  stringsOk: p1.strings.every((x) => x.ok),
  verdictsOk: p1.verdicts.every((x) => x.ok),
  verdicts: p1.verdicts,
  redSetsEqualCount: p1.redSets.filter((x) => x.equal).length,
  redSets: p1.redSets,
  strings: p1.strings,
};
console.log(`P1  files=${cellFiles.length} strings=${p1.strings.length}/8 ok verdicts=${JSON.stringify(p1.verdicts.map((x) => [x.variant, x.got]))} redSetsEqual=${results.p1.redSetsEqualCount}/${p1.redSets.length}`);

// ── The fixture: committed bytes, copied to scratch, both hashed in ONE read ───────────
const SCRATCH_REL = UNIT + 'scratch/';
const SCRATCH = ROOT + SCRATCH_REL;
mkdirSync(SCRATCH, { recursive: true }); // gitignored by `docs/research/unit-*/scratch/`
// Both instruments are COMMITTED under this unit and copied here; each hashed on both
// paths in ONE read, before either runs. The config is an addition to PREREG §4 and is
// declared as one in its own docblock and in RESULTS §0.
const COPIED = ['fixture-matchers.spec.mjs', 'fixture-vitest.config.mjs'];
const fixtureHashes = {};
for (const f of COPIED) {
  copyFileSync(ROOT + UNIT + f, SCRATCH + f);
  fixtureHashes[f] = { committed: sha(readFileSync(ROOT + UNIT + f)), scratch: sha(readFileSync(SCRATCH + f)) };
  if (fixtureHashes[f].committed !== fixtureHashes[f].scratch) die(`${f} copy is not byte-identical to the committed bytes`);
}
results.fixture = { hashes: fixtureHashes, identical: true, runRoot: SCRATCH_REL };

mkdirSync(OUT, { recursive: true }); // BELOW every guard — unit-577 finding (3)

const vitestVersion = spawnSync('npx', ['vitest', '--version'], { cwd: ROOT, encoding: 'utf8' }).stdout?.trim() ?? null;
const r = spawnSync('npx', ['vitest', 'run', '--root', SCRATCH_REL, '--config', 'fixture-vitest.config.mjs'], {
  cwd: ROOT,
  encoding: 'utf8',
  timeout: 180000,
});
const fixtureOut = `${r.stdout ?? ''}${r.stderr ?? ''}`;
writeFileSync(`${OUT}fixture.out`, fixtureOut);
const fx = parse(fixtureOut);
results.vitestVersion = vitestVersion;
results.fixtureRun = { status: r.status, red: fx.red, green: fx.green, armsSeen: fx.failures.map((f) => f.arm) };

const ARMS = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10'];
const text = {};
for (const a of ARMS) text[a] = fx.failures.find((f) => f.arm === a)?.assertion ?? null;
results.armText = text;
const missing = ARMS.filter((a) => text[a] === null);
results.armsMissing = missing;
for (const a of ARMS) console.log(`  ${a.padEnd(4)} ${JSON.stringify(text[a])}`);

// ── P2 — the hint is a function of the matcher ─────────────────────────────────────────
const hasHint = {};
const otherHints = {};
for (const a of ARMS) {
  hasHint[a] = typeof text[a] === 'string' ? text[a].endsWith(HINT) : null;
  const m = typeof text[a] === 'string' ? text[a].match(/\s(\/\/\s.*)$/) : null;
  if (m && m[1] !== HINT.trim()) otherHints[a] = m[1];
}
results.hasHint = hasHint;
results.otherHints = otherHints; // PREREG §5/§7.4 — reported as a declared limit, never folded in
results.p2 = {
  presentAsRegistered: REGISTERED.hintPresent.every((a) => hasHint[a] === true),
  absentAsRegistered: REGISTERED.hintAbsent.every((a) => hasHint[a] === false),
  unregistered: Object.fromEntries(REGISTERED.unregisteredArms.map((a) => [a, hasHint[a]])),
};
results.p2.hit = results.p2.presentAsRegistered && results.p2.absentAsRegistered;

// ── P3 / P4 — suffix-only pairs, computed over every unordered pair ────────────────────
const pairs = [];
for (let i = 0; i < ARMS.length; i++) {
  for (let j = i + 1; j < ARMS.length; j++) {
    const [a, b] = [ARMS[i], ARMS[j]];
    if (text[a] === null || text[b] === null) continue;
    const raw = fusedRaw(text[a], text[b]);
    const strippedEq = fusedStripped(text[a], text[b]);
    if (!raw && strippedEq) pairs.push([a, b]);
  }
}
const THROWN = 'P10';
results.suffixOnlyPairs = pairs;
results.p3 = {
  assertionOnlyPairs: pairs.filter(([a, b]) => a !== THROWN && b !== THROWN),
};
results.p3.count = results.p3.assertionOnlyPairs.length;
results.p3.hit = results.p3.count === 0;
results.p4 = {
  p3VsP10Raw: fusedRaw(text.P3, text.P10),
  p3VsP10Stripped: fusedStripped(text.P3, text.P10),
};
results.p4.hit = results.p4.p3VsP10Raw === false && results.p4.p3VsP10Stripped === true;
results.p4.everySuffixOnlyPairInvolvesTheThrow = pairs.length > 0 && pairs.every(([a, b]) => a === THROWN || b === THROWN);

// ── P5 — the strip is inert on the population that exists ──────────────────────────────
const strippedVerdicts = {};
for (const v of ['N', 'A', 'B', 'AB']) {
  strippedVerdicts[v] = fusedStripped(reparsed[`${v}-C3p`].p11Assertion, reparsed[`${v}-CB`].p11Assertion);
}
results.p5 = {
  strippedVerdicts,
  publishedVerdicts: REGISTERED.fused,
  hit: ['N', 'A', 'B', 'AB'].every((v) => strippedVerdicts[v] === REGISTERED.fused[v]),
};

// ── P6 — the detector's known positive, both directions ────────────────────────────────
const PLANT_A = 'S: expected 2 to be 3 // Object.is equality';
const PLANT_B = 'S: expected 2 to be 3';
results.p6 = {
  differingOnlyByHint: { raw: fusedRaw(PLANT_A, PLANT_B), stripped: fusedStripped(PLANT_A, PLANT_B) },
  bothWithoutHint: { raw: fusedRaw(PLANT_B, PLANT_B), stripped: fusedStripped(PLANT_B, PLANT_B) },
  differentSentences: { raw: fusedRaw(PLANT_A, 'T: expected 2 to be 3 // Object.is equality'), stripped: fusedStripped(PLANT_A, 'T: expected 2 to be 3 // Object.is equality') },
};
results.p6.hit =
  results.p6.differingOnlyByHint.raw === false &&
  results.p6.differingOnlyByHint.stripped === true &&
  results.p6.bothWithoutHint.raw === true &&
  results.p6.differentSentences.stripped === false;

// ── Gate ───────────────────────────────────────────────────────────────────────────────
try {
  results.gitDiffPackages = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], { cwd: ROOT, encoding: 'utf8' }).trim();
} catch (e) {
  results.gitDiffPackages = `git diff failed: ${e.message}`;
}
results.u577Untouched = (() => {
  try {
    return execFileSync('git', ['status', '--short', '--', U577], { cwd: ROOT, encoding: 'utf8' }).trim();
  } catch (e) {
    return `git status failed: ${e.message}`;
  }
})();
results.finishedAt = now();

const verdict = { P1: results.p1.stringsOk && results.p1.verdictsOk, P2: results.p2.hit, P3: results.p3.hit, P4: results.p4.hit, P5: results.p5.hit, P6: results.p6.hit };
results.verdict = verdict;
results.registeredHit = Object.values(verdict).filter(Boolean).length;
writeFileSync(`${OUT}suffix-reach.json`, JSON.stringify(results, null, 2));

console.log('');
console.log(`hasHint          ${JSON.stringify(hasHint)}`);
console.log(`otherHints       ${JSON.stringify(otherHints)}`);
console.log(`suffixOnlyPairs  ${JSON.stringify(pairs)}`);
console.log(`P3 assertionOnly ${JSON.stringify(results.p3.assertionOnlyPairs)} count=${results.p3.count}`);
console.log(`P4 (P3,P10)      raw=${results.p4.p3VsP10Raw} stripped=${results.p4.p3VsP10Stripped}`);
console.log(`P5 stripped      ${JSON.stringify(strippedVerdicts)} published=${JSON.stringify(REGISTERED.fused)}`);
console.log(`P6 plant         ${JSON.stringify(results.p6)}`);
console.log(`gitDiffPackages  ${JSON.stringify(results.gitDiffPackages)}`);
console.log(`VERDICT ${JSON.stringify(verdict)}  ${results.registeredHit} of 6`);
