#!/usr/bin/env node
/**
 * unit-636 posthoc — three things the arm printed but could not separate.
 *
 * (1) The arm printed "distinct sessions naming it: 8" immediately above "per session (first 20 of
 *     478)". Those are TWO KEYS under one heading — 8 is sessions naming the PATH-PREFIXED form
 *     (klatch/memory/<basename>), 478 is sessions naming the BARE basename anywhere. The joining
 *     layout is a defect of my own reader. This posthoc splits them and classifies every mention,
 *     because the question "has any tool call ever addressed this entry" is answered differently by
 *     each key.
 * (2) The arm reported Bash and Write record classes carrying the path-prefixed form. A Write that
 *     merely QUOTES the path is not a Write that TARGETS it. Print them and read them.
 * (3) The 7 unresolved absences: does their content survive in the live store under some other
 *     file, and does the live store name them at all?
 *
 * Reads only. The arm's own two keys had DIFFERENT member definitions and this posthoc states both:
 * the file_path key accepted any suffix under the store dir (which is how `.append-index.mjs`, a
 * script and never an entry, entered an "absent entries" set), the basename key required `.md`.
 */

import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';

const CORPUS = '/Users/xian/.claude/projects';
const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const TARGET = 'topic_pins_revs_and_frozen_readings.md';
const SLUG = TARGET.replace(/\.md$/, '');

const UNRESOLVED = [
  '.append-index.mjs',
  'feedback_a_drive_can_restamp_someone_elses_recording.md',
  'feedback_an_instrument_does_not_censue_its_own_source.md',
  'feedback_argus_push_target_is_head_colon_main.md',
  'feedback_calliope_push_target_is_head_colon_main.md',
  'feedback_iris_push_target_is_head_colon_main.md',
  'feedback_their_round_reproduces_must_read_their_tree.md',
];

const say = (s = '') => console.log(s);

// ---------------------------------------------------------- (3) store-side, instant
say('=== (3) THE 7 UNRESOLVED ABSENCES — does the live store carry them anywhere? ===');
const live = fs.readdirSync(STORE).filter((f) => f.endsWith('.md'));
const bodies = new Map();
for (const f of live) bodies.set(f, fs.readFileSync(path.join(STORE, f), 'utf8'));
for (const u of UNRESOLVED) {
  const slug = u.replace(/\.md$/, '');
  const hits = [];
  for (const [f, text] of bodies) {
    if (f === u) continue;
    if (text.includes(slug)) {
      const asHeading = new RegExp(`^#+\\s.*${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'm').test(text);
      const asLink = text.includes(`[[${slug}]]`);
      const asBullet = new RegExp(`^- \`${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\``, 'm').test(text);
      hits.push(`${f}${asBullet ? ' [absorbed-bullet]' : ''}${asHeading ? ' [heading]' : ''}${asLink ? ' [[link]]' : ''}${!asBullet && !asHeading && !asLink ? ' [plain mention]' : ''}`);
    }
  }
  say(`  ${u}`);
  say(`    live files naming its slug: ${hits.length}${hits.length ? '' : '  -> NOT NAMED ANYWHERE IN THE LIVE STORE'}`);
  for (const h of hits) say(`      ${h}`);
}

// Does the survivor of the push-target consolidation declare what it absorbed?
const survivor = 'feedback_klatch_worktree_push_target_is_head_colon_main.md';
say('');
say(`  survivor ${survivor}:`);
if (bodies.has(survivor)) {
  const t = bodies.get(survivor);
  say(`    bytes=${Buffer.byteLength(t)}  carries an "**Absorbed slugs**" declaration: ${t.includes('**Absorbed slugs**')}`);
  say(`    names argus/calliope/iris per-seat slugs: ${['argus', 'calliope', 'iris'].map((s) => `${s}=${t.includes(`feedback_${s}_push_target`)}`).join(' ')}`);
} else say('    NOT LIVE');

// Does the target topic file preserve a section per absorbed slug?
say('');
say(`=== (3b) ${TARGET} — is "body preserved verbatim" checkable from the file itself? ===`);
{
  const t = bodies.get(TARGET);
  const at = t.indexOf('**Absorbed slugs**');
  const slugs = [];
  for (const line of t.slice(at).split('\n')) {
    const m = line.match(/^- `([A-Za-z0-9_.+-]+)`/);
    if (m) slugs.push(m[1]); else if (slugs.length && line.trim() === '') break;
  }
  let withSection = 0;
  for (const s of slugs) {
    const has = new RegExp(`^#+\\s+${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'm').test(t);
    if (has) withSection++; else say(`    no heading exactly matching slug: ${s}`);
  }
  say(`    absorbed slugs: ${slugs.length} · with a heading whose text IS the slug: ${withSection}`);
  const headings = (t.match(/^#+\s+.*$/gm) || []).length;
  say(`    total headings in file: ${headings}`);
}

// ---------------------------------------------------------- corpus pass
function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, acc); else if (e.name.endsWith('.jsonl')) acc.push(f);
  }
  return acc;
}
const files = walk(CORPUS);

const pathPrefixed = { lines: 0, sessions: new Set(), byClass: new Map(), samples: [] };
const bareOnly = { lines: 0, sessions: new Set(), byClass: new Map(), samples: [] };
let parseFailures = 0;
const toolTargeting = [];   // records where a tool's OWN input names the target

function classOf(rec) {
  const c = rec?.message?.content;
  if (Array.isArray(c)) for (const p of c) if (p?.type === 'tool_use' && p.name) return 'tool_use:' + p.name;
  if (rec?.toolUseResult !== undefined) return 'toolResult';
  return rec?.type || 'unknown';
}
const bump = (m, k) => m.set(k, (m.get(k) || 0) + 1);

for (const file of files) {
  const sid = path.basename(file, '.jsonl');
  const rl = readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity });
  // eslint-disable-next-line no-await-in-loop
  for await (const line of rl) {
    if (!line.includes(TARGET)) continue;
    let rec = null;
    try { rec = JSON.parse(line); } catch { parseFailures++; }
    const cls = rec ? classOf(rec) : 'UNPARSEABLE';
    const prefixed = line.includes('klatch/memory/' + TARGET);
    const bucket = prefixed ? pathPrefixed : bareOnly;
    bucket.lines++;
    bucket.sessions.add(sid);
    bump(bucket.byClass, cls);
    if (prefixed && bucket.samples.length < 25) {
      bucket.samples.push({ sid, cls, len: line.length });
    }
    // Does any tool_use INPUT (not the surrounding prose) name the target?
    const c = rec?.message?.content;
    if (Array.isArray(c)) {
      for (const p of c) {
        if (p?.type !== 'tool_use' || !p.input) continue;
        const inp = JSON.stringify(p.input);
        if (!inp.includes(TARGET)) continue;
        const which = Object.keys(p.input).filter((k) => {
          const v = p.input[k];
          return typeof v === 'string' ? v.includes(TARGET) : JSON.stringify(v ?? '').includes(TARGET);
        });
        toolTargeting.push({ sid, tool: p.name, fields: which, snippet: inp.slice(0, 260) });
      }
    }
  }
}

say('');
say('=== (1) THE TWO KEYS, SPLIT — the arm printed both under one heading ===');
say(`  parse failures over matching lines: ${parseFailures}`);
say(`  key A, PATH-PREFIXED  "klatch/memory/${TARGET}":  lines=${pathPrefixed.lines}  sessions=${pathPrefixed.sessions.size}`);
for (const [k, v] of [...pathPrefixed.byClass].sort((a, b) => b[1] - a[1])) say(`      ${k}: ${v}`);
say(`  key B, BARE basename only (no directory prefix on that line): lines=${bareOnly.lines}  sessions=${bareOnly.sessions.size}`);
for (const [k, v] of [...bareOnly.byClass].sort((a, b) => b[1] - a[1])) say(`      ${k}: ${v}`);
say(`  union of sessions touching either: ${new Set([...pathPrefixed.sessions, ...bareOnly.sessions]).size}`);

say('');
say('=== (2) TOOL CALLS WHOSE OWN INPUT NAMES THE TARGET — quoting vs targeting ===');
say(`  total tool_use records whose input JSON contains the basename: ${toolTargeting.length}`);
const byTool = new Map();
for (const t of toolTargeting) bump(byTool, `${t.tool} [${t.fields.join(',')}]`);
for (const [k, v] of [...byTool].sort((a, b) => b[1] - a[1])) say(`      ${k}: ${v}`);
say('  first 12, with the input head:');
for (const t of toolTargeting.slice(0, 12)) say(`      ${t.sid} ${t.tool} ${JSON.stringify(t.fields)} :: ${t.snippet.replace(/\n/g, ' ⏎ ')}`);
const anyFilePathTarget = toolTargeting.filter((t) => t.fields.includes('file_path'));
say(`  of those, with the basename in a "file_path" input field: ${anyFilePathTarget.length}`);
say(`  -> "no agent tool call has ever addressed it" is ${anyFilePathTarget.length === 0 ? 'TRUE under the file_path key' : 'FALSE even under the file_path key'}; under the input-anywhere key the count is ${toolTargeting.length}.`);
say('');
say('POSTHOC COMPLETE');
