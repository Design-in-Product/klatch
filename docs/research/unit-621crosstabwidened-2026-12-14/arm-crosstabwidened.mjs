/**
 * unit-621crosstabwidened — ARM. Committed BEFORE it ran.
 *
 * Answers the question this seat left unmeasured in its own published FINDINGS: does the widened
 * `K_SRC` move the cross-tab, and does the published REASON for "it doesn't" hold?
 *
 * Everything is read from git objects at a pin. The working tree is used for exactly one thing:
 * slicing the published readers out of the published files, which are the subject.
 *
 * PRE-REGISTRATION.md is the contract. VOID on any battery failure, before any corpus figure.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { bodyOf, declBodies } from '../../../scripts/lib/decl-body.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 });
const say = (s) => { console.log(s); };
const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex').slice(0, 12);

const UNIT = 'docs/research/census-capture-publishes-success-only-2026-12-13';
const PIN_CENSUS = 'db38d53dcb58';   // census pin: K_SRC 8, K_ART 17, population 835
const PIN_P3 = '8c5e372ba85d';       // post-hoc 3 pin: as-published 11, widened 42, population 842
const PIN_M = 'd42b51ad7e48';        // measurement pin: HEAD at registration

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);
say(`pins  census=${PIN_CENSUS}  posthoc3=${PIN_P3}  measurement=${PIN_M}`);
say('');

// ─── §1 SUBJECT IDENTITY — slice the published readers, never re-type them ──────────────────────
const censusSrc = readFileSync(`${ROOT}${UNIT}/census-publish-success-only.mjs`, 'utf8');
const p3Src = readFileSync(`${ROOT}${UNIT}/posthoc3-comments-are-not-code-either.mjs`, 'utf8');

// Regex literals, anchored slice, asserted equal to their published text.
const sliceRegex = (src, n) => {
  const m = src.match(new RegExp(`const ${n} = /(.*)/;`));
  if (!m) throw new Error(`VOID: could not slice ${n} out of the published file`);
  return m[1];
};
const SRC_ACC = sliceRegex(censusSrc, 'K_ACC');
const SRC_WRITE = sliceRegex(censusSrc, 'K_WRITE');
if (SRC_ACC !== String.raw`\b(?:L|OUT|LINES|lines|out|log)\s*\.push\(`
  || SRC_WRITE !== String.raw`writeFileSync\([^)]*captures`) {
  throw new Error('VOID: published census key text moved');
}

// Function declarations, sliced WHOLE (head + body) so no parameter list is re-typed.
const sliceDecl = (src, n) => {
  const d = declBodies(src).find((x) => x.name === n);
  if (!d) throw new Error(`VOID: ${n} not found by declBodies`);
  const text = src.slice(d.headStart, d.bodyEnd + 1);
  if (bodyOf(src, n) !== d.body) throw new Error(`VOID: ${n} body disagrees with bodyOf`);
  return text;
};
const D_NONCODE = sliceDecl(p3Src, 'nonCodeSpans');
const D_WRITECALLS = sliceDecl(p3Src, 'writeCalls');
const D_MEMBER = sliceDecl(p3Src, 'member');
// L1: concise-body arrow, bodyOf() returns null for it by its own declared limits. Anchored slice.
if (bodyOf(p3Src, 'outsideAll') !== null) throw new Error('VOID: outsideAll is no longer a concise body — L1 assumed it is');
const mOutside = p3Src.match(/^const outsideAll = .*;$/m);
if (!mOutside) throw new Error('VOID: could not slice outsideAll');
const D_OUTSIDE = mOutside[0];

say('§1 sliced subject, sha256-12 of each slice (pin against these, do not re-slice):');
for (const [n, t] of [['K_ACC', SRC_ACC], ['K_WRITE', SRC_WRITE], ['nonCodeSpans', D_NONCODE],
  ['writeCalls', D_WRITECALLS], ['member', D_MEMBER], ['outsideAll (L1, anchored slice)', D_OUTSIDE]]) {
  say(`     ${String(t.length).padStart(5)} B  ${sha(t)}  ${n}`);
}

// Reassemble the sliced readers. SRC_ACC is a free variable inside the sliced `member`.
const build = new Function('SRC_ACC', `
${D_NONCODE}
${D_OUTSIDE}
${D_WRITECALLS}
${D_MEMBER}
return { nonCodeSpans, outsideAll, writeCalls, member };
`);
const R = build(SRC_ACC);
const K_ACC = new RegExp(SRC_ACC);
const K_WRITE = new RegExp(SRC_WRITE);
say('');

// ─── §2 pinned corpus readers ───────────────────────────────────────────────────────────────────
const treeAt = (pin) => sh(`git ls-tree -r --name-only ${pin} -- docs/research`).split('\n').filter(Boolean);
const showAt = (pin, path) => { try { return sh(`git show ${pin}:${path}`); } catch { return null; } };
const driversAt = (pin) => treeAt(pin).filter((p) => /\.(mjs|mts)$/.test(p));

// K_ART RE-IMPLEMENTED against the tree (L2). The published reader calls readdirSync on the working
// tree and cannot be pointed at a pin. P4 is the control that this is faithful.
const isErrByName = (f) => f.endsWith('.err') || /-stderr\.out$/.test(f);
function kArtAt(pin) {
  const byDir = new Map();
  for (const p of treeAt(pin)) {
    const m = p.match(/^(docs\/research\/[^/]+\/captures[^/]*)\/([^/]+)$/); // flat children only
    if (!m) continue;
    if (!byDir.has(m[1])) byDir.set(m[1], []);
    byDir.get(m[1]).push(m[2]);
  }
  // Any tracked path under a captures dir registers the dir, matching the census's own discovery.
  for (const p of treeAt(pin)) {
    const m = p.match(/^(docs\/research\/[^/]+\/captures[^/]*)\//);
    if (m && !byDir.has(m[1])) byDir.set(m[1], []);
  }
  const members = [], both = [], other = [];
  for (const d of [...byDir.keys()].sort()) {
    const files = byDir.get(d);
    const outs = files.filter((f) => f.endsWith('.out') && !isErrByName(f)).sort();
    const errs = files.filter(isErrByName);
    if (outs.length > 0 && errs.length === 0) members.push(`${d}  [${outs.join(', ')}]`);
    else if (outs.length > 0 && errs.length > 0) both.push(d);
    else other.push(d);
  }
  return { dirs: byDir.size, members, both, other };
}
const srcAsPublishedAt = (pin) => driversAt(pin).filter((p) => {
  const t = showAt(pin, p); return t !== null && K_ACC.test(t) && K_WRITE.test(t);
});
const srcWidenedAt = (pin) => driversAt(pin).filter((p) => {
  const t = showAt(pin, p); return t !== null && R.member(t, true);
});
const unitOf = (p) => p.split('/').slice(0, 3).join('/');

// ─── §3 KP / KN BATTERY — read BEFORE any corpus figure, VOID on any failure ───────────────────
const censusArt = kArtAt(PIN_CENSUS);
const censusArtPaths = censusArt.members.map((m) => m.split('  ')[0]);
const censusSrc8 = srcAsPublishedAt(PIN_CENSUS);
const censusSrcUnits = new Set(censusSrc8.map(unitOf));
const censusArtUnits = new Set(censusArtPaths.map(unitOf));
const kn7 = [...censusArtUnits].find((u) => !censusSrcUnits.has(u));

const CELLS = [
  ['KP-pin    a file known to exist at the census pin reads non-empty there',
    (showAt(PIN_CENSUS, `${UNIT}/census-publish-success-only.mjs`) || '').length > 100, true],
  ['KN-pin    THIS unit\'s own PREREG is ABSENT at the census pin (the fixture cannot join)',
    showAt(PIN_CENSUS, 'docs/research/unit-621crosstabwidened-2026-12-14/PRE-REGISTRATION.md') !== null, false],
  ['KP-art    unit-613/captures-addendum IS a K_ART member at the pin',
    censusArtPaths.includes('docs/research/unit-613membershipinteraction-2026-12-12/captures-addendum'), true],
  ['KN-art    unit-615cureaudit/captures is NOT (publishes both streams)',
    censusArtPaths.includes('docs/research/unit-615cureaudit-2026-12-12/captures'), false],
  ['KN-suffix unit-495lineendingguard/captures is NOT (carries the -stderr.out correction)',
    censusArtPaths.includes('docs/research/unit-495lineendingguard-2026-11-21/captures'), false],
  ['KP-join   unit-613 IS in cross-tab row 1 under the as-published key (the published 1)',
    [...censusSrcUnits].includes('docs/research/unit-613membershipinteraction-2026-12-12')
      && censusArtUnits.has('docs/research/unit-613membershipinteraction-2026-12-12'), true],
  ['KN-join   a K_ART unit with no K_SRC member is NOT in row 1 (the join can say NO)',
    kn7 !== undefined && !censusSrcUnits.has(kn7), true],
];
let fails = 0;
say('§3 KP/KN battery — VOID on any failure, read before any corpus figure:');
for (const [label, got, want] of CELLS) {
  const ok = got === want; if (!ok) fails += 1;
  say(`     ${ok ? 'OK  ' : 'FAIL'}  ${label}  (got ${got}, want ${want})`);
}
if (kn7 !== undefined) say(`     KN-join used: ${kn7}`);
if (fails > 0) throw new Error(`VOID: ${fails} of ${CELLS.length} battery cells failed — no figure below is readable`);
say(`§3 battery ${CELLS.length} of ${CELLS.length}`);
say('');

// ─── §4 DRIFT-INVARIANT CONTROLS, P1–P4 — pinned, cannot be refuted by anyone's commit ─────────
const pubSrcList = (() => {
  const out = readFileSync(`${ROOT}${UNIT}/captures/CENSUS.out`, 'utf8').split('\n');
  const i = out.findIndex((l) => l.startsWith('§5 K_SRC'));
  const r = []; for (let j = i + 1; j < out.length && out[j].startsWith('     '); j += 1) r.push(out[j].trim());
  return r;
})();
const pubArtList = (() => {
  const out = readFileSync(`${ROOT}${UNIT}/captures/CENSUS.out`, 'utf8').split('\n');
  const i = out.findIndex((l) => l.startsWith('§5 K_ART'));
  const r = []; for (let j = i + 1; j < out.length && out[j].startsWith('     '); j += 1) r.push(out[j].trim());
  return r;
})();

const p1count = censusSrc8.length === 8;
const p1list = JSON.stringify(censusSrc8) === JSON.stringify(pubSrcList);
const p3pubSrc = srcAsPublishedAt(PIN_P3);
const p3wide = srcWidenedAt(PIN_P3);
const FP2 = [`${UNIT}/addendum-grain-reach-and-quoting.mjs`, `${UNIT}/posthoc3-comments-are-not-code-either.mjs`];
const p4count = censusArt.members.length === 17;
const p4list = JSON.stringify(censusArt.members.map((m) => m.replace(/\s+/g, ' '))) === JSON.stringify(pubArtList.map((m) => m.replace(/\s+/g, ' ')));

const P = [];
P.push(['P1', 'sliced as-published key at census pin gives exactly 8, member list byte-identical',
  p1count && p1list, true, `count ${censusSrc8.length}, list-identical ${p1list}`]);
P.push(['P2', 'sliced as-published key at post-hoc 3 pin gives exactly 11',
  p3pubSrc.length === 11, true, `count ${p3pubSrc.length}`]);
P.push(['P3', 'sliced widened reader at post-hoc 3 pin gives exactly 42, the 2 named FPs absent',
  p3wide.length === 42 && FP2.every((f) => !p3wide.includes(f)), true,
  `count ${p3wide.length}, FPs present ${FP2.filter((f) => p3wide.includes(f)).length}`]);
P.push(['P4', 'tree-based K_ART at census pin gives exactly 17 dirs, member list byte-identical',
  p4count && p4list, true, `dirs ${censusArt.dirs}, K_ART ${censusArt.members.length}, list-identical ${p4list}`]);

say('§4 DRIFT-INVARIANT controls (pinned):');
for (const [id, label, got, want, note] of P) {
  say(`     ${got === want ? 'HIT    ' : 'REFUTED'}  ${id}  ${label}`);
  say(`              ${note}`);
}
if (!(p4count && p4list)) {
  say('');
  say('     P4 FAILED — per the PREREG this VOIDS the unit: a re-implemented K_ART reader that');
  say('     cannot reproduce the published member list is measuring something else.');
  for (let i = 0; i < Math.max(censusArt.members.length, pubArtList.length); i += 1) {
    const a = (censusArt.members[i] || '').replace(/\s+/g, ' '); const b = (pubArtList[i] || '').replace(/\s+/g, ' ');
    if (a !== b) { say(`       MINE ${a}`); say(`       PUB  ${b}`); }
  }
  throw new Error('VOID: P4 failed');
}
say('');

// ─── §5 DRIFT-SENSITIVE control P7, and CAPACITY P8 — printed BEFORE the differential ──────────
const driversM = driversAt(PIN_M);
say(`§5 P7 drift-sensitive, bound form: population at measurement pin = ${driversM.length} (>= 842 ? ${driversM.length >= 842})`);
const artM = kArtAt(PIN_M);
const artUnitsM = new Set(artM.members.map((m) => unitOf(m.split('  ')[0])));
const srcPubM = srcAsPublishedAt(PIN_M);
const srcPubUnitsM = new Set(srcPubM.map(unitOf));
const row1PubM = [...srcPubUnitsM].filter((u) => artUnitsM.has(u));
say(`§5 at measurement pin: K_ART dirs ${artM.members.length}, K_ART units ${artUnitsM.size}, as-published K_SRC ${srcPubM.length}`);
say(`§5 P8 CAPACITY for row 1 to grow = ${artUnitsM.size} K_ART units - ${row1PubM.length} already in row 1 = ${artUnitsM.size - row1PubM.length}`);
say('');

// ─── §6 THE MEASUREMENT — P5, a differential at ONE pin ────────────────────────────────────────
const srcWideM = srcWidenedAt(PIN_M);
const srcWideUnitsM = new Set(srcWideM.map(unitOf));
const row1WideM = [...srcWideUnitsM].filter((u) => artUnitsM.has(u));
const differential = row1WideM.length - row1PubM.length;

say('§6 CROSS-TAB AT THE MEASUREMENT PIN, both keys, same pin, so corpus drift cancels:');
say(`     row 1 (source shape AND no stderr ever published) under AS-PUBLISHED key: ${row1PubM.length}`);
for (const u of row1PubM.sort()) say(`        ${u}`);
say(`     row 1 under WIDENED key: ${row1WideM.length}`);
for (const u of row1WideM.sort()) say(`        ${u}`);
say(`     row 3 (no stderr, WITHOUT the source shape) as-published ${artUnitsM.size - row1PubM.length} -> widened ${artUnitsM.size - row1WideM.length}`);
say('');
say(`§6 P5 DIFFERENTIAL = ${row1WideM.length} - ${row1PubM.length} = ${differential}`);
say(`     ${differential > 0 ? 'HIT    ' : 'REFUTED'}  P5 registered: differential > 0, i.e. my own published reason FAILS`);
say(`     capacity was ${artUnitsM.size - row1PubM.length}, so this is ${differential} of ${artUnitsM.size - row1PubM.length} available units`);
say('');

// ─── §7 P6 — the published REASON, graded at MEMBER grain ──────────────────────────────────────
const added = srcWideM.filter((p) => !srcPubM.includes(p));
const addedInArtUnit = added.filter((p) => artUnitsM.has(unitOf(p)));
say(`§7 P6 the published reason, at MEMBER grain: "widening adds members in units that DO publish a stderr"`);
say(`     members added by the widening at this pin: ${added.length}`);
say(`     of those, in a unit that publishes NO stderr artefact (K_ART): ${addedInArtUnit.length}`);
for (const p of addedInArtUnit.sort()) say(`        ${p}`);
say(`     ${addedInArtUnit.length === 0 ? 'HELD   ' : 'REFUTED'}  P6 — the reason is REFUTED if ANY added member's unit publishes no stderr`);
say('');
say('§7 the new row-1 units the widening brings in, with the member that brings each in:');
for (const u of row1WideM.filter((u) => !row1PubM.includes(u)).sort()) {
  say(`     ${u}`);
  for (const p of srcWideM.filter((p) => unitOf(p) === u)) say(`        via ${p}${srcPubM.includes(p) ? ' (as-published too)' : ' (added by widening)'}`);
}
say('');
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
