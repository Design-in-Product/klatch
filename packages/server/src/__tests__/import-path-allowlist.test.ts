import { describe, it, expect, beforeEach } from 'vitest';
import os from 'os';
import path from 'path';
import './setup.js';
import { createTestApp } from './app.js';

/**
 * Outside review K2: an absolute, traversal-free sessionPath/zipPath used to
 * be importable from anywhere the server process could read -- ~/.ssh,
 * /etc, any other user's home directory. These assert the new allowlist
 * (routes/import.ts, getAllowedImportRoots) actually narrows that: a path
 * under the user's home directory but outside both ~/.claude/projects and
 * ~/Downloads is refused before the filesystem is even touched.
 *
 * None of these paths exist on disk and none is created -- the allowlist
 * check (path.relative-based) runs before fs.existsSync, so a fake filename
 * under a real directory is enough to tell "refused as out of bounds" apart
 * from "accepted, then not found".
 */
describe('import path allowlist (K2)', () => {
  let app: ReturnType<typeof createTestApp>;

  beforeEach(() => {
    app = createTestApp();
  });

  it('refuses a sessionPath outside ~/.claude/projects and ~/Downloads', async () => {
    const outOfBounds = path.join(os.homedir(), 'Documents', 'klatch-k2-test-nonexistent.jsonl');
    const res = await app.request('/api/import/claude-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionPath: outOfBounds }),
    });
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('Invalid file path');
  });

  it('refuses a claude-ai zipPath outside ~/.claude/projects and ~/Downloads', async () => {
    const outOfBounds = path.join(os.homedir(), 'Documents', 'klatch-k2-test-nonexistent.zip');
    const res = await app.request('/api/import/claude-ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ zipPath: outOfBounds }),
    });
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('Invalid file path');
  });

  it('accepts (reaches the not-found stage for) a sessionPath under ~/Downloads', async () => {
    const underDownloads = path.join(os.homedir(), 'Downloads', 'klatch-k2-test-nonexistent.jsonl');
    const res = await app.request('/api/import/claude-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionPath: underDownloads }),
    });
    // Accepted by the allowlist, then refused for not existing -- not the allowlist's 400.
    expect(res.status).toBe(404);
  });

  it('accepts (reaches the not-found stage for) a sessionPath under ~/.claude/projects', async () => {
    const underClaudeProjects = path.join(os.homedir(), '.claude', 'projects', 'klatch-k2-test-nonexistent.jsonl');
    const res = await app.request('/api/import/claude-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionPath: underClaudeProjects }),
    });
    expect(res.status).toBe(404);
  });
});
