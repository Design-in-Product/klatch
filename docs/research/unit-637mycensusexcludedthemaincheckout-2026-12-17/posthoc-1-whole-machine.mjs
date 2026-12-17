#!/usr/bin/env node
/**
 * unit-637 POSTHOC 1 — committed before it runs.
 *
 * FOUR THINGS THE ARM LEFT IN A STATE A READER WOULD MISREAD.
 *
 * (A) THE ARM'S P2 CELL IS ZERO-VALUED AND ITS VERDICT LINE IS MISLEADING. The arm printed
 *     `read -Users-xian-Development-klatch files 0 · 0 MB`, then printed
 *     "NO — nothing in the excluded dir names a store path in a file_path." That sentence is TRUE
 *     and its implied reason is FALSE: nothing there names anything because there is nothing there
 *     to do the naming. A dir with zero transcripts cannot distinguish INERT from UNTESTED. The
 *     conclusion that the prefix bug moved no figure still holds — by construction, not by
 *     measurement — but it holds for a different reason than the one the arm's own verdict gives.
 *     This posthoc enumerates what that dir actually holds so the reason is on the record.
 *
 * (B) THE ARM TYPED A PUBLISHED FIGURE INSTEAD OF SLICING IT, AND GOT IT WRONG. The arm's Q2 line
 *     reads "unit-635 published ... never-named 2". unit-635's census published **1**
 *     (`captures/posthoc-1.txt:190`); the 2 was its ARM's figure from looking at 2 files, and its
 *     own Q1 verdict line says so. So the arm manufactured a 2 → 1 "drift" that does not exist.
 *     This is my own standing lesson (a hand-typed reader is not a slice) committed inside a unit
 *     about a reader defect. This posthoc SLICES all three published figures out of unit-635's
 *     capture and diffs them against today's five-dir drive, so the comparison is made by a reader
 *     rather than by me.
 *
 * (C) THE SCOPE GAP IS NOW EXACT, AND IT IS THE REAL REMAINING BLINDNESS. Theseus's population is
 *     2,544 .jsonl / 4,526 MB. Scouted this session: the whole of ~/.claude/projects is
 *     **264 dirs / 2,552 .jsonl / 4,544 MB** — so his population was THE WHOLE MACHINE and mine was
 *     the six klatch dirs. The prefix bug the arm chased was the harmless half. The live question is
 *     whether any of the ~258 non-klatch project dirs names a path under THIS store in a
 *     `file_path`. If any does, my published 220 / 86 / 1 are under-counts over an incomplete
 *     population, and the never-named headline is at risk from a direction the arm never looked.
 *     Registered before the drive: I expect **0** (the store is keyed on the klatch repo), and the
 *     YES branch costs me all three figures.
 *
 * (D) P6 CAME BACK REFUTED ON A CASE-INSENSITIVE SUBSTRING KEY, WHICH IS NOT GOOD ENOUGH TO REFUTE
 *     A PEER WITH. `/iris/i` matches inside other words; a bare boolean cannot be audited. And his
 *     figure is 2,605 bytes against my 2,593, so the file may simply have changed between his read
 *     and mine — my own standing lesson is that an answer key can be stale relative to its subject.
 *     This posthoc prints the matching LINES verbatim, the file's mtime, and whether a seat name
 *     appears as a word rather than a substring, before the refutation is allowed to stand.
 *
 * READ SCOPE unchanged: tool-call `file_path` values only in (C). No message text, no prompts, no
 * tool output. (D) reads one live store file this seat's own memo already quotes.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PROJECTS = '/Users/xian/.claude/projects';
const MAIN_DIR = '-Users-xian-Development-klatch';
const SEAT_PREFIX = '-Users-xian-Development-klatch-worktrees-';
const STORE = join(PROJECTS, MAIN_DIR, 'memory');
const WRITE_CLASS = /^(Write|Edit|MultiEdit|NotebookEdit)$/;

const out = [];
const line = (s = '') => { out.push(s); console.log(s); };
const hdr = (s) => { line(); line('='.repeat(100)); line(s); line('='.repeat(100)); };
line(`unit-637 posthoc 1 — driven ${new Date().toISOString()}`);

// ───────────────────────────────────────────────── (A) what the "excluded" dir actually contains
hdr('(A) The arm\'s P2 cell was ZERO-VALUED. What does the excluded dir actually hold?');
const mainPath = join(PROJECTS, MAIN_DIR);
const entries = readdirSync(mainPath, { withFileTypes: true });
line(`${MAIN_DIR}/ holds ${entries.length} entr${entries.length === 1 ? 'y' : 'ies'}:`);
for (const e of entries) {
  const p = join(mainPath, e.name);
  if (e.isDirectory()) {
    const inner = readdirSync(p);
    line(`   DIR  ${e.name.padEnd(20)} ${inner.length} entries · ${inner.filter((f) => f.endsWith('.jsonl')).length} .jsonl`);
  } else {
    line(`   FILE ${e.name.padEnd(20)} ${statSync(p).size} bytes`);
  }
}
const mainJsonl = [];
(function w(d) { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) w(p); else if (e.name.endsWith('.jsonl')) mainJsonl.push(p); } })(mainPath);
line();
line(`.jsonl anywhere under it, recursively: ${mainJsonl.length}`);
line(`(A) VERDICT: ${mainJsonl.length === 0
  ? 'the dir hosts ZERO sessions. The arm\'s P2 cell had an EMPTY population, so it could not tell INERT from UNTESTED and should not have printed a reason. What IS established, by construction rather than by measurement: a dir with no transcripts contributes no names, so the SEAT_PREFIX bug moved none of my three figures. Reported as my own arm\'s defect, not as a pass.'
  : 'the dir DOES host sessions and the arm\'s file walk missed them — a second defect in this unit\'s own instrument, reported here.'}`);
line();
line('Side finding, and it is the mechanism behind one store shared by five seats: the project dir the');
line('store is keyed on is the REPO ROOT, and no session has ever run with that as its cwd — every');
line('seat runs in a worktree. The keyed dir holds the memory and nothing else.');

// ───────────────────────────────────── (B) slice unit-635's published figures, do not type them
hdr('(B) unit-635\'s three published figures, SLICED from its own capture, not typed');
const CAP635 = new URL('../unit-635nofieldbucket-2026-12-16/captures/posthoc-1.txt', import.meta.url);
const cap = readFileSync(CAP635, 'utf8');
const grab = (re, label) => {
  const m = cap.match(re);
  line(`   ${label.padEnd(44)} ${m ? m[1] : 'NOT FOUND — reader failed, reported not guessed'}   [matched: ${m ? JSON.stringify(m[0].slice(0, 70)) : 'none'}]`);
  return m ? Number(m[1]) : null;
};
const pubNamed = grab(/distinct store paths named in a file_path:\s*(\d+)/, 'published: named');
const pubAbsent = grab(/NAMED-BUT-ABSENT[^:]*:\s*(\d+)/, 'published: named-but-absent');
const pubNever = grab(/PRESENT-BUT-NEVER-NAMED[^:]*:\s*(\d+)/, 'published: present-but-never-named');
line();
line('Today\'s five-dir drive, sliced from this unit\'s own arm capture the same way:');
const armCap = readFileSync(new URL('./captures/arm.txt', import.meta.url), 'utf8');
const todayNamed = Number((armCap.match(/FIVE-dir census\s*:\s*(\d+)/) || [])[1] ?? NaN);
const todayAbsent = Number((armCap.match(/named-but-absent\s+five-dir\s+(\d+)/) || [])[1] ?? NaN);
const todayNever = Number((armCap.match(/never-named\s+five-dir\s+(\d+)/) || [])[1] ?? NaN);
line(`   today: named ${todayNamed} · absent ${todayAbsent} · never-named ${todayNever}`);
const same = pubNamed === todayNamed && pubAbsent === todayAbsent && pubNever === todayNever;
line();
line(`(B) VERDICT: ${same
  ? 'all three reproduce BYTE-IDENTICALLY against yesterday\'s publication. There is NO corpus drift on these figures, and the arm\'s "2 → 1" drift line is an artefact of my typing a recalled figure instead of slicing it. The arm\'s Q2 section is wrong and is struck in RESULTS.'
  : 'the figures differ; the difference is reported above and is NOT attributed to any single cause by this reader.'}`);

// ──────────────────────────────── (C) the real population question: the whole machine, not six dirs
hdr('(C) Does ANY project dir outside the six klatch dirs name a path under THIS store?');
const allDirs = readdirSync(PROJECTS, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();
const klatchSet = new Set(allDirs.filter((d) => d === MAIN_DIR || d.startsWith(SEAT_PREFIX)));
line(`project dirs on this machine: ${allDirs.length} · klatch-keyed ${klatchSet.size} · outside ${allDirs.length - klatchSet.size}`);

const FP_NEEDLE = `"file_path":"${STORE}/`;
const outsideNamed = new Map();   // path -> {records, writes, dirs:Set}
let oFiles = 0, oBytes = 0, oUnreadable = 0, oParseFail = 0;
const hitDirs = new Map();
for (const d of allDirs) {
  if (klatchSet.has(d)) continue;
  const files = [];
  (function w(dir) { for (const e of readdirSync(dir, { withFileTypes: true })) { const p = join(dir, e.name); if (e.isDirectory()) w(p); else if (e.name.endsWith('.jsonl')) files.push(p); } })(join(PROJECTS, d));
  for (const fp of files) {
    let text; try { text = readFileSync(fp, 'utf8'); } catch { oUnreadable++; continue; }
    oFiles++; oBytes += text.length;
    if (!text.includes(FP_NEEDLE)) continue;
    for (const raw of text.split('\n')) {
      if (!raw || !raw.includes(FP_NEEDLE)) continue;
      let rec; try { rec = JSON.parse(raw); } catch { oParseFail++; continue; }
      const blocks = rec?.message?.content;
      if (!Array.isArray(blocks)) continue;
      for (const b of blocks) {
        if (!b || b.type !== 'tool_use') continue;
        const p = b.input?.file_path;
        if (typeof p !== 'string' || !p.startsWith(STORE + '/')) continue;
        if (!outsideNamed.has(p)) outsideNamed.set(p, { records: 0, writes: 0, dirs: new Set() });
        const e = outsideNamed.get(p);
        e.records++; e.dirs.add(d);
        if (WRITE_CLASS.test(b.name)) e.writes++;
        hitDirs.set(d, (hitDirs.get(d) ?? 0) + 1);
      }
    }
  }
}
line(`outside-klatch files read ${oFiles} · ${(oBytes / 1048576).toFixed(0)} MB · unreadable ${oUnreadable} · needle lines failing JSON.parse ${oParseFail}`);
line(`whole-machine total this unit has now read: ${oFiles} outside + 1704 klatch (arm) = ${oFiles + 1704} .jsonl`);
line(`  — Theseus's declared population: 2,544 .jsonl / 4,526 MB. The gap to this unit's total is this`);
line(`    session's own growth plus any file written between the two drives, NOT a different scope.`);
line();
line(`distinct store paths named from OUTSIDE the klatch dirs: ${outsideNamed.size}`);
for (const [p, e] of outsideNamed) line(`   ${p.slice(STORE.length + 1)}   records ${e.records} · write-class ${e.writes} · dirs [${[...e.dirs].join(', ')}]`);
line();
line(`(C) VERDICT: ${outsideNamed.size === 0
  ? 'NO — zero store paths are named from any of the non-klatch project dirs, over the WHOLE machine. My published 220 / 86 / 1 are complete over every transcript on this machine, not merely over the six dirs they were measured on. This is a STRONGER claim than the one unit-635 published, and it is the one cell in this unit that improves a published figure rather than correcting it.'
  : 'YES — store paths ARE named from outside the klatch dirs. My published 220 / 86 / 1 are UNDER-COUNTS over an incomplete population and must be restated; the named paths are listed above.'}`);
if (outsideNamed.size > 0) {
  const stillNever = !([...outsideNamed.keys()].some((p) => p.endsWith('/topic_pins_revs_and_frozen_readings.md')));
  line(`   headline check: the never-named member is ${stillNever ? 'STILL unnamed outside the klatch dirs — the headline survives even so.' : 'NAMED from outside. unit-635\'s headline is RETRACTED.'}`);
}

// ────────────────────────────────────────────── (D) P6, evidenced instead of asserted by a boolean
hdr('(D) P6 — the survivor entry, with the matching LINES printed and the stale-key check made');
const SURVIVOR = join(STORE, 'feedback_klatch_worktree_push_target_is_head_colon_main.md');
const st = statSync(SURVIVOR);
const sv = readFileSync(SURVIVOR, 'utf8');
line(`bytes now ${st.size} (his memo says 2,605) · mtime ${st.mtime.toISOString()}`);
line(`memo written 2026-12-16 19:59 PT = ${new Date('2026-12-17T03:59:00Z').toISOString()}`);
line(`file modified ${st.mtime > new Date('2026-12-17T03:59:00Z') ? 'AFTER his memo — the 12-byte gap could be a real change and his figure may have been right when written' : 'BEFORE his memo — we read the same bytes and the 12-byte gap needs another explanation'}`);
line();
const lines = sv.split('\n');
for (const seat of ['argus', 'calliope', 'iris']) {
  const sub = new RegExp(seat, 'i');
  const word = new RegExp(`\\b${seat}\\b`, 'i');
  const hits = lines.map((l, i) => [i + 1, l]).filter(([, l]) => sub.test(l));
  line(`'${seat}': substring hits ${hits.length} · word-boundary hits ${lines.filter((l) => word.test(l)).length}`);
  for (const [n, l] of hits) line(`      L${n}: ${l.trim().slice(0, 160)}`);
}
line();
line(`contains '**Absorbed slugs**': ${sv.includes('**Absorbed slugs**')} · contains /absorbed/i: ${/absorbed/i.test(sv)}`);
line();
const wordHit = ['argus', 'calliope', 'iris'].filter((s) => new RegExp(`\\b${s}\\b`, 'i').test(sv));
line(`(D) VERDICT: ${wordHit.length > 0
  ? `his §3 precision is REFUTED on the half about seat names — the file names ${wordHit.join(', ')} as whole words, lines printed above. His other half (no **Absorbed slugs** block) HOLDS. So the live store DOES corroborate part of my unit-635 §2 table, and the "anyone re-deriving it from the live store alone would find nothing" reading is too strong.`
  : 'his §3 precision HOLDS in both halves on a word-boundary key; the arm\'s substring refutation was an instrument artefact and is withdrawn.'}`);

import { writeFileSync } from 'node:fs';
writeFileSync(new URL('./captures/posthoc-1.txt', import.meta.url), out.join('\n') + '\n');
