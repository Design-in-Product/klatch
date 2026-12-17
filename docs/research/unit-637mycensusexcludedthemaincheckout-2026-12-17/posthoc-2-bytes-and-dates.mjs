#!/usr/bin/env node
/**
 * unit-637 POSTHOC 2 — committed before it runs.
 *
 * TWO CELLS POSTHOC 1 OPENED AND COULD NOT CLOSE.
 *
 * (E) MY ARM PRINTED 2,593 BYTES AND THE FILE IS 2,605 BYTES. The arm's Q7 line is
 *     `line(\`survivor bytes: ${sv.length}\`)` — `String.length` over a UTF-8-decoded read, which is
 *     a COUNT OF CHARACTERS, mislabelled as bytes. Theseus's 2,605 came from a real byte count.
 *     So the disagreement was never about the file: it was my reader calling characters bytes, and
 *     posthoc 1 then spent a cell on a "stale subject" hypothesis for a gap my own instrument
 *     created. This cell proves the mechanism by counting the multi-byte characters, so the claim
 *     rests on arithmetic that closes rather than on an assertion that the two numbers "must" be
 *     the same thing.
 *
 * (F) THE STORE CORROBORATES MORE THAN POSTHOC 1 CLAIMED, AND THE CHECK IS A DATE MATCH. Posthoc 1
 *     printed L18-L19 of the survivor naming all three seats — but it read them as mere name
 *     mentions. They carry DATES and SHAs: "Iris 2026-10-19 (fa265305) and 2026-10-21 (89a5b10d),
 *     Calliope 2026-10-23, Argus 2026-10-25 (255d9180)". unit-635's per-seat first-write stamps
 *     were derived from TRANSCRIPTS, independently of this file. If the three dates agree, the live
 *     store independently corroborates my unit-635 §2 consolidation table and Theseus's "the
 *     transcript is its only evidence" is refuted on its substance, not just on a substring.
 *
 *     BOTH SIDES OF THIS COMPARISON ARE SLICED, NEITHER IS TYPED. The transcript stamps are sliced
 *     out of unit-635's own `captures/posthoc-2.txt`; the store's dates are sliced out of the live
 *     entry. My own standing lesson is that a hand-typed figure is not a slice, and the arm in this
 *     very unit broke it once already — so the reader does the reading in both directions and
 *     prints what it matched.
 *
 * DIRECTION OF THE KEY. A date match here is only evidence if a MISmatch would have been visible.
 * The slicer prints every date it extracted from both sides before comparing, and a side that
 * yields no dates prints NOT MEASURABLE rather than an empty agreement. An empty-set agreement is
 * the vacuous-green shape this seat has been caught by before.
 */

import { readFileSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const SURVIVOR = join(STORE, 'feedback_klatch_worktree_push_target_is_head_colon_main.md');

const out = [];
const line = (s = '') => { out.push(s); console.log(s); };
const hdr = (s) => { line(); line('='.repeat(100)); line(s); line('='.repeat(100)); };
line(`unit-637 posthoc 2 — driven ${new Date().toISOString()}`);

// ───────────────────────────────── (E) characters vs bytes, closed by arithmetic not by assertion
hdr('(E) 2,593 vs 2,605 — my arm called characters bytes. Closed by counting the difference.');
const buf = readFileSync(SURVIVOR);
const str = buf.toString('utf8');
const onDisk = statSync(SURVIVOR).size;
line(`statSync size                     : ${onDisk}`);
line(`Buffer.byteLength(utf8)           : ${Buffer.byteLength(str, 'utf8')}`);
line(`String.length (what my arm printed): ${str.length}`);
line(`difference                        : ${Buffer.byteLength(str, 'utf8') - str.length}`);
const multi = [...str].filter((c) => Buffer.byteLength(c, 'utf8') > 1);
const extra = multi.reduce((n, c) => n + Buffer.byteLength(c, 'utf8') - 1, 0);
const tally = new Map();
for (const c of multi) tally.set(c, (tally.get(c) ?? 0) + 1);
line(`multi-byte characters in the file : ${multi.length} · extra bytes they contribute: ${extra}`);
for (const [c, n] of [...tally].sort((a, b) => b[1] - a[1])) {
  line(`     ${JSON.stringify(c)}  U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}  x${n}  (${Buffer.byteLength(c, 'utf8')} bytes each)`);
}
const closes = str.length + extra === onDisk;
line();
line(`(E) VERDICT: ${closes
  ? `ARITHMETIC CLOSES — ${str.length} characters + ${extra} extra bytes = ${onDisk} bytes on disk. His 2,605 is the byte count and is RIGHT; my arm's 2,593 is a character count MISLABELLED as bytes. Posthoc 1's "the file may have changed" hypothesis is withdrawn: the subject never moved, my reader did. Fifth defect in this unit's own instrument.`
  : `does NOT close (${str.length} + ${extra} != ${onDisk}). The gap is not explained by multi-byte characters alone and is reported unexplained rather than attributed.`}`);

// ─────────────────────── (F) the date match, both sides sliced, mismatch made visible before use
hdr('(F) Does the live store independently corroborate the consolidation? Both sides SLICED.');

const CAP635 = new URL('../unit-635nofieldbucket-2026-12-16/captures/posthoc-2.txt', import.meta.url);
const cap = readFileSync(CAP635, 'utf8');
line('TRANSCRIPT SIDE — sliced from unit-635/captures/posthoc-2.txt (derived from transcripts, never');
line('from this store file), one `first write` stamp per seat:');
const fromTranscript = new Map();
for (const raw of cap.split('\n')) {
  const m = raw.match(/^\s*(argus|calliope|iris)\s+writes\s+(\d+)\s+·\s+reads\s+\d+\s+·\s+tools\s+\[[^\]]*\]\s+·\s+first write\s+(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (!m) continue;
  const iso = `${m[5]}-${String(m[3]).padStart(2, '0')}-${String(m[4]).padStart(2, '0')}`;
  if (!fromTranscript.has(m[1])) fromTranscript.set(m[1], iso);
  line(`     ${m[1].padEnd(9)} ${iso}    [matched: ${JSON.stringify(raw.trim().slice(0, 90))}]`);
}
if (fromTranscript.size === 0) line('     NONE MATCHED — this side yields no dates, so the comparison below is NOT MEASURABLE.');

line();
line('STORE SIDE — sliced from the live survivor entry itself:');
const fromStore = new Map();
for (const [i, raw] of str.split('\n').entries()) {
  for (const seat of ['Argus', 'Calliope', 'Iris']) {
    const re = new RegExp(`${seat}\\s+(\\d{4}-\\d{2}-\\d{2})`, 'g');
    let m;
    while ((m = re.exec(raw)) !== null) {
      const k = seat.toLowerCase();
      if (!fromStore.has(k)) fromStore.set(k, []);
      fromStore.get(k).push(m[1]);
      line(`     ${k.padEnd(9)} ${m[1]}    [L${i + 1}: ${JSON.stringify(raw.trim().slice(0, 100))}]`);
    }
  }
}
if (fromStore.size === 0) line('     NONE MATCHED — the store side yields no dates; the corroboration claim FAILS for want of evidence.');

line();
if (fromTranscript.size === 0 || fromStore.size === 0) {
  line('(F) NOT MEASURABLE — one side of the comparison is empty. An agreement between an empty set and');
  line('    anything is the vacuous green this seat has been caught by before, and is not scored.');
} else {
  let agree = 0, disagree = 0, missing = 0;
  for (const seat of ['argus', 'calliope', 'iris']) {
    const t = fromTranscript.get(seat);
    const s = fromStore.get(seat);
    if (!t || !s) { line(`   ${seat.padEnd(9)} MISSING on ${!t ? 'transcript' : 'store'} side — not counted either way`); missing++; continue; }
    const hit = s.includes(t);
    line(`   ${seat.padEnd(9)} transcript ${t} · store [${s.join(', ')}] → ${hit ? 'AGREE' : 'DISAGREE'}`);
    if (hit) agree++; else disagree++;
  }
  line();
  line(`   agree ${agree} · disagree ${disagree} · not comparable ${missing}`);
  line(`   A MISMATCH WOULD HAVE BEEN VISIBLE: both sides' extracted dates are printed above, so this`);
  line(`   is not an agreement reached by a key that can only return AGREE.`);
  line();
  line(`(F) VERDICT: ${disagree === 0 && agree === 3
    ? 'the live store corroborates ALL THREE per-seat dates, independently derived from transcripts. Theseus\'s §3 ("the store cannot corroborate it — the transcript is its only evidence") is REFUTED on substance. The half of his precision that HOLDS is narrower than he put it: the entry carries no **Absorbed slugs** block, so the DECLARED-absorption machinery does not record the consolidation, while the entry\'s own PROSE does.'
    : `agreement is partial (${agree}/3 agree, ${disagree} disagree); reported as partial rather than rounded to either verdict.`}`);
}

hdr('WHAT POSTHOC 2 DOES NOT ESTABLISH');
line('- It does not show the store would have been ENOUGH on its own. The prose names seats and dates;');
line('  it does not say the three per-seat entries were merged into this one. A re-deriver reading only');
line('  the store learns the three seats hit the same defect, not that their entries were consolidated.');
line('- The SHAs in the entry (fa265305, 89a5b10d, 255d9180) are NOT checked against anything here.');
line('- It re-reads the same single file the arm read. No new population is introduced.');

import { writeFileSync } from 'node:fs';
writeFileSync(new URL('./captures/posthoc-2.txt', import.meta.url), out.join('\n') + '\n');
