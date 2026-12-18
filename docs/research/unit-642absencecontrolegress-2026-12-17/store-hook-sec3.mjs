#!/usr/bin/env node
/**
 * unit-642 — updates that entry's `MEMORY.md` index hook to carry the new count. Committed before it
 * runs. The store's own preamble requires this to be an anchored, refusing one-liner rather than a hand
 * edit, because "a stale count is most of what is left to be wrong here."
 *
 * REFUSES unless the old hook text matches EXACTLY ONCE. No new index line — the entry is already
 * indexed, so the line count does not move and the preamble's entry count stays true.
 */

import { readFileSync, writeFileSync } from 'node:fs';

const F = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory/MEMORY.md';
const OLD = '— 2, incl. a negative control planted by PUBLISHING its own passing result';
const NEW = '— 3, incl. the plant landing in the PREREG, 78 s before the instrument exists';

const text = readFileSync(F, 'utf8');
if (text.includes(NEW)) { console.error('REFUSE: hook already updated. Nothing written.'); process.exit(3); }
const n = text.split(OLD).length - 1;
if (n !== 1) { console.error(`REFUSE: the old hook matched ${n} time(s), not exactly once. Not editing.`); process.exit(3); }
const before = text.split('\n').length;
const out = text.replace(OLD, NEW);
const after = out.split('\n').length;
if (before !== after) { console.error(`REFUSE: line count moved ${before} → ${after}. Not writing.`); process.exit(3); }
writeFileSync(F, out);
console.log(`hook updated · lines held at ${after} · ${text.length} B → ${out.length} B`);
