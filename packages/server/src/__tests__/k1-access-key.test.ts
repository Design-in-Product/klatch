import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { ensureAccessKey, requireKeyFromBrowsers, KEY_HEADER } from '../access-key.js';
import { allowLocalOrigin } from '../local-only.js';

describe('K1 access key: created and kept on this machine', () => {
  let dir: string;
  let file: string;
  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'klatch-key-'));
    file = path.join(dir, '.klatch-access-key');
  });
  afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

  it('creates a key on first start, readable only by its owner', () => {
    const key = ensureAccessKey(file);
    expect(key).toMatch(/^[0-9a-f]{64}$/);
    expect(fs.readFileSync(file, 'utf8').trim()).toBe(key);
    expect(fs.statSync(file).mode & 0o777).toBe(0o600);
  });

  it('keeps the same key on the next start', () => {
    expect(ensureAccessKey(file)).toBe(ensureAccessKey(file));
  });

  it('makes a new key when the file is lost or damaged', () => {
    const first = ensureAccessKey(file);
    fs.rmSync(file);
    const second = ensureAccessKey(file);
    expect(second).toMatch(/^[0-9a-f]{64}$/);
    expect(second).not.toBe(first);
    fs.writeFileSync(file, 'not a key');
    expect(ensureAccessKey(file)).toMatch(/^[0-9a-f]{64}$/);
  });
});

describe('K1 access key: browser requests need it, scripts do not', () => {
  const key = 'a'.repeat(64);
  const app = new Hono();
  app.use('/*', cors({ origin: allowLocalOrigin }));
  app.use('/*', requireKeyFromBrowsers(key));
  app.post('/api/messages', (c) => c.json({ ok: true }));
  const send = (headers: Record<string, string>) =>
    app.request('/api/messages', { method: 'POST', headers });

  it('lets a script through with no browser headers', async () => {
    expect((await send({})).status).toBe(200);
  });

  it('refuses a cross-site page with no key', async () => {
    for (const h of <Record<string, string>[]>[
      { origin: 'https://example.com' },
      { 'sec-fetch-site': 'cross-site' },
      { referer: 'https://example.com/page' },
      { origin: 'http://localhost:5173', 'sec-fetch-site': 'same-origin' },
    ]) {
      expect((await send(h)).status).toBe(403);
    }
  });

  it('refuses a wrong key, including one of a different length', async () => {
    for (const k of ['b'.repeat(64), 'a'.repeat(63), '']) {
      expect((await send({ origin: 'http://localhost:5173', [KEY_HEADER]: k })).status).toBe(403);
    }
  });

  it('lets the app through when the proxy has added the key', async () => {
    const r = await send({ origin: 'http://localhost:5173', 'sec-fetch-site': 'same-origin', [KEY_HEADER]: key });
    expect(r.status).toBe(200);
  });

  it('still answers a local preflight, which cannot carry the key', async () => {
    const r = await app.request('/api/messages', {
      method: 'OPTIONS',
      headers: { origin: 'http://localhost:5173', 'access-control-request-method': 'POST' },
    });
    expect(r.status).toBe(204);
  });
});
