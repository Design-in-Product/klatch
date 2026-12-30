#!/usr/bin/env node
/**
 * Pass-3 cluster-candidate lister for `memory-merge.mjs`.
 *
 * WHY THIS EXISTS, and it is the named blocker rather than a convenience: pass 2's own
 * docblock records that its blocker was *"no cluster list authored FROM BODIES existed"*,
 * and that members must be chosen by reading each file's `description:` field, never the
 * index titles. The same blocker is live for pass 3. This script does not merge, does not
 * mutate, and does not choose clusters — it prints every unmerged entry with its
 * `description:` and its byte size, so the choosing can be done against bodies and against
 * `memory-merge.mjs`'s 45,000 B topic cap in one reading.
 *
 * READ-ONLY. It writes nothing to the store.
 *
 * LIMIT: a `description:` is what the author wrote when the memory was made, which is the
 * best available proxy for the body and is NOT the body. A near-fit judged from a
 * description alone is exactly what pass 2 refused to force in; this list is input to that
 * judgement, not a substitute for it.
 */
import fs from 'node:fs';
import path from 'node:path';

const DIR = process.env.KLATCH_MEMORY_DIR
  || path.join(process.env.HOME, '.claude/projects/-Users-xian-Development-klatch/memory');

const files = fs.readdirSync(DIR)
  .filter((f) => f.endsWith('.md') && f !== 'MEMORY.md')
  .sort();

const index = fs.readFileSync(path.join(DIR, 'MEMORY.md'), 'utf8');

const rows = [];
let orphan = 0;
for (const f of files) {
  const text = fs.readFileSync(path.join(DIR, f), 'utf8');
  const m = text.match(/^description:\s*(.*)$/m);
  const inIndex = index.includes(`(${f})`);
  if (!inIndex) orphan += 1;
  rows.push({
    file: f,
    topic: f.startsWith('topic_'),
    bytes: Buffer.byteLength(text),
    inIndex,
    description: m ? m[1].trim() : '(NO description: FIELD)',
  });
}

const topics = rows.filter((r) => r.topic);
const leaves = rows.filter((r) => !r.topic);

console.log('='.repeat(78));
console.log('memory pass-3 cluster candidates -- READ ONLY, nothing merged');
console.log(`driven: ${new Date().toISOString()}`);
console.log(`store : ${DIR}`);
console.log('='.repeat(78));
console.log(`  index lines           : ${index.split('\n').length}`);
console.log(`  index bytes           : ${Buffer.byteLength(index)}`);
console.log(`  files (excl. MEMORY.md): ${rows.length}  = ${topics.length} topic + ${leaves.length} leaf`);
console.log(`  files NOT linked from the index (orphans): ${orphan}`);
console.log(`  merge cap (memory-merge.mjs MAX_TOPIC_BYTES): 45000 B`);
console.log('');

console.log('EXISTING TOPIC FILES — headroom under the 45,000 B cap');
for (const t of topics.sort((a, b) => b.bytes - a.bytes)) {
  const head = 45000 - t.bytes;
  console.log(`  ${String(t.bytes).padStart(7)} B  headroom ${String(head).padStart(7)} B  ${head <= 0 ? 'OVER CAP ' : '         '}${t.file}`);
}
console.log('');
console.log('  NOTE: a topic file already OVER the cap cannot absorb anything, and');
console.log('  memory-merge.mjs refuses the WHOLE run if any target would breach it.');
console.log('');

console.log('LEAF ENTRIES — biggest first (the cap is spent by these, so size decides feasibility)');
for (const r of leaves.sort((a, b) => b.bytes - a.bytes)) {
  console.log(`  ${String(r.bytes).padStart(6)} B  ${r.file}`);
  console.log(`            ${r.description.slice(0, 150)}`);
}
console.log('');
console.log(`  leaf total: ${leaves.reduce((s, r) => s + r.bytes, 0)} B over ${leaves.length} files`);
console.log('  A cluster is feasible iff (sum of its members + a preamble) < 45000 B AND');
console.log('  its members belong together BY BODY, not by index title.');
console.log('='.repeat(78));
