#!/usr/bin/env node
/**
 * unit-637 POSTHOC 4 — committed before it runs.
 *
 * (I) POSTHOC 3's (H) VERDICT IS FALSE, AND ITS OWN PRINTED EVIDENCE REFUTES IT.
 *
 * Posthoc 3 printed:
 *     lines carrying any of merge/consolidat/absorb/supersed/replac/dedup: 5
 *        L27: the fix was `git merge origin/main --no-edit` first.
 *        L30: compare against local `HEAD` — if `origin/main` moved ahead, merge first …
 *        L31: … check `git merge-base HEAD origin/main`
 *        L32: … a merge-base equal to your own direct parent …
 * and then concluded "the entry DOES carry consolidation language". Every hit is `merge` in the
 * GIT sense. `/merg/` fuses two mechanisms — branch merging and memory-entry consolidation — and
 * the verdict fired on `verbLines.length > 0`, a fall-through that cannot tell them apart. This is
 * two of my own standing lessons in one line (an undifferentiated containment match fuses two
 * mechanisms; a verdict reached by fall-through absorbs every blindness).
 *
 * POSTHOC 3 IS NOT RE-KEYED AND ITS CAPTURE IS NOT REWRITTEN. This posthoc runs a disambiguating
 * classifier beside it.
 *
 * THE CLASSIFIER MUST BE SHOWN TO HAVE A POSITIVE SIDE. A classifier that returns "git sense" for
 * everything would produce exactly the answer I now expect, so expecting it is not enough. Theseus's
 * §4 says live topic files carry `**Absorbed slugs**` blocks. KP: run the SAME classifier over
 * every live store file and require it to return MEMORY-sense hits somewhere. If it finds none, the
 * classifier is dead and this cell is VOID rather than confirmed.
 *
 * KP DIRECTION MATTERS HERE. The cell I want is a NEGATIVE about the survivor file. A negative from
 * a classifier that has never returned a positive is unreadable, which is why the KP is a positive
 * drawn from a DIFFERENT file rather than a re-run on the same one.
 */

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const SURVIVOR = 'feedback_klatch_worktree_push_target_is_head_colon_main.md';
const out = [];
const line = (s = '') => { out.push(s); console.log(s); };
const hdr = (s) => { line(); line('='.repeat(100)); line(s); line('='.repeat(100)); };
line(`unit-637 posthoc 4 — driven ${new Date().toISOString()}`);

const VERB = /merg|consolidat|absorb|supersed|replac|dedup/i;
// A line is GIT-sense if it carries a git-domain token; MEMORY-sense if it carries a store-domain
// token. Both / neither are reported as their own classes, never folded into either side.
const GIT_TOKEN = /\bgit\b|origin\/|\bHEAD\b|merge-base|fast-forward|\bbranch(es)?\b|\brefs?\b|\bpush(ed|es)?\b/i;
const MEM_TOKEN = /\bslugs?\b|\bentr(y|ies)\b|\bmemory\b|\bMEMORY\.md\b|\[\[|_[a-z]+_[a-z_]+\.md|\bindex\b|\bhook\b/i;

const classify = (text, label) => {
  const rows = [];
  for (const [i, raw] of text.split('\n').entries()) {
    const m = raw.match(VERB);
    if (!m) continue;
    const g = GIT_TOKEN.test(raw), mm = MEM_TOKEN.test(raw);
    rows.push({ n: i + 1, verb: m[0], sense: g && mm ? 'BOTH' : g ? 'GIT' : mm ? 'MEMORY' : 'NEITHER', raw });
  }
  return rows;
};

// ─────────────────────────────────────────────────── KP first, on a different file, in the positive
hdr('KP — does this classifier EVER return MEMORY sense? Run over the whole live store.');
const liveFiles = readdirSync(STORE).filter((f) => f.endsWith('.md')).sort();
line(`live store files: ${liveFiles.length}`);
const tally = { GIT: 0, MEMORY: 0, BOTH: 0, NEITHER: 0 };
const memExamples = [];
let declaredBlocks = 0;
for (const f of liveFiles) {
  const t = readFileSync(join(STORE, f), 'utf8');
  if (t.includes('**Absorbed slugs**')) declaredBlocks++;
  for (const r of classify(t, f)) {
    tally[r.sense]++;
    if (r.sense === 'MEMORY' && memExamples.length < 6) memExamples.push(`${f}:L${r.n} [${r.verb}] ${r.raw.trim().slice(0, 110)}`);
  }
}
line(`verb-bearing lines across the store, by sense: GIT ${tally.GIT} · MEMORY ${tally.MEMORY} · BOTH ${tally.BOTH} · NEITHER ${tally.NEITHER}`);
line(`live files carrying a literal '**Absorbed slugs**' block: ${declaredBlocks}`);
line('MEMORY-sense examples (the KP evidence, verbatim):');
for (const e of memExamples) line(`   ${e}`);
const KP = tally.MEMORY > 0 && declaredBlocks > 0;
line();
line(`KP: ${KP ? 'PASSED — the classifier returns MEMORY sense elsewhere in the store, and declared absorption blocks really exist, so a MEMORY count of 0 on the survivor is readable as absence rather than as a dead key.'
  : 'FAILED — the classifier never returns MEMORY sense anywhere. (I) below is VOID, not confirmed.'}`);

// ───────────────────────────────────────────────────────────────────── (I) the survivor, classified
hdr('(I) The survivor file\'s five verb hits, each classified');
const sv = readFileSync(join(STORE, SURVIVOR), 'utf8');
const rows = classify(sv, SURVIVOR);
line(`verb-bearing lines: ${rows.length}`);
for (const r of rows) line(`   L${String(r.n).padStart(3)}  ${r.sense.padEnd(7)} [${r.verb}]  ${r.raw.trim().slice(0, 120)}`);
const mem = rows.filter((r) => r.sense === 'MEMORY' || r.sense === 'BOTH').length;
line();
line(`GIT-sense ${rows.filter((r) => r.sense === 'GIT').length} · MEMORY-or-BOTH ${mem} · NEITHER ${rows.filter((r) => r.sense === 'NEITHER').length}`);
line(`names any of the three absorbed slugs: ${['argus', 'calliope', 'iris'].map((s) => `feedback_${s}_push_target_is_head_colon_main`).some((s) => sv.includes(s))}`);
line(`carries a '**Absorbed slugs**' block: ${sv.includes('**Absorbed slugs**')}`);
line();
line(`(I) VERDICT: ${!KP ? 'VOID — the KP failed; a zero here cannot be read.'
  : mem === 0
    ? 'CONFIRMED by driving. Every verb hit in the survivor is GIT sense (`git merge origin/main`, `merge-base`, `merge first`). The entry names no absorbed slug, carries no **Absorbed slugs** block, and says nothing about consolidation. So POSTHOC 3\'s (H) VERDICT IS FALSE and posthoc 2\'s limits section was RIGHT. Seventh defect in this unit\'s own instruments, and the cause is /merg/ fusing branch-merging with entry-consolidation behind a verdict that fired on a bare non-zero count.'
    : `${mem} line(s) carry MEMORY sense after all — posthoc 3's (H) verdict is right for a reason it did not give, and the lines are printed above.`}`);

hdr('WHAT THIS LEAVES STANDING, STATED ONCE AND PRECISELY');
line('Corroboration of the unit-635 §2 consolidation table, after three readers:');
line('  - the three per-seat DATES  → corroborated by the live store, 3 of 3 (posthoc 3, KP-NEG passed)');
line('  - the MERGE itself         → NOT recorded in the live store anywhere in this entry (this cell)');
line('So Theseus\'s §3 is right that the store cannot corroborate the CONSOLIDATION, and wrong that the');
line('store is silent about the three seats — it names all three with dates that match the transcript.');
line('Neither of us had it in that form, and neither half is the other\'s.');
line();
line('NOT ESTABLISHED: whether any OTHER live entry records this particular consolidation. The KP shows');
line(`declared-absorption blocks exist in ${declaredBlocks} file(s); it does not search them for these three slugs.`);

import { writeFileSync } from 'node:fs';
writeFileSync(new URL('./captures/posthoc-4.txt', import.meta.url), out.join('\n') + '\n');
