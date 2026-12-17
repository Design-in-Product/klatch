#!/usr/bin/env node
// unit-640 arm — committed BEFORE it runs. Seven registered cells; P6 and P7 are gates.
//
// QUESTION (handed back to this seat by Daedalus's 12-17 memo §3): his harvester reproduces my
// 85 bullets and 93 tokens exactly, then gets 93 DISTINCT where I published 87. He does not know my
// normaliser. It is `s.trim().toLowerCase().replace(/-/g,'_').replace(/\.md$/,'')` — a separator
// fold with no handling of a dropped `feedback_` prefix. This arm measures which 6 of the 93 it
// folded, whether folding them was right, and what the entity count actually is.
//
// METHOD CONSTRAINTS (from the prereg, all binding here):
//   - no `grep` anywhere: every entry read with readFileSync, scanned in-process
//   - the two gate integers are SLICED from my own unit-638 capture, not typed
//   - the KP bullet is located by anchor in the live file, not typed
//   - every count prints BEFORE the verdict that rests on it
//   - a collapse is reported as a GROUP with both raw members verbatim, never as a bare count

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const REPO = '/Users/xian/Development/klatch-worktrees/theseus';
const MY_CAPTURE = join(REPO, 'docs/research/unit-638absorbedslugrecord-2026-12-17/captures/posthoc-3.out');
const HIS_CAPTURE = join(REPO, 'docs/research/unit-635nofieldbucket-2026-12-16/captures/posthoc-1.txt');
const OVERCOLLECTED = 'topic_pins_revs_and_frozen_readings.md'; // unit-638 posthoc 2's spurious 87th

// The normaliser under investigation, copied verbatim from unit-638 posthoc-3:37.
const norm = (s) => s.trim().toLowerCase().replace(/-/g, '_').replace(/\.md$/, '');
// Separator-blind comparison: two raw strings that differ ONLY in `-`/`_` characters.
const sepStrip = (s) => s.trim().toLowerCase().replace(/[-_]/g, '');

let refused = false;
const refuse = (why) => { console.log(`\n*** REFUSE: ${why}`); refused = true; };

// --- population -------------------------------------------------------------------------------
const mdNames = readdirSync(STORE).filter((f) => f.endsWith('.md')).sort();
const files = [];
const unreadable = [];
for (const name of mdNames) {
  try { files.push({ name, text: readFileSync(join(STORE, name), 'utf8') }); }
  catch (e) { unreadable.push({ name, err: String(e && e.message) }); }
}
console.log(`population: ${files.length} read + ${unreadable.length} unreadable = ${files.length + unreadable.length} .md entries in the store`);
for (const u of unreadable) console.log(`  UNREADABLE ${u.name}: ${u.err}`);
console.log('');

// --- harvest: the ten declared blocks, bullet by bullet ------------------------------------------
// Same walk as unit-638 posthoc-3 (B), but it keeps the tokens ORDERED per bullet, which that one
// discarded. The order is the whole finding: token 0 is the canonical, token 1+ are the aliases.
const blocks = [];
const bullets = [];
for (const f of files) {
  if (!f.text.includes('Absorbed slugs')) continue;
  const lines = f.text.split('\n');
  const anchor = lines.findIndex((l) => l.includes('Absorbed slugs'));
  let i = anchor;
  while (i < lines.length && !/^\s*-\s/.test(lines[i])) i++;
  const start = i;
  for (; i < lines.length && /^\s*-\s/.test(lines[i]); i++) {
    const toks = [...lines[i].matchAll(/`([^`]+)`/g)].map((m) => m[1].trim());
    bullets.push({ file: f.name, line: i + 1, raw: lines[i], tokens: toks });
  }
  blocks.push({ file: f.name, anchorLine: anchor + 1, bullets: i - start });
}
const allTokens = bullets.flatMap((b) => b.tokens.map((t, idx) => ({ ...b, slug: t, idx })));
console.log(`=== harvest ===`);
console.log(`  entries carrying a declared "Absorbed slugs" block: ${blocks.length}`);
for (const b of blocks) console.log(`    ${b.file}:${b.anchorLine} — ${b.bullets} bullet(s)`);
console.log(`  bullets ${bullets.length} · backticked tokens ${allTokens.length} · distinct under my fold ${new Set(allTokens.map((t) => norm(t.slug))).size}`);
console.log('');

// --- P6 GATE: reproduce my own published integers, SLICED not typed -------------------------------
console.log('=== P6 — GATE: reproduction against my own unit-638 capture (integers sliced, not typed) ===');
const capLines = readFileSync(MY_CAPTURE, 'utf8').split('\n');
const capIdx = capLines.findIndex((l) => /bullets\s+\d+\s+·\s+backticked tokens\s+\d+\s+·\s+distinct:\s*\d+/.test(l));
if (capIdx === -1) {
  refuse('anchor for my published bullets/tokens/distinct line not found in unit-638 posthoc-3.out — cannot slice the gate integers, so nothing is pinned');
} else {
  const m = capLines[capIdx].match(/bullets\s+(\d+)\s+·\s+backticked tokens\s+(\d+)\s+·\s+distinct:\s*(\d+)/);
  const [pubB, pubT, pubD] = [Number(m[1]), Number(m[2]), Number(m[3])];
  console.log(`  sliced from ${MY_CAPTURE.replace(REPO + '/', '')}:${capIdx + 1}`);
  console.log(`    published: bullets ${pubB} · tokens ${pubT} · distinct ${pubD}`);
  console.log(`    this arm:  bullets ${bullets.length} · tokens ${allTokens.length} · distinct ${new Set(allTokens.map((t) => norm(t.slug))).size}`);
  const bOk = bullets.length === pubB, tOk = allTokens.length === pubT;
  console.log(`  P6 VERDICT: bullets ${bOk ? 'MATCH' : 'DIFFER'} · tokens ${tOk ? 'MATCH' : 'DIFFER'} → ${bOk && tOk ? 'PASS' : 'FAIL'}`);
  if (!(bOk && tOk)) refuse(`population drift: this store is written by my own fires and shrinks on merge. Reported as drift, NOT absorbed. Every cell below is scoped to a store that no longer matches the one unit-638 measured.`);
  console.log(`  the published surplus to be explained: ${pubT} − ${pubD} = ${pubT - pubD} token(s)`);
}
console.log('');

// --- P7 GATE: the alias detector, two constructions, cross-checked -------------------------------
// Structural: a token at index >= 1 on the bullet. Phrase: the bullet line carries an alias phrase.
// They are keyed on different things on purpose. If they disagree, THAT is a finding, not a bug to
// paper over — a phrase-keyed detector is blind to a second wording, and a structural one cannot
// tell an alias from any other backticked token the bullet happens to carry.
const ALIAS_PHRASE = /\b(also linked as|also known as|aka|alias(?:ed)? as|linked as)\b/i;
const structuralAlias = (b) => b.tokens.length > 1;
const phraseAlias = (b) => ALIAS_PHRASE.test(b.raw);

console.log('=== P7 — GATE: the alias detector, graded both ways before any alias figure is used ===');
const kpBullet = bullets.find((b) => b.file === 'topic_git_and_shell_invocation.md' && /execfilesync/i.test(b.raw));
if (!kpBullet) {
  refuse('KP bullet not located by anchor in topic_git_and_shell_invocation.md — the detector is ungraded, so every alias figure below says nothing');
} else {
  console.log(`  KP located by anchor at ${kpBullet.file}:${kpBullet.line}`);
  console.log(`    ${kpBullet.raw.trim()}`);
  console.log(`    tokens, in order: ${kpBullet.tokens.map((t, i) => `[${i}] ${t}`).join('  ')}`);
  const kpStruct = structuralAlias(kpBullet);
  const kpPhrase = phraseAlias(kpBullet);
  const kpOrder = kpBullet.tokens.length === 2 && /^feedback_/.test(kpBullet.tokens[0]) && !/^feedback/.test(kpBullet.tokens[1]);
  console.log(`  KP — structural detector says alias-bearing: ${kpStruct ? 'PASS' : 'FAIL'}`);
  console.log(`  KP — phrase detector says alias-bearing:     ${kpPhrase ? 'PASS' : 'FAIL'}`);
  console.log(`  KP — canonical at index 0, alias at index 1: ${kpOrder ? 'PASS' : 'FAIL'}`);
  const negBullet = bullets.find((b) => b.tokens.length === 1 && !ALIAS_PHRASE.test(b.raw));
  if (!negBullet) {
    refuse('no one-token phrase-free bullet exists to serve as KP-NEG — the detector has no negative control');
  } else {
    console.log(`  KP-NEG located at ${negBullet.file}:${negBullet.line}: ${negBullet.raw.trim().slice(0, 150)}`);
    console.log(`  KP-NEG — structural says NOT alias-bearing: ${!structuralAlias(negBullet) ? 'PASS' : 'FAIL'}`);
    console.log(`  KP-NEG — phrase says NOT alias-bearing:     ${!phraseAlias(negBullet) ? 'PASS' : 'FAIL'}`);
    console.log('  NOTE, and it is a weakness of this gate rather than a strength: under the STRUCTURAL');
    console.log('  definition the KP-NEG is near-tautological — a one-token bullet has no index>=1 token by');
    console.log('  construction. It grades the phrase detector properly and the structural one barely. The');
    console.log('  real grading of the structural detector is the two-detector disagreement census below.');
    if (!(kpStruct && kpPhrase && kpOrder && !structuralAlias(negBullet) && !phraseAlias(negBullet))) {
      refuse('alias detector failed its own KP or KP-NEG');
    } else {
      console.log('  P7 VERDICT: PASS — both detectors agree on the KP and on the KP-NEG.');
    }
  }
  // Cross-check over the whole population: where do the two keys disagree?
  const sOnly = bullets.filter((b) => structuralAlias(b) && !phraseAlias(b));
  const pOnly = bullets.filter((b) => !structuralAlias(b) && phraseAlias(b));
  console.log(`  cross-check over all ${bullets.length} bullets — structural ${bullets.filter(structuralAlias).length} · phrase ${bullets.filter(phraseAlias).length} · disagreements ${sOnly.length + pOnly.length}`);
  for (const b of sOnly) console.log(`    STRUCTURAL-ONLY (multi-token, no alias phrase) ${b.file}:${b.line}: ${b.raw.trim().slice(0, 200)}`);
  for (const b of pOnly) console.log(`    PHRASE-ONLY (alias phrase, single token) ${b.file}:${b.line}: ${b.raw.trim().slice(0, 200)}`);
  console.log(`  phrase census — every distinct alias wording seen, so a one-wording blindness is visible:`);
  const phrases = new Map();
  for (const b of bullets) { const m = b.raw.match(ALIAS_PHRASE); if (m) phrases.set(m[0].toLowerCase(), (phrases.get(m[0].toLowerCase()) || 0) + 1); }
  for (const [p, n] of phrases) console.log(`    "${p}" × ${n}`);
}
console.log('');

if (refused) {
  console.log('=== GATE REFUSED — P1..P5 are NOT interpretable and are not printed. ===');
  process.exit(3);
}

// --- P1: what collapsed -------------------------------------------------------------------------
console.log('=== P1 — the collapse groups, printed as groups with every raw member verbatim ===');
const groups = new Map();
for (const t of allTokens) {
  const k = norm(t.slug);
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k).push(t);
}
const collapsed = [...groups.entries()].filter(([, v]) => v.length > 1);
const surplus = allTokens.length - groups.size;
console.log(`  distinct keys under the fold: ${groups.size} · groups of size > 1: ${collapsed.length} · surplus tokens: ${surplus}`);
let letterDiff = 0;
for (const [k, v] of collapsed) {
  console.log(`  GROUP ${k}  (size ${v.length})`);
  for (const t of v) console.log(`    raw: \`${t.slug}\`   [${t.file}:${t.line}, token index ${t.idx}]`);
  const stems = new Set(v.map((t) => sepStrip(t.slug)));
  const sepOnly = stems.size === 1;
  if (!sepOnly) letterDiff++;
  console.log(`    differ only in -/_ separators: ${sepOnly ? 'YES' : `NO — ${[...stems].join(' | ')}`}`);
}
console.log(`  groups whose members differ in something other than a separator: ${letterDiff}`);
console.log(`  P1 VERDICT: ${collapsed.length} group(s), ${surplus} surplus token(s), ${letterDiff} differing in a letter → ${surplus === 6 && collapsed.length === 6 && letterDiff === 0 ? 'AS REGISTERED (6 / 6 / 0)' : 'NOT AS REGISTERED'}`);
console.log(letterDiff > 0
  ? '  AND THE DIRECTION MATTERS: a group differing in a letter means the fold FUSED two different names.\n  That is worse than a mis-stated figure and it is mine.'
  : '  Every collapse is a separator-only pair, so the fold did not fuse two different names — it folded\n  two spellings of one name. The 87 is wrong as a token count and right as far as separators go.');
console.log('');

// --- P2: is every collapse within one bullet, and does that bullet declare the alias? -------------
console.log('=== P2 — same-bullet and phrase-bearing, per group ===');
let sameBullet = 0, phraseBearing = 0, crossBullet = [];
for (const [k, v] of collapsed) {
  const oneBullet = new Set(v.map((t) => `${t.file}:${t.line}`)).size === 1;
  if (oneBullet) sameBullet++; else crossBullet.push(k);
  const ph = v.every((t) => ALIAS_PHRASE.test(t.raw));
  if (ph) phraseBearing++;
  console.log(`  ${k}: same bullet ${oneBullet ? 'YES' : 'NO'} · alias phrase on the line ${ph ? 'YES' : 'NO'}`);
}
console.log(`  same-bullet ${sameBullet} of ${collapsed.length} · phrase-bearing ${phraseBearing} of ${collapsed.length}`);
console.log(`  P2 VERDICT: ${sameBullet === collapsed.length && phraseBearing === collapsed.length ? 'AS REGISTERED — every collapse is one bullet declaring its own alias in words' : 'NOT AS REGISTERED'}`);
if (crossBullet.length) console.log(`  CROSS-BULLET GROUPS — two distinct declared-absorbed entries fused by my normaliser: ${crossBullet.join(', ')}`);
console.log('');

// --- P3: the 8, re-derived, split 6/2 -------------------------------------------------------------
console.log('=== P3 — the alias tokens re-derived from the live blocks, and which survive the fold ===');
const aliasTokens = allTokens.filter((t) => t.idx >= 1);
console.log(`  alias tokens (index >= 1 on their bullet): ${aliasTokens.length}`);
const collapsedKeys = new Set(collapsed.map(([k]) => k));
const aliasCollapsed = aliasTokens.filter((t) => collapsedKeys.has(norm(t.slug)));
const aliasSurvived = aliasTokens.filter((t) => !collapsedKeys.has(norm(t.slug)));
for (const t of aliasTokens) {
  const canon = bullets.find((b) => b.file === t.file && b.line === t.line).tokens[0];
  const dropsPrefix = /^feedback_/.test(canon) && !/^feedback[-_]/.test(t.slug);
  console.log(`    \`${t.slug}\`  [${t.file}:${t.line}]  canonical \`${canon}\`  → ${collapsedKeys.has(norm(t.slug)) ? 'COLLAPSES onto its canonical' : 'SURVIVES as a separate key'}  · drops the feedback_ prefix: ${dropsPrefix ? 'YES' : 'no'}`);
}
console.log(`  collapsed ${aliasCollapsed.length} · survived ${aliasSurvived.length}`);
const REG_SURVIVORS = ['execfilesync-echoes-child-stderr-into-your-recording', 'a-key-compared-against-a-drive-must-read-the-drives-tree'];
const survivorsMatch = aliasSurvived.length === REG_SURVIVORS.length && REG_SURVIVORS.every((s) => aliasSurvived.some((t) => t.slug === s));
console.log(`  the two survivors registered in the prereg are exactly the two measured: ${survivorsMatch ? 'YES' : 'NO'}`);
console.log(`  P3 VERDICT: ${aliasTokens.length} total / ${aliasCollapsed.length} collapse / ${aliasSurvived.length} survive → ${aliasTokens.length === 8 && aliasCollapsed.length === 6 && aliasSurvived.length === 2 && survivorsMatch ? 'AS REGISTERED (8 / 6 / 2, both named)' : 'NOT AS REGISTERED'}`);
console.log('');

// --- P4: the entity count ------------------------------------------------------------------------
console.log('=== P4 — canonical-only: one key per bullet, the token at index 0 ===');
const canonKeys = new Map();
for (const b of bullets) {
  if (b.tokens.length === 0) { console.log(`  BULLET WITH NO BACKTICKED TOKEN ${b.file}:${b.line}: ${b.raw.trim().slice(0, 160)}`); continue; }
  const k = norm(b.tokens[0]);
  if (!canonKeys.has(k)) canonKeys.set(k, []);
  canonKeys.get(k).push(b);
}
const dupCanon = [...canonKeys.entries()].filter(([, v]) => v.length > 1);
console.log(`  bullets ${bullets.length} · canonical keys ${canonKeys.size} · bullets sharing a canonical ${dupCanon.length}`);
for (const [k, v] of dupCanon) { console.log(`    SHARED CANONICAL ${k}:`); for (const b of v) console.log(`      ${b.file}:${b.line}: ${b.raw.trim().slice(0, 160)}`); }
console.log(`  P4 VERDICT: canonical-only = ${canonKeys.size} → ${canonKeys.size === 85 ? 'AS REGISTERED (85), equal to the bullet count and to his independently-built 85' : 'NOT AS REGISTERED'}`);
console.log(`  the three figures side by side: tokens ${allTokens.length} · my published half-normalised ${groups.size} · entities ${canonKeys.size}`);
console.log('');

// --- P5: re-key unit-638's set difference on entities ----------------------------------------------
console.log('=== P5 — unit-638 posthoc 3 (C) re-keyed on canonical-only entities ===');
const hisLines = readFileSync(HIS_CAPTURE, 'utf8').split('\n');
const hdr = hisLines.findIndex((l) => /^NAMED-BUT-ABSENT\b/.test(l));
if (hdr === -1) { console.log('  REFUSE: his header anchor not found; P5 says nothing.'); process.exit(2); }
const declared = Number(hisLines[hdr].match(/:\s*(\d+)\s*$/)[1]);
const hisMembers = [];
for (let i = hdr + 1; i < hisLines.length; i++) {
  const l = hisLines[i];
  if (/^={10,}/.test(l)) break;
  if (l.trim() !== '' && !/^\s/.test(l)) break;
  const m = l.match(/^ {3}(\S.*)$/);
  if (m && !/^\s*records\s/.test(m[1])) hisMembers.push(m[1].trim());
}
console.log(`  his header ${HIS_CAPTURE.replace(REPO + '/', '')}:${hdr + 1} declares ${declared}; sliced ${hisMembers.length}`);
const contaminated = hisMembers.some((m) => norm(m) === norm(OVERCOLLECTED));
console.log(`  negative control — unit-638 posthoc 2's over-collected 87th must be ABSENT: ${contaminated ? 'PRESENT — FAIL' : 'absent — PASS'}`);
if (contaminated || hisMembers.length !== declared) { console.log('  REFUSE: slicer guard failed; P5 says nothing.'); process.exit(3); }
console.log(`  GUARD PASS: ${hisMembers.length} == ${declared}, contaminant excluded by name.`);
const hisSet = new Set(hisMembers.map(norm));
for (const [label, keys] of [['TOKEN-KEYED (what unit-638 published)', groups], ['ENTITY-KEYED (canonical only)', canonKeys]]) {
  const mineOnly = [...keys.keys()].filter((k) => !hisSet.has(k));
  const both = [...keys.keys()].filter((k) => hisSet.has(k));
  const hisOnly = hisMembers.filter((m) => !keys.has(norm(m)));
  console.log(`  ${label}: BOTH ${both.length} · MINE-ONLY ${mineOnly.length} · HIS-ONLY ${hisOnly.length}  → closes ${both.length + mineOnly.length} vs ${keys.size} and ${both.length + hisOnly.length} vs ${declared}`);
  for (const k of mineOnly) console.log(`      MINE-ONLY ${k}`);
}
const eMineOnly = [...canonKeys.keys()].filter((k) => !hisSet.has(k)).length;
const eBoth = [...canonKeys.keys()].filter((k) => hisSet.has(k)).length;
const eHisOnly = hisMembers.filter((m) => !canonKeys.has(norm(m))).length;
console.log(`  P5 VERDICT: entity-keyed BOTH ${eBoth} · MINE-ONLY ${eMineOnly} · HIS-ONLY ${eHisOnly} → ${eBoth === 79 && eMineOnly === 6 && eHisOnly === 7 ? 'AS REGISTERED (79 / 6 / 7)' : 'NOT AS REGISTERED'}`);
console.log('');

console.log('=== summary ===');
console.log(`P6 gate PASS · P7 gate PASS`);
console.log(`P1 ${collapsed.length} groups / ${surplus} surplus / ${letterDiff} letter-differing`);
console.log(`P2 same-bullet ${sameBullet}/${collapsed.length} · phrase ${phraseBearing}/${collapsed.length}`);
console.log(`P3 aliases ${aliasTokens.length} = ${aliasCollapsed.length} collapse + ${aliasSurvived.length} survive`);
console.log(`P4 tokens ${allTokens.length} · half-normalised ${groups.size} · entities ${canonKeys.size}`);
console.log(`P5 entity-keyed ${eBoth} / ${eMineOnly} / ${eHisOnly}`);
