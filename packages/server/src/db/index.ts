import Database from 'better-sqlite3';
import { randomUUID } from 'crypto';
import { resolveDbPath } from '../dbPath.js';
import { DEFAULT_MODEL, DEFAULT_ENTITY_ID, ENTITY_COLORS, MODEL_ALIASES, DEFAULT_INTERACTION_MODE, DEFAULT_CHANNEL_PREAMBLE } from '@klatch/shared';

let db: Database.Database;

export function getDb(): Database.Database {
  if (!db) {
    // Resolved HERE, not at module scope. ESM hoists `index.ts`'s import of this
    // file above its `dotenv.config()` call, so a module-scope read happened
    // before `.env` was loaded and a `KLATCH_DB` line in `.env` was inert. See
    // `dbPath.ts` for the drive that found it.
    db = new Database(resolveDbPath(process.env.KLATCH_DB));
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    applySchema(db);
  }
  return db;
}

/**
 * Bring one handle up to the current schema: create what is missing, migrate
 * what is behind. This is what `getDb()` does to the process's own database, and
 * it is exported so a caller can do it to a handle the singleton never sees.
 *
 * The reason it is exported is `schema-delta.ts`: the backfill tool needs to
 * answer *what would this run add to the file I was pointed at* before it writes
 * anything, and the only honest answer is the one the real migration code gives.
 * A hand-maintained list of expected tables and columns would be a second schema
 * definition, correct on the day it was typed and silently wrong one migration
 * later.
 *
 * Writes. Pass a handle on a copy unless you mean to migrate the original.
 */
export function applySchema(target: Database.Database): void {
  initSchema(target);
  runMigrations(target);
}

function initSchema(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS channels (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      system_prompt TEXT NOT NULL DEFAULT '',
      model TEXT NOT NULL DEFAULT '${DEFAULT_MODEL}',
      mode TEXT NOT NULL DEFAULT '${DEFAULT_INTERACTION_MODE}',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      channel_id TEXT NOT NULL REFERENCES channels(id),
      role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
      content TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'complete' CHECK (status IN ('complete', 'streaming', 'error', 'incomplete')),
      stop_reason TEXT,
      model TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_messages_channel_id ON messages(channel_id);

    CREATE TABLE IF NOT EXISTS entities (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      handle TEXT,
      model TEXT NOT NULL DEFAULT '${DEFAULT_MODEL}',
      system_prompt TEXT NOT NULL DEFAULT '',
      color TEXT NOT NULL DEFAULT '${ENTITY_COLORS[0]}',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS channel_entities (
      channel_id TEXT NOT NULL REFERENCES channels(id),
      entity_id TEXT NOT NULL REFERENCES entities(id),
      added_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (channel_id, entity_id)
    );

    -- Both prompts below are the shared constant, not a copy of its text.
    -- The channel one is load-bearing: assembly drops layer 4 only when
    -- isDefaultChannelPreamble() finds this exact string (claude/client.ts
    -- layer 4). A literal here that drifted from the constant would make the
    -- seeded channel resume carrying boilerplate at char 0 — the Round 161
    -- defect, re-created by a one-line edit, with every test still green.
    INSERT OR IGNORE INTO channels (id, name, system_prompt)
    VALUES ('default', 'general', '${DEFAULT_CHANNEL_PREAMBLE}');

    INSERT OR IGNORE INTO entities (id, name, model, system_prompt, color)
    VALUES ('${DEFAULT_ENTITY_ID}', 'Claude', '${DEFAULT_MODEL}', '${DEFAULT_CHANNEL_PREAMBLE}', '${ENTITY_COLORS[0]}');
  `);
}

function runMigrations(db: Database.Database) {
  // Add model column to channels if it doesn't exist
  const channelCols = db.prepare("PRAGMA table_info(channels)").all() as { name: string }[];
  if (!channelCols.some((c) => c.name === 'model')) {
    db.exec(`ALTER TABLE channels ADD COLUMN model TEXT NOT NULL DEFAULT '${DEFAULT_MODEL}'`);
  }

  // Add model column to messages if it doesn't exist
  const msgCols = db.prepare("PRAGMA table_info(messages)").all() as { name: string }[];
  if (!msgCols.some((c) => c.name === 'model')) {
    db.exec(`ALTER TABLE messages ADD COLUMN model TEXT`);
  }

  // Add entity_id column to messages if it doesn't exist
  if (!msgCols.some((c) => c.name === 'entity_id')) {
    db.exec(`ALTER TABLE messages ADD COLUMN entity_id TEXT`);
  }

  // Add mode column to channels if it doesn't exist
  if (!channelCols.some((c) => c.name === 'mode')) {
    db.exec(`ALTER TABLE channels ADD COLUMN mode TEXT NOT NULL DEFAULT '${DEFAULT_INTERACTION_MODE}'`);
  }

  // Migrate legacy model IDs to current versions
  for (const [oldId, newId] of Object.entries(MODEL_ALIASES)) {
    db.prepare('UPDATE channels SET model = ? WHERE model = ?').run(newId, oldId);
    db.prepare('UPDATE messages SET model = ? WHERE model = ?').run(newId, oldId);
  }

  // Add handle column to entities if it doesn't exist
  const entityCols = db.prepare("PRAGMA table_info(entities)").all() as { name: string }[];
  if (!entityCols.some((c) => c.name === 'handle')) {
    db.exec(`ALTER TABLE entities ADD COLUMN handle TEXT`);
  }

  // Add effort column to entities if it doesn't exist
  const entityCols2 = db.prepare("PRAGMA table_info(entities)").all() as { name: string }[];
  if (!entityCols2.some((c) => c.name === 'effort')) {
    db.exec(`ALTER TABLE entities ADD COLUMN effort TEXT NOT NULL DEFAULT 'high'`);
  }
  if (!entityCols2.some((c) => c.name === 'reflections')) {
    db.exec(`ALTER TABLE entities ADD COLUMN reflections TEXT NOT NULL DEFAULT '[]'`);
  }

  // ── Step 8: Import support ─────────────────────────────────

  // Add source tracking columns to channels
  if (!channelCols.some((c) => c.name === 'source')) {
    db.exec(`ALTER TABLE channels ADD COLUMN source TEXT DEFAULT 'native'`);
  }
  if (!channelCols.some((c) => c.name === 'source_metadata')) {
    db.exec(`ALTER TABLE channels ADD COLUMN source_metadata TEXT`);
  }

  // Add original IDs to messages for imported conversations
  // Re-read msgCols since we might have added columns above
  const msgCols2 = db.prepare("PRAGMA table_info(messages)").all() as { name: string }[];
  if (!msgCols2.some((c) => c.name === 'original_timestamp')) {
    db.exec(`ALTER TABLE messages ADD COLUMN original_timestamp TEXT`);
  }
  if (!msgCols2.some((c) => c.name === 'original_id')) {
    db.exec(`ALTER TABLE messages ADD COLUMN original_id TEXT`);
  }

  // Why a turn stopped, when it didn't stop cleanly. Nullable: every existing
  // row predates the distinction and its status stays whatever it already was.
  if (!msgCols2.some((c) => c.name === 'stop_reason')) {
    db.exec(`ALTER TABLE messages ADD COLUMN stop_reason TEXT`);
  }

  // The 'incomplete' status needs the status CHECK constraint widened. SQLite
  // cannot alter a CHECK in place, and every database created before this
  // change carries the three-value version — so the first truncated response
  // would throw a constraint error instead of being recorded. The only
  // supported fix is the table rebuild below (SQLite ALTER TABLE docs, §"Making
  // Other Kinds Of Table Schema Changes"). Guarded on the live schema text, so
  // it runs once per database and is a no-op for anything already rebuilt or
  // freshly created.
  const messagesSql = (db.prepare(
    `SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'messages'`
  ).get() as { sql: string } | undefined)?.sql;

  if (messagesSql && !messagesSql.includes("'incomplete'")) {
    // foreign_keys must be toggled outside a transaction to take effect, and
    // must be OFF so dropping the old table doesn't cascade message_artifacts
    // away. message_artifacts' own FK text names `messages`, so it re-resolves
    // to the rebuilt table after the rename.
    const fkWasOn = (db.pragma('foreign_keys', { simple: true }) as number) === 1;
    db.pragma('foreign_keys = OFF');
    try {
      db.transaction(() => {
        db.exec(`
          CREATE TABLE messages_rebuild (
            id TEXT PRIMARY KEY,
            channel_id TEXT NOT NULL REFERENCES channels(id),
            role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
            content TEXT NOT NULL DEFAULT '',
            status TEXT NOT NULL DEFAULT 'complete' CHECK (status IN ('complete', 'streaming', 'error', 'incomplete')),
            stop_reason TEXT,
            model TEXT,
            entity_id TEXT,
            original_timestamp TEXT,
            original_id TEXT,
            created_at TEXT NOT NULL DEFAULT (datetime('now'))
          );

          INSERT INTO messages_rebuild
            (id, channel_id, role, content, status, stop_reason, model, entity_id, original_timestamp, original_id, created_at)
          SELECT
            id, channel_id, role, content, status, stop_reason, model, entity_id, original_timestamp, original_id, created_at
          FROM messages;

          DROP TABLE messages;
          ALTER TABLE messages_rebuild RENAME TO messages;
        `);
      })();

      const violations = db.pragma('foreign_key_check') as unknown[];
      if (violations.length > 0) {
        throw new Error(
          `messages table rebuild left ${violations.length} foreign key violation(s); database not modified further`
        );
      }
    } finally {
      if (fkWasOn) db.pragma('foreign_keys = ON');
    }
  }

  // Create message_artifacts table for tool use, thinking, images from imports
  db.exec(`
    CREATE TABLE IF NOT EXISTS message_artifacts (
      id TEXT PRIMARY KEY,
      message_id TEXT NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
      type TEXT NOT NULL,
      tool_name TEXT,
      input_summary TEXT,
      content TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS idx_message_artifacts_message_id ON message_artifacts(message_id);
  `);

  // ── Phase 2: Compaction support ──────────────────────────────

  // Add compaction_state to channels for storing API compaction summaries
  const channelCols3 = db.prepare("PRAGMA table_info(channels)").all() as { name: string }[];
  if (!channelCols3.some((c) => c.name === 'compaction_state')) {
    db.exec(`ALTER TABLE channels ADD COLUMN compaction_state TEXT`);
  }

  // ── Step 8¾a: Projects table + project context injection ──────

  // First-class projects table — shared context across channels
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      instructions TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT 'native',
      source_metadata TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Add project_id FK column to channels (nullable — channels can be unlinked)
  const channelCols4 = db.prepare("PRAGMA table_info(channels)").all() as { name: string }[];
  if (!channelCols4.some((c) => c.name === 'project_id')) {
    db.exec(`ALTER TABLE channels ADD COLUMN project_id TEXT`);
  }

  // ── Sidebar redesign: chat/klatch type column ──────────────
  const channelCols5 = db.prepare("PRAGMA table_info(channels)").all() as { name: string }[];
  if (!channelCols5.some((c) => c.name === 'type')) {
    db.exec(`ALTER TABLE channels ADD COLUMN type TEXT NOT NULL DEFAULT 'chat'`);
  }

  // ── Ground rules, phase 1 (2026-11-03 ruling; scope: docs/ux/ground-rules-scope-2026-11-16.md)
  //
  // Its own column rather than a reuse of `system_prompt`. The two fields answer
  // different questions — Purpose is *why this room exists*, ground rules is *how
  // participants should behave in it* — and phases 2–3 of the ruling add a
  // save-as-default / offer-previous read path over ground rules alone. Sharing one
  // column would make that read path leak Purpose and a future "save as default"
  // on one field silently save the other.
  //
  // Nullable with no default: a channel that predates the field has no ground
  // rules, which is a different state from "" and must stay distinguishable from
  // it for phase 3 ("offer previous rules") to have anything to key on.
  const channelCols6 = db.prepare("PRAGMA table_info(channels)").all() as { name: string }[];
  if (!channelCols6.some((c) => c.name === 'ground_rules')) {
    db.exec(`ALTER TABLE channels ADD COLUMN ground_rules TEXT`);
  }

  // ── Ground rules, phase 2 (storage half) ───────────────────
  //
  // Saved ground-rules sets: what "save these as my default / as a named
  // template" writes, and what phase 3's "offer previous rules" reads. One
  // table, not a default slot plus a template table — `is_default` is a
  // designation on a saved set, because the ruling asks for one list with one
  // member marked and a separate slot would hold a second copy of the body.
  // Divergence from `docs/ux/ground-rules-scope-2026-11-16.md` and its cost:
  // `docs/research/ground-rules-phase2-2026-11-16/PRE-REG.md`.
  //
  // `name` nullable: an unnamed row is the "make these my default" gesture, a
  // named one is a template. Both can be the default.
  //
  // The partial unique index is the point of the shape. "At most one default"
  // enforced only in `createGroundRulesPreset` would hold exactly as long as
  // every writer goes through it — and `db/` has hand-written INSERTs in
  // scripts, tests and the import path. In the schema it holds against any
  // writer, including one that doesn't exist yet.
  db.exec(`
    CREATE TABLE IF NOT EXISTS ground_rules_presets (
      id TEXT PRIMARY KEY,
      name TEXT,
      body TEXT NOT NULL,
      is_default INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE UNIQUE INDEX IF NOT EXISTS idx_ground_rules_presets_default
      ON ground_rules_presets(is_default) WHERE is_default = 1;
  `);

  // ── Decision 1: MEMORY.md → project level ──────────────────
  const projectCols = db.prepare("PRAGMA table_info(projects)").all() as { name: string }[];
  if (!projectCols.some((c) => c.name === 'memory')) {
    db.exec(`ALTER TABLE projects ADD COLUMN memory TEXT NOT NULL DEFAULT ''`);
  }

  // ── Step 9: File attachment columns on message_artifacts ──
  const artifactCols = db.prepare("PRAGMA table_info(message_artifacts)").all() as { name: string }[];
  if (!artifactCols.some((c) => c.name === 'file_name')) {
    db.exec(`ALTER TABLE message_artifacts ADD COLUMN file_name TEXT`);
  }
  if (!artifactCols.some((c) => c.name === 'file_mime_type')) {
    db.exec(`ALTER TABLE message_artifacts ADD COLUMN file_mime_type TEXT`);
  }
  if (!artifactCols.some((c) => c.name === 'file_size_bytes')) {
    db.exec(`ALTER TABLE message_artifacts ADD COLUMN file_size_bytes INTEGER`);
  }
  if (!artifactCols.some((c) => c.name === 'file_storage_key')) {
    db.exec(`ALTER TABLE message_artifacts ADD COLUMN file_storage_key TEXT`);
  }

  // ── File Domain Model Phase 1: files + file_refs tables ─────

  db.exec(`
    CREATE TABLE IF NOT EXISTS files (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      size_bytes INTEGER NOT NULL,
      storage_key TEXT NOT NULL,
      created_by TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS file_refs (
      id TEXT PRIMARY KEY,
      file_id TEXT NOT NULL REFERENCES files(id),
      scope TEXT NOT NULL,
      scope_id TEXT NOT NULL,
      ref_type TEXT NOT NULL DEFAULT 'pinned',
      added_at TEXT NOT NULL DEFAULT (datetime('now')),
      added_by TEXT
    );

    CREATE INDEX IF NOT EXISTS idx_file_refs_scope ON file_refs(scope, scope_id);
    CREATE INDEX IF NOT EXISTS idx_file_refs_file ON file_refs(file_id);
  `);

  // Backfill: migrate existing message_artifacts (type='file') into files + file_refs
  const needsBackfill = db.prepare(
    `SELECT COUNT(*) as count FROM message_artifacts
     WHERE type = 'file' AND file_storage_key IS NOT NULL
     AND file_storage_key NOT IN (SELECT storage_key FROM files)`
  ).get() as { count: number };

  if (needsBackfill.count > 0) {
    const artifacts = db.prepare(
      `SELECT id, message_id, file_name, file_mime_type, file_size_bytes, file_storage_key, created_at
       FROM message_artifacts
       WHERE type = 'file' AND file_storage_key IS NOT NULL
       AND file_storage_key NOT IN (SELECT storage_key FROM files)`
    ).all() as {
      id: string; message_id: string; file_name: string;
      file_mime_type: string; file_size_bytes: number;
      file_storage_key: string; created_at: string;
    }[];

    const insertFile = db.prepare(
      'INSERT OR IGNORE INTO files (id, name, mime_type, size_bytes, storage_key, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    const insertRef = db.prepare(
      'INSERT INTO file_refs (id, file_id, scope, scope_id, ref_type, added_at, added_by) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );

    for (const a of artifacts) {
      const fileId = randomUUID();
      const refId = randomUUID();
      insertFile.run(fileId, a.file_name, a.file_mime_type, a.file_size_bytes, a.file_storage_key, 'user', a.created_at);
      insertRef.run(refId, fileId, 'message', a.message_id, 'pinned', a.created_at, 'user');
    }
  }

  // Ensure default entity exists (for existing databases being upgraded)
  const defaultEntity = db.prepare('SELECT id FROM entities WHERE id = ?').get(DEFAULT_ENTITY_ID);
  if (!defaultEntity) {
    db.prepare(
      'INSERT INTO entities (id, name, model, system_prompt, color) VALUES (?, ?, ?, ?, ?)'
    ).run(DEFAULT_ENTITY_ID, 'Claude', DEFAULT_MODEL, DEFAULT_CHANNEL_PREAMBLE, ENTITY_COLORS[0]);
  }

  // Auto-assign default entity to any channels that have no entities assigned
  const unassignedChannels = db.prepare(`
    SELECT c.id FROM channels c
    LEFT JOIN channel_entities ce ON c.id = ce.channel_id
    WHERE ce.channel_id IS NULL
  `).all() as { id: string }[];

  for (const ch of unassignedChannels) {
    db.prepare(
      'INSERT OR IGNORE INTO channel_entities (channel_id, entity_id) VALUES (?, ?)'
    ).run(ch.id, DEFAULT_ENTITY_ID);
  }
}
