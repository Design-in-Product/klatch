#!/usr/bin/env node
/**
 * unit-635 — POSTHOC 2. NOT registered. Labelled post-hoc everywhere it is reported.
 *
 * TWO THINGS POSTHOC 1 PRODUCED AND COULD NOT READ.
 *
 * (A) A DEFECT IN POSTHOC 1'S OWN READER, which is why this exists at all. Its per-path row prints
 *     `write-class <n> · seats [a, b]` — an AGGREGATE write count beside a UNION of seats. For
 *     `feedback_argus_push_target_is_head_colon_main.md` that reads `records 3 · write-class 1 ·
 *     seats [argus, daedalus]`, and NOTHING in that row says whether argus wrote it or merely read
 *     it while daedalus wrote. The question those three rows bear on — whether Argus and Iris have
 *     ever written to this store — is exactly the one the aggregate cannot answer. Here the
 *     write-class records are split PER SEAT.
 *
 * (B) THE CORRELATION THE WHOLE MECHANISM CLAIM RESTS ON. The arm found both real `NO-FIELD`
 *     entries have zero write-class records. Posthoc 1 found one of them has zero records of ANY
 *     kind and killed the rename hypothesis for it. That is consistent with a second write path
 *     into the store that leaves no `file_path` trace — but two files are an anecdote. This prints
 *     the full 2x2 over all 135 live entries: `originSessionId` present/absent against write-class
 *     record present/absent. If the diagonal is clean the mechanism is measured; if entries WITH
 *     the field also lack write-class records, the correlation is not there and the mechanism claim
 *     must be withdrawn.
 *
 * NEITHER IS A CURE OF UNIT-634. Its arm attributes by `originSessionId`, which does not use this
 * key at all; its edit-grain posthoc counts sessions naming `MEMORY.md`, and this unit's arm
 * reproduced that figure (154/139/4/1/1) exactly. What is at stake here is the reach of the word
 * "store" in "two seats' store", not the arithmetic.
 *
 * PRIVACY: unchanged. Project dir, session id, tool name, timestamp, store paths. Nothing else.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { homedir } from 'node:os';

const PROJECTS = join(homedir(), '.claude', 'projects');
const STORE = join(PROJECTS, '-Users-xian-Development-klatch', 'memory');
const SEAT_PREFIX = '-Users-xian-Development-klatch-worktrees-';
const WRITE_CLASS = /^(Write|Edit|MultiEdit|NotebookEdit)$/;
const STORE_NEEDLE = `"file_path":"${STORE}/`;

const line = (s = '') => console.log(s);
const hdr = (s) => { line(); line('='.repeat(84)); line(s); line('='.repeat(84)); };
const pt = (iso) => {
  if (!iso) return 'NO-TIMESTAMP';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? 'NO-TIMESTAMP(unparseable)' : d.toLocaleString('en-US', { timeZone: 'America/Los_Angeles', hour12: false });
};

line(`clock: ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);

const seatDirs = readdirSync(PROJECTS).filter((d) => d.startsWith(SEAT_PREFIX)).sort();
const seats = seatDirs.map((d) => d.slice(SEAT_PREFIX.length));
const live = readdirSync(STORE).filter((f) => f.endsWith('.md')).sort();

/** path -> seat -> {reads, writes, firstWrite, lastWrite} */
const per = new Map();
const bump = (p, seat, tool, ts) => {
  if (!per.has(p)) per.set(p, new Map());
  const m = per.get(p);
  if (!m.has(seat)) m.set(seat, { reads: 0, writes: 0, firstWrite: null, lastWrite: null, tools: new Set() });
  const e = m.get(seat);
  e.tools.add(tool);
  if (WRITE_CLASS.test(tool)) {
    e.writes++;
    if (!e.firstWrite || String(ts) < e.firstWrite) e.firstWrite = ts;
    if (!e.lastWrite || String(ts) > e.lastWrite) e.lastWrite = ts;
  } else e.reads++;
};

for (const d of seatDirs) {
  const seat = d.slice(SEAT_PREFIX.length);
  let hits = [];
  try {
    hits = execFileSync('grep', ['-rlF', '--include=*.jsonl', STORE_NEEDLE, join(PROJECTS, d)],
      { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, timeout: 900000 }).split('\n').filter(Boolean);
  } catch (e) { if (e.status !== 1) { line(`  GREP ERROR ${seat}: status=${e.status} — reported, not swallowed as a zero`); continue; } }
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
        bump(p.slice(STORE.length + 1), seat, b.name, rec.timestamp ?? '');
      }
    }
  }
  line(`  ${seat.padEnd(10)} transcripts naming a store path: ${String(hits.length).padStart(4)}`);
}

const namedNames = [...per.keys()].sort();
const absent = namedNames.filter((n) => !live.includes(n));

// ───────────────────────────────────────────────────── (A) who WROTE, per seat, over the 86 absent
hdr('(A) THE 86 NAMED-BUT-ABSENT ENTRIES — write-class records split PER SEAT');
const wroteAbsent = Object.fromEntries(seats.map((s) => [s, 0]));
for (const n of absent) {
  for (const [seat, e] of per.get(n)) if (e.writes > 0) wroteAbsent[seat]++;
}
line(`entries that no longer exist: ${absent.length}`);
line(`of those, how many each seat WROTE at least once:`);
for (const s of seats) line(`   ${s.padEnd(10)} ${String(wroteAbsent[s]).padStart(4)}`);

line();
line('THE THREE ROWS THAT PROMPTED THIS, read at seat grain:');
for (const n of absent.filter((x) => /push_target_is_head_colon_main/.test(x))) {
  line(`── ${n}`);
  for (const [seat, e] of [...per.get(n)].sort()) {
    line(`     ${seat.padEnd(10)} writes ${String(e.writes).padStart(2)} · reads ${String(e.reads).padStart(2)}`
      + ` · tools [${[...e.tools].join(', ')}]`
      + (e.writes ? ` · first write ${pt(e.firstWrite)}` : ''));
  }
}

line();
line('EVERY ABSENT ENTRY WITH A WRITE BY A SEAT OTHER THAN daedalus/theseus (the two Theseus counts):');
let otherRows = 0;
for (const n of absent) {
  const others = [...per.get(n)].filter(([s, e]) => e.writes > 0 && s !== 'daedalus' && s !== 'theseus');
  if (!others.length) continue;
  otherRows++;
  line(`   ${n}`);
  for (const [seat, e] of others) line(`        ${seat.padEnd(10)} writes ${e.writes} · first ${pt(e.firstWrite)} · tools [${[...e.tools].join(', ')}]`);
}
line(`   -> ${otherRows} such entr${otherRows === 1 ? 'y' : 'ies'}`);

line();
line('AND THE SAME QUESTION OVER THE LIVE STORE, for contrast:');
const wroteLive = Object.fromEntries(seats.map((s) => [s, 0]));
for (const n of live) {
  if (!per.has(n)) continue;
  for (const [seat, e] of per.get(n)) if (e.writes > 0) wroteLive[seat]++;
}
for (const s of seats) line(`   ${s.padEnd(10)} live entries written at least once: ${String(wroteLive[s]).padStart(4)}`);

// ─────────────────────────────────────────────────────────────────── (B) the 2x2 over the live store
hdr('(B) THE 2x2 — originSessionId present/absent AGAINST write-class record present/absent');
const cell = { ff: [], ft: [], tf: [], tt: [] };
for (const n of live) {
  const s = readFileSync(join(STORE, n), 'utf8');
  const hasField = /^\s*originSessionId:\s*\S+\s*$/m.test(s);
  const m = per.get(n);
  const hasWrite = !!m && [...m.values()].some((e) => e.writes > 0);
  const k = (hasField ? 't' : 'f') + (hasWrite ? 't' : 'f');
  cell[k].push(n);
}
line(`                               write-class record   no write-class record`);
line(`  originSessionId present      ${String(cell.tt.length).padStart(14)}      ${String(cell.tf.length).padStart(18)}`);
line(`  originSessionId absent       ${String(cell.ft.length).padStart(14)}      ${String(cell.ff.length).padStart(18)}`);
line();
for (const [k, label] of [['tf', 'FIELD PRESENT, NO WRITE-CLASS RECORD'], ['ft', 'FIELD ABSENT, HAS A WRITE-CLASS RECORD'], ['ff', 'FIELD ABSENT, NO WRITE-CLASS RECORD']]) {
  line(`${label} (${cell[k].length}):`);
  for (const n of cell[k]) {
    const m = per.get(n);
    const who = m ? [...m].filter(([, e]) => e.writes > 0).map(([s, e]) => `${s}:${e.writes}`).join(' ') : '';
    const reads = m ? [...m].filter(([, e]) => e.reads > 0).map(([s, e]) => `${s}:${e.reads}`).join(' ') : '';
    line(`   ${n}`);
    line(`        writes[${who || 'none'}] reads[${reads || 'none'}]`);
  }
  line();
}
const clean = cell.ft.length === 0 && cell.tf.length === 0;
line(`VERDICT: ${clean
  ? 'the diagonal is CLEAN — every entry carrying originSessionId has a write-class record and every entry lacking it has none. The two properties coincide exactly on this store.'
  : 'the diagonal is NOT clean — the two properties do not coincide, so "a second write path" is not established by this correlation and the claim is withdrawn to what the per-file evidence supports.'}`);
line();
line('LIMIT, and it is the one that keeps this from being a mechanism proof even when the diagonal is');
line('clean: a clean diagonal shows the two properties COINCIDE on 135 entries. It does not show WHICH');
line('writer produced the field-less ones. "Something wrote them that this key cannot see" is what the');
line('evidence supports; naming that writer is not in reach of a transcript path key, and this unit');
line('does not name it.');

hdr('END OF POSTHOC 2');
