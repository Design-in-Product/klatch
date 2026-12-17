#!/usr/bin/env node
// unit-640 posthoc 3 — committed BEFORE it runs.
//
// WHY IT EXISTS: posthoc 2 closed two of my defects and opened three more cells, two of which refute
// something posthoc 1 published.
//
//   (2) VOIDED ITSELF, and the reason is the lesson posthoc 1 had already written down and then
//   failed to apply one cell later. To avoid typing posthoc 1's KP-NEG literal, posthoc 2
//   reconstructed it as `norm(rows[0].slug) + 'zz'` — off HIS TABLE'S SLUG COLUMN, which posthoc 1
//   itself had flagged as PADDED AND TRUNCATED. `rows[0].slug` is
//   `…_floor_verdicts_cannot`, cut short of `…_cannot_move`. So posthoc 2 searched for
//   `…cannotzz`, found 0, and reported "the needle is absent after all" about a needle that was
//   never posthoc 1's. The self-planting account is UNVERIFIED, not refuted. Cell (A) settles it off
//   the UNTRUNCATED member.
//
//   (3) REFUTED POSTHOC 1'S (B) FOR ONE OF THE TWO ROWS. `a_key_compared_…` has 3 PRE-TODAY lines
//   that name it with no `feedback_`-prefixed canonical anywhere on the line; `execfilesync_…` has 0.
//   So the substring account — "every hit attests the canonical" — holds for one row and not the
//   other, and posthoc 1 (B) asserted it for both. Cell (B) prints a window around each of the 3 so
//   the mechanism is named rather than guessed at.
//
//   (4) REFUTED THE PURE-ALIAS READING. The declared kebab spellings have 5 and 6 pre-today lines.
//   Cell (C) dates and contextualises each, because "a record exists" and "a record exists that is
//   not an agent measuring this very store" are different claims and only the second one is
//   interesting.
//
// NOTHING in this file is keyed off his truncated column. The two alias bullets are re-harvested from
// the live store; the KP-NEG base is sliced from this unit's own arm capture, which prints full keys.

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const REPO = '/Users/xian/Development/klatch-worktrees/theseus';
const MY_ARM = join(REPO, 'docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/captures/arm.out');
const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const PROJECTS = '/Users/xian/.claude/projects';
const TZ = 'America/Los_Angeles';
const TODAY = new Date().toLocaleDateString('en-US', { timeZone: TZ });
const ZZ = String.fromCharCode(122, 122);

const norm = (s) => s.trim().toLowerCase().replace(/-/g, '_').replace(/\.md$/, '');

console.log(`unit-640 posthoc 3 — run started ${new Date().toLocaleString('en-US', { timeZone: TZ })} PT`);
console.log('');

// --- re-harvest the two prefix-dropped alias bullets from the LIVE STORE --------------------------
console.log('='.repeat(100));
console.log('(0) THE TWO ALIAS BULLETS, RE-HARVESTED FROM THE LIVE STORE — no truncated column anywhere');
console.log('='.repeat(100));
const pairs = [];
let blockFiles = 0, bulletsSeen = 0;
for (const name of readdirSync(STORE).filter((f) => f.endsWith('.md')).sort()) {
  const text = readFileSync(join(STORE, name), 'utf8');
  if (!text.includes('Absorbed slugs')) continue;
  blockFiles++;
  const lines = text.split('\n');
  let i = lines.findIndex((l) => l.includes('Absorbed slugs'));
  while (i < lines.length && !/^\s*-\s/.test(lines[i])) i++;
  for (; i < lines.length && /^\s*-\s/.test(lines[i]); i++) {
    bulletsSeen++;
    const toks = [...lines[i].matchAll(/`([^`]+)`/g)].map((m) => m[1].trim());
    if (toks.length < 2) continue;
    for (const alias of toks.slice(1)) {
      if (norm(alias) === norm(toks[0])) continue;                 // the 6 that fold onto their canonical
      pairs.push({ declared: alias, canonical: toks[0], variant: norm(alias), file: name, line: i + 1 });
    }
  }
}
console.log(`  block-bearing entries ${blockFiles} · bullets ${bulletsSeen} · prefix-dropped aliases ${pairs.length}`);
for (const p of pairs) console.log(`    ${p.file}:${p.line}  declared \`${p.declared}\`  canonical \`${p.canonical}\``);
if (pairs.length !== 2) { console.log('  REFUSE: expected exactly 2; the population moved and nothing below is comparable.'); process.exit(3); }
const kebabCanon = (c) => c.replace(/_/g, '-');
console.log('');

// --- slice the UNTRUNCATED member for the KP-NEG reconstruction ----------------------------------
const myLines = readFileSync(MY_ARM, 'utf8').split('\n');
const eHdr = myLines.findIndex((l) => /^\s*ENTITY-KEYED \(canonical only\):/.test(l));
if (eHdr === -1) { console.log('REFUSE: entity-keyed header not found.'); process.exit(2); }
const firstMine = myLines[eHdr + 1].match(/^\s+MINE-ONLY (\S+)\s*$/)?.[1];
if (!firstMine) { console.log('REFUSE: could not slice the first MINE-ONLY key.'); process.exit(2); }
const OLD_KPNEG = `${firstMine}${ZZ}`;
const FRESH_KPNEG = `${firstMine}${String.fromCharCode(113, 120, 55, 118, 106)}`;
console.log(`  KP-NEG base, sliced UNTRUNCATED from ${MY_ARM.replace(REPO + '/', '')}:${eHdr + 2}: \`${firstMine}\``);
console.log(`  posthoc 2 built its base off his table column instead and got: \`${norm('feedback_a_reached_threshold_on_existence_legs_and_floor_verdicts_cannot')}\` — ${firstMine.length} chars vs 72, a ${firstMine.length - 72}-char difference`);
console.log('');

const KP = 'topic_pins_revs_and_frozen_readings';
const needles = [
  { key: 'KP', s: KP },
  { key: 'OLD_KPNEG', s: OLD_KPNEG },
  { key: 'FRESH_KPNEG', s: FRESH_KPNEG },
  ...pairs.map((p) => ({ key: `VARIANT:${p.variant}`, s: p.variant, exclude: p.canonical, window: true })),
  ...pairs.map((p) => ({ key: `DECLARED:${p.declared}`, s: p.declared, exclude: kebabCanon(p.canonical), window: true })),
];
const tally = new Map(needles.map((n) => [n.key, { ...n, total: 0, pre: 0, today: 0, undated: 0, byDir: new Map(), hits: [] }]));

// --- walk ----------------------------------------------------------------------------------------
let depth1 = 0, deeper = 0, bytes = 0, unreadable = 0;
const walk = (dir, depth) => {
  let entries = [];
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    const fp = join(dir, e.name);
    if (e.isDirectory()) { walk(fp, depth + 1); continue; }
    if (!e.name.endsWith('.jsonl')) continue;
    if (depth === 1) depth1++; else deeper++;
    let text;
    try { text = readFileSync(fp, 'utf8'); } catch { unreadable++; continue; }
    bytes += Buffer.byteLength(text);
    for (const line of text.split('\n')) {
      if (line === '') continue;
      for (const n of needles) {
        const at = line.indexOf(n.s);
        if (at === -1) continue;
        const t = tally.get(n.key);
        t.total++;
        let cls = 'undated', stamp = 'Invalid Date';
        try {
          const o = JSON.parse(line);
          const d = new Date(o.timestamp);
          if (o.timestamp && !isNaN(d.getTime())) {
            stamp = d.toLocaleDateString('en-US', { timeZone: TZ });
            cls = stamp === TODAY ? 'today' : 'pre';
          }
        } catch { /* undated */ }
        t[cls]++;
        const pd = relative(PROJECTS, dir).split('/')[0];
        t.byDir.set(pd, (t.byDir.get(pd) || 0) + 1);
        if (n.window && cls === 'pre' && (!n.exclude || !line.includes(n.exclude)) && t.hits.length < 12) {
          t.hits.push({ stamp, dir: pd, file: e.name, window: line.slice(Math.max(0, at - 140), at + n.s.length + 140) });
        }
      }
    }
  }
};
for (const d of readdirSync(PROJECTS)) {
  let st; try { st = statSync(join(PROJECTS, d)); } catch { continue; }
  if (st.isDirectory()) walk(join(PROJECTS, d), 1);
}
console.log('='.repeat(100));
console.log('(1) CORPUS AND GATES');
console.log('='.repeat(100));
console.log(`  .jsonl depth-1 ${depth1} · deeper ${deeper} · total ${depth1 + deeper} · ${(bytes / 1048576).toFixed(0)} MB · unreadable ${unreadable}`);
const kpT = tally.get('KP'), freshT = tally.get('FRESH_KPNEG');
console.log(`  KP '${KP}' → ${kpT.total}  ${kpT.total >= 1 ? 'PASS' : 'FAIL'}`);
console.log(`  FRESH KP-NEG (runtime-assembled off the UNTRUNCATED member, printed truncated) '…${FRESH_KPNEG.slice(-20)}' → ${freshT.total}  ${freshT.total === 0 ? 'PASS' : 'FAIL'}`);
if (!(kpT.total >= 1 && freshT.total === 0)) { console.log('  GATES FAIL — nothing below is interpretable.'); process.exit(3); }
console.log('  GATES PASS');
console.log('');

// --- (A) the self-planting, settled ---------------------------------------------------------------
console.log('='.repeat(100));
console.log('(A) WAS POSTHOC 1\'S KP-NEG SELF-PLANTED? — reconstructed off the untruncated member');
console.log('='.repeat(100));
const oldT = tally.get('OLD_KPNEG');
console.log(`  posthoc 1 required it ABSENT and found 4. Posthoc 2, off the truncated column, found 0.`);
console.log(`  this reconstruction finds: ${oldT.total} — pre-${TODAY} ${oldT.pre} · ${TODAY} ${oldT.today} · UNDATED ${oldT.undated}`);
for (const [d, n] of [...oldT.byDir.entries()].sort((a, b) => b[1] - a[1])) console.log(`    ${n} × ${d}`);
const selfOnly = oldT.total > 0 && oldT.pre === 0 && [...oldT.byDir.keys()].every((d) => d.includes('theseus'));
console.log(`  (A) VERDICT: ${oldT.total === 0
  ? 'ABSENT even off the untruncated member — so posthoc 1\'s 4 hits were on something else again, and\n  the gate failure has a third account this cell has not found. Reported open.'
  : selfOnly ? `CONFIRMED. Every occurrence is dated ${TODAY}, in this seat's own project directory, and there are\n  ZERO pre-today occurrences. The string did not exist on this machine until this instrument typed\n  it. A TYPED negative control is not a negative control when the corpus contains the transcript of\n  typing it — and the cure is the one used here, a needle assembled from char codes at runtime.`
  : `the ${oldT.total} occurrences are not confined to today and this seat (${oldT.pre} pre-today). Self-planting is at\n  most part of the account; the dirs are above.`}`);
console.log('');

// --- (B) the 3 pre-today standalone lines ----------------------------------------------------------
console.log('='.repeat(100));
console.log('(B) THE PRE-TODAY LINES THAT NAME A VARIANT WITHOUT ITS CANONICAL — windowed, so the');
console.log('    mechanism is named rather than guessed');
console.log('='.repeat(100));
for (const p of pairs) {
  const t = tally.get(`VARIANT:${p.variant}`);
  console.log(`  \`${p.variant}\` — total ${t.total} · pre ${t.pre} · today ${t.today} · undated ${t.undated} · pre-today lines with NO canonical: ${t.hits.length}`);
  for (const h of t.hits) console.log(`    [${h.stamp}] ${h.dir}\n      …${h.window.replace(/\s+/g, ' ')}…`);
  if (t.hits.length === 0) console.log('    (none — for this member every pre-today record carries the canonical on the same line)');
  console.log('');
}
console.log('  (B) NOTE: posthoc 1 (B) asserted the substring account for BOTH rows. Whichever row shows');
console.log('  pre-today standalone lines above is a row for which that assertion was broader than its cell.');
console.log('');

// --- (C) the declared kebab spelling, dated and windowed --------------------------------------------
console.log('='.repeat(100));
console.log('(C) THE DECLARED KEBAB SPELLING\'S PRE-TODAY RECORDS — what are they, actually?');
console.log('='.repeat(100));
for (const p of pairs) {
  const t = tally.get(`DECLARED:${p.declared}`);
  console.log(`  \`${p.declared}\` — total ${t.total} · pre-${TODAY} ${t.pre} · ${TODAY} ${t.today} · UNDATED ${t.undated}`);
  console.log(`    by project dir: ${[...t.byDir.entries()].sort((a, b) => b[1] - a[1]).map(([d, n]) => `${n}×${d}`).join(' · ')}`);
  for (const h of t.hits) console.log(`    [${h.stamp}] ${h.dir}\n      …${h.window.replace(/\s+/g, ' ')}…`);
  console.log('');
}
console.log('  (C) The question each window answers: is this a record of the FILE having existed under');
console.log('  the kebab spelling, or a record of an AGENT naming the alias token while measuring this');
console.log('  very store? Only the first would make the kebab spelling more than a link alias.');
console.log('');
console.log(`run ended ${new Date().toLocaleString('en-US', { timeZone: TZ })} PT`);
