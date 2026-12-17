#!/usr/bin/env node
/**
 * unit-636 arm — who wrote the entry no agent tool call ever addressed, and what the 86 absences are.
 *
 * Drives P1..P6 of PRE-REGISTRATION.md. Reads only; writes nothing anywhere.
 * (There is no writeFileSync/mkdirSync in this file. That sentence is itself an occurrence of the
 * class "the instrument appears in its own population" — this arm's own text contains the target
 * basename and the string memory-merge.mjs, which is why every corpus figure below is reported with
 * the corpus root stated, and this repo is NOT under that root.)
 *
 * Keys are named in every output line, because the whole subject of the unit is that a census keyed
 * on one JSON field is blind to every other field.
 */

import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';

const CORPUS = '/Users/xian/.claude/projects';
const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const TARGET = 'topic_pins_revs_and_frozen_readings.md';
const TARGET_ABS = path.join(STORE, TARGET);
const KP = 'feedback_klatch_worktree_push_target_is_head_colon_main.md';
const FABRICATED = '00000000-dead-beef-0000-000000000000.md';
const SCRIPT = 'memory-merge.mjs';

const WRITE_CLASS = new Set(['Write', 'Edit', 'MultiEdit', 'NotebookEdit']);

const out = [];
const say = (s = '') => { out.push(s); console.log(s); };

// ---------------------------------------------------------------- live store
const live = fs.readdirSync(STORE).filter((f) => f.endsWith('.md'));
const liveSet = new Set(live);
say(`STORE: ${STORE}`);
say(`live .md entries: ${live.length}  (MEMORY.md present: ${liveSet.has('MEMORY.md')})`);

// ------------------------------------------------- absorbed slugs, per topic file
// Parsed from each live topic_*.md body: the bullet list that follows "**Absorbed slugs**".
const absorbedBy = new Map();      // topic file -> [slug, ...]
const absorbedAll = new Map();     // slug -> topic file
for (const f of live) {
  if (!f.startsWith('topic_')) continue;
  const text = fs.readFileSync(path.join(STORE, f), 'utf8');
  const at = text.indexOf('**Absorbed slugs**');
  if (at < 0) { absorbedBy.set(f, null); continue; }   // recorded as "no list", never as zero
  const slugs = [];
  for (const line of text.slice(at).split('\n')) {
    const m = line.match(/^- `([A-Za-z0-9_.+-]+)`/);
    if (m) slugs.push(m[1]);
    else if (slugs.length && line.trim() === '') break;   // list ends at the first blank line after it
  }
  absorbedBy.set(f, slugs);
  for (const s of slugs) if (!absorbedAll.has(s)) absorbedAll.set(s, f);
}
say('');
say('ABSORBED-SLUG LISTS (parsed from each live topic_*.md body, key: "**Absorbed slugs**" + bullets)');
for (const [f, slugs] of absorbedBy) {
  say(`  ${f}: ${slugs === null ? 'NO LIST IN BODY (not zero — the marker string is absent)' : slugs.length + ' slugs'}`);
}
const targetSlugs = absorbedBy.get(TARGET);
say(`  -> target ${TARGET} absorbed-slug count: ${targetSlugs === null ? 'NO LIST' : targetSlugs.length}`);
say(`  -> union of all absorbed slugs across live topic files: ${absorbedAll.size}`);

// ---------------------------------------------------------------- corpus walk
function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, acc);
    else if (e.name.endsWith('.jsonl')) acc.push(f);
  }
  return acc;
}
const files = walk(CORPUS);
let bytes = 0;
for (const f of files) bytes += fs.statSync(f).size;
say('');
say(`CORPUS: ${CORPUS}`);
say(`  .jsonl files: ${files.length}  bytes: ${bytes}  (${(bytes / 1048576).toFixed(0)} MB)`);
const THIS_SESSION_HINT = process.env.CLAUDE_SESSION_ID || '(unset)';
say(`  CLAUDE_SESSION_ID in this process env: ${THIS_SESSION_HINT}`);

// Single streaming pass. Only lines containing one of the needles are parsed; everything else is
// skipped on a substring test, so the 4.5 GB is read but not deserialised.
const NEEDLE_STORE = 'klatch/memory/';
const NEEDLE_SCRIPT = SCRIPT;

// pathKey: file_path values pointing into the store -> {records, writeClass, sessions:Set}
const pathKey = new Map();
// anyKey: store basenames seen ANYWHERE in a line (any field) -> {lines, sessions:Set}
const anyKey = new Map();
// target-specific: every line mentioning the target, with where it was found
const targetHits = [];
// script-specific
const scriptHits = { anyLine: 0, inBashCommand: 0, sessions: new Set(), bashSessions: new Set(), samples: [] };
let parseFailures = 0;
let linesScanned = 0, linesMatched = 0;

const BASENAME_RE = /klatch\/memory\/([A-Za-z0-9_.+-]+\.md)/g;
const FILEPATH_RE = /"file_path"\s*:\s*"([^"]*klatch\/memory\/[^"]*)"/g;

function toolNameOf(rec) {
  // tool_use records: {message:{content:[{type:'tool_use',name,input}]}}
  const c = rec?.message?.content;
  if (Array.isArray(c)) {
    for (const part of c) if (part?.type === 'tool_use' && part.name) return part.name;
  }
  if (rec?.toolUseResult) return 'toolResult';
  return rec?.type || 'unknown';
}

for (const file of files) {
  const sid = path.basename(file, '.jsonl');
  const nested = file.includes('/subagents/');
  const rl = readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity });
  // eslint-disable-next-line no-await-in-loop
  for await (const line of rl) {
    linesScanned++;
    const hasStore = line.includes(NEEDLE_STORE);
    const hasScript = line.includes(NEEDLE_SCRIPT);
    if (!hasStore && !hasScript) continue;
    linesMatched++;

    let rec = null;
    try { rec = JSON.parse(line); }
    catch { parseFailures++; }        // counted, never silently dropped
    const tool = rec ? toolNameOf(rec) : 'UNPARSEABLE';

    if (hasStore) {
      // --- key 1: the "file_path" field only (Daedalus's key, reused)
      FILEPATH_RE.lastIndex = 0;
      let m;
      const seenHere = new Set();
      while ((m = FILEPATH_RE.exec(line)) !== null) {
        const base = path.basename(m[1]);
        if (seenHere.has(base)) continue;
        seenHere.add(base);
        if (!pathKey.has(base)) pathKey.set(base, { records: 0, writeClass: 0, sessions: new Set(), tools: new Set() });
        const e = pathKey.get(base);
        e.records++;
        e.tools.add(tool);
        e.sessions.add(sid);
        if (WRITE_CLASS.has(tool)) e.writeClass++;
      }
      // --- key 2: the basename anywhere in the line, whatever field it sits in
      BASENAME_RE.lastIndex = 0;
      const seenAny = new Set();
      while ((m = BASENAME_RE.exec(line)) !== null) {
        const base = m[1];
        if (seenAny.has(base)) continue;
        seenAny.add(base);
        if (!anyKey.has(base)) anyKey.set(base, { lines: 0, sessions: new Set(), tools: new Set() });
        const e = anyKey.get(base);
        e.lines++;
        e.sessions.add(sid);
        e.tools.add(tool);
      }
      // --- the target, recorded line by line with the field it was found in
      if (line.includes(TARGET)) {
        const inFilePath = new RegExp(`"file_path"\\s*:\\s*"[^"]*${TARGET.replace(/\./g, '\\.')}"`).test(line);
        targetHits.push({ sid, nested, tool, inFilePath, len: line.length });
      }
    }

    if (hasScript) {
      scriptHits.anyLine++;
      scriptHits.sessions.add(sid);
      // Bash tool: input.command carries the text. Check the structured field, not the raw line,
      // so a Read of MEMORY.md (whose preamble names the script) cannot score here.
      const c = rec?.message?.content;
      if (Array.isArray(c)) {
        for (const part of c) {
          if (part?.type === 'tool_use' && part.name === 'Bash' && typeof part.input?.command === 'string'
              && part.input.command.includes(SCRIPT)) {
            scriptHits.inBashCommand++;
            scriptHits.bashSessions.add(sid);
            if (scriptHits.samples.length < 12) scriptHits.samples.push({ sid, cmd: part.input.command.slice(0, 220) });
          }
        }
      }
    }
  }
}

say('');
say(`scan: ${linesScanned} lines read, ${linesMatched} matched a needle, ${parseFailures} unparseable (counted, not dropped)`);

// ------------------------------------------------------------------ P1 gate
const kpP = pathKey.get(KP);
const fabP = pathKey.get(FABRICATED);
const kpRecords = kpP ? kpP.records : 0;
const fabRecords = fabP ? fabP.records : 0;
const p1 = kpRecords > 0 && fabRecords === 0;
say('');
say('=== P1 — KP/VOID gate, key: "file_path" ===');
say(`  known positive  ${KP}: ${kpRecords} records (${kpP ? kpP.writeClass : 0} write-class)`);
say(`  fabricated      ${FABRICATED}: ${fabRecords} records`);
say(`  P1: ${p1 ? 'PASSED — the key discriminates' : 'FAILED — unit is VOID'}`);

// ------------------------------------------------------------------ P2
const tP = pathKey.get(TARGET);
const tFilePathRecords = tP ? tP.records : 0;
say('');
say('=== P2 — reproduce his zero, key: "file_path" ===');
say(`  ${TARGET}: ${tFilePathRecords} records under a "file_path" key`);
say(`  registered expectation 0 -> ${tFilePathRecords === 0 ? 'AS REGISTERED (his figure reproduces at a larger scope)' : 'REFUTED — his figure does not reproduce at this scope'}`);

// ------------------------------------------------------------------ P3
say('');
say('=== P3 — do the absorbed slugs have authors? key: "file_path", write-class only ===');
if (targetSlugs === null) {
  say('  VOID — the target carries no absorbed-slugs list, so P3 has no population.');
} else {
  let withWrite = 0, withAny = 0;
  const none = [];
  for (const s of targetSlugs) {
    const e = pathKey.get(s + '.md');
    if (e && e.writeClass > 0) withWrite++;
    if (e && e.records > 0) withAny++; else none.push(s);
  }
  say(`  absorbed slugs: ${targetSlugs.length}`);
  say(`  with >=1 WRITE-CLASS file_path record: ${withWrite} (${(100 * withWrite / targetSlugs.length).toFixed(1)}%)`);
  say(`  with >=1 file_path record of any class: ${withAny}`);
  say(`  with NO file_path record at all: ${none.length}${none.length ? ' -> ' + none.join(', ') : ''}`);
  const half = withWrite >= Math.ceil(targetSlugs.length / 2);
  say(`  P3 weak form (>=1): ${withWrite >= 1 ? 'YES' : 'NO'} · strong form (>=half): ${half ? 'YES' : 'NO'}`);
}

// ------------------------------------------------------------------ P4
const anyT = anyKey.get(TARGET);
const outsideFilePath = targetHits.filter((h) => !h.inFilePath).length;
say('');
say('=== P4 — the basename outside a "file_path" value ===');
say(`  lines mentioning ${TARGET}: ${targetHits.length}`);
say(`  of those, lines where it appears inside a "file_path" value: ${targetHits.filter((h) => h.inFilePath).length}`);
say(`  of those, lines where it appears ONLY outside a "file_path" value: ${outsideFilePath}`);
say(`  distinct sessions naming it (any field): ${anyT ? anyT.sessions.size : 0}`);
say(`  tool/record classes carrying it: ${anyT ? [...anyT.tools].sort().join(', ') : '(none)'}`);
say(`  registered expectation >=1 outside -> ${outsideFilePath >= 1 ? 'AS REGISTERED' : 'REFUTED'}`);
{
  const bySid = new Map();
  for (const h of targetHits) {
    const k = `${h.sid}${h.nested ? ' [nested]' : ''}`;
    if (!bySid.has(k)) bySid.set(k, { n: 0, tools: new Set(), fp: 0 });
    const e = bySid.get(k); e.n++; e.tools.add(h.tool); if (h.inFilePath) e.fp++;
  }
  say(`  per session (first 20 of ${bySid.size}):`);
  let i = 0;
  for (const [k, e] of bySid) {
    if (i++ >= 20) break;
    say(`    ${k}  lines=${e.n}  in-file_path=${e.fp}  classes=${[...e.tools].sort().join('/')}`);
  }
}

// ------------------------------------------------------------------ P5
say('');
say(`=== P5 — ${SCRIPT} inside a Bash tool "command" field (structured, not raw-line) ===`);
say(`  lines containing the string anywhere: ${scriptHits.anyLine} across ${scriptHits.sessions.size} session(s)`);
say(`  tool_use Bash records whose input.command contains it: ${scriptHits.inBashCommand} across ${scriptHits.bashSessions.size} session(s)`);
for (const s of scriptHits.samples) say(`    ${s.sid}: ${s.cmd.replace(/\n/g, ' ⏎ ')}`);
say(`  registered expectation >=1 -> ${scriptHits.inBashCommand >= 1 ? 'AS REGISTERED — the write path IS in the record, as a command' : 'REFUTED — the mechanism is available and unexercised in the record; his blocker stands as written'}`);

// ------------------------------------------------------------------ P6
say('');
say('=== P6 — the named-but-absent set, and how much of it the absorbed lists explain ===');
const namedFilePath = [...pathKey.keys()];
const namedAny = [...anyKey.keys()];
const absentFP = namedFilePath.filter((b) => !liveSet.has(b));
const absentAny = namedAny.filter((b) => !liveSet.has(b));
say(`  store basenames ever named under a "file_path" key: ${namedFilePath.length}`);
say(`  store basenames ever named in ANY field: ${namedAny.length}`);
say(`  named under "file_path" but NOT live: ${absentFP.length}   (Daedalus's 86 is this figure, his scope)`);
say(`  named in any field but NOT live: ${absentAny.length}`);
const explained = absentFP.filter((b) => absorbedAll.has(b.replace(/\.md$/, '')));
const unexplained = absentFP.filter((b) => !absorbedAll.has(b.replace(/\.md$/, '')));
const pct = absentFP.length ? (100 * explained.length / absentFP.length) : 0;
say(`  of the absent set, in some live topic file's absorbed-slugs list: ${explained.length} (${pct.toFixed(1)}%)`);
say(`  -> resolved DELETED, content preserved (memory-merge.mjs:251 is unlinkSync, not renameSync)`);
say(`  not in any absorbed list: ${unexplained.length} -> UNRESOLVED, reported as unresolved, not assumed deleted`);
say(`  registered expectation >=50% -> ${pct >= 50 ? 'AS REGISTERED' : 'REFUTED'}`);
say('  explained members, with the topic file that absorbed them:');
for (const b of explained.sort()) say(`    ${b}  ->  ${absorbedAll.get(b.replace(/\.md$/, ''))}`);
say('  unresolved members:');
for (const b of unexplained.sort()) {
  const e = pathKey.get(b);
  say(`    ${b}  records=${e.records} write-class=${e.writeClass} sessions=${e.sessions.size}`);
}

// ------------------------------------------------- absorbed slugs that are STILL live
const absorbedStillLive = [...absorbedAll.keys()].filter((s) => liveSet.has(s + '.md'));
say('');
say(`absorbed slugs whose own .md is STILL live (a merge that did not unlink, or a re-creation): ${absorbedStillLive.length}`);
for (const s of absorbedStillLive.sort()) say(`    ${s}.md  -> listed as absorbed by ${absorbedAll.get(s)}`);

say('');
say(`ARM COMPLETE · P1=${p1 ? 'PASSED' : 'FAILED'} · P2 filepath-records=${tFilePathRecords} · P4 outside=${outsideFilePath} · P5 bash=${scriptHits.inBashCommand} · P6 explained=${explained.length}/${absentFP.length}`);
