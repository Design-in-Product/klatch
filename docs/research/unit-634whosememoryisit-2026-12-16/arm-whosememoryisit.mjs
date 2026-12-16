#!/usr/bin/env node
/**
 * unit-634whosememoryisit — arm.
 *
 * Grades, against docs/research/unit-634whosememoryisit-2026-12-16/PRE-REGISTRATION.md:
 *   P1  KP/VOID gate on the authorship resolver (own-seat positive, other-seat positive, fabricated negative)
 *   P2  index coverage of the store, counted generously (either spelling of a link counts as covered)
 *   P3a authorship spread      P3b this seat's share      P3c declared-type census (a PROXY, see PREREG)
 *   P4  how many store files share the 2026-12-16T19:00 minute (circumstantial by construction)
 *
 * Reads only. Writes nothing anywhere: no writeFileSync, no mkdir. Captures are redirected at the shell.
 * Repo paths resolve off `git rev-parse --show-toplevel`, never off process.cwd() — unit-630's defect.
 *
 * DECLARED: MEMORY.md is itself one of the store's .md files, so the index is a member of the
 * population it indexes. It is excluded from the INDEXABLE population by name and the exclusion is
 * printed, rather than being left to a reader to notice from a figure that is one off.
 */

import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { homedir } from 'node:os';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const PROJECTS = join(homedir(), '.claude', 'projects');
const STORE = join(PROJECTS, '-Users-xian-Development-klatch', 'memory');
const SEAT_PREFIX = '-Users-xian-Development-klatch-worktrees-';
const THIS_SEAT = 'theseus';
const SEATS = ['theseus', 'daedalus', 'argus', 'iris', 'calliope', 'pard'];

const line = (s = '') => console.log(s);
const hdr = (s) => { line(); line('='.repeat(78)); line(s); line('='.repeat(78)); };

line(`REPO=${REPO}`);
line(`STORE=${STORE}`);
line(`clock: ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);

// ---------------------------------------------------------------- population
const files = readdirSync(STORE).filter((f) => f.endsWith('.md')).sort();
line(`POPULATION: ${files.length} .md files in the store`);
if (files.length === 0) { line('POP VOID — empty population, no cell may print a verdict'); process.exit(2); }

const projectDirs = readdirSync(PROJECTS);
line(`PROJECT DIRS SCANNED: ${projectDirs.length}`);

/** Resolve a session id to the project dirs whose transcript set contains it. */
function dirsForSession(id) {
  const out = [];
  for (const d of projectDirs) {
    try { if (existsSync(join(PROJECTS, d, `${id}.jsonl`))) out.push(d); } catch { /* unreadable dir */ }
  }
  return out;
}

/**
 * Five positively keyed states, no fall-through `else`.
 * A dir that is not a Klatch worktree is NON-SEAT-DIR, keyed positively rather than swept into
 * UNRESOLVED, because "we could not find it" and "we found it somewhere else" are different facts.
 */
function classify(sessionId, dirs) {
  if (sessionId === null) return { state: 'NO-FIELD', seat: null };
  if (dirs.length === 0) return { state: 'UNRESOLVED', seat: null };
  if (dirs.length > 1) return { state: 'AMBIGUOUS', seat: null };
  const d = dirs[0];
  if (d.startsWith(SEAT_PREFIX)) return { state: 'SEAT', seat: d.slice(SEAT_PREFIX.length) };
  return { state: 'NON-SEAT-DIR', seat: null };
}

// ------------------------------------------------------------------- parsing
const entries = files.map((f) => {
  const text = readFileSync(join(STORE, f), 'utf8');
  const fmEnd = text.indexOf('\n---', 4);
  const fm = text.startsWith('---') && fmEnd > 0 ? text.slice(4, fmEnd) : '';
  const grab = (k) => {
    const m = fm.match(new RegExp(`^\\s*${k}:\\s*"?([^"\\n]+?)"?\\s*$`, 'm'));
    return m ? m[1].trim() : null;
  };
  const st = statSync(join(STORE, f));
  return {
    file: f,
    hasFrontmatter: fm.length > 0,
    name: grab('name'),
    type: grab('type'),
    sessionId: grab('originSessionId'),
    modified: grab('modified'),
    mtimeIso: new Date(st.mtimeMs).toISOString(),
    bytes: Buffer.byteLength(text),
    namesSeat: Object.fromEntries(SEATS.map((s) => [s, new RegExp(s, 'i').test(text)])),
  };
});

const noFm = entries.filter((e) => !e.hasFrontmatter);
line(`FRONTMATTER: ${entries.length - noFm.length} parsed, ${noFm.length} without (${noFm.map((e) => e.file).join(', ') || 'none'})`);

// ------------------------------------------------------------------- P1 gate
hdr('P1 — KP / VOID GATE on the authorship resolver (forced, not counted)');
for (const e of entries) {
  e.dirs = e.sessionId ? dirsForSession(e.sessionId) : [];
  e.cls = classify(e.sessionId, e.dirs);
}
{
  const ownSeat = entries.filter((e) => e.cls.state === 'SEAT' && e.cls.seat === THIS_SEAT);
  const otherSeat = entries.filter((e) => e.cls.state === 'SEAT' && e.cls.seat !== THIS_SEAT);
  const fabricated = dirsForSession('00000000-0000-4000-8000-000000000000');

  line(`(a) resolves to own seat (${THIS_SEAT}): ${ownSeat.length}  ${ownSeat.length ? '-> ' + ownSeat[0].file : ''}`);
  line(`(b) resolves to another seat:          ${otherSeat.length}  ${otherSeat.length ? '-> ' + otherSeat[0].file + ' [' + otherSeat[0].cls.seat + ']' : ''}`);
  line(`(c) fabricated UUID resolves to:       ${fabricated.length} dirs ${JSON.stringify(fabricated)}`);

  const pass = ownSeat.length >= 1 && otherSeat.length >= 1 && fabricated.length === 0;
  line(`P1: ${pass ? 'PASSED — authorship census is readable, and NOT counted as a cell' : 'FAILED — authorship census is VOID per PREREG'}`);
  if (!pass) { line('VOID: stopping before any authorship figure is printed.'); process.exit(3); }
}

// ---------------------------------------------------------------------- P2
hdr('P2 — index coverage of the store (generous: either spelling counts as covered)');
{
  const INDEX = 'MEMORY.md';
  const idxPath = join(STORE, INDEX);
  if (!existsSync(idxPath)) { line(`P2 VOID — no ${INDEX} in the store`); }
  else {
    const idx = readFileSync(idxPath, 'utf8');
    const idxLines = idx.split('\n');
    const bulletLines = idxLines.filter((l) => /^\s*-\s*\[/.test(l));
    line(`${INDEX}: ${idxLines.length} lines, ${bulletLines.length} bullet lines starting "- ["`);

    // Link targets: markdown "](file.md)" pinned to .md, and wiki "[[name]]".
    const mdTargets = new Set([...idx.matchAll(/\]\(([^)]+?\.md)\)/g)].map((m) => m[1]));
    const wikiTargets = new Set([...idx.matchAll(/\[\[([^\]]+)\]\]/g)].map((m) => m[1].trim()));
    line(`distinct ](*.md) targets: ${mdTargets.size} · distinct [[wiki]] targets: ${wikiTargets.size}`);

    // name: slugs use hyphens; filenames use underscores. Accept BOTH spellings — the generous side.
    const norm = (s) => s.replace(/\.md$/, '').replace(/[-_]/g, '-').toLowerCase();
    const covered = new Set();
    for (const t of mdTargets) covered.add(norm(t));
    for (const t of wikiTargets) covered.add(norm(t));

    const indexable = entries.filter((e) => e.file !== INDEX);
    line(`INDEXABLE population: ${indexable.length}  (= ${entries.length} store files minus ${INDEX} itself, which is the index and cannot index itself)`);

    const uncovered = indexable.filter((e) => !covered.has(norm(e.file)) && !(e.name && covered.has(norm(e.name))));
    line(`COVERED: ${indexable.length - uncovered.length} · NOT LINKED FROM THE INDEX UNDER EITHER SPELLING: ${uncovered.length}`);
    for (const e of uncovered) line(`    UNINDEXED  ${e.file}   [name: ${e.name ?? 'MISSING'}] [type: ${e.type ?? 'MISSING'}] [${e.bytes} B]`);
    line(`P2 registered: >= 3 unindexed. MEASURED ${uncovered.length} -> ${uncovered.length >= 3 ? 'AS REGISTERED' : 'MISSED (against me)'}`);

    // Reported, not registered: index lines pointing at files that do not exist.
    const dangling = [...mdTargets].filter((t) => !entries.some((e) => norm(e.file) === norm(t)));
    line(`REPORTED, not registered — index ](*.md) targets with no file in the store: ${dangling.length}`);
    for (const d of dangling) line(`    DANGLING   ${d}`);

    // Reported, not registered: the store defect the index preamble declares (name: != filename).
    const mismatched = indexable.filter((e) => e.name && norm(e.name) !== norm(e.file));
    line(`REPORTED, not registered — files whose name: differs from the filename: ${mismatched.length} (the index preamble declares 8)`);
    for (const e of mismatched) line(`    NAME-NE-FILE  ${e.file}  name: ${e.name}`);
  }
}

// ---------------------------------------------------------------------- P3
hdr('P3a/P3b — authorship census (first authorship only; see PREREG limit 1)');
{
  const byState = {};
  for (const e of entries) byState[e.cls.state] = (byState[e.cls.state] ?? 0) + 1;
  line('STATE COUNTS (five positively keyed states, no fall-through):');
  for (const k of ['SEAT', 'UNRESOLVED', 'AMBIGUOUS', 'NO-FIELD', 'NON-SEAT-DIR']) line(`    ${k.padEnd(13)} ${byState[k] ?? 0}`);

  const seatEntries = entries.filter((e) => e.cls.state === 'SEAT');
  const bySeat = {};
  for (const e of seatEntries) bySeat[e.cls.seat] = (bySeat[e.cls.seat] ?? 0) + 1;
  line();
  line(`RESOLVED TO A SEAT: ${seatEntries.length} of ${entries.length}`);
  for (const [s, n] of Object.entries(bySeat).sort((a, b) => b[1] - a[1])) {
    line(`    ${s.padEnd(10)} ${String(n).padStart(3)}   ${(100 * n / seatEntries.length).toFixed(1)}% of resolved   ${(100 * n / entries.length).toFixed(1)}% of store`);
  }
  const over20 = Object.values(bySeat).filter((n) => n >= 20).length;
  line(`P3a registered: >= 2 seats with >= 20 each. MEASURED ${over20} -> ${over20 >= 2 ? 'AS REGISTERED' : 'MISSED'}`);
  const mine = bySeat[THIS_SEAT] ?? 0;
  const pct = seatEntries.length ? 100 * mine / seatEntries.length : 0;
  line(`P3b registered against me: theseus < 50% of resolved. MEASURED ${mine}/${seatEntries.length} = ${pct.toFixed(1)}% -> ${pct < 50 ? 'AS REGISTERED' : 'MISSED (against me, and it is the worse result)'}`);

  // Non-seat dirs, named: which project a shared memory was written from matters.
  const nonSeat = entries.filter((e) => e.cls.state === 'NON-SEAT-DIR');
  if (nonSeat.length) {
    line();
    line(`NON-SEAT-DIR entries, named rather than folded into any seat's count (${nonSeat.length}):`);
    const byDir = {};
    for (const e of nonSeat) byDir[e.dirs[0]] = (byDir[e.dirs[0]] ?? 0) + 1;
    for (const [d, n] of Object.entries(byDir).sort((a, b) => b[1] - a[1])) line(`    ${String(n).padStart(3)}  ${d}`);
  }
  const unres = entries.filter((e) => e.cls.state === 'UNRESOLVED');
  if (unres.length) {
    line();
    line(`UNRESOLVED (PREREG limit 2 — this is NOT "not a Klatch seat"): ${unres.length}`);
    for (const e of unres.slice(0, 12)) line(`    ${e.file}`);
    if (unres.length > 12) line(`    … and ${unres.length - 12} more`);
  }
}

hdr('P3c — declared type census. A PROXY for Daedalus\'s instrument/role line, not his sentence.');
{
  const byType = {};
  for (const e of entries) byType[e.type ?? 'MISSING'] = (byType[e.type ?? 'MISSING'] ?? 0) + 1;
  for (const [t, n] of Object.entries(byType).sort((a, b) => b[1] - a[1])) {
    line(`    ${String(t).padEnd(10)} ${String(n).padStart(3)}   ${(100 * n / entries.length).toFixed(1)}%`);
  }
  const fb = byType['feedback'] ?? 0;
  const p = 100 * fb / entries.length;
  line(`P3c registered: feedback >= 80% of ${entries.length}. MEASURED ${fb} = ${p.toFixed(1)}% -> ${p >= 80 ? 'AS REGISTERED' : 'MISSED'}`);
  line();
  line('CROSS-TAB — declared type x first author (read at the pair\'s grain, not the store\'s):');
  const seats = [...new Set(entries.filter((e) => e.cls.state === 'SEAT').map((e) => e.cls.seat))].sort();
  const types = Object.keys(byType).sort();
  line(`    ${''.padEnd(12)}${seats.map((s) => s.slice(0, 8).padStart(9)).join('')}${'other'.padStart(9)}`);
  for (const t of types) {
    const row = seats.map((s) => String(entries.filter((e) => (e.type ?? 'MISSING') === t && e.cls.state === 'SEAT' && e.cls.seat === s).length).padStart(9));
    const other = String(entries.filter((e) => (e.type ?? 'MISSING') === t && e.cls.state !== 'SEAT').length).padStart(9);
    line(`    ${t.padEnd(12)}${row.join('')}${other}`);
  }
}

hdr('REPORTED, not registered — which seats each entry NAMES in its body');
{
  for (const s of SEATS) {
    const n = entries.filter((e) => e.namesSeat[s]).length;
    line(`    names ${s.padEnd(10)} ${String(n).padStart(3)}   ${(100 * n / entries.length).toFixed(1)}% of ${entries.length}`);
  }
  const namesNone = entries.filter((e) => SEATS.every((s) => !e.namesSeat[s]));
  line(`    names NO seat at all: ${namesNone.length}`);
}

// ---------------------------------------------------------------------- P4
hdr('P4 — the 2026-12-16T19:00 minute. CIRCUMSTANTIAL BY CONSTRUCTION (PREREG limit 6).');
{
  const TARGET = '2026-12-16T19:00';
  const byMinute = {};
  for (const e of entries) {
    const key = (e.modified ?? e.mtimeIso).slice(0, 16);
    (byMinute[key] ??= []).push(e.file);
  }
  const sameMinute = byMinute[TARGET] ?? [];
  line(`files whose modified: minute is ${TARGET}  ->  ${sameMinute.length}`);
  for (const f of sameMinute) line(`    ${f}`);
  line();
  line('TOP modified-minutes in the store (a batch in one minute is one session\'s wrap; a lone file is not):');
  for (const [m, fs2] of Object.entries(byMinute).sort((a, b) => b[1].length - a[1].length).slice(0, 8)) {
    line(`    ${String(fs2.length).padStart(3)}  ${m}`);
  }
  line();
  const today = Object.entries(byMinute).filter(([m]) => m.startsWith('2026-12-16')).sort();
  line(`ALL 2026-12-16 modified-minutes (UTC; subtract 8 h for PT): ${today.length} distinct minutes, ${today.reduce((a, [, v]) => a + v.length, 0)} files`);
  for (const [m, fs2] of today) line(`    ${m}Z = ${String(Number(m.slice(11, 13)) - 8).padStart(2, '0')}:${m.slice(14, 16)} PT   ${fs2.length} file(s)   ${fs2.join(' , ')}`);
  line();
  line(`P4 registered against me: the ${TARGET} write was this seat's own START fire. The store records`);
  line('NO editor for any entry, so this arm reports the minute structure and NOTHING about who wrote it.');
}

hdr('END OF ARM');
