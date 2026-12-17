#!/usr/bin/env node
/**
 * unit-635 — POSTHOC 1. NOT registered in the PRE-REGISTRATION or its amendment. Labelled post-hoc
 * everywhere it is reported.
 *
 * WHY IT EXISTS. The arm refuted P2, P3 and P4 the same way: **two live store entries have zero
 * write-class records, and one of them has zero records of ANY kind** — no transcript in 2,399 MB
 * names `…/memory/topic_pins_revs_and_frozen_readings.md` in a `file_path` at all, though the file
 * exists, carries `node_type: memory`, and carries `modified: 2026-11-15T21:23:43.709Z`. The arm
 * therefore could not say whose either file is, and said so. Two anecdotes are not a population, so
 * this turns the shape into a census and tests the two mechanisms that could produce it.
 *
 * WHAT IT DRIVES — each stated with what would refute it.
 *   Q1  ORPHAN-PATH CENSUS, both directions. Every distinct absolute path under the store directory
 *       named in any transcript `file_path`, diffed against the live directory listing.
 *         · named-but-absent  => an entry that was renamed or deleted; the trace survives the file.
 *         · present-but-never-named => an entry no agent tool call ever addressed by path. The arm
 *           found 2; this says whether 2 is the count or just the two it happened to look at.
 *   Q2  RENAME HYPOTHESIS. For each present-but-never-named file, search `file_path` values for the
 *       same BASENAME under any directory. A hit means the entry was addressed under a different
 *       path (a rename, or a write from a differently-keyed project dir) and the full-path key in
 *       both this arm and unit-634's posthocs missed it for that reason. Zero hits across the
 *       corpus kills the rename hypothesis for that file.
 *   Q3  SECOND-STORE CHECK, driven rather than inherited. Does any of the five worktree-keyed
 *       project dirs contain a `memory/` subdirectory? Theseus reports none does and this seat
 *       reported the same mechanism from the other side; neither of us has driven it in the same
 *       command that prints it.
 *   Q4  AGE CORRELATION. Are the `originSessionId`-less entries old? Printed as the `modified`
 *       stamp of every entry lacking the field against the store's own min/median/max, so "created
 *       before the field was stamped" is visible as a date rather than asserted.
 *
 * The basename key of Q2 is deliberately NOT applied to the whole store: every session loads
 * MEMORY.md, whose index lines carry every filename, so a bare-filename key over the store would
 * hit in every session that merely read the index. Pinning it inside `"file_path":"…"` is what
 * keeps it readable, and it is still only run for files whose full-path count is already zero.
 *
 * PRIVACY: unchanged from the arm. Project directory, session id, tool name, record timestamp and
 * file PATHS under the memory store. No message text, no prompt, no tool input or output.
 */

import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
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
  return Number.isNaN(d.getTime()) ? `NO-TIMESTAMP(unparseable)` : d.toLocaleString('en-US', { timeZone: 'America/Los_Angeles', hour12: false });
};

line(`clock: ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);
const seatDirs = readdirSync(PROJECTS).filter((d) => d.startsWith(SEAT_PREFIX)).sort();
const live = readdirSync(STORE).filter((f) => f.endsWith('.md')).sort();
line(`seat dirs ${seatDirs.length} · live store entries ${live.length}`);

// ───────────────────────────────────────────────────────────────────────────────────── Q1 census
hdr('Q1 — ORPHAN-PATH CENSUS. Every store path named in a file_path, diffed against the live dir');

const STORE_NEEDLE = `"file_path":"${STORE}/`;
const named = new Map();   // absolute path -> {records, writes, seats:Set}
for (const d of seatDirs) {
  const seat = d.slice(SEAT_PREFIX.length);
  let hits = [];
  try {
    hits = execFileSync('grep', ['-rlF', '--include=*.jsonl', STORE_NEEDLE, join(PROJECTS, d)],
      { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, timeout: 900000 }).split('\n').filter(Boolean);
  } catch (e) { if (e.status !== 1) { line(`  GREP ERROR ${seat}: status=${e.status} — reported, not swallowed`); continue; } }
  for (const fp of hits) {
    const text = readFileSync(fp, 'utf8');
    for (const raw of text.split('\n')) {
      if (!raw.includes(STORE_NEEDLE)) continue;
      let rec; try { rec = JSON.parse(raw); } catch { continue; }
      const blocks = rec?.message?.content;
      if (!Array.isArray(blocks)) continue;
      for (const b of blocks) {
        if (!b || b.type !== 'tool_use') continue;
        const p = b.input?.file_path;
        if (typeof p !== 'string' || !p.startsWith(STORE + '/')) continue;
        if (!named.has(p)) named.set(p, { records: 0, writes: 0, seats: new Set() });
        const e = named.get(p);
        e.records++; e.seats.add(seat);
        if (WRITE_CLASS.test(b.name)) e.writes++;
      }
    }
  }
  line(`  ${seat.padEnd(10)} transcripts naming a store path: ${String(hits.length).padStart(4)}`);
}

const namedNames = [...named.keys()].map((p) => p.slice(STORE.length + 1)).sort();
const absent = namedNames.filter((n) => !live.includes(n));
const neverNamed = live.filter((n) => !namedNames.includes(n));
line();
line(`distinct store paths named in a file_path: ${namedNames.length}`);
line(`live entries: ${live.length}`);
line();
line(`NAMED-BUT-ABSENT (trace survives the file — renamed or deleted): ${absent.length}`);
for (const n of absent) {
  const e = named.get(join(STORE, n));
  line(`   ${n}`);
  line(`        records ${e.records} · write-class ${e.writes} · seats [${[...e.seats].join(', ')}]`);
}
line();
line(`PRESENT-BUT-NEVER-NAMED (the file exists; no tool call ever addressed its path): ${neverNamed.length}`);
for (const n of neverNamed) {
  const s = readFileSync(join(STORE, n), 'utf8');
  const origin = (s.match(/^\s*originSessionId:\s*(\S+)\s*$/m) || [, null])[1];
  const mod = (s.match(/^\s*modified:\s*(\S+)\s*$/m) || [, null])[1];
  line(`   ${n}`);
  line(`        originSessionId=${origin ?? 'ABSENT'} · modified=${mod ?? 'ABSENT'} · bytes=${statSync(join(STORE, n)).size}`);
}
line();
line(`Q1 verdict: the arm found 2 present-but-never-named by looking at 2 files; the census says the`);
line(`            count over the whole store is ${neverNamed.length}.`);

// ──────────────────────────────────────────────────────────────────────── Q2 rename hypothesis
hdr('Q2 — RENAME HYPOTHESIS. Same BASENAME under ANY directory, pinned inside a file_path value');
if (neverNamed.length === 0) line('  No member to test. Q2 is NOT APPLICABLE, not passed.');
for (const n of neverNamed) {
  const needle = `/${n}"`;                       // a path ENDING in this basename, inside the JSON value
  line(`── ${n}`);
  let total = 0;
  const seen = new Map();
  for (const d of seatDirs) {
    const seat = d.slice(SEAT_PREFIX.length);
    let hits = [];
    try {
      hits = execFileSync('grep', ['-rlF', '--include=*.jsonl', `"file_path":"`, join(PROJECTS, d)],
        { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, timeout: 900000 }).split('\n').filter(Boolean);
    } catch (e) { if (e.status !== 1) { line(`    GREP ERROR ${seat}: status=${e.status}`); continue; } }
    for (const fp of hits) {
      const text = readFileSync(fp, 'utf8');
      if (!text.includes(needle)) continue;      // cheap reject before the per-line parse
      for (const raw of text.split('\n')) {
        if (!raw.includes(needle)) continue;
        let rec; try { rec = JSON.parse(raw); } catch { continue; }
        const blocks = rec?.message?.content;
        if (!Array.isArray(blocks)) continue;
        for (const b of blocks) {
          if (!b || b.type !== 'tool_use') continue;
          const p = b.input?.file_path;
          if (typeof p !== 'string' || !p.endsWith('/' + n)) continue;
          total++;
          const k = `${seat} ${b.name} ${p}`;
          seen.set(k, (seen.get(k) || 0) + 1);
          if (seen.get(k) === 1) line(`    HIT  ${seat.padEnd(10)} ${String(b.name).padEnd(10)} ${p}  @ ${pt(rec.timestamp)}`);
        }
      }
    }
  }
  line(`    basename hits across the corpus: ${total} -> ${total === 0
    ? 'RENAME HYPOTHESIS KILLED for this file: no path with this basename was ever addressed, anywhere'
    : 'the entry WAS addressed under another path; the full-path key missed it for that reason'}`);
}

// ────────────────────────────────────────────────────────────────────────── Q3 second-store check
hdr('Q3 — does any worktree-keyed project dir hold a memory/ of its own? Driven, not inherited');
for (const d of [...seatDirs, '-Users-xian-Development-klatch']) {
  const p = join(PROJECTS, d, 'memory');
  const has = existsSync(p);
  const count = has ? readdirSync(p).filter((f) => f.endsWith('.md')).length : 0;
  line(`  ${d.padEnd(52)} memory/ ${has ? `PRESENT (${count} entries)` : 'absent'}`);
}

// ──────────────────────────────────────────────────────────────────────────── Q4 age correlation
hdr('Q4 — are the field-less entries old? Dates printed, not asserted');
const mods = [];
const fieldless = [];
for (const n of live) {
  const s = readFileSync(join(STORE, n), 'utf8');
  const origin = (s.match(/^\s*originSessionId:\s*(\S+)\s*$/m) || [, null])[1];
  const mod = (s.match(/^\s*modified:\s*(\S+)\s*$/m) || [, null])[1];
  if (mod) mods.push(mod);
  if (!origin) fieldless.push([n, mod]);
}
mods.sort();
line(`store \`modified\` stamps: ${mods.length} present · min ${mods[0]} · median ${mods[Math.floor(mods.length / 2)]} · max ${mods[mods.length - 1]}`);
line();
for (const [n, mod] of fieldless) {
  const rank = mod ? mods.indexOf(mod) + 1 : null;
  line(`  ${n}`);
  line(`      modified=${mod ?? 'ABSENT'}${rank ? `  (oldest-first rank ${rank} of ${mods.length})` : ''}`);
}
line();
line('NOTE: `modified` is the LAST modification, not the creation date, so a low rank is evidence that');
line('the entry has not been touched since — not that it was created then. Stated because the opposite');
line('reading is the easy one.');

hdr('END OF POSTHOC 1');
