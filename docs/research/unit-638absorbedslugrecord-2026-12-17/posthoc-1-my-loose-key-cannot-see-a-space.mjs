#!/usr/bin/env node
// unit-638 posthoc 1 — committed BEFORE it runs.
//
// WHY IT EXISTS: reading my own arm capture, P6's loose key is `push[_-]target`. The survivor's own
// index hook in MEMORY.md reads "Klatch worktree push target is HEAD:main (all seats)" — with
// SPACES. My registered loose key cannot see that form. It matched MEMORY.md:65 anyway, but only
// because the same line also carries the underscore filename in a link target. So the cell whose
// entire job was to decide whether P1/P2's 0 is an absence or a spelling artefact was itself blind
// to the store's most natural prose spelling of the thing. That is a defect in the guard, not in the
// finding, and it is mine.
//
// Three cells:
//   (A) the spaced-form key P6 should have had, with its own KP
//   (B) do the 10 declared blocks name any slug that is STILL a live file?
//   (C) a third, spelling-robust key on the distinctive stem `head_colon_main`

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const SEATS = ['argus', 'calliope', 'iris'];
const SURVIVOR = 'feedback_klatch_worktree_push_target_is_head_colon_main';

const mdNames = readdirSync(STORE).filter((f) => f.endsWith('.md')).sort();
const files = [];
const unreadable = [];
for (const name of mdNames) {
  try { files.push({ name, text: readFileSync(join(STORE, name), 'utf8') }); }
  catch (e) { unreadable.push({ name, err: String(e && e.message) }); }
}
console.log(`population: ${files.length} read + ${unreadable.length} unreadable = ${files.length + unreadable.length}`);
console.log('');

// --- (A) the spaced-form key -------------------------------------------------------------------
console.log('=== (A) the key P6 should have had: `push\\s+target`, which my registered key could not see ===');
const spacedRe = /push\s+target/i;
const spaced = [];
for (const f of files) {
  f.text.split('\n').forEach((l, i) => { if (spacedRe.test(l)) spaced.push({ file: f.name, line: i + 1, text: l }); });
}
for (const h of spaced) console.log(`  ${h.file}:${h.line}: ${h.text.trim().slice(0, 240)}`);
console.log(`  total: ${spaced.length} hit(s) across ${new Set(spaced.map((h) => h.file)).size} entr(ies)`);

// KP for this cell: MEMORY.md's hook carries the spaced form verbatim. If the spaced key does not
// find it, the key is broken and this cell says nothing.
const kpA = spaced.some((h) => h.file === 'MEMORY.md');
console.log(`  (A) KP — MEMORY.md's hook reads "push target" in spaced form and must be found: ${kpA ? 'PASS' : 'FAIL'}`);

// The live question: does any spaced-form hit name one of the three seats on the same line?
const spacedSeat = spaced.filter((h) => SEATS.some((s) => new RegExp(`\\b${s}\\b`, 'i').test(h.text)));
console.log(`  spaced-form hits naming a seat on the same line: ${spacedSeat.length}`);
for (const h of spacedSeat) console.log(`    SEAT-ADJACENT ${h.file}:${h.line}: ${h.text.trim().slice(0, 240)}`);
console.log(`  (A) VERDICT: ${!kpA ? 'UNTESTED — key broken' : spacedSeat.length === 0 ? "the spaced form adds 0 seat-adjacent hits, so P6's blindness changed nothing about its conclusion — the defect is real and inconsequential" : "P6'S CONCLUSION IS VOID — the spaced form finds a seat-adjacent line P6 could not see"}`);
console.log('');

// --- (B) do the blocks name anything that still exists? -----------------------------------------
console.log('=== (B) of the slugs declared absorbed across the 10 blocks, how many are STILL live files? ===');
const liveStems = new Set(mdNames.map((n) => n.replace(/\.md$/, '').toLowerCase().replace(/-/g, '_')));
let bullets = 0, stillLive = [], declared = [];
for (const f of files) {
  if (!f.text.includes('Absorbed slugs')) continue;
  const lines = f.text.split('\n');
  const anchor = lines.findIndex((l) => l.includes('Absorbed slugs'));
  let i = anchor;
  while (i < lines.length && !/^\s*-\s/.test(lines[i])) i++;
  for (; i < lines.length && /^\s*-\s/.test(lines[i]); i++) {
    bullets++;
    // every backticked token on the bullet line is a candidate slug (some bullets carry two: the
    // underscore spelling and an "also linked as" kebab spelling)
    for (const m of lines[i].matchAll(/`([^`]+)`/g)) {
      const slug = m[1].trim();
      declared.push({ file: f.name, line: i + 1, slug });
      if (liveStems.has(slug.toLowerCase().replace(/-/g, '_'))) stillLive.push({ file: f.name, line: i + 1, slug });
    }
  }
}
console.log(`  bullets read: ${bullets} · backticked slug tokens on them: ${declared.length} · distinct: ${new Set(declared.map((d) => d.slug.toLowerCase().replace(/-/g, '_'))).size}`);
console.log(`  declared-absorbed slugs that are STILL live .md files: ${stillLive.length}`);
for (const h of stillLive) console.log(`    STILL LIVE ${h.file}:${h.line}: ${h.slug}`);
console.log(`  (B) VERDICT: ${stillLive.length === 0 ? 'every slug declared absorbed is in fact gone from the live store — the blocks are consistent with the store they sit in' : 'at least one slug declared absorbed still exists live — a declared block is not a reliable record of absence'}`);
console.log('');

// --- (C) third key, on the distinctive stem ------------------------------------------------------
console.log('=== (C) spelling-robust third key: the distinctive stem `head_colon_main`, any separator ===');
const stemHits = [];
for (const f of files) {
  const n = f.text.toLowerCase().replace(/-/g, '_');
  n.split('\n').forEach((l, i) => { if (l.includes('head_colon_main')) stemHits.push({ file: f.name, line: i + 1, text: f.text.split('\n')[i] }); });
}
for (const h of stemHits) console.log(`  ${h.file}:${h.line}: ${h.text.trim().slice(0, 240)}`);
const stemSeat = stemHits.filter((h) => SEATS.some((s) => new RegExp(`\\b${s}\\b`, 'i').test(h.text)));
const stemNonSurvivor = stemHits.filter((h) => !h.text.toLowerCase().replace(/-/g, '_').includes(SURVIVOR));
console.log(`  total: ${stemHits.length} · naming a seat on the same line: ${stemSeat.length} · not carrying the survivor stem: ${stemNonSurvivor.length}`);
console.log(`  (C) VERDICT: ${stemHits.length === 0 ? 'KEY BROKEN — the survivor stem itself contains head_colon_main, so 0 is impossible; claim nothing' : stemNonSurvivor.length === 0 ? 'every occurrence of the stem in the whole store belongs to the survivor. Three independent keys (exact slug, loose, stem) now agree the three absorbed slugs appear nowhere.' : 'the stem appears outside the survivor — inspect the lines above before trusting P1/P2'}`);
console.log('');

console.log('=== summary ===');
console.log(`(A) spaced-form key: ${spaced.length} hit(s), ${spacedSeat.length} seat-adjacent, KP ${kpA ? 'PASS' : 'FAIL'}`);
console.log(`(B) declared-absorbed slugs still live: ${stillLive.length} of ${declared.length} token(s) on ${bullets} bullet(s)`);
console.log(`(C) head_colon_main outside the survivor: ${stemNonSurvivor.length} of ${stemHits.length}`);
