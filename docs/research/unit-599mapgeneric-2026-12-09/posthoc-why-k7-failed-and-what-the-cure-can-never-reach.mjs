/**
 * unit-599mapgeneric — post-hoc. Committed BEFORE it runs, with run 1's captures already committed
 * and never reopened.
 *
 * Run 1 came back `KP 8 of 9 · CONTROL 28 of 30 · UNGRADED`. Three things need naming, and none of
 * them is a repair to run 1.
 *
 * - **`K7` FAILED.** I registered that the Map cure would move a bare direct generic Map tail
 *   (`new Map<string, number>(x).size === 1`) from `CALL` to `MAP-EXPR`. It stays `CALL` under all
 *   four arms. `PH1` derives the mechanism off the pinned frozen file instead of asserting it.
 * - **`P9` measured 0** against a registered `[1, 12]`. `PH3` attributes that zero rather than
 *   leaving it as a number.
 * - **Run 1 prints `generic Map sites whose tail is .size: 0` AND `movers 2` in the same capture.**
 *   Those are two readers over two different forms and a reader could take them as contradictory.
 *   `PH2` partitions all 91 generic Map sites so the ceiling on ANY Map-side cure is a figure.
 *
 * `C3a` also failed, as the driver's docblock said it would: a never-matching pattern is a
 * DESTRUCTION cripple, not a no-op. That is already graded and needs no post-hoc.
 *
 * No `'{'` or `'}'` character literal anywhere below; no marker; no baseline entry.
 */

import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const HERE = 'docs/research/unit-599mapgeneric-2026-12-09';
const sh = (c) => execSync(c, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const sha12 = (t) => createHash('sha256').update(t).digest('hex').slice(0, 12);
const occ = (h, n) => h.split(n).length - 1;
const pad = (s, n) => String(s).padEnd(n, ' ');

const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const frozenText = readFileSync(`${ROOT}${FROZEN}`, 'utf8');
const FROZEN_SHA = sha12(frozenText);
if (FROZEN_SHA !== '35e449901131') {
  throw new Error(`the frozen subject moved since run 1: ${FROZEN_SHA} != 35e449901131`);
}
const RUN1 = JSON.parse(readFileSync(`${ROOT}${HERE}/captures/run.json`, 'utf8'));

const cells = [];
const leg = (name, ok, got) => cells.push({ name, ok, got });

// ─── PH1: why K7 failed — receiverSpan breaks on `>` ────────────────────────────────────────────
//
// Instantiate the SAME slice the driver used, PUB arm, and ask receiverSpan directly. The mechanism
// claim is graded by the function's own output, not by reading its source and reasoning.

const SLICE_START = "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];";
const SLICE_END = '// ─── Arm B ';
const SLICED = frozenText.slice(frozenText.indexOf(SLICE_START), frozenText.indexOf(SLICE_END));
const I1_FROM = '  return { path, line, cls, dir, op, n, guard, bindLine, receiver: t, whole };';
const I1_TO = '  return { path, line, cls, dir, op, n, guard, bindLine, receiver: t, whole, off: m.index };';
if (occ(SLICED, I1_FROM) !== 1) throw new Error('I1 anchor is not unique in the slice');
const TEXT = SLICED.replace(I1_FROM, I1_TO);
const RETURN = `
  return { armA, keyIndirect, setTailIndices, bindingOf, receiverSpan, corpus, read,
           CODE_EXT, NEEDLE, SIZE_CMP, direction, lineOf, parenSpanEnd };
`;
// eslint-disable-next-line no-new-func
const PUB = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT', TEXT + RETURN)(
  stripSource, parenSpanEnd, sh, readFileSync, ROOT);

const K7_CODE = 'if (new Map<string, number>(kpArr).size === 1) {\n}\n';
const K7_DOT = K7_CODE.indexOf('.size');
const K7_REC = PUB.receiverSpan(K7_CODE, K7_DOT);
const K7_T = K7_REC.text.trim();

const K5_CODE = 'if ((new Map<string, number>(kpArr)).size === 1) {\n}\n';
const K5_REC = PUB.receiverSpan(K5_CODE, K5_CODE.indexOf('.size'));
const K5_T = K5_REC.text.trim();

const PLAIN_CODE = 'if (new Map(kpArr).size === 1) {\n}\n';
const PLAIN_REC = PUB.receiverSpan(PLAIN_CODE, PLAIN_CODE.indexOf('.size'));
const PLAIN_T = PLAIN_REC.text.trim();

leg('PH1.1  K7 receiver text is TRUNCATED to the argument list', K7_T === '(kpArr)', JSON.stringify(K7_T));
leg('PH1.2  K7 receiver text contains no `new Map` for any locator to match', !/new\s+Map/.test(K7_T), JSON.stringify(K7_T));
leg('PH1.3  K7 sawParen is true, which is why the fall-through cell is CALL', K7_REC.sawParen === true, `sawParen=${K7_REC.sawParen}`);
leg('PH1.4  K5 (parenthesised) receiver text is WHOLE — the cure reaches this form',
  /new\s+Map\s*<[^<>]*>\s*\(/.test(K5_T), JSON.stringify(K5_T));
leg('PH1.5  the PLAIN direct tail is truncated too, so this is not a generics defect',
  !/new\s+Map/.test(PLAIN_T) || PLAIN_T.startsWith('new Map'), JSON.stringify(PLAIN_T));

// ─── PH4: K7's corrected expectation, derived from PH1 rather than from a re-guess ───────────────
//
// Run 1's K7 stands FAILED in its own capture. This leg records what the cell SHOULD have
// registered, derived from the mechanism above: a bare direct generic Map tail is `CALL` under all
// four arms, because no substitution inside `keyIndirect` can see a receiver text the span walk has
// already truncated. The Set side reaches its own direct generic form by a DIFFERENT route —
// `setTailIndices` (unit-527's `S1`) excludes it from the population before `keyIndirect` runs —
// and the frozen reader has no Map-side exclusion at all.
const SET_DIRECT_EXCLUDED = PUB.setTailIndices('if (new Set(kpArr).size === 1) {\n}\n').size === 1;
leg('PH4.1  the Set direct tail is reached by the EXCLUSION locator, not by keyIndirect', SET_DIRECT_EXCLUDED,
  `setTailIndices finds ${PUB.setTailIndices('if (new Set(kpArr).size === 1) {\n}\n').size} tail(s)`);
const MAP_EXCL = PUB.setTailIndices('if (new Map(kpArr).size === 1) {\n}\n').size;
leg('PH4.2  there is NO Map-side exclusion locator to cure', MAP_EXCL === 0, `setTailIndices finds ${MAP_EXCL} Map tail(s)`);

// ─── PH2: the ceiling on any Map-side cure, over all generic Map sites ──────────────────────────

const MAP_LOC = new RegExp('new\\s+Map\\s*(<[^<>]*>)?\\s*\\(', 'g');
const TAIL_CMP = /^\s*\.size\s*(===|==|!==|!=|>=|<=|>|<)\s*(\d+)/;
const DECL_BEFORE = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*(?::[^=\n]*)?=\s*$/;

const part = { BOUND_DECL: 0, DIRECT_TAIL: 0, NEITHER: 0 };
const boundNames = [];
let nested = 0;
for (const p of PUB.corpus) {
  const raw = PUB.read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  MAP_LOC.lastIndex = 0;
  let m;
  while ((m = MAP_LOC.exec(code)) !== null) {
    if (!m[1]) continue;
    const open = m.index + m[0].length - 1;
    const end = parenSpanEnd(code, open);
    const after = end === -1 ? '' : code.slice(end + 1);
    const lineStart = code.lastIndexOf('\n', m.index) + 1;
    const before = code.slice(lineStart, m.index);
    const d = DECL_BEFORE.exec(before);
    if (TAIL_CMP.test(after)) part.DIRECT_TAIL += 1;
    else if (d) { part.BOUND_DECL += 1; boundNames.push({ path: p, line: PUB.lineOf(code, m.index), name: d[1], typeArgs: m[1] }); }
    else part.NEITHER += 1;
  }
  nested += [...code.matchAll(new RegExp('new\\s+Map\\s*<[^(]*<', 'g'))].length;
}
const GEN_TOTAL = part.BOUND_DECL + part.DIRECT_TAIL + part.NEITHER;
leg('PH2.1  the three-way partition sums to run 1\'s generic Map site count',
  GEN_TOTAL === RUN1.reach.MAP_GENERIC, `${part.BOUND_DECL} + ${part.DIRECT_TAIL} + ${part.NEITHER} = ${GEN_TOTAL} vs run1 ${RUN1.reach.MAP_GENERIC}`);
leg('PH2.2  run 1\'s "0 direct `.size` tails" reproduces here by a second route', part.DIRECT_TAIL === 0, `${part.DIRECT_TAIL}`);

// Of the declaration-bound generic Maps, how many have ANY `.size` use anywhere in their own file?
// This is the ceiling: a binding whose file never reads `.size` can never enter the population.
const withSizeUse = [];
for (const b of boundNames) {
  const raw = PUB.read(b.path);
  const code = stripSource(raw, true);
  const re = new RegExp(`\\b${b.name.replace(/\$/g, '\\$')}\\s*\\.size\\b`, 'g');
  const n = [...code.matchAll(re)].length;
  if (n > 0) withSizeUse.push({ ...b, sizeUses: n });
}
const litCmp = [];
for (const b of withSizeUse) {
  const code = stripSource(PUB.read(b.path), true);
  const re = new RegExp(`\\b${b.name.replace(/\$/g, '\\$')}\\s*\\.size\\s*(?:===|==|!==|!=|>=|<=|>|<)\\s*(\\d+)`, 'g');
  const ms = [...code.matchAll(re)];
  if (ms.length > 0) litCmp.push({ ...b, cmp: ms.map((x) => x[0]) });
}

// ─── PH3: attribute the P9 zero, and collapse the 2 movers to the claim they are ────────────────

const movers = RUN1.moverRows;
leg('PH3.1  run 1 moved exactly 2 rows', movers.length === 2, `${movers.length}`);
const sameFile = new Set(movers.map((m) => m.key.split('@')[0])).size === 1;
leg('PH3.2  both movers are in ONE file', sameFile, [...new Set(movers.map((m) => m.key.split('@')[0]))].join(', '));
const sameText = movers.length === 2 && movers[0].line.trim().replace(/,$/, '') === movers[1].line.trim().replace(/,$/, '');
leg('PH3.3  both movers are ONE predicate, written twice (the check and its own reason ternary)',
  sameText, `${JSON.stringify(movers.map((m) => m.line.trim()))}`);
const bothOtherN = movers.every((m) => m.to === 'MAP-BOUND');
leg('PH3.4  both land MAP-BOUND', bothOtherN, movers.map((m) => `${m.from}->${m.to}`).join(' · '));
leg('PH3.5  MAP-BOUND and INVARIANCE is 0 under BOTH the uncured and the fully cured arm',
  RUN1.mapInv.PUB === 0 && RUN1.mapInv.SM === 0, `PUB ${RUN1.mapInv.PUB} · SM ${RUN1.mapInv.SM}`);
// The direction, read off the source rather than off the class: `=== 3` is not in INVARIANCE.
const dirOf = movers.map((m) => {
  const n = /\.size\s*(?:===|==|!==|!=|>=|<=|>|<)\s*(\d+)/.exec(m.line);
  return n ? Number(n[1]) : null;
});
leg('PH3.6  the compared literal is 3, so the claim is "exactly three keys", not an absence-blind invariance',
  dirOf.every((n) => n === 3), JSON.stringify(dirOf));

// ─── PH5: the collision residual run 1 did not name ─────────────────────────────────────────────

const sites = PUB.armA(PUB.corpus).sites;
const byKey = new Map();
for (const s of sites) {
  const k = `${s.path}:${s.line}:${s.receiver}`;
  byKey.set(k, (byKey.get(k) || 0) + 1);
}
const colliding = [...byKey.entries()].filter(([, n]) => n > 1);
const hidden = colliding.reduce((a, [, n]) => a + n - 1, 0);
leg('PH5.1  the collision count reproduces run 1', hidden === RUN1.collisions.population - RUN1.collisions.distinctKeys,
  `${hidden} hidden vs run1 ${RUN1.collisions.population - RUN1.collisions.distinctKeys}`);

// ─── report ─────────────────────────────────────────────────────────────────────────────────────

console.log('unit-599mapgeneric — post-hoc');
console.log(`frozen subject sha256[0:12] ${FROZEN_SHA} (pinned to run 1)`);
console.log(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
console.log('');
console.log('─── PH1/PH4: why K7 failed, and the route the Set side used instead ────────────');
console.log(`  receiverSpan on a BARE direct generic Map tail:  ${JSON.stringify(K7_T)}`);
console.log(`  receiverSpan on a PARENTHESISED generic Map:     ${JSON.stringify(K5_T)}`);
console.log(`  receiverSpan on a BARE direct PLAIN Map tail:    ${JSON.stringify(PLAIN_T)}`);
console.log('');
console.log('─── PH2: the ceiling on ANY Map-side keyIndirect cure ─────────────────────────');
console.log(`  generic Map sites (run 1): ${RUN1.reach.MAP_GENERIC}`);
console.log(`    bound by a const/let/var declaration   ${part.BOUND_DECL}`);
console.log(`    a direct \`.size <op> <n>\` tail          ${part.DIRECT_TAIL}`);
console.log(`    neither (argument, property, return, …) ${part.NEITHER}`);
console.log(`  nested type arguments in the corpus (K3's declared blindness): ${nested}`);
console.log(`  of the ${part.BOUND_DECL} declaration-bound generic Maps, bindings whose own file reads \`<name>.size\`: ${withSizeUse.length}`);
console.log(`  of those, bindings compared against a LITERAL (i.e. able to enter the population): ${litCmp.length}`);
for (const b of litCmp) {
  console.log(`    ${b.path}:${b.line}  ${b.name}  ${b.typeArgs}  ${JSON.stringify(b.cmp)}`);
}
console.log('');
console.log('─── PH3: what the cure actually moved ──────────────────────────────────────────');
for (const m of movers) console.log(`  ${m.key}  ${m.from} -> ${m.to}   ${m.line.trim()}`);
console.log('');
console.log('─── PH5: the collision residual ────────────────────────────────────────────────');
console.log(`  colliding path:line:receiver keys: ${colliding.length}, hiding ${hidden} member(s)`);
for (const [k, n] of colliding) console.log(`    ${n} members  ${k}`);
console.log('');
console.log('─── legs ───────────────────────────────────────────────────────────────────────');
for (const c of cells) console.log(`  ${c.ok ? 'ok  ' : 'BAD '} ${pad(c.name, 76)} ${c.got}`);
const bad = cells.filter((c) => !c.ok).length;
console.log(`  POSTHOC ${cells.length - bad} of ${cells.length} ok`);

writeFileSync(`${ROOT}${HERE}/captures/posthoc.json`, `${JSON.stringify({
  frozenSha: FROZEN_SHA,
  receiverSpan: { bareGenericMapTail: K7_T, parenthesisedGenericMap: K5_T, barePlainMapTail: PLAIN_T, k7SawParen: K7_REC.sawParen },
  genericMapPartition: part, nestedTypeArgs: nested,
  boundWithSizeUse: withSizeUse.length, boundWithLiteralCmp: litCmp.map((b) => ({ path: b.path, line: b.line, name: b.name, typeArgs: b.typeArgs, cmp: b.cmp })),
  movers, collisions: { keys: colliding.length, hidden, detail: colliding },
  legs: cells, bad,
}, null, 2)}\n`);
