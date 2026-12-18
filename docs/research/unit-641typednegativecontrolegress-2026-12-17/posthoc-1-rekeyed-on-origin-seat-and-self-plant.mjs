#!/usr/bin/env node
/**
 * unit-641 POSTHOC 1 — committed before it runs.
 *
 * The arm's DEFINITION key was sound: all 13 rows it found are real `KP_NEG`/`KPNEG` assignments,
 * verified by eye against the source (and the three I was about to call noise are genuine needles —
 * `'### Features'` is a correct negative control for a changelog-heading key). What is wrong is
 * narrower, and in three places:
 *
 *   (a) ORIGIN calls a TEMPLATE literal (`${x}${y}`) TYPED. It is ASSEMBLED. 2 rows.
 *   (b) ORIGIN mis-extracts a fragment when the RHS is a CALL rather than a literal, and then
 *       reports that fragment as the needle. 1 row. Its P5 reach figure measures the fragment.
 *   (c) REACH counts `unit-641/captures/arm.out` — THIS UNIT'S OWN CAPTURE — as a place the needle
 *       was found. For several rows that is the only `captures/` hit, so the arm reported a plant
 *       that the arm itself had just made. Measuring the mechanism performed the mechanism.
 *
 * Also re-keyed here, because the arm's P4 verdict is true and its REASON was never measured:
 *   (d) SEAT — who authored each row, read off `git log --diff-filter=A --format=%an` for the file,
 *       not inferred from the path.
 *   (e) CAPTURE-SHAPED files that are not under a `captures/` directory (`*.out` anywhere) — the
 *       arm's path test missed those.
 *   (f) Whether a needle that LOOKS like a real store slug IS one. A negative control that names a
 *       live entry is a different defect from self-planting, and the arm cannot tell them apart.
 *
 * Egress discipline unchanged and still declared: every needle printed is truncated to 24 chars.
 */

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative, basename } from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const line = (s = '') => console.log(s);
const rule = (t) => { line(); line('='.repeat(100)); line(t); line('='.repeat(100)); };
const red = (s) => (s === null ? 'UNRESOLVABLE' : `${s.slice(0, 24)}… (len ${s.length})`);

/** The 13 definition rows the arm found, re-read from source here rather than parsed out of its capture. */
const DEFS = [
  ['docs/research/round417-instruments/sdk-gap-0122-to-0135.mjs', 42, 'KP_NEG'],
  ['docs/research/round418-instruments/sec3-key-verbatim-then-widened.mjs', 61, 'KP_NEG'],
  ['docs/research/round419-instruments/sec3-rekeyed-on-the-call-shape.mjs', 205, 'KP_NEG'],
  ['docs/research/unit-464presc-2026-11-03/census-presc.mjs', 286, 'KP_NEG'],
  ['docs/research/unit-543marginofone-2026-11-29/posthoc-is-any-of-the-five-a-guard.mjs', 156, 'KP_NEG'],
  ['docs/research/unit-638absorbedslugrecord-2026-12-17/arm-absorbedslugrecord.mjs', 29, 'KP_NEG'],
  ['docs/research/unit-639theeightinbashcommands-2026-12-17/arm-theeightinbashcommands.mjs', 95, 'KPNEG'],
  ['docs/research/unit-639theeightinbashcommands-2026-12-17/posthoc-3-the-second-token-is-an-alias-the-block-says-so.mjs', 89, 'KPNEG'],
  ['docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/posthoc-1-whose-name-did-the-hit-attest.mjs', 142, 'KPNEG'],
  ['docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/posthoc-2-the-negative-control-planted-itself.mjs', 72, 'OLD_KPNEG'],
  ['docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/posthoc-2-the-negative-control-planted-itself.mjs', 73, 'FRESH_KPNEG'],
  ['docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/posthoc-3-reconstructed-off-a-truncated-column.mjs', 81, 'OLD_KPNEG'],
  ['docs/research/unit-640ninetythreeintoeightyseven-2026-12-17/posthoc-3-reconstructed-off-a-truncated-column.mjs', 82, 'FRESH_KPNEG'],
];

rule('(0) GATE — the 13 rows are re-read from source, and each must still be an assignment');
let gateOk = 0;
for (const [rel, no] of DEFS) {
  const src = readFileSync(join(ROOT, rel), 'utf8').split('\n')[no - 1] ?? '';
  const ok = /\b(const|let|var)\s+[A-Za-z0-9_$]*(KPNEG|KP_NEG)[A-Za-z0-9_$]*\s*=/.test(src);
  if (ok) gateOk++;
  else line(`  NOT AN ASSIGNMENT  ${rel}:${no}`);
}
line(`rows re-read: ${DEFS.length} · still an assignment at the recorded line: ${gateOk}`);
line(gateOk === DEFS.length
  ? 'GATE PASS — every row the arm found is a real negative-control assignment. The definition key was sound.'
  : '*** GATE FAIL — the hand-carried line numbers have drifted; nothing below is a finding. ***');

// ------------------------------------------------------------------ (a)(b) re-keyed origin
rule('(1) ORIGIN, re-keyed — a template literal is ASSEMBLED, and a CALL is COMPUTED');
function reOrigin(rhs) {
  const bt = rhs.match(/^`([^`]*)`\s*;?\s*$/);
  if (bt) return bt[1].includes('${') ? { kind: 'ASSEMBLED', literal: null } : { kind: 'TYPED', literal: bt[1] };
  const q = rhs.match(/^(['"])((?:(?!\1).)*)\1\s*;?\s*$/);
  if (q) return { kind: 'TYPED', literal: q[2] };
  if (/^[A-Za-z0-9_$.]+\s*\(/.test(rhs)) {
    const inner = rhs.match(/^[A-Za-z0-9_$.]+\s*\(\s*(['"])((?:(?!\1).)*)\1\s*\)/);
    return inner ? { kind: 'TYPED-VIA-CALL', literal: inner[2] } : { kind: 'COMPUTED', literal: null };
  }
  if (/\+/.test(rhs)) return { kind: 'ASSEMBLED', literal: null };
  return { kind: 'COMPUTED', literal: null };
}

line('file:line                                                                       varName        origin          needle');
const rows = [];
for (const [rel, no, varName] of DEFS) {
  const src = readFileSync(join(ROOT, rel), 'utf8').split('\n')[no - 1];
  const rhs = src.replace(/^.*?=\s*/, '').trim().replace(/\s*\/\/.*$/, '');
  const o = reOrigin(rhs);
  rows.push({ rel, no, varName, ...o });
  line(`${`${basename(rel)}:${no}`.padEnd(78)} ${varName.padEnd(14)} ${o.kind.padEnd(15)} ${red(o.literal)}`);
}
const tally = (k) => rows.filter((r) => r.kind === k).length;
line();
line(`TYPED ${tally('TYPED')} · TYPED-VIA-CALL ${tally('TYPED-VIA-CALL')} · ASSEMBLED ${tally('ASSEMBLED')} · COMPUTED ${tally('COMPUTED')}`);
line(`The arm said TYPED 10 / ASSEMBLED 3. Re-keyed: TYPED ${tally('TYPED') + tally('TYPED-VIA-CALL')} (incl. ${tally('TYPED-VIA-CALL')} via a call) / ASSEMBLED ${tally('ASSEMBLED')} / COMPUTED ${tally('COMPUTED')}.`);
line('P3 registered >= 1 typed. It holds either way; the arm\'s COUNT was wrong and its verdict sentence overstated it.');

// ------------------------------------------------------------------ (d) seat
rule('(2) SEAT — who authored each needle, read off git, not inferred from the path');
const seatOf = (rel) => {
  try {
    const o = execFileSync('git', ['log', '--diff-filter=A', '--format=%an|%ad', '--date=short', '--', rel],
      { cwd: ROOT, encoding: 'utf8' }).trim().split('\n').filter(Boolean).pop();
    return o ? o.split('|') : ['(no add commit)', '?'];
  } catch { return ['(git failed)', '?']; }
};
for (const r of rows) { const [an, ad] = seatOf(r.rel); r.seat = an; r.added = ad; }
for (const r of rows) line(`${`${basename(r.rel)}:${r.no}`.padEnd(78)} ${r.seat.padEnd(20)} added ${r.added}`);

// ------------------------------------------------------------------ egress, re-read
rule('(3) EGRESS × SEAT — the arm\'s P4 was right and its REASON was never measured');
function egress(rel, varName) {
  const text = readFileSync(join(ROOT, rel), 'utf8').split('\n');
  const sites = [];
  text.forEach((raw, i) => {
    if (!new RegExp(`\\b${varName}\\b`).test(raw)) return;
    if (!/\b(line|console\.log|console\.error)\s*\(/.test(raw)) return;
    if (!new RegExp(`\\$\\{\\s*${varName}\\s*[}.]`).test(raw)) return;
    sites.push({ no: i + 1, sliced: new RegExp(`\\$\\{\\s*${varName}\\s*\\.(slice|substring|substr)`).test(raw) });
  });
  if (!sites.length) return 'NOT-PRINTED';
  return sites.some((s) => !s.sliced) ? 'UNREDACTED' : 'TRUNCATED';
}
for (const r of rows) r.egress = egress(r.rel, r.varName);
const seats = [...new Set(rows.map((r) => r.seat))].sort();
line('seat                 UNREDACTED  TRUNCATED  NOT-PRINTED   rows');
for (const s of seats) {
  const mine = rows.filter((r) => r.seat === s);
  const c = (k) => mine.filter((r) => r.egress === k).length;
  line(`${s.padEnd(20)} ${String(c('UNREDACTED')).padStart(10)} ${String(c('TRUNCATED')).padStart(10)} ${String(c('NOT-PRINTED')).padStart(12)}   ${mine.length}`);
}
line();
const printed = rows.filter((r) => r.egress !== 'NOT-PRINTED');
line(`Of the ${printed.length} rows that print the needle AT ALL:`);
for (const s of seats) {
  const mine = printed.filter((r) => r.seat === s);
  if (!mine.length) continue;
  line(`  ${s.padEnd(20)} unredacted ${mine.filter((r) => r.egress === 'UNREDACTED').length} of ${mine.length}   (added: ${[...new Set(mine.map((r) => r.added))].join(', ')})`);
}

// ------------------------------------------------------------------ (c)(e) reach, self-plant excluded
rule('(4) REACH — this unit\'s OWN capture excluded, and `*.out` counted as a capture anywhere');
function walk(dir, acc = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (p.includes('/.git/') || p.includes('/node_modules/')) continue;
    if (e.isDirectory()) walk(p, acc); else if (e.isFile()) acc.push(p);
  }
  return acc;
}
const files = walk(ROOT);
const SELF = 'unit-641typednegativecontrolegress-2026-12-17';
line(`files walked (excluding .git and node_modules): ${files.length}`);
line('node_modules is excluded here and was NOT in the arm — the arm\'s `### Features` reach of 13 was');
line('mostly package CHANGELOGs, which is reach that has nothing to do with planting.');
line();
line('needle                                 repo  capture-shaped  THIS UNIT\'S OWN  other-seat captures');
for (const r of rows.filter((x) => x.literal)) {
  const hits = files.filter((p) => { try { return readFileSync(p, 'utf8').includes(r.literal); } catch { return false; } });
  const self = hits.filter((p) => p.includes(SELF));
  const caps = hits.filter((p) => (p.includes('/captures/') || p.endsWith('.out')) && !p.includes(SELF));
  r.reach = hits.length; r.selfPlant = self.length; r.caps = caps.length;
  line(`${red(r.literal).padEnd(38)} ${String(hits.length).padStart(5)} ${String(caps.length).padStart(15)} ${String(self.length).padStart(16)}   ${caps.map((p) => relative(ROOT, p)).join(' ')}`);
}

// ------------------------------------------------------------------ (f) is a needle a real entry?
rule('(5) IS THE NEEDLE A REAL STORE ENTRY? — a different defect from self-planting');
const storeFiles = existsSync(STORE) ? readdirSync(STORE).filter((f) => f.endsWith('.md')) : null;
if (!storeFiles) line('STORE NOT READABLE — this cell is refused, not answered 0.');
else {
  line(`live store entries: ${storeFiles.length}`);
  for (const r of rows.filter((x) => x.literal)) {
    const exact = storeFiles.includes(`${r.literal}.md`);
    const asName = storeFiles.some((f) => { try { return readFileSync(join(STORE, f), 'utf8').includes(`name: ${r.literal}`); } catch { return false; } });
    if (exact || asName) line(`  NAMES A LIVE ENTRY  ${red(r.literal)}  filename ${exact} · name-field ${asName}  ← ${basename(r.rel)}:${r.no}`);
  }
  line('Rows not listed above name no live entry under either spelling.');
}

rule('(6) WHAT THIS POSTHOC STILL CANNOT SUPPORT');
line('- The 13 rows are HAND-CARRIED from the arm\'s capture. The gate in (0) re-reads each line and');
line('  confirms it is still an assignment, so a drifted line number cannot pass silently — but a');
line('  14th definition the ARM\'S key missed is invisible to BOTH this posthoc and the arm.');
line('- Seat is the author of the ADD commit for the FILE, not for the line. A needle edited into an');
line('  existing file by another seat is attributed to the file\'s creator. Direction unknown.');
line('- Reach is over the WORKING TREE, not git history. A needle deleted from a file still sits in');
line('  history and in the transcript corpus, and neither this nor the arm can see that.');
line('- Still source-and-repo only. Theseus\'s corpus figure of 4 remains HIS, uncorroborated here.');
