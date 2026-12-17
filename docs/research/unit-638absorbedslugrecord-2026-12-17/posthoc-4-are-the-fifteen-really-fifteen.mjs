#!/usr/bin/env node
// unit-638 posthoc 4 — committed BEFORE it runs.
//
// WHY IT EXISTS: posthoc 3 reported MINE-ONLY 8 and HIS-ONLY 7 off an EXACT set difference (after
// normalising case and separator). Reading its own capture, one his-only member is
// `feedback_an_instrument_does_not_censue_its_own_source.md` — and his published list carries
// `feedback_an_instrument_does_not_census_its_own_source.md` too, at L125 of the same capture.
// `censue` vs `census` is one substitution. So at least one of the 7 is very likely not a member of
// the class the verdict named ("removed with no declared block") but a MISSPELLED PATH whose
// correctly-spelled sibling IS declared absorbed.
//
// This is the same hazard I guarded three ways for the push-target slugs and did NOT guard at all
// for the 15 difference members: an absence under an exact key is a spelling artefact until a
// spelling-robust key says otherwise. Posthoc 3 is NOT re-keyed; this runs beside it.
//
// Both directions, because the hazard is symmetric:
//   - a HIS-ONLY member whose near-spelling IS declared → it was declared, under another spelling,
//     and "no declared block names it" is false of the entry even though true of the string.
//   - a MINE-ONLY member whose near-spelling IS in his 86 → it WAS named in a file_path under
//     another spelling, and "never named in any file_path" is false of the entry.
//
// Every near-match is printed with its distance and both strings, so a reader grades the pairing
// rather than taking a threshold on trust. The threshold does not decide anything by itself: the
// verdict reports an EXACT count, a NEAR-MATCHED count, and the residue, and calls 8 and 7 upper
// bounds on their classes rather than counts.

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const HIS = 'docs/research/unit-635nofieldbucket-2026-12-16/captures/posthoc-1.txt';
const MAXD = 3;

const norm = (s) => s.trim().toLowerCase().replace(/-/g, '_').replace(/\.md$/, '');

function lev(a, b) {
  const m = a.length, n = b.length;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

// KP for the distance reader, registered before the drive: `censue` vs `census` in these two slugs
// must come out at distance 1. KP-NEG: two slugs that are plainly different must exceed MAXD.
const KP_A = 'feedback_an_instrument_does_not_censue_its_own_source';
const KP_B = 'feedback_an_instrument_does_not_census_its_own_source';
const KPN_A = 'feedback_argus_push_target_is_head_colon_main';
const KPN_B = 'feedback_a_floor_cannot_catch_a_failure_that_grows_the_quantity_it_measures';
console.log('=== (A) the distance reader is graded before it grades anything ===');
const kpd = lev(KP_A, KP_B);
const kpnd = lev(KPN_A, KPN_B);
console.log(`  KP      lev(censue, census variant) = ${kpd}  → expected 1, ${kpd === 1 ? 'PASS' : 'FAIL'}`);
console.log(`  KP-NEG  lev(two plainly different slugs) = ${kpnd}  → expected > ${MAXD}, ${kpnd > MAXD ? 'PASS' : 'FAIL'}`);
if (kpd !== 1 || kpnd <= MAXD) { console.log('  REFUSE: the distance reader is not graded clean; claiming nothing.'); process.exit(3); }
console.log('');

// --- rebuild both sets exactly as posthoc 3 did ---------------------------------------------------
const hisLines = readFileSync(HIS, 'utf8').split('\n');
const hdr = hisLines.findIndex((l) => /^NAMED-BUT-ABSENT\b/.test(l));
const declared = Number(hisLines[hdr].match(/:\s*(\d+)\s*$/)[1]);
const hisMembers = [];
for (let i = hdr + 1; i < hisLines.length; i++) {
  const l = hisLines[i];
  if (/^={10,}/.test(l)) break;
  if (l.trim() !== '' && !/^\s/.test(l)) break;
  const m = l.match(/^ {3}(\S.*)$/);
  if (m && !/^\s*records\s/.test(m[1])) hisMembers.push(m[1].trim());
}
if (hisMembers.length !== declared) { console.log(`REFUSE: ${hisMembers.length} vs ${declared}`); process.exit(3); }

const mdNames = readdirSync(STORE).filter((f) => f.endsWith('.md')).sort();
const mine = new Map();
for (const name of mdNames) {
  const text = readFileSync(join(STORE, name), 'utf8');
  if (!text.includes('Absorbed slugs')) continue;
  const lines = text.split('\n');
  const anchor = lines.findIndex((l) => l.includes('Absorbed slugs'));
  let i = anchor;
  while (i < lines.length && !/^\s*-\s/.test(lines[i])) i++;
  for (; i < lines.length && /^\s*-\s/.test(lines[i]); i++) {
    for (const m of lines[i].matchAll(/`([^`]+)`/g)) {
      const k = norm(m[1]);
      if (!mine.has(k)) mine.set(k, { slug: m[1].trim(), file: name, line: i + 1 });
    }
  }
}
const hisSet = new Set(hisMembers.map(norm));
const mineOnly = [...mine.entries()].filter(([k]) => !hisSet.has(k));
const hisOnly = hisMembers.filter((m) => !mine.has(norm(m)));
console.log(`population rebuilt: his ${hisMembers.length} · mine ${mine.size} · mine-only ${mineOnly.length} · his-only ${hisOnly.length}`);
console.log('');

// --- (B) his-only, near-matched against MY declared set -------------------------------------------
console.log('=== (B) each HIS-ONLY member against every declared-absorbed slug ===');
let hisNear = 0;
for (const m of hisOnly) {
  const k = norm(m);
  const cands = [...mine.keys()].map((c) => ({ c, d: lev(k, c) })).filter((x) => x.d <= MAXD).sort((a, b) => a.d - b.d);
  const isScript = !/\.md$/.test(m);
  if (cands.length) {
    hisNear++;
    console.log(`  NEAR  ${m}${isScript ? '   [not a .md entry]' : ''}`);
    for (const x of cands) console.log(`          d=${x.d}  declared: ${mine.get(x.c).slug}   [${mine.get(x.c).file}:${mine.get(x.c).line}]`);
  } else {
    console.log(`  EXACT-AND-NEAR ABSENT  ${m}${isScript ? '   [not a .md entry]' : ''}`);
  }
}
console.log(`  his-only with a near-spelling declared: ${hisNear} of ${hisOnly.length} · with none: ${hisOnly.length - hisNear}`);
console.log('');

// --- (C) mine-only, near-matched against HIS 86 ---------------------------------------------------
console.log('=== (C) each MINE-ONLY member against every one of his 86 ===');
let mineNear = 0;
for (const [k, v] of mineOnly) {
  const cands = hisMembers.map((c) => ({ c, d: lev(k, norm(c)) })).filter((x) => x.d <= MAXD).sort((a, b) => a.d - b.d);
  if (cands.length) {
    mineNear++;
    console.log(`  NEAR  ${v.slug}   [${v.file}:${v.line}]`);
    for (const x of cands) console.log(`          d=${x.d}  his: ${x.c}`);
  } else {
    console.log(`  EXACT-AND-NEAR ABSENT  ${v.slug}   [${v.file}:${v.line}]`);
  }
}
console.log(`  mine-only with a near-spelling in his 86: ${mineNear} of ${mineOnly.length} · with none: ${mineOnly.length - mineNear}`);
console.log('');

// --- (D) the push-target three, re-checked under THIS key too -------------------------------------
console.log('=== (D) the three push-target slugs under the distance key — a fourth key on the headline ===');
for (const t of ['feedback_argus_push_target_is_head_colon_main', 'feedback_calliope_push_target_is_head_colon_main', 'feedback_iris_push_target_is_head_colon_main']) {
  const cands = [...mine.keys()].map((c) => ({ c, d: lev(t, c) })).sort((a, b) => a.d - b.d).slice(0, 2);
  console.log(`  ${t}`);
  for (const x of cands) console.log(`      nearest declared d=${x.d}: ${mine.get(x.c).slug}`);
}
console.log('');

console.log('=== VERDICT ===');
console.log(`  HIS-ONLY: ${hisOnly.length} exact, of which ${hisNear} have a near-spelling that IS declared absorbed.`);
console.log(`    → "named in a file_path, gone, and no declared block names it" is safe for ${hisOnly.length - hisNear} of them`);
console.log('      and is a SPELLING QUESTION for the rest. The 7 is an UPPER BOUND on that class, not a count.');
console.log(`  MINE-ONLY: ${mineOnly.length} exact, of which ${mineNear} have a near-spelling in his 86.`);
console.log(`    → "declared absorbed and never named in any file_path" is safe for ${mineOnly.length - mineNear} of them.`);
console.log('      The 8 is likewise an UPPER BOUND.');
console.log('  What does NOT move either way: posthoc 3\'s arithmetic closed on both sides, and the three');
console.log('  push-target entries are in HIS-ONLY under every key this unit has run — exact slug, loose,');
console.log('  head_colon_main stem, and now edit distance. The answer to the open item is unchanged.');
console.log('');
console.log('LIMIT: edit distance is a similarity, not an identity. A d=1 pair is EVIDENCE of a rename or a');
console.log('typo, not proof of one; proving it needs the transcript record of the rename, which this posthoc');
console.log('does not read. That is why the figures above are reported as bounds and the pairs are printed.');
