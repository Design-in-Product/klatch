#!/usr/bin/env node
/**
 * unit-718 POST-HOC — written AFTER the arm's capture, and labelled post-hoc in RESULTS. No prediction
 * in PREREG.md is keyed on it and none is regraded by it.
 *
 * Why: the arm measured that 92.08% of real records make unit-716's session loop THROW. A rate over
 * records does not say WHEN the run dies, and unit-716's loop has no try/catch at all
 * (`arm-k-direction.mjs:106-113`) — so the first throwing record ends the whole run. This asks the one
 * thing that turns the rate into a consequence: on how many files does the reader throw on the FIRST
 * record, i.e. before reading anything?
 *
 * Reads the first non-blank line of each file only. Publishes counts and bucket labels, nothing else.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.join(os.homedir(), '.claude', 'projects');
const W = 12;
const words = (t) => t.toLowerCase().replace(/[^a-z0-9\s]+/g, ' ').split(/\s+/).filter(Boolean);
function* shingles(text) {
  const w = words(text);
  for (let i = 0; i + W <= w.length; i++) yield w.slice(i, i + W).join(' ');
}
function reader716(o) {
  try {
    for (const b of o.message.content) { const g = shingles(b.text).next(); if (!g.done) void g.value; }
    return 'OK';
  } catch (e) { return `THREW:${e && e.constructor ? e.constructor.name : 'unknown'}`; }
}

const files = [];
(function walk(dir) {
  let ents; try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of ents) {
    const q = path.join(dir, e.name);
    if (e.isDirectory()) walk(q); else if (e.name.endsWith('.jsonl')) files.push(q);
  }
})(ROOT);
files.sort();

let diesOnFirst = 0, survivesFirst = 0, empty = 0, unreadable = 0;
let diesWithin10 = 0, survives10 = 0;
for (const f of files) {
  let fd, buf;
  try { fd = fs.openSync(f, 'r'); buf = Buffer.alloc(1 << 20); const n = fs.readSync(fd, buf, 0, buf.length, 0); fs.closeSync(fd); buf = buf.subarray(0, n); }
  catch { unreadable++; continue; }
  const lines = buf.toString('utf8').split('\n').filter((l) => l.trim());
  if (!lines.length) { empty++; continue; }
  let first = null, firstTen = [];
  for (const l of lines.slice(0, 11)) { try { firstTen.push(JSON.parse(l)); } catch { /* truncated tail of the 1 MiB window */ } }
  if (!firstTen.length) { empty++; continue; }
  first = firstTen[0];
  if (reader716(first).startsWith('THREW:')) diesOnFirst++; else survivesFirst++;
  if (firstTen.slice(0, 10).some((o) => reader716(o).startsWith('THREW:'))) diesWithin10++; else survives10++;
}

console.log(`unit-718 POST-HOC — where unit-716's reader dies · ${new Date().toISOString()}`);
console.log(`  files: ${files.length} · unreadable: ${unreadable} · no parseable record in the first 1 MiB: ${empty}`);
console.log(`  THROWS on the FIRST record:        ${diesOnFirst}`);
console.log(`  survives the first record:         ${survivesFirst}`);
console.log(`  THROWS within the first 10 records: ${diesWithin10}`);
console.log(`  survives the first 10 records:      ${survives10}`);
console.log('');
console.log('  unit-716:106-113 has NO try/catch, so a THROW ends the whole population run,');
console.log('  not just the record. This probe reports counts only; no record content was retained.');
