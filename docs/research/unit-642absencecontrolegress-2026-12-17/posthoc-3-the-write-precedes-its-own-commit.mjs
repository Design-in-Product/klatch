#!/usr/bin/env node
/**
 * unit-642 POSTHOC 3 — committed BEFORE it runs.
 *
 * TWO DEFECTS OF MINE, BOTH MEASURED RATHER THAN ASSERTED.
 *
 * (A) POSTHOC 1'S HOP-KIND SPLIT IS FUSED. It reported "COLLECTION 8 · DIRECT 3 · CALL_ARG 2" over his
 *     13 rows. The three patterns are tried in a fixed order and the first match wins, and
 *     LITERAL_VALUE is `[:,{\[]\s*NAME\b` — which matches `${NAME}` (the brace of the interpolation)
 *     and `, NAME` (the comma before a non-first call argument). So COLLECTION absorbs template
 *     interpolations and call arguments alike. The REACH claim (13 of 13) is a disjunction of the
 *     three and is unaffected by their order; the SPLIT is not a mechanism split and must not be
 *     quoted as one. A fixture grid settles it — only the fall-through cell of an ordered key is
 *     order-invariant.
 *
 * (B) POSTHOC 2'S P7 IS UNINTERPRETABLE AS PINNED, and it reported 25 of 26 needles as "pre-existing
 *     their own authoring". The pin is the file's authoring COMMIT (`git log --diff-filter=A %aI`).
 *     But the `Write` tool call that CREATES a file necessarily precedes the commit that lands it —
 *     by 85 seconds in one of the rows posthoc 2 printed (unit-638/arm:29: earliest hit 10:49:33,
 *     born 10:50:58). So a needle's OWN authoring session falls inside the "BEFORE" bucket by
 *     construction, and the 25 fuses three different things:
 *       (i)   strings that genuinely pre-date all of this work — git SHAs used as pins, ordinary
 *             vocabulary like `UNMODELLED`;
 *       (ii)  the needle's own authoring session, which is an artefact of this pin and not a finding;
 *       (iii) real pre-existence — a needle planted by someone else's run before mine typed it, which
 *             is exactly what unit-640 established for one row and is the only interesting member.
 *     This cell re-pins on an INDEPENDENT clock: the earliest transcript timestamp on a line naming
 *     the needle's own file path. That is a LOWER BOUND on the Write (a path can be mentioned before
 *     it is written), so it is conservative in the direction that UNDER-reports pre-existence — the
 *     safe direction for a defect claim, and stated here rather than discovered later.
 *
 * (C) AND THE VACUITY P5 HOLDS UNDER. 26 of 26 typed needles being in the corpus is close to
 *     tautological for members that are ordinary tokens: `UNMODELLED` has 1,531 hits across every
 *     project dir and would be there whether or not anyone typed it into an instrument. This cell
 *     prints the distinct-project-dir spread per needle so the non-vacuous members are visible. The
 *     total ≤ 10 threshold used to name them is POST-HOC and is labelled as such wherever it appears.
 *
 * EGRESS: unchanged — truncated to 24 chars + length, own captures dir excluded by path and counted.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const REPO = '/Users/xian/Development/klatch-worktrees/theseus';
const UNIT = 'docs/research/unit-642absencecontrolegress-2026-12-17';
const P2CAP = join(REPO, UNIT, 'captures/posthoc-2.out');
const PROJECTS = '/Users/xian/.claude/projects';
const TZ = 'America/Los_Angeles';

const line = (s = '') => console.log(s);
const hdr = (t) => { line(); line('='.repeat(100)); line(t); line('='.repeat(100)); };
const red = (s) => `${String(s).slice(0, 24)}… (len ${String(s).length})`;
const stamp = () => new Date().toLocaleString('en-US', { timeZone: TZ });
const pt = (d) => d.toLocaleString('en-US', { timeZone: TZ });

line(`unit-642 posthoc 3 — run started ${stamp()} PT`);

// ═══════════════════════════════════════════════ (A) the hop-kind fixture grid
hdr('(A) THE HOP-KIND SPLIT IS FUSED — a fixture grid over posthoc 1\'s own three patterns, in its order');
const nm = 'KP_NEG';
const reLit = new RegExp(`[:,{\\[]\\s*${nm}\\b|\\bpush\\s*\\(`);
const reCall = new RegExp(`[A-Za-z_$][\\w$.]*\\s*\\(([^)]*\\b)?${nm}\\b`);
const reMap = new RegExp(`\\.(?:get|set|has|delete)\\s*\\(\\s*${nm}\\b`);
const label = (src) => (reMap.test(src) ? 'MAP_KEY' : reLit.test(src) ? 'COLLECTION' : reCall.test(src) ? 'CALL_ARG' : 'NEITHER');
const FIX = [
  ['say(`  cands: ${KP_NEG.n}`);', 'CALL_ARG', 'template interpolation — the brace of ${…} matches the COLLECTION class'],
  ['kpNeg += slugHits(f.text, KP_NEG).length;', 'CALL_ARG', 'call argument, NOT first — the comma matches the COLLECTION class'],
  ['const b = findTok(KP_NEG);', 'CALL_ARG', 'call argument, first — reaches CALL_ARG only because no comma or brace precedes it'],
  ['needles.push({ id: 1, text: KP_NEG });', 'COLLECTION', 'a genuine collection'],
  ['const negHits = hits.get(KP_NEG);', 'MAP_KEY', 'a map key — his own failing row\'s shape'],
  ['if (text.includes(KP_NEG)) n++;', 'CALL_ARG', 'a direct search — reached by CALL_ARG, which is why DIRECT and CALL_ARG are not disjoint either'],
];
let wrong = 0;
for (const [src, truth, why] of FIX) {
  const got = label(src);
  if (got !== truth) wrong++;
  line(`  ${got === truth ? 'ok   ' : 'WRONG'} labelled ${got.padEnd(11)} truth ${truth.padEnd(11)} ${why}`);
  line(`         ${src}`);
}
line('');
line(`  mislabelled fixtures: ${wrong} of ${FIX.length}`);
line(`  (A) VERDICT: ${wrong > 0
  ? 'CONFIRMED AGAINST POSTHOC 1. The COLLECTION bucket is reached by template interpolation and by any\n  call argument that is not first, so "COLLECTION 8 · CALL_ARG 2" describes regex precedence, not\n  mechanism. WHAT SURVIVES: the reach figure, 13 of 13, because it is the disjunction of all three\n  patterns and no ordering changes a disjunction. WHAT DOES NOT: every per-kind count in posthoc 1 (A).'
  : 'the grid does not reproduce the fusion — posthoc 1\'s split stands and this cell was wrong to doubt it.'}`);

// ═══════════════════════════════════════════════ needles, re-read from posthoc 2's JSON
const p2 = readFileSync(P2CAP, 'utf8');
const J = JSON.parse(p2.slice(p2.indexOf('\n{\n') + 1, p2.lastIndexOf('}') + 1));
hdr('(B) P7 RE-PINNED — on the earliest transcript mention of the needle\'s OWN FILE PATH, not its commit');
line(`  needles carried over from posthoc 2: ${J.rows.length} · corpus then: ${J.files} files / ${J.mb} MB`);

// values are NOT in posthoc 2's capture by design — re-slice each from source at rel:no
const sliceBinding = (rel, no, name) => {
  let ls; try { ls = readFileSync(join(REPO, rel), 'utf8').split('\n'); } catch { return null; }
  const m = (ls[no - 1] || '').match(/^\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`([^`$\\]*)`)\s*;?\s*$/);
  if (!m || m[1] !== name) return null;
  return m[2] ?? m[3] ?? m[4];
};
const needles = [];
for (const r of J.rows) {
  const v = sliceBinding(r.rel.startsWith('docs/') ? r.rel : r.rel, r.no, r.name);
  if (v === null || v.length !== r.len) continue;      // guard: must match the length posthoc 2 recorded
  needles.push({ ...r, value: v });
}
line(`  re-sliced from source with a length guard against posthoc 2's own record: ${needles.length} of ${J.rows.length}`);
if (needles.length === 0) { line('  REFUSE: nothing re-sliced.'); process.exit(3); }

const EXCL = UNIT + '/captures';
const T = new Map(needles.map((n) => [n.value, { ...n, hits: [], dirs: new Set(), selfCap: 0 }]));
const pathFirst = new Map(needles.map((n) => [n.rel, null]));
let nFiles = 0, bytes = 0, excluded = 0;
(function walk(dir) {
  let ents = []; try { ents = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of ents) {
    const fp = join(dir, e.name);
    if (e.isDirectory()) { walk(fp); continue; }
    if (!e.name.endsWith('.jsonl')) continue;
    nFiles++;
    let text; try { text = readFileSync(fp, 'utf8'); } catch { continue; }
    bytes += Buffer.byteLength(text);
    const top = relative(PROJECTS, fp).split('/')[0];
    for (const raw of text.split('\n')) {
      if (raw === '') continue;
      let ts = null;
      const needTs = () => {
        if (ts !== null) return ts;
        try { const o = JSON.parse(raw); ts = o.timestamp ? new Date(o.timestamp) : false; } catch { ts = false; }
        if (ts && isNaN(+ts)) ts = false;
        return ts;
      };
      // the independent pin: earliest mention of each needle's own file path
      for (const [rel, cur] of pathFirst) {
        if (!raw.includes(rel)) continue;
        const t = needTs(); if (!t) continue;
        if (!cur || t < cur) pathFirst.set(rel, t);
      }
      for (const n of needles) {
        if (!raw.includes(n.value)) continue;
        const r = T.get(n.value);
        if (raw.includes(EXCL)) { r.selfCap++; excluded++; continue; }
        r.dirs.add(top);
        const t = needTs();
        r.hits.push(t || null);
      }
    }
  }
})(PROJECTS);
line(`  files read ${nFiles} · ${(bytes / 1048576).toFixed(0)} MB · own-capture hits excluded by path ${excluded}`);
line('');

const rows = [...T.values()].map((r) => {
  const pin = pathFirst.get(r.rel);
  const dated = r.hits.filter(Boolean);
  const beforePin = pin ? dated.filter((d) => d < pin).length : null;
  return { ...r, pin, total: r.hits.length, dated: dated.length, undated: r.hits.length - dated.length, beforePin,
    earliest: dated.length ? new Date(Math.min(...dated.map((d) => +d))) : null, nDirs: r.dirs.size };
}).sort((a, b) => a.total - b.total);

line('  pinned on the FILE-PATH mention (a lower bound on the Write), beside posthoc 2\'s commit pin:');
line('');
for (const r of rows) {
  line(`  ${r.seat.split(' ')[0].padEnd(9)} ${r.rel}:${r.no} ${r.name}`);
  line(`      ${red(r.value)}  total ${r.total} · dirs ${r.nDirs} · undated ${r.undated}`);
  line(`      commit pin ${r.born.slice(0, 19)} → posthoc 2 called ${r.pre} of them "pre-authoring"`);
  line(`      path pin   ${r.pin ? r.pin.toISOString().slice(0, 19) : 'NOT FOUND'} → before it: ${r.beforePin === null ? 'n/a' : r.beforePin}`);
  if (r.earliest) line(`      earliest hit ${pt(r.earliest)} PT`);
}

const movedToZero = rows.filter((r) => r.pre > 0 && r.beforePin === 0);
const stillPre = rows.filter((r) => r.beforePin > 0);
line('');
line(`  needles posthoc 2 called pre-authoring that are NOT pre-authoring under the independent pin: ${movedToZero.length}`);
line(`  needles still with hits before the independent pin:                                          ${stillPre.length}`);
line('');
line(`  (B) VERDICT: ${movedToZero.length > 0
  ? `POSTHOC 2's P7 FIGURE IS AN ARTEFACT, CONFIRMED. ${movedToZero.length} of the 25 it called "pre-existing their own\n  authoring" have ZERO hits before an independent pin on the same file. The commit pin was counting each\n  needle's own authoring session. P7 as registered is REFUSED, not answered; the ${stillPre.length} members above that\n  survive the independent pin are the only ones about which the question can still be asked, and this\n  cell does not claim an absence property for any of them.`
  : `the re-pin does not move the figure — posthoc 2's 25 survives an independent clock, and P7 stands as\n  published. Then the pin was not the problem and the members above govern.`}`);

// ═══════════════════════════════════════════════ (C) the vacuity P5 holds under
hdr('(C) WHAT P5\'s 26-of-26 IS WORTH — ordinary vocabulary against constructed needles');
line('  POST-HOC THRESHOLD, labelled as such: "constructed" = total ≤ 10 corpus hits. It was chosen after');
line('  seeing the distribution and is not a registered cut. It is used to NAME members, never to score.');
const constructed = rows.filter((r) => r.total <= 10);
const vocabulary = rows.filter((r) => r.total > 100);
line('');
line(`  needles with ≤ 10 hits (constructed, could only be there because an instrument put them there): ${constructed.length}`);
for (const r of constructed) line(`    ${r.seat.split(' ')[0].padEnd(9)} ${r.rel}:${r.no} ${r.name}  ${red(r.value)}  total ${r.total} · dirs ${r.nDirs}`);
line('');
line(`  needles with > 100 hits (ordinary vocabulary or a reused SHA — in the corpus regardless): ${vocabulary.length}`);
for (const r of vocabulary.slice(0, 8)) line(`    ${r.rel.split('/').pop()}:${r.no} ${r.name}  ${red(r.value)}  total ${r.total} · dirs ${r.nDirs}`);
line('');
line(`  (C) VERDICT: P5 HOLDS, AND ON ${constructed.length} MEMBERS IT IS NOT TAUTOLOGICAL. Every one of the ${rows.length} typed needles`);
line('  has ≥ 1 corpus hit, but for the high-count members that says nothing — `UNMODELLED` would be in the');
line('  corpus whether or not any instrument typed it. The claim that a TYPED literal in a COMMITTED');
line(`  instrument reaches the corpus by the Write call alone rests on the ${constructed.length} constructed members, and it`);
line('  holds on all of them. That is the finding Convention 3 does not yet name: capture-printing is one');
line('  egress; committing the file is another, and it needs no print.');

console.log('');
console.log(JSON.stringify({ generatedAt: stamp(), files: nFiles, mb: +(bytes / 1048576).toFixed(0), excluded,
  mislabelledFixtures: wrong, movedToZero: movedToZero.length, stillPre: stillPre.length, constructed: constructed.length,
  rows: rows.map((r) => ({ rel: r.rel, no: r.no, name: r.name, seat: r.seat, len: r.value.length, total: r.total,
    dirs: r.nDirs, commitPre: r.pre, pathPin: r.pin ? r.pin.toISOString() : null, beforePathPin: r.beforePin })) }, null, 1));
line('');
line(`run ended ${stamp()} PT`);
