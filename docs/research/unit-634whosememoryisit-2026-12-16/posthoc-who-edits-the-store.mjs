#!/usr/bin/env node
/**
 * unit-634 — POSTHOC 1. Not registered in the PREREG; labelled post-hoc everywhere it is reported.
 *
 * The arm attributes a memory entry to the session that CREATED it (`originSessionId`). The store
 * records no editor, which is why P4 was registered as circumstantial. This posthoc goes one grain
 * finer: it resolves EDITS, by finding the tool calls in each seat's own session transcripts that
 * name a store file by its ABSOLUTE path.
 *
 * WHY THE ABSOLUTE PATH AND NOT THE FILENAME. Every session loads MEMORY.md, whose 134 index lines
 * carry every filename as a relative markdown link. A filename key would therefore hit in every
 * session that merely READ the index — a false-positive class covering the whole corpus. The
 * absolute path `…/projects/-Users-xian-Development-klatch/memory/<file>` appears only in a tool
 * call's `file_path`. The key is `"file_path":"<abs>"`, pinned to the JSON field.
 *
 * KNOWN POSITIVE / KNOWN NEGATIVE, both driven before any count is read:
 *   KP  the 13:31 PT pair (MEMORY.md + one entry) must resolve to Daedalus, whose 12-16 fire
 *       committed 106a1729…7a3d4106 between 13:29 and 13:31. If it resolves to nobody, the key is
 *       dead and every zero below is unreadable.
 *   KN  a fabricated filename in the same directory must resolve to ZERO sessions.
 *
 * PRIVACY: xian's transcripts. This reads them to extract three things only — which project
 * directory a file hits in, the session id, and nothing else. No message text, no line content and
 * no byte of a transcript is printed. Counts and seat names only.
 *
 * Reads only. No writeFileSync, no mkdir. Capture redirected at the shell.
 */

import { readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { homedir } from 'node:os';

const PROJECTS = join(homedir(), '.claude', 'projects');
const STORE_ABS = join(PROJECTS, '-Users-xian-Development-klatch', 'memory');
const SEAT_PREFIX = '-Users-xian-Development-klatch-worktrees-';
const seatDirs = readdirSync(PROJECTS).filter((d) => d.startsWith(SEAT_PREFIX)).sort();

const line = (s = '') => console.log(s);
const hdr = (s) => { line(); line('='.repeat(78)); line(s); line('='.repeat(78)); };

line(`clock: ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);
line(`seat project dirs: ${seatDirs.length}`);

/** Sessions, per seat dir, whose bytes contain `"file_path":"<abs>"`. Returns {seat: [sessionId]}. */
function sessionsNaming(absPath) {
  const needle = `"file_path":"${absPath}"`;
  const out = {};
  for (const d of seatDirs) {
    const seat = d.slice(SEAT_PREFIX.length);
    let hits = [];
    try {
      const res = execFileSync('grep', ['-rlF', '--include=*.jsonl', needle, join(PROJECTS, d)],
        { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 300000 });
      hits = res.split('\n').filter(Boolean).map((p) => p.split('/').pop().replace(/\.jsonl$/, ''));
    } catch (e) {
      // grep exits 1 on no match. Any other status is reported, never swallowed as a zero.
      if (e.status !== 1) { line(`    GREP ERROR in ${seat}: status=${e.status} ${e.message.slice(0, 120)}`); hits = ['<ERROR>']; }
    }
    out[seat] = hits;
  }
  return out;
}

const report = (label, absPath) => {
  const r = sessionsNaming(absPath);
  const total = Object.values(r).reduce((a, v) => a + v.length, 0);
  line(`${label}`);
  line(`    path: …/memory/${absPath.split('/').pop()}`);
  for (const [seat, ids] of Object.entries(r)) {
    line(`    ${seat.padEnd(10)} ${String(ids.length).padStart(3)} session(s)${ids.length ? '  ' + ids.map((i) => i.slice(0, 8)).join(' ') : ''}`);
  }
  line(`    TOTAL sessions naming it in a file_path: ${total}`);
  return r;
};

hdr('KP / KN — driven before any figure below is read');
const kpIdx = report('KP-a — MEMORY.md (index; the 13:31 PT write)', join(STORE_ABS, 'MEMORY.md'));
const kpEnt = report('KP-b — the other 13:31 PT file', join(STORE_ABS, 'feedback_a_declared_cripple_no_hook_reads_makes_every_crippled_control_clean.md'));
const kn = report('KN — fabricated filename, must be ZERO', join(STORE_ABS, 'zzz_no_such_memory_entry_unit634.md'));

const knTotal = Object.values(kn).reduce((a, v) => a + v.length, 0);
const kpOk = (kpIdx.daedalus?.length ?? 0) >= 1 && (kpEnt.daedalus?.length ?? 0) >= 1;
line();
line(`KP: 13:31 pair resolves to daedalus -> ${kpOk ? 'PASS' : 'FAIL'}`);
line(`KN: fabricated path resolves to ${knTotal} sessions -> ${knTotal === 0 ? 'PASS' : 'FAIL'}`);
if (!kpOk || knTotal !== 0) {
  line('POSTHOC VOID — the edit-grain key is not shown live in both directions. No figure printed.');
  process.exit(3);
}

hdr('P4 AT EDIT GRAIN — who touched the 11:00 PT file');
report('TARGET — the entry Calliope names as this seat\'s open-prompt confound',
  join(STORE_ABS, 'feedback_a_terminal_bucket_reached_by_fallthrough_absorbs_every_blindness.md'));
line();
line('NOTE: a session naming a path in a file_path is a session that READ OR WROTE it — the key cannot');
line('separate Read from Write. It is an UPPER BOUND on editors and a lower bound on nothing.');

hdr('END OF POSTHOC 1');
