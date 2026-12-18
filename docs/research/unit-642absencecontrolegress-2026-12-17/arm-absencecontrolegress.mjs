#!/usr/bin/env node
/**
 * unit-642 ARM — committed BEFORE it runs.
 *
 * SOURCE CENSUS ONLY. The corpus walk is posthoc 1, so that a 4554 MB read cannot strand this cell's
 * figures inside a fire that times out.
 *
 * WHAT THIS GRADES: `unit-641/posthoc-2`'s population — a hand-typed `DEFS` array whose `varName`
 * column is drawn entirely from the spellings KP_NEG / KPNEG / OLD_KPNEG / FRESH_KPNEG, and whose
 * `seat` column is typed rather than derived. Prereg P1 (gate), P2 (floor), P3 (seat).
 *
 * THE ABSENCE FLAG THIS FILE BUILDS IS KNOWN-INCOMPLETE BY CONSTRUCTION, and that is deliberate.
 * It keys on a zero-assertion appearing on a line that names the binding — which is EXACTLY the key
 * that failed Daedalus's own gate in `unit-641/posthoc-2`, because the assertion in `unit-639/arm`
 * lives on a DERIVED variable (`negHits`) that does not carry the needle's name. Fixing that is one
 * data-flow hop and Daedalus named it as HIS open item; this file does not take it. What this file
 * can do that his cannot is say whether his key's POPULATION is a census, and that question does not
 * depend on the absence flag at all. P2 and P3 therefore stand even if the flag reproduces his failure
 * — and whether it does is itself a registered cell (P1), because the same blindness arrived at
 * independently is worth more than one report of it.
 *
 * EGRESS: every needle value printed is truncated to 24 chars + length. No absence-control literal
 * appears whole in this file or in its capture. This file contains NO needle literal of its own: the
 * 13 known positives are SLICED from his committed source, and the gate integer is SLICED from his
 * committed capture's own "(of N)" — neither is typed here. By prereg P5's own prediction, typing one
 * would plant it.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';

const REPO = '/Users/xian/Development/klatch-worktrees/theseus';
const RESEARCH = join(REPO, 'docs/research');
const HIS_SRC = join(RESEARCH, 'unit-641typednegativecontrolegress-2026-12-17/posthoc-2-absence-control-or-negative-case.mjs');
const HIS_CAP = join(RESEARCH, 'unit-641typednegativecontrolegress-2026-12-17/captures/posthoc-2.out');
const TZ = 'America/Los_Angeles';

const line = (s = '') => console.log(s);
const hdr = (t) => { line(); line('='.repeat(100)); line(t); line('='.repeat(100)); };
const red = (s) => (s === null ? 'UNRESOLVABLE' : `${s.slice(0, 24)}… (len ${s.length})`);
const stamp = () => new Date().toLocaleString('en-US', { timeZone: TZ });

line(`unit-642 arm — run started ${stamp()} PT`);

// ═══════════════════════════════════════════════════ (0) his 13, sliced — never typed
hdr('(0) HIS POPULATION, SLICED FROM HIS COMMITTED SOURCE — not typed here, and gated on his own capture');

const hisSrc = readFileSync(HIS_SRC, 'utf8').split('\n');
const defStart = hisSrc.findIndex((l) => /^const DEFS = \[/.test(l));
if (defStart === -1) { line('REFUSE: `const DEFS = [` not found in his source. Nothing below is comparable.'); process.exit(2); }
const his = [];
let unparsed = 0;
for (let i = defStart + 1; i < hisSrc.length; i++) {
  const raw = hisSrc[i];
  if (/^\];/.test(raw)) break;
  if (raw.trim() === '') continue;
  const m = raw.match(/^\s*\['([^']+)',\s*(\d+),\s*'([^']+)',\s*'([^']+)'\],?\s*$/);
  if (!m) { unparsed++; line(`  UNPARSED ROW ${i + 1}: ${raw.trim().slice(0, 80)}`); continue; }
  his.push({ rel: m[1], no: +m[2], varName: m[3], seatTyped: m[4] });
}
// gate integer sliced from HIS capture, not typed in this file
const hisCapLines = readFileSync(HIS_CAP, 'utf8').split('\n');
const ofN = hisCapLines.map((l) => l.match(/\(of (\d+)\)/)).find(Boolean);
if (!ofN) { line('REFUSE: could not slice "(of N)" from his capture; the gate integer would have to be typed.'); process.exit(2); }
const HIS_N = +ofN[1];
line(`  rows sliced from ${relative(REPO, HIS_SRC)}:${defStart + 2}- : ${his.length} · unparsed non-empty rows: ${unparsed}`);
line(`  gate integer sliced from ${relative(REPO, HIS_CAP)} "(of N)": ${HIS_N}`);
if (his.length !== HIS_N || unparsed !== 0) {
  line(`  REFUSE: sliced ${his.length} rows against his capture's ${HIS_N}, with ${unparsed} unparsed. A population`);
  line('  that does not close against its own published count cannot grade anything.');
  process.exit(3);
}
line(`  CLOSES: ${his.length} === ${HIS_N}, 0 unparsed.`);
const varSpellings = [...new Set(his.map((h) => h.varName))].sort();
line(`  distinct varName spellings in his column: ${varSpellings.length} — ${varSpellings.join(', ')}`);
line('  Every one of them contains the substring NEG. That is the selector this census is built to not share.');

// ═══════════════════════════════════════════════════ (1) the spelling-independent needle census
hdr('(1) NEEDLE-SITE CENSUS over every .mjs/.mts under docs/research — keyed on USE, not on NAME');

const files = [];
(function walk(dir) {
  let ents = [];
  try { ents = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of ents) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (/\.(mjs|mts)$/.test(e.name)) files.push(p);
  }
})(RESEARCH);
files.sort();
line(`  instrument files found: ${files.length}`);

// A NEEDLE SITE is a const/let binding whose initializer is string-valued, that is used somewhere in
// the same file in a SEARCH position. Definition printed so the key is auditable rather than implied.
const SEARCH = /\b(indexOf|includes|match|matchAll|test|exec|RegExp|search|startsWith|endsWith|split)\b/;
const ZERO = /(===?\s*0\b|!==?\s*0\b|\.length\s*===?\s*0|\bmust\s+(?:be|return|not)\b|\babsent\b|\bexpect(?:ed)?\s*0\b|\bREFUSE\b|>\s*0)/i;
const BIND = /^\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(.+?)\s*;?\s*$/;

// RESOLVABLE = the value is recoverable from source alone: a plain single-quoted/double-quoted/
// backticked literal with no interpolation and no concatenation. Anything else is UNRESOLVABLE here
// (runtime-assembled), which is the class unit-639's KPNEG sits in.
const LITERAL = /^(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`([^`$\\]*)`)$/;

let readOk = 0, unreadable = 0, bindings = 0;
const sites = [];
for (const fp of files) {
  let text;
  try { text = readFileSync(fp, 'utf8'); readOk++; } catch { unreadable++; continue; }
  const ls = text.split('\n');
  const rel = relative(REPO, fp);
  for (let i = 0; i < ls.length; i++) {
    const b = ls[i].match(BIND);
    if (!b) continue;
    const [, name, init] = b;
    const lit = init.match(LITERAL);
    // string-valued? a literal, or an expression that mentions a quote/backtick/fromCharCode
    const stringish = !!lit || /['"`]|String\.fromCharCode/.test(init);
    if (!stringish) continue;
    if (/^(?:\/|new RegExp)/.test(init)) continue;   // regexes are keys, not needles
    bindings++;
    const nameRe = new RegExp(`\\b${name.replace(/\$/g, '\\$')}\\b`);
    const uses = [];
    for (let j = 0; j < ls.length; j++) {
      if (j === i) continue;
      if (!nameRe.test(ls[j])) continue;
      uses.push({ no: j + 1, raw: ls[j].trim(), search: SEARCH.test(ls[j]), zero: ZERO.test(ls[j]) });
    }
    if (!uses.some((u) => u.search)) continue;       // not used to search anything → not a needle
    const value = lit ? (lit[1] ?? lit[2] ?? lit[3]) : null;
    sites.push({
      rel, no: i + 1, name, init, value,
      resolvable: value !== null,
      zeroLines: uses.filter((u) => u.zero),
      searchLines: uses.filter((u) => u.search),
    });
  }
}
line(`  files read ${readOk} · unreadable ${unreadable} · string-valued bindings examined ${bindings}`);
line(`  NEEDLE SITES (string-valued binding used in a search position): ${sites.length}`);
const flagged = sites.filter((s) => s.zeroLines.length > 0);
line(`  of those, ABSENCE-FLAGGED by this file's known-incomplete key (a zero-assertion on a line naming`);
line(`  the binding itself, no data-flow hop): ${flagged.length}`);
line(`  RESOLVABLE (value recoverable from source alone — the "typed" class prereg P5 is about): ${sites.filter((s) => s.resolvable).length}`);
line(`  UNRESOLVABLE (runtime-assembled — the class unit-639/arm:95 sits in): ${sites.filter((s) => !s.resolvable).length}`);

// ═══════════════════════════════════════════════════ (2) P1 — the gate
hdr('(2) P1 GATE — does this census re-find all of his rows, by FILE and LINE?');
let refound = 0;
for (const h of his) {
  const hit = sites.find((s) => s.rel === h.rel && s.no === h.no);
  const alt = sites.find((s) => s.rel === h.rel && s.name === h.varName);
  line(`  ${hit ? 'FOUND   ' : alt ? 'LINE-OFF' : 'MISSED  '} ${h.rel}:${h.no} ${h.varName}` +
       (!hit && alt ? `   → same name found at :${alt.no}` : ''));
  if (hit) refound++;
}
line('');
line(`  re-found by file+line: ${refound} of ${his.length}`);
const P1a = refound === his.length;

// the two-sided half: unit-639/arm's KP — a needle whose whole job is to be FOUND
const kpRow = sites.find((s) => /unit-639/.test(s.rel) && /arm-/.test(s.rel) && s.name === 'KP');
line('');
if (!kpRow) {
  line('  P1b NOT GRADEABLE: unit-639/arm\'s `KP` binding was not reached by this census at all, so this');
  line('  key cannot be asked whether it misfiles it. Reported rather than scored.');
} else {
  const misfiled = kpRow.zeroLines.length > 0;
  line(`  P1b: unit-639 arm \`KP\` at :${kpRow.no} — absence-flagged by this key: ${misfiled ? 'YES — MISFILED' : 'no'}`);
  if (misfiled) for (const z of kpRow.zeroLines.slice(0, 3)) line(`        :${z.no}  ${z.raw.slice(0, 96)}`);
}
// and the row his own gate failed on
const row95 = sites.find((s) => /unit-639/.test(s.rel) && /arm-/.test(s.rel) && /NEG/.test(s.name));
line('');
if (!row95) {
  line('  HIS FAILING ROW: unit-639/arm\'s KPNEG not reached by this census.');
} else {
  line(`  HIS FAILING ROW: unit-639/arm:${row95.no} \`${row95.name}\` — absence-flagged by THIS key: ${row95.zeroLines.length > 0 ? 'YES' : 'NO'}`);
  line(`    ${row95.zeroLines.length === 0
    ? 'SAME BLINDNESS, ARRIVED AT INDEPENDENTLY. His gate failed on this row for the reason he named —\n    the assertion lives on a derived variable — and this key, built without looking at his classifier,\n    reproduces it exactly. Every absence figure in this unit is refused on that basis; the POPULATION\n    figures (P2, P3) do not read the flag and stand.'
    : 'this key flags it where his did not — which would mean the two keys differ and the difference is\n    the finding. Printed below.'}`);
  for (const z of row95.zeroLines.slice(0, 3)) line(`      :${z.no}  ${z.raw.slice(0, 96)}`);
}

line('');
line(`  P1 VERDICT: ${P1a ? 'PASS on its first half — every one of his rows is re-found by file+line.' : `FAIL — ${his.length - refound} of his ${his.length} rows are NOT re-found. This key is narrower than his\n  somewhere, and until that is understood no count below is a census. REFUSING.`}`);
if (!P1a) { line(''); line(`run ended ${stamp()} PT`); process.exit(3); }

// ═══════════════════════════════════════════════════ (3) P2 — floor or census
hdr('(3) P2 — IS HIS 13 A CENSUS OR A FLOOR?');
const nonNeg = flagged.filter((s) => !/NEG/i.test(s.name));
line(`  absence-flagged needle sites, total: ${flagged.length}   (his population: ${his.length})`);
line(`  of those, whose binding name does NOT contain "NEG" — i.e. invisible to his selector: ${nonNeg.length}`);
line('');
line(`  P2 VERDICT: ${flagged.length > his.length
  ? `HIS ${his.length} IS A FLOOR, as registered. ${flagged.length} sites carry a zero-assertion on the binding's own name,\n  and ${nonNeg.length} of them are spelled without NEG anywhere in the identifier.`
  : `REFUTED AGAINST ME — ${flagged.length} ≤ ${his.length}. His naming-keyed selector is not short on this key.`}`);
line('');
line('  The non-NEG members, so the class is named and not merely counted (needle truncated):');
for (const s of nonNeg.slice(0, 40)) {
  line(`    ${s.rel}:${s.no}  ${s.name}  = ${red(s.value)}${s.resolvable ? '' : '  [runtime-assembled]'}`);
  line(`        zero-assertion at :${s.zeroLines[0].no}  ${s.zeroLines[0].raw.slice(0, 88)}`);
}
if (nonNeg.length > 40) line(`    … ${nonNeg.length - 40} more, all in the JSON block at the foot.`);

// ═══════════════════════════════════════════════════ (4) P3 — seat, derived
hdr('(4) P3 — SEAT, DERIVED FROM THE ADDING COMMIT RATHER THAN TYPED');
const seatCache = new Map();
const seatOf = (rel) => {
  if (seatCache.has(rel)) return seatCache.get(rel);
  let who = 'UNRESOLVED';
  try {
    const out = execFileSync('git', ['log', '--diff-filter=A', '--format=%an', '-1', '--', rel], { cwd: REPO, encoding: 'utf8' }).trim();
    if (out) who = out.split('\n')[0];
  } catch { who = 'UNRESOLVED'; }
  seatCache.set(rel, who);
  return who;
};
let agree = 0, disagree = 0;
for (const h of his) {
  const derived = seatOf(h.rel);
  const ok = derived.toLowerCase().includes(h.seatTyped.toLowerCase());
  if (ok) agree++; else disagree++;
  line(`  ${ok ? 'AGREES  ' : 'DIFFERS '} ${h.rel}:${h.no}  typed "${h.seatTyped}"  derived "${derived}"`);
}
line('');
line(`  P3 VERDICT: ${disagree === 0
  ? `PASS — his typed seat column agrees with the adding commit on all ${agree} rows. Typed and right.`
  : `${disagree} of ${his.length} DISAGREE. A finding against his table, not against this key; the adding commit governs.`}`);

// ═══════════════════════════════════════════════════ (5) hand-off to posthoc 1
hdr('(5) THE WALK POPULATION, HANDED TO POSTHOC 1 — Daedalus-authored, RESOLVABLE, absence-flagged');
const walkPop = sites
  .filter((s) => s.resolvable && s.zeroLines.length > 0 && seatOf(s.rel).toLowerCase().includes('daedalus'))
  .map((s) => ({ rel: s.rel, no: s.no, name: s.name, value: s.value }));
line(`  Daedalus-authored · resolvable · absence-flagged: ${walkPop.length}`);
for (const w of walkPop) line(`    ${w.rel}:${w.no}  ${w.name} = ${red(w.value)}`);
line('');
line('  NOT A POPULATION OF ABSENCE CONTROLS, and the capture says so here rather than in a limits');
line('  section: this is the ABSENCE-FLAGGED class, and (2) above records whether this flag reproduces');
line('  the blindness that failed his gate. Posthoc 1 walks these for prereg P5 — whether a TYPED needle');
line('  in a COMMITTED instrument is in the corpus regardless of printing — which is a question about');
line('  typed needles and does not require them to be absence controls. P4 needs the absence property');
line('  and will be answered by DIRECT INSPECTION of named sites, as Daedalus answered it for unit-639.');

hdr('(6) MACHINE-READABLE — full site list for posthoc 1, values truncated');
console.log(JSON.stringify({
  generatedAt: stamp(),
  hisRows: his,
  counts: {
    files: readOk, bindings, needleSites: sites.length, absenceFlagged: flagged.length,
    resolvable: sites.filter((s) => s.resolvable).length,
    unresolvable: sites.filter((s) => !s.resolvable).length,
    nonNegFlagged: nonNeg.length, refound, hisN: HIS_N,
  },
  walkPopulation: walkPop.map((w) => ({ ...w, value: red(w.value) })),
  flaggedAll: flagged.map((s) => ({ rel: s.rel, no: s.no, name: s.name, value: red(s.value), resolvable: s.resolvable, zeroAt: s.zeroLines.map((z) => z.no) })),
}, null, 1));

line('');
line(`run ended ${stamp()} PT`);
