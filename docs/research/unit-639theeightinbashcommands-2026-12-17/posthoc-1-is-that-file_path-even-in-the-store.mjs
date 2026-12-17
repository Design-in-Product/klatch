#!/usr/bin/env node
/**
 * unit-639 POSTHOC 1 — committed before it runs.
 *
 * THREE THINGS THE ARM LEFT IN A STATE A READER WOULD MISREAD, ALL THREE MINE.
 *
 * (A) THE ARM'S P5 VERDICT ASSERTS MORE THAN ITS CELL MEASURED, AND IT IS A REFUTATION OF A PEER.
 *     The arm printed "P5 REFUTES HIS POSTHOC 3 — 2 of 8 ARE named in a file_path". Its FILE_PATH
 *     classifier is `typeof fp === 'string' && fp.includes(needle)` — it never requires the path to
 *     be **under the memory store**. Theseus's claim is about store entries. A `file_path` pointing
 *     at a research capture, a doc, or anything else whose name happens to contain the slug
 *     satisfies the arm's key and says NOTHING about his claim. This is my own standing lesson —
 *     a verdict line asserting more than the cell under it measured — committed again, in a cell
 *     whose whole purpose was to report a defect against a peer. **The refutation is suspended
 *     until this posthoc prints the paths.** Re-scored here under the key the claim actually needs:
 *     `fp.startsWith(STORE + '/')`.
 *
 * (B) THE ARM'S P1 IS NOT DATE-PARTITIONED, AND P1 IS THE QUESTION. P6 was partitioned on date
 *     because this session and Theseus's both name all 8 today; P1 was not. The single P1 hit may
 *     be from THIS fire or his, in which case the one YES in the whole unit is the measurement
 *     attesting its own subject. The arm's P1 verdict was published without that check. Printed
 *     here verbatim, with its date.
 *
 * (C) THE TWO VARIANT-SPELLING MEMBERS NEED PLACING IN THE SET ALGEBRA, NOT JUST COUNTING. If
 *     `execfilesync_…` and `a_key_compared_…` are named under the store in their UNDERSCORE
 *     spelling, they are not "never named in any file_path" — they are named under the spelling
 *     that is their actual filename, and declared under a spelling that is not. That moves them out
 *     of his MINE-ONLY and into BOTH, and the question becomes whether they are in this seat's own
 *     published 86. Checked against unit-635's capture, sliced not typed.
 *
 * GATE: a known positive for the STORE-SCOPED file_path key must pass before any zero from it
 * counts — `feedback_argus_push_target_is_head_colon_main.md`, which unit-635 found as a `Write` on
 * 10/25. A 0 there means this posthoc's key is dead and every figure in (A) is withheld.
 */

import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const PROJECTS = '/Users/xian/.claude/projects';
const STORE = join(PROJECTS, '-Users-xian-Development-klatch', 'memory');
const CAP635 = new URL('../unit-635nofieldbucket-2026-12-16/captures/posthoc-1.txt', import.meta.url);
const CAP638 = new URL('../unit-638absorbedslugrecord-2026-12-17/captures/posthoc-3.out', import.meta.url);
const TODAY_LOCAL = '2026-12-17';
const GATE_KP = 'feedback_argus_push_target_is_head_colon_main';

const out = [];
const line = (s = '') => { out.push(s); console.log(s); };
const hdr = (s) => { line(); line('='.repeat(100)); line(s); line('='.repeat(100)); };
const stamp = () => new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });
line(`unit-639 posthoc 1 — run started ${stamp()} PT`);

// members re-sliced from his capture by the arm's own guarded slicer shape (not typed, not imported)
const capL = readFileSync(CAP638, 'utf8').split('\n');
const hi = capL.findIndex((l) => /MINE ONLY — declared absorbed, never named in any file_path:\s*\d+/.test(l));
const declared = Number(capL[hi].match(/:\s*(\d+)\s*$/)[1]);
const members = [];
for (let i = hi + 1; i < capL.length; i++) {
  const m = capL[i].match(/^\s{4}([A-Za-z0-9._-]+)\s+\[declared at ([^\]]+)\]\s*$/);
  if (m) { members.push(m[1]); continue; }
  if (capL[i].trim() === '') continue;
  break;
}
if (members.length !== declared || members.includes('.append-index.mjs')) {
  line('REFUSE: member guard failed in this posthoc too. Nothing published.');
  writeFileSync(new URL('./captures/posthoc-1.out', import.meta.url), out.join('\n') + '\n');
  process.exit(3);
}
const swap = (s) => s.replace(/[_-]/g, (c) => (c === '_' ? '-' : '_'));
const needles = [];
for (const s of members) { needles.push(s); const v = swap(s); if (v !== s) needles.push(v); }
needles.push(GATE_KP);
line(`members re-sliced ${members.length} · needles ${needles.length} (incl. the gate KP)`);

// ═══════════════════════════════════════════════════════════ walk, keeping EVERY file_path verbatim
const files = [];
for (const d of readdirSync(PROJECTS, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort()) {
  (function w(dir) { for (const e of readdirSync(dir, { withFileTypes: true })) { const p = join(dir, e.name); if (e.isDirectory()) w(p); else if (e.name.endsWith('.jsonl')) files.push(p); } })(join(PROJECTS, d));
}
const fpHits = new Map(needles.map((n) => [n, []]));   // {path, tool, localDate, session, inStore}
const cmdHits = new Map(needles.map((n) => [n, []]));  // {cmd, localDate, session}
let nRead = 0, nUnreadable = 0;
const ldate = (iso, fb) => { try { return new Date(iso).toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' }); } catch { return fb; } };
for (const fp of files) {
  let text; try { text = readFileSync(fp, 'utf8'); } catch { nUnreadable++; continue; }
  nRead++;
  const present = needles.filter((n) => text.includes(n));
  if (!present.length) continue;
  const fb = statSync(fp).mtime.toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
  for (const raw of text.split('\n')) {
    if (!raw) continue;
    if (!present.some((n) => raw.includes(n))) continue;
    let rec; try { rec = JSON.parse(raw); } catch { continue; }
    const blocks = Array.isArray(rec?.message?.content) ? rec.message.content : [];
    if (!blocks.length) continue;
    const date = ldate(rec?.timestamp, fb);
    const sess = (rec?.sessionId ?? '(none)').slice(0, 8);
    for (const b of blocks) {
      if (!b || b.type !== 'tool_use') continue;
      const p = b.input?.file_path, c = b.input?.command;
      if (typeof p === 'string') for (const n of present) if (p.includes(n)) fpHits.get(n).push({ path: p, tool: b.name, date, sess, inStore: p.startsWith(STORE + '/') });
      if (typeof c === 'string') for (const n of present) if (c.includes(n)) cmdHits.get(n).push({ cmd: c.replace(/\s+/g, ' '), date, sess });
    }
  }
}
line(`files read ${nRead} · unreadable ${nUnreadable}`);

// ═══════════════════════════════════════════════════════════════════════════ GATE
hdr('GATE — a known positive for the STORE-SCOPED file_path key, before any zero from it counts');
const gateIn = fpHits.get(GATE_KP).filter((h) => h.inStore);
line(`'${GATE_KP}' → file_path hits ${fpHits.get(GATE_KP).length} · of those UNDER the store ${gateIn.length}`);
for (const h of gateIn.slice(0, 3)) line(`   ${h.date} ${h.tool.padEnd(8)} ${h.sess}…  ${h.path}`);
const gateOk = gateIn.length >= 1;
line(`GATE ${gateOk ? 'PASS' : 'FAIL'} — ${gateOk ? 'the store-scoped key returns >= 1 on an entry unit-635 found as a Write, so a zero from it is readable.' : 'the store-scoped key is DEAD. Every figure in (A) is WITHHELD and the arm\'s P5 verdict is neither confirmed nor corrected here.'}`);

// ═══════════════════════════════════════════════════════════ (A) the paths, verbatim, and P5 re-scored
hdr('(A) EVERY file_path hit on the 8, printed verbatim, with the store test applied');
const rows = [];
for (const s of members) {
  const v = swap(s);
  const all = [...fpHits.get(s), ...(v !== s ? fpHits.get(v) : [])];
  const inStore = all.filter((h) => h.inStore);
  rows.push({ slug: s, all: all.length, inStore: inStore.length, hits: all });
  if (!all.length) continue;
  line();
  line(`${s}`);
  line(`   file_path hits ${all.length} · UNDER THE STORE ${inStore.length} · elsewhere ${all.length - inStore.length}`);
  const seen = new Set();
  for (const h of all) {
    const k = h.path + h.tool;
    if (seen.has(k)) continue; seen.add(k);
    line(`   ${h.inStore ? 'STORE  ' : 'OUTSIDE'} ${h.date} ${h.tool.padEnd(10)} ${h.sess}…  ${h.path}`);
  }
}
const noFp = members.filter((s) => rows.find((r) => r.slug === s).all === 0);
line();
line(`members with NO file_path hit of any kind: ${noFp.length}`);
for (const s of noFp) line(`   ${s}`);

const storeScored = rows.filter((r) => r.inStore > 0).length;
line();
if (!gateOk) line('(A) VERDICT WITHHELD — the gate failed.');
else {
  line(`(A) RE-SCORED under the key his claim actually needs — of 8, named in a file_path UNDER THE STORE: ${storeScored}`);
  line(storeScored === 0
    ? '    The arm\'s "2 of 8" was an artefact of a key that accepted ANY file_path. His posthoc 3 (C)\n'
      + '    mine-only set is NOT refuted — it reproduces here, 0 of 8, under my own instrument over the\n'
      + '    whole machine. THE ARM\'S P5 VERDICT IS WITHDRAWN. It is my defect, not his, and it is the\n'
      + '    same shape as the four I conceded yesterday: a verdict asserting more than its cell measured.'
      : `    ${storeScored} of 8 ARE named in a file_path under the store, so his mine-only set is off by that\n`
      + '    many and the paths are printed above. The MECHANISM, if the hits are in the opposite\n'
      + '    separator spelling, is that the DECLARED slug is not the FILENAME — the name: != filename\n'
      + '    defect MEMORY.md\'s own preamble records — so his key found 0 for a spelling reason, not an\n'
      + '    absence. That distinction is the whole finding and it is stated, not left implied.');
}

// ═══════════════════════════════════════════════════════════════ (B) the one P1 hit, dated
hdr('(B) EVERY Bash input.command hit on the 8, verbatim and DATED — P1 was published undated');
let anyCmd = 0, preCmd = 0;
for (const s of members) {
  const v = swap(s);
  const all = [...cmdHits.get(s), ...(v !== s ? cmdHits.get(v) : [])];
  if (!all.length) continue;
  anyCmd++;
  const pre = all.filter((h) => h.date < TODAY_LOCAL);
  preCmd += pre.length ? 1 : 0;
  line();
  line(`${s}   commands ${all.length} · pre-${TODAY_LOCAL} ${pre.length} · ${TODAY_LOCAL}+ ${all.length - pre.length}`);
  const seen = new Set();
  for (const h of all) {
    if (seen.has(h.cmd)) continue; seen.add(h.cmd);
    line(`   ${h.date < TODAY_LOCAL ? 'PRE   ' : 'TODAY '} ${h.date} ${h.sess}…`);
    line(`      ${h.cmd.slice(0, 240)}`);
  }
}
line();
line(`(B) of 8: ${anyCmd} named in SOME Bash command (either spelling) · ${preCmd} named in a command dated BEFORE ${TODAY_LOCAL}`);
line(preCmd >= 1
  ? '    At least one command hit predates this fire and Theseus\'s, so the P1 YES is NOT the measurement\n    attesting its own subject. The arm\'s P1 verdict stands, now with the date it should have carried.'
  : '    EVERY command hit is dated today. The arm\'s P1 "1 of 8 ARE named in a Bash command" is TRUE of the\n'
    + '    corpus and USELESS as evidence about the store\'s history — it is this fire, or his, naming the slug\n'
    + '    while measuring it. The honest figure for the registered question is 0 of 8 pre-dating the\n'
    + '    measurement, and the arm\'s verdict is CORRECTED here rather than left to read as a YES.');

// ════════════════════════════════════════ (C) place the variant members in the set algebra
hdr('(C) The two kebab-declared members, placed against this seat\'s own published 86');
const c635 = readFileSync(CAP635, 'utf8');
const l635 = c635.split('\n');
const h86 = l635.findIndex((l) => /NAMED-BUT-ABSENT[^:]*:\s*\d+/.test(l));
const n86 = h86 >= 0 ? Number(l635[h86].match(/:\s*(\d+)\s*$/)?.[1] ?? NaN) : NaN;
const list86 = [];
for (let i = h86 + 1; i < l635.length; i++) {
  const m = l635[i].match(/^\s+([A-Za-z0-9._-]+\.(?:md|mjs))\s*$/);
  if (m) { list86.push(m[1]); continue; }
  if (l635[i].trim() === '') continue;
  break;
}
line(`unit-635 published NAMED-BUT-ABSENT header count, sliced: ${n86} · members sliced from the same capture: ${list86.length}`);
const sliceOk = Number.isFinite(n86) && list86.length === n86;
line(`slice guard: ${sliceOk ? 'PASS' : 'FAIL — the 86 member list did not slice cleanly; (C) is reported as UNRESOLVED, not guessed'}`);
if (sliceOk) {
  const kebab = members.filter((s) => s.includes('-'));
  line();
  for (const s of kebab) {
    const u = swap(s);
    const inList = list86.includes(`${u}.md`) || list86.includes(`${s}.md`);
    const liveU = existsSync(join(STORE, `${u}.md`));
    const liveS = existsSync(join(STORE, `${s}.md`));
    line(`${s}`);
    line(`   underscore spelling in my published 86: ${inList ? 'YES' : 'no'} · live in the store now: ${u}.md ${liveU ? 'EXISTS' : 'absent'} · ${s}.md ${liveS ? 'EXISTS' : 'absent'}`);
  }
}

line();
line(`run ended ${stamp()} PT`);
writeFileSync(new URL('./captures/posthoc-1.out', import.meta.url), out.join('\n') + '\n');
