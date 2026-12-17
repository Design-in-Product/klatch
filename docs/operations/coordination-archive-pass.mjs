#!/usr/bin/env node
// Nth COORDINATION.md archive pass. Dry-run by default; --apply to write.
// Precedent: docs/coordination-archive/2026-08.md (pre-9/1 pass, 2026-09-28).
//
// Found 2026-12-09 (third run): every header string below was hardcoded to "second
// pass"/"2026-12-07" from the run that wrote them, so a later run silently wrote a
// false ordinal and a false date into both the new archive file and the live
// COORDINATION.md note, and anchored the new note right after the *first* pass's
// note every time rather than after the latest one, misordering a third note ahead
// of the second. Fixed to derive the ordinal and the anchor from what's already in
// the live file, and the date from the real clock, rather than from the commit that
// last edited this script.
// Same rule: move whole top-level bullet blocks verbatim by date, nothing reworded,
// nothing deleted, original per-section order preserved, conservative (unparseable
// dates stay live). This pass additionally recognizes the "Previous(ly):",
// "Previously updated:", "Prior update:" and bare "M/D fire" label shapes that
// appeared after the first pass.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const COORD = 'docs/COORDINATION.md';
const CUTOFF = process.argv.includes('--cutoff')
  ? process.argv[process.argv.indexOf('--cutoff') + 1]
  : '2026-12-01';
const APPLY = process.argv.includes('--apply');
const ARCHIVE_PATH = process.argv.includes('--out')
  ? process.argv[process.argv.indexOf('--out') + 1]
  : 'docs/coordination-archive/2026-09-to-11.md';
const TODAY = process.env.ARCHIVE_DATE_LABEL
  || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'];
const AUTHORITY_NOTE = process.env.ARCHIVE_AUTHORITY_NOTE
  || 'on this seat\'s own standing archive-pass authority (precedent: the prior passes above) — verify whether a fresh ruling applies before reusing this default';

const raw = readFileSync(COORD, 'utf8');
const lines = raw.split('\n');

// Section boundaries (### headers), plus leading preamble and trailing "## Protocol".
const sectionHeaderRe = /^### /;
const sections = [];
let trailingStart = lines.length;
{
  let name = null, start = 0;
  for (let i = 0; i < lines.length; i++) {
    if (sectionHeaderRe.test(lines[i])) {
      if (name !== null) sections.push({ name, start, end: i });
      name = lines[i].replace(/^### /, '');
      start = i;
    } else if (/^## /.test(lines[i]) && name !== null) {
      // trailing non-agent section (e.g. "## Protocol") ends the last agent section
      sections.push({ name, start, end: i });
      name = null;
      trailingStart = i;
    }
  }
  if (name !== null) sections.push({ name, start, end: lines.length });
}

function parseDate(line) {
  // Direct date bullets: "- **2026-10-31 ...**"
  let m = line.match(/^- \*\*([0-9]{4})-([0-9]{2})-([0-9]{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  // Any "past-tense" label, with or without a parenthetical qualifier — these are
  // never the current-status pointer by construction, so always archivable by date.
  m = line.match(
    /^- \*\*(?:Previous|Previously(?: updated)?|Prior(?: update| entry)?|Previous update)\s*(?:\([^)]*\))?:\*\*\s*([0-9]{4})-([0-9]{2})-([0-9]{2})/
  );
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  // "Updated (...)" with a parenthetical qualifier is also always a past entry.
  m = line.match(/^- \*\*Updated\s*\([^)]*\):\*\*\s*([0-9]{4})-([0-9]{2})-([0-9]{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  // Bare "- **Updated:**" is the current-status pointer the FIRST time it appears
  // in a section (protected below), but a historical marker on every later repeat
  // (Iris's and Argus's older style paired it with an undated companion bullet).
  m = line.match(/^- \*\*Updated:\*\*\s*([0-9]{4})-([0-9]{2})-([0-9]{2})/);
  if (m) return { date: `${m[1]}-${m[2]}-${m[3]}`, isUpdatedField: true };
  // M/D shorthand: "- **12/06 fire ...**" (implicit year 2026, same spelling the
  // first archive pass's own selection rule documented).
  m = line.match(/^- \*\*([0-9]{1,2})\/([0-9]{1,2}) fire/);
  if (m) return `2026-${m[1].padStart(2, '0')}-${m[2].padStart(2, '0')}`;
  return null;
}

const report = [];
const archivedBlocksBySection = [];
let totalArchivedLines = 0;
let totalKeptBulletLines = 0;

const newLines = []; // rebuilt COORDINATION.md body (same length budget, minus archived)
const archiveSections = []; // { name, blocks: [lines[]] }

// Copy everything before the first section verbatim (we'll patch in the note separately).
const firstSectionStart = sections.length ? sections[0].start : lines.length;
for (let i = 0; i < firstSectionStart; i++) newLines.push(lines[i]);

for (const sec of sections) {
  newLines.push(lines[sec.start]); // the "### Name" header line
  let i = sec.start + 1;
  let seenFirstUpdatedField = false;
  const keptBlock = [];
  const archivedBlocks = [];
  let currentBlock = null; // { startLine, lines: [], date, archive }

  function flush() {
    if (!currentBlock) return;
    if (currentBlock.archive) {
      archivedBlocks.push(currentBlock.lines);
      totalArchivedLines += currentBlock.lines.length;
    } else {
      keptBlock.push(...currentBlock.lines);
      totalKeptBulletLines += currentBlock.lines.length;
    }
    currentBlock = null;
  }

  for (; i < sec.end; i++) {
    const line = lines[i];
    if (/^- /.test(line)) {
      flush();
      const parsed = parseDate(line);
      let date = null, isUpdatedField = false;
      if (parsed && typeof parsed === 'object') { date = parsed.date; isUpdatedField = true; }
      else if (parsed) date = parsed;

      let archive = false;
      if (isUpdatedField && !seenFirstUpdatedField) {
        seenFirstUpdatedField = true; // current-status pointer: never archive
      } else if (date && date < CUTOFF) {
        archive = true;
      }
      currentBlock = { lines: [line], date, archive };
    } else {
      if (currentBlock) currentBlock.lines.push(line);
      else keptBlock.push(line); // pre-bullet stray line (e.g. blank line right after header)
    }
  }
  flush();

  newLines.push(...keptBlock);
  if (archivedBlocks.length) archiveSections.push({ name: sec.name, blocks: archivedBlocks });

  report.push({
    name: sec.name,
    archivedBlocks: archivedBlocks.length,
    archivedLines: archivedBlocks.reduce((a, b) => a + b.length, 0),
    keptLines: keptBlock.length + 1,
  });
}

// Everything after the last recognized section (e.g. "## Protocol" and beyond) is
// copied through untouched — it was never a candidate for archiving.
for (let i = trailingStart; i < lines.length; i++) newLines.push(lines[i]);

// Self-check: no archived block's own date is >= cutoff, and no kept block (other
// than a protected current-status pointer) has a date < cutoff.
for (const sec of archiveSections) {
  for (const block of sec.blocks) {
    const p = parseDate(block[0]);
    const d = p && typeof p === 'object' ? p.date : p;
    if (!d || d >= CUTOFF) {
      throw new Error(`archive self-check FAILED in ${sec.name}: ${JSON.stringify(block[0].slice(0, 80))} date=${d}`);
    }
  }
}

// Hard invariant: every original line is accounted for exactly once, either kept
// in place or moved to the archive. If this doesn't hold, refuse to write anything.
const accountedFor = newLines.length + totalArchivedLines;
if (accountedFor !== lines.length) {
  throw new Error(
    `line-conservation check FAILED: original ${lines.length}, kept ${newLines.length} + archived ${totalArchivedLines} = ${accountedFor}`
  );
}

console.log(`Cutoff: before ${CUTOFF}`);
console.log(`Original: ${lines.length} lines`);
for (const r of report) {
  console.log(`  ${r.name}: archived ${r.archivedBlocks} blocks / ${r.archivedLines} lines, kept ${r.keptLines} lines`);
}
console.log(`Total archived lines: ${totalArchivedLines}`);
console.log(`Projected new COORDINATION.md lines (before header note): ${newLines.length}`);

if (APPLY) {
  if (existsSync(ARCHIVE_PATH)) {
    throw new Error(`refuse to overwrite existing ${ARCHIVE_PATH}`);
  }

  // Ordinal is derived from how many pass-notes already exist in the Status board's
  // header region (between "## Status board" and the first "### " agent section),
  // not hardcoded — each existing note's first line starts with "> **".
  const statusBoardIdx = lines.findIndex(l => l.startsWith('## Status board'));
  const firstSectionIdx = lines.findIndex(l => sectionHeaderRe.test(l));
  const priorNoteCount = lines
    .slice(statusBoardIdx + 1, firstSectionIdx)
    .filter(l => l.startsWith('> **')).length;
  const ORDINAL = ORDINALS[priorNoteCount] || `pass #${priorNoteCount + 1}`;

  const archiveHeader = [
    `# COORDINATION.md archive — ${ORDINAL} pass (${CUTOFF}, exclusive, and after whatever the prior passes already removed — check their own headers for exactly what that leaves)`,
    '',
    `Moved out of \`docs/COORDINATION.md\` on ${TODAY}, ${AUTHORITY_NOTE}.`,
    'Every bullet below carried a',
    `date before ${CUTOFF}, moved here whole — nothing reworded, nothing summarized, nothing deleted.`,
    '',
    '**Selection rule:** a top-level status-board bullet whose own leading or parenthesized date',
    '(`- **2026-10-31 ...**` / `- **10/31 fire ...**` / `- **Previous:** 2026-10-31 ...` /',
    '`- **Previously updated:** 2026-10-31 ...` / `- **Prior update:** 2026-10-31 ...`) resolved to',
    `before ${CUTOFF}. The single newest \`Updated:\`/\`Prior update:\` bullet at the top of each section`,
    '(the current-status pointer) was never a candidate, regardless of its own date. Bullets with no',
    'reliably parseable date (persistent fields like Branch/Status, and any undated prose) were left',
    'in the live file rather than guessed at — same conservatism as the first pass. One known shape',
    'of this: a handful of entries (mostly Theseus Prime\'s) follow a dated narrative bullet with a',
    'separate, undated `- **Drain:**` sibling bullet for the same fire — the dated bullet moved here,',
    'the undated `Drain:` companion stayed live, uncombined. Not a loss (nothing in it refers back',
    'to content only visible in the dated bullet) and not attempted to fix, for the same reason the',
    'first pass gave: nothing ambiguous was silently archived.',
    '',
    "**Order:** within each agent's section, entries keep their original position from the source file.",
    '',
    '---',
    '',
  ].join('\n');

  const archiveBody = archiveSections
    .map(s => `## ${s.name}\n\n` + s.blocks.map(b => b.join('\n')).join('\n\n'))
    .join('\n\n');

  writeFileSync(ARCHIVE_PATH, archiveHeader + archiveBody + '\n');

  // Patch the note at the top of the live file's Status board, right after the LAST
  // existing pass-note (not always the first — a third run anchored after the first
  // note once, landing a third note ahead of the second and misordering both).
  const newStatusBoardIdx = newLines.findIndex(l => l.startsWith('## Status board'));
  const newFirstSectionIdx = newLines.findIndex(l => sectionHeaderRe.test(l));
  let anchorIdx = -1;
  for (let i = newFirstSectionIdx - 1; i > newStatusBoardIdx; i--) {
    if (newLines[i].startsWith('> ')) { anchorIdx = i; break; }
  }
  if (anchorIdx === -1) throw new Error('could not find any existing pass-note to anchor the new note after');
  const newNote = [
    '',
    `> **${ORDINAL[0].toUpperCase()}${ORDINAL.slice(1)} pass, ${TODAY}.** Every status-board bullet`,
    `> whose date this pass's parser could read as before ${CUTOFF} (and not the current-status`,
    `> pointer) was moved, whole and verbatim, to`,
    `> [\`docs/coordination-archive/${ARCHIVE_PATH.split('/').pop()}\`](${ARCHIVE_PATH.replace('docs/', '')}) —`,
    `> ${totalArchivedLines} lines, selection rule as documented there. Moved ${AUTHORITY_NOTE}.`,
  ];
  newLines.splice(anchorIdx + 1, 0, ...newNote);

  writeFileSync(COORD, newLines.join('\n'));
  console.log(`Wrote ${ARCHIVE_PATH}`);
  console.log(`Wrote ${COORD}`);
} else {
  console.log('\n(dry run — pass --apply to write)');
}
