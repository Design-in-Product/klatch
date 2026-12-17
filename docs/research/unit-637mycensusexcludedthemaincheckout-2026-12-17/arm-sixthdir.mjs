#!/usr/bin/env node
/**
 * unit-637 ARM — committed before it runs.
 *
 * WHY IT EXISTS. unit-635's `posthoc-orphan-paths.mjs:48` sets
 * `SEAT_PREFIX = '-Users-xian-Development-klatch-worktrees-'` and `:60` selects project dirs with
 * `startsWith(SEAT_PREFIX)`. The store itself lives under `-Users-xian-Development-klatch`, which
 * does NOT carry that prefix. So the census behind my published 220 / 86 / 2 walked FIVE of the six
 * klatch project dirs. This arm drives whether that exclusion was blind or inert, and re-drives
 * Theseus's three corrections under my own keys.
 *
 * DESIGN NOTE THAT MATTERS MORE THAN THE RESULT. The published figures were measured on
 * YESTERDAY's corpus (unit-635 states 2,399 MB; this seat measured 2,300 MB over six dirs this
 * morning). Comparing a six-dir drive today against a five-dir figure from yesterday would
 * attribute corpus drift to the prefix bug. So this arm computes BOTH the five-dir and the six-dir
 * census from THE SAME single pass over today's corpus. The prefix effect is
 * (six-dir today − five-dir today). The drift is (five-dir today − published yesterday), reported
 * separately and never folded in.
 *
 * NO grep ANYWHERE IN THIS ARM. Every file is read with readFileSync and scanned in-process. This
 * seat's own unit-629/630 findings are that grep silently drops a file whose first 32,768 bytes
 * carry a NUL; a `.jsonl` corpus is exactly the kind of place such a byte turns up. A dropped file
 * here would under-count in the direction that flatters this arm's NO branches, so the instrument
 * is chosen to make that impossible rather than checked for afterwards.
 *
 * WHAT IS READ. Only (a) `input.file_path` values of `tool_use` blocks, and (b) `input.command`
 * strings of `Bash` `tool_use` blocks. No message text, no prompt text, no tool_result output. The
 * command strings are printed truncated and only where they name the store.
 *
 * KNOWN POSITIVE DISCIPLINE. P5 is a ZERO over a key that is new in this unit. A zero from a key
 * that has never returned anything is unreadable, so Q4 (the heredoc key against the entry Theseus
 * says WAS written that way) must return >= 1 before Q5's zero is scored at all. If Q4 returns 0,
 * Q5 prints NOT MEASURABLE and the arm says my key failed to reproduce his, not that he is wrong.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PROJECTS = '/Users/xian/.claude/projects';
const MAIN_DIR = '-Users-xian-Development-klatch';
const SEAT_PREFIX = '-Users-xian-Development-klatch-worktrees-';
const STORE = join(PROJECTS, MAIN_DIR, 'memory');
const WRITE_CLASS = /^(Write|Edit|MultiEdit|NotebookEdit)$/;

const out = [];
const line = (s = '') => { out.push(s); console.log(s); };
const hdr = (s) => { line(); line('='.repeat(100)); line(s); line('='.repeat(100)); };

line(`unit-637 arm — driven ${new Date().toISOString()}`);
line(`store: ${STORE}`);

// ─────────────────────────────────────────────────────────── population, declared before anything
const allDirs = readdirSync(PROJECTS).filter((d) => d === MAIN_DIR || d.startsWith(SEAT_PREFIX)).sort();
const fiveDirs = allDirs.filter((d) => d.startsWith(SEAT_PREFIX));
line(`klatch project dirs in scope: ${allDirs.length}  (five-dir census uses ${fiveDirs.length})`);
for (const d of allDirs) line(`   ${d}${d === MAIN_DIR ? '   <-- EXCLUDED BY unit-635' : ''}`);

const live = readdirSync(STORE).filter((f) => f.endsWith('.md')).sort();
const liveAll = readdirSync(STORE).sort();
line(`live store: ${liveAll.length} dir entries · ${live.length} ending .md · ${liveAll.length - live.length} not .md`);

const walk = (d, acc) => {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (e.name.endsWith('.jsonl')) acc.push(p);
  }
  return acc;
};

// ───────────────────────────────────────────────────────── one pass, both keys, per project dir
const FP_NEEDLE = `"file_path":"${STORE}/`;
const BASH_NEEDLE = STORE;                 // command strings are not JSON-escaped path-wise
const named = new Map();                   // abs path -> { byDir: Map(dir -> {records, writes}) }
const bashHits = [];                       // { dir, file, session, command }
let filesRead = 0, bytesRead = 0, unreadable = 0, parseFail = 0;

for (const d of allDirs) {
  const files = walk(join(PROJECTS, d), []);
  let dirBytes = 0;
  for (const fp of files) {
    let text;
    try { text = readFileSync(fp, 'utf8'); } catch { unreadable++; continue; }
    filesRead++; dirBytes += text.length; bytesRead += text.length;
    const hasFp = text.includes(FP_NEEDLE);
    const hasBash = text.includes(BASH_NEEDLE);
    if (!hasFp && !hasBash) continue;
    for (const raw of text.split('\n')) {
      if (!raw) continue;
      const rawFp = hasFp && raw.includes(FP_NEEDLE);
      const rawBash = hasBash && raw.includes(BASH_NEEDLE) && raw.includes('"name":"Bash"');
      if (!rawFp && !rawBash) continue;
      let rec; try { rec = JSON.parse(raw); } catch { parseFail++; continue; }
      const blocks = rec?.message?.content;
      if (!Array.isArray(blocks)) continue;
      for (const b of blocks) {
        if (!b || b.type !== 'tool_use') continue;
        const p = b.input?.file_path;
        if (typeof p === 'string' && p.startsWith(STORE + '/')) {
          if (!named.has(p)) named.set(p, new Map());
          const byDir = named.get(p);
          if (!byDir.has(d)) byDir.set(d, { records: 0, writes: 0 });
          const e = byDir.get(d);
          e.records++;
          if (WRITE_CLASS.test(b.name)) e.writes++;
        }
        if (b.name === 'Bash' && typeof b.input?.command === 'string' && b.input.command.includes(STORE)) {
          bashHits.push({ dir: d, file: fp, session: rec.sessionId ?? null, command: b.input.command });
        }
      }
    }
  }
  line(`   read ${d.padEnd(52)} files ${String(files.length).padStart(5)} · ${(dirBytes / 1048576).toFixed(0)} MB`);
}
line();
line(`files read ${filesRead} · ${(bytesRead / 1048576).toFixed(0)} MB · unreadable ${unreadable} · lines that matched a needle but failed JSON.parse ${parseFail}`);
line(`(population === filesRead + unreadable; nothing is skipped silently and no grep could drop a NUL-bearing file here)`);

// ─────────────────────────────────────────────────── Q1/Q2 — five-dir vs six-dir, same corpus
const censusOver = (dirs) => {
  const names = [];
  for (const [p, byDir] of named) {
    let records = 0, writes = 0;
    for (const d of dirs) { const e = byDir.get(d); if (e) { records += e.records; writes += e.writes; } }
    if (records > 0) names.push({ name: p.slice(STORE.length + 1), records, writes });
  }
  names.sort((a, b) => a.name.localeCompare(b.name));
  const nameSet = new Set(names.map((n) => n.name));
  return {
    names,
    absent: names.filter((n) => !live.includes(n.name)),
    neverNamed: live.filter((n) => !nameSet.has(n)),
  };
};

const five = censusOver(fiveDirs);
const six = censusOver(allDirs);

hdr('Q1 — P2. Was the excluded dir BLIND or INERT? Both censuses off the SAME corpus pass');
const mainFiles = [...named.values()].filter((m) => m.has(MAIN_DIR)).length;
line(`distinct store paths named in a file_path, FIVE-dir census : ${five.names.length}`);
line(`distinct store paths named in a file_path, SIX-dir census  : ${six.names.length}`);
line(`store paths named in the EXCLUDED dir at all                : ${mainFiles}`);
line();
line(`named-but-absent  five-dir ${five.absent.length}  ·  six-dir ${six.absent.length}`);
line(`never-named       five-dir ${five.neverNamed.length}  ·  six-dir ${six.neverNamed.length}`);
line();
const onlyInSix = six.names.filter((n) => !five.names.some((f) => f.name === n.name));
line(`paths the five-dir census could NOT see (the prefix bug's actual reach): ${onlyInSix.length}`);
for (const n of onlyInSix) line(`   ${n.name}   records ${n.records} · write-class ${n.writes}`);
line();
line(`P2 VERDICT: ${mainFiles > 0 ? 'YES — the excluded dir names store paths, so the exclusion is BLIND, not inert. My published 220/86/2 were computed over an incomplete population.'
  : 'NO — nothing in the excluded dir names a store path in a file_path. The exclusion is INERT, not blind; the published figures stand on this axis.'}`);

hdr('Q2 — corpus drift, reported SEPARATELY so it is never folded into the prefix effect');
line(`unit-635 published (yesterday's corpus, five dirs): named 220 · absent 86 · never-named 2`);
line(`this arm        (today's corpus,  five dirs): named ${five.names.length} · absent ${five.absent.length} · never-named ${five.neverNamed.length}`);
line(`difference is corpus drift + any instrument difference, NOT the prefix bug.`);

// ───────────────────────────────────────────────────────────────── Q3 — P1, the 86's composition
hdr('Q3 — P1. Suffix/depth composition of the named-but-absent set (Theseus §3)');
for (const [label, c] of [['five-dir', five], ['six-dir', six]]) {
  const nonMd = c.absent.filter((n) => !n.name.endsWith('.md'));
  const nested = c.absent.filter((n) => n.name.includes('/'));
  line(`${label}: absent ${c.absent.length} · not ending .md ${nonMd.length} · in a SUBDIRECTORY of the store ${nested.length}`);
  for (const n of nonMd) line(`     not-an-entry (suffix): ${n.name}   records ${n.records} · write-class ${n.writes}`);
  for (const n of nested) line(`     not-an-entry (depth) : ${n.name}   records ${n.records} · write-class ${n.writes}`);
}
line();
line(`MECHANISM, read off my own source and restated here: the named population admits any path with`);
line(`startsWith(STORE + '/') — any suffix, any depth — while live is readdirSync(STORE) filtered to`);
line(`.md and NOT recursive. Every non-.md and every nested path is therefore absent by construction.`);

// ─────────────────────────────────────────────── Q4 — P4, the KNOWN POSITIVE. Must pass before Q5
hdr('Q4 — P4 and THE KNOWN POSITIVE. Heredoc-append Bash commands naming the store');
const PINS = `${STORE}/topic_pins_revs_and_frozen_readings.md`;
const SLACK = `${STORE}/project_slack_pilot_probes_briefed_one_at_a_time.md`;
const isAppendHeredoc = (c) => c.includes('>>') && c.includes('<<');
const WRITE_VERB = /(^|[\s;&|(])(cat|tee|cp|mv|rm|printf|echo|sed|python3?|node)\b|>>|>/;

line(`Bash tool_use records whose command names the store at all: ${bashHits.length}`);
const bashSessions = new Set(bashHits.map((h) => h.session).filter(Boolean));
line(`distinct sessionIds among them: ${bashSessions.size}`);
const heredocAll = bashHits.filter((h) => isAppendHeredoc(h.command));
line(`of those, append-with-heredoc shape (command contains BOTH '>>' and '<<'): ${heredocAll.length}`);
line();
const pinsHits = bashHits.filter((h) => h.command.includes(PINS));
const pinsHeredoc = pinsHits.filter((h) => isAppendHeredoc(h.command));
const pinsSessions = new Set(pinsHeredoc.map((h) => h.session).filter(Boolean));
line(`KP TARGET — topic_pins_revs_and_frozen_readings.md`);
line(`   Bash commands naming it: ${pinsHits.length}`);
line(`   of those, append-with-heredoc: ${pinsHeredoc.length}  across ${pinsSessions.size} distinct session(s)`);
for (const h of pinsHeredoc.slice(0, 8)) {
  line(`      session ${String(h.session).slice(0, 8)}…  ${h.command.replace(/\s+/g, ' ').slice(0, 150)}`);
}
const KP_PASSED = pinsHeredoc.length > 0;
line();
line(`KNOWN POSITIVE: ${KP_PASSED ? 'PASSED — this key returns >= 1 on the entry Theseus says was written this way, so a zero from it elsewhere is readable.'
  : 'FAILED — the key returns 0 on the one entry it is supposed to find. Q5 is NOT MEASURABLE below.'}`);
line(`P4 VERDICT: ${KP_PASSED ? 'YES — his §1 writer reproduces under an independent key and a different instrument (no grep).' : 'NOT REPRODUCED by my key — reported as my failure to reproduce, not as his claim failing.'}`);
line();
line(`SCOPE DIFFERENCE, declared in the prereg and restated so no one reads these as rival counts:`);
line(`   his population 2,544 .jsonl / 4,526 MB · this arm's ${filesRead} / ${(bytesRead / 1048576).toFixed(0)} MB over the six klatch dirs.`);
line(`   An exact integer match would be the surprise. Any gap is a SCOPE gap until shown otherwise.`);

// ───────────────────────────────────────────────────────────────────── Q5 — P5, readable only now
hdr('Q5 — P5. His §2 zero for the second NO-FIELD member');
if (!KP_PASSED) {
  line('NOT MEASURABLE — Q4 KP failed. A zero from a key that has never returned anything is not a finding.');
} else {
  const slackHits = bashHits.filter((h) => h.command.includes(SLACK));
  const slackWrite = slackHits.filter((h) => WRITE_VERB.test(h.command));
  line(`Bash commands naming project_slack_pilot_probes_briefed_one_at_a_time.md: ${slackHits.length}`);
  line(`of those, carrying a write verb or a redirect: ${slackWrite.length}`);
  for (const h of slackWrite.slice(0, 8)) line(`      ${h.command.replace(/\s+/g, ' ').slice(0, 150)}`);
  line(`P5 VERDICT: ${slackWrite.length === 0 ? 'REPRODUCES — 0 under my own key, over six dirs, with the KP passing. The member stays unattributable.'
    : 'REFUTED on my drive — a write-verb command names it; see the printed command(s).'}`);
}

// ────────────────────────────────────────────────────────────── Q6 — P3, the headline-killing cell
hdr('Q6 — P3. Does the EXCLUDED dir address either never-named member?');
for (const [label, p] of [['topic_pins_revs_and_frozen_readings.md', PINS], ['project_slack_pilot_probes_briefed_one_at_a_time.md', SLACK]]) {
  const byDir = named.get(p);
  if (!byDir) { line(`   ${label.padEnd(56)} named in a file_path in NO dir at all`); continue; }
  const parts = [...byDir.entries()].map(([d, e]) => `${d.replace(SEAT_PREFIX, '').replace(MAIN_DIR, 'MAIN')}=${e.records}/${e.writes}w`);
  line(`   ${label.padEnd(56)} ${parts.join(' · ')}`);
}
const headlineMembers = six.neverNamed;
line();
line(`six-dir never-named set (${headlineMembers.length}):`);
for (const n of headlineMembers) line(`   ${n}   bytes ${statSync(join(STORE, n)).size}`);
line();
const pinsStillNever = six.neverNamed.includes('topic_pins_revs_and_frozen_readings.md');
line(`P3 VERDICT: ${pinsStillNever
  ? 'NO for the headline member — it is still named by NO file_path in any of the six dirs, so unit-635\'s headline survives a population it was not originally measured over.'
  : 'YES — the excluded dir DOES address it. unit-635\'s headline is RETRACTED, not softened.'}`);

// ──────────────────────────────────────────────────────────────────────── Q7 — P6, the survivor
hdr('Q7 — P6. Can the live store corroborate my unit-635 §2 consolidation table?');
const SURVIVOR = join(STORE, 'feedback_klatch_worktree_push_target_is_head_colon_main.md');
const sv = readFileSync(SURVIVOR, 'utf8');
line(`survivor bytes: ${sv.length}`);
line(`contains '**Absorbed slugs**' : ${sv.includes('**Absorbed slugs**')}`);
line(`contains 'Absorbed' (any form): ${/absorbed/i.test(sv)}`);
for (const seat of ['argus', 'calliope', 'iris']) {
  line(`names '${seat}' (case-insensitive): ${new RegExp(seat, 'i').test(sv)}`);
}
const corroborates = sv.includes('**Absorbed slugs**') || ['argus', 'calliope', 'iris'].some((s) => new RegExp(s, 'i').test(sv));
line(`P6 VERDICT: ${corroborates ? 'REFUTED — the live store does carry corroboration; his precision is wrong.'
  : 'HOLDS — the live store carries NO corroboration for the consolidation. My unit-635 §2 table rests on the transcript alone, and anyone re-deriving it from the store finds nothing. That is a limit on MY published table.'}`);

hdr('WHAT THIS ARM DOES NOT ESTABLISH');
line('- It does not attribute the second NO-FIELD member. Three keys have now failed to (his two, my one).');
line('- The WRITE_VERB regex in Q5 is deliberately broad (it treats any > or >> as a write). A broad');
line('  key makes a ZERO stronger and a non-zero weaker; the zero is the cell being read, so the');
line('  direction is conservative. Any non-zero it returns would need hand-checking before it counts.');
line('- It does not re-run the memory-merge history search. Theseus answered §6 86/86 by mechanism');
line('  (memory-merge.mjs:251 is unlinkSync); this arm does not re-derive that and does not claim it.');
line('- No sweep figure and no npm test figure is produced or implied by this arm.');

import { writeFileSync } from 'node:fs';
writeFileSync(new URL('./captures/arm.txt', import.meta.url), out.join('\n') + '\n');
