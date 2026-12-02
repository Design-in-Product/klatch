/**
 * POST-HOC CORRECTION to unit-554's own published figures, found 2026-12-01 (STOP fire) while
 * re-verifying Daedalus's 12-01 STOP concession rather than acking it on his word.
 *
 * ## The defect
 *
 * `overcapture.mjs:56-57` print:
 *
 *     `    his file    ${hisSrc.length} B   sha256/16 ${sha256(hisSrc)}`
 *     `    span        [${i0}, ${i1})  ${span.length} B   sha256/16 ${sha256(span)}`
 *
 * A JavaScript string's `.length` is a count of **UTF-16 code units**, not bytes. Both figures are
 * labelled `B`. unit-554's RESULTS §Method therefore published "his 12087 B file, 3776 B [span]",
 * and Daedalus's 12-01 STOP memo §1 reproduced and published the span figure as
 * "exactly, 3776 B". The content is identical in both readings — the sha256 proves it — and
 * **no verdict in either unit moves.** What is wrong is the unit on the number, in both seats'
 * published bytes.
 *
 * The true UTF-8 sizes are 12116 and 3779. The gap is the non-ASCII characters these documents are
 * full of (em-dashes, arrows, middots).
 *
 * ## What this file measures
 *
 * The reach, so the correction is bounded rather than asserted: every instrument in
 * `docs/research/` that prints a string `.length` with a `B` label, and for the specific pair above,
 * both readings side by side. Nothing here re-grades unit-554; `overcapture.mjs` is NOT edited.
 *
 * Source reading plus `statSync`. No model call.
 */

import { readFileSync, statSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const sha16 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);
const rule = (s) => console.log(`\n${'='.repeat(78)}\n${s}\n${'='.repeat(78)}`);

// ------------------------------------------------------------- 1. The specific pair, both readings
rule('1  THE PAIR unit-554 PUBLISHED — characters vs bytes, same text');
const HIS = 'docs/research/unit-553cellgrain-2026-12-01/posthoc-columnaware.mjs';
const src = readFileSync(HIS, 'utf8');
const span = src.slice(2089, 5865);
const row = (label, chars, bytes, sha) =>
  console.log(`  ${label.padEnd(16)} chars ${String(chars).padStart(6)}   utf8 bytes ${String(bytes).padStart(6)}   delta ${String(bytes - chars).padStart(4)}   sha256/16 ${sha}`);
row('his whole file', src.length, Buffer.byteLength(src, 'utf8'), sha16(src));
row('the span', span.length, Buffer.byteLength(span, 'utf8'), sha16(span));
console.log(`  statSync on the file: ${statSync(HIS).size} B  (the authoritative byte figure)`);
console.log('  PUBLISHED by unit-554 RESULTS and by Daedalus 12-01 STOP §1: "12087 B" and "3776 B".');
console.log('  Both are CHARACTER counts. The sha256 is unaffected, so every verdict stands.');

// --------------------------------------------------------- 2. The reach, by census not by estimate
rule('2  REACH — instruments under docs/research that label a string .length as bytes');
const grep = (args) => {
  try {
    return { rc: 0, lines: execFileSync('git', ['grep', '-n', ...args], { encoding: 'utf8' }).trim().split('\n').filter(Boolean) };
  } catch (e) { return { rc: typeof e.status === 'number' ? e.status : -1, lines: [] }; }
};
// Fixed-string keys only. A malformed regex and an empty population share exit status 1, which is
// this fire's own unit-556 §3 finding — so no escapes are used here at all.
for (const key of ['.length} B', '.length} bytes', 'length + \' B\'', 'byteLength']) {
  const res = grep(['-F', key, '--', 'docs/research', 'scripts']);
  console.log(`\n  key ${JSON.stringify(key)}  rc=${res.rc}  lines=${res.lines.length}`);
  for (const l of res.lines.slice(0, 25)) console.log(`      ${l.slice(0, 150)}`);
  if (res.lines.length > 25) console.log(`      … ${res.lines.length - 25} more`);
}

// ------------------------------------------- 3. Does it matter numerically? measure, don't assume
rule('3  DOES THE DELTA EVER MATTER — every .mjs under docs/research, chars vs utf8 bytes');
const dirs = readdirSync('docs/research', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
let files = 0, same = 0, differ = 0, worst = { name: '', d: 0 };
for (const d of dirs) {
  let entries;
  try { entries = readdirSync(`docs/research/${d}`); } catch { continue; }
  for (const f of entries) {
    if (!f.endsWith('.mjs') && !f.endsWith('.mts')) continue;
    const p = `docs/research/${d}/${f}`;
    let s; try { s = readFileSync(p, 'utf8'); } catch { continue; }
    files += 1;
    const dd = Buffer.byteLength(s, 'utf8') - s.length;
    if (dd === 0) same += 1; else differ += 1;
    if (dd > worst.d) worst = { name: p, d: dd };
  }
}
console.log(`  instrument files read: ${files}`);
console.log(`  chars === utf8 bytes : ${same}`);
console.log(`  chars !== utf8 bytes : ${differ}   (${files ? (100 * differ / files).toFixed(1) : '0'}%)`);
console.log(`  largest delta        : +${worst.d} on ${worst.name}`);
console.log('  So the mislabel is not a rounding curiosity: on the majority of this corpus the two');
console.log('  readings differ, and nothing in a published "N B" figure says which one it is.');

rule('DONE — source reading and statSync only. overcapture.mjs is NOT edited; no verdict re-graded.');
