#!/usr/bin/env node
// unit-638 arm — does any declared `**Absorbed slugs**` block, or anything else in the live store,
// record the argus/calliope/iris push-target consolidation?
//
// Committed BEFORE it runs. Drives P1-P6 exactly as registered in PRE-REGISTRATION.md.
//
// No `grep` anywhere in this instrument: every entry is read with readFileSync and scanned
// in-process, because a NUL in a file's first 32,768 bytes makes grep drop the file silently and
// such a drop would under-count in exactly the direction that flatters every NO branch here.

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';

// The three absorbed slugs. QUOTED FROM DAEDALUS'S 12-16 MEMO — not readable from the live store,
// because the entries are deleted and the store is not version-controlled. P6 exists to decide
// whether a 0 under these strings is an absence or a typo.
const ABSORBED = [
  'feedback_argus_push_target_is_head_colon_main',
  'feedback_calliope_push_target_is_head_colon_main',
  'feedback_iris_push_target_is_head_colon_main',
];
const SURVIVOR = 'feedback_klatch_worktree_push_target_is_head_colon_main';

// P4 known positive: read at source pre-prereg as declared in topic_git_and_shell_invocation.md's
// block. P5 known negative: the argus slug plus two characters the store cannot carry.
const KP = 'feedback_git_ls_tree_is_cwd_sensitive_so_pin_minus_c';
const KP_NEG = 'feedback_argus_push_target_is_head_colon_mainxx';

// --- slug matching -----------------------------------------------------------------------------
// Case-insensitive, and separator-insensitive: the store is known to carry 8 files whose `name:`
// differs from its filename, so `[[...]]` links exist in both `_` and `-` spellings.
const norm = (s) => s.toLowerCase().replace(/-/g, '_');
function slugHits(haystack, slug) {
  const h = norm(haystack);
  const n = norm(slug);
  const out = [];
  let i = h.indexOf(n);
  while (i !== -1) { out.push(i); i = h.indexOf(n, i + 1); }
  return out;
}

// --- population --------------------------------------------------------------------------------
const dirents = readdirSync(STORE);
const mdNames = dirents.filter((f) => f.endsWith('.md')).sort();
const files = [];
const unreadable = [];
for (const name of mdNames) {
  try { files.push({ name, text: readFileSync(join(STORE, name), 'utf8') }); }
  catch (e) { unreadable.push({ name, err: String(e && e.message) }); }
}

console.log('=== unit-638 arm — population ===');
console.log(`store: ${STORE}`);
console.log(`dir entries: ${dirents.length} · ending .md: ${mdNames.length} · non-.md: ${dirents.length - mdNames.length}`);
console.log(`read: ${files.length} · unreadable: ${unreadable.length}   (population = read + unreadable = ${files.length + unreadable.length})`);
if (unreadable.length) for (const u of unreadable) console.log(`  UNREADABLE ${u.name}: ${u.err}`);
console.log(`survivor present in population: ${mdNames.includes(SURVIVOR + '.md') ? 'YES' : 'NO'}`);
console.log(`each of the 3 absorbed slugs present as a live file: ${ABSORBED.map((s) => (mdNames.includes(s + '.md') ? 'YES' : 'NO')).join(' · ')}`);
console.log('');

// --- block slicing -----------------------------------------------------------------------------
// A present anchor does not mean an intact span: print both anchors, the bullet count and the
// sliced bytes for every block, and treat a 0-bullet block as UNTESTED rather than as a NO.
function sliceBlock(text) {
  const lines = text.split('\n');
  const anchor = lines.findIndex((l) => l.includes('Absorbed slugs'));
  if (anchor === -1) return null;
  let i = anchor;
  while (i < lines.length && !/^\s*-\s/.test(lines[i])) i++;
  const firstBullet = i < lines.length && /^\s*-\s/.test(lines[i]) ? i : -1;
  let last = firstBullet;
  if (firstBullet !== -1) {
    while (last + 1 < lines.length && /^\s*-\s/.test(lines[last + 1])) last++;
  }
  const end = firstBullet === -1 ? anchor : last;
  const bullets = firstBullet === -1 ? [] : lines.slice(firstBullet, last + 1);
  return {
    anchorLine: anchor + 1,
    firstBulletLine: firstBullet === -1 ? null : firstBullet + 1,
    lastBulletLine: firstBullet === -1 ? null : last + 1,
    bullets,
    body: lines.slice(anchor, end + 1).join('\n'),
  };
}

const blockBearing = files.filter((f) => f.text.includes('Absorbed slugs'));

console.log('=== P1 — declared-block key: do any of the blocks name any of the 3 absorbed slugs? ===');
console.log(`block-bearing entries: ${blockBearing.length}`);
console.log(`survivor among them: ${blockBearing.some((f) => f.name === SURVIVOR + '.md') ? 'YES' : 'NO'}`);
let p1Hits = 0;
let p1Untested = 0;
let totalBullets = 0;
for (const f of blockBearing) {
  const b = sliceBlock(f.text);
  totalBullets += b.bullets.length;
  const hits = [];
  for (const slug of ABSORBED) if (slugHits(b.body, slug).length) hits.push(slug);
  p1Hits += hits.length;
  const state = b.bullets.length === 0 ? 'UNTESTED (0 bullets sliced)' : hits.length ? `HIT ${hits.join(',')}` : 'none';
  if (b.bullets.length === 0) p1Untested++;
  console.log(`  ${f.name}`);
  console.log(`    anchor L${b.anchorLine} · bullets L${b.firstBulletLine}-L${b.lastBulletLine} · ${b.bullets.length} bullet(s) · block ${Buffer.byteLength(b.body, 'utf8')} bytes · ${state}`);
}
console.log(`  bullets sliced across all blocks: ${totalBullets} · blocks with 0 bullets (UNTESTED, not NO): ${p1Untested}`);
console.log(`P1 VERDICT: ${p1Hits} of the 3 absorbed slugs named in any declared block, over ${blockBearing.length} block-bearing entries (${totalBullets} bullets). Expected 0 → ${p1Hits === 0 && p1Untested === 0 ? 'AS REGISTERED' : p1Untested > 0 ? 'PARTLY UNTESTED' : 'REFUTED'}`);
console.log('');

// --- P2 — change-of-form key -------------------------------------------------------------------
console.log('=== P2 — change-of-form key: all 135 entries, any position, either separator spelling ===');
let p2Total = 0;
for (const slug of ABSORBED) {
  const per = [];
  for (const f of files) {
    const n = slugHits(f.text, slug).length;
    if (n) per.push(`${f.name}×${n}`);
  }
  const n = per.reduce((a, s) => a + Number(s.split('×')[1]), 0);
  p2Total += n;
  console.log(`  ${slug}: ${n} occurrence(s)${per.length ? ' — ' + per.join(', ') : ''}`);
}
// Also the filename-stem check: does any live FILENAME carry one of the absorbed slugs?
console.log(`  (filenames bearing an absorbed slug: ${mdNames.filter((n) => ABSORBED.some((s) => slugHits(n, s).length)).join(', ') || 'none'})`);
console.log(`P2 VERDICT: ${p2Total} occurrence(s) of any absorbed slug anywhere in ${files.length} entries. Expected 0 → ${p2Total === 0 ? 'AS REGISTERED' : 'REFUTED'}`);
console.log('');

// --- P3 — seat word vs slug, kept apart ----------------------------------------------------------
console.log('=== P3 — seat words as whole words (a DIFFERENT mechanism from the slug key) ===');
const seats = ['argus', 'calliope', 'iris'];
let p3Files = 0;
const seatTotals = {};
for (const seat of seats) {
  const re = new RegExp(`\\b${seat}\\b`, 'gi');
  let tot = 0;
  const per = [];
  for (const f of files) {
    const m = f.text.match(re);
    if (m) { tot += m.length; per.push(`${f.name}×${m.length}`); }
  }
  seatTotals[seat] = tot;
  console.log(`  ${seat}: ${tot} occurrence(s) across ${per.length} entr(ies)${per.length ? ' — ' + per.slice(0, 8).join(', ') + (per.length > 8 ? `, +${per.length - 8} more` : '') : ''}`);
}
// The survivor specifically — Daedalus's cell, reproduced in my key.
const surv = files.find((f) => f.name === SURVIVOR + '.md');
if (surv) {
  const sl = surv.text.split('\n');
  const where = [];
  sl.forEach((l, i) => { if (seats.some((s) => new RegExp(`\\b${s}\\b`, 'i').test(l))) where.push('L' + (i + 1)); });
  console.log(`  survivor ${SURVIVOR}.md: ${Buffer.byteLength(surv.text, 'utf8')} bytes · seat words at ${where.join('/') || 'nowhere'} · declares an Absorbed-slugs block: ${surv.text.includes('Absorbed slugs') ? 'YES' : 'NO'}`);
}
p3Files = seats.filter((s) => seatTotals[s] > 0).length;
console.log(`P3 VERDICT: ${p3Files} of 3 seat words present as whole words somewhere in the store. Expected >=1 → ${p3Files >= 1 ? 'AS REGISTERED' : 'REFUTED'}`);
console.log('  READ THIS WITH P1/P2: a non-zero here is NOT evidence the consolidation is recorded, and P1/P2 = 0 is NOT evidence the seats are absent. Different mechanisms.');
console.log('');

// --- P4 / P5 — the reader fires, and is not promiscuous ------------------------------------------
console.log('=== P4 — KP: the slug reader fires on a slug read as declared ===');
const kpHits = [];
for (const f of files) {
  const n = slugHits(f.text, KP).length;
  if (n) {
    const b = f.text.includes('Absorbed slugs') ? sliceBlock(f.text) : null;
    const inBlock = b ? slugHits(b.body, KP).length > 0 : false;
    kpHits.push(`${f.name}×${n}${inBlock ? ' (INSIDE its declared block)' : ' (outside any block)'}`);
  }
}
console.log(`  ${KP}: ${kpHits.length ? kpHits.join(', ') : 'NO HITS'}`);
const kpPass = kpHits.length >= 1 && kpHits.some((h) => h.includes('INSIDE its declared block'));
console.log(`P4 VERDICT: ${kpPass ? 'PASS' : 'FAIL'} — expected >=1 hit, inside a declared block. ${kpPass ? 'P1/P2 zeros are now interpretable.' : 'P1/P2 zeros mean NOTHING; the reader is not shown to fire.'}`);
console.log('');

console.log('=== P5 — KP-NEG: the reader does not fire on a string the store cannot carry ===');
let kpNeg = 0;
for (const f of files) kpNeg += slugHits(f.text, KP_NEG).length;
console.log(`  ${KP_NEG}: ${kpNeg} occurrence(s)`);
console.log(`P5 VERDICT: ${kpNeg === 0 ? 'PASS' : 'FAIL'} — expected 0.`);
console.log('');

// --- P6 — the loose key that decides what the 0 means --------------------------------------------
console.log('=== P6 — loose key `push[_-]target`, every hit with file, line number and line ===');
const looseRe = /push[_-]target/i;
const loose = [];
for (const f of files) {
  const ls = f.text.split('\n');
  ls.forEach((l, i) => { if (looseRe.test(l)) loose.push({ file: f.name, line: i + 1, text: l }); });
}
for (const h of loose) console.log(`  ${h.file}:${h.line}: ${h.text.trim().slice(0, 240)}`);
console.log(`  total loose hits: ${loose.length} across ${new Set(loose.map((h) => h.file)).size} entr(ies)`);
// Classify every loose hit: survivor stem, an absorbed stem, or neither.
const seatAdjacent = loose.filter((h) => seats.some((s) => new RegExp(`\\b${s}\\b`, 'i').test(h.text)));
const survivorStem = loose.filter((h) => slugHits(h.text, SURVIVOR).length > 0);
const neither = loose.filter((h) => !survivorStem.includes(h) && !seatAdjacent.includes(h));
console.log(`  classified — survivor-stem ${survivorStem.length} · seat-adjacent ${seatAdjacent.length} · neither ${neither.length}`);
if (seatAdjacent.length) for (const h of seatAdjacent) console.log(`    SEAT-ADJACENT ${h.file}:${h.line}: ${h.text.trim().slice(0, 240)}`);

let p6 = 'INDETERMINATE';
if (loose.length === 0) p6 = 'READER BROKEN — 0 loose hits though the survivor stem is in readdirSync output; claim nothing';
else if (p1Hits === 0 && p2Total === 0 && seatAdjacent.length === 0) p6 = 'THE 0 IS AN ABSENCE — the store names the push-target family but never the three absorbed members';
else if (seatAdjacent.length > 0 && p2Total === 0) p6 = "P2'S KEY IS WRONG AND ITS 0 IS VOID — a seat-adjacent push_target line exists that the slug key scored 0";
else if (p2Total > 0) p6 = 'P2 REFUTED on its own key — the consolidation IS named in the store';
console.log(`P6 VERDICT: ${p6}`);
console.log('');

console.log('=== summary ===');
console.log(`P1 declared-block slug hits: ${p1Hits} (untested blocks: ${p1Untested})`);
console.log(`P2 any-form slug hits:       ${p2Total}`);
console.log(`P3 seat words present:       ${p3Files} of 3`);
console.log(`P4 KP:                       ${kpPass ? 'PASS' : 'FAIL'}`);
console.log(`P5 KP-NEG:                   ${kpNeg === 0 ? 'PASS' : 'FAIL'}`);
console.log(`P6 decision:                 ${p6}`);
console.log(`population:                  ${files.length} read + ${unreadable.length} unreadable`);
