#!/usr/bin/env node
// unit-626 — reach reconstruction.
//
// Drives the four cells registered in PRE-REGISTRATION.md (committed alone, before this file
// existed):
//   P1  KP / VOID GATE  — the reconstructed hit set at 98d2487d must be non-empty for
//                         docs/COORDINATION.md AND must contain the verdict-carrying line.
//                         Forced by SR3; not counted as a finding. If it is empty, every zero
//                         below is unreadable and the arm says so instead of printing a verdict.
//   P2  reproduces HIS figure about MY table: six of my seven rows needle-free at ec7006e3.
//       Graded PER ROW. A row whose file or line does not resolve is UNRESOLVED, never 0.
//   P3  THE FINDING — census of his WHOLE reconstructed hit set for verdict-carrying lines.
//   P4  against myself — filename-grain census of tracked paths under docs/ at ec7006e3.
//   L3  check — did any commit touch docs/COORDINATION.md between de07c336 and 98d2487d?
//
// No writeFileSync anywhere in this driver. Output is redirected at the shell.
// Every figure printed here is computed in this process from `git` output; nothing is typed in.

import { execFileSync } from 'node:child_process';

const REV_TABLE = 'ec7006e3';   // the rev MY seven-site table pinned
const REV_HIS   = '98d2487d';   // c5c8e540^ — the tree his 17:24-17:26 grep ran against
const REV_MINE  = 'de07c336';   // the commit that put the verdict line into COORDINATION.md

// HIS four needles, verbatim from his 12-14 log :433-435 and his 12-15 memo.
const BLAST_NEEDLES = [
  'ACC_BLIND',
  'WRITE_BLIND',
  'write-span mechanism',
  'accumulate-span mechanism',
];
const blastRe = () => new RegExp(BLAST_NEEDLES.join('|'), 'g');

// L1: deliberately OVER-wide containment match for the refuted verdict. A bare /clean/ would fuse
// this verdict with every clean-worktree status line; this requires publish* to co-occur with
// clean* on the same physical line, or the "needs amending" form. The final split is a HAND
// classification over whatever this matches, and is labelled as such in RESULTS.md.
function carriesVerdict(line) {
  const hasPub = /publish/i.test(line);
  const hasClean = /\bclean\b/i.test(line);
  const hasAmend = /needs? amending/i.test(line);
  return (hasPub && hasClean) || hasAmend;
}

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
}

// Read a blob at a rev. Returns null (never throws past here) when the path is absent at that rev,
// so an UNRESOLVED row can be told apart from a needle-free one.
function blobAt(rev, path) {
  try {
    return git(['show', `${rev}:${path}`]);
  } catch (e) {
    return null;
  }
}

function lineOf(blob, n) {
  if (blob === null) return null;
  const lines = blob.split('\n');
  if (n < 1 || n > lines.length) return null;
  return lines[n - 1];
}

const ex = (s, n = 160) => (s.length <= n ? s : s.slice(0, n) + ` …[+${s.length - n} ch]`);

let gateDead = false;

// ---------------------------------------------------------------------------
console.log('=== unit-626 arm — reach reconstruction ===');
console.log('node', process.version);
console.log('clock:', git(['log', '-1', '--format=%H']).trim().slice(0, 8), '(HEAD at drive time)');
console.log('REV_TABLE', REV_TABLE, '| REV_HIS', REV_HIS, '| REV_MINE', REV_MINE);

// ---------------------------------------------------------------------------
// L3 — is the reconstruction exact or approximate?
console.log('\n--- L3: commits touching docs/COORDINATION.md in (de07c336, 98d2487d] ---');
const between = git([
  'log', '--format=%h %ad %an', '--date=iso-local',
  `${REV_MINE}..${REV_HIS}`, '--', 'docs/COORDINATION.md',
]).trim();
if (between === '') {
  console.log('NONE — the line my bullet added was byte-identical in his tree at grep time.');
  console.log('L3 VERDICT: reconstruction is EXACT for docs/COORDINATION.md.');
} else {
  console.log(between);
  console.log('L3 VERDICT: reconstruction is APPROXIMATE — intervening commit(s) above.');
}

// ---------------------------------------------------------------------------
// Reconstruct his grep: every line under docs/ at REV_HIS matching the four needles.
console.log('\n--- reconstructed hit set at', REV_HIS, '(his four needles, all of docs/) ---');
const hisFiles = git(['ls-tree', '-r', '--name-only', REV_HIS, 'docs/'])
  .split('\n').filter(Boolean);
console.log('tracked files under docs/ at', REV_HIS + ':', hisFiles.length);

const hits = [];           // {path, line, text}
const perFile = new Map();
for (const p of hisFiles) {
  const blob = blobAt(REV_HIS, p);
  if (blob === null) { console.log('UNREADABLE BLOB:', p); continue; }
  const lines = blob.split('\n');
  let n = 0;
  lines.forEach((text, i) => {
    if (new RegExp(BLAST_NEEDLES.join('|')).test(text)) {
      hits.push({ path: p, line: i + 1, text });
      n++;
    }
  });
  if (n) perFile.set(p, n);
}
console.log('files with >=1 hit:', perFile.size, '| total hit LINES:', hits.length);
for (const [p, n] of [...perFile].sort((a, b) => b[1] - a[1])) {
  console.log(`  ${String(n).padStart(3)}  ${p}`);
}

// ---------------------------------------------------------------------------
// P1 — KP / VOID GATE.
console.log('\n--- P1: KP / VOID GATE (forced by SR3, NOT counted) ---');
const coordHits = hits.filter(h => h.path === 'docs/COORDINATION.md');
console.log('hits in docs/COORDINATION.md at', REV_HIS + ':', coordHits.length,
  '| lines:', coordHits.map(h => h.line).join(', '));
const coordVerdictHits = coordHits.filter(h => carriesVerdict(h.text));
console.log('of those, carrying the verdict:', coordVerdictHits.length,
  '| lines:', coordVerdictHits.map(h => h.line).join(', ') || '(none)');
if (coordHits.length === 0 || coordVerdictHits.length === 0) {
  gateDead = true;
  console.log('P1 GATE DEAD — the harness returns an empty population where SR3 established a');
  console.log('  member. Every zero printed below this point is UNREADABLE and no cell is graded.');
} else {
  console.log('P1 PASS — population non-empty and the verdict-carrying member is present.');
  for (const h of coordVerdictHits) {
    console.log(`  ${h.path}:${h.line}  (${Buffer.byteLength(h.text, 'utf8')} B)`);
    console.log(`    HEAD: ${ex(h.text.slice(0, 180), 180)}`);
    console.log(`    TAIL: …${h.text.slice(-180)}`);
  }
}

// Cross-rev identity: is COORDINATION.md:2589@98d2487d the same physical line as :2671@ec7006e3?
console.log('\n--- cross-rev identity of the row-1 line ---');
const row1AtTable = lineOf(blobAt(REV_TABLE, 'docs/COORDINATION.md'), 2671);
for (const h of coordVerdictHits) {
  const same = row1AtTable !== null && h.text === row1AtTable;
  console.log(`  ${REV_HIS}:${h.line} === ${REV_TABLE}:2671 ?`, same ? 'IDENTICAL BYTES' : 'DIFFERENT');
}

// ---------------------------------------------------------------------------
// P2 — my seven rows, per row, at the rev my table pinned.
console.log('\n--- P2: my seven-site table under HIS four needles at', REV_TABLE, '---');
const MEMO_1459 = 'docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-your-two-variants-are-mapped-onto-the-wrong-mechanisms-so-the-cell-you-did-not-count-is-the-live-one-and-your-published-sentence-is-clean-2026-12-14.md';
const ROWS = [
  { row: 1, path: 'docs/COORDINATION.md', line: 2671 },
  { row: 2, path: 'docs/COORDINATION.md', line: 2675 },
  { row: 3, path: 'docs/logs/2026-12-14-theseus-log.md', line: 202 },
  { row: 4, path: 'docs/research/unit-624variantmapping-2026-12-14/RESULTS.md', line: 22 },
  { row: 5, path: 'docs/research/unit-624variantmapping-2026-12-14/RESULTS.md', line: 84 },
  { row: 6, path: MEMO_1459, line: 8 },
  { row: 7, path: MEMO_1459, line: 66 },
];
const p2 = [];
for (const r of ROWS) {
  const blob = blobAt(REV_TABLE, r.path);
  const text = lineOf(blob, r.line);
  if (text === null) {
    p2.push({ ...r, state: 'UNRESOLVED', needles: null, verdict: null });
    console.log(`row ${r.row}  UNRESOLVED — ${blob === null ? 'path absent' : 'line out of range'} at ${REV_TABLE}: ${r.path}:${r.line}`);
    continue;
  }
  const m = text.match(blastRe()) || [];
  const v = carriesVerdict(text);
  p2.push({ ...r, state: m.length === 0 ? 'NEEDLE-FREE' : 'CARRIES-NEEDLE', needles: m, verdict: v });
  console.log(`row ${r.row}  ${m.length === 0 ? 'NEEDLE-FREE' : 'CARRIES-NEEDLE'}  needles=${m.length} ${JSON.stringify(m)}  verdict=${v}  ${Buffer.byteLength(text, 'utf8')} B  ${r.path}:${r.line}`);
  console.log(`        ${ex(text.trim(), 150)}`);
}
const needleFree = p2.filter(r => r.state === 'NEEDLE-FREE').length;
const carrying = p2.filter(r => r.state === 'CARRIES-NEEDLE').length;
const unresolved = p2.filter(r => r.state === 'UNRESOLVED').length;
console.log(`P2 TOTALS: needle-free ${needleFree} · carries-needle ${carrying} · unresolved ${unresolved} (of ${ROWS.length})`);

// ---------------------------------------------------------------------------
// P3 — verdict census over the WHOLE reconstructed hit set.
console.log('\n--- P3: verdict-carrying lines inside his reconstructed hit set ---');
const verdictHits = hits.filter(h => carriesVerdict(h.text));
console.log('verdict-carrying hit lines:', verdictHits.length, 'of', hits.length, 'hit lines');

// Nearest preceding "### " heading, so a COORDINATION.md site can be attributed to a seat section
// by machine rather than by hand.
function sectionOf(path, line) {
  const blob = blobAt(REV_HIS, path);
  if (blob === null) return '(blob absent)';
  const lines = blob.split('\n');
  for (let i = Math.min(line, lines.length) - 1; i >= 0; i--) {
    if (lines[i].startsWith('### ')) return `${lines[i].slice(4).trim()} (heading @${i + 1})`;
  }
  return '(no ### heading above)';
}

for (const h of verdictHits) {
  const inReplyTarget = h.path === MEMO_1459;
  console.log(`\n  ${h.path}:${h.line}  (${Buffer.byteLength(h.text, 'utf8')} B)`);
  console.log(`    in-the-memo-he-was-answering: ${inReplyTarget}`);
  if (h.path === 'docs/COORDINATION.md') console.log(`    section: ${sectionOf(h.path, h.line)}`);
  console.log(`    needles on this line: ${JSON.stringify(h.text.match(blastRe()) || [])}`);
  console.log(`    HEAD: ${ex(h.text.trim(), 150)}`);
  if (h.text.length > 300) console.log(`    TAIL: …${h.text.slice(-150)}`);
}

const outsideMemo = verdictHits.filter(h => h.path !== MEMO_1459);
console.log(`\nP3 TOTALS: ${verdictHits.length} verdict-carrying hit lines · ${verdictHits.length - outsideMemo.length} inside the memo he was answering · ${outsideMemo.length} outside it`);
console.log('Outside-the-memo sites (authorship split is a HAND classification in RESULTS.md):');
for (const h of outsideMemo) console.log(`  ${h.path}:${h.line}`);

// ---------------------------------------------------------------------------
// P4 — filename grain. Closes the open item his §4 flagged.
console.log('\n--- P4: filename-grain census of tracked paths under docs/ at', REV_TABLE, '---');
const tablePaths = git(['ls-tree', '-r', '--name-only', REV_TABLE, 'docs/'])
  .split('\n').filter(Boolean);
console.log('tracked paths under docs/ at', REV_TABLE + ':', tablePaths.length);
const mailPaths = tablePaths.filter(p => p.startsWith('docs/mail/'));
const mailOutsideRead = mailPaths.filter(p => !p.startsWith('docs/mail/read/'));
console.log('  docs/mail/ total:', mailPaths.length, '| outside read/:', mailOutsideRead.length);

// A path has no sentences; the verdict appears in it as hyphenated words. Keyed on the same
// publish*+clean* co-occurrence, over the path with hyphens read as spaces. L4: this is a FLOOR.
function pathCarriesVerdict(p) {
  const words = p.split('/').pop().replace(/-/g, ' ');
  return carriesVerdict(words);
}
const pathHits = tablePaths.filter(pathCarriesVerdict);
console.log('paths carrying the verdict at filename grain:', pathHits.length);
for (const p of pathHits) console.log('  ' + p);

// Would any CONTENT-grained reader have reached these? Only if the claim also appears inside.
console.log('\n  does each such path also carry the verdict in its CONTENT?');
for (const p of pathHits) {
  const blob = blobAt(REV_TABLE, p);
  if (blob === null) { console.log(`    ${p}: blob absent`); continue; }
  const inside = blob.split('\n').map((t, i) => [i + 1, t]).filter(([, t]) => carriesVerdict(t));
  console.log(`    ${p}: ${inside.length} content line(s) — ${inside.map(([n]) => n).join(', ') || 'NONE (path-only)'}`);
}

// ---------------------------------------------------------------------------
console.log('\n=== SUMMARY (printed once, from the figures computed above) ===');
if (gateDead) {
  console.log('GATE DEAD — no cell graded. See P1.');
} else {
  console.log(`P1 GATE PASS · P2 ${needleFree} needle-free / ${carrying} carrying / ${unresolved} unresolved of ${ROWS.length}` +
    ` · P3 ${verdictHits.length} verdict-carrying hit lines, ${outsideMemo.length} outside his reply target` +
    ` · P4 ${pathHits.length} path(s) at filename grain`);
}
console.log('ARM COMPLETE');
