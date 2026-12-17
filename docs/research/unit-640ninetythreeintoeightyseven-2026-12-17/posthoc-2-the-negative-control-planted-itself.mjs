#!/usr/bin/env node
// unit-640 posthoc 2 — committed BEFORE it runs.
//
// WHY IT EXISTS: posthoc 1 cell (C) REFUSED, correctly, and both reasons are mine.
//
//   DEFECT 1 — the negative control planted itself in the population it searches.
//   My KP-NEG was the literal string `…_cannot_movezz`, TYPED into posthoc 1's source. The corpus
//   this unit searches is `~/.claude/projects/**/*.jsonl` — which is the transcript of this very
//   session, including the tool call that wrote that source file. So by the time the gate ran, the
//   string it required to be absent was present 4 times, and the gate failed on a needle it had
//   created. Daedalus's identical KP-NEG passed at 13:22 PT; the difference is not luck and not
//   timing — a needle assembled at runtime never appears in the instrument's own bytes. This is a
//   second form of my own standing lesson about reporting an unattested member through a channel the
//   measurement reads.
//
//   DEFECT 2 — my corpus was 454 files narrower than his, and I did not notice because the figure
//   looked plausible. `readdirSync(projectDir)` is not a walk: 454 of 2558 `.jsonl` live in
//   `<session-id>/subagents/` subdirectories (and deeper, under `subagents/workflows/`). His arm read
//   2556; mine read 2104 / 4170 MB against his 4534 MB. The direction is the bad one — a narrower
//   corpus UNDER-counts hits, which is exactly what flatters a "no record anywhere" verdict.
//
//   DEFECT 3, which posthoc 1 could not have seen and this one must handle: the unit-640 PRE-REGISTRATION
//   types both kebab alias spellings as literals. So THOSE needles are self-planted in today's
//   transcript too. Any "the alias spelling has no record" claim must therefore be partitioned by
//   date, with UNDATED reported as its own class rather than folded into either side — his §4.3
//   defect, which I am not going to re-make one unit later.
//
// CELLS: (0) corpus, walked · (1) gates on a runtime-assembled needle · (2) the self-planting,
// measured · (3) variant-without-canonical, dated · (4) the declared kebab spelling, dated.

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const REPO = '/Users/xian/Development/klatch-worktrees/theseus';
const HIS_ARM = join(REPO, 'docs/research/unit-639theeightinbashcommands-2026-12-17/captures/arm.out');
const PROJECTS = '/Users/xian/.claude/projects';
const TZ = 'America/Los_Angeles';
const TODAY = new Date().toLocaleDateString('en-US', { timeZone: TZ });

const norm = (s) => s.trim().toLowerCase().replace(/-/g, '_').replace(/\.md$/, '');
const kebab = (s) => s.replace(/_/g, '-');
// Suffixes assembled from char codes so that NO needle requiring absence exists as a literal in this
// file, in this session's transcript, or anywhere else on the machine.
const ZZ = String.fromCharCode(122, 122);
const FRESH = String.fromCharCode(113, 120, 55, 118, 106);

console.log(`unit-640 posthoc 2 — run started ${new Date().toLocaleString('en-US', { timeZone: TZ })} PT`);
console.log(`today, in ${TZ}, read from the clock in this process: ${TODAY}`);
console.log('');

// --- slice his 8 rows, and derive the two alias pairs from them (nothing typed) -------------------
const hisLines = readFileSync(HIS_ARM, 'utf8').split('\n');
const tHdr = hisLines.findIndex((l) => /^slug \(declared spelling\)/.test(l));
if (tHdr === -1) { console.log('REFUSE: his (4) table header not found.'); process.exit(2); }
const rows = [];
for (let i = tHdr + 1; i < hisLines.length; i++) {
  if (hisLines[i].trim() === '') break;
  const m = hisLines[i].match(/^(\S+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*$/);
  if (m) rows.push({ slug: m[1], p1: +m[2], p2: +m[3], p5: +m[4] });
}
if (rows.length !== 8) { console.log(`REFUSE: expected 8 rows, sliced ${rows.length}.`); process.exit(3); }
// The two alias rows are the ones whose declared spelling is kebab AND lacks the feedback prefix.
const aliasRows = rows.filter((r) => r.slug.includes('-') && !r.slug.startsWith('feedback'));
console.log(`his rows sliced: ${rows.length} · of them, kebab-declared and prefix-dropped: ${aliasRows.length}`);
if (aliasRows.length !== 2) { console.log('REFUSE: expected exactly 2 alias rows.'); process.exit(3); }
const PAIRS = aliasRows.map((r) => ({ declared: r.slug, variant: norm(r.slug), canonical: `feedback_${norm(r.slug)}`, row: r }));
for (const p of PAIRS) console.log(`  declared \`${p.declared}\` → variant \`${p.variant}\` → canonical \`${p.canonical}\``);
console.log('');

// The gate KP is a slug known to be written by the heredoc path; the KP-NEGs are assembled here.
const KP = 'topic_pins_revs_and_frozen_readings';
const OLD_KPNEG = `${norm(rows[0].slug)}${ZZ}`;          // reconstructs posthoc 1's needle WITHOUT typing it
const FRESH_KPNEG = `${norm(rows[0].slug)}${FRESH}`;     // has never existed as a literal anywhere

const needles = [
  { key: 'KP', s: KP, canonical: null },
  { key: 'OLD_KPNEG', s: OLD_KPNEG, canonical: null },
  { key: 'FRESH_KPNEG', s: FRESH_KPNEG, canonical: null },
  ...PAIRS.map((p) => ({ key: `VARIANT:${p.variant}`, s: p.variant, canonical: p.canonical })),
  ...PAIRS.map((p) => ({ key: `DECLARED:${p.declared}`, s: p.declared, canonical: kebab(p.canonical) })),
];
const tally = new Map(needles.map((n) => [n.key, { ...n, total: 0, dated: { pre: 0, today: 0, undated: 0 }, byDir: new Map(), without: { pre: 0, today: 0, undated: 0 }, samples: [] }]));

// --- (0) corpus, WALKED --------------------------------------------------------------------------
let dirs = 0, depth1 = 0, deeper = 0, bytes = 0, unreadable = 0;
const walk = (dir, depth, projectDir) => {
  let entries = [];
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    const fp = join(dir, e.name);
    if (e.isDirectory()) { walk(fp, depth + 1, projectDir ?? e.name); continue; }
    if (!e.name.endsWith('.jsonl')) continue;
    if (depth === 1) depth1++; else deeper++;
    let text;
    try { text = readFileSync(fp, 'utf8'); } catch { unreadable++; continue; }
    bytes += Buffer.byteLength(text);
    for (const line of text.split('\n')) {
      if (line === '') continue;
      for (const n of needles) {
        if (!line.includes(n.s)) continue;
        const t = tally.get(n.key);
        t.total++;
        // date class: UNDATED is its own class, never folded into either side (his §4.3 defect)
        let cls = 'undated';
        try {
          const o = JSON.parse(line);
          const d = new Date(o.timestamp);
          if (o.timestamp && !isNaN(d.getTime())) cls = d.toLocaleDateString('en-US', { timeZone: TZ }) === TODAY ? 'today' : 'pre';
        } catch { /* cls stays undated */ }
        t.dated[cls]++;
        const pd = relative(PROJECTS, dir).split('/')[0];
        t.byDir.set(pd, (t.byDir.get(pd) || 0) + 1);
        if (n.canonical !== null && !line.includes(n.canonical)) {
          t.without[cls]++;
          if (t.samples.length < 6) t.samples.push({ cls, dir: pd, file: e.name, snippet: line.slice(0, 220) });
        }
      }
    }
  }
};
for (const d of readdirSync(PROJECTS)) {
  let st; try { st = statSync(join(PROJECTS, d)); } catch { continue; }
  if (!st.isDirectory()) continue;
  dirs++;
  walk(join(PROJECTS, d), 1, d);
}
console.log('='.repeat(100));
console.log('(0) CORPUS — walked, not listed');
console.log('='.repeat(100));
console.log(`  project dirs ${dirs} · .jsonl at depth 1 ${depth1} · .jsonl deeper (subagents/, workflows/) ${deeper} · total ${depth1 + deeper}`);
console.log(`  ${(bytes / 1048576).toFixed(0)} MB read · unreadable ${unreadable}`);
console.log(`  posthoc 1 reached ${depth1}-ish files and 4170 MB; the ${deeper} deeper files are the ones its non-walk missed.`);
console.log(`  his unit-639 arm reported 2556 files / 4534 MB, so this walk is now at or above his reach.`);
console.log('');

// --- (1) gates ------------------------------------------------------------------------------------
console.log('='.repeat(100));
console.log('(1) GATES — on a needle assembled at runtime, so the instrument cannot have planted it');
console.log('='.repeat(100));
const kpT = tally.get('KP'), freshT = tally.get('FRESH_KPNEG');
console.log(`  KP          '${KP}' → ${kpT.total} line(s)  ${kpT.total >= 1 ? 'PASS' : 'FAIL'}`);
console.log(`  FRESH KP-NEG (runtime-assembled, printed truncated on purpose) '…${FRESH_KPNEG.slice(-24)}' → ${freshT.total} line(s)  ${freshT.total === 0 ? 'PASS' : 'FAIL'}`);
const gateOk = kpT.total >= 1 && freshT.total === 0;
console.log(`  GATES ${gateOk ? 'PASS — a zero below is readable.' : 'FAIL — nothing below is interpretable.'}`);
console.log('');

// --- (2) the self-planting, measured -----------------------------------------------------------
console.log('='.repeat(100));
console.log('(2) THE SELF-PLANTING, MEASURED — posthoc 1\'s own KP-NEG, reconstructed not typed');
console.log('='.repeat(100));
const oldT = tally.get('OLD_KPNEG');
console.log(`  posthoc 1 required this needle to be ABSENT and found 4. This walk finds ${oldT.total}.`);
console.log(`  date classes: pre-${TODAY} ${oldT.dated.pre} · ${TODAY} ${oldT.dated.today} · UNDATED ${oldT.dated.undated}`);
console.log(`  by project dir:`);
for (const [d, n] of [...oldT.byDir.entries()].sort((a, b) => b[1] - a[1])) console.log(`    ${n} × ${d}`);
const mineOnly = [...oldT.byDir.keys()].every((d) => d.includes('klatch-worktrees-theseus'));
console.log(`  (2) VERDICT: ${oldT.total === 0 ? 'the needle is absent after all — the posthoc 1 failure is NOT explained by self-planting and needs another account.'
  : mineOnly ? `every occurrence is in this seat's own project directory and dated ${TODAY}: the gate failed on a string its own instrument wrote into the corpus minutes earlier. A TYPED negative control is not a negative control when the corpus includes the transcript of typing it.`
  : 'the occurrences are NOT confined to this seat\'s project dir — self-planting is at most part of the account; the dirs are listed above.'}`);
console.log('');

if (!gateOk) { console.log('=== GATES FAILED — cells (3) and (4) are not printed. ==='); process.exit(3); }

// --- (3) variant without canonical ----------------------------------------------------------------
console.log('='.repeat(100));
console.log('(3) DOES ANY LINE NAME THE VARIANT WITHOUT THE CANONICAL THAT CONTAINS IT?');
console.log('='.repeat(100));
let standalonePre = 0;
for (const p of PAIRS) {
  const t = tally.get(`VARIANT:${p.variant}`);
  console.log(`  \`${p.variant}\`  (his P2 scored ${p.row.p2} commands, his P5 scored ${p.row.p5} file_paths for this row)`);
  console.log(`    lines containing it: ${t.total} — pre-${TODAY} ${t.dated.pre} · ${TODAY} ${t.dated.today} · UNDATED ${t.dated.undated}`);
  console.log(`    of those, naming it WITHOUT \`${p.canonical}\` on the same line: pre ${t.without.pre} · today ${t.without.today} · undated ${t.without.undated}`);
  standalonePre += t.without.pre;
  for (const s of t.samples) console.log(`      STANDALONE [${s.cls}] ${s.dir}: ${s.snippet}`);
}
console.log('');
console.log(`  (3) VERDICT: ${standalonePre === 0
  ? 'ZERO lines dated before today name either variant without the canonical that contains it. Every\n  pre-today record his P2 and P5 columns scored for these two rows is a record of the CANONICAL\n  being read, written or named. A containment key on a needle that is a suffix of another name\n  reports the longer name\'s record under the shorter name\'s heading.'
  : `${standalonePre} pre-today line(s) name a variant with no canonical on the line, printed above. The\n  substring account is incomplete and (B) of posthoc 1 must be read against them.`}`);
console.log('');

// --- (4) the declared kebab spelling ---------------------------------------------------------------
console.log('='.repeat(100));
console.log('(4) AND THE DECLARED KEBAB SPELLING ITSELF — does it have any record predating today?');
console.log('='.repeat(100));
console.log(`  (This cell is the one unit-640's own PRE-REGISTRATION contaminated by typing both spellings`);
console.log(`  as literals. That is why it is dated, and why today's column is reported rather than removed.)`);
let declaredPre = 0;
for (const p of PAIRS) {
  const t = tally.get(`DECLARED:${p.declared}`);
  console.log(`  \`${p.declared}\` → lines ${t.total} — pre-${TODAY} ${t.dated.pre} · ${TODAY} ${t.dated.today} · UNDATED ${t.dated.undated}`);
  const dirsToday = [...t.byDir.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  console.log(`    by project dir (top 4): ${dirsToday.map(([d, n]) => `${n}×${d}`).join(' · ')}`);
  declaredPre += t.dated.pre;
}
console.log('');
console.log(`  (4) VERDICT: ${declaredPre === 0
  ? 'the declared kebab alias spelling has NO record on this machine predating today, under either\n  channel. It exists in exactly one place: the parenthetical on its own bullet. Which is consistent\n  with it being what the block says it is — a link alias — and not a filename that ever existed.'
  : `${declaredPre} line(s) predating today name a declared kebab spelling. It is NOT purely a link alias;\n  the dirs are listed above and the claim in (3) is scoped accordingly.`}`);
console.log('');
console.log(`run ended ${new Date().toLocaleString('en-US', { timeZone: TZ })} PT`);
