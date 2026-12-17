#!/usr/bin/env node
/**
 * unit-639 POSTHOC 2 — committed before it runs.
 *
 * FOUR CELLS. ONE IS A DEFECT IN THIS UNIT'S OWN DECONTAMINATION DEVICE; TWO ARE THE REAL PLACEMENT
 * OF THE TWO MEMBERS POSTHOC 1 FOUND; ONE REFRAMES WHAT "ABSORBED" MEANS AND IS CHECKABLE LIVE.
 *
 * (A) `Invalid Date` — MY DATE PARTITION IS BROKEN IN THE DIRECTION THAT INVENTS CONTAMINATION.
 *     Posthoc 1 printed rows reading `TODAY  Invalid Date`. `new Date(bad).toLocaleDateString(...)`
 *     does NOT throw — it returns the STRING "Invalid Date" — so both the arm's `localDateOf` and
 *     posthoc 1's `ldate` have a `catch` that never fires and a `|| fileDate` fallback that never
 *     runs. And `"Invalid Date" < "2026-12-17"` is FALSE (0x49 > 0x32), so **every record with an
 *     unparseable or absent timestamp was filed in the 12/17+ bucket.** The partition is the one
 *     device in this unit that separates evidence from self-attestation, and it silently routes
 *     undated records to the self-attestation side. Note the direction: it UNDER-states pre-12/17
 *     evidence and OVER-states contamination, so no NO branch was flattered — but the arm's
 *     "this session and his both name all 8 today" reads as measured and is partly an artefact.
 *     Re-partitioned here with an `isNaN(getTime())` test and an explicit UNDATED bucket that is
 *     reported as its own class rather than folded into either side.
 *
 * (B) BOTH MEMBERS POSTHOC 1 FOUND ARE IN THIS SEAT'S OWN PUBLISHED 86 — so where did Theseus's set
 *     difference put them? His arithmetic closes in both directions (79+8=87, 79+7=86), so his
 *     partition is a true partition and they cannot be missing from it. If they are in his BOTH 79,
 *     then some OTHER declared slug matched them, and the kebab slug in his MINE-ONLY is a SECOND,
 *     near-duplicate declaration of an entry already counted. Tested by reading the live store's
 *     declared blocks for the underscore spelling.
 *
 * (C) WHY HIS POSTHOC 4 SPELLING GUARD COULD NOT SEE IT: a dropped `feedback_` prefix is NINE
 *     characters. His distance reader was graded at d=1 (KP) and d=49 (KP-NEG) and his mine-only
 *     sweep reported "8 safe". A 9-character prefix deletion sits between those two grades and is
 *     not a typo — it is a different naming convention. Measured here, per member, against my 86.
 *
 * (D) WHAT "ABSORBED" NAMES. The one exact-spelling Bash hit in the whole unit writes
 *     `## feedback_a_kp_covers_…` as a SECTION HEADING inside topic_vacuous_gates_and_guards.md —
 *     not as a filename. If the topic files head their sections with slug names, then an
 *     `**Absorbed slugs**` block may be listing its own section headings, and "was this ever a
 *     standalone file?" is a DIFFERENT question from "is it declared absorbed?". Checked by reading
 *     the live topic files.
 *
 * GATES: (A) needs no gate (it is arithmetic on a string the capture already printed). (B)/(D) read
 * the live store and print what they find. (C) carries a distance-reader KP in BOTH directions, and
 * refuses if either fails.
 */

import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PROJECTS = '/Users/xian/.claude/projects';
const STORE = join(PROJECTS, '-Users-xian-Development-klatch', 'memory');
const CAP635 = new URL('../unit-635nofieldbucket-2026-12-16/captures/posthoc-1.txt', import.meta.url);
const CAP638 = new URL('../unit-638absorbedslugrecord-2026-12-17/captures/posthoc-3.out', import.meta.url);
const TODAY_LOCAL = '2026-12-17';

const out = [];
const line = (s = '') => { out.push(s); console.log(s); };
const hdr = (s) => { line(); line('='.repeat(100)); line(s); line('='.repeat(100)); };
const stamp = () => new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });
line(`unit-639 posthoc 2 — run started ${stamp()} PT`);

// ── members, re-sliced, same guards
const capL = readFileSync(CAP638, 'utf8').split('\n');
const hi = capL.findIndex((l) => /MINE ONLY — declared absorbed, never named in any file_path:\s*\d+/.test(l));
const declared638 = Number(capL[hi].match(/:\s*(\d+)\s*$/)[1]);
const members = [];
for (let i = hi + 1; i < capL.length; i++) {
  const m = capL[i].match(/^\s{4}([A-Za-z0-9._-]+)\s+\[declared at ([^\]]+)\]\s*$/);
  if (m) { members.push(m[1]); continue; }
  if (capL[i].trim() === '') continue;
  break;
}
if (members.length !== declared638 || members.includes('.append-index.mjs')) { line('REFUSE: member guard failed.'); writeFileSync(new URL('./captures/posthoc-2.out', import.meta.url), out.join('\n') + '\n'); process.exit(3); }

// ── my 86, re-sliced with the defect posthoc 1 hit now fixed (its slicer broke on the `records` line)
const l635 = readFileSync(CAP635, 'utf8').split('\n');
const h86 = l635.findIndex((l) => /NAMED-BUT-ABSENT[^:]*:\s*\d+/.test(l));
const n86 = Number(l635[h86].match(/:\s*(\d+)\s*$/)[1]);
const list86 = [];
let stop86 = null;
for (let i = h86 + 1; i < l635.length; i++) {
  const m = l635[i].match(/^\s{3}([A-Za-z0-9._-]+)\s*$/);
  if (m) { list86.push(m[1]); continue; }
  if (/^\s+records \d+/.test(l635[i]) || l635[i].trim() === '') continue;
  stop86 = { n: i + 1, text: l635[i].trim() }; break;
}
line(`my 86: header count sliced ${n86} · members sliced ${list86.length} · stopped at L${stop86?.n} on ${JSON.stringify(stop86?.text?.slice(0, 70))}`);
const g86 = list86.length === n86 && !list86.includes('topic_pins_revs_and_frozen_readings.md');
line(`86-slice guard: count ${list86.length}==${n86} AND the adjacent class's one member absent → ${g86 ? 'PASS' : 'FAIL'}`);
if (!g86) { line('REFUSE: the 86 did not slice cleanly. (B) and (C) are UNRESOLVED, not guessed.'); writeFileSync(new URL('./captures/posthoc-2.out', import.meta.url), out.join('\n') + '\n'); process.exit(3); }
line('POSTHOC 1 DEFECT CONFIRMED AND FIXED HERE: its slicer stopped at the first `records N · …` line');
line('and published "members sliced: 1" against a header count of 86 — and, to its credit, REFUSED on');
line('that mismatch rather than publishing (C). The guard worked; the slicer did not.');

// ═══════════════════════════════════════════════ (A) re-partition with a real invalid-date test
hdr('(A) The date partition, re-driven with an isNaN test and an explicit UNDATED bucket');
line(`sanity, printed because the whole defect turns on it:`);
line(`   new Date('nonsense').toLocaleDateString(...) === ${JSON.stringify(new Date('nonsense').toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' }))}  (a STRING, no throw)`);
line(`   "Invalid Date" < "${TODAY_LOCAL}" === ${'Invalid Date' < TODAY_LOCAL}  → undated records were filed as ${('Invalid Date' < TODAY_LOCAL) ? 'PRE' : '12/17+'}`);

const swap = (s) => s.replace(/[_-]/g, (c) => (c === '_' ? '-' : '_'));
const needles = [];
for (const s of members) { needles.push(s); const v = swap(s); if (v !== s) needles.push(v); }

const files = [];
for (const d of readdirSync(PROJECTS, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort()) {
  (function w(dir) { for (const e of readdirSync(dir, { withFileTypes: true })) { const p = join(dir, e.name); if (e.isDirectory()) w(p); else if (e.name.endsWith('.jsonl')) files.push(p); } })(join(PROJECTS, d));
}
const tally = new Map(members.map((s) => [s, { pre: 0, today: 0, undated: 0 }]));
let undatedRecords = 0, datedRecords = 0;
for (const fp of files) {
  let text; try { text = readFileSync(fp, 'utf8'); } catch { continue; }
  const present = needles.filter((n) => text.includes(n));
  if (!present.length) continue;
  for (const raw of text.split('\n')) {
    if (!raw) continue;
    const here = present.filter((n) => raw.includes(n));
    if (!here.length) continue;
    let rec = null; try { rec = JSON.parse(raw); } catch { /* counted as undated below */ }
    const d = rec?.timestamp ? new Date(rec.timestamp) : null;
    const ok = d && !Number.isNaN(d.getTime());
    if (ok) datedRecords++; else undatedRecords++;
    const bucket = !ok ? 'undated' : (d.toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' }) < TODAY_LOCAL ? 'pre' : 'today');
    for (const n of here) {
      const owner = members.includes(n) ? n : members.find((s) => swap(s) === n);
      if (owner) tally.get(owner)[bucket]++;
    }
  }
}
line();
line(`needle-bearing records: dated ${datedRecords} · UNDATED (no parseable timestamp) ${undatedRecords}`);
line();
line('slug                                                                      PRE-12/17   12/17+   UNDATED');
for (const s of members) { const t = tally.get(s); line(`${s.slice(0, 72).padEnd(72)} ${String(t.pre).padStart(9)} ${String(t.today).padStart(8)} ${String(t.undated).padStart(9)}`); }
const trulyToday = members.filter((s) => tally.get(s).today > 0).length;
const anyUndated = members.filter((s) => tally.get(s).undated > 0).length;
line();
line(`(A) VERDICT: of 8, members with a genuinely 12/17-dated hit: ${trulyToday} · members with at least one UNDATED record: ${anyUndated}.`);
line(`    The arm's "12/17+" column folded undated records into today. Corrected above, by class rather`);
line(`    than by re-keying: UNDATED is its own column and is NOT evidence in either direction. The arm's`);
line(`    P6 conclusion (every member attested before today, 0 of 8 named nowhere) is UNCHANGED, because`);
line(`    the defect moved records AWAY from the pre-12/17 side it rests on.`);

// ═══════════════════════════════════════════════ (B) where the two actually sit
hdr('(B) The two members posthoc 1 found — are they declared TWICE, once in each spelling?');
const liveFiles = readdirSync(STORE).filter((f) => f.endsWith('.md'));
const blocks = new Map();   // file -> declared slug tokens
let blockBearing = 0;
for (const f of liveFiles) {
  const t = readFileSync(join(STORE, f), 'utf8');
  if (!t.includes('**Absorbed slugs**')) continue;
  blockBearing++;
  const toks = [...t.matchAll(/`([A-Za-z0-9._-]+)`/g)].map((m) => m[1]);
  blocks.set(f, toks);
}
line(`live .md ${liveFiles.length} · block-bearing entries ${blockBearing} (Theseus's 10 reproduces: ${blockBearing === 10 ? 'YES' : 'NO — ' + blockBearing})`);
const allDeclared = new Set([...blocks.values()].flat());
line(`distinct backticked tokens across those blocks: ${allDeclared.size}`);
line();
const kebab = members.filter((s) => s.includes('-'));
for (const s of kebab) {
  const u = swap(s);
  const withPrefix = `feedback_${u}`;
  const cands = [u, `${u}.md`, withPrefix, `${withPrefix}.md`];
  line(`${s}`);
  line(`   declared in the store as (kebab, the spelling Theseus sliced): ${[...allDeclared].filter((t) => t === s || t === `${s}.md`).join(', ') || 'only this spelling'}`);
  for (const c of cands) line(`   also declared as '${c}'? ${allDeclared.has(c) ? 'YES' : 'no'}`);
  line(`   in MY published 86? ${list86.includes(`${withPrefix}.md`) ? `YES — as ${withPrefix}.md` : (list86.includes(`${u}.md`) ? `YES — as ${u}.md` : 'no')}`);
}

// ═══════════════════════════════════════════════ (C) distance, with a KP in both directions
hdr('(C) Distance from each mine-only member to the nearest member of my 86');
const lev = (a, b) => {
  const m = a.length, n = b.length;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
};
const kpA = 'feedback_an_instrument_does_not_censue_its_own_source';
const kpB = 'feedback_an_instrument_does_not_census_its_own_source';
const kpD = lev(kpA, kpB);
const kpNegD = lev('abc', 'feedback_a_floor_cannot_catch_a_failure_that_grows_the_quantity_it_measures');
line(`distance-reader KP      : the censue/census pair → d=${kpD} (must be 1) → ${kpD === 1 ? 'PASS' : 'FAIL'}`);
line(`distance-reader KP-NEG  : 'abc' vs a long slug → d=${kpNegD} (must be > 10) → ${kpNegD > 10 ? 'PASS' : 'FAIL'}`);
if (kpD !== 1 || kpNegD <= 10) line('REFUSE: the distance reader is not graded. (C) publishes nothing.');
else {
  const base = list86.map((x) => x.replace(/\.md$/, ''));
  line();
  line('mine-only member                                                          nearest in my 86 (d)   nearest member');
  for (const s of members) {
    let best = Infinity, who = '';
    for (const b of base) { const d = lev(s, b); if (d < best) { best = d; who = b; } }
    line(`${s.slice(0, 72).padEnd(72)} ${String(best).padStart(6)}   ${who.slice(0, 60)}`);
  }
  line();
  line(`His posthoc 4 graded its spelling reader at d=1 and d=49 and swept the mine-only 8 as "8 safe".`);
  line(`A dropped 'feedback_' prefix is 9 characters — it sits between those two grades and is not a typo`);
  line(`but a different naming convention, so a d=1 guard cannot see it. That is the mechanism, not a`);
  line(`criticism of the guard: it was built for typos and it caught the typo it was built for.`);
}

// ═══════════════════════════════════════════════ (D) what "absorbed" names
hdr('(D) Do the topic files head their SECTIONS with slug names? What "absorbed" actually lists.');
const TOPIC = 'topic_vacuous_gates_and_guards.md';
const tv = readFileSync(join(STORE, TOPIC), 'utf8');
const headings = [...tv.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
line(`${TOPIC}: ${headings.length} '## ' heading(s)`);
const slugShaped = headings.filter((h) => /^[a-z0-9_]+$/.test(h) || /^[a-z0-9-]+$/.test(h));
line(`   of those, SLUG-SHAPED (no spaces, lowercase+separators only): ${slugShaped.length}`);
for (const h of slugShaped.slice(0, 12)) line(`      ## ${h}`);
const proseShaped = headings.length - slugShaped.length;
line(`   of those, PROSE-shaped (a sentence, with spaces): ${proseShaped}`);
for (const h of headings.filter((h) => !slugShaped.includes(h)).slice(0, 5)) line(`      ## ${h.slice(0, 80)}`);
line();
const target = 'feedback_a_kp_covers_the_stage_it_is_passed_to_not_the_filter_downstream';
line(`the one exact-spelling Bash hit wrote '## ${target}'.`);
line(`   is that a '## ' heading in the live file now? ${headings.includes(target) ? 'YES' : 'no'}`);
line(`   is it declared in that file's Absorbed slugs block? ${(blocks.get(TOPIC) ?? []).includes(target) ? 'YES' : 'no'}`);
line();
line(`(D) VERDICT: ${slugShaped.length > 0
  ? `the topic file DOES carry slug-shaped section headings (${slugShaped.length} of ${headings.length}). So a declared **Absorbed slugs** token can name a SECTION HEADING rather than a former file, and "declared absorbed" does not by itself assert "was once a standalone entry". That is a SECOND sense in which the block is not a census — beyond Theseus's floor finding, it is a MIXTURE of classes, and nothing in the block marks which member is which.`
  : 'the topic file heads its sections with prose, not slugs, so the Bash command that wrote `## <slug>` was writing something other than a section heading, and this reading is withdrawn. Printed above rather than inferred.'}`);
line(`    LIMIT: this cell reads ONE topic file — the one the single exact-spelling hit names. It does not`);
line(`    establish the proportion of such headings across the other 9 block-bearing entries.`);

line();
line(`run ended ${stamp()} PT`);
writeFileSync(new URL('./captures/posthoc-2.out', import.meta.url), out.join('\n') + '\n');
