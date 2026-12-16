#!/usr/bin/env node
/**
 * unit-633 `regeneratestherecord` — ARM. Committed before it is run.
 *
 * Drives every counted cell in `PRE-REGISTRATION.md`:
 *
 *   P0  known positive for the enclosure resolver, BOTH directions, over a synthetic fixture whose
 *       third cell is the one that separates CONTAINMENT from PROXIMITY.
 *   P1  Theseus's §2 — every scheduling primitive in packages/server/src with its enclosing handler.
 *   P2  his §3 — the regenerate handler's span, and whether it inserts a `'user'` row.
 *   P3  his §4 — the 7 streamClaude* call sites, 5-of-7 / 2-of-7 by enclosing handler.
 *   P4  mine — what regeneration does to the record: hard delete? any tombstone column?
 *   P5  mine — what else points at the rows it deletes: FK, cascade, pragma, live orphan count.
 *
 * ## Instrument
 *
 * No hand-rolled brace or paren scan. Every depth walk is `scripts/lib/decl-body.mjs`'s
 * `parenSpanEnd` over `scripts/lib/strip-source.mjs`'s `stripSource(src, true)` reading (comments
 * AND strings blanked, length preserved), and every slice is taken from the original source. The
 * route literal is read from the `stripSource(src, false)` reading (comments blanked, strings kept),
 * which indexes identically. This is a composition of the shared readers, not a fourth scanner —
 * `decl-body.mjs`'s own header is the reason.
 *
 * A handler's SPAN here is the full argument list of its `app.<verb>(` call: `[parenOpen,
 * parenClose]`. That is a superset of the callback body by exactly the route literal, and it cannot
 * mis-slice a parameter-list brace, which is the failure the shared reader exists to prevent. Stated
 * so a later reader does not mistake it for the callback body.
 *
 * Read-only throughout. The one DB cell opens `klatch.db` with `readonly: true`; nothing in this
 * file writes to a database, and nothing in it writes to any tracked file.
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { declBodies } from '../../../scripts/lib/decl-body.mjs';

const ROOT = join(import.meta.dirname, '..', '..', '..');
const SERVER_SRC = join(ROOT, 'packages', 'server', 'src');

const lineOf = (/** @type {string} */ src, /** @type {number} */ off) =>
  src.slice(0, off).split('\n').length;
const lineTextAt = (/** @type {string} */ src, /** @type {number} */ off) =>
  src.split('\n')[lineOf(src, off) - 1] ?? '';

/**
 * Every `app.<verb>(...)` registration in `src`, as `{ verb, route, start, end, line, endLine }`.
 * `start`/`end` are the indices of the call's own `(` and its matching `)`.
 */
function handlerSpans(/** @type {string} */ src) {
  const blank = stripSource(src, true);
  const kept = stripSource(src, false);
  const re = /\bapp\.(get|post|put|patch|delete|all|use)\s*\(/g;
  const out = [];
  let m;
  while ((m = re.exec(blank)) !== null) {
    const parenOpen = m.index + m[0].length - 1;
    const parenClose = parenSpanEnd(blank, parenOpen);
    if (parenClose === -1) {
      out.push({ verb: m[1], route: null, start: parenOpen, end: null, line: lineOf(src, parenOpen), endLine: null, refused: 'paren never closes' });
      continue;
    }
    // Route literal: first quoted string inside the call, read from the strings-KEPT reading.
    const head = kept.slice(parenOpen, Math.min(parenClose, parenOpen + 300));
    const q = head.match(/['"`]([^'"`]*)['"`]/);
    out.push({
      verb: m[1], route: q ? q[1] : null,
      start: parenOpen, end: parenClose,
      line: lineOf(src, parenOpen), endLine: lineOf(src, parenClose),
    });
  }
  return out;
}

const enclosing = (/** @type {{start:number,end:number|null}[]} */ spans, /** @type {number} */ off) =>
  spans.find((s) => s.end !== null && off > s.start && off < s.end) ?? null;

function tsFiles(/** @type {string} */ dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) { out.push(...tsFiles(p)); continue; }
    if (/\.(ts|tsx|mts)$/.test(name) && !/\.d\.ts$/.test(name)) out.push(p);
  }
  return out.sort();
}

let fail = 0;
const say = (/** @type {string} */ s) => console.log(s);
const cell = (/** @type {string} */ id, /** @type {boolean} */ ok, /** @type {string} */ what) => {
  if (!ok) fail++;
  say(`  ${ok ? 'PASS' : 'FAIL'}  ${id}  ${what}`);
};

// ─────────────────────────────────────────────────────────────────────────────
say('=== P0 — known positive for the enclosure resolver, both directions ===');
{
  const fixture = [
    "import { Hono } from 'hono';",                     // 1 — module top level
    "const app = new Hono();",                          // 2 — module top level
    "app.get('/alpha', async (c) => {",                 // 3
    "  const note = 'app.post( inside a string';",      // 4 — a registration-shaped STRING
    "  if (true) { log('{ brace in a string }'); }",    // 5
    "  return c.json({ ok: true });",                   // 6
    "});",                                              // 7
    "const BETWEEN = 1; // after alpha, before beta",   // 8 — the proximity discriminator
    "app.post('/beta', async (c) => {",                 // 9
    "  return c.json({ ok: false });",                  // 10
    "});",                                              // 11
  ].join('\n');
  const spans = handlerSpans(fixture);
  const offOf = (/** @type {string} */ needle) => fixture.indexOf(needle);

  cell('P0-spans', spans.length === 2 && spans[0].route === '/alpha' && spans[1].route === '/beta',
    `2 registrations found, routes ${JSON.stringify(spans.map((s) => s.route))} (the string on line 4 must NOT become a third)`);

  const inside = enclosing(spans, offOf("return c.json({ ok: true })"));
  cell('P0a-positive', inside?.route === '/alpha',
    `a line lexically inside the first handler resolves to ${JSON.stringify(inside?.route ?? null)} (want '/alpha')`);

  const top = enclosing(spans, offOf("import { Hono }"));
  cell('P0b-negative', top === null,
    `a module-top-level line resolves to ${JSON.stringify(top?.route ?? null)} (want null — the negative direction must be reachable)`);

  const between = enclosing(spans, offOf('const BETWEEN'));
  cell('P0c-containment-not-proximity', between === null,
    `module-level code BETWEEN two handlers resolves to ${JSON.stringify(between?.route ?? null)} (want null; a proximity key answers '/alpha' here)`);
}

// ─────────────────────────────────────────────────────────────────────────────
say('');
say('=== P1 — his §2: every scheduling primitive in packages/server/src, with enclosure ===');
const SCHED = [
  ['setTimeout', /\bsetTimeout\s*\(/g],
  ['setInterval', /\bsetInterval\s*\(/g],
  ['setImmediate', /\bsetImmediate\s*\(/g],
  ['process.nextTick', /\bprocess\.nextTick\s*\(/g],
  ['queueMicrotask', /\bqueueMicrotask\s*\(/g],
  ['cron', /\bcron\b/gi],
];
const schedHits = [];
const files = tsFiles(SERVER_SRC);
say(`  population: ${files.length} .ts file(s) under packages/server/src`);
for (const f of files) {
  const src = readFileSync(f, 'utf8');
  const blank = stripSource(src, true);
  const spans = handlerSpans(src);
  for (const [name, re0] of SCHED) {
    const re = new RegExp(re0.source, re0.flags);
    let m;
    while ((m = re.exec(blank)) !== null) {
      const enc = enclosing(spans, m.index);
      schedHits.push({
        file: relative(ROOT, f), name, line: lineOf(src, m.index),
        enclosing: enc ? `${enc.verb} ${enc.route} @${enc.line}` : null,
        text: lineTextAt(src, m.index).trim().slice(0, 100),
      });
    }
  }
}
for (const h of schedHits) {
  say(`    ${h.file}:${h.line}  ${h.name.padEnd(15)}  enclosing=${h.enclosing ?? 'NONE (module level)'}`);
  say(`        | ${h.text}`);
}
const msgs = schedHits.filter((h) => h.file.endsWith('routes/messages.ts'));
const timeouts = msgs.filter((h) => h.name === 'setTimeout');
const intervals = msgs.filter((h) => h.name === 'setInterval');
cell('P1a-count', timeouts.length === 1 && intervals.length === 1,
  `routes/messages.ts: ${timeouts.length} setTimeout (lines ${timeouts.map((h) => h.line)}), ${intervals.length} setInterval (lines ${intervals.map((h) => h.line)}) — registered 1 and 1 at :516 and :609`);
cell('P1a-lines', timeouts[0]?.line === 516 && intervals[0]?.line === 609,
  `his line numbers: setTimeout@${timeouts[0]?.line}, setInterval@${intervals[0]?.line}`);
cell('P1a-enclosure', [...timeouts, ...intervals].every((h) => h.enclosing?.includes('/messages/:id/stream')),
  `both resolve inside the stream handler: ${JSON.stringify([...timeouts, ...intervals].map((h) => h.enclosing))}`);
const exotic = schedHits.filter((h) => ['setImmediate', 'process.nextTick', 'queueMicrotask', 'cron'].includes(h.name));
cell('P1b-none-exotic', exotic.length === 0,
  `setImmediate/nextTick/queueMicrotask/cron anywhere under packages/server/src: ${exotic.length}${exotic.length ? ' → ' + JSON.stringify(exotic.map((h) => `${h.file}:${h.line} ${h.name}`)) : ''}`);
const moduleLevel = schedHits.filter((h) => ['setTimeout', 'setInterval'].includes(h.name) && h.enclosing === null);
cell('P1c-none-at-module-level', moduleLevel.length === 0,
  `timers resolving to NO enclosing handler (started at module load): ${moduleLevel.length}${moduleLevel.length ? ' → ' + JSON.stringify(moduleLevel.map((h) => `${h.file}:${h.line} ${h.name}`)) : ''}`);
const outside = schedHits.filter((h) => ['setTimeout', 'setInterval'].includes(h.name) && !h.file.endsWith('routes/messages.ts'));
say(`  REPORTED, not predicted — setTimeout/setInterval outside routes/messages.ts: ${outside.length}`);
for (const h of outside) say(`      ${h.file}:${h.line} ${h.name} enclosing=${h.enclosing ?? 'NONE'}`);

// ─────────────────────────────────────────────────────────────────────────────
say('');
say('=== P2/P3 — his §3 and §4: which handler spans insert a `user` row ===');
const MESSAGES = join(SERVER_SRC, 'routes', 'messages.ts');
const msgSrc = readFileSync(MESSAGES, 'utf8');
const msgKept = stripSource(msgSrc, false);
const msgBlank = stripSource(msgSrc, true);
const msgSpans = handlerSpans(msgSrc);
say(`  routes/messages.ts: ${msgSpans.length} registrations`);
for (const s of msgSpans) say(`    ${String(s.line).padStart(4)}–${s.endLine}  ${s.verb.toUpperCase()} ${s.route}`);

/** Every message-creating call inside [start,end), with the full argument text of that call. */
function creatorsIn(start, end) {
  const re = /\b(createMessage|createMessagePair|insertMessage|addMessage)\s*\(|INSERT\s+INTO\s+messages/gi;
  re.lastIndex = start;
  const out = [];
  let m;
  while ((m = re.exec(msgBlank)) !== null && m.index < end) {
    const isCall = Boolean(m[1]);
    let argText = '';
    if (isCall) {
      const open = m.index + m[0].length - 1;
      const close = parenSpanEnd(msgBlank, open);
      argText = close === -1 ? '' : msgKept.slice(open, close + 1);
    } else {
      argText = msgKept.slice(m.index, Math.min(end, m.index + 400));
    }
    out.push({ kind: m[1] ?? 'INSERT INTO messages', line: lineOf(msgSrc, m.index), argText });
  }
  return out;
}
const USER_ROLE = /(^|[^A-Za-z_])['"`]user['"`]/;
const spanReport = [];
for (const s of msgSpans) {
  if (s.end === null) continue;
  const creators = creatorsIn(s.start, s.end);
  const userRows = creators.filter((c) => USER_ROLE.test(c.argText));
  const deletes = [];
  const dre = /\b(deleteMessage|deleteMessages|deleteMessagesAfter|clearMessages|deleteAssistantMessages|deleteMessagesFrom)\w*\s*\(|DELETE\s+FROM\s+(\w+)/gi;
  dre.lastIndex = s.start;
  let d;
  while ((d = dre.exec(msgBlank)) !== null && d.index < s.end) {
    deletes.push({ what: d[1] ?? `DELETE FROM ${d[2]}`, line: lineOf(msgSrc, d.index), text: lineTextAt(msgSrc, d.index).trim().slice(0, 120) });
  }
  spanReport.push({ ...s, creators, userRows, deletes });
}
for (const s of spanReport) {
  say(`    ${s.verb.toUpperCase()} ${s.route} @${s.line}-${s.endLine}: creators=${s.creators.length} userRow=${s.userRows.length} deletes=${s.deletes.length}`);
  for (const c of s.creators) say(`        create ${c.kind}@${c.line} user-role=${USER_ROLE.test(c.argText)}`);
  for (const d of s.deletes) say(`        delete ${d.what}@${d.line} | ${d.text}`);
}
const regen = spanReport.find((s) => (s.route ?? '').includes('regenerate'));
cell('P2-regen-found', Boolean(regen), `regenerate registration located: ${regen ? `${regen.verb.toUpperCase()} ${regen.route} @${regen.line}` : 'NOT FOUND'}`);
if (regen) {
  cell('P2a-no-user-row', regen.userRows.length === 0,
    `user-role inserts inside the regenerate span: ${regen.userRows.length} (his §3: 0)`);
  cell('P2c-has-delete', regen.deletes.length >= 1,
    `deletes inside the regenerate span: ${regen.deletes.length} → ${JSON.stringify(regen.deletes.map((d) => `${d.what}@${d.line}`))}`);
}
const withUser = spanReport.filter((s) => s.userRows.length >= 1);
cell('P2b-known-positive', withUser.length >= 1,
  `handler spans in this same file that DO insert a user row: ${withUser.length} → ${JSON.stringify(withUser.map((s) => `${s.route}@${s.line}`))} — without this, P2a's 0 is the extractor's`);

// P3 — the 7 call sites
const callRe = /\b(streamClaudeRoundtable|streamClaude)\s*\(/g;
const sites = [];
for (const f of files) {
  const src = readFileSync(f, 'utf8');
  const blank = stripSource(src, true);
  const spans = handlerSpans(src);
  const re = new RegExp(callRe.source, callRe.flags);
  let m;
  while ((m = re.exec(blank)) !== null) {
    const line = lineOf(src, m.index);
    const text = lineTextAt(src, m.index).trim();
    const isDef = /^(export\s+)?(async\s+)?function\s/.test(text) || /^(export\s+)?const\s/.test(text);
    sites.push({ file: relative(ROOT, f), line, name: m[1], isDef, text: text.slice(0, 90), enclosing: enclosing(spans, m.index) });
  }
}
const callSites = sites.filter((s) => !s.isDef);
say(`  streamClaude*/streamClaudeRoundtable: ${sites.length} grep lines, ${sites.length - callSites.length} definition(s), ${callSites.length} call site(s)`);
for (const s of callSites) {
  const enc = s.enclosing;
  const sr = enc ? spanReport.find((x) => x.line === enc.line) : null;
  s.userRow = sr ? sr.userRows.length >= 1 : null;
  say(`    ${s.file}:${s.line}  enclosing=${enc ? `${enc.verb} ${enc.route}@${enc.line}` : 'NONE'}  handler-inserts-user-row=${s.userRow}`);
}
const inMessages = callSites.filter((s) => s.file.endsWith('routes/messages.ts'));
const behindUser = inMessages.filter((s) => s.userRow === true);
const notBehind = inMessages.filter((s) => s.userRow === false);
cell('P3-census', callSites.length === 7, `call sites: ${callSites.length} (registered 7)`);
cell('P3-shape', behindUser.length === 5 && notBehind.length === 2,
  `in routes/messages.ts: ${behindUser.length} behind a user row, ${notBehind.length} not (his §4: 5 and 2)`);
cell('P3-both-in-regen', notBehind.length > 0 && notBehind.every((s) => s.enclosing?.route?.includes('regenerate')),
  `the not-behind sites are at lines ${JSON.stringify(notBehind.map((s) => s.line))}, enclosing ${JSON.stringify(notBehind.map((s) => s.enclosing?.route))} (his §3: :407 and :443, both regenerate)`);

// ─────────────────────────────────────────────────────────────────────────────
say('');
say('=== P4 — what regeneration does to the record ===');
const QUERIES = join(SERVER_SRC, 'db', 'queries.ts');
const qSrc = readFileSync(QUERIES, 'utf8');
const qBodies = declBodies(qSrc);
const bodyNamed = (/** @type {string} */ n) => qBodies.find((b) => b.name === n)?.body ?? null;
if (regen) {
  for (const d of regen.deletes) {
    const helper = d.what.replace(/\(.*$/, '');
    const body = bodyNamed(helper);
    if (body === null) { say(`    ${helper}: not declared in db/queries.ts in a form the shared reader matches`); continue; }
    const sql = [...body.matchAll(/(DELETE\s+FROM\s+\w+[^`'"]*)/gi)].map((m) => m[1].replace(/\s+/g, ' ').trim());
    const soft = /\b(deleted_at|is_deleted|tombstone|UPDATE\s+messages\s+SET)\b/i.test(body);
    say(`    ${helper} (db/queries.ts) → SQL ${JSON.stringify(sql)}  soft-delete markers in body: ${soft}`);
    cell(`P4a-${helper}-hard-delete`, sql.length >= 1 && !soft,
      `${helper} issues a hard DELETE and writes no tombstone`);
  }
  const insertsTombstone = /tombstone|replaced_by|superseded/i.test(msgKept.slice(regen.start, regen.end));
  cell('P4a-span-no-tombstone', insertsTombstone === false,
    `the regenerate span mentions no tombstone/replaced_by/superseded text`);
}
const INDEX = join(SERVER_SRC, 'db', 'index.ts');
const idxSrc = readFileSync(INDEX, 'utf8');
const TOMB = ['deleted_at', 'deleted', 'replaced_by', 'superseded_by', 'revision', 'version', 'regenerated_from'];
// The messages DDL: the CREATE TABLE statement naming messages, taken from the strings-kept reading.
const ddlOf = (/** @type {string} */ table) => {
  const re = new RegExp(`CREATE\\s+TABLE(?:\\s+IF\\s+NOT\\s+EXISTS)?\\s+${table}\\s*\\(`, 'gi');
  const out = [];
  let m;
  while ((m = re.exec(idxSrc)) !== null) {
    const open = m.index + m[0].length - 1;
    const close = parenSpanEnd(idxSrc, open);
    out.push({ line: lineOf(idxSrc, m.index), text: close === -1 ? idxSrc.slice(m.index, m.index + 600) : idxSrc.slice(m.index, close + 1) });
  }
  return out;
};
const msgDdls = ddlOf('messages');
const rebuildDdls = ddlOf('messages_rebuild');
say(`    CREATE TABLE messages: ${msgDdls.length} occurrence(s) at lines ${JSON.stringify(msgDdls.map((d) => d.line))}; messages_rebuild: ${rebuildDdls.length} at ${JSON.stringify(rebuildDdls.map((d) => d.line))}`);
const allMsgDdl = [...msgDdls, ...rebuildDdls].map((d) => d.text).join('\n');
const presentTomb = TOMB.filter((c) => new RegExp(`\\b${c}\\b`).test(allMsgDdl));
cell('P4b-no-tombstone-column', presentTomb.length === 0,
  `tombstone-capable columns in the messages DDL: ${JSON.stringify(presentTomb)} (registered: none of ${TOMB.join(', ')})`);
const cols = (allMsgDdl.match(/\n\s*(\w+)\s+(TEXT|INTEGER|REAL|BLOB)/gi) ?? []).map((s) => s.trim().split(/\s+/)[0]);
say(`    messages columns read off the DDL: ${JSON.stringify([...new Set(cols)])}`);

// ─────────────────────────────────────────────────────────────────────────────
say('');
say('=== P5 — what else points at the rows regeneration deletes ===');
const artDdl = ddlOf('message_artifacts').map((d) => d.text).join('\n');
say(`    message_artifacts DDL:\n${artDdl.split('\n').map((l) => '      ' + l).join('\n')}`);
const hasFk = /FOREIGN\s+KEY|REFERENCES\s+messages/i.test(artDdl);
const hasCascade = /ON\s+DELETE\s+CASCADE/i.test(artDdl);
cell('P5a-fk-without-cascade', hasFk && !hasCascade,
  `message_artifacts: FK to messages=${hasFk}, ON DELETE CASCADE=${hasCascade}`);
let pragmaHits = [];
for (const f of files) {
  const src = readFileSync(f, 'utf8');
  for (const m of src.matchAll(/foreign_keys/gi)) pragmaHits.push(`${relative(ROOT, f)}:${lineOf(src, m.index)} | ${lineTextAt(src, m.index).trim().slice(0, 90)}`);
}
cell('P5b-no-fk-pragma', pragmaHits.length === 0,
  `\`foreign_keys\` pragma mentions anywhere under packages/server/src: ${pragmaHits.length}${pragmaHits.length ? '\n          ' + pragmaHits.join('\n          ') : ''}`);
if (regen) {
  const span = msgKept.slice(regen.start, regen.end);
  const artDel = /message_artifacts/i.test(span);
  cell('P5c-no-artifact-delete', artDel === false,
    `the regenerate span mentions message_artifacts: ${artDel}`);
  for (const d of regen.deletes) {
    const body = bodyNamed(d.what.replace(/\(.*$/, ''));
    if (body) say(`      helper ${d.what} body mentions message_artifacts: ${/message_artifacts/i.test(body)}`);
  }
}
// P5d — reported, not predicted. Read-only.
const dbCandidates = [join(ROOT, 'klatch.db'), join(ROOT, 'packages', 'server', 'klatch.db'), join(ROOT, 'packages', 'server', 'data', 'klatch.db')];
const liveDb = dbCandidates.find((p) => existsSync(p)) ?? null;
if (!liveDb) {
  say(`    P5d REPORTED: no klatch.db found in this worktree at ${JSON.stringify(dbCandidates.map((p) => relative(ROOT, p)))} — cell NOT MEASURABLE here, and that is reported rather than scored.`);
} else {
  try {
    const { default: Database } = await import(join(ROOT, 'node_modules', 'better-sqlite3', 'lib', 'index.js'));
    const db = new Database(liveDb, { readonly: true, fileMustExist: true });
    const total = db.prepare('SELECT COUNT(*) AS n FROM message_artifacts').get().n;
    const orphan = db.prepare('SELECT COUNT(*) AS n FROM message_artifacts a WHERE NOT EXISTS (SELECT 1 FROM messages m WHERE m.id = a.message_id)').get().n;
    const msgCount = db.prepare('SELECT COUNT(*) AS n FROM messages').get().n;
    say(`    P5d REPORTED (read-only, ${relative(ROOT, liveDb)}): messages=${msgCount}, message_artifacts=${total}, artifacts whose message_id is absent from messages=${orphan}`);
    db.close();
  } catch (e) {
    say(`    P5d NOT MEASURABLE: ${e instanceof Error ? e.message : String(e)}`);
  }
}

say('');
say(`=== unit-633 arm: ${fail === 0 ? 'ALL COUNTED CELLS PASS' : `${fail} COUNTED CELL(S) FAILED`} ===`);
process.exit(0);
