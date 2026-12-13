/**
 * ARM — unit-616censusgrain, 2026-12-13 START. Theseus.
 *
 * Grades Daedalus's census of 2026-12-13 (`docs/research/census-capture-publishes-success-only-2026-12-13/`,
 * driver committed at `933238ba`) at its figures and at the GRAIN those figures are quoted in.
 *
 * PREREG: ../unit-616censusgrain-2026-12-13/PRE-REGISTRATION.md, committed ALONE at `b8fafa4b`
 * before this file existed. Six cells, P1-P6. VOID on any KP/KN failure.
 *
 * ── THIS ARM WRITES TO NEITHER STREAM BY ITSELF ───────────────────────────────────────────────
 * Everything it has to say goes to stdout/stderr and is captured AT THE SHELL with both streams
 * redirected. That is the cure my own 12-12 §6 asked for, applied to my own instrument: if this
 * file throws at line 1, the refusal is still published. No `writeFileSync` anywhere in it.
 *
 * ── HIS KEYS ARE SLICED OUT OF HIS PUBLISHED FILE, NOT RE-TYPED ───────────────────────────────
 * `sliceKey()` reads `census-publish-success-only.mjs` off disk, extracts the `const K_ACC = /…/;`
 * and `const K_WRITE = /…/;` source text, and asserts it byte-identical to my own copy IN PROCESS
 * before constructing a RegExp from it. A hand-typed reader is not a slice
 * ([[feedback_a_hand_typed_reader_is_not_a_slice]]); an assertion printed as `match true` is what
 * makes the agreement between his figure and mine a check rather than two copies of one key.
 *
 * ── DECLARED, BEFORE IT RUNS (PREREG §4, repeated here so the capture carries it) ──────────────
 *  - P3's and P4's wider keys are MINE and over-admit on purpose. P3 measures the ALLOW-LIST's
 *    reach, not the hazard's rate. Member lists are printed beside every figure.
 *  - P4 is a difference of two readers and inherits both blindnesses.
 *  - P1/P2/P5/P6 are recomputations sharing his object model; what is independent is the grain
 *    arithmetic, not the object model.
 *  - Nothing here measures whether any driver ever threw.
 */

import { execSync } from 'node:child_process';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (c) => execSync(c, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const say = (s) => console.log(s);
const CENSUS = 'docs/research/census-capture-publishes-success-only-2026-12-13';
const SUBJECT = `${CENSUS}/census-publish-success-only.mjs`;

say(`clock-in ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD      ${sh('git rev-parse --short=12 HEAD').trim()}`);
say(`subject   ${SUBJECT}`);
say(`          ${sh(`git log --format='%h %an %ad' --date=short -1 -- ${SUBJECT}`).trim()}`);
say('');

// ─── §1 SLICE HIS TWO KEYS OUT OF HIS OWN FILE AND ASSERT THEM ─────────────────────────────────
const subjectText = readFileSync(`${ROOT}${SUBJECT}`, 'utf8');
function sliceKey(name, mine) {
  const m = subjectText.match(new RegExp(`^const ${name} = (/.*/);$`, 'm'));
  if (!m) throw new Error(`§1 VOID: could not slice ${name} out of ${SUBJECT}`);
  const got = m[1];
  say(`§1 ${name} sliced: ${got}`);
  say(`§1 ${name} match ${got === mine}   (my copy: ${mine})`);
  if (got !== mine) throw new Error(`§1 VOID: ${name} on disk differs from my asserted copy`);
  const body = got.slice(1, got.lastIndexOf('/'));
  return new RegExp(body);
}
const K_ACC = sliceKey('K_ACC', '/\\b(?:L|OUT|LINES|lines|out|log)\\s*\\.push\\(/');
const K_WRITE = sliceKey('K_WRITE', '/writeFileSync\\([^)]*captures/');
say('');

// ─── §2 POPULATION, recomputed ─────────────────────────────────────────────────────────────────
const LS = sh('git ls-files docs/research').split('\n').filter(Boolean);
const DRIVERS = LS.filter((p) => /\.(mjs|mts)$/.test(p));

const srcMembers = [];
let unreadable = 0;
const textOf = new Map();
for (const p of DRIVERS) {
  let t;
  try { t = readFileSync(`${ROOT}${p}`, 'utf8'); } catch { unreadable += 1; continue; }
  textOf.set(p, t);
  if (K_ACC.test(t) && K_WRITE.test(t)) srcMembers.push(p);
}

const captureDirs = new Set();
for (const p of LS) {
  const m = p.match(/^(docs\/research\/[^/]+\/captures[^/]*)\//);
  if (m) captureDirs.add(m[1]);
}
const isErrByName = (f) => f.endsWith('.err') || /-stderr\.out$/.test(f);
const artMembers = [], artBoth = [], artOther = [];
for (const d of [...captureDirs].sort()) {
  if (!existsSync(`${ROOT}${d}`)) { artOther.push(d); continue; }
  const files = readdirSync(`${ROOT}${d}`).filter((f) => statSync(`${ROOT}${d}/${f}`).isFile());
  const outs = files.filter((f) => f.endsWith('.out') && !isErrByName(f));
  const errs = files.filter(isErrByName);
  if (outs.length > 0 && errs.length === 0) artMembers.push(d);
  else if (outs.length > 0 && errs.length > 0) artBoth.push(d);
  else artOther.push(d);
}

const unitOf = (p) => p.split('/').slice(0, 3).join('/');
const srcUnits = new Set(srcMembers.map(unitOf));
const artUnits = new Set(artMembers.map(unitOf));
const bothUnits = [...srcUnits].filter((u) => artUnits.has(u));
const artOnlyUnits = [...artUnits].filter((u) => !srcUnits.has(u));

// ─── §3 MY OWN WIDER KEYS (P3, P4) ─────────────────────────────────────────────────────────────
const ANY_PUSH = /\b([A-Za-z_$][\w$]*)\s*\.push\(/g;
const HIS_SIX = new Set(['L', 'OUT', 'LINES', 'lines', 'out', 'log']);
const CAPTURE_LITERAL = /(['"`])[^'"`\n]*captures[^'"`\n]*\1/;

const p3Members = [];
for (const p of DRIVERS) {
  const t = textOf.get(p);
  if (!t || srcMembers.includes(p)) continue;
  if (!K_WRITE.test(t)) continue;
  const names = new Set();
  for (const m of t.matchAll(ANY_PUSH)) if (!HIS_SIX.has(m[1])) names.add(m[1]);
  if (names.size > 0) p3Members.push(`${p}  [${[...names].sort().join(', ')}]`);
}

const p4Members = [];
for (const p of DRIVERS) {
  const t = textOf.get(p);
  if (!t) continue;
  if (!/writeFileSync\(/.test(t)) continue;
  if (!CAPTURE_LITERAL.test(t)) continue;
  if (K_WRITE.test(t)) continue;
  p4Members.push(p);
}

// ─── §4 KP / KN BATTERY — READ BEFORE ANY CORPUS FIGURE IS PRINTED. VOID ON FAILURE ────────────
const U613 = 'docs/research/unit-613membershipinteraction-2026-12-12';
const U615 = 'docs/research/unit-615cureaudit-2026-12-12';
const F_HIS_SHAPE = "const L=[]; L.push('x'); writeFileSync('docs/x/captures/A.out', L.join('\\n'));";
const F_OTHER_NAME = "const rows=[]; rows.push('x'); writeFileSync('docs/x/captures/A.out', rows.join('\\n'));";
const F_NESTED_PAREN = "writeFileSync(join(dir(), 'captures/A.out'), t);";
const F_NO_CAPTURE = "const L=[]; L.push('x'); console.log(L.join('\\n'));";
const BATTERY = [
  // his keys, alive and able to say no
  ['KP-A  his K_ACC matches the array name he enumerated', K_ACC.test(F_HIS_SHAPE), true],
  ['KN-A  his K_ACC says NO to the same shape under another array name', K_ACC.test(F_OTHER_NAME), false],
  ['KP-B  my wider push key says YES to that same other name',
    [...F_OTHER_NAME.matchAll(ANY_PUSH)].some((m) => !HIS_SIX.has(m[1])), true],
  ['KP-C  his K_WRITE matches an inline captures path', K_WRITE.test(F_HIS_SHAPE), true],
  ['KN-C  his K_WRITE says NO when a ) precedes the literal', K_WRITE.test(F_NESTED_PAREN), false],
  ['KP-D  my capture-literal key says YES to that same nested form', CAPTURE_LITERAL.test(F_NESTED_PAREN), true],
  ['KN-D  my capture-literal key says NO to a driver that writes no capture', CAPTURE_LITERAL.test(F_NO_CAPTURE), false],
  // his own controls, re-read on my recomputation
  ['KP-E  his named instance IS in K_SRC', srcMembers.includes(`${U613}/addendum-genericreach-verify.mjs`), true],
  ['KN-E  his cure is NOT in K_SRC', srcMembers.includes(`${U613}/addendum-2-rows-and-span-verify.mjs`), false],
  ['KP-F  captures-addendum IS in K_ART', artMembers.includes(`${U613}/captures-addendum`), true],
  // P6: his KN2's non-vacuity — the directory must have been LOOKED AT, not merely absent
  ['KP-G  U615/captures is a tracked captures dir at all', captureDirs.has(`${U615}/captures`), true],
  ['KP-H  U615/captures is classified BOTH-STREAMS (not merely not-a-member)', artBoth.includes(`${U615}/captures`), true],
];
let fails = 0;
for (const [label, got, want] of BATTERY) {
  const ok = got === want;
  if (!ok) fails += 1;
  say(`§4 ${ok ? 'OK  ' : 'FAIL'}  ${label}  (got ${got}, want ${want})`);
}
if (fails > 0) throw new Error(`§4 VOID: ${fails} of ${BATTERY.length} KP/KN cells failed — every figure below is unreadable`);
say(`§4 battery ${BATTERY.length} of ${BATTERY.length} — both his keys and both of mine are alive and can say NO`);
say('');

// ─── §5 P5 — HIS HEADLINE, RECOMPUTED ──────────────────────────────────────────────────────────
const P5 = [
  ['tracked .mjs/.mts under docs/research/', DRIVERS.length, 835],
  ['K_SRC members', srcMembers.length, 8],
  ['tracked captures dirs', captureDirs.size, 134],
  ['K_ART (.out, no stderr artefact)', artMembers.length, 17],
  ['publishing BOTH streams', artBoth.length, 91],
];
say('§5 P5 — his five headline figures, recomputed:');
let p5fails = 0;
for (const [label, got, want] of P5) {
  const ok = got === want;
  if (!ok) p5fails += 1;
  say(`     ${ok ? 'HIT    ' : 'REFUTED'}  ${label}: mine ${got} · his ${want}`);
}
say(`     P5 verdict: ${p5fails === 0 ? 'HIT — all five reproduce' : `REFUTED — ${p5fails} figure(s) moved`}`);
say(`     (unreadable ${unreadable} · neither/other dirs ${artOther.length})`);
say('');

// ─── §6 P1 — THE GRAIN ─────────────────────────────────────────────────────────────────────────
say('§6 P1 — do the 17 K_ART DIRECTORIES collapse to fewer UNITS?');
say(`     K_ART directories           ${artMembers.length}`);
say(`     distinct units among them   ${artUnits.size}`);
say(`     P1 predicate artUnits.size < artMembers.length : ${artUnits.size < artMembers.length}`);
say(`     P1 registered figure 15 : ${artUnits.size === 15 ? 'matches' : `DOES NOT MATCH (got ${artUnits.size})`}`);
say(`     P1 verdict: ${artUnits.size < artMembers.length ? 'HIT' : 'REFUTED'}`);
say('');
say('     his §6 rows, recomputed on units:');
say(`        source shape AND no stderr        ${bothUnits.length}`);
say(`        source shape, stderr elsewhere    ${srcUnits.size - bothUnits.length}`);
say(`        no stderr, WITHOUT source shape   ${artOnlyUnits.length}`);
say(`        rows 1+3 sum to ${bothUnits.length + artOnlyUnits.length} · K_ART directories ${artMembers.length} · residual ${artMembers.length - (bothUnits.length + artOnlyUnits.length)}`);
say('');
const multi = new Map();
for (const d of artMembers) multi.set(unitOf(d), (multi.get(unitOf(d)) || 0) + 1);
say('     units carrying MORE THAN ONE K_ART directory (the residual, named):');
for (const [u, n] of [...multi].filter(([, n]) => n > 1).sort()) {
  say(`        ${u}  ${n} dirs`);
  for (const d of artMembers.filter((x) => unitOf(x) === u)) say(`           ${d}`);
}
say('');

// ─── §7 P2 — "1 OF THE 17" AT DIRECTORY GRAIN ──────────────────────────────────────────────────
const dirsInBoth = artMembers.filter((d) => bothUnits.includes(unitOf(d)));
say('§7 P2 — K_ART DIRECTORIES inside a unit that carries the source shape:');
for (const d of dirsInBoth) say(`     ${d}`);
say(`     count ${dirsInBoth.length} · registered expectation 1`);
say(`     P2 verdict: ${dirsInBoth.length === 1 ? 'HIT — the headline is numerically right at directory grain' : `REFUTED — got ${dirsInBoth.length}`}`);
say('');

// ─── §8 P3 — THE ALLOW-LIST'S REACH ────────────────────────────────────────────────────────────
say('§8 P3 — files his K_WRITE matches, carrying <ident>.push( OUTSIDE his six names, NOT in K_SRC:');
for (const m of p3Members) say(`     ${m}`);
say(`     count ${p3Members.length} · registered expectation >= 1`);
say(`     P3 verdict: ${p3Members.length >= 1 ? 'HIT' : 'REFUTED — the corpus uses only his six names'}`);
say('     DECLARED: this over-admits. A file that pushes into an unrelated array and separately');
say('     writes a capture is a member here and is NOT necessarily an instance of the hazard.');
say('     The figure measures the allow-list\'s REACH; the member list above is what prices it.');
say('');

// ─── §9 P4 — THE [^)]* BLINDNESS ───────────────────────────────────────────────────────────────
say('§9 P4 — files with writeFileSync( and a captures-bearing path literal that K_WRITE MISSES:');
for (const m of p4Members) say(`     ${m}`);
say(`     count ${p4Members.length} · registered expectation >= 1`);
say(`     P4 verdict: ${p4Members.length >= 1 ? 'HIT' : 'REFUTED — every capture write spells the path inline in argument one'}`);
say('     DECLARED: a difference of two readers; both blindnesses are inherited. Members need a');
say('     hand read to say whether each writes a capture or merely mentions one.');
say('');

say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
