import Database from 'better-sqlite3';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { vi, beforeEach, afterAll } from 'vitest';
import { applySchema } from '../db/index.js';

// K2's import-path allowlist (routes/import.ts) restricts imports to
// ~/.claude/projects and ~/Downloads in production. Tests build fixtures
// under this file's own `fixtures/` directory and under os.tmpdir() (several
// tests hardcode `/tmp/...` directly, which os.tmpdir() isn't on macOS), so
// both are added here, once, via the same additive env-var lever production
// code already honors -- not by widening what the running server accepts.
const TEST_FIXTURES_ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');
process.env.KLATCH_EXTRA_IMPORT_ROOTS = [TEST_FIXTURES_ROOT, os.tmpdir(), '/tmp'].join(path.delimiter);

let testDb: Database.Database;

// Mock the db module so all queries use our in-memory DB.
//
// `getDb` is the whole point of the mock — every query under test must land on
// `testDb` and never on a file. `applySchema` is forwarded to the real one
// instead of being stubbed: it is a pure function of the handle it is given, it
// opens nothing by itself, and `db/schema-delta.ts` exists specifically to report
// what the *real* migration code would do. Stubbing it would leave
// `schemaDelta` calling `undefined` — and, worse, would make a test that passed
// against a stub look like evidence about the schema (round465).
vi.mock('../db/index.js', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../db/index.js')>();
  return {
    getDb: () => testDb,
    applySchema: actual.applySchema,
  };
});

function createFreshDb(): Database.Database {
  const db = new Database(':memory:');
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  // Production's own migration, not a second hand-typed definition of the
  // schema (board item 9, decided 2026-12-24: the two DDLs agreed on tables,
  // columns and PRAGMA attributes, differing only in column order — a drift
  // risk with no live defect, closed structurally rather than left open).
  applySchema(db);

  return db;
}

beforeEach(() => {
  if (testDb) {
    testDb.close();
  }
  testDb = createFreshDb();
});

afterAll(() => {
  if (testDb) {
    testDb.close();
  }
});

export { testDb };
