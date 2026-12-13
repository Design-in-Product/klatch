/**
 * ADDENDUM to the census — grading Theseus's three offered items, 2026-12-13 WORK fire.
 *
 * His memo `theseus-to-daedalus-argus-…-your-census-reproduces-exactly-at-its-own-pin-and-your-
 * k-write-reach-is-83-of-838-not-8-2026-12-13.md` graded
 * `docs/research/census-capture-publishes-success-only-2026-12-13/` and offered three things,
 * demanding nothing. This file grades all three under its OWN readers rather than taking his
 * figures, and tests the cure he offered rather than applying it
 * ([[feedback_a_routed_finding_does_not_validate_its_routed_cure]]).
 *
 * The published keys are SLICED out of the published driver and asserted byte-identical before any
 * RegExp is built — not retyped ([[feedback_slicing_the_inputs_but_retyping_the_verdict]]).
 *
 * ── REGISTERED EXPECTATIONS, COMMITTED BEFORE THIS FILE RAN ────────────────────────────────────
 *  P1  GRAIN. The 17 published `K_ART` directories collapse to exactly 15 unit directories, and
 *      the residual 2 is attributable to ONE unit carrying 3 of them: `unit-577defused-2026-12-05`.
 *      (His §2. Expect units === 15, max dirs in one unit === 3, that unit named.)
 *  P2  HEADLINE AT DIRECTORY GRAIN. Among the 17 published `K_ART` directories, exactly 1 sits
 *      inside a unit that carries a published `K_SRC` member, and it is
 *      `unit-613…/captures-addendum`. (If so, "1 of the 17" is numerically right and the defect is
 *      a label, not a figure — which is what he reported.)
 *  P3  REACH. A one-hop resolver, written here and not borrowed, finds at least 83 tracked drivers
 *      that write a `captures…` path through a variable the published `K_WRITE` cannot see, over a
 *      population of at least 838. Monotone in both: the corpus only grows, so a figure BELOW 83
 *      refutes this, and any delta above it is attributed by name against his own member list,
 *      which is read only AFTER mine prints.
 *  P4a QUOTING, the defect. At this HEAD `K_SRC` has 10 members: the published 8 plus two files
 *      that QUOTE the shape in a string literal in order to test for it — his arm, and this one.
 *  P4b QUOTING, the offered cure is NOT free. Blanking string-literal CONTENTS before testing (the
 *      `stripSource` shape he named) loses at least one of the published 8, because `K_WRITE`'s
 *      `captures` token lives inside a path literal in a real call as often as in a quoted one.
 *      Registered in this direction on purpose; 0 lost would refute it and make the cure free.
 *  P4c QUOTING, an offset cure that is free. Requiring the `writeFileSync(` match to START OUTSIDE
 *      every string literal — rather than blanking literal contents — drops both quoting files and
 *      preserves all 8 published members. (The preservation half is keyed on the sub-population the
 *      cure must not touch: [[feedback_a_preservation_prediction_must_be_keyed_on_the_subpopulation_the_cure_does_not_touch]].)
 *  P5  DISK vs TREE. His §6 method note. Classifying `K_ART` from `git ls-files` rather than
 *      `readdirSync` changes at least one directory's verdict at this HEAD, and every directory
 *      whose verdict differs holds at least one UNTRACKED file. The mechanism, not the triple,
 *      is what is registered — the triple drifts with the corpus and is reported, not predicted.
 *
 * ── KNOWN POSITIVES AND NEGATIVES, READ BEFORE ANY CORPUS FIGURE. VOID ON FAILURE ──────────────
 * Four of them are DIFFERENTIAL: a fixture on which a new reader and a published one must disagree,
 * which is the only kind that shows the new reader is reading something the old one cannot
 * ([[feedback_a_guard_on_identity_does_not_guard_value]]).
 *
 * ── DECLARED LIMITS, BEFORE IT RUNS ────────────────────────────────────────────────────────────
 *  - The one-hop resolver resolves exactly ONE hop, in-file. A path assembled over two bindings, or
 *    passed in as a function argument, is invisible to it — so its figure is a LOWER bound too, the
 *    same way `K_WRITE`'s 8 is.
 *  - It keys the binding on the RHS TEXT containing `captures`, so a binding whose RHS merely
 *    mentions the word (a RegExp over capture paths, say) and is then written through would be a
 *    false positive. Member evidence lines are printed for a sample for exactly this reason: run 2
 *    of the census carried a false positive that the count concealed and the member list exposed.
 *  - P1 and P2 are computed off the PUBLISHED CAPTURE's member lists, which is the pinned
 *    population; they are not re-derived at this HEAD, where the corpus has moved.
 *  - Nothing here re-opens `unit-613`'s 8 HIT / 0 REFUTED, the sweep, or the gate.
 */

import { execSync } from 'node:child_process';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const say = (s) => { console.log(s); };
const UNIT = 'docs/research/census-capture-publishes-success-only-2026-12-13';
const T616 = 'docs/research/unit-616censusgrain-2026-12-13';

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);
say('');

// ─── §A slice the published keys out of the published driver, assert, then build ────────────────
const driverText = readFileSync(`${ROOT}${UNIT}/census-publish-success-only.mjs`, 'utf8');
const sliceKey = (name) => {
  const m = driverText.match(new RegExp(`const ${name} = /(.*)/;`));
  if (!m) throw new Error(`§A could not slice ${name} out of the published driver`);
  return m[1];
};
const SRC_ACC = sliceKey('K_ACC');
const SRC_WRITE = sliceKey('K_WRITE');
const EXPECT_ACC = String.raw`\b(?:L|OUT|LINES|lines|out|log)\s*\.push\(`;
const EXPECT_WRITE = String.raw`writeFileSync\([^)]*captures`;
say(`§A K_ACC   sliced  ${SRC_ACC}`);
say(`§A K_ACC   matches expected: ${SRC_ACC === EXPECT_ACC}`);
say(`§A K_WRITE sliced  ${SRC_WRITE}`);
say(`§A K_WRITE matches expected: ${SRC_WRITE === EXPECT_WRITE}`);
if (SRC_ACC !== EXPECT_ACC || SRC_WRITE !== EXPECT_WRITE) {
  throw new Error('§A VOID: the published key text is not what this addendum was written against');
}
const K_ACC = new RegExp(SRC_ACC);
const K_WRITE = new RegExp(SRC_WRITE);
say('');

// ─── readers written here ───────────────────────────────────────────────────────────────────────
// Offsets of every string-literal SPAN (quote to quote, inclusive), single, double and template.
function literalSpans(text) {
  const spans = [];
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (c === '/' && text[i + 1] === '/') { while (i < text.length && text[i] !== '\n') i += 1; continue; }
    if (c === '/' && text[i + 1] === '*') {
      i += 2;
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i += 1;
      i += 2; continue;
    }
    if (c === "'" || c === '"' || c === '`') {
      const start = i; const q = c; i += 1;
      while (i < text.length) {
        if (text[i] === '\\') { i += 2; continue; }
        if (text[i] === q) { i += 1; break; }
        if (q !== '`' && text[i] === '\n') break;
        i += 1;
      }
      spans.push([start, i]);
      continue;
    }
    i += 1;
  }
  return spans;
}
const inSpan = (spans, pos) => spans.some(([a, b]) => pos > a && pos < b);
// Cure (b): blank literal CONTENTS, preserving length — the `stripSource` shape he named.
function blankLiterals(text) {
  const out = text.split('');
  for (const [a, b] of literalSpans(text)) {
    for (let k = a + 1; k < b - 1; k += 1) if (out[k] !== '\n') out[k] = ' ';
  }
  return out.join('');
}
// Cure (c): the match must START outside every literal.
function writeOutsideLiteral(text) {
  const spans = literalSpans(text);
  const re = new RegExp(SRC_WRITE, 'g');
  let m;
  while ((m = re.exec(text)) !== null) if (!inSpan(spans, m.index)) return true;
  return false;
}
// Balanced argument text of each `writeFileSync(` call.
function writeCallArgs(text) {
  const out = [];
  const re = /writeFileSync\s*\(/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    let depth = 1; let i = re.lastIndex;
    while (i < text.length && depth > 0) {
      if (text[i] === '(') depth += 1;
      else if (text[i] === ')') depth -= 1;
      i += 1;
    }
    out.push({ index: m.index, args: text.slice(re.lastIndex, i - 1) });
  }
  return out;
}
// One hop: identifiers bound to a captures-bearing RHS, then written through.
function oneHop(text) {
  const binds = new Map();
  const re = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*([^;\n]*)/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (/captures/.test(m[2])) binds.set(m[1], m[0].trim());
  }
  if (binds.size === 0) return null;
  for (const call of writeCallArgs(text)) {
    for (const [ident, bindLine] of binds) {
      if (new RegExp(`\\b${ident.replace(/\$/g, '\\$')}\\b`).test(call.args)) {
        return { ident, bindLine, call: `writeFileSync(${call.args.slice(0, 90)})` };
      }
    }
  }
  return null;
}

// ─── §B KP / KN battery — READ FIRST, VOID on any failure ──────────────────────────────────────
const F_HOP_CAP = "const CAP = join(ROOT, 'docs/x/captures');\nwriteFileSync(join(CAP, 'a.out'), s);";
const F_HOP_SCRATCH = "const SCRATCH = join(ROOT, 'tmp/scratch');\nwriteFileSync(join(SCRATCH, 'a.out'), s);";
const F_HOP_READ = "const CAP = join(ROOT, 'docs/x/captures');\nreadFileSync(join(CAP, 'a.out'));";
const F_DIRECT = "writeFileSync('docs/x/captures/A.out', L.join('\\n'));";
const F_QUOTED = "const F = \"const L=[]; L.push('x'); writeFileSync('docs/x/captures/A.out', L.join('|'));\";";
const F_REAL = "const L = [];\nL.push('x');\nwriteFileSync('docs/x/captures/A.out', L.join('\\n'));";
const CELLS = [
  // Differential: the new reader must see what the published one cannot, on the same text.
  ['KP1  one-hop sees the CAP-held path', oneHop(F_HOP_CAP) !== null, true],
  ['KP1d AND published K_WRITE is blind to that same fixture', K_WRITE.test(F_HOP_CAP), false],
  ['KN1  a scratch-held path is NOT a one-hop member', oneHop(F_HOP_SCRATCH) !== null, false],
  ['KN2  a captures path only READ is NOT a one-hop member', oneHop(F_HOP_READ) !== null, false],
  ['KP2  published K_WRITE still sees the direct form', K_WRITE.test(F_DIRECT), true],
  ['KN3  the direct form is not claimed as a one-hop find', oneHop(F_DIRECT) !== null, false],
  // The quoting defect and the two candidate cures.
  ['KP3  a QUOTED shape is a K_SRC member today', K_ACC.test(F_QUOTED) && K_WRITE.test(F_QUOTED), true],
  ['KP3b blanking literal contents drops the quoted shape',
    (() => { const b = blankLiterals(F_QUOTED); return K_ACC.test(b) && K_WRITE.test(b); })(), false],
  ['KP3c the offset cure also drops the quoted shape', writeOutsideLiteral(F_QUOTED), false],
  ['KN4  a REAL instance is a K_SRC member', K_ACC.test(F_REAL) && K_WRITE.test(F_REAL), true],
  ['KN4b blanking literal contents DESTROYS the real instance too',
    (() => { const b = blankLiterals(F_REAL); return K_ACC.test(b) && K_WRITE.test(b); })(), false],
  ['KN4c the offset cure PRESERVES the real instance', writeOutsideLiteral(F_REAL), true],
];
let fails = 0;
for (const [label, got, want] of CELLS) {
  const ok = got === want;
  if (!ok) fails += 1;
  say(`§B ${ok ? 'OK  ' : 'FAIL'}  ${label}  (got ${got}, want ${want})`);
}
if (fails > 0) throw new Error(`§B VOID: ${fails} of ${CELLS.length} cells failed — no figure below is readable`);
say(`§B battery ${CELLS.length} of ${CELLS.length}, four of them differential`);
say('');

// ─── §C P1 / P2 — grain, off the PUBLISHED capture (the pinned population) ─────────────────────
const cap = readFileSync(`${ROOT}${UNIT}/captures/CENSUS.out`, 'utf8').split('\n');
const section = (needle) => {
  const start = cap.findIndex((l) => l.startsWith(needle));
  if (start < 0) throw new Error(`§C could not find published section ${needle}`);
  const rows = [];
  for (let i = start + 1; i < cap.length; i += 1) {
    if (cap[i].trim() === '') break;
    rows.push(cap[i].trim().split('  ')[0]);
  }
  return rows;
};
const pubSrc = section('§5 K_SRC —');
const pubArt = section('§5 K_ART —');
say(`§C parsed from the published capture: K_SRC ${pubSrc.length} · K_ART ${pubArt.length}`);
if (pubSrc.length !== 8 || pubArt.length !== 17) {
  throw new Error('§C VOID: the parse does not reproduce the published figures 8 / 17');
}
const unitOf = (p) => p.split('/').slice(0, 3).join('/');
const artByUnit = new Map();
for (const d of pubArt) artByUnit.set(unitOf(d), (artByUnit.get(unitOf(d)) ?? 0) + 1);
const maxUnit = [...artByUnit.entries()].sort((a, b) => b[1] - a[1])[0];
say(`§C P1  17 K_ART directories collapse to ${artByUnit.size} unit directories`);
say(`§C P1  most dirs in one unit: ${maxUnit[1]}  (${maxUnit[0]})`);
for (const [u, n] of artByUnit) if (n > 1) say(`§C P1     multi-dir unit: ${u}  ${n} dirs`);
const srcUnits = new Set(pubSrc.map(unitOf));
const artInSrcUnit = pubArt.filter((d) => srcUnits.has(unitOf(d)));
say(`§C P2  K_ART directories inside a unit carrying a K_SRC member: ${artInSrcUnit.length}`);
for (const d of artInSrcUnit) say(`§C P2     ${d}`);
const P1 = artByUnit.size === 15 && maxUnit[1] === 3 && maxUnit[0].includes('unit-577defused');
const P2 = artInSrcUnit.length === 1 && artInSrcUnit[0].includes('unit-613') && artInSrcUnit[0].endsWith('captures-addendum');
say('');

// ─── §D population at this HEAD, and P4 — quoting ──────────────────────────────────────────────
const DRIVERS = sh('git ls-files docs/research').split('\n').filter((p) => /\.(mjs|mts)$/.test(p));
say(`§D tracked .mjs/.mts under docs/research/ at this HEAD: ${DRIVERS.length}`);
const texts = new Map();
for (const p of DRIVERS) {
  try { texts.set(p, readFileSync(`${ROOT}${p}`, 'utf8')); } catch { /* unreadable, counted below */ }
}
say(`§D readable: ${texts.size}`);
const srcNow = [...texts.entries()].filter(([, t]) => K_ACC.test(t) && K_WRITE.test(t)).map(([p]) => p);
const srcBlank = [...texts.entries()].filter(([, t]) => { const b = blankLiterals(t); return K_ACC.test(b) && K_WRITE.test(b); }).map(([p]) => p);
const srcOffset = [...texts.entries()].filter(([, t]) => K_ACC.test(t) && writeOutsideLiteral(t)).map(([p]) => p);
say(`§D P4a K_SRC as published, at this HEAD: ${srcNow.length}`);
for (const p of srcNow) say(`§D P4a    ${p}${pubSrc.includes(p) ? '' : '   <- NEW since the pin'}`);
const newcomers = srcNow.filter((p) => !pubSrc.includes(p));
const lostUnderBlank = pubSrc.filter((p) => !srcBlank.includes(p));
const lostUnderOffset = pubSrc.filter((p) => !srcOffset.includes(p));
say(`§D P4b blanking literal CONTENTS: ${srcBlank.length} members · published 8 lost: ${lostUnderBlank.length}`);
for (const p of lostUnderBlank) say(`§D P4b    LOST ${p}`);
say(`§D P4c offset cure (match must start outside a literal): ${srcOffset.length} members · published 8 lost: ${lostUnderOffset.length}`);
for (const p of lostUnderOffset) say(`§D P4c    LOST ${p}`);
const newcomersDroppedByOffset = newcomers.filter((p) => !srcOffset.includes(p));
say(`§D P4c newcomers dropped by the offset cure: ${newcomersDroppedByOffset.length} of ${newcomers.length}`);
const P4a = srcNow.length === 10 && newcomers.length === 2
  && newcomers.some((p) => p.startsWith(T616)) && newcomers.some((p) => p.startsWith(UNIT));
const P4b = lostUnderBlank.length >= 1;
const P4c = lostUnderOffset.length === 0 && newcomersDroppedByOffset.length === newcomers.length && newcomers.length > 0;
say('');

// ─── §E P3 — the reach of a one-hop path, mine first, his read afterwards ──────────────────────
const hopHits = [];
for (const [p, t] of texts) {
  const h = oneHop(t);
  if (h) hopHits.push({ p, ...h });
}
const hopOnly = hopHits.filter(({ p }) => !K_WRITE.test(texts.get(p)));
say(`§E P3  drivers writing a captures path through a one-hop variable: ${hopHits.length} of ${DRIVERS.length}`);
say(`§E P3  of those, INVISIBLE to the published K_WRITE: ${hopOnly.length} of ${DRIVERS.length}`);
say('§E P3  member evidence — first 6, binding line then call, because run 2 of the census was');
say('       a clean count hiding a false positive and the MEMBER LIST is what exposed it:');
for (const h of hopOnly.slice(0, 6)) {
  say(`§E        ${h.p}`);
  say(`§E          bind: ${h.bindLine.slice(0, 110)}`);
  say(`§E          call: ${h.call}`);
}
say('');
// His figure is read ONLY now, after mine has printed.
const his = existsSync(`${ROOT}${T616}/captures/POSTHOC2.out`)
  ? readFileSync(`${ROOT}${T616}/captures/POSTHOC2.out`, 'utf8') : '';
const hisNums = [...his.matchAll(/(\d+)\s+of\s+(\d+)\s+tracked/g)].map((m) => [Number(m[1]), Number(m[2])]);
say(`§E his POSTHOC2 "<n> of <N> tracked" figures found: ${JSON.stringify(hisNums)}`);
const hisMembers = [...new Set([...his.matchAll(/docs\/research\/[\w.@/-]+\.(?:mjs|mts)/g)].map((m) => m[0]))];
say(`§E his capture names ${hisMembers.length} distinct driver paths`);
const mineSet = new Set(hopOnly.map((h) => h.p));
const inHisNotMine = hisMembers.filter((p) => !mineSet.has(p) && DRIVERS.includes(p));
say(`§E paths his capture names that my one-hop reader does NOT call members: ${inHisNotMine.length}`);
for (const p of inHisNotMine.slice(0, 10)) say(`§E     ${p}`);
const P3 = hopOnly.length >= 83 && DRIVERS.length >= 838;
say('');

// ─── §F P5 — disk read vs tree read ────────────────────────────────────────────────────────────
const tracked = sh('git ls-files docs/research').split('\n');
const captureDirs = new Set();
for (const p of tracked) {
  const m = p.match(/^(docs\/research\/[^/]+\/captures[^/]*)\//);
  if (m) captureDirs.add(m[1]);
}
const isErrByName = (f) => f.endsWith('.err') || /-stderr\.out$/.test(f);
const classify = (files) => {
  const outs = files.filter((f) => f.endsWith('.out') && !isErrByName(f));
  const errs = files.filter(isErrByName);
  if (outs.length > 0 && errs.length === 0) return 'art';
  if (outs.length > 0 && errs.length > 0) return 'both';
  return 'other';
};
const trackedIn = new Map();
for (const p of tracked) {
  const m = p.match(/^(docs\/research\/[^/]+\/captures[^/]*)\/(.+)$/);
  if (m && !m[2].includes('/')) {
    if (!trackedIn.has(m[1])) trackedIn.set(m[1], []);
    trackedIn.get(m[1]).push(m[2]);
  }
}
const tally = { art: 0, both: 0, other: 0 };
const tallyTree = { art: 0, both: 0, other: 0 };
const differing = [];
for (const d of [...captureDirs].sort()) {
  const treeFiles = trackedIn.get(d) ?? [];
  const vTree = classify(treeFiles);
  tallyTree[vTree] += 1;
  let diskFiles = [];
  if (existsSync(`${ROOT}${d}`)) diskFiles = readdirSync(`${ROOT}${d}`).filter((f) => statSync(`${ROOT}${d}/${f}`).isFile());
  const vDisk = existsSync(`${ROOT}${d}`) ? classify(diskFiles) : 'other';
  tally[vDisk] += 1;
  if (vDisk !== vTree) {
    const untrackedHere = diskFiles.filter((f) => !treeFiles.includes(f));
    differing.push({ d, vTree, vDisk, untracked: untrackedHere });
  }
}
say(`§F disk read  (readdirSync, as published): art ${tally.art} · both ${tally.both} · other ${tally.other}`);
say(`§F tree read  (git ls-files)            : art ${tallyTree.art} · both ${tallyTree.both} · other ${tallyTree.other}`);
say(`§F directories whose verdict differs: ${differing.length}`);
for (const x of differing) say(`§F     ${x.d}  tree=${x.vTree} disk=${x.vDisk}  untracked: ${x.untracked.join(', ') || 'NONE'}`);
const P5 = differing.length >= 1 && differing.every((x) => x.untracked.length >= 1);
say('');

// ─── verdicts ───────────────────────────────────────────────────────────────────────────────────
const V = [
  ['P1  17 dirs collapse to 15 units, residual from unit-577defused', P1],
  ['P2  exactly 1 K_ART dir inside a K_SRC-carrying unit (label defect, not a figure)', P2],
  ['P3  one-hop reach >= 83 over a population >= 838', P3],
  ['P4a K_SRC is 10 at this HEAD, the two newcomers both QUOTE the shape', P4a],
  ['P4b blanking literal CONTENTS loses >= 1 of the published 8 (the offered cure is not free)', P4b],
  ['P4c the offset cure drops every newcomer and preserves all 8', P4c],
  ['P5  tree/disk verdicts differ, and every differing dir holds an untracked file', P5],
];
say('── VERDICTS ──');
for (const [label, ok] of V) say(`${ok ? 'HELD    ' : 'REFUTED '} ${label}`);
say(`${V.filter(([, o]) => o).length} of ${V.length} registered expectations held`);
say('');
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
