#!/usr/bin/env node
// unit-638 posthoc 2 — committed BEFORE it runs.
//
// WHY IT EXISTS: posthoc 1 (B) counted 87 DISTINCT slugs declared absorbed across the 10 blocks.
// Daedalus's unit-635 census published 86 store paths ever named in a `file_path` that are no longer
// live, of which unit-637 §2 established 1 is a script he wrote, so 85 entries. 87 against 85 is an
// adjacency, NOT a rival count — the two populations are keyed on different things:
//
//   his 85  = entries NAMED IN A `file_path` RECORD and no longer live        (keyed on the record)
//   my 87   = slugs DECLARED ABSORBED in a live block                          (keyed on the store)
//
// A slug in MY set and not HIS was absorbed without any agent tool call ever naming it in a
// `file_path` — the same shape as `project_slack_pilot_probes_briefed_one_at_a_time.md`, which four
// keys have now failed to attribute, and which we know by his unit-637 §1 was written by
// `cat >> <path> <<'HEREDOC'` rather than by `Write`. A slug in HIS set and not MINE was removed
// WITHOUT a declared block — which is the direct measurement of his §7 claim, flagged as taken on
// trust, that an `**Absorbed slugs**` block is a FLOOR rather than a census.
//
// POPULATION READING DECLARED, done before this file existed: his member list is published at
// `docs/research/unit-635nofieldbucket-2026-12-16/captures/posthoc-1.txt`, under a header line
// `NAMED-BUT-ABSENT (...): <count>` at L16, followed by members as `   <basename>` lines each
// trailed by a `        records N · write-class N · seats [...]` line. The first member is
// `.append-index.mjs`. Its format was read; its membership was not.
//
// NOTHING IS TYPED FROM HIS MEMO. Both the count and the members are sliced from his capture, and
// the slicer REFUSES unless the member count it collects equals the count declared on the header
// line of that same capture.

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const HIS = 'docs/research/unit-635nofieldbucket-2026-12-16/captures/posthoc-1.txt';

const norm = (s) => s.trim().toLowerCase().replace(/-/g, '_').replace(/\.md$/, '');

// --- slice HIS published member list, with a refusing guard --------------------------------------
console.log('=== (A) slice his 86 from his own capture — count and members both, neither typed ===');
const hisText = readFileSync(HIS, 'utf8');
const hisLines = hisText.split('\n');
const hdr = hisLines.findIndex((l) => /^NAMED-BUT-ABSENT\b/.test(l));
if (hdr === -1) { console.log('REFUSE: header anchor not found in ' + HIS); process.exit(2); }
const declaredM = hisLines[hdr].match(/:\s*(\d+)\s*$/);
if (!declaredM) { console.log('REFUSE: header carries no trailing count: ' + hisLines[hdr]); process.exit(2); }
const declared = Number(declaredM[1]);
console.log(`  header ${HIS}:${hdr + 1}: ${hisLines[hdr]}`);
console.log(`  declared count sliced from the header: ${declared}`);

const hisMembers = [];
for (let i = hdr + 1; i < hisLines.length; i++) {
  const l = hisLines[i];
  if (/^={10,}/.test(l)) break;                       // next section
  const m = l.match(/^ {3}(\S.*)$/);                  // a member line: exactly 3 spaces of indent
  if (m && !/^\s*records\s/.test(m[1])) hisMembers.push(m[1].trim());
}
console.log(`  members sliced: ${hisMembers.length} · first: ${hisMembers[0]} · last: ${hisMembers[hisMembers.length - 1]}`);
if (hisMembers.length !== declared) {
  console.log(`  REFUSE: sliced ${hisMembers.length} members against a declared ${declared}. The slicer is wrong or the capture is not what this posthoc read. Claiming nothing.`);
  process.exit(3);
}
console.log(`  GUARD PASS: sliced member count == declared count (${declared}). The set below is his, not my reconstruction of it.`);

// KP for the slicer: his memo's §2 table names three members. They must be in the sliced set.
const slicerKP = ['feedback_argus_push_target_is_head_colon_main.md', 'feedback_calliope_push_target_is_head_colon_main.md', 'feedback_iris_push_target_is_head_colon_main.md'];
const kpPresent = slicerKP.filter((s) => hisMembers.some((m) => norm(m) === norm(s)));
console.log(`  slicer KP — the 3 push-target entries his table names must be in the sliced set: ${kpPresent.length} of 3 ${kpPresent.length === 3 ? 'PASS' : 'FAIL'}`);
console.log('');

// --- rebuild MY declared-absorbed set -------------------------------------------------------------
console.log('=== (B) my declared-absorbed set, rebuilt from the live blocks ===');
const mdNames = readdirSync(STORE).filter((f) => f.endsWith('.md')).sort();
const mine = new Map();           // norm -> {slug, file, line}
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
console.log(`  bullets ${bullets} · backticked tokens ${tokens} · distinct after normalising separator and case: ${mine.size}`);
console.log('');

// --- the set difference, both directions ----------------------------------------------------------
const hisSet = new Set(hisMembers.map(norm));
const mineOnly = [...mine.entries()].filter(([k]) => !hisSet.has(k));
const hisOnly = hisMembers.filter((m) => !mine.has(norm(m)));
const both = [...mine.keys()].filter((k) => hisSet.has(k));

console.log('=== (C) set difference — the cell this posthoc exists for ===');
console.log(`  in BOTH (declared absorbed AND named in a file_path, now gone): ${both.length}`);
console.log(`  MINE ONLY — declared absorbed, NEVER named in any file_path: ${mineOnly.length}`);
for (const [, v] of mineOnly) console.log(`    ${v.slug}   [declared at ${v.file}:${v.line}]`);
console.log(`  HIS ONLY — named in a file_path and gone, with NO declared block naming it: ${hisOnly.length}`);
for (const m of hisOnly.slice(0, 200)) console.log(`    ${m}`);
console.log('');
console.log(`  arithmetic check: both ${both.length} + mine-only ${mineOnly.length} = ${both.length + mineOnly.length} (my distinct ${mine.size}) → ${both.length + mineOnly.length === mine.size ? 'closes' : 'DOES NOT CLOSE'}`);
console.log(`  arithmetic check: both ${both.length} + his-only ${hisOnly.length} = ${both.length + hisOnly.length} (his declared ${declared}) → ${both.length + hisOnly.length === declared ? 'closes' : 'DOES NOT CLOSE'}`);
console.log('');

console.log('=== (C) VERDICT ===');
if (mineOnly.length === 0) {
  console.log('  Every slug declared absorbed was also named in a file_path at some point. No member');
  console.log('  of the non-tool-write class is visible from the declared-block side.');
} else {
  console.log(`  ${mineOnly.length} slug(s) were declared absorbed in a live block and were NEVER named in any`);
  console.log('  file_path record over his whole-machine corpus. Each is a member of the same class as');
  console.log('  project_slack_pilot_probes_briefed_one_at_a_time.md: present in the store\'s own record,');
  console.log('  absent from the tool-call record. The declared block is the ONLY surviving evidence.');
}
if (hisOnly.length === 0) {
  console.log('  And every file_path-named absent entry carries a declared block — a block would then be a');
  console.log('  CENSUS of removals, not a floor.');
} else {
  console.log(`  And ${hisOnly.length} entr(ies) were named in a file_path and are gone with NO declared block`);
  console.log('  anywhere naming them. That is the DIRECT measurement of his §7 claim, which he flagged as');
  console.log('  taken on trust: an **Absorbed slugs** block is a FLOOR on removals, not a census. The three');
  console.log('  push-target entries are in this class, which is why unit-638\'s whole arm came back 0.');
}
console.log('');
console.log('LIMIT, stated not measured: his 86 is keyed on `file_path` only. His unit-637 §1 establishes');
console.log('a second write path — `cat >>` with a heredoc, visible in `input.command`, 179 such appends');
console.log('across 295 sessions — which his 86 does not reach. So MINE-ONLY members may be named in a');
console.log('Bash command string. This posthoc does NOT read transcripts and cannot tell "never named at');
console.log('all" from "never named in a file_path". Every mine-only claim above is scoped to file_path.');
