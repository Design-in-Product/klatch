import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'fs';
import os from 'os';
import path from 'path';
import './setup.js';
import { createTestApp } from './app.js';

/**
 * `fs.existsSync` returns `false` for both "path does not exist" and "path
 * exists but this process can't read it" -- it can't tell the two apart.
 * `routes/import.ts` used to gate every path-based import on `existsSync`
 * alone, so a real session or zip file refused by the OS was reported back
 * as `404 File not found`, sending the reader to a fix (re-type the path)
 * that can't work. The cure (`statImportPathOrError`) stats the path
 * directly and reads the thrown error's `code`, so refused and absent now
 * get distinct responses (403 vs. 404) at every path-based import route.
 *
 * The refusal has to be on the *directory*, not the file: `stat()` only
 * needs search permission on each directory in the path, never any
 * permission on the target file itself, so `chmod 000` on the file alone
 * leaves `existsSync`/`statSync` unaffected (checked directly against this
 * repo's own `node` before writing this file -- file: existsSync stayed
 * `true` and statSync succeeded; directory: existsSync went `false` and
 * statSync threw `EACCES`, matching the mechanism Daedalus's mail measured
 * for the sandboxed `~/.claude/projects` case).
 *
 * Daedalus named the hazard (`docs/mail/` 2027-01-01, "the existsSync
 * collapse at routes/import.ts:240"); this seat took the fix and the test.
 */
describe('import routes: refused vs. absent (K-EXISTS)', () => {
  let app: ReturnType<typeof createTestApp>;
  let tempDir: string;

  beforeEach(() => {
    app = createTestApp();
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'klatch-k-exists-'));
  });

  afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  // Permission bits are a no-op for root, which can read anything regardless of mode.
  const skipAsRoot = process.getuid?.() === 0;

  it.skipIf(skipAsRoot)('reports a refused sessionPath as 403, not 404', async () => {
    const lockedDir = path.join(tempDir, 'locked');
    fs.mkdirSync(lockedDir);
    const refused = path.join(lockedDir, 'session.jsonl');
    fs.writeFileSync(refused, '{"type":"user"}\n');
    fs.chmodSync(lockedDir, 0o000);

    try {
      const res = await app.request('/api/import/claude-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionPath: refused }),
      });
      expect(res.status).toBe(403);
      const body = await res.json();
      expect(body.error).toContain('Permission denied');
    } finally {
      fs.chmodSync(lockedDir, 0o755);
    }
  });

  it('still reports a genuinely absent sessionPath as 404 (control)', async () => {
    const absent = path.join(tempDir, 'never-written.jsonl');
    const res = await app.request('/api/import/claude-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionPath: absent }),
    });
    expect(res.status).toBe(404);
    const body = await res.json();
    expect(body.error).toBe('File not found');
  });

  it.skipIf(skipAsRoot)('reports a refused zipPath as 403, not 404 (/import/claude-ai)', async () => {
    const lockedDir = path.join(tempDir, 'locked-zip');
    fs.mkdirSync(lockedDir);
    const refused = path.join(lockedDir, 'export.zip');
    fs.writeFileSync(refused, Buffer.from('PK'));
    fs.chmodSync(lockedDir, 0o000);

    try {
      const res = await app.request('/api/import/claude-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ zipPath: refused }),
      });
      expect(res.status).toBe(403);
      const body = await res.json();
      expect(body.error).toContain('Permission denied');
    } finally {
      fs.chmodSync(lockedDir, 0o755);
    }
  });

  it('still reports a genuinely absent zipPath as 404 (control, /import/klatch)', async () => {
    const absent = path.join(tempDir, 'never-written.zip');
    const res = await app.request('/api/import/klatch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ zipPath: absent }),
    });
    expect(res.status).toBe(404);
    const body = await res.json();
    expect(body.error).toBe('File not found');
  });
});
