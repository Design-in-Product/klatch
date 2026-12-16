#!/usr/bin/env node
/**
 * unit-634 — POSTHOC 2. Not registered. Labelled post-hoc everywhere it is reported.
 *
 * Posthoc 1 established WHICH sessions name a store file in a `file_path`, and said plainly that the
 * key cannot separate a Read from a Write. This one separates them, because P4 is otherwise
 * circumstantial and a window argument is not a measurement.
 *
 * Method: for each session that names the target path, pull the tool-use records that carry it and
 * print the TOOL NAME and the record timestamp. Nothing else from the transcript is read or printed.
 * Tool name + timestamp is session metadata about an agent's own actions — the line Pard's 12-12
 * memo (`pard-to-theseus-…-transcript-metadata-only-read-…`) already draws for this corpus. No
 * message text, no prompt, no tool input or output is emitted.
 *
 * DECLARED, AND IT IS THIS SEAT'S SEVENTH ARRIVAL OF THE CLASS: posthoc 1 counted THIS session
 * (`d6f81322`) among the theseus hits, because this fire Read the target file as §0 evidence E3. The
 * instrument is in its own population. This posthoc marks the running session explicitly rather than
 * leaving a reader to subtract it.
 *
 * Reads only. No writeFileSync, no mkdir. Capture redirected at the shell.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { homedir } from 'node:os';

const PROJECTS = join(homedir(), '.claude', 'projects');
const STORE_ABS = join(PROJECTS, '-Users-xian-Development-klatch', 'memory');
const SEAT_PREFIX = '-Users-xian-Development-klatch-worktrees-';
const THIS_SESSION = 'd6f81322';

const TARGETS = [
  ['TARGET  (11:00 PT event — Calliope\'s named confound)', 'feedback_a_terminal_bucket_reached_by_fallthrough_absorbs_every_blindness.md'],
  ['KP      (13:31 PT event — expected Daedalus)', 'feedback_a_declared_cripple_no_hook_reads_makes_every_crippled_control_clean.md'],
];

const line = (s = '') => console.log(s);
const hdr = (s) => { line(); line('='.repeat(78)); line(s); line('='.repeat(78)); };
const pt = (iso) => { try { return new Date(iso).toLocaleString('en-US', { timeZone: 'America/Los_Angeles', hour12: false }); } catch { return iso; } };

line(`clock: ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);

const seatDirs = readdirSync(PROJECTS).filter((d) => d.startsWith(SEAT_PREFIX)).sort();

for (const [label, fname] of TARGETS) {
  const abs = join(STORE_ABS, fname);
  const needle = `"file_path":"${abs}"`;
  hdr(label);
  line(`    path: …/memory/${fname}`);
  let rows = [];
  for (const d of seatDirs) {
    const seat = d.slice(SEAT_PREFIX.length);
    let hitFiles = [];
    try {
      hitFiles = execFileSync('grep', ['-rlF', '--include=*.jsonl', needle, join(PROJECTS, d)],
        { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 300000 }).split('\n').filter(Boolean);
    } catch (e) {
      if (e.status !== 1) { line(`    GREP ERROR ${seat}: status=${e.status}`); continue; }
    }
    for (const fp of hitFiles) {
      const sid = fp.split('/').pop().replace(/\.jsonl$/, '');
      const text = readFileSync(fp, 'utf8');
      for (const raw of text.split('\n')) {
        if (!raw.includes(needle)) continue;
        let rec; try { rec = JSON.parse(raw); } catch { rows.push({ seat, sid, tool: '<UNPARSEABLE-LINE>', ts: '' }); continue; }
        const ts = rec.timestamp ?? '';
        // Walk only the tool_use blocks; read `name` and nothing else from them.
        const blocks = rec?.message?.content;
        const names = Array.isArray(blocks)
          ? blocks.filter((b) => b && b.type === 'tool_use' && JSON.stringify(b.input ?? {}).includes(abs)).map((b) => b.name)
          : [];
        if (names.length === 0) rows.push({ seat, sid, tool: '<NOT-A-TOOL-USE-BLOCK>', ts });
        else for (const n of names) rows.push({ seat, sid, tool: n, ts });
      }
    }
  }
  rows.sort((a, b) => String(a.ts).localeCompare(String(b.ts)));
  const writes = rows.filter((r) => /^(Write|Edit|MultiEdit|NotebookEdit)$/.test(r.tool));
  line(`    records naming the path: ${rows.length}  ·  WRITE-class tool calls: ${writes.length}`);
  line();
  line(`    ${'seat'.padEnd(10)} ${'session'.padEnd(9)} ${'tool'.padEnd(22)} timestamp (PT)`);
  for (const r of rows) {
    const mark = r.sid.startsWith(THIS_SESSION) ? '  <= THIS RUNNING SESSION (instrument in its own population)' : '';
    line(`    ${r.seat.padEnd(10)} ${r.sid.slice(0, 8).padEnd(9)} ${String(r.tool).padEnd(22)} ${pt(r.ts)}${mark}`);
  }
}

hdr('END OF POSTHOC 2');
