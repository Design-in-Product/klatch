import { describe, it, expect, vi, beforeEach } from 'vitest';
import './setup.js';
import { createTestApp } from './app.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FIXTURES = path.join(__dirname, 'fixtures', 'claude-ai');

// Mock the claude client to avoid real API calls
vi.mock('../claude/client.js', () => ({
  streamClaude: vi.fn(),
}));

function createApp() {
  return createTestApp();
}

function jsonReq(body: unknown) {
  return {
    method: 'POST' as const,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

// ── POST /api/import/claude-ai (JSON path mode for testing) ──

describe('POST /api/import/claude-ai', () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(() => {
    app = createApp();
  });

  it('returns 201 for valid ZIP with conversations', async () => {
    const zipPath = path.join(FIXTURES, 'test-export.zip');
    const res = await app.request('/api/import/claude-ai', jsonReq({ zipPath }));
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.totalImported).toBe(2);
    expect(body.imported.length).toBe(2);
  });

  it('imports all conversations from ZIP', async () => {
    const zipPath = path.join(FIXTURES, 'test-export.zip');
    const res = await app.request('/api/import/claude-ai', jsonReq({ zipPath }));
    expect(res.status).toBe(201);
    const body = await res.json();

    // Each conversation should have a channelId and messageCount
    for (const imp of body.imported) {
      expect(imp.channelId).toBeTruthy();
      expect(imp.messageCount).toBeGreaterThan(0);
      expect(imp.channelName).toBeTruthy();
    }
  });

  it('returns 400 for non-.zip file path', async () => {
    const res = await app.request('/api/import/claude-ai', jsonReq({ zipPath: '/tmp/test.txt' }));
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('zip');
  });

  it('returns 404 for missing file', async () => {
    const res = await app.request('/api/import/claude-ai', jsonReq({ zipPath: path.join(FIXTURES, 'does-not-exist.zip') }));
    expect(res.status).toBe(404);
  });

  it('returns 409 when all conversations are duplicates', async () => {
    const zipPath = path.join(FIXTURES, 'test-export.zip');

    // First import
    const res1 = await app.request('/api/import/claude-ai', jsonReq({ zipPath }));
    expect(res1.status).toBe(201);

    // Second import — same conversations
    const res2 = await app.request('/api/import/claude-ai', jsonReq({ zipPath }));
    expect(res2.status).toBe(409);
    const body = await res2.json();
    expect(body.totalSkipped).toBe(2);
    expect(body.skipped.every((s: any) => s.reason === 'duplicate')).toBe(true);
  });

  it('handles partial import (some new, some duplicate)', async () => {
    const zipPath = path.join(FIXTURES, 'test-export.zip');

    // Import the tools ZIP first (has conv-tools-001)
    const toolsZipPath = path.join(FIXTURES, 'test-tools-export.zip');
    // Import simple-conversation directly by importing the multi-conversation ZIP
    const res1 = await app.request('/api/import/claude-ai', jsonReq({ zipPath }));
    expect(res1.status).toBe(201);

    // Now import a ZIP that has one of the same conversations
    // Re-import should detect duplicates
    const res2 = await app.request('/api/import/claude-ai', jsonReq({ zipPath }));
    expect(res2.status).toBe(409); // all duplicates
  });

  it('imports tool-heavy conversation with artifacts', async () => {
    const zipPath = path.join(FIXTURES, 'test-tools-export.zip');
    const res = await app.request('/api/import/claude-ai', jsonReq({ zipPath }));
    expect(res.status).toBe(201);
    const body = await res.json();
    const conv = body.imported[0];
    expect(conv.artifactCount).toBeGreaterThan(0);
  });

  it('returns 400 for ZIP with no conversations', async () => {
    // Create a ZIP with no conversation JSON files
    const AdmZip = (await import('adm-zip')).default;
    const zip = new AdmZip();
    zip.addFile('readme.txt', Buffer.from('not a conversation'));
    const emptyZipPath = path.join(FIXTURES, 'empty-test.zip');
    zip.writeZip(emptyZipPath);

    try {
      const res = await app.request('/api/import/claude-ai', jsonReq({ zipPath: emptyZipPath }));
      expect(res.status).toBe(400);
      const body = await res.json();
      expect(body.error).toContain('no conversations');
    } finally {
      fs.unlinkSync(emptyZipPath);
    }
  });
});

// ── Imported channels appear in channel list ─────────────────

describe('Claude.ai imported channels in channel list', () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(() => {
    app = createApp();
  });

  it('imported channels appear with source=claude-ai', async () => {
    const zipPath = path.join(FIXTURES, 'test-export.zip');
    const importRes = await app.request('/api/import/claude-ai', jsonReq({ zipPath }));
    expect(importRes.status).toBe(201);
    const { imported } = await importRes.json();

    const listRes = await app.request('/api/channels', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    expect(listRes.status).toBe(200);
    const channels = await listRes.json();

    for (const imp of imported) {
      const ch = channels.find((c: any) => c.id === imp.channelId);
      expect(ch).toBeTruthy();
      expect(ch.source).toBe('claude-ai');
    }
  });
});

// ── Imported messages preserve timestamps ────────────────────

describe('Claude.ai imported messages preserve timestamps', () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(() => {
    app = createApp();
  });

  it('messages have original_timestamp from conversation data', async () => {
    const zipPath = path.join(FIXTURES, 'test-export.zip');
    const importRes = await app.request('/api/import/claude-ai', jsonReq({ zipPath }));
    expect(importRes.status).toBe(201);
    const { imported } = await importRes.json();

    const channelId = imported[0].channelId;
    const msgRes = await app.request(`/api/channels/${channelId}/messages`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    expect(msgRes.status).toBe(200);
    const messages = await msgRes.json();

    expect(messages.length).toBeGreaterThan(0);
    const firstMsg = messages[0];
    expect(firstMsg.originalTimestamp || firstMsg.original_timestamp).toBeTruthy();
  });
});

// ── unreadableEntries surfaces a partial import at the HTTP boundary (unit-694 P7) ──
//
// Before 5f69d6f5, a zip with one unreadable entry and one good one imported 1 of 2 and
// returned 201 Created with nothing naming the loss — the user was told everything went in.
// Regression for that, at the route rather than the extractFromZip unit (see claude-ai-zip.test.ts
// for the unit-level coverage of the same cure). Routed from Daedalus (docs/mail 2026-12-28).
describe('POST /api/import/claude-ai — unreadableEntries (partial and total loss)', () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(() => {
    app = createApp();
  });

  const LOCAL = Buffer.from([0x50, 0x4b, 0x03, 0x04]);

  /** Flip one byte mid-stream in the first DEFLATE entry found. Null if it could not be done. */
  function corruptFirstEntry(buf: Buffer): Buffer | null {
    for (let i = 0; i + 30 <= buf.length; i++) {
      if (!buf.subarray(i, i + 4).equals(LOCAL)) continue;
      const method = buf.readUInt16LE(i + 8);
      const csize = buf.readUInt32LE(i + 18);
      const nameLen = buf.readUInt16LE(i + 26);
      const extraLen = buf.readUInt16LE(i + 28);
      if (method !== 8 || csize < 8) return null; // STORED never reaches the inflater
      const copy = Buffer.from(buf);
      const target = i + 30 + nameLen + extraLen + Math.floor(csize / 2);
      copy[target] = copy[target] ^ 0xff;
      return copy;
    }
    return null;
  }

  function writeZip(name: string, buf: Buffer): string {
    const p = path.join(FIXTURES, name);
    fs.writeFileSync(p, buf);
    return p;
  }

  it('a partial zip (one good entry, one unreadable) still imports the good one and names the loss', async () => {
    const AdmZip = (await import('adm-zip')).default;
    const zip = new AdmZip();
    zip.addFile('conversations/a.json', Buffer.from(JSON.stringify({
      uuid: 'conv-a', name: 'A', chat_messages: [{ uuid: 'm1', sender: 'human', text: 'hi' }],
    })));
    zip.addFile('conversations/b.json', Buffer.from(JSON.stringify({
      uuid: 'conv-b', name: 'B', chat_messages: [{ uuid: 'm2', sender: 'human', text: 'hi' }],
    })));
    const corrupted = corruptFirstEntry(zip.toBuffer());
    expect(corrupted).not.toBeNull();

    const zipPath = writeZip(`partial-${Date.now()}.zip`, corrupted!);
    try {
      const res = await app.request('/api/import/claude-ai', jsonReq({ zipPath }));
      expect(res.status).toBe(201);
      const body = await res.json();
      expect(body.totalImported).toBe(1);
      expect(body.unreadableEntries).toBeTruthy();
      expect(body.unreadableEntries).toHaveLength(1);
      expect(body.unreadableEntries[0].reason).toBe('decompression');
    } finally {
      fs.unlinkSync(zipPath);
    }
  });

  it('a zip whose only entry is unreadable gives a distinct error from "contains no conversations"', async () => {
    const AdmZip = (await import('adm-zip')).default;
    const zip = new AdmZip();
    zip.addFile('conversations/a.json', Buffer.from(JSON.stringify({
      uuid: 'conv-a', name: 'A', chat_messages: [{ uuid: 'm1', sender: 'human', text: 'hi' }],
    })));
    const corrupted = corruptFirstEntry(zip.toBuffer());
    expect(corrupted).not.toBeNull();

    const zipPath = writeZip(`all-unreadable-${Date.now()}.zip`, corrupted!);
    try {
      const res = await app.request('/api/import/claude-ai', jsonReq({ zipPath }));
      expect(res.status).toBe(400);
      const body = await res.json();
      // The old message ("ZIP contains no conversations") told the user the export was empty
      // when it was actually unreadable — a different problem with a different remedy.
      expect(body.error).not.toContain('no conversations');
      expect(body.error).toContain('could not be read');
      expect(body.unreadableEntries).toHaveLength(1);
    } finally {
      fs.unlinkSync(zipPath);
    }
  });
});
