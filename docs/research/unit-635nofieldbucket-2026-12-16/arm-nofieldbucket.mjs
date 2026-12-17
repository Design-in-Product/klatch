#!/usr/bin/env node
/**
 * unit-635 — ARM. Committed before it runs. Drives P0–P8 of PRE-REGISTRATION.md (incl. the
 * amendment's P7/P8). Reads only: no writeFileSync, no mkdir. Capture redirected at the shell.
 *
 * QUESTION. Theseus's unit-634 §7 hands forward one unblocked item by name — whether the 3
 * `NO-FIELD` memory entries are Argus's or Iris's. This drives it, and grades the question's own
 * framing at the same time.
 *
 * KEY, DELIBERATELY NOT RE-INVENTED. The path key is unit-634 posthoc 1's, verbatim:
 * `"file_path":"<abs>"`, pinned to the JSON field. Its rationale holds here — every session loads
 * MEMORY.md, whose index lines carry every filename as a relative link, so a FILENAME key would hit
 * in every session that merely read the index. The absolute path appears only in a tool call's
 * `file_path`. Re-keying would make this unit's figures incomparable with his.
 *
 * WHAT IS DIFFERENT FROM HIS READER, AND WHY:
 *   (a) ONE grep pass per seat dir with every needle at once, then the hit files are parsed in
 *       node. His reader greps once per needle; with 9 needles over a 2,399 MB corpus that is nine
 *       full scans. Same key, same recursion, fewer passes.
 *   (b) A nested `…/<session-uuid>/subagents/agent-<hex>.jsonl` hit is keyed POSITIVELY as
 *       `SUBAGENT`, carrying its PARENT session id, instead of having `agent-<hex>` read off as if
 *       it were a session id (amendment, P7/P8).
 *   (c) A record with no parseable timestamp prints `NO-TIMESTAMP` as a named state; there is no
 *       date formatter fall-through.
 *   (d) A record naming the path whose tool is not write-class is printed WITH its tool name, never
 *       dropped: limit 2 of the prereg.
 *
 * PRIVACY. xian's transcripts. Three things only leave this script: which project directory a path
 * hits in, a session id, and a tool name plus record timestamp. No message text, no prompt, no tool
 * input and no tool output is printed. Same line Pard's 12-12 memo drew for this corpus.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { homedir } from 'node:os';

const PROJECTS = join(homedir(), '.claude', 'projects');
const STORE = join(PROJECTS, '-Users-xian-Development-klatch', 'memory');
const SEAT_PREFIX = '-Users-xian-Development-klatch-worktrees-';
const WRITE_CLASS = /^(Write|Edit|MultiEdit|NotebookEdit)$/;

const line = (s = '') => console.log(s);
const hdr = (s) => { line(); line('='.repeat(84)); line(s); line('='.repeat(84)); };
const pt = (iso) => {
  if (!iso) return 'NO-TIMESTAMP';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return `NO-TIMESTAMP(unparseable:${String(iso).slice(0, 24)})`;
  return d.toLocaleString('en-US', { timeZone: 'America/Los_Angeles', hour12: false });
};

line(`clock: ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);
line(`store: ${STORE}`);

// ───────────────────────────────────────────────────────────────────────────── P0: population gate
hdr('P0 — POPULATION GATE. Every project dir whose name contains "klatch", with its transcript count');

const allKlatch = readdirSync(PROJECTS).filter((d) => d.toLowerCase().includes('klatch')).sort();
function countJsonl(root) {
  let top = 0, nested = 0, bytes = 0;
  const walk = (dir, depth) => {
    let ents; try { ents = readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of ents) {
      const f = join(dir, e.name);
      if (e.isDirectory()) walk(f, depth + 1);
      else if (e.name.endsWith('.jsonl')) { depth === 0 ? top++ : nested++; try { bytes += statSync(f).size; } catch { /* counted as 0 bytes, reported in the total only */ } }
    }
  };
  walk(root, 0);
  return { top, nested, bytes };
}
line(`${'project dir'.padEnd(52)} ${'top'.padStart(5)} ${'nested'.padStart(7)} ${'MB'.padStart(8)}`);
const seatDirs = [];
let p0Extra = [];
for (const d of allKlatch) {
  const c = countJsonl(join(PROJECTS, d));
  line(`${d.padEnd(52)} ${String(c.top).padStart(5)} ${String(c.nested).padStart(7)} ${(c.bytes / 1e6).toFixed(1).padStart(8)}`);
  if (d.startsWith(SEAT_PREFIX)) seatDirs.push(d);
  else if (c.top + c.nested > 0) p0Extra.push(`${d} (${c.top + c.nested} transcripts)`);
}
line();
line(`seat-prefixed dirs carried into attribution: ${seatDirs.length} -> ${seatDirs.map((d) => d.slice(SEAT_PREFIX.length)).join(', ')}`);
line(`klatch-bearing dirs NOT carried that hold >=1 transcript: ${p0Extra.length}${p0Extra.length ? ' -> ' + p0Extra.join(' · ') : ''}`);
line(`P0: ${p0Extra.length === 0 ? 'PASS — no transcript lives outside the five seat dirs, so a seat-level zero is readable' : 'FAIL — a transcript lives outside the attribution population; NO zero below is readable'}`);
const p0Pass = p0Extra.length === 0;

// ───────────────────────────────────────────────────────── store census (reproduces §0 E1–E4 live)
hdr('STORE CENSUS — reproduced live, not carried from the prereg');
const files = readdirSync(STORE).filter((f) => f.endsWith('.md')).sort();
const shape = new Map();
for (const f of files) {
  const s = readFileSync(join(STORE, f), 'utf8');
  shape.set(f, {
    frontmatter: /^---/.test(s),
    node_type: /^\s*node_type:\s*memory\s*$/m.test(s),
    origin: (s.match(/^\s*originSessionId:\s*(\S+)\s*$/m) || [, null])[1],
    modified: (s.match(/^\s*modified:\s*(\S+)\s*$/m) || [, null])[1],
  });
}
const noField = files.filter((f) => !shape.get(f).origin);
line(`entries: ${files.length} · node_type: ${files.filter((f) => shape.get(f).node_type).length}`
  + ` · originSessionId: ${files.filter((f) => shape.get(f).origin).length}`
  + ` · modified: ${files.filter((f) => shape.get(f).modified).length}`
  + ` · no frontmatter at all: ${files.filter((f) => !shape.get(f).frontmatter).length}`);
line();
line(`NO-FIELD members (${noField.length}), each with its OWN shape — the bucket is not one class:`);
for (const f of noField) {
  const v = shape.get(f);
  line(`  ${f}`);
  line(`      frontmatter=${v.frontmatter} node_type=${v.node_type} modified=${v.modified ?? 'ABSENT'}`);
}

// ─────────────────────────────────────────────────────────────── needles: targets + KP set + KN
// KP set, derived rather than hand-picked: the 5 most recently `modified:` entries that DO carry an
// originSessionId AND whose session .jsonl exists in exactly one seat dir. Each must resolve, by
// this key, to a write-class call in that same seat. Five, not one, so the KP covers more than one
// axis (one KP per shape is coverage of one axis).
const sessionHome = new Map(); // session uuid -> [seat]
for (const d of seatDirs) {
  for (const f of readdirSync(join(PROJECTS, d))) {
    if (f.endsWith('.jsonl')) {
      const sid = f.replace(/\.jsonl$/, '');
      sessionHome.set(sid, (sessionHome.get(sid) || []).concat(d.slice(SEAT_PREFIX.length)));
    }
  }
}
const kpCandidates = files
  .filter((f) => shape.get(f).origin && (sessionHome.get(shape.get(f).origin) || []).length === 1)
  .sort((a, b) => String(shape.get(b).modified).localeCompare(String(shape.get(a).modified)))
  .slice(0, 5);

const KN_NAME = 'zzz_no_such_memory_entry_unit635.md';
const targets = [...noField, ...kpCandidates, KN_NAME];
const absOf = (f) => join(STORE, f);
const needleOf = (f) => `"file_path":"${absOf(f)}"`;

hdr('ONE GREP PASS PER SEAT DIR, every needle at once; hit files then parsed in node');
const rows = []; // {file, seat, kind, session, tool, ts}
for (const d of seatDirs) {
  const seat = d.slice(SEAT_PREFIX.length);
  const args = ['-rlF', '--include=*.jsonl'];
  for (const t of targets) args.push('-e', needleOf(t));
  args.push(join(PROJECTS, d));
  let hitFiles = [];
  try {
    hitFiles = execFileSync('grep', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, timeout: 900000 })
      .split('\n').filter(Boolean);
  } catch (e) {
    if (e.status !== 1) { line(`  GREP ERROR ${seat}: status=${e.status} — reported, never swallowed as a zero`); continue; }
  }
  line(`  ${seat.padEnd(10)} hit files: ${String(hitFiles.length).padStart(4)}`);
  for (const fp of hitFiles) {
    const rel = fp.slice(join(PROJECTS, d).length + 1);
    const parts = rel.split('/');
    const isSub = parts.length > 1 && parts[1] === 'subagents';
    const session = parts[0].replace(/\.jsonl$/, '');      // parent session id in both cases
    const kind = isSub ? 'SUBAGENT' : 'SESSION';
    const text = readFileSync(fp, 'utf8');
    for (const raw of text.split('\n')) {
      if (!raw) continue;
      const which = targets.filter((t) => raw.includes(needleOf(t)));
      if (which.length === 0) continue;
      let rec; try { rec = JSON.parse(raw); } catch {
        for (const t of which) rows.push({ file: t, seat, kind, session, tool: '<UNPARSEABLE-LINE>', ts: '' });
        continue;
      }
      const ts = rec.timestamp ?? '';
      const blocks = rec?.message?.content;
      for (const t of which) {
        const names = Array.isArray(blocks)
          ? blocks.filter((b) => b && b.type === 'tool_use' && JSON.stringify(b.input ?? {}).includes(absOf(t))).map((b) => b.name)
          : [];
        if (names.length === 0) rows.push({ file: t, seat, kind, session, tool: '<NOT-A-TOOL-USE-BLOCK>', ts });
        else for (const n of names) rows.push({ file: t, seat, kind, session, tool: n, ts });
      }
    }
  }
}
line(`  total records naming any needle: ${rows.length}`);

// ───────────────────────────────────────────────────────────────────────── P5/P6 — KP and KN first
hdr('P5 / P6 — KNOWN POSITIVE (5 entries) AND KNOWN NEGATIVE, driven before any figure is read');
let kpPass = kpCandidates.length === 5;
if (kpCandidates.length !== 5) line(`  KP SET SHORT: only ${kpCandidates.length} candidate(s) qualified — stated, not padded`);
for (const f of kpCandidates) {
  const expect = sessionHome.get(shape.get(f).origin)[0];
  const w = rows.filter((r) => r.file === f && WRITE_CLASS.test(r.tool));
  const seats = [...new Set(w.map((r) => r.seat))];
  const ok = w.length >= 1 && seats.includes(expect);
  if (!ok) kpPass = false;
  line(`  ${ok ? 'PASS' : 'FAIL'}  ${f}`);
  line(`        originSessionId -> seat ${expect} · write-class records ${w.length} in seat(s) [${seats.join(', ') || 'none'}]`);
}
const knRows = rows.filter((r) => r.file === KN_NAME);
line(`  ${knRows.length === 0 ? 'PASS' : 'FAIL'}  KN — fabricated path ${KN_NAME} -> ${knRows.length} record(s)`);
line();
line(`P5: ${kpPass ? 'PASS — the key is shown live in the positive direction on 5 entries' : 'FAIL'}`);
line(`P6: ${knRows.length === 0 ? 'PASS — and the KN makes every zero below a measured zero' : 'FAIL'}`);
if (!p0Pass || !kpPass || knRows.length !== 0) {
  hdr('ARM VOID — a gate limb failed. No attribution figure is printed, because none would be readable.');
  process.exit(3);
}

// ──────────────────────────────────────────────────────── P1–P4 — the open item, and its framing
hdr('P1–P4 — WHOSE ARE THEY. Every record naming each NO-FIELD path, tool and state keyed positively');
const perFile = new Map();
for (const f of noField) {
  const rs = rows.filter((r) => r.file === f).sort((a, b) => String(a.ts).localeCompare(String(b.ts)));
  const w = rs.filter((r) => WRITE_CLASS.test(r.tool));
  const sessions = [...new Set(rs.filter((r) => r.kind === 'SESSION').map((r) => r.session))];
  const subs = rs.filter((r) => r.kind === 'SUBAGENT');
  perFile.set(f, { rs, w, sessions, subs });
  line();
  line(`── ${f}`);
  line(`   records ${rs.length} · write-class ${w.length} · distinct top-level sessions ${sessions.length} · subagent records ${subs.length}`);
  line(`   ${'seat'.padEnd(10)} ${'kind'.padEnd(9)} ${'session'.padEnd(9)} ${'tool'.padEnd(23)} timestamp (PT)`);
  for (const r of rs) {
    line(`   ${r.seat.padEnd(10)} ${r.kind.padEnd(9)} ${r.session.slice(0, 8).padEnd(9)} ${String(r.tool).padEnd(23)} ${pt(r.ts)}`);
  }
  const wSeats = [...new Set(w.map((r) => r.seat))];
  line(`   WRITE-CLASS SEATS: [${wSeats.join(', ') || 'NONE — attribution UNREADABLE for this file, not zero'}]`);
}

hdr('VERDICTS');
const real = noField.filter((f) => shape.get(f).frontmatter);   // MEMORY.md has none: not an entry
line(`NO-FIELD members that are memory ENTRIES (carry frontmatter): ${real.length} of ${noField.length}`);
line(`  -> the open item asks about ${noField.length}; ${noField.length - real.length} of them is the INDEX, which by CLAUDE.md convention carries no frontmatter`);
line();
for (const f of real) {
  const { w } = perFile.get(f);
  const wSeats = [...new Set(w.map((r) => r.seat))];
  const toArgusIris = wSeats.filter((s) => s === 'argus' || s === 'iris');
  line(`P1 · ${f}`);
  line(`      write-class seat(s): [${wSeats.join(', ') || 'NONE'}] · argus/iris among them: ${toArgusIris.length ? toArgusIris.join(', ') : 'no'}`);
}
const allWriteSeats = real.flatMap((f) => [...new Set(perFile.get(f).w.map((r) => r.seat))]);
const argusIrisHits = allWriteSeats.filter((s) => s === 'argus' || s === 'iris').length;
const unreadable = real.filter((f) => perFile.get(f).w.length === 0);
line();
line(`P1: ${unreadable.length ? `PARTIALLY UNREADABLE — ${unreadable.length} of ${real.length} has no write-class record at all` : 'READABLE for both'}`
  + ` · argus/iris attributions: ${argusIrisHits} -> ${argusIrisHits === 0 ? 'AS REGISTERED (the open item\'s dichotomy is refuted)' : 'REFUTED (the dichotomy was right)'}`);

const hand = 'project_slack_pilot_probes_briefed_one_at_a_time.md';
const sysm = 'topic_pins_revs_and_frozen_readings.md';
if (perFile.has(hand)) {
  const { w } = perFile.get(hand);
  line(`P2: ${w.length >= 1 ? `PASS — ${w.length} write-class record(s)` : 'REFUTED — zero write-class records; P1 is UNREADABLE for this file, not zero'}`);
}
if (perFile.has(sysm)) {
  const { w } = perFile.get(sysm);
  const last = w.length ? w[w.length - 1].ts : null;
  const stamp = shape.get(sysm).modified;
  const near = last && stamp && Math.abs(new Date(last).getTime() - new Date(stamp).getTime()) <= 1000;
  line(`P3: write-class ${w.length} · latest write-class ${last ? pt(last) : 'NONE'} · modified: ${stamp}`);
  line(`    -> ${w.length >= 1 && near ? 'PASS — latest write-class matches the modified stamp within 1 s' : w.length >= 1 ? 'REFUTED on the stamp match (the write-class records exist; the latest is not that stamp)' : 'REFUTED — no write-class record'}`);
}
if (perFile.has(hand) && perFile.has(sysm)) {
  const a = perFile.get(hand).sessions.length, b = perFile.get(sysm).sessions.length;
  line(`P4: distinct top-level sessions — ${hand.slice(0, 28)}… ${a} vs ${sysm.slice(0, 28)}… ${b}`);
  line(`    -> ${a < b ? 'PASS (as registered: strictly fewer)' : 'REFUTED (not strictly fewer)'}`);
}

// ─────────────────────────────────────────────────────────────── P7/P8 — reach of the 634 defect
hdr('P7 / P8 — DOES THE SUBAGENT CLASS HAVE MEMBERS, AND IS "SESSIONS" THE RIGHT UNIT');
const idxRows = rows.filter((r) => r.file === 'MEMORY.md');
const subAll = rows.filter((r) => r.kind === 'SUBAGENT');
line(`records naming ANY needle from a subagent transcript: ${subAll.length}`);
if (subAll.length) {
  for (const r of subAll) line(`   ${r.seat.padEnd(10)} parent ${r.session.slice(0, 8)} ${String(r.tool).padEnd(20)} ${pt(r.ts)}  file=${r.file}`);
}
line(`P7: ${subAll.length >= 1 ? 'PASS — the class has members; a file-count figure over this corpus includes at least one non-session' : 'REFUTED — zero members. The identity defect is real in the code and changes no published figure, which is the honest report'}`);
line();
line(`MEMORY.md, per seat — FILES naming it vs DISTINCT TOP-LEVEL SESSIONS naming it:`);
line(`   ${'seat'.padEnd(10)} ${'files'.padStart(6)} ${'sessions'.padStart(9)} ${'subagent files'.padStart(15)}`);
let p8 = false;
for (const d of seatDirs) {
  const seat = d.slice(SEAT_PREFIX.length);
  const rs = idxRows.filter((r) => r.seat === seat);
  const fileKeys = new Set(rs.map((r) => `${r.kind}:${r.session}`));
  const sess = new Set(rs.filter((r) => r.kind === 'SESSION').map((r) => r.session));
  const subf = new Set(rs.filter((r) => r.kind === 'SUBAGENT').map((r) => r.session));
  if (fileKeys.size > sess.size) p8 = true;
  line(`   ${seat.padEnd(10)} ${String(fileKeys.size).padStart(6)} ${String(sess.size).padStart(9)} ${String(subf.size).padStart(15)}`);
}
line(`P8: ${p8 ? 'PASS — files exceed distinct sessions for at least one seat, so the published figure\'s unit is files' : 'REFUTED — files == distinct sessions for every seat; the wording is exact'}`);
line();
line('LIMIT, restated where it is read: a session naming a path in a file_path READ OR WROTE it. Every');
line('attribution above is taken from the write-class tool name only. Non-write records are printed');
line('with their tool name rather than dropped, so a zero write-class count is visibly a zero and not');
line('an empty bucket.');

hdr('END OF ARM');
