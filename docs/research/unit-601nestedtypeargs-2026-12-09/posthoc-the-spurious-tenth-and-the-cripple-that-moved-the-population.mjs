/**
 * unit-601nestedtypeargs — post-hoc.
 *
 * Committed BEFORE it runs, with run 1's captures already committed and never reopened.
 *
 * Run 1: CELLS 7/8 (`K8` registered wrong, run as registered) · CONTROLS 48/50 · PREDICTIONS 8/11
 * (`P3`, `P7`, `P8` refuted, all three mine). Four things in it are not yet explained, and three of
 * them are defects in this unit's own instruments rather than in the subject:
 *
 * `PH1` — **unit-599's published 10 is 9 plus one spurious match.** `regex \ balanced` is
 *   `probe-round276-…:12242`. Name the mechanism by reading the bytes at that offset. If the key
 *   over-matches, the published nested figure is an upper bound and the real class is 9.
 *
 * `PH2` — **the five aborted spans.** `typeArgSpan` returned not-ok five times. Each is a
 *   construction the census could not classify, so each is a potential unseen class member. Name
 *   them and say which.
 *
 * `PH3` — **`C3b`'s 133 is an artefact and `C7` is the only reason anyone knows.** The destruction
 *   cripple substitutes a never-matching pattern into `S1`, which is the `setTailIndices`
 *   EXCLUSION walk — so nothing is excluded and the population goes 141 -> 226. The mover walk is
 *   index-aligned, so the 133 compares index i of a 141-array against index i of a 226-array.
 *   Re-drive the cripple's movement keyed on `path:off` IDENTITY and report the real figure, plus
 *   the arithmetic of the population change.
 *
 * `PH4` — **the one reachable member, read off its own source.** `probe-round303-…` declares
 *   `importTargets` at :535 and compares `.size` at :570. Read both lines, confirm the direction,
 *   and settle whether the moved row enters `unit-521`'s false-green hazard column
 *   (`MAP-BOUND` and `INVARIANCE`) or not. A moved row is not a bought hazard.
 *
 * `PH5` — **`K8` registered wrong.** `a.size > 0` is `EMPTY`, not `CHANGE`, under the subject's own
 *   `direction()`. Derive the correct expectation from the subject's branch literals rather than
 *   re-guessing it, and state what the cell does and does not now establish.
 *
 * No brace character literal appears below, no bound identifier is interpolated into any pattern,
 * and every graded leg states ONE direction rather than a disjunction over both outcomes — my own
 * 12-09 WORK carryable, which `PH1` was drafted in violation of and then rewritten.
 */

import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const HERE = 'docs/research/unit-601nestedtypeargs-2026-12-09';
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const SHA = sh('git rev-parse --short=12 HEAD').trim();
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const occ = (hay, needle) => hay.split(needle).length - 1;

const LEGS = [];
const leg = (id, ok, detail) => { LEGS.push({ id, ok, detail }); console.log(`  ${ok ? 'ok  ' : 'BAD '} ${id}  ${detail}`); };

const RUN1 = JSON.parse(readFileSync(`${ROOT}${HERE}/captures/run.json`, 'utf8'));

// ─── rebuild the instrument from the driver's own bytes ─────────────────────────────────────────

const DRIVER = readFileSync(`${ROOT}${HERE}/drive.mjs`, 'utf8');
const sliceOut = (startAnchor, endAnchor) => {
  for (const a of [startAnchor, endAnchor]) {
    const n = occ(DRIVER, a);
    if (n !== 1) throw new Error(`driver anchor occurs ${n} times, not once: ${a}`);
  }
  const s = DRIVER.indexOf(startAnchor);
  const e = DRIVER.indexOf(endAnchor);
  if (e <= s) throw new Error('driver anchors out of order');
  return DRIVER.slice(s, e);
};
const READER_SRC = sliceOut('function typeArgSpan(code, newIdx)', '// ─── C8:');
// eslint-disable-next-line no-new-func
const READER = new Function(`${READER_SRC}\nreturn { typeArgSpan, mechanismOf };`)();
leg('PH0  the reader under test is the driver\'s own bytes, sliced not retyped',
  typeof READER.typeArgSpan === 'function' && typeof READER.mechanismOf === 'function',
  `${READER_SRC.length} B sliced from drive.mjs`);

const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const frozenText = readFileSync(`${ROOT}${FROZEN}`, 'utf8');
const CODE_EXT = /\.(mjs|mts|js|ts|cjs)$/;
const tracked = sh('git ls-files').split('\n').filter(Boolean);
const CORPUS = tracked.filter((p) => CODE_EXT.test(p) && (p.startsWith('scripts/') || p.startsWith('docs/research/')));
const read = (p) => { try { return readFileSync(`${ROOT}${p}`, 'utf8'); } catch { return null; } };
leg('PH0  corpus re-derived here matches run 1', CORPUS.length === RUN1.corpus,
  `${CORPUS.length} vs run1 ${RUN1.corpus}`);

// ─── PH1: the spurious tenth ────────────────────────────────────────────────────────────────────

console.log('\n─── PH1  unit-599\'s key over-matches: name the mechanism ───');
const [spurPath, spurOffStr] = RUN1.regexNotBalanced[0].split(/:(?=\d+$)/);
const spurOff = Number(spurOffStr);
const spurRaw = read(spurPath);
const spurCode = stripSource(spurRaw, true);
const window = spurCode.slice(spurOff, spurOff + 220);
console.log(`  site: ${spurPath}:${spurOff}  (line ${spurCode.slice(0, spurOff).split('\n').length})`);
console.log(`  220 stripped chars from the match offset, whole:`);
console.log(`    ${JSON.stringify(window)}`);
const spanHere = READER.typeArgSpan(spurCode, spurOff);
console.log(`  typeArgSpan at that offset: ${JSON.stringify(spanHere)}`);
/**
 * One directional claim, not a disjunction over both outcomes: the key's OWN matched text runs
 * PAST the construction's closing `>`, which is the only way it can reach a `<` that is not inside
 * this construction's type-argument list.
 */
const keyMatch = /new\s+Map\s*<[^(]*</.exec(spurCode.slice(spurOff));
console.log(`  unit-599's key matched, whole: ${JSON.stringify(keyMatch === null ? null : keyMatch[0])}`);
leg("PH1.1  the key's own matched text crosses the construction's closing `>`",
  keyMatch !== null && keyMatch[0].includes('>'),
  keyMatch === null ? 'key does not match here' : `${keyMatch[0].length} chars, contains '>' ${keyMatch[0].includes('>')}`);
const CLASS_MECHS = ['NESTED', 'FNTYPE', 'OTHER'];
const spurMech = spanHere.ok ? READER.mechanismOf(spanHere.ta) : `ABORTED:${spanHere.why}`;
leg('PH1.2  the balanced scanner puts that offset OUTSIDE the class',
  !CLASS_MECHS.includes(spurMech), `mechanism here = ${spurMech}`);
leg('PH1.3  so the published 10 is an UPPER BOUND and the class is 9',
  RUN1.p1Hits === 10 && RUN1.mechTally.Map.NESTED === 9,
  `unit-599 key ${RUN1.p1Hits} · balanced NESTED ${RUN1.mechTally.Map.NESTED} · over-count ${RUN1.p1Hits - RUN1.mechTally.Map.NESTED}`);

// ─── PH2: the five aborted spans, named ─────────────────────────────────────────────────────────

console.log('\n─── PH2  the five aborted spans ───');
const aborted = [];
for (const p of CORPUS) {
  const raw = read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  for (const m of code.matchAll(/new\s+(?:Set|Map)\s*(?=<|\()/g)) {
    const r = READER.typeArgSpan(code, m.index);
    if (!r.ok) {
      const line = code.slice(0, m.index).split('\n').length;
      aborted.push({ path: p, line, off: m.index, why: r.why, text: code.slice(m.index, m.index + 90) });
    }
  }
}
for (const a of aborted) {
  console.log(`  ${a.path}:${a.line}  why=${a.why}`);
  console.log(`      ${JSON.stringify(a.text)}`);
}
leg('PH2.1  the aborted count reproduces run 1', aborted.length === RUN1.unbalanced,
  `${aborted.length} vs run1 ${RUN1.unbalanced}`);
const abortedKinds = {};
for (const a of aborted) abortedKinds[a.why] = (abortedKinds[a.why] || 0) + 1;
console.log(`  by reason: ${JSON.stringify(abortedKinds)}`);
/**
 * An aborted span is a construction the census could not classify. The question that matters is
 * whether any of them is a `new Map<`/`new Set<` with a real type-argument list — i.e. a possible
 * unseen class member — or whether they are all heads with no `<` at all.
 */
const abortedWithAngle = aborted.filter((a) => /^new\s+(?:Set|Map)\s*</.test(a.text));
for (const a of abortedWithAngle) console.log(`  OPENS A LIST: ${a.path}:${a.line}  ${JSON.stringify(a.text)}`);
leg('PH2.2  no aborted span opens a type-argument list, so none can hide a class member',
  abortedWithAngle.length === 0,
  `${abortedWithAngle.length} of ${aborted.length} aborted spans open a '<'`);

// ─── PH3: the cripple's real movement, keyed on identity ────────────────────────────────────────

console.log('\n─── PH3  C3b: the 133 is an artefact of an index-aligned walk ───');
const SLICE_START = "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];";
const SLICE_END = '// ─── Arm B ';
const SLICED = frozenText.slice(frozenText.indexOf(SLICE_START), frozenText.indexOf(SLICE_END));
const G = RUN1.locators.G;
const NEVER = { set: 'new\\s+Set\\s*<\\s{99}>\\s*\\(', map: 'new\\s+Map\\s*<\\s{99}>\\s*\\(' };
const I1_FROM = '  return { path, line, cls, dir, op, n, guard, bindLine, receiver: t, whole };';
const I1_TO = '  return { path, line, cls, dir, op, n, guard, bindLine, receiver: t, whole, off: m.index };';
const sixSubs = (setSrc, mapSrc) => [
  [`  let i = 0;
  while ((i = code.indexOf(NEEDLE, i)) !== -1) {
    const open = i + NEEDLE.length - 1;`,
    `  const LOC = new RegExp(${JSON.stringify(setSrc)}, 'g');
  let i = 0;
  let _m;
  while ((LOC.lastIndex = i), (_m = LOC.exec(code)) !== null) {
    i = _m.index;
    const open = _m.index + _m[0].length - 1;`],
  ["const isDirectSetTail = /^new\\s+Set\\s*\\([\\s\\S]*\\)$/.test(t);",
    `const isDirectSetTail = new RegExp(${JSON.stringify(`^${setSrc}[\\s\\S]*\\)$`)}).test(t);`],
  ['rec.sawParen && t.includes(NEEDLE)', `rec.sawParen && new RegExp(${JSON.stringify(setSrc)}).test(t)`],
  ['b.rhs.includes(NEEDLE)', `new RegExp(${JSON.stringify(setSrc)}).test(b.rhs)`],
  ["rec.sawParen && t.includes('new Map(')", `rec.sawParen && new RegExp(${JSON.stringify(mapSrc)}).test(t)`],
  ["b.rhs.includes('new Map(')", `new RegExp(${JSON.stringify(mapSrc)}).test(b.rhs)`],
];
const build = (setSrc, mapSrc, label) => {
  let t = SLICED;
  for (const [from, to] of [[I1_FROM, I1_TO], ...sixSubs(setSrc, mapSrc)]) {
    const n = occ(t, from);
    if (n !== 1) throw new Error(`${label}: anchor occurs ${n} times, not once`);
    t = t.replace(from, to);
  }
  // eslint-disable-next-line no-new-func
  const f = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
    `${t}\nreturn { armA, corpus };`);
  return f(stripSource, parenSpanEnd, sh, readFileSync, ROOT);
};
const ARM_G = build(G.set, G.map, 'G').armA(CORPUS);
const ARM_C3B = build(NEVER.set, NEVER.map, 'C3B').armA(CORPUS);
console.log(`  G population ${ARM_G.sites.length} · exclusions ${ARM_G.excludedDirectTails}`);
console.log(`  C3B population ${ARM_C3B.sites.length} · exclusions ${ARM_C3B.excludedDirectTails}`);
leg('PH3.1  the cripple RESTORES the excluded direct tails, which is why the population grows',
  ARM_C3B.sites.length === ARM_G.sites.length + ARM_G.excludedDirectTails
  && ARM_C3B.excludedDirectTails === 0,
  `${ARM_G.sites.length} + ${ARM_G.excludedDirectTails} = ${ARM_C3B.sites.length}, cripple exclusions ${ARM_C3B.excludedDirectTails}`);
leg('PH3.2  so run 1\'s index-aligned 133 compared non-corresponding sites',
  RUN1.movers.G_TO_C3B === 133 && ARM_G.sites.length !== ARM_C3B.sites.length,
  `run1 reported ${RUN1.movers.G_TO_C3B} movers between arrays of ${ARM_G.sites.length} and ${ARM_C3B.sites.length}`);

const byKey = (sites) => {
  const m = new Map();
  for (const s of sites) m.set(`${s.path}:${s.off}`, s);
  return m;
};
const gMap = byKey(ARM_G.sites);
const cMap = byKey(ARM_C3B.sites);
const realMovers = [];
for (const [k, g] of gMap) {
  const c = cMap.get(k);
  if (c === undefined) { realMovers.push({ k, from: `${g.cls}/${g.dir}`, to: 'ABSENT' }); continue; }
  if (c.cls !== g.cls || c.dir !== g.dir) realMovers.push({ k, from: `${g.cls}/${g.dir}`, to: `${c.cls}/${c.dir}` });
}
const onlyInCripple = [...cMap.keys()].filter((k) => !gMap.has(k));
console.log(`  identity-keyed: ${realMovers.length} of G's ${gMap.size} sites move · ${onlyInCripple.length} sites exist only under the cripple`);
const movedFrom = {};
for (const m of realMovers) movedFrom[m.from.split('/')[0]] = (movedFrom[m.from.split('/')[0]] || 0) + 1;
console.log(`  moved out of: ${JSON.stringify(movedFrom)}`);
const KEYED = ['MAP-BOUND', 'SET-BOUND', 'MAP-EXPR', 'SET-EXPR'];
const gKeyed = [...gMap.values()].filter((s) => KEYED.includes(s.cls)).map((s) => `${s.path}:${s.off}`);
const movedKeys = new Set(realMovers.map((m) => m.k));
leg('PH3.3  the DESTRUCTION direction is confirmed: every keyed member of G moves out under the cripple',
  gKeyed.every((k) => movedKeys.has(k)),
  `G keyed ${gKeyed.length} · of those moved ${gKeyed.filter((k) => movedKeys.has(k)).length}`);
leg('PH3.4  and the cripple ALSO changes the population, which no registered control predicted',
  onlyInCripple.length === ARM_G.excludedDirectTails,
  `${onlyInCripple.length} direct-tail sites re-admitted, equal to G's ${ARM_G.excludedDirectTails} exclusions`);

// ─── PH4: the one reachable member, off its own source ──────────────────────────────────────────

console.log('\n─── PH4  the one member the nested cure buys ───');
const mover = RUN1.movers.G_TO_N[0];
const mRaw = read(mover.path);
const mLines = mRaw.split('\n');
const decl = RUN1.classMembers.filter((c) => c.sizeReads > 0)[0];
console.log(`  declaration  ${decl.path}:${decl.line}`);
console.log(`      ${JSON.stringify(mLines[decl.line - 1])}`);
console.log(`  comparison   ${mover.path}:${mover.line}`);
console.log(`      ${JSON.stringify(mLines[mover.line - 1])}`);
console.log(`  movement     ${mover.from} -> ${mover.to}`);
leg('PH4.1  declaration and comparison are in the same file', decl.path === mover.path,
  `${decl.path}`);
leg('PH4.2  the declaration is a NESTED type argument', decl.mech === 'NESTED', `ta=${JSON.stringify(decl.ta)}`);
leg('PH4.3  the moved row lands MAP-BOUND', mover.to.startsWith('MAP-BOUND'), mover.to);
const movedDir = mover.to.split('/')[1];
leg('PH4.4  and its DIRECTION is not INVARIANCE, so unit-521\'s false-green hazard column stays empty',
  movedDir !== 'INVARIANCE', `direction ${movedDir} — the hazard is (MAP-BOUND and INVARIANCE)`);
leg('PH4.5  a moved row is not a bought hazard: the cure\'s hazard purchase is 0',
  RUN1.movers.G_TO_N.filter((m) => m.to === 'MAP-BOUND/INVARIANCE').length === 0,
  '0 of 1 movers enter the hazard column');

// ─── PH5: K8's correct expectation, derived from the subject's branch literals ──────────────────

console.log('\n─── PH5  K8 registered wrong: derive, do not re-guess ───');
/**
 * Run 0 of this post-hoc crashed here: the anchor was `function direction(` and the subject
 * declares it as a `const` arrow, so `indexOf` returned -1 and `slice(-1, …)` produced a fragment
 * that evaluated without defining the name. First failure text is committed at
 * `captures/posthoc-run0-crash.txt`, before this fix. Both anchors are now asserted unique, which
 * is what a -1 from `indexOf` should always have been made to say out loud.
 */
const DIR_START = '// ─── direction tables';
const DIR_END = "const NEEDLE = 'new Set(';";
for (const a of [DIR_START, DIR_END]) {
  const n = occ(frozenText, a);
  if (n !== 1) throw new Error(`PH5: frozen anchor occurs ${n} times, not once: ${a}`);
}
const dirStart = frozenText.indexOf(DIR_START);
const dirEnd = frozenText.indexOf(DIR_END, dirStart);
const dirSrc = frozenText.slice(dirStart, dirEnd);
console.log(dirSrc.split('\n').map((l) => `      ${l}`).join('\n'));
const verdicts = [...new Set([...dirSrc.matchAll(/'([A-Z-]+)'/g)].map((m) => m[1]))];
leg('PH5.1  the subject\'s own verdict literals, read off its branches', verdicts.length > 0,
  JSON.stringify(verdicts));
// eslint-disable-next-line no-new-func
const direction = new Function(`${dirSrc}\nreturn direction;`)();
const k8 = direction('>', 0);
leg('PH5.2  `.size > 0` is EMPTY under the subject\'s own function, not CHANGE',
  k8 === 'EMPTY', `direction('>', 0) === ${JSON.stringify(k8)}`);
leg('PH5.3  so K8 still establishes what it was for — the cure does not touch direction',
  RUN1.cells.find((c) => c.name.startsWith('K8')).got.N.split('/')[1]
  === RUN1.cells.find((c) => c.name.startsWith('K8')).got.PUB.split('/')[1],
  `PUB ${RUN1.cells.find((c) => c.name.startsWith('K8')).got.PUB} · N ${RUN1.cells.find((c) => c.name.startsWith('K8')).got.N}`);

// ─── report ─────────────────────────────────────────────────────────────────────────────────────

const okCount = LEGS.filter((l) => l.ok).length;
console.log(`\nsha ${SHA}  clock ${CLOCK}`);
console.log(`POSTHOC ${okCount}/${LEGS.length} legs ok`);
writeFileSync(`${ROOT}${HERE}/captures/posthoc.json`, `${JSON.stringify({
  sha: SHA, clock: CLOCK, legs: LEGS,
  spurious: { key: RUN1.regexNotBalanced[0], window, span: spanHere },
  aborted, abortedKinds,
  cripple: {
    gPopulation: ARM_G.sites.length, gExclusions: ARM_G.excludedDirectTails,
    cripplePopulation: ARM_C3B.sites.length, crippleExclusions: ARM_C3B.excludedDirectTails,
    indexAlignedReported: RUN1.movers.G_TO_C3B,
    identityKeyedMovers: realMovers.length, onlyInCripple: onlyInCripple.length, movedFrom,
  },
  member: { decl, mover, directionOfMover: movedDir },
  k8: { verdicts, derived: k8 },
}, null, 2)}\n`);
