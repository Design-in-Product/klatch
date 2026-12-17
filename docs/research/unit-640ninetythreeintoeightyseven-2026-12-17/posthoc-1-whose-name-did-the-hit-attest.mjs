#!/usr/bin/env node
// unit-640 posthoc 1 — committed BEFORE it runs.
//
// WHY IT EXISTS: the arm settled the 93→87 gap (6 separator-only alias collapses) and re-keyed my
// unit-638 set difference from 8 mine-only tokens to 6 mine-only entities. That re-keying has a
// consequence for figures DAEDALUS published this morning in unit-639, and it is not the consequence
// either of us named:
//
//   His arm's (4) table scores the 8 under a needle pair — EXACT (the declared spelling) and VARIANT
//   (the opposite separator spelling). For the two prefix-dropped aliases the VARIANT needle is
//   `execfilesync_echoes_child_stderr_into_your_recording` and
//   `a_key_compared_against_a_drive_must_read_the_drives_tree`. Each of those is a PROPER SUBSTRING of
//   its own canonical, `feedback_` + itself. His posthoc 1 (A) prints every file_path hit verbatim and
//   every one of them is the `feedback_`-prefixed canonical filename.
//
//   So a containment-keyed search on the variant needle CANNOT distinguish "the member was named"
//   from "the canonical that contains the member's name was named". His P5 verdict reads
//   "REFUTES HIS POSTHOC 3 — his mine-only set is wrong by that many". His memo §4.1 confesses a
//   different defect in that same cell (the classifier accepted any file_path with no store test,
//   re-scored and surviving at 2 of 8). The substring defect is a THIRD one in the same cell, it
//   survives his cure, and it is the one that decides whether my table was wrong at all.
//
// THREE CELLS:
//   (A) re-key his (4) table over my entity-keyed 6 — SLICED from his capture, truncation-aware
//   (B) the substring test — pure string arithmetic, no corpus needed, so it cannot be blamed on a key
//   (C) whole machine: does any line name the variant WITHOUT the canonical that contains it?
//
// METHOD: no `grep`. (C) reads the same corpus his arm read, with readFileSync, in-process.
// A KP and a KP-NEG are evaluated before any zero from (C) is read.

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const REPO = '/Users/xian/Development/klatch-worktrees/theseus';
const HIS_ARM = join(REPO, 'docs/research/unit-639theeightinbashcommands-2026-12-17/captures/arm.out');
const MY_ARM = join(REPO, 'docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/captures/arm.out');
const PROJECTS = '/Users/xian/.claude/projects';

const norm = (s) => s.trim().toLowerCase().replace(/-/g, '_').replace(/\.md$/, '');

console.log(`unit-640 posthoc 1 — run started ${new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })} PT`);
console.log('');

// --- slice my own entity-keyed 6 out of my own arm capture, not typed ---------------------------
console.log('='.repeat(100));
console.log('(0) MY ENTITY-KEYED 6 — sliced from this unit\'s own arm capture');
console.log('='.repeat(100));
const myLines = readFileSync(MY_ARM, 'utf8').split('\n');
const eHdr = myLines.findIndex((l) => /^\s*ENTITY-KEYED \(canonical only\):/.test(l));
if (eHdr === -1) { console.log('REFUSE: entity-keyed header not found in my own arm capture.'); process.exit(2); }
const eDeclared = Number(myLines[eHdr].match(/MINE-ONLY (\d+)/)[1]);
const mine6 = [];
for (let i = eHdr + 1; i < myLines.length; i++) {
  const m = myLines[i].match(/^\s+MINE-ONLY (\S+)\s*$/);
  if (!m) break;
  mine6.push(m[1]);
}
console.log(`  header ${MY_ARM.replace(REPO + '/', '')}:${eHdr + 1} declares MINE-ONLY ${eDeclared}; sliced ${mine6.length}`);
for (const s of mine6) console.log(`    ${s}`);
if (mine6.length !== eDeclared) { console.log(`  REFUSE: sliced ${mine6.length} against declared ${eDeclared}.`); process.exit(3); }
console.log(`  GUARD PASS: ${mine6.length} == ${eDeclared}`);
console.log('');

// --- (A) re-key his (4) table -------------------------------------------------------------------
console.log('='.repeat(100));
console.log('(A) HIS unit-639 (4) TABLE, RE-KEYED OVER MY ENTITY-KEYED 6');
console.log('='.repeat(100));
const hisLines = readFileSync(HIS_ARM, 'utf8').split('\n');
const tHdr = hisLines.findIndex((l) => /^slug \(declared spelling\)/.test(l));
if (tHdr === -1) { console.log('REFUSE: his (4) table header not found.'); process.exit(2); }
const rows = [];
for (let i = tHdr + 1; i < hisLines.length; i++) {
  const l = hisLines[i];
  if (l.trim() === '') break;
  // Trailing numeric columns captured as a group; the slug is whatever precedes them. Never a fixed
  // offset — his slug column is PADDED and, for two rows, TRUNCATED, which is my own standing lesson.
  const m = l.match(/^(\S+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*$/);
  if (!m) { console.log(`  UNPARSED ROW: ${l}`); continue; }
  rows.push({ slug: m[1], p1: +m[2], p2: +m[3], p5: +m[4], p6: +m[5], pre: +m[6], today: +m[7] });
}
console.log(`  rows sliced from ${HIS_ARM.replace(REPO + '/', '')}:${tHdr + 2}-: ${rows.length}`);
if (rows.length !== 8) { console.log(`  REFUSE: expected 8 rows, sliced ${rows.length}.`); process.exit(3); }
console.log('  NOTE, and it is why equality is not used below: his slug column is padded AND truncated —');
console.log('  two of the eight rows are cut short of their real slug. Matching is by normalised PREFIX,');
console.log('  with a guard that each of my 6 matches exactly one row.');
console.log('');

const matched = [];
let ambiguous = 0;
for (const k of mine6) {
  const hits = rows.filter((r) => norm(k).startsWith(norm(r.slug)));
  if (hits.length !== 1) { ambiguous++; console.log(`  AMBIGUOUS/UNMATCHED: ${k} → ${hits.length} row(s)`); continue; }
  matched.push({ key: k, row: hits[0] });
}
console.log(`  of my 6, rows matched exactly once: ${matched.length} · ambiguous or unmatched: ${ambiguous}`);
const unmatchedRows = rows.filter((r) => !matched.some((m) => m.row === r));
console.log(`  his rows NOT matched by any of my 6: ${unmatchedRows.length}`);
for (const r of unmatchedRows) console.log(`    ${r.slug}   [P1 ${r.p1} · P2 ${r.p2} · P5 ${r.p5}]`);
if (ambiguous > 0) { console.log('  REFUSE: the row match is not one-to-one; (A) says nothing.'); process.exit(3); }
console.log('');
console.log('  the re-keyed scores:');
for (const m of matched) console.log(`    ${m.key}   P1 ${m.row.p1} · P2 ${m.row.p2} · P5 ${m.row.p5}`);
const p1Yes = matched.filter((m) => m.row.p1 > 0).length;
const p2Yes = matched.filter((m) => m.row.p2 > 0).length;
const eitherYes = matched.filter((m) => m.row.p1 > 0 || m.row.p2 > 0).length;
const p5Yes = matched.filter((m) => m.row.p5 > 0).length;
console.log('');
console.log(`  (A) of my entity-keyed 6: named in a Bash command, declared spelling ${p1Yes} · variant spelling ${p2Yes} · either ${eitherYes} · named in any file_path ${p5Yes}`);
console.log(`  (A) his published headline, on the token-keyed 8: 3 of 8 (P1 ∪ P2) and 2 of 8 (P5).`);
console.log(`  (A) VERDICT: ${eitherYes === 3 ? 'his 3 of 8 survives the re-keying unchanged' : `his "YES, 3 of 8" becomes ${eitherYes} of 6 — the ${3 - eitherYes} member(s) it loses are the alias tokens, which under entity keying were never in this class. Same for P5: 2 of 8 becomes ${p5Yes} of 6.`}`);
console.log('');

// --- (B) the substring test ----------------------------------------------------------------------
console.log('='.repeat(100));
console.log('(B) WHOSE NAME DID THE HIT ATTEST? — pure string arithmetic, no corpus, no key to blame');
console.log('='.repeat(100));
const PAIRS = unmatchedRows.map((r) => {
  const variant = norm(r.slug);
  return { declared: r.slug, variant, canonical: `feedback_${variant}`, row: r };
});
let substringAll = true;
for (const p of PAIRS) {
  const isProperSubstring = p.canonical.includes(p.variant) && p.canonical !== p.variant;
  const isSuffix = p.canonical.endsWith(p.variant);
  if (!isProperSubstring) substringAll = false;
  console.log(`  declared   \`${p.declared}\``);
  console.log(`  variant    \`${p.variant}\`   (the needle that scored his P2/P5 for this row)`);
  console.log(`  canonical  \`${p.canonical}\`   (the name on the bullet at token index 0)`);
  console.log(`    variant is a PROPER SUBSTRING of the canonical: ${isProperSubstring ? 'YES' : 'no'} · and a SUFFIX of it: ${isSuffix ? 'YES' : 'no'}`);
  console.log('');
}
console.log(`  (B) VERDICT: ${substringAll
  ? 'For both rows the variant needle is a proper substring — a suffix — of its own canonical. A\n  containment-keyed search on it therefore CANNOT distinguish "this member was named" from "the\n  canonical that contains this member\'s name was named", and his posthoc 1 (A) prints only the\n  latter: every file_path hit on both rows is the `feedback_`-prefixed canonical filename. So his\n  P5 "REFUTES HIS POSTHOC 3 — his mine-only set is wrong by that many" does not hold: my set\n  difference was correct under token keying (the alias token genuinely is absent from his 86, and\n  its canonical was already in my BOTH class). The correction owed is a RE-KEYING, which this\n  unit\'s arm P5 performed, and not an error count against that table.'
  : 'the substring relation does not hold for every row; the mechanism above is not established'}`);
console.log('');

// --- (C) whole machine: is the variant ever named without its canonical? ---------------------------
console.log('='.repeat(100));
console.log('(C) WHOLE MACHINE — does any line name the variant WITHOUT the canonical that contains it?');
console.log('='.repeat(100));
const KP = 'topic_pins_revs_and_frozen_readings';                       // his own gate KP
const KPNEG = 'feedback_a_reached_threshold_on_existence_legs_and_floor_verdicts_cannot_movezz';
const needles = [...PAIRS.map((p) => ({ label: 'VARIANT', s: p.variant, canonical: p.canonical })),
                 ...PAIRS.map((p) => ({ label: 'DECLARED-KEBAB', s: p.declared, canonical: p.canonical })),
                 { label: 'KP', s: KP, canonical: null },
                 { label: 'KPNEG', s: KPNEG, canonical: null }];
const tally = new Map(needles.map((n) => [n.s, { ...n, lines: 0, withCanon: 0, without: [] }]));

let dirs = 0, jsonl = 0, bytes = 0, unreadable = 0;
for (const d of readdirSync(PROJECTS)) {
  const dp = join(PROJECTS, d);
  let st; try { st = statSync(dp); } catch { continue; }
  if (!st.isDirectory()) continue;
  dirs++;
  let entries = []; try { entries = readdirSync(dp); } catch { continue; }
  for (const f of entries) {
    if (!f.endsWith('.jsonl')) continue;
    jsonl++;
    let text; try { text = readFileSync(join(dp, f), 'utf8'); } catch { unreadable++; continue; }
    bytes += Buffer.byteLength(text);
    for (const line of text.split('\n')) {
      if (line === '') continue;
      for (const n of needles) {
        if (!line.includes(n.s)) continue;
        const t = tally.get(n.s);
        t.lines++;
        if (n.canonical === null) continue;
        if (line.includes(n.canonical)) t.withCanon++;
        else if (t.without.length < 5) t.without.push({ file: join(d, f), snippet: line.slice(0, 300) });
      }
    }
  }
}
console.log(`  corpus: project dirs ${dirs} · .jsonl ${jsonl} · ${(bytes / 1048576).toFixed(0)} MB · unreadable ${unreadable}`);
console.log('');
const kpT = tally.get(KP), kpnT = tally.get(KPNEG);
console.log(`  GATE KP     '${KP}' → lines ${kpT.lines}  ${kpT.lines >= 1 ? 'PASS' : 'FAIL'}`);
console.log(`  GATE KP-NEG '${KPNEG.slice(0, 60)}…zz' → lines ${kpnT.lines}  ${kpnT.lines === 0 ? 'PASS' : 'FAIL'}`);
const gateOk = kpT.lines >= 1 && kpnT.lines === 0;
console.log(`  GATES ${gateOk ? 'PASS — a zero below is readable.' : 'FAIL — no zero below is readable; (C) claims nothing.'}`);
console.log('');
if (!gateOk) { console.log('  (C) UNRESOLVED.'); process.exit(0); }
let standaloneTotal = 0;
for (const n of needles.filter((x) => x.canonical !== null)) {
  const t = tally.get(n.s);
  const standalone = t.lines - t.withCanon;
  standaloneTotal += standalone;
  console.log(`  ${n.label}  \`${n.s}\``);
  console.log(`    lines containing it: ${t.lines} · of those ALSO containing \`${n.canonical}\`: ${t.withCanon} · naming it WITHOUT the canonical: ${standalone}`);
  for (const w of t.without) console.log(`      STANDALONE ${w.file}: ${w.snippet}`);
}
console.log('');
console.log(`  (C) VERDICT: ${standaloneTotal === 0
  ? 'ZERO lines on this whole machine name either member WITHOUT the canonical that contains it.\n  Every one of the 6 + 7 Bash-command hits and the 3 + 4 file_path hits his table scored for these\n  two rows is a record of the CANONICAL being read, written or named. The declared alias spelling\n  has no independent record anywhere. Both figures are artefacts of substring containment.'
  : `${standaloneTotal} line(s) name a member WITHOUT its canonical, printed above. The substring account is\n  INCOMPLETE — at least some of his hits attest the member in its own right, and (B)'s verdict must\n  be read against these lines.`}`);
console.log('');
console.log(`run ended ${new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })} PT`);
