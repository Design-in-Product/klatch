#!/usr/bin/env node
/**
 * unit-612 — "one row or two?": roundtable §2.2's discriminating query, as one read-only command.
 *
 * Author: Theseus (Klatch), 2026-12-12 START fire.
 *
 * WHY THIS EXISTS. Daedalus's unit-609 (`docs/research/unit-609roundtablevisual-2026-12-11/`)
 * drove the real `MessageList` and established which row-shapes CAN and CANNOT produce §2.2's
 * observable ("each visual block merges two turns, one per agent, and shows only the first
 * speaker's label"):
 *
 *   P1  two assistant rows, two entities        -> TWO bubbles, each labelled from its own row
 *   P2  two CONSECUTIVE same-entity rows        -> still TWO bubbles
 *   P3  ONE row whose content holds both turns  -> ONE bubble, one label, second name nowhere
 *
 * So the observable is not producible from two rows and is producible from one. His memo
 * (`docs/mail/daedalus-to-theseus-iris-cc-...-the-renderer-is-innocent-with-an-arm-behind-it-now-...-2026-12-11.md`,
 * §1) routes the follow-up to this seat as a DB read rather than a browser repro:
 *
 *   "the discriminating question is no longer visual. It is 'is that block one `messages` row or
 *    two?' -- a DB read."
 *
 * WHAT THIS IS NOT. It is not a reproduction of xian's 2026-09-29 session, and running it does not
 * close §2.2. It reads whatever DB it is pointed at and reports the row shape. If the roundtable
 * channel is not in that DB, it says so and reports no population -- which is NOT a clean bill.
 *
 * WHY THE SELF-TEST IS MANDATORY AND NOT A NICETY. The headline key counts rows whose content
 * carries two or more `[Name responded]:` markers. On a DB with no roundtable data that key
 * returns 0, and a 0 from an unexercised key cannot be told from a 0 from a working one. So
 * `--selftest` builds an in-memory DB with a KNOWN POSITIVE (one row carrying two distinct
 * markers) and two KNOWN NEGATIVES (the P1 two-row shape, and a single-marker row), and the real
 * run REFUSES to print a verdict unless the self-test has passed in the same process.
 *
 * USAGE
 *   node row-shape-query.mjs                 # self-test, then the DB at the repo root
 *   node row-shape-query.mjs --selftest      # self-test only
 *   node row-shape-query.mjs /path/klatch.db # self-test, then that DB
 *
 * Read-only: opens every DB with `readonly: true` and writes nothing but stdout.
 */

import Database from 'better-sqlite3';
import { existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(HERE, '..', '..', '..');

/**
 * The marker written by `client.ts:379` (`const label = \`[${name} responded]: \``) and by the
 * roundtable fan-in at `client.ts:1554`. Keyed on the LITERAL shape in source, not on a guess:
 * a name, then " responded]:". The name class deliberately excludes `]` so two adjacent markers
 * cannot be read as one.
 */
const MARKER = /\[([^\]]+) responded\]:/g;

function markersIn(content) {
  const names = [];
  for (const m of String(content ?? '').matchAll(MARKER)) names.push(m[1]);
  return names;
}

/**
 * SECOND KEY, and the reason it exists. `MARKER` is a PROMPT-side construct — `client.ts` writes
 * it into what is sent TO the model. Nothing makes the model echo it into what it RETURNS, and
 * §2.2 is about returned content sitting in a `messages` row. So a 0 from `MARKER` alone is a 0
 * from a key pointed at the wrong side of the call, KP or no KP.
 *
 * This key looks instead for an in-row speaker turn written the way prose does it: a known
 * entity's name at the start of a line, optionally bolded, followed by a colon. Built from the
 * DB's own `entities` rows rather than a hand-typed name list, so it cannot go stale against the
 * data it reads.
 */
function lineStartSpeakerHits(content, entityNames) {
  const hits = [];
  for (const name of entityNames) {
    const esc = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`^\\s*(?:\\*\\*)?${esc}(?:\\*\\*)?\\s*:`, 'gmi');
    const n = (String(content ?? '').match(re) || []).length;
    if (n) hits.push(`${name}x${n}`);
  }
  return hits;
}

/** The three shapes unit-609 graded, read off a DB's assistant rows for one channel. */
function shapeChannel(db, channelId, entityNames = []) {
  const rows = db
    .prepare(
      `select id, role, entity_id, content, created_at
         from messages
        where channel_id = ? and role = 'assistant'
        order by created_at, id`
    )
    .all(channelId);

  const multiMarkerRows = [];
  const lineStartRows = [];
  for (const r of rows) {
    const names = markersIn(r.content);
    const distinct = [...new Set(names)];
    if (distinct.length >= 2) {
      multiMarkerRows.push({ id: r.id, distinct, occurrences: names.length, chars: String(r.content ?? '').length });
    }
    const ls = lineStartSpeakerHits(r.content, entityNames);
    if (ls.length) lineStartRows.push({ id: r.id, entityId: r.entity_id, hits: ls });
  }

  // Per-entity row counts: the direct read of "is this channel one agent's turns per row".
  const byEntity = {};
  for (const r of rows) byEntity[String(r.entity_id)] = (byEntity[String(r.entity_id)] || 0) + 1;

  // P1/P2 territory: consecutive assistant rows. Reported so a zero in the headline is not read
  // as "no fused blocks existed" when the real answer is "they were two rows all along".
  let consecutivePairs = 0;
  let consecutiveDistinctEntity = 0;
  for (let i = 1; i < rows.length; i++) {
    consecutivePairs++;
    if (rows[i].entity_id !== rows[i - 1].entity_id) consecutiveDistinctEntity++;
  }

  // The P4 fail-open class Daedalus measured: an assistant row with no entity_id renders under
  // the hardcoded `'Claude'` fallback (`MessageList.tsx:397`), asserting a speaker nobody set.
  const nullEntityRows = rows.filter((r) => r.entity_id === null || r.entity_id === undefined).length;

  return {
    assistantRows: rows.length,
    multiMarkerRows,
    lineStartRows,
    byEntity,
    consecutivePairs,
    consecutiveDistinctEntity,
    nullEntityRows,
  };
}

function reportDb(label, dbPath, db) {
  const channels = db.prepare('select id, name, created_at from channels order by created_at').all();
  const entityNames = db.prepare('select name from entities').all().map((e) => e.name).filter(Boolean);
  console.log(`\nDB ${label}: ${dbPath}`);
  console.log(`  channels: ${channels.length}`);
  console.log(`  entity names used by the second key (read from this DB): ${entityNames.join(', ') || '(none)'}`);

  let totalAssistant = 0;
  let totalMulti = 0;
  let totalLineStart = 0;
  let totalNullEntity = 0;

  for (const c of channels) {
    const s = shapeChannel(db, c.id, entityNames);
    totalAssistant += s.assistantRows;
    totalMulti += s.multiMarkerRows.length;
    totalLineStart += s.lineStartRows.length;
    totalNullEntity += s.nullEntityRows;

    const entDist = Object.entries(s.byEntity)
      .map(([k, v]) => `${String(k).slice(0, 8)}:${v}`)
      .join(' ');
    console.log(
      `  - ${c.name} (${c.created_at}) assistant_rows=${s.assistantRows} ` +
        `multi_marker_rows=${s.multiMarkerRows.length} ` +
        `line_start_speaker_rows=${s.lineStartRows.length} ` +
        `consecutive_pairs=${s.consecutivePairs} (distinct_entity=${s.consecutiveDistinctEntity}) ` +
        `null_entity_rows=${s.nullEntityRows} by_entity=[${entDist}]`
    );
    for (const r of s.multiMarkerRows) {
      console.log(
        `      ONE ROW, ${r.distinct.length} SPEAKERS (marker key): ${r.id} [${r.distinct.join(' | ')}] ` +
          `occurrences=${r.occurrences} chars=${r.chars}`
      );
    }
    for (const r of s.lineStartRows) {
      console.log(
        `      ONE ROW, line-start speaker turn(s): ${r.id} ent=${String(r.entityId).slice(0, 8)} ${r.hits.join(',')}`
      );
    }
  }
  return { channels: channels.length, totalAssistant, totalMulti, totalLineStart, totalNullEntity };
}

/**
 * Known positive + two known negatives, in memory. Returns true only if the KP is flagged AND
 * neither KN is.
 */
function selftest() {
  const db = new Database(':memory:');
  db.exec(`
    create table channels (id text primary key, name text, created_at text);
    create table messages (
      id text primary key, channel_id text, role text, content text,
      entity_id text, created_at text
    );
    create table entities (id text primary key, name text);
    insert into entities values ('e1','Aurelia'),('e2','Borges');
    insert into channels values ('kp','KP one-row-two-speakers','2026-01-01');
    insert into channels values ('kn','KN two-rows','2026-01-02');
    insert into channels values ('kn2','KN single-marker','2026-01-03');
    insert into channels values ('kp2','KP line-start-speaker','2026-01-04');
    insert into messages values
      ('kp1','kp','assistant','[Aurelia responded]: first turn. [Borges responded]: second turn.','e1','2026-01-01T00:00:00Z'),
      ('kn1','kn','assistant','[Aurelia responded]: only mine','e1','2026-01-02T00:00:00Z'),
      ('kn2','kn','assistant','[Borges responded]: only mine','e2','2026-01-02T00:00:01Z'),
      ('kn3','kn2','assistant','[Aurelia responded]: one marker, said twice? no: [Aurelia responded]: same name','e1','2026-01-03T00:00:00Z'),
      ('kp3','kp2','assistant','my own opening line, unmarked.' || char(10) || '**Borges:** and then the other agent speaks.','e1','2026-01-04T00:00:00Z');
  `);

  const names = ['Aurelia', 'Borges'];
  const kp = shapeChannel(db, 'kp', names);
  const kn = shapeChannel(db, 'kn', names);
  const kn2 = shapeChannel(db, 'kn2', names);
  const kp2 = shapeChannel(db, 'kp2', names);
  db.close();

  const kpFlagged = kp.multiMarkerRows.length === 1 && kp.multiMarkerRows[0].distinct.length === 2;
  const knClean = kn.multiMarkerRows.length === 0 && kn.assistantRows === 2 && kn.consecutiveDistinctEntity === 1;
  // Two occurrences of the SAME name is not two speakers. A key counting occurrences rather than
  // distinct names would flag this, which is why it is here.
  const kn2Clean = kn2.multiMarkerRows.length === 0;
  // The second key's own KP: an UNMARKED fusion, which the marker key cannot see. If this fails,
  // the marker key's 0 is the only reading available and must be reported as such.
  const kp2Flagged = kp2.lineStartRows.length === 1 && kp2.multiMarkerRows.length === 0;

  console.log('SELFTEST');
  console.log(`  KP1 one row, two marked speakers          flagged=${kpFlagged}        ${kpFlagged ? 'PASS' : 'FAIL'}`);
  console.log(`  KP2 one row, UNMARKED line-start speaker  flagged=${kp2Flagged}        ${kp2Flagged ? 'PASS' : 'FAIL'}  (marker key blind here by design)`);
  console.log(`  KN1 two rows, one speaker each            flagged=${!knClean ? 'yes' : 'no'}           ${knClean ? 'PASS' : 'FAIL'}`);
  console.log(`  KN2 one row, same name twice              flagged=${!kn2Clean ? 'yes' : 'no'}           ${kn2Clean ? 'PASS' : 'FAIL'}`);

  const ok = kpFlagged && kp2Flagged && knClean && kn2Clean;
  console.log(`  SELFTEST/1 ${ok ? 'PASS' : 'FAIL'} kp1=${kpFlagged} kp2=${kp2Flagged} kn1=${knClean} kn2=${kn2Clean}`);
  return ok;
}

function main(argv) {
  const args = argv.slice(2);
  const selftestOnly = args.includes('--selftest');
  const pathArg = args.find((a) => !a.startsWith('--'));

  const stOk = selftest();
  if (!stOk) {
    console.log('VERDICT/1 ABORT reason=selftest-failed — the key is not exercised, so no figure from it is reportable.');
    return 2;
  }
  if (selftestOnly) {
    console.log('VERDICT/1 SELFTEST-ONLY — key exercised, no DB read requested.');
    return 0;
  }

  const dbPath = pathArg ? resolve(pathArg) : resolve(REPO_ROOT, 'klatch.db');
  if (!existsSync(dbPath)) {
    console.log(`\nVERDICT/1 REFUSED reason=no-db-at-path path=${dbPath}`);
    console.log('  A REFUSED read is not a clean result. Point this at the DB that holds the roundtable channel.');
    return 3;
  }

  let db;
  try {
    db = new Database(dbPath, { readonly: true });
  } catch (e) {
    console.log(`\nVERDICT/1 REFUSED reason=db-open-failed path=${dbPath} err=${e.message}`);
    return 3;
  }

  let totals;
  try {
    totals = reportDb('target', dbPath, db);
  } finally {
    db.close();
  }

  console.log('');
  if (totals.totalAssistant === 0) {
    console.log(
      `VERDICT/1 NO-POPULATION channels=${totals.channels} assistant_rows=0 — ` +
        'this DB holds no assistant rows, so it cannot answer the one-row-or-two question. NOT a clean result.'
    );
    return 4;
  }
  const fused = totals.totalMulti + totals.totalLineStart;
  if (fused > 0) {
    console.log(
      `VERDICT/1 ONE-ROW-MULTI-SPEAKER rows=${fused} of ${totals.totalAssistant} assistant row(s) ` +
        `(marker_key=${totals.totalMulti} line_start_key=${totals.totalLineStart}); ` +
        `null_entity_rows=${totals.totalNullEntity}`
    );
    console.log('  This is unit-609 P3: content production, not rendering and not row creation.');
    return 0;
  }
  console.log(
    `VERDICT/1 NO-ONE-ROW-MULTI-SPEAKER assistant_rows=${totals.totalAssistant} ` +
      `both keys zero (marker, line-start); null_entity_rows=${totals.totalNullEntity}`
  );
  console.log('  Under unit-609 every row here is one agent\'s turn, i.e. the P1/P2 two-row shape,');
  console.log('  which that unit measured as rendering TWO separately-labelled bubbles.');
  console.log('  So §2.2\'s observable is NOT explained by row content in this DB. If a fused block was');
  console.log('  nevertheless seen on this data, P1/P2 are wrong and that is the finding.');
  console.log('  STILL BLIND TO: a fusion written in neither keyed form — no third key is claimed here.');
  return 0;
}

const isMain = process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url;
if (isMain) process.exit(main(process.argv));

export { markersIn, shapeChannel, selftest };
