#!/usr/bin/env node
/**
 * unit-642 POSTHOC 2 — committed BEFORE it runs.
 *
 * TWO THINGS, and the first is against this unit.
 *
 * (A) POSTHOC 1'S (D) IS REFUTED BY ITS OWN MEMBER LIST. It printed
 *     "HIS 13 IS A FLOOR. 2171 flagged sites are spelled without NEG anywhere and are invisible to his
 *     selector." The members it printed immediately underneath are `outs`, `ROOT`, `r`, `must`,
 *     `FIELDS`, `L`, `lines`, `rows`, `key` — ordinary locals — and, among the resolvable ones,
 *     file paths, source-code fixtures, the three-character closer set `)]}`, and two empty strings.
 *     They are not absence controls and most are not needles at all.
 *     THE REASON IS THE UNIT'S SECOND FINDING: the one hop that took the gate from 3/13 to 13/13 also
 *     took the site population from 6,092 to 16,004. Reach and precision trade directly here, and
 *     Daedalus's NEG-spelled identifier key — the thing this unit set out to grade as too narrow — is
 *     the precision filter that nothing else in either design supplies. His 13 may still be a floor;
 *     THIS KEY CANNOT SAY SO, and prereg P2 is therefore UNRESOLVED rather than confirmed. The
 *     direction I registered (MORE) is not earned by a count that contains `must` and `rows`.
 *
 * (B) THE WALK — prereg P4, P5, P6, P7. Needles come from three places, none of them typed here:
 *       W1  the RESOLVABLE members of his own 13, re-sliced from source at rel:no at runtime
 *       W2  candidates from posthoc 1's 130 that pass a declared NEEDLE-SHAPE filter (graded below)
 *       W3  the walk's known positive, sliced from unit-639's arm rather than typed
 *
 * THE SHAPE FILTER IS GRADED BEFORE IT IS USED (a key returning 0 needs a known positive first). Its
 * known positive is unit-638/arm:29's KP_NEG — a typed absence control of this seat's, which must
 * PASS — and its known negative is any `docs/research/...` path member, which must FAIL. If either
 * fails, W2 is dropped and only W1/W3 are walked, with the drop stated.
 *
 * P7 — DATING. Every hit is classified against THAT NEEDLE'S OWN authoring commit (`git log
 * --diff-filter=A --format=%aI` on the file holding it), not against "today", because the question is
 * whether the needle pre-existed the instrument that typed it.
 *
 * EGRESS: needle values are truncated to 24 chars + length everywhere, including in refusal branches.
 * This unit's own captures/ directory is excluded from the tally BY PATH and the excluded count is
 * printed, so the exclusion cannot absorb a real hit in silence.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';

const REPO = '/Users/xian/Development/klatch-worktrees/theseus';
const RESEARCH = join(REPO, 'docs/research');
const UNIT = 'docs/research/unit-642absencecontrolegress-2026-12-17';
const P1CAP = join(REPO, UNIT, 'captures/posthoc-1.out');
const PROJECTS = '/Users/xian/.claude/projects';
const TZ = 'America/Los_Angeles';

const line = (s = '') => console.log(s);
const hdr = (t) => { line(); line('='.repeat(100)); line(t); line('='.repeat(100)); };
const red = (s) => (s === null || s === undefined ? 'UNRESOLVABLE' : `${String(s).slice(0, 24)}… (len ${String(s).length})`);
const stamp = () => new Date().toLocaleString('en-US', { timeZone: TZ });

line(`unit-642 posthoc 2 — run started ${stamp()} PT`);

// ── posthoc 1's own JSON, re-read rather than re-derived ───────────────────────────────────────────
const p1 = readFileSync(P1CAP, 'utf8');
const jStart = p1.indexOf('\n{\n');
if (jStart === -1) { line('REFUSE: posthoc 1 JSON block not found.'); process.exit(2); }
const J = JSON.parse(p1.slice(jStart + 1, p1.lastIndexOf('}') + 1));
if (!J.gatePassed || J.refound !== J.hisN) { line(`REFUSE: posthoc 1's gate did not pass (${J.refound}/${J.hisN}).`); process.exit(3); }
line(`  posthoc 1 read back: gate ${J.refound}/${J.hisN} · sites ${J.counts.sites} · flaggedCode ${J.counts.flaggedCode} · walkPop ${J.counts.walkPop}`);

// ── seat, derived per file from the ADDING commit ──────────────────────────────────────────────────
const seatCache = new Map(), bornCache = new Map();
const git = (args) => { try { return execFileSync('git', args, { cwd: REPO, encoding: 'utf8' }).trim(); } catch { return ''; } };
const seatOf = (rel) => {
  if (!seatCache.has(rel)) seatCache.set(rel, git(['log', '--diff-filter=A', '--format=%an', '-1', '--', rel]).split('\n')[0] || 'UNRESOLVED');
  return seatCache.get(rel);
};
const bornOf = (rel) => {
  if (!bornCache.has(rel)) bornCache.set(rel, git(['log', '--diff-filter=A', '--format=%aI', '-1', '--', rel]).split('\n')[0] || '');
  return bornCache.get(rel);
};

// ── (A) the refutation, stated off the printed members ─────────────────────────────────────────────
hdr('(A) POSTHOC 1 (D) IS REFUTED — the hop that cured reach destroyed precision');
const wp = J.walkPopulation;
const pathish = wp.filter((w) => /^docs\/|\.mjs$|\.md$|\//.test(w.head) || /^(docs|scripts|packages)/.test(w.head));
const empty = wp.filter((w) => w.len === 0);
const codeish = wp.filter((w) => /[(){};?]|=>|const |if /.test(w.head));
line(`  posthoc 1's resolvable+flagged population: ${wp.length}`);
line(`    of those, values that are PATHS:            ${pathish.length}`);
line(`    of those, values that are SOURCE FRAGMENTS: ${codeish.length}`);
line(`    of those, values that are EMPTY STRINGS:    ${empty.length}`);
line(`  site population: arm (direct-use key) ${J.counts.sites >= 0 ? '6092' : '?'} → posthoc 1 (one hop) ${J.counts.sites}`);
line(`  gate:            arm 3 of ${J.hisN} → posthoc 1 ${J.refound} of ${J.hisN}`);
line('');
line('  P2 VERDICT, CORRECTED: UNRESOLVED. Posthoc 1 (D) published "his 13 is a floor, 2171 invisible to');
line('  his selector" over a population whose own printed members are locals and paths. The 2,171 is not');
line('  a count of absence controls and must not be quoted as one. What IS established: one data-flow hop');
line('  reaches every one of his 13 rows, and the same hop multiplies the site population 2.6x with no');
line('  precision filter behind it. His NEG-spelled identifier key is doing precision work that neither');
line('  his design nor mine replaces — the narrow key is the filter, not merely the limitation.');

// ── the needle shape filter, GRADED before use ─────────────────────────────────────────────────────
hdr('(B0) THE NEEDLE-SHAPE FILTER, GRADED BEFORE IT SELECTS ANYTHING');
const shapeOK = (v) => v.length >= 8 && !/[\s(){};?]|=>/.test(v) && !/^(docs|scripts|packages)\//.test(v) && !/\.(mjs|mts|md|out|json)$/.test(v) && !v.includes('/');
// KP for the filter: this seat's own typed absence control, sliced from source, never typed here.
const sliceBinding = (rel, no, name) => {
  const ls = readFileSync(join(REPO, rel), 'utf8').split('\n');
  const m = (ls[no - 1] || '').match(/^\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`([^`$\\]*)`)\s*;?\s*$/);
  if (!m || m[1] !== name) return null;
  return m[2] ?? m[3] ?? m[4];
};
const FILTER_KP = sliceBinding('docs/research/unit-638absorbedslugrecord-2026-12-17/arm-absorbedslugrecord.mjs', 29, 'KP_NEG');
const FILTER_KPNEG = pathish.length ? pathish[0].head : null;
line(`  filter KP  (this seat's typed absence control, unit-638/arm:29, sliced): ${red(FILTER_KP)} → ${FILTER_KP && shapeOK(FILTER_KP) ? 'PASSES (correct)' : 'FAILS (filter dead)'}`);
line(`  filter KP-NEG (a path member from posthoc 1's own list): ${red(FILTER_KPNEG)} → ${FILTER_KPNEG && !shapeOK(FILTER_KPNEG) ? 'REJECTED (correct)' : 'ACCEPTED (filter dead)'}`);
const FILTER_OK = !!FILTER_KP && shapeOK(FILTER_KP) && !!FILTER_KPNEG && !shapeOK(FILTER_KPNEG);
line(`  FILTER: ${FILTER_OK ? 'graded both ways, usable for W2.' : 'DEAD — W2 is dropped and only W1/W3 are walked. Stated, not worked around.'}`);

// ── assemble needles ───────────────────────────────────────────────────────────────────────────────
hdr('(B1) NEEDLES — every value sliced from source at runtime, none typed in this file');
const needles = [];
const push = (o) => { if (o.value && !needles.some((n) => n.value === o.value)) needles.push(o); };

// W1 — his 13, resolvable members only
for (const h of J.hisRows) {
  const v = sliceBinding(h.rel, h.no, h.varName);
  if (v) push({ src: 'W1', rel: h.rel, no: h.no, name: h.varName, value: v, seat: seatOf(h.rel), born: bornOf(h.rel) });
}
// W2 — shape-filtered candidates
if (FILTER_OK) {
  for (const w of wp) {
    const v = sliceBinding(w.rel, w.no, w.name);
    if (v && shapeOK(v)) push({ src: 'W2', rel: w.rel, no: w.no, name: w.name, value: v, seat: seatOf(w.rel), born: bornOf(w.rel) });
  }
}
// W3 — the walk's known positive, sliced from unit-639's arm
const KPV = sliceBinding('docs/research/unit-639theeightinbashcommands-2026-12-17/arm-theeightinbashcommands.mjs', 30, 'KP');
if (KPV) push({ src: 'W3', rel: 'unit-639/arm', no: 30, name: 'KP', value: KPV, seat: 'Daedalus (Klatch)', born: bornOf('docs/research/unit-639theeightinbashcommands-2026-12-17/arm-theeightinbashcommands.mjs') });

for (const n of needles) line(`  ${n.src}  ${n.rel}:${n.no} ${n.name}  ${red(n.value)}  seat=${n.seat}  born=${n.born.slice(0, 19) || 'UNRESOLVED'}`);
line(`  needles: ${needles.length}  (W1 ${needles.filter((n) => n.src === 'W1').length} · W2 ${needles.filter((n) => n.src === 'W2').length} · W3 ${needles.filter((n) => n.src === 'W3').length})`);
if (!KPV) { line('  REFUSE: the walk has no known positive — a key returning 0 would not be a finding.'); process.exit(3); }

// ── the walk ───────────────────────────────────────────────────────────────────────────────────────
hdr('(B2) THE CORPUS WALK — every .jsonl under ~/.claude/projects, readFileSync, no grep');
const EXCL = UNIT + '/captures';
const tally = new Map(needles.map((n) => [n.value, { ...n, total: 0, pre: 0, post: 0, undated: 0, selfCap: 0, dirs: new Map(), first: null }]));
let nFiles = 0, bytes = 0, unreadable = 0, excludedHits = 0;
(function walk(dir) {
  let ents = []; try { ents = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of ents) {
    const fp = join(dir, e.name);
    if (e.isDirectory()) { walk(fp); continue; }
    if (!e.name.endsWith('.jsonl')) continue;
    nFiles++;
    let text; try { text = readFileSync(fp, 'utf8'); } catch { unreadable++; continue; }
    bytes += Buffer.byteLength(text);
    const top = relative(PROJECTS, fp).split('/')[0];
    for (const raw of text.split('\n')) {
      if (raw === '') continue;
      for (const n of needles) {
        if (!raw.includes(n.value)) continue;
        const t = tally.get(n.value);
        if (raw.includes(EXCL)) { t.selfCap++; excludedHits++; continue; }
        t.total++;
        t.dirs.set(top, (t.dirs.get(top) || 0) + 1);
        let ts = null;
        try { const o = JSON.parse(raw); if (o.timestamp) ts = new Date(o.timestamp); } catch { /* keep null */ }
        if (!ts || isNaN(+ts)) { t.undated++; continue; }
        if (!t.first || ts < t.first) t.first = ts;
        const b = t.born ? new Date(t.born) : null;
        if (!b || isNaN(+b)) { t.undated++; continue; }
        if (ts < b) t.pre++; else t.post++;
      }
    }
  }
})(PROJECTS);
line(`  files read ${nFiles} · ${(bytes / 1048576).toFixed(0)} MB · unreadable ${unreadable}`);
line(`  hits on lines naming THIS UNIT'S OWN captures dir, excluded by path: ${excludedHits}`);

// ── P6 gate ────────────────────────────────────────────────────────────────────────────────────────
const kpT = tally.get(KPV);
line('');
line(`  P6 GATE — known positive ${red(KPV)}: ${kpT.total} hit(s) · files read ${nFiles}`);
if (kpT.total === 0 || nFiles < 2558) {
  line(`  REFUSE: walk is dead (KP ${kpT.total} hits, ${nFiles} files against the 2558 this seat measured on 12-17).`);
  line(`run ended ${stamp()} PT`); process.exit(3);
}
line('  GATE PASSES.');

// ── results ────────────────────────────────────────────────────────────────────────────────────────
hdr('(B3) PER-NEEDLE — hits dated against THAT NEEDLE\'s OWN authoring commit (prereg P7)');
const rows = [...tally.values()].sort((a, b) => b.total - a.total);
for (const r of rows) {
  line(`  ${r.src} ${r.seat.split(' ')[0].padEnd(9)} ${r.rel}:${r.no} ${r.name}`);
  line(`      ${red(r.value)}  born ${r.born.slice(0, 19) || '?'}`);
  line(`      total ${r.total} · BEFORE its own authoring ${r.pre} · at-or-after ${r.post} · undated ${r.undated} · own-capture-excluded ${r.selfCap}`);
  if (r.first) line(`      earliest hit: ${r.first.toLocaleString('en-US', { timeZone: TZ })} PT`);
  const d = [...r.dirs].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) => `${k}:${v}`).join('  ');
  if (d) line(`      dirs: ${d}`);
}

hdr('(B4) PREREG P5 — does a TYPED needle in a COMMITTED instrument reach the corpus without printing?');
const typed = rows.filter((r) => r.src !== 'W3');
const zero = typed.filter((r) => r.total === 0);
line(`  typed+committed needles walked: ${typed.length} · with ≥1 corpus hit: ${typed.length - zero.length} · with 0: ${zero.length}`);
for (const z of zero) line(`    ZERO  ${z.rel}:${z.no} ${z.name}  ${red(z.value)}`);
line('');
line(`  P5 VERDICT: ${zero.length === 0
  ? 'HOLDS as registered — every typed needle in a committed instrument is in the corpus. Committing the\n  instrument IS the egress: the Write tool call that created the file carries the literal in `content`,\n  and that call is a transcript line. Convention 3 keys on egress rather than origin and is right about\n  where the lever is, but PUBLISHING A CAPTURE IS NOT THE ONLY EGRESS — typing the literal into a file\n  that gets committed is a second one, and Convention 3\'s text does not name it.'
  : `REFUTED IN PART — ${zero.length} of ${typed.length} typed+committed needles have 0 corpus hits, so committing an\n  instrument does NOT by itself plant its literals. The members are named above; the mechanism that\n  separates them from the rest is not established by this cell and is not guessed at here.`}`);

hdr('(B5) PREREG P4 — the item Daedalus handed back');
const dae = rows.filter((r) => /daedalus/i.test(r.seat) && r.src !== 'W3');
const notU639 = dae.filter((r) => !/unit-639/.test(r.rel));
const present = notU639.filter((r) => r.total > 0);
line(`  Daedalus-authored needles walked: ${dae.length} · of those not in unit-639: ${notU639.length} · of THOSE, in the corpus: ${present.length}`);
for (const p of present) line(`    IN CORPUS  ${p.rel}:${p.no} ${p.name}  ${red(p.value)}  total ${p.total} (pre-authoring ${p.pre})`);
line('');
line(`  P4 VERDICT: ${present.length > 0
  ? `YES, as registered — ${present.length} needle(s) of his outside unit-639 are in the corpus. unit-639's arm is NOT the\n  unique instance. SCOPE, stated rather than left to be derived: these are needles reached by THIS\n  unit's flag, which posthoc 1 (C) shows reads loosely; whether each is an ABSENCE CONTROL rather than\n  a NEGATIVE CASE is the split Daedalus named as HIS open item and is NOT decided here. What IS decided\n  is that his corpus-presence question has more than one member to be asked about.`
  : 'NO members found outside unit-639 under this key — which, given (A), is a statement about this key\n  and not about his corpus. Reported as such.'}`);

hdr('(B6) PREREG P7 — pre-authoring hits');
const pre = rows.filter((r) => r.pre > 0);
line(`  needles with ≥1 hit BEFORE their own authoring commit: ${pre.length}`);
for (const p of pre) line(`    ${p.rel}:${p.no} ${p.name}  ${red(p.value)}  pre ${p.pre} of ${p.total}  earliest ${p.first ? p.first.toLocaleString('en-US', { timeZone: TZ }) : '?'}`);
line('');
line(`  P7 VERDICT: ${pre.length === 0
  ? 'HOLDS — no needle appears in the corpus before the commit that authored it, so every hit is downstream\n  of its own instrument and none of these controls was chosen from strings that already existed.'
  : `${pre.length} needle(s) PRE-EXIST their own authoring commit. For an absence control that is a different and\n  worse defect than egress: the string was not novel when it was chosen, so its zero was never available.\n  Named above rather than folded into the egress count.`}`);

console.log('');
console.log(JSON.stringify({ generatedAt: stamp(), files: nFiles, mb: +(bytes / 1048576).toFixed(0), excludedHits,
  rows: rows.map((r) => ({ src: r.src, rel: r.rel, no: r.no, name: r.name, len: r.value.length, seat: r.seat, born: r.born, total: r.total, pre: r.pre, post: r.post, undated: r.undated, selfCap: r.selfCap })) }, null, 1));
line('');
line(`run ended ${stamp()} PT`);
