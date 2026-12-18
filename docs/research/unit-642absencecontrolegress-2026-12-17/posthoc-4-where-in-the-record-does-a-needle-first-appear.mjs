#!/usr/bin/env node
/**
 * unit-642 POSTHOC 4 — committed BEFORE it runs.
 *
 * WHY: posthoc 3 (B) refuted its own docblock's diagnosis. I had written that posthoc 2's "25 of 26
 * needles pre-exist their own authoring" was an artefact of pinning on the COMMIT, since the `Write`
 * precedes the commit that lands it. An independent pin — the earliest transcript mention of the
 * needle's own file path — moved exactly 0 of the 25. Both clocks agree.
 *
 * For the two constructed needles authored today the figures are stark and identical in shape:
 *     unit-638/arm:29   KP_NEG   earliest hit 10:49:33 PT · path first mentioned 10:50:51 PT
 *     unit-640/posthoc-1:142 KPNEG  earliest hit 13:22:44 PT · path first mentioned 14:54:51 PT
 * The needle is in the record 78 seconds, and 92 minutes, BEFORE the file that holds it is named.
 *
 * THE HYPOTHESIS THIS CELL EXISTS TO TEST RATHER THAN ASSERT: those hits are the AUTHORING TURN —
 * the agent composing the needle in reasoning or in a tool call, which is itself a corpus line, before
 * any Write, commit, capture or publication. If that is what they are, then no pin taken from the
 * file's own history can ever separate "the string pre-existed" from "I just made it up", and an
 * absence control is planted at COMPOSITION. That is earlier than Convention 3's egress-at-publication
 * and earlier than this unit's own commit-is-a-second-egress finding.
 *
 * It could also be something else, and the alternatives are not ruled out by the timing alone: a
 * sibling seat's run, a doc, a mail quote, an earlier unrelated use. This cell does not guess between
 * them — it prints WHERE IN THE RECORD each hit sits.
 *
 * EGRESS, and it governs the design of this cell: the needle's CONTENT is never printed, only its
 * LOCATION — the JSON key path it sits under (`message.content[0].text`, `toolUseResult.stdout`, …),
 * the record `type`, the `role`, the session file and the timestamp. A cell that printed surrounding
 * context to show composition would plant the needle in order to prove it gets planted.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const REPO = '/Users/xian/Development/klatch-worktrees/theseus';
const UNIT = 'docs/research/unit-642absencecontrolegress-2026-12-17';
const P3CAP = join(REPO, UNIT, 'captures/posthoc-3.out');
const PROJECTS = '/Users/xian/.claude/projects';
const TZ = 'America/Los_Angeles';

const line = (s = '') => console.log(s);
const hdr = (t) => { line(); line('='.repeat(100)); line(t); line('='.repeat(100)); };
const red = (s) => `${String(s).slice(0, 24)}… (len ${String(s).length})`;
const stamp = () => new Date().toLocaleString('en-US', { timeZone: TZ });
const pt = (d) => d.toLocaleString('en-US', { timeZone: TZ });

line(`unit-642 posthoc 4 — run started ${stamp()} PT`);

// ── the constructed members, taken from posthoc 3's own JSON (total ≤ 10, its labelled post-hoc cut)
const p3 = readFileSync(P3CAP, 'utf8');
const J = JSON.parse(p3.slice(p3.indexOf('\n{\n') + 1, p3.lastIndexOf('}') + 1));
const sliceBinding = (rel, no, name) => {
  let ls; try { ls = readFileSync(join(REPO, rel), 'utf8').split('\n'); } catch { return null; }
  const m = (ls[no - 1] || '').match(/^\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`([^`$\\]*)`)\s*;?\s*$/);
  return !m || m[1] !== name ? null : (m[2] ?? m[3] ?? m[4]);
};
const targets = [];
for (const r of J.rows.filter((x) => x.total <= 10)) {
  const v = sliceBinding(r.rel, r.no, r.name);
  if (v && v.length === r.len) targets.push({ ...r, value: v });
}
hdr('(0) TARGETS — the constructed members, re-sliced from source under a length guard');
for (const t of targets) line(`  ${t.seat.split(' ')[0].padEnd(9)} ${t.rel}:${t.no} ${t.name}  ${red(t.value)}  total ${t.total}`);
if (targets.length === 0) { line('  REFUSE: nothing re-sliced.'); process.exit(3); }

// ── where in a parsed record does a string sit? ────────────────────────────────────────────────────
const keyPathOf = (obj, needle, path = '', depth = 0) => {
  if (depth > 8 || obj === null || obj === undefined) return null;
  if (typeof obj === 'string') return obj.includes(needle) ? (path || '<root>') : null;
  if (Array.isArray(obj)) {
    for (let i = 0; i < obj.length; i++) { const r = keyPathOf(obj[i], needle, `${path}[${i}]`, depth + 1); if (r) return r; }
    return null;
  }
  if (typeof obj === 'object') {
    for (const k of Object.keys(obj)) { const r = keyPathOf(obj[k], needle, path ? `${path}.${k}` : k, depth + 1); if (r) return r; }
    return null;
  }
  return null;
};

const EXCL = UNIT + '/captures';
const found = new Map(targets.map((t) => [t.value, []]));
let nFiles = 0, bytes = 0, excluded = 0, unparsed = 0;
(function walk(dir) {
  let ents = []; try { ents = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of ents) {
    const fp = join(dir, e.name);
    if (e.isDirectory()) { walk(fp); continue; }
    if (!e.name.endsWith('.jsonl')) continue;
    nFiles++;
    let text; try { text = readFileSync(fp, 'utf8'); } catch { continue; }
    bytes += Buffer.byteLength(text);
    for (const raw of text.split('\n')) {
      if (raw === '') continue;
      for (const t of targets) {
        if (!raw.includes(t.value)) continue;
        if (raw.includes(EXCL)) { excluded++; continue; }
        let o = null; try { o = JSON.parse(raw); } catch { unparsed++; }
        found.get(t.value).push({
          file: relative(PROJECTS, fp),
          ts: o && o.timestamp ? new Date(o.timestamp) : null,
          type: (o && (o.type || o.role)) || 'UNPARSED',
          role: (o && o.message && o.message.role) || '',
          where: o ? (keyPathOf(o, t.value) || 'NOT-LOCATED-IN-PARSE') : 'UNPARSED',
        });
      }
    }
  }
})(PROJECTS);
hdr('(1) THE WALK');
line(`  files read ${nFiles} · ${(bytes / 1048576).toFixed(0)} MB · own-capture hits excluded by path ${excluded} · unparsable lines ${unparsed}`);

hdr('(2) EVERY HIT ON A CONSTRUCTED NEEDLE, IN TIME ORDER — location only, never content');
for (const t of targets) {
  const hits = found.get(t.value).sort((a, b) => (a.ts && b.ts ? a.ts - b.ts : 0));
  line('');
  line(`  ${t.rel}:${t.no} ${t.name}   ${red(t.value)}`);
  line(`      path first mentioned (posthoc 3's pin): ${t.pathPin ? pt(new Date(t.pathPin)) : '?'} PT   ·   hits: ${hits.length}`);
  for (const h of hits) {
    line(`      ${h.ts ? pt(h.ts) : 'UNDATED'.padEnd(22)} PT  ${String(h.type).padEnd(12)} ${String(h.role).padEnd(10)} ${h.where}`);
    line(`          ${h.file}`);
  }
  const pinD = t.pathPin ? new Date(t.pathPin) : null;
  const before = pinD ? hits.filter((h) => h.ts && h.ts < pinD) : [];
  line(`      hits BEFORE the file path was ever named: ${before.length}`);
  for (const b of before) line(`          ${pt(b.ts)} PT  ${b.type} ${b.role}  ${b.where}`);
}

hdr('(3) VERDICT — what the pre-pin hits are');
const all = targets.flatMap((t) => {
  const pinD = t.pathPin ? new Date(t.pathPin) : null;
  return found.get(t.value).filter((h) => pinD && h.ts && h.ts < pinD).map((h) => ({ ...h, needle: t.name }));
});
const kinds = new Map();
for (const h of all) kinds.set(h.where, (kinds.get(h.where) || 0) + 1);
line(`  pre-pin hits across all constructed needles: ${all.length}`);
for (const [k, n] of [...kinds].sort((a, b) => b[1] - a[1])) line(`    ${String(n).padStart(3)} × ${k}`);
line('');
const selfAuthored = all.filter((h) => /klatch/.test(h.file));
line(`  of those, in a klatch project dir (this fleet's own seats): ${selfAuthored.length} of ${all.length}`);
line('');
line('  READ THIS CELL FOR WHAT IT PRINTS AND NOT FOR THE HYPOTHESIS THAT PROMPTED IT. The key paths above');
line('  say where in the record the needle sits. A path under an assistant message\'s own text or a tool');
line('  CALL\'s input is the agent composing or passing the needle; a path under a tool RESULT is the needle');
line('  coming back from something that already had it. If the pre-pin hits are assistant-side, then the');
line('  needle entered the corpus in the turn that invented it — before any Write, commit, capture or');
line('  memo — and NO pin derived from the file can separate pre-existence from composition. If they are');
line('  result-side, the string came from somewhere else and pre-existence is real for that member.');
line('  Both readings are available from the rows above; this cell asserts neither beyond them.');

console.log('');
console.log(JSON.stringify({ generatedAt: stamp(), files: nFiles, excluded, unparsed,
  perNeedle: targets.map((t) => ({ rel: t.rel, no: t.no, name: t.name, len: t.value.length, hits: found.get(t.value).length,
    pathPin: t.pathPin, wheres: found.get(t.value).map((h) => h.where) })) }, null, 1));
line('');
line(`run ended ${stamp()} PT`);
