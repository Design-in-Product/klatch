import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import './setup.js';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { createTestApp } from './app.js';
import { saveFile } from '../files/storage.js';

/**
 * Outside review K3: `GET /api/files/:storageKey` served every `text/*` and
 * `image/*` mime type `inline`, which includes `text/html` and
 * `image/svg+xml` -- both can carry a `<script>` that runs in this origin
 * when the browser renders the response directly. HTML and SVG now force a
 * download instead.
 */

const TEST_FILES_DIR = path.join(os.tmpdir(), `klatch-test-files-${Date.now()}`);

describe('GET /api/files/:storageKey — Content-Disposition', () => {
  let app: ReturnType<typeof createTestApp>;
  let prevFilesDir: string | undefined;

  beforeEach(() => {
    prevFilesDir = process.env.KLATCH_FILES_DIR;
    process.env.KLATCH_FILES_DIR = TEST_FILES_DIR;
    app = createTestApp();
  });

  afterEach(() => {
    if (prevFilesDir === undefined) delete process.env.KLATCH_FILES_DIR;
    else process.env.KLATCH_FILES_DIR = prevFilesDir;
    fs.rmSync(TEST_FILES_DIR, { recursive: true, force: true });
  });

  it('forces attachment for text/html, not inline', async () => {
    const saved = saveFile(Buffer.from('<script>alert(1)</script>'), 'page.html', 'text/html');
    const res = await app.request(`/api/files/${saved.storageKey}`);
    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Disposition')).toContain('attachment');
    expect(res.headers.get('X-Content-Type-Options')).toBe('nosniff');
  });

  it('forces attachment for image/svg+xml, not inline', async () => {
    const saved = saveFile(Buffer.from('<svg onload="alert(1)"></svg>'), 'pic.svg', 'image/svg+xml');
    const res = await app.request(`/api/files/${saved.storageKey}`);
    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Disposition')).toContain('attachment');
  });

  it('still serves an ordinary image inline', async () => {
    const saved = saveFile(Buffer.from('fake-png-bytes'), 'photo.png', 'image/png');
    const res = await app.request(`/api/files/${saved.storageKey}`);
    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Disposition')).toBe('inline');
  });

  it('still serves plain text inline', async () => {
    const saved = saveFile(Buffer.from('hello'), 'notes.txt', 'text/plain');
    const res = await app.request(`/api/files/${saved.storageKey}`);
    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Disposition')).toBe('inline');
  });
});
