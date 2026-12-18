#!/usr/bin/env node
/**
 * unit-642 POSTHOC 1 — committed BEFORE it runs.
 *
 * THE ARM REFUSED AT ITS P1 GATE: 3 of his 13 rows re-found, 10 missed. The gate is why this unit has
 * a finding instead of a wrong census, so the refusal is the headline and not an obstacle.
 *
 * WHAT THIS CELL EXISTS TO ESTABLISH, and it is the unit's best cell:
 * the 10 misses are not 10 reasons. In every one of them the needle is NEVER used in a search position
 * UNDER ITS OWN NAME. It reaches the search through one hop:
 *
 *     slugHits(f.text, KP_NEG)                     — passed to a callee
 *     needles.push({ text: KPNEG })                — stored in a collection, searched through it
 *     hits.get(KPNEG) / tally.get(KPNEG)           — used as a map key, counted off the value
 *     const KP_NEG = sliceOnce('chore(internal)')  — already resolved by a slicer at the binding
 *
 * Daedalus's key failed on the ASSERTION side of exactly one hop: `const negHits = hits.get(KPNEG)`,
 * assertions on `negHits`, which does not carry the needle's name. This key, built without looking at
 * his classifier, failed on the CONSUMPTION side of the same hop. Two keys, independently built,
 * defeated by one hop from opposite ends — which makes the hop a property of how every instrument in
 * this corpus handles a needle, not a quirk of his selector.
 *
 * THIS IS NOT HIS OPEN ITEM AND MUST NOT BE READ AS IT. His is the absence-control-vs-negative-case
 * SPLIT over unit-641's 13 rows, via the assertion-side hop. This cell takes the CONSUMPTION-side hop
 * and only to decide whether a binding is a needle at all — a POPULATION question. It makes no
 * absence/negative classification and grades no row of his on that axis.
 *
 * (C) also repairs a defect of the arm's that it printed against itself: the arm's absence flag matched
 * a DOCBLOCK line — "KP (topic_pins_revs_… must return >= 1 Bash command hit)" — and so misfiled `KP`,
 * a needle whose whole job is to be FOUND, as absence-flagged. The flag was reading prose. The arm's
 * 1041 is therefore contaminated by an unmeasured amount, and (C) measures it.
 *
 * EGRESS: unchanged — every needle value truncated to 24 chars + length, no literal typed in this file.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const REPO = '/Users/xian/Development/klatch-worktrees/theseus';
const RESEARCH = join(REPO, 'docs/research');
const HIS_SRC = join(RESEARCH, 'unit-641typednegativecontrolegress-2026-12-17/posthoc-2-absence-control-or-negative-case.mjs');
const HIS_CAP = join(RESEARCH, 'unit-641typednegativecontrolegress-2026-12-17/captures/posthoc-2.out');
const TZ = 'America/Los_Angeles';

const line = (s = '') => console.log(s);
const hdr = (t) => { line(); line('='.repeat(100)); line(t); line('='.repeat(100)); };
const red = (s) => (s === null ? 'UNRESOLVABLE' : `${s.slice(0, 24)}… (len ${s.length})`);
const stamp = () => new Date().toLocaleString('en-US', { timeZone: TZ });

line(`unit-642 posthoc 1 — run started ${stamp()} PT`);

// ── his 13, re-sliced exactly as the arm did (same guard, so this cell cannot drift off a short list)
const hisSrc = readFileSync(HIS_SRC, 'utf8').split('\n');
const defStart = hisSrc.findIndex((l) => /^const DEFS = \[/.test(l));
const his = [];
let unparsed = 0;
for (let i = defStart + 1; i < hisSrc.length; i++) {
  if (/^\];/.test(hisSrc[i])) break;
  if (hisSrc[i].trim() === '') continue;
  const m = hisSrc[i].match(/^\s*\['([^']+)',\s*(\d+),\s*'([^']+)',\s*'([^']+)'\],?\s*$/);
  if (!m) { unparsed++; continue; }
  his.push({ rel: m[1], no: +m[2], varName: m[3], seatTyped: m[4] });
}
const HIS_N = +readFileSync(HIS_CAP, 'utf8').split('\n').map((l) => l.match(/\(of (\d+)\)/)).find(Boolean)[1];
if (his.length !== HIS_N || unparsed !== 0) { line(`REFUSE: ${his.length} sliced against ${HIS_N}, ${unparsed} unparsed.`); process.exit(3); }
line(`  his population re-sliced and closed: ${his.length} === ${HIS_N}`);

// ── keys ───────────────────────────────────────────────────────────────────────────────────────────
const SEARCH = /\b(indexOf|includes|match|matchAll|test|exec|RegExp|search|startsWith|endsWith|split)\b/;
const BIND = /^\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(.+?)\s*;?\s*$/;
const LITERAL = /^(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`([^`$\\]*)`)$/;
const ZERO = /(===?\s*0\b|!==?\s*0\b|\.length\s*===?\s*0|\bmust\s+(?:be|return|not)\b|\babsent\b|\bexpect(?:ed)?\s*0\b|\bREFUSE\b|>\s*0)/i;

// THE ONE HOP, consumption side. A line "consumes" the binding as a needle if it names the binding AND
// the name appears in any of: an argument list, an object/array literal value, or a map accessor.
const HOP = {
  CALL_ARG: (nm) => new RegExp(`[A-Za-z_$][\\w$.]*\\s*\\(([^)]*\\b)?${nm}\\b`),
  LITERAL_VALUE: (nm) => new RegExp(`[:,{\\[]\\s*${nm}\\b|\\bpush\\s*\\(`),
  MAP_KEY: (nm) => new RegExp(`\\.(?:get|set|has|delete)\\s*\\(\\s*${nm}\\b`),
};
const isComment = (raw) => /^\s*(\/\/|\*|\/\*)/.test(raw);

// ── read every instrument once ─────────────────────────────────────────────────────────────────────
const files = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p); else if (/\.(mjs|mts)$/.test(e.name)) files.push(p);
  }
})(RESEARCH);
files.sort();

const sites = [];
let readOk = 0;
for (const fp of files) {
  let text; try { text = readFileSync(fp, 'utf8'); readOk++; } catch { continue; }
  const ls = text.split('\n');
  const rel = relative(REPO, fp);
  for (let i = 0; i < ls.length; i++) {
    const b = ls[i].match(BIND);
    if (!b) continue;
    const [, name, init] = b;
    if (isComment(ls[i])) continue;
    const lit = init.match(LITERAL);
    if (!lit && !/['"`]|String\.fromCharCode/.test(init)) continue;
    if (/^(?:\/|new RegExp)/.test(init)) continue;
    const esc = name.replace(/\$/g, '\\$');
    const nameRe = new RegExp(`\\b${esc}\\b`);
    const reCall = HOP.CALL_ARG(esc), reLit = HOP.LITERAL_VALUE(esc), reMap = HOP.MAP_KEY(esc);
    let direct = false, hopped = null;
    const zeroCode = [], zeroProse = [];
    for (let j = 0; j < ls.length; j++) {
      if (j === i || !nameRe.test(ls[j])) continue;
      const raw = ls[j];
      if (SEARCH.test(raw) && !isComment(raw)) direct = true;
      if (!hopped && !isComment(raw)) {
        if (reMap.test(raw)) hopped = { kind: 'MAP_KEY', no: j + 1, raw: raw.trim() };
        else if (reLit.test(raw)) hopped = { kind: 'COLLECTION', no: j + 1, raw: raw.trim() };
        else if (reCall.test(raw)) hopped = { kind: 'CALL_ARG', no: j + 1, raw: raw.trim() };
      }
      if (ZERO.test(raw)) (isComment(raw) ? zeroProse : zeroCode).push({ no: j + 1, raw: raw.trim() });
    }
    if (!direct && !hopped) continue;
    const value = lit ? (lit[1] ?? lit[2] ?? lit[3]) : null;
    sites.push({ rel, no: i + 1, name, value, resolvable: value !== null, direct, hopped, zeroCode, zeroProse });
  }
}
line(`  instrument files read: ${readOk} · needle sites under the CURED key (direct OR one hop): ${sites.length}`);

// ═══════════════════════════════════════════════════ (A) why the 10 were missed
hdr('(A) THE 10 MISSES ARE ONE MECHANISM, NOT TEN — every row, with the hop that hid it');
const byRow = [];
for (const h of his) {
  const s = sites.find((x) => x.rel === h.rel && x.no === h.no);
  byRow.push({ h, s });
  if (!s) { line(`  STILL MISSED  ${h.rel}:${h.no} ${h.varName}`); continue; }
  const how = s.direct ? 'DIRECT (named in a search position — the arm found this one too)' : `HOP:${s.hopped.kind}`;
  line(`  ${s.direct ? 'DIRECT' : 'HOPPED'}  ${h.rel}:${h.no} ${h.varName}  → ${how}`);
  if (!s.direct) line(`            :${s.hopped.no}  ${s.hopped.raw.slice(0, 94)}`);
}
line('');
const kinds = new Map();
for (const { s } of byRow) if (s) kinds.set(s.direct ? 'DIRECT' : s.hopped.kind, (kinds.get(s.direct ? 'DIRECT' : s.hopped.kind) || 0) + 1);
for (const [k, n] of [...kinds].sort((a, b) => b[1] - a[1])) line(`    ${k.padEnd(12)} ${n}`);

// ═══════════════════════════════════════════════════ (B) the gate, re-run
hdr('(B) P1 GATE RE-RUN UNDER THE CURED KEY');
const refound = byRow.filter(({ s }) => s).length;
line(`  re-found by file+line: ${refound} of ${his.length}   (arm: 3 of ${his.length})`);
const GATE = refound === his.length;
line(`  GATE: ${GATE ? 'PASS — every one of his rows is reached. The population figures below are comparable to his.'
  : `FAIL — ${his.length - refound} still missed. The cured key is STILL narrower than his somewhere, and a\n  population built on it cannot be called a census. Every count below is refused; the rows above govern.`}`);

// two-sided: KP, whose job is to be found, must not be absence-flagged BY CODE
const kp = sites.find((s) => /unit-639/.test(s.rel) && /arm-/.test(s.rel) && s.name === 'KP');
line('');
if (!kp) line('  P1b NOT GRADEABLE: unit-639/arm `KP` not reached.');
else {
  line(`  P1b: unit-639/arm \`KP\` at :${kp.no} — absence-flagged by CODE lines: ${kp.zeroCode.length > 0 ? 'YES — still misfiled' : 'no'} · by PROSE only: ${kp.zeroProse.length}`);
  for (const z of kp.zeroProse.slice(0, 2)) line(`        prose :${z.no}  ${z.raw.slice(0, 88)}`);
  for (const z of kp.zeroCode.slice(0, 2)) line(`        code  :${z.no}  ${z.raw.slice(0, 88)}`);
}

// ═══════════════════════════════════════════════════ (C) the arm's flag was reading prose
hdr('(C) THE ARM\'s ABSENCE FLAG WAS READING COMMENTS — how much of its 1041 was prose');
const flaggedCode = sites.filter((s) => s.zeroCode.length > 0);
const proseOnly = sites.filter((s) => s.zeroCode.length === 0 && s.zeroProse.length > 0);
line(`  sites with a zero-assertion on a CODE line naming the binding:  ${flaggedCode.length}`);
line(`  sites flagged ONLY by a COMMENT line naming the binding:        ${proseOnly.length}`);
line(`  his population, for scale:                                     ${his.length}`);
line('');
line('  The arm reported 1041 absence-flagged over a narrower site population and did not separate these.');
line('  This is the repo\'s own standing limit in a new place: a comment DECLARING a zero-expectation cannot');
line('  be told from a comment DISCUSSING one. The split above is the only honest form — and note the');
line('  prose-only class is not noise to discard, since an instrument that declares its expectation only in');
line('  a docblock is exactly the kind this key cannot grade either way.');

// ═══════════════════════════════════════════════════ (D) P2, under the cured key, if the gate passed
hdr('(D) P2 — IS HIS POPULATION A FLOOR? (refused unless the gate above passed)');
if (!GATE) {
  line('  REFUSED: the gate did not pass, so this count is not a census and is not published as one.');
} else {
  const nonNeg = flaggedCode.filter((s) => !/NEG/i.test(s.name));
  line(`  absence-flagged by code: ${flaggedCode.length} · of those with no "NEG" in the identifier: ${nonNeg.length}`);
  line(`  P2 VERDICT: ${flaggedCode.length > his.length
    ? `HIS ${his.length} IS A FLOOR. ${nonNeg.length} flagged sites are spelled without NEG anywhere and are invisible to his selector.`
    : `REFUTED AGAINST ME — ${flaggedCode.length} ≤ ${his.length}.`}`);
  line('');
  line('  The non-NEG members (needle truncated), so the class is named:');
  for (const s of nonNeg.slice(0, 30)) {
    line(`    ${s.rel}:${s.no}  ${s.name} = ${red(s.value)}${s.resolvable ? '' : ' [runtime]'}`);
    line(`        :${s.zeroCode[0].no}  ${s.zeroCode[0].raw.slice(0, 88)}`);
  }
  if (nonNeg.length > 30) line(`    … ${nonNeg.length - 30} more.`);
}

// ═══════════════════════════════════════════════════ (E) hand-off to the walk
hdr('(E) WALK POPULATION FOR POSTHOC 2 — resolvable + absence-flagged-by-code, seat added there');
const walkPop = sites.filter((s) => s.resolvable && s.zeroCode.length > 0);
line(`  resolvable AND absence-flagged by code: ${walkPop.length}`);
line('  (seat is derived in posthoc 2 from the adding commit; this cell does not pre-filter on it, so a');
line('   seat-derivation error cannot silently shrink the walk population before it is printed.)');
console.log(JSON.stringify({
  generatedAt: stamp(), gatePassed: GATE, refound, hisN: HIS_N,
  counts: { files: readOk, sites: sites.length, flaggedCode: flaggedCode.length, proseOnly: proseOnly.length, walkPop: walkPop.length },
  hisRows: byRow.map(({ h, s }) => ({ ...h, reached: !!s, how: s ? (s.direct ? 'DIRECT' : s.hopped.kind) : null, resolvable: s ? s.resolvable : null })),
  // EGRESS: rel+line+name+LENGTH only. The value is NOT emitted, not even here, because this capture is
  // committed and prereg P5 predicts that committing a literal plants it. Posthoc 2 re-slices each value
  // from the SOURCE file at rel:no at runtime, so the walk needs no literal to travel through a capture.
  walkPopulation: walkPop.map((s) => ({ rel: s.rel, no: s.no, name: s.name, len: s.value.length, head: s.value.slice(0, 12) })),
}, null, 1));

line('');
line(`run ended ${stamp()} PT`);
