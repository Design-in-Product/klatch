#!/usr/bin/env node
/**
 * unit-633 — POSTHOC 2. Committed before it is run.
 *
 * Posthoc 1's cell C had a **dead known-negative**, and its own output is what shows it: the arm
 * labelled "pragma OFF" printed `foreign_keys=1`. I built that arm by *omitting* the
 * `pragma('foreign_keys = ON')` call, which is not the same thing as disabling it —
 * **better-sqlite3 enables foreign keys on every connection by default**, so the control was never
 * crippled and its `1 → 0` was the same measurement as the positive arm, not its complement.
 *
 * A declared cripple that no hook reads runs clean. Re-driven here with an EXPLICIT
 * `pragma('foreign_keys = OFF')`, and the default itself is measured rather than asserted.
 */

import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..', '..', '..');
let fail = 0;
const say = (s) => console.log(s);
const cell = (id, ok, what) => { if (!ok) fail++; say(`  ${ok ? 'PASS' : 'FAIL'}  ${id}  ${what}`); };

const { default: Database } = await import(join(ROOT, 'node_modules', 'better-sqlite3', 'lib', 'index.js'));
const DDL = [
  `CREATE TABLE messages (id TEXT PRIMARY KEY, channel_id TEXT NOT NULL, role TEXT NOT NULL, content TEXT)`,
  `CREATE TABLE message_artifacts (id TEXT PRIMARY KEY, message_id TEXT NOT NULL REFERENCES messages(id) ON DELETE CASCADE, type TEXT NOT NULL, content TEXT)`,
];

/** @param {'default'|'on'|'off'} mode */
const run = (mode) => {
  const db = new Database(':memory:');
  const atOpen = db.pragma('foreign_keys', { simple: true });
  if (mode === 'on') db.pragma('foreign_keys = ON');
  if (mode === 'off') db.pragma('foreign_keys = OFF');
  const afterSet = db.pragma('foreign_keys', { simple: true });
  for (const s of DDL) db.exec(s);
  db.prepare(`INSERT INTO messages (id, channel_id, role, content) VALUES ('m1','c1','assistant','first answer')`).run();
  db.prepare(`INSERT INTO message_artifacts (id, message_id, type, content) VALUES ('a1','m1','tool_use','{}')`).run();
  const before = db.prepare('SELECT COUNT(*) AS n FROM message_artifacts').get().n;
  db.prepare(`DELETE FROM messages WHERE id = 'm1'`).run();
  const after = db.prepare('SELECT COUNT(*) AS n FROM message_artifacts').get().n;
  db.close();
  return { atOpen, afterSet, before, after };
};

say('=== better-sqlite3 default, measured not assumed ===');
const d = run('default');
say(`    untouched connection: foreign_keys at open = ${d.atOpen}`);
cell('E-default-is-on', d.atOpen === 1,
  `better-sqlite3 opens with foreign_keys = ${d.atOpen}; this is why posthoc 1's "OFF" arm was never off`);

say('');
say('=== the cascade, with the control actually crippled ===');
const on = run('on');
const off = run('off');
say(`    explicit ON : set→${on.afterSet}  artifacts ${on.before} → ${on.after}`);
say(`    explicit OFF: set→${off.afterSet}  artifacts ${off.before} → ${off.after}`);
cell('E-cripple-took', off.afterSet === 0, `the OFF arm's pragma actually took: foreign_keys = ${off.afterSet}`);
cell('E-cascade-fires', on.before === 1 && on.after === 0, `ON: deleting the message removes its artifact (${on.before} → ${on.after})`);
cell('E-known-negative', off.before === 1 && off.after === 1,
  `OFF: the artifact SURVIVES (${off.before} → ${off.after}) — the 0 above is now attributable to the pragma and not to the DELETE`);

say('');
say(`=== unit-633 posthoc 2: ${fail === 0 ? 'ALL CELLS PASS' : `${fail} CELL(S) FAILED`} ===`);
process.exit(0);
