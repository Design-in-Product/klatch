#!/usr/bin/env node
/**
 * unit-633 — POSTHOC 1. Committed before it is run. Two jobs, both forced by the arm's own failures.
 *
 * ## Why
 *
 * The arm failed five counted cells and **four of the five are my instrument's, not the tree's**:
 *
 * - `P1c` (28 timers "at module level") and `P3-census` (63 call sites vs. a registered 7) both come
 *   from one population defect: `packages/server/src` includes `__tests__/`, 212 files, and a test
 *   file has no `app.<verb>(` registration at all, so **every** site in it resolves to "no enclosing
 *   handler". The registered claim was about the *server*, and the population I handed the key was
 *   the server plus its suite. Re-driven here over the non-test population.
 * - `P3-shape` failed on a mis-keyed predicate of mine, not a wrong figure of his: his 5-of-7 is
 *   **tree-wide** (3 in `routes/messages.ts` behind a user row + 2 in `routes/files.ts`), and I
 *   compared `routes/messages.ts` alone against 5. Re-keyed here to resolve each site against **its
 *   own file's** handler spans.
 * - `P5a`/`P5b` are a genuine refutation of my hypothesis and need no re-drive: `message_artifacts`
 *   declares `REFERENCES messages(id) ON DELETE CASCADE` and `db/index.ts:16` issues
 *   `db.pragma('foreign_keys = ON')`. What a *source* read cannot settle is whether the cascade
 *   actually fires, so cell C below drives it live, in memory, with a known positive in BOTH
 *   directions (pragma ON → artifact gone; pragma OFF → artifact survives). Without the OFF arm, a
 *   `0` proves nothing about the pragma.
 *
 * Writes nothing to disk and opens no file-backed database.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parenSpanEnd, declBodies } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = join(import.meta.dirname, '..', '..', '..');
const SERVER_SRC = join(ROOT, 'packages', 'server', 'src');
const lineOf = (s, off) => s.slice(0, off).split('\n').length;

function handlerSpans(src) {
  const blank = stripSource(src, true);
  const kept = stripSource(src, false);
  const re = /\bapp\.(get|post|put|patch|delete|all|use)\s*\(/g;
  const out = [];
  let m;
  while ((m = re.exec(blank)) !== null) {
    const parenOpen = m.index + m[0].length - 1;
    const parenClose = parenSpanEnd(blank, parenOpen);
    if (parenClose === -1) continue;
    const q = kept.slice(parenOpen, Math.min(parenClose, parenOpen + 300)).match(/['"`]([^'"`]*)['"`]/);
    out.push({ verb: m[1], route: q ? q[1] : null, start: parenOpen, end: parenClose, line: lineOf(src, parenOpen) });
  }
  return out;
}
const enclosing = (spans, off) => spans.find((s) => off > s.start && off < s.end) ?? null;

function tsFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { out.push(...tsFiles(p)); continue; }
    if (/\.(ts|tsx|mts)$/.test(name) && !/\.d\.ts$/.test(name)) out.push(p);
  }
  return out.sort();
}
const isTest = (p) => /(^|\/)__tests__\//.test(p) || /\.test\.(ts|tsx|mts)$/.test(p);

let fail = 0;
const say = (s) => console.log(s);
const cell = (id, ok, what) => { if (!ok) fail++; say(`  ${ok ? 'PASS' : 'FAIL'}  ${id}  ${what}`); };

const all = tsFiles(SERVER_SRC).map((p) => relative(ROOT, p));
const prod = all.filter((p) => !isTest(p));
say(`=== population ===`);
say(`  all .ts under packages/server/src: ${all.length}`);
say(`  test files excluded:              ${all.length - prod.length}`);
say(`  non-test population:              ${prod.length}`);
say(`  KNOWN POSITIVE for the split: a test file must be IN \`all\` and OUT of \`prod\`, and a route file the reverse.`);
cell('POP-kp-test-excluded',
  all.some((p) => p.includes('__tests__/')) && !prod.some((p) => p.includes('__tests__/')),
  `__tests__ present in all=${all.some((p) => p.includes('__tests__/'))}, absent from prod=${!prod.some((p) => p.includes('__tests__/'))}`);
cell('POP-kp-route-kept', prod.includes('packages/server/src/routes/messages.ts'),
  `routes/messages.ts in the non-test population: ${prod.includes('packages/server/src/routes/messages.ts')}`);

say('');
say('=== A — P1c re-driven: timers with no enclosing handler, NON-TEST population ===');
const modLevel = [];
let timerTotal = 0;
for (const rel of prod) {
  const src = readFileSync(join(ROOT, rel), 'utf8');
  const blank = stripSource(src, true);
  const spans = handlerSpans(src);
  for (const m of blank.matchAll(/\b(setTimeout|setInterval)\s*\(/g)) {
    timerTotal++;
    const enc = enclosing(spans, m.index);
    const row = `${rel}:${lineOf(src, m.index)} ${m[1]} enclosing=${enc ? `${enc.verb} ${enc.route}@${enc.line}` : 'NONE'}`;
    say(`    ${row}`);
    if (!enc) modLevel.push(row);
  }
}
cell('A-P1c-none-at-module-level', modLevel.length === 0,
  `non-test timers resolving to NO enclosing handler: ${modLevel.length} of ${timerTotal} total${modLevel.length ? '\n          ' + modLevel.join('\n          ') : ''}`);

say('');
say('=== B — P3 re-keyed: each call site against ITS OWN file\'s handler spans ===');
const USER_ROLE = /(^|[^A-Za-z_])['"`]user['"`]/;
const CREATE = /\b(createMessage|createMessagePair|insertMessage|addMessage)\s*\(|INSERT\s+INTO\s+messages/gi;
function spanInsertsUserRow(src, blank, kept, span) {
  const re = new RegExp(CREATE.source, CREATE.flags);
  re.lastIndex = span.start;
  let m;
  while ((m = re.exec(blank)) !== null && m.index < span.end) {
    let argText;
    if (m[1]) {
      const open = m.index + m[0].length - 1;
      const close = parenSpanEnd(blank, open);
      argText = close === -1 ? '' : kept.slice(open, close + 1);
    } else {
      argText = kept.slice(m.index, Math.min(span.end, m.index + 400));
    }
    if (USER_ROLE.test(argText)) return { yes: true, at: lineOf(src, m.index) };
  }
  return { yes: false, at: null };
}
const rows = [];
for (const rel of prod) {
  const src = readFileSync(join(ROOT, rel), 'utf8');
  const blank = stripSource(src, true);
  const kept = stripSource(src, false);
  const spans = handlerSpans(src);
  for (const m of blank.matchAll(/\b(streamClaudeRoundtable|streamClaude)\s*\(/g)) {
    const line = lineOf(src, m.index);
    const text = (src.split('\n')[line - 1] ?? '').trim();
    const isDef = /^(export\s+)?(async\s+)?function\s/.test(text) || /^(export\s+)?const\s/.test(text);
    if (isDef) { say(`    DEFINITION ${rel}:${line}`); continue; }
    const enc = enclosing(spans, m.index);
    const u = enc ? spanInsertsUserRow(src, blank, kept, enc) : { yes: null, at: null };
    rows.push({ rel, line, enc, user: u.yes, userAt: u.at });
    say(`    ${rel}:${line}  enclosing=${enc ? `${enc.verb} ${enc.route}@${enc.line}` : 'NONE'}  user-row=${u.yes}${u.at ? `@${u.at}` : ''}`);
  }
}
const behind = rows.filter((r) => r.user === true);
const notBehind = rows.filter((r) => r.user === false);
const unresolved = rows.filter((r) => r.user === null);
cell('B-P3-census', rows.length === 7, `call sites in the non-test population: ${rows.length} (his census and mine: 7)`);
cell('B-P3-shape', behind.length === 5 && notBehind.length === 2 && unresolved.length === 0,
  `tree-wide: ${behind.length} behind a user row, ${notBehind.length} not, ${unresolved.length} outside any handler (his §4: 5 and 2)`);
cell('B-P3-split-by-file',
  behind.filter((r) => r.rel.endsWith('routes/messages.ts')).length === 3
  && behind.filter((r) => r.rel.endsWith('routes/files.ts')).length === 2,
  `the 5 split ${behind.filter((r) => r.rel.endsWith('routes/messages.ts')).length} messages.ts + ${behind.filter((r) => r.rel.endsWith('routes/files.ts')).length} files.ts (his §4 names files.ts:155 as the user-row insert)`);
cell('B-P3-both-not-behind-in-regen',
  notBehind.length === 2 && notBehind.every((r) => (r.enc?.route ?? '').includes('regenerate')),
  `not-behind sites: ${JSON.stringify(notBehind.map((r) => `${r.rel}:${r.line}`))} in ${JSON.stringify(notBehind.map((r) => r.enc?.route))}`);

say('');
say('=== C — does the declared cascade actually fire? Driven live, in memory, both directions ===');
{
  const { default: Database } = await import(join(ROOT, 'node_modules', 'better-sqlite3', 'lib', 'index.js'));
  const DDL = [
    `CREATE TABLE messages (id TEXT PRIMARY KEY, channel_id TEXT NOT NULL, role TEXT NOT NULL, content TEXT)`,
    `CREATE TABLE message_artifacts (id TEXT PRIMARY KEY, message_id TEXT NOT NULL REFERENCES messages(id) ON DELETE CASCADE, type TEXT NOT NULL, content TEXT)`,
  ];
  const run = (pragmaOn) => {
    const db = new Database(':memory:');
    if (pragmaOn) db.pragma('foreign_keys = ON');
    for (const s of DDL) db.exec(s);
    db.prepare(`INSERT INTO messages (id, channel_id, role, content) VALUES ('m1','c1','assistant','first answer')`).run();
    db.prepare(`INSERT INTO message_artifacts (id, message_id, type, content) VALUES ('a1','m1','tool_use','{}')`).run();
    const before = db.prepare('SELECT COUNT(*) AS n FROM message_artifacts').get().n;
    db.prepare(`DELETE FROM messages WHERE id = 'm1'`).run();
    const after = db.prepare('SELECT COUNT(*) AS n FROM message_artifacts').get().n;
    const fk = db.pragma('foreign_keys', { simple: true });
    db.close();
    return { before, after, fk };
  };
  const on = run(true);
  const off = run(false);
  say(`    pragma ON : foreign_keys=${on.fk}  artifacts before=${on.before} after=${on.after}`);
  say(`    pragma OFF: foreign_keys=${off.fk}  artifacts before=${off.before} after=${off.after}`);
  cell('C-cascade-fires-when-on', on.before === 1 && on.after === 0,
    `with foreign_keys ON, deleting the message removes its artifact (${on.before} → ${on.after})`);
  cell('C-cascade-inert-when-off', off.before === 1 && off.after === 1,
    `KNOWN NEGATIVE — with foreign_keys OFF the artifact SURVIVES (${off.before} → ${off.after}); without this arm the 0 above would not be attributable to the pragma`);
}
say('');
say('=== D — where the pragma that makes C apply is issued ===');
{
  const rel = 'packages/server/src/db/index.ts';
  const src = readFileSync(join(ROOT, rel), 'utf8');
  const kept = stripSource(src, false);
  const hits = [...kept.matchAll(/pragma\(\s*['"`]foreign_keys\s*=\s*ON['"`]/gi)].map((m) => lineOf(src, m.index));
  say(`    \`foreign_keys = ON\` issued at ${rel}: lines ${JSON.stringify(hits)}`);
  const bodies = declBodies(src);
  for (const h of hits) {
    const off = src.split('\n').slice(0, h - 1).join('\n').length;
    const owner = bodies.find((b) => b.bodyStart !== null && b.bodyEnd !== null && off > b.bodyStart && off < b.bodyEnd);
    say(`      line ${h} sits inside declaration: ${owner ? owner.name : 'NONE (module level / not a matched form)'}`);
  }
  cell('D-pragma-on-at-open', hits.length >= 1 && hits[0] <= 40,
    `the first \`foreign_keys = ON\` is at line ${hits[0]} — early enough to be the connection's own setup rather than a migration-only toggle`);
}

say('');
say(`=== unit-633 posthoc 1: ${fail === 0 ? 'ALL CELLS PASS' : `${fail} CELL(S) FAILED`} ===`);
process.exit(0);
