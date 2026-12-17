#!/usr/bin/env node
// unit-638 posthoc 3 — committed BEFORE it runs.
//
// WHY IT EXISTS: posthoc 2's refusing guard fired. It sliced 87 members against a declared 86 and
// REFUSED to publish any set difference. `captures/posthoc-2.out` is kept as the record of that
// refusal and posthoc 2 is NOT re-keyed; this file runs the corrected slicer beside it.
//
// THE DEFECT, which is mine: posthoc 2 bounded the member list on `/^={10,}/` (the next banner) and
// on nothing else. Between the 86-member list and that banner sits a BLANK LINE and then a second
// section header, `PRESENT-BUT-NEVER-NAMED (...): 1`, whose own single member
// `topic_pins_revs_and_frozen_readings.md` carries the same 3-space indent. So the slicer walked
// out of one section into the next and took its member. The 87th was never a member of his 86 — it
// is the one entry in the store that his census found PRESENT and never named, the exact opposite
// class. My own standing lesson is that the row you are looking for becomes a terminator; here the
// row I was not looking for failed to terminate anything.
//
// THE 87-vs-87 COINCIDENCE THAT MAKES THIS WORTH SAYING OUT LOUD: posthoc 1 (B) independently
// counted 87 distinct declared-absorbed slugs. Posthoc 2's broken slicer independently produced 87.
// Had the guard compared my set against a TYPED 87 instead of against the count on his capture's own
// header line, the two 87s would have matched and the unit would have reported a perfect
// correspondence between two sets that do not correspond. The guard did not catch a small error; it
// caught the error that would have produced a clean, wrong headline.
//
// Two bounds now, and a negative control for the specific over-collection:
//   - stop at the first non-blank line with NO leading whitespace (a new section header)
//   - stop at the next `====` banner
//   - REFUSE if the collected set contains the present-but-never-named member, by name
//   - REFUSE unless collected count == the count sliced from his header line

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const HIS = 'docs/research/unit-635nofieldbucket-2026-12-16/captures/posthoc-1.txt';
const OVERCOLLECTED = 'topic_pins_revs_and_frozen_readings.md';   // posthoc 2's 87th

const norm = (s) => s.trim().toLowerCase().replace(/-/g, '_').replace(/\.md$/, '');

console.log('=== (A) slice his 86 again, bounded on a section header as well as a banner ===');
const hisLines = readFileSync(HIS, 'utf8').split('\n');
const hdr = hisLines.findIndex((l) => /^NAMED-BUT-ABSENT\b/.test(l));
if (hdr === -1) { console.log('REFUSE: header anchor not found'); process.exit(2); }
const declared = Number(hisLines[hdr].match(/:\s*(\d+)\s*$/)[1]);
console.log(`  header ${HIS}:${hdr + 1}: ${hisLines[hdr]}`);
console.log(`  declared count, sliced not typed: ${declared}`);

const hisMembers = [];
let stoppedAt = null, stopReason = null;
for (let i = hdr + 1; i < hisLines.length; i++) {
  const l = hisLines[i];
  if (/^={10,}/.test(l)) { stoppedAt = i + 1; stopReason = 'banner'; break; }
  if (l.trim() !== '' && !/^\s/.test(l)) { stoppedAt = i + 1; stopReason = `section header: ${l.trim()}`; break; }
  const m = l.match(/^ {3}(\S.*)$/);
  if (m && !/^\s*records\s/.test(m[1])) hisMembers.push(m[1].trim());
}
console.log(`  stopped at L${stoppedAt} on ${stopReason}`);
console.log(`  members sliced: ${hisMembers.length} · first: ${hisMembers[0]} · last: ${hisMembers[hisMembers.length - 1]}`);

const contaminated = hisMembers.some((m) => norm(m) === norm(OVERCOLLECTED));
console.log(`  negative control — posthoc 2's over-collected 87th (${OVERCOLLECTED}) must be ABSENT: ${contaminated ? 'PRESENT — FAIL' : 'absent — PASS'}`);
if (contaminated) { console.log('  REFUSE: the boundary still leaks.'); process.exit(3); }
if (hisMembers.length !== declared) { console.log(`  REFUSE: ${hisMembers.length} sliced against ${declared} declared.`); process.exit(3); }
console.log(`  GUARD PASS: ${hisMembers.length} == ${declared}, and the contaminant is excluded by name.`);

const slicerKP = ['feedback_argus_push_target_is_head_colon_main.md', 'feedback_calliope_push_target_is_head_colon_main.md', 'feedback_iris_push_target_is_head_colon_main.md'];
const kpPresent = slicerKP.filter((s) => hisMembers.some((m) => norm(m) === norm(s)));
console.log(`  slicer KP — the 3 push-target entries his §2 table names must be in the sliced set: ${kpPresent.length} of 3 ${kpPresent.length === 3 ? 'PASS' : 'FAIL'}`);
console.log('');

console.log('=== (B) my declared-absorbed set, rebuilt from the live blocks ===');
const mdNames = readdirSync(STORE).filter((f) => f.endsWith('.md')).sort();
const mine = new Map();
let bullets = 0, tokens = 0;
for (const name of mdNames) {
  const text = readFileSync(join(STORE, name), 'utf8');
  if (!text.includes('Absorbed slugs')) continue;
  const lines = text.split('\n');
  const anchor = lines.findIndex((l) => l.includes('Absorbed slugs'));
  let i = anchor;
  while (i < lines.length && !/^\s*-\s/.test(lines[i])) i++;
  for (; i < lines.length && /^\s*-\s/.test(lines[i]); i++) {
    bullets++;
    for (const m of lines[i].matchAll(/`([^`]+)`/g)) {
      tokens++;
      const k = norm(m[1]);
      if (!mine.has(k)) mine.set(k, { slug: m[1].trim(), file: name, line: i + 1 });
    }
  }
}
console.log(`  bullets ${bullets} · backticked tokens ${tokens} · distinct: ${mine.size}`);
console.log(`  NOTE: posthoc 1 (B) counted 87 distinct by the same construction. This is the figure posthoc 2's broken slicer coincidentally matched.`);
console.log('');

const hisSet = new Set(hisMembers.map(norm));
const mineOnly = [...mine.entries()].filter(([k]) => !hisSet.has(k));
const hisOnly = hisMembers.filter((m) => !mine.has(norm(m)));
const both = [...mine.keys()].filter((k) => hisSet.has(k));

console.log('=== (C) set difference, both directions ===');
console.log(`  BOTH — declared absorbed AND named in a file_path, now gone: ${both.length}`);
console.log(`  MINE ONLY — declared absorbed, never named in any file_path: ${mineOnly.length}`);
for (const [, v] of mineOnly) console.log(`    ${v.slug}   [declared at ${v.file}:${v.line}]`);
console.log(`  HIS ONLY — named in a file_path and gone, no declared block names it: ${hisOnly.length}`);
for (const m of hisOnly) console.log(`    ${m}`);
console.log('');
console.log(`  arithmetic: both ${both.length} + mine-only ${mineOnly.length} = ${both.length + mineOnly.length} vs my distinct ${mine.size} → ${both.length + mineOnly.length === mine.size ? 'closes' : 'DOES NOT CLOSE'}`);
console.log(`  arithmetic: both ${both.length} + his-only ${hisOnly.length} = ${both.length + hisOnly.length} vs his declared ${declared} → ${both.length + hisOnly.length === declared ? 'closes' : 'DOES NOT CLOSE'}`);
console.log('');

console.log('=== (C) VERDICT ===');
console.log(mineOnly.length === 0
  ? '  Every slug declared absorbed was also named in a file_path at some point.'
  : `  ${mineOnly.length} slug(s) declared absorbed were NEVER named in any file_path — same class as\n  project_slack_pilot_probes_briefed_one_at_a_time.md, and the declared block is their only surviving record.`);
console.log(hisOnly.length === 0
  ? '  And every file_path-named absent entry carries a declared block, so a block would be a CENSUS of removals.'
  : `  And ${hisOnly.length} entr(ies) were named in a file_path, are gone, and NO declared block anywhere names\n  them. That is the direct measurement of his §7 'a block is a FLOOR, not a census', which he flagged as\n  taken on trust. The three push-target entries sit in this class — which is WHY unit-638's arm came back 0.`);
console.log('');
console.log('LIMIT, stated not measured: his 86 is keyed on `file_path` alone. His unit-637 §1 establishes a');
console.log('second write path — `cat >>` with a heredoc in `input.command`, 179 appends across 295 sessions —');
console.log('that the 86 does not reach. A MINE-ONLY member may well be named in a Bash command string. This');
console.log('posthoc reads no transcripts and cannot tell "never named at all" from "never named in a');
console.log('file_path". Every mine-only claim is scoped to file_path and says so.');
