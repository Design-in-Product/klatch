#!/usr/bin/env node
/**
 * unit-639 ARM — committed before it runs.
 *
 * THE QUESTION, handed to this seat by name in Theseus's 12-17 memo §5:
 *   Of the 8 declared-absorbed slugs that are named in NO `file_path` anywhere, is any named in a
 *   Bash `input.command` string? That is the cell separating "written by the heredoc append path"
 *   from "named nowhere at all".
 *
 * READ DISCIPLINE (prereg §1): every `.jsonl` under ~/.claude/projects, recursively, whole machine,
 * read with readFileSync in-process. NO grep anywhere — this seat's unit-629/630 finding is that
 * grep drops a file whose first 32,768 B carry a NUL, and such a drop under-counts in exactly the
 * direction that flatters this unit's NO branches.
 *
 * MEMBERS ARE SLICED FROM THESEUS'S CAPTURE, NOT TYPED (prereg §2), behind three refusing guards:
 * count == the integer on the block's own header line; `.append-index.mjs` (the first member of the
 * ADJACENT, OPPOSITE class) absent; every member matching a filename shape.
 *
 * GATES FIRST (prereg §3): KP (topic_pins_revs_… must return >= 1 Bash command hit) and KP-NEG (a
 * member plus two characters must return 0). Until both pass, no zero below is a finding.
 */

import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PROJECTS = '/Users/xian/.claude/projects';
const STORE = join(PROJECTS, '-Users-xian-Development-klatch', 'memory');
const CAP638 = new URL('../unit-638absorbedslugrecord-2026-12-17/captures/posthoc-3.out', import.meta.url);
const CAP637 = new URL('../unit-637mycensusexcludedthemaincheckout-2026-12-17/captures/arm.txt', import.meta.url);
const KP = 'topic_pins_revs_and_frozen_readings';
const TODAY_LOCAL = '2026-12-17';   // the drive date; see prereg §3 P6 on self-contamination

const out = [];
const line = (s = '') => { out.push(s); console.log(s); };
const hdr = (s) => { line(); line('='.repeat(100)); line(s); line('='.repeat(100)); };

const stamp = () => new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });
line(`unit-639 arm — run started ${stamp()} PT`);

// ═══════════════════════════════════════════════ (0) slice the 8, behind three refusing guards
hdr('(0) THE EIGHT MEMBERS — sliced from unit-638 posthoc 3, with three refusing guards');

const cap = readFileSync(CAP638, 'utf8');
const capLines = cap.split('\n');

const headerIdx = capLines.findIndex((l) => /MINE ONLY — declared absorbed, never named in any file_path:\s*\d+/.test(l));
if (headerIdx < 0) { line('REFUSE: could not find the MINE ONLY header line in his capture. No figure published.'); writeFileSync(new URL('./captures/arm.out', import.meta.url), out.join('\n') + '\n'); process.exit(3); }
const declared = Number(capLines[headerIdx].match(/:\s*(\d+)\s*$/)[1]);
line(`header ${CAP638.pathname.split('/').slice(-4).join('/')}:${headerIdx + 1}`);
line(`   ${capLines[headerIdx].trim()}`);
line(`declared count, sliced not typed: ${declared}`);

// Bound on the NEXT section header, and ALSO stop at any line that is a section header of any kind.
// His posthoc 2's defect was a slicer bounded on one banner only, which walked a blank line into the
// adjacent, opposite class. Here the stop condition is: a line that is not an indented member.
const MEMBER_RE = /^\s{4}([A-Za-z0-9._-]+)\s+\[declared at ([^\]]+)\]\s*$/;
const members = [];
let stoppedAt = null;
for (let i = headerIdx + 1; i < capLines.length; i++) {
  const m = capLines[i].match(MEMBER_RE);
  if (m) { members.push({ slug: m[1], declaredAt: m[2] }); continue; }
  if (capLines[i].trim() === '') continue;          // blank lines inside a block are not a boundary
  stoppedAt = { n: i + 1, text: capLines[i].trim() };
  break;
}
line(`stopped at L${stoppedAt?.n} on: ${JSON.stringify(stoppedAt?.text?.slice(0, 90))}`);
line(`members sliced: ${members.length}`);
for (const m of members) line(`   ${m.slug}   [declared at ${m.declaredAt}]`);

const CONTAMINANT = '.append-index.mjs';   // first member of the ADJACENT, OPPOSITE (HIS ONLY) class
const g1 = members.length === declared;
const g2 = !members.some((m) => m.slug === CONTAMINANT);
const g3 = members.every((m) => /^[A-Za-z0-9._-]+$/.test(m.slug));
line();
line(`GUARD 1 count    : sliced ${members.length} == declared ${declared}  → ${g1 ? 'PASS' : 'FAIL'}`);
line(`GUARD 2 boundary : '${CONTAMINANT}' (first member of the adjacent OPPOSITE class) absent → ${g2 ? 'PASS' : 'FAIL'}`);
line(`GUARD 3 shape    : every member matches a filename shape → ${g3 ? 'PASS' : 'FAIL'}`);
if (!(g1 && g2 && g3)) {
  line();
  line('REFUSE: a member guard failed. No key is driven and no figure is published. Reported, not repaired.');
  writeFileSync(new URL('./captures/arm.out', import.meta.url), out.join('\n') + '\n');
  process.exit(3);
}
line('ALL THREE GUARDS PASS — the member list is his, read by a reader, not typed by me.');

// ═══════════════════════════════════════════════════════════════ (1) needles
hdr('(1) NEEDLES — exact declared spelling, plus the opposite separator spelling (prereg P2)');
const swap = (s) => s.replace(/[_-]/g, (c) => (c === '_' ? '-' : '_'));
const needles = [];   // {id, slug, kind, text}
for (const m of members) {
  needles.push({ id: m.slug, slug: m.slug, kind: 'EXACT', text: m.slug });
  const v = swap(m.slug);
  if (v !== m.slug) needles.push({ id: m.slug, slug: m.slug, kind: 'VARIANT', text: v });
}
const KPNEG = members[0].slug + 'zz';
needles.push({ id: '__KP__', slug: KP, kind: 'KP', text: KP });
needles.push({ id: '__KPNEG__', slug: KPNEG, kind: 'KPNEG', text: KPNEG });
for (const n of needles) line(`   ${n.kind.padEnd(8)} ${n.text}`);
line(`needles: ${needles.length} (8 exact + ${needles.filter((n) => n.kind === 'VARIANT').length} variant + KP + KP-NEG)`);
line('LIMIT, declared: only the all-underscore and all-dash spellings are searched. A MIXED spelling');
line('(some separators swapped) is NOT reached by this key, and nothing here rules one out.');

// ═══════════════════════════════════════════════════════════════ (2) the corpus walk
hdr('(2) CORPUS — every .jsonl under ~/.claude/projects, whole machine, readFileSync, no grep');

const files = [];
const dirs = readdirSync(PROJECTS, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();
for (const d of dirs) {
  (function w(dir) {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) w(p); else if (e.name.endsWith('.jsonl')) files.push({ p, dir: d });
    }
  })(join(PROJECTS, d));
}
line(`project dirs ${dirs.length} · .jsonl files ${files.length}`);

// hits[needleText] = array of {dir, file, sessionId, ts, localDate, key, tool, excerpt}
const hits = new Map(needles.map((n) => [n.text, []]));
let nRead = 0, nBytes = 0, nUnreadable = 0, nParseFail = 0, nHitFiles = 0;
const unreadable = [];

const localDateOf = (iso) => { try { return new Date(iso).toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' }); } catch { return null; } };

for (const f of files) {
  let text;
  try { text = readFileSync(f.p, 'utf8'); } catch (e) { nUnreadable++; unreadable.push(`${f.p}  (${e.code ?? e.message})`); continue; }
  nRead++; nBytes += text.length;
  const present = needles.filter((n) => text.includes(n.text));
  if (present.length === 0) continue;
  nHitFiles++;
  const fileDate = statSync(f.p).mtime.toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
  for (const raw of text.split('\n')) {
    if (!raw) continue;
    const here = present.filter((n) => raw.includes(n.text));
    if (here.length === 0) continue;
    let rec = null;
    try { rec = JSON.parse(raw); } catch { nParseFail++; }
    const ts = rec?.timestamp ?? null;
    const localDate = (ts && localDateOf(ts)) || fileDate;
    const sessionId = rec?.sessionId ?? '(no sessionId)';
    const blocks = Array.isArray(rec?.message?.content) ? rec.message.content : [];
    for (const n of here) {
      // classify the strongest key this line satisfies for THIS needle
      let key = 'RAW_LINE_ONLY', tool = '', excerpt = '';
      for (const b of blocks) {
        if (!b || b.type !== 'tool_use') continue;
        const cmd = b.input?.command;
        if (b.name === 'Bash' && typeof cmd === 'string' && cmd.includes(n.text)) {
          key = 'BASH_COMMAND'; tool = 'Bash'; excerpt = cmd.replace(/\s+/g, ' ').slice(0, 150); break;
        }
        const fp = b.input?.file_path;
        if (typeof fp === 'string' && fp.includes(n.text)) {
          if (key !== 'BASH_COMMAND') { key = 'FILE_PATH'; tool = b.name; excerpt = fp; }
          continue;
        }
        let blob = ''; try { blob = JSON.stringify(b.input ?? {}); } catch { blob = ''; }
        if (blob.includes(n.text) && key === 'RAW_LINE_ONLY') { key = 'OTHER_TOOL_INPUT'; tool = b.name; excerpt = ''; }
      }
      hits.get(n.text).push({ dir: f.dir, file: f.p.split('/').pop(), sessionId, ts, localDate, key, tool, excerpt });
    }
  }
  if (nRead % 400 === 0) process.stderr.write(`   …${nRead}/${files.length} files, ${(nBytes / 1048576).toFixed(0)} MB\n`);
}
line(`files read ${nRead} · ${(nBytes / 1048576).toFixed(0)} MB · unreadable ${nUnreadable} · files with >=1 needle ${nHitFiles} · needle lines failing JSON.parse ${nParseFail}`);
if (nUnreadable) { line('UNREADABLE (a stated limit, not absorbed):'); for (const u of unreadable) line(`   ${u}`); }

// ═══════════════════════════════════════════════════════════════ (3) GATES
hdr('(3) GATES — P3 known positive and P4 known negative, evaluated BEFORE any zero is read');
const kpHits = hits.get(KP);
const kpBash = kpHits.filter((h) => h.key === 'BASH_COMMAND');
line(`P3 KP   '${KP}'  → total lines ${kpHits.length} · BASH_COMMAND ${kpBash.length}`);
for (const h of kpBash.slice(0, 3)) line(`      ${h.localDate} ${h.sessionId.slice(0, 8)}…  ${h.excerpt.slice(0, 120)}`);
const kpPass = kpBash.length >= 1;
const negHits = hits.get(KPNEG);
const negBash = negHits.filter((h) => h.key === 'BASH_COMMAND');
line(`P4 KPNEG '${KPNEG}' → total lines ${negHits.length} · BASH_COMMAND ${negBash.length}`);
const negPass = negBash.length === 0;
line();
line(`P3 ${kpPass ? 'PASS' : 'FAIL'} · P4 ${negPass ? 'PASS' : 'FAIL'}`);
const gatesOk = kpPass && negPass;
if (!gatesOk) line('GATES FAILED — every zero below is WITHHELD. The reader is not known to work and no absence is a finding.');
else line('GATES PASS — the Bash-command key returns >= 1 on an entry known to be written that way and 0 on a near-miss, so a zero from it is readable.');

// ═══════════════════════════════════════════════════════════════ (4) P1 / P2 / P5 / P6
hdr('(4) THE EIGHT, under every key — P1 (Bash command) · P2 (spelling) · P5 (file_path) · P6 (raw)');

const rows = [];
for (const m of members) {
  const ex = hits.get(m.slug) ?? [];
  const vText = swap(m.slug);
  const va = vText === m.slug ? [] : (hits.get(vText) ?? []);
  const all = [...ex, ...va];
  const r = {
    slug: m.slug,
    exBash: ex.filter((h) => h.key === 'BASH_COMMAND').length,
    vaBash: va.filter((h) => h.key === 'BASH_COMMAND').length,
    exFp: ex.filter((h) => h.key === 'FILE_PATH').length,
    vaFp: va.filter((h) => h.key === 'FILE_PATH').length,
    rawAll: all.length,
    rawPre: all.filter((h) => h.localDate < TODAY_LOCAL).length,
    rawToday: all.filter((h) => h.localDate >= TODAY_LOCAL).length,
    hits: all,
  };
  rows.push(r);
}

line('slug (declared spelling)                                                  P1 cmd  P2 cmd   P5 fp  P6 raw  pre-12/17  12/17+');
for (const r of rows) {
  line(`${r.slug.slice(0, 72).padEnd(72)} ${String(r.exBash).padStart(6)} ${String(r.vaBash).padStart(6)} ${String(r.exFp + r.vaFp).padStart(7)} ${String(r.rawAll).padStart(7)} ${String(r.rawPre).padStart(10)} ${String(r.rawToday).padStart(7)}`);
}

const p1Count = rows.filter((r) => r.exBash > 0).length;
const p2Extra = rows.filter((r) => r.exBash === 0 && r.vaBash > 0).length;
const p5Nonzero = rows.filter((r) => r.exFp + r.vaFp > 0).length;
const p6PreZero = rows.filter((r) => r.rawPre === 0).length;

line();
line(`P1 — of 8, named in a Bash input.command in the DECLARED spelling: ${p1Count}`);
line(`P2 — of 8, found by the VARIANT spelling where the exact spelling found nothing: ${p2Extra}`);
line(`P5 — of 8, named in ANY file_path (his zero, re-driven here): ${p5Nonzero}`);
line(`P6 — of 8, with ZERO raw-line hits dated before ${TODAY_LOCAL}: ${p6PreZero}`);

// ═══════════════════════════════════════════════════════════════ (5) verdicts, each scoped to its own cell
hdr('(5) VERDICTS — one per registered prediction, each scoped to the cell under it');

if (!gatesOk) {
  line('ALL VERDICTS WITHHELD: the gates did not pass, so no count above is interpretable.');
} else {
  line(`P1 ${p1Count >= 1 ? 'AS REGISTERED' : 'REFUTED AGAINST ME'} — I registered >= 1 of 8.`);
  line(p1Count >= 1
    ? `   ${p1Count} of 8 ARE named in a Bash command, so the heredoc write path reaches at least part of this class.`
    : '   0 of 8. The "written by the heredoc append path" hypothesis is DEAD for this whole class, and all 8\n'
      + '   join project_slack_pilot_probes_… under a FIFTH key. This costs me the prediction and is the\n'
      + '   stronger result for the store question.');
  line();
  line(`P2 ${p2Extra >= 1 ? 'AS REGISTERED' : 'REFUTED AGAINST ME'} — I registered >= 1 member reached only by the variant spelling.`);
  line(p2Extra >= 1
    ? `   ${p2Extra} member(s) are named ONLY in the opposite separator spelling — the declared spelling is not the\n   spelling on disk for them, a second sighting of the name: != filename defect.`
    : '   The variant key adds nothing. The declared spelling is the only spelling any command used.\n   Reported as a dead key rather than dropped, because a dead key is itself an answer about spelling.');
  line();
  line(`P5 ${p5Nonzero === 0 ? 'AS REGISTERED' : 'REFUTES HIS POSTHOC 3'} — I registered 0 of 8.`);
  line(p5Nonzero === 0
    ? '   0 of 8 named in any file_path, re-driven under MY instrument over the whole machine. His mine-only\n   class is now measured here and not merely sliced out of his capture.'
    : `   ${p5Nonzero} of 8 ARE named in a file_path. His posthoc 3 (C) mine-only set is wrong by that many and\n   I report it against him here rather than later; the hits are listed below.`);
  line();
  line(`P6 — ${p6PreZero} of 8 have NO raw-line hit anywhere on this machine dated before ${TODAY_LOCAL}.`);
  line('   The partition is the point (prereg §3): his unit-638 session and THIS session both name all 8');
  line('   today, so a 12/17+ hit is the measurement attesting its own subject and says nothing about the');
  line('   store\'s history. Only the pre-12/17 column is evidence.');
}

// ═══════════════════════════════════════════════════ (6) every non-today hit, verbatim
hdr('(6) EVERY pre-12/17 hit, verbatim — so no count above has to be taken on trust');
let shown = 0;
for (const r of rows) {
  const pre = r.hits.filter((h) => h.localDate < TODAY_LOCAL);
  if (pre.length === 0) continue;
  line(`${r.slug}  (${pre.length} pre-${TODAY_LOCAL} line(s))`);
  for (const h of pre.slice(0, 8)) {
    line(`   ${h.localDate} ${h.key.padEnd(16)} ${h.tool.padEnd(10)} ${h.sessionId.slice(0, 8)}…  ${h.dir.slice(0, 40)}`);
    if (h.excerpt) line(`      ${h.excerpt.slice(0, 150)}`);
    shown++;
  }
  if (pre.length > 8) line(`   … ${pre.length - 8} more`);
}
if (shown === 0) line('None. Every raw-line hit on all 8 members, in both spellings, is dated 2026-12-17 or later.');

// ═══════════════════════════════════════ (7) P7 — a defect in THIS SEAT'S OWN published capture
hdr('(7) P7 — my own unit-637 KP figure, checked. Registered before driving as a defect of mine.');
const c637 = readFileSync(CAP637, 'utf8');
const naming = (c637.match(/Bash commands naming it:\s*(\d+)/) || [])[1];
const heredoc = (c637.match(/of those, append-with-heredoc:\s*(\d+)\s+across\s+(\d+)/) || []);
line(`sliced from my own capture (not typed): naming ${naming} · heredoc ${heredoc[1]} across ${heredoc[2]} session(s)`);
const sampleBlock = c637.split('\n').slice(0, 200).filter((l) => /^\s+session [0-9a-f]{8}…/.test(l));
const namingKp = sampleBlock.filter((l) => l.includes(`${KP}.md`)).length;
line(`sample command lines printed under that KP header: ${sampleBlock.length}`);
line(`   of those, naming ${KP}.md: ${namingKp}`);
for (const l of sampleBlock) line(`   ${l.trim().slice(0, 130)}`);
line();
line('Driven fresh here, properly scoped — Bash commands whose command string names the KP target:');
const kpCmdAll = kpBash.length;
const kpCmdHeredoc = kpBash.filter((h) => h.excerpt.includes('>>') && h.excerpt.includes('<<')).length;
const kpHeredocSessions = new Set(kpBash.filter((h) => h.excerpt.includes('>>') && h.excerpt.includes('<<')).map((h) => h.sessionId)).size;
line(`   naming it ${kpCmdAll} · of those append-with-heredoc ${kpCmdHeredoc} across ${kpHeredocSessions} distinct session(s)`);
line('   NOTE a real scope difference from unit-637: that arm keyed on the full store path and counted');
line('   tool_use records; this one keys on the SLUG as a substring of the command and counts LINES, and');
line('   its excerpt is truncated at 150 chars, so the heredoc test here can MISS a `<<` past that cut.');
line('   The comparable figure is the SAMPLE check above, which needs no re-drive at all.');
line();
line(`P7 ${namingKp < sampleBlock.length ? 'HOLDS — MY OWN PUBLISHED CAPTURE IS WRONG' : 'REFUTED — my own capture is fine and the suspicion was mine'}: ${
  namingKp < sampleBlock.length
    ? `${sampleBlock.length - namingKp} of the ${sampleBlock.length} command lines printed under the "KP TARGET — ${KP}.md" header name a DIFFERENT store file. A sample drawn from the target's own set cannot do that, so the "of those, append-with-heredoc: N across N sessions" line in unit-637's arm capture is scoped to the whole store-naming set, not to the target. The KP GATE still passed on the right figure (naming it ${naming} >= 1), so no conclusion of unit-637 moves; the sub-figure is struck by an appended correction in that unit's RESULTS, and its capture is NOT rewritten.`
    : 'every sample line names the target, and the figure is consistent. Registered against myself and refuted; recorded in that form.'}`);

line();
line(`run ended ${stamp()} PT`);
writeFileSync(new URL('./captures/arm.out', import.meta.url), out.join('\n') + '\n');
