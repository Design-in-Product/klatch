#!/usr/bin/env node
// unit-640 posthoc 4 — committed BEFORE it runs.
//
// WHY IT EXISTS: posthoc 3 (C) printed the thing this unit had been circling without seeing. The two
// prefix-dropped "aliases" are not aliases invented for the bullet. They are the entry's own YAML
// `name:` field, recorded in the Write tool call that created the file:
//
//     file_path .../memory/feedback_a_key_compared_against_a_drive_must_read_the_drives_tree.md
//     content   "---\nname: a-key-compared-against-a-drive-must-read-the-drives-tree\n…"
//
// and a Daedalus run on 11/15 REFUSED on exactly this:
//
//     ! name field "a-key-compared-…" != slug "feedback_a_key_compared_…" in feedback_a_key_compared_….md
//
// MEMORY.md's own preamble records the class — "8 files whose `name:` ≠ filename, so `[[…]]` links
// exist in both spellings". That figure has not been verified by anyone this session, and this unit
// has been treating its consequence as an unexplained alias convention for four cells.
//
// TWO CELLS:
//   (A) the live store: every entry whose `name:` disagrees with its filename, classified by HOW
//       (separator-only / prefix-dropped / other), against the preamble's declared 8
//   (B) posthoc 3 (A)'s verdict predicate, which was wrong where its data was right — re-stated with
//       a predicate derived from the printed cells instead of from a guess about which seats would
//       appear
//
// (A) reads the live store only. (B) re-reads posthoc 3's own capture; it searches no corpus, so it
// cannot plant anything.

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const REPO = '/Users/xian/Development/klatch-worktrees/theseus';
const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const P3 = join(REPO, 'docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/captures/posthoc-3.out');
const TZ = 'America/Los_Angeles';

const fold = (s) => s.trim().toLowerCase().replace(/-/g, '_');

console.log(`unit-640 posthoc 4 — run started ${new Date().toLocaleString('en-US', { timeZone: TZ })} PT`);
console.log('');

// --- (A) name: against filename, over the live store ----------------------------------------------
console.log('='.repeat(100));
console.log('(A) EVERY ENTRY WHOSE `name:` DISAGREES WITH ITS FILENAME — the class MEMORY.md declares at 8');
console.log('='.repeat(100));
const names = readdirSync(STORE).filter((f) => f.endsWith('.md')).sort();
let read = 0, unreadable = 0, noName = 0;
const sepOnly = [], prefixDropped = [], other = [];
for (const f of names) {
  let text;
  try { text = readFileSync(join(STORE, f), 'utf8'); read++; } catch { unreadable++; continue; }
  // front matter only: the first `name:` at the head of the file, inside the leading `---` block
  const lines = text.split('\n');
  if (lines[0].trim() !== '---') { noName++; continue; }
  let nameVal = null;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '---') break;
    const m = lines[i].match(/^name:\s*(.+?)\s*$/);
    if (m) { nameVal = m[1].replace(/^["']|["']$/g, '').trim(); break; }
  }
  if (nameVal === null) { noName++; continue; }
  const stem = f.replace(/\.md$/, '');
  if (nameVal === stem) continue;
  const rec = { file: f, name: nameVal, stem };
  if (fold(nameVal) === fold(stem)) sepOnly.push(rec);
  else if (fold(stem).endsWith(fold(nameVal)) && fold(stem) !== fold(nameVal)) prefixDropped.push({ ...rec, dropped: stem.slice(0, stem.length - nameVal.length) });
  else other.push(rec);
}
console.log(`  population: ${read} read · ${unreadable} unreadable · ${noName} with no front-matter name: field`);
console.log(`  entries whose name: disagrees with its filename: ${sepOnly.length + prefixDropped.length + other.length}`);
console.log('');
console.log(`  SEPARATOR-ONLY (name: is the kebab spelling of its own filename): ${sepOnly.length}`);
for (const r of sepOnly) console.log(`    ${r.file}\n      name: ${r.name}`);
console.log('');
console.log(`  PREFIX-DROPPED (name: is a suffix of the filename — the class this unit's 2 survivors sit in): ${prefixDropped.length}`);
for (const r of prefixDropped) console.log(`    ${r.file}\n      name: ${r.name}   [filename carries a leading "${r.dropped}" the name: does not]`);
console.log('');
console.log(`  OTHER (a real disagreement, neither separators nor a prefix): ${other.length}`);
for (const r of other) console.log(`    ${r.file}\n      name: ${r.name}`);
console.log('');
const total = sepOnly.length + prefixDropped.length + other.length;
console.log(`  MEMORY.md's preamble declares this class at 8. Measured here: ${total} (${sepOnly.length} separator-only + ${prefixDropped.length} prefix-dropped + ${other.length} other).`);
console.log(`  (A) VERDICT: ${total === 8 ? 'the declared 8 reproduces exactly against the live store.' : `the declared 8 does NOT reproduce — the live store has ${total}. Reported as a figure to be corrected in the\n  store's own preamble, not as an error in this unit; the members are printed above so the direction is auditable.`}`);
console.log('');
console.log('  AND THE POINT FOR THIS UNIT: the two prefix-dropped tokens the arm found surviving the');
console.log('  separator fold are not an alias CONVENTION. They are the entry\'s own `name:` field. The');
console.log('  `(also linked as …)` parenthetical on the bullet is recording the name-field spelling, which');
console.log('  is what `[[wikilinks]]` elsewhere in the store actually resolve against — so the bullet is');
console.log('  right to carry both, and a census keyed on either spelling alone is incomplete by construction.');
const twoSurvivors = prefixDropped.filter((r) => /execfilesync|a_key_compared_against_a_drive/.test(r.file));
console.log(`  of the ${prefixDropped.length} prefix-dropped entries, those matching this unit's 2 survivors: ${twoSurvivors.length}`);
for (const r of twoSurvivors) console.log(`    CONFIRMED ${r.file} → name: ${r.name}`);
console.log('');

// --- (B) posthoc 3 (A)'s verdict predicate, re-stated ----------------------------------------------
console.log('='.repeat(100));
console.log('(B) POSTHOC 3 (A)\'s VERDICT PREDICATE WAS NARROWER THAN ITS OWN DATA');
console.log('='.repeat(100));
const p3 = readFileSync(P3, 'utf8').split('\n');
const aHdr = p3.findIndex((l) => /^\(A\) WAS POSTHOC 1'S KP-NEG SELF-PLANTED\?/.test(l));
if (aHdr === -1) { console.log('  REFUSE: posthoc 3 (A) header not found.'); process.exit(2); }
const found = p3.slice(aHdr, aHdr + 12).find((l) => /this reconstruction finds:/.test(l));
const m = found && found.match(/finds:\s*(\d+)\s*—\s*pre-\S+\s*(\d+)\s*·\s*\S+\s*(\d+)\s*·\s*UNDATED\s*(\d+)/);
if (!m) { console.log('  REFUSE: could not slice posthoc 3 (A) figures.'); process.exit(2); }
const [tot, pre, today, undated] = [+m[1], +m[2], +m[3], +m[4]];
const dirRows = [];
for (let i = aHdr; i < aHdr + 14; i++) {
  const d = p3[i] && p3[i].match(/^\s+(\d+) × (\S+)$/);
  if (d) dirRows.push({ n: +d[1], dir: d[2] });
}
console.log(`  sliced from ${P3.replace(REPO + '/', '')}:${aHdr + 1}- : total ${tot} · pre ${pre} · today ${today} · undated ${undated}`);
for (const d of dirRows) console.log(`    ${d.n} × ${d.dir}`);
const allKlatch = dirRows.length > 0 && dirRows.every((d) => d.dir.includes('klatch-worktrees'));
const sumDirs = dirRows.reduce((a, b) => a + b.n, 0);
console.log(`  dir rows sum to ${sumDirs} against a total of ${tot}: ${sumDirs === tot ? 'closes' : 'DOES NOT CLOSE'}`);
console.log(`  every dir is a klatch worktree seat: ${allKlatch ? 'YES' : 'no'} · pre-today occurrences: ${pre}`);
console.log('');
console.log(`  posthoc 3 (A) printed: "the 4 occurrences are not confined to today and this seat (0 pre-today)."`);
console.log(`  THAT SENTENCE IS WRONG, and the cell under it is right. Its predicate required every project`);
console.log(`  dir to contain "theseus"; one of the four is in Daedalus's. But the registered question was`);
console.log(`  whether the needle PRE-EXISTED the instruments that searched for it, and the answer the cell`);
console.log(`  printed is ${pre} pre-today of ${tot}.`);
console.log('');
console.log(`  (B) VERDICT: ${pre === 0 && allKlatch
  ? `SELF-PLANTING CONFIRMED, by both instruments rather than one. ${tot} occurrences, ${pre} predating today, all in\n  klatch worktree seats. The fourth is in Daedalus's dir because his unit-639 arm PRINTED the needle\n  into its own capture, and that capture text became a tool_result line in his transcript — so his\n  gate passed at 13:22 and then planted the string it had just certified absent. A typed negative\n  control does not merely risk self-planting; publishing its result plants it for every later run.`
  : `not established: ${pre} pre-today occurrence(s), klatch-only ${allKlatch}. The printed rows above govern.`}`);
console.log('');
console.log(`run ended ${new Date().toLocaleString('en-US', { timeZone: TZ })} PT`);
