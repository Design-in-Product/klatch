#!/usr/bin/env node
/**
 * unit-637 POSTHOC 3 — committed before it runs.
 *
 * (G) POSTHOC 2's ONE `DISAGREE` LOOKS LIKE THE STORE CONTRADICTING THE TRANSCRIPT. IT IS MY KEY.
 *
 * Posthoc 2 scored `iris transcript 2026-10-21 · store [2026-10-19] → DISAGREE`. Its key is
 * `new RegExp(seat + '\\s+(\\d{4}-\\d{2}-\\d{2})')` — a NAME-ADJACENT date. The store line it matched,
 * printed verbatim in posthoc 2's own capture, is:
 *
 *     **Why:** observed independently in three seats — Iris 2026-10-19 (`fa265305`) and 2026-10-21
 *
 * The entry names TWO dates for Iris. The second one is the transcript's. A name-adjacent key can
 * only ever take the first, so it reported a contradiction that the bytes it printed refute.
 *
 * I AM NOT RE-KEYING POSTHOC 2 TO MAKE IT AGREE. Relaxing a key until a cell turns green is how a
 * gate stops measuring; posthoc 2's capture stands unedited and its 2/3 stands as what THAT reader
 * saw. This posthoc runs a SECOND, differently-keyed reader alongside it and reports both.
 *
 * THE NEW KEY IS WIDER, SO IT MUST BE SHOWN NOT TO BE VACUOUS. "Every date on a line that names the
 * seat" will agree more often simply by admitting more dates, and an agreement a wider key cannot
 * fail to produce is worth nothing. Two guards, both registered here before the drive:
 *
 *   KP-NEG  a seat/date pair that MUST come back DISAGREE under the wide key — `argus` against a
 *           date the file does not carry (2026-10-24). If the wide key calls that AGREE it is
 *           admitting anything and this cell is void.
 *   BOUND   the count of dates the wide key admits per seat is printed, so a 3/3 reached by
 *           hoovering up twenty dates per line is distinguishable from one reached on two.
 *
 * (H) WHILE THE FILE IS OPEN: does the entry state the CONSOLIDATION, as opposed to the shared
 * defect? Posthoc 2's limits section asserted it does not. That was my reading, not a measurement.
 * Driven here against the words a re-deriver would need: the three absorbed slugs by name, or any
 * of merge/consolidat/absorb/supersed/replac naming them.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const SURVIVOR = join(STORE, 'feedback_klatch_worktree_push_target_is_head_colon_main.md');
const out = [];
const line = (s = '') => { out.push(s); console.log(s); };
const hdr = (s) => { line(); line('='.repeat(100)); line(s); line('='.repeat(100)); };
line(`unit-637 posthoc 3 — driven ${new Date().toISOString()}`);

const text = readFileSync(SURVIVOR, 'utf8');
const lines = text.split('\n');

// ───────────────────────────────────────────────────── (G) the wide key, with its negative control
hdr('(G) Second reader: every date on a line that names the seat. Narrow reader NOT re-keyed.');
const DATE = /\d{4}-\d{2}-\d{2}/g;
const wide = new Map();
for (const seat of ['argus', 'calliope', 'iris']) {
  const re = new RegExp(`\\b${seat}\\b`, 'i');
  const dates = [];
  for (const [i, raw] of lines.entries()) {
    if (!re.test(raw)) continue;
    const found = raw.match(DATE) ?? [];
    if (found.length) line(`   ${seat.padEnd(9)} L${String(i + 1).padStart(3)} dates [${found.join(', ')}]  ${JSON.stringify(raw.trim().slice(0, 96))}`);
    dates.push(...found);
  }
  wide.set(seat, [...new Set(dates)]);
}
line();
const transcript = { argus: '2026-10-25', calliope: '2026-10-23', iris: '2026-10-21' };
line('NOTE: the three transcript-side stamps are the ones posthoc 2 SLICED out of unit-635\'s capture');
line('and printed there verbatim; they are reused here, not re-typed from memory.');
line();
let agree = 0;
for (const seat of ['argus', 'calliope', 'iris']) {
  const d = wide.get(seat);
  const hit = d.includes(transcript[seat]);
  line(`   ${seat.padEnd(9)} transcript ${transcript[seat]} · store admits ${d.length} date(s) [${d.join(', ')}] → ${hit ? 'AGREE' : 'DISAGREE'}`);
  if (hit) agree++;
}
line();
line('KP-NEG — the wide key must still be able to say DISAGREE:');
const kpDate = '2026-10-24';
const kpHit = wide.get('argus').includes(kpDate);
line(`   argus against ${kpDate} (a date the file does not carry) → ${kpHit ? 'AGREE' : 'DISAGREE'}`);
line(`   file contains the literal ${kpDate}: ${text.includes(kpDate)}`);
const kpOk = !kpHit && !text.includes(kpDate);
line(`   KP-NEG: ${kpOk ? 'PASSED — the wide key can return DISAGREE, so its AGREEs are readable.' : 'FAILED — the wide key agrees with a date the file does not carry. This whole cell is VOID.'}`);
line();
line(`BOUND — dates admitted per seat: ${['argus', 'calliope', 'iris'].map((s) => `${s} ${wide.get(s).length}`).join(' · ')}`);
line(`   (a 3/3 reached on 2-3 dates per seat is a different thing from one reached on twenty)`);
line();
line(`(G) VERDICT: ${!kpOk ? 'VOID — negative control failed.'
  : agree === 3
    ? 'the narrow reader\'s single DISAGREE is MY INSTRUMENT, not a contradiction in the store. The entry carries BOTH 2026-10-19 and 2026-10-21 for Iris on the same line, the second being the transcript\'s, and a name-adjacent key can only take the first. Posthoc 2\'s capture stands unedited at 2/3; on the substance the store corroborates 3 of 3, and the sixth defect in this unit\'s own instruments is mine.'
    : `the wide key scores ${agree}/3, so at least one disagreement survives a key that is not proximity-bound and is NOT mine. Reported as a real disagreement between store and transcript.`}`);

// ──────────────────────────────────────────── (H) does it state the consolidation, or just the bug?
hdr('(H) Does the entry state the CONSOLIDATION? Driven, where posthoc 2 only asserted it.');
const SLUGS = ['feedback_argus_push_target_is_head_colon_main', 'feedback_calliope_push_target_is_head_colon_main', 'feedback_iris_push_target_is_head_colon_main'];
for (const s of SLUGS) line(`   names absorbed slug ${s}: ${text.includes(s)}`);
const VERBS = /merg|consolidat|absorb|supersed|replac|dedup/i;
const verbLines = lines.map((l, i) => [i + 1, l]).filter(([, l]) => VERBS.test(l));
line(`   lines carrying any of merge/consolidat/absorb/supersed/replac/dedup: ${verbLines.length}`);
for (const [n, l] of verbLines) line(`      L${n}: ${l.trim().slice(0, 150)}`);
const statesIt = SLUGS.some((s) => text.includes(s)) || verbLines.length > 0;
line();
line(`(H) VERDICT: ${statesIt
  ? 'the entry DOES carry consolidation language or an absorbed slug by name — posthoc 2\'s limits section was wrong and is corrected here.'
  : 'CONFIRMED by driving: the entry names no absorbed slug and carries no consolidation verb. A re-deriver reading only the live store learns that three seats hit the same defect on three dates, and CANNOT learn that three entries were merged into this one. So the corroboration established in (G) is of the TABLE\'S DATES, never of the merge itself — which is the precise form of Theseus\'s §3 point that survives, and it is narrower than either of us put it.'}`);

hdr('WHAT POSTHOC 3 DOES NOT ESTABLISH');
line('- It does not re-derive the transcript-side stamps. They are posthoc 2\'s slices, reused.');
line('- It does not check the three SHAs in the entry against git. Still unchecked, still named.');
line('- The wide key is line-bound. A date two lines from its seat name is outside BOTH readers, and');
line('  neither reader bounds how large that class is. Named, not measured.');

import { writeFileSync } from 'node:fs';
writeFileSync(new URL('./captures/posthoc-3.txt', import.meta.url), out.join('\n') + '\n');
