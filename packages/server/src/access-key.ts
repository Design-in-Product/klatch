/**
 * The per-install access key (outside-review item K1, second half;
 * `docs/operations/outside-review-klatch-response-2026-12-08.md`). xian's yes, "Add
 * the key", came through Claude Duet on 2026-12-28.
 *
 * **What it stops.** `local-only.ts` stops other machines from connecting, and
 * stops other websites from *reading* Klatch's replies. A page on another site,
 * open in xian's browser, could still *send* a request to `127.0.0.1:3001`: for
 * example, post a message, which spends API credit. This closes that. A request
 * that comes from a browser is refused unless it carries the key, and a page on
 * another site has no way to learn the key.
 *
 * **Who needs the key, and why it is only browsers.** A request counts as coming
 * from a browser when it carries an `Origin`, `Sec-Fetch-Site` or `Referer`
 * header. Browsers attach these themselves, and a web page cannot remove them.
 * Scripts, `curl` and the research probes send none of them, so they are let
 * through without a key. That is not a gap. Anything that can run a program on
 * this machine can also read the key file, so asking it for the key would only
 * break the probes without protecting anything.
 *
 * **How the app gets the key, with nothing for xian to type.** The server
 * creates the key on first start and keeps it in `.klatch-access-key` at the
 * repo root. That file is git-ignored and readable only by its owner. The Vite
 * proxy, for both `dev` and `preview`, reads the file and adds the key to
 * requests from the app's own pages. It does not add it to requests from other
 * sites. See `packages/client/vite.config.ts`. The browser never holds the key.
 *
 * **If the file is lost,** the next server start creates a new key and the proxy
 * picks it up. Nothing else depends on the key, so nothing is lost.
 *
 * **Not covered:** a browser old enough to send none of the three headers. Every
 * current browser sends `Sec-Fetch-Site`, and a cross-site POST carries `Origin`.
 */
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { MiddlewareHandler } from 'hono';

export const KEY_HEADER = 'x-klatch-key';
export const KEY_FILE_NAME = '.klatch-access-key';
const KEY_SHAPE = /^[0-9a-f]{64}$/;

/** The monorepo root: the nearest parent whose package.json declares workspaces. */
function findRoot(start: string): string {
  let dir = start;
  for (;;) {
    const pkg = path.join(dir, 'package.json');
    if (fs.existsSync(pkg)) {
      try {
        if (JSON.parse(fs.readFileSync(pkg, 'utf8')).workspaces) return dir;
      } catch { /* not a readable package.json; keep walking */ }
    }
    const parent = path.dirname(dir);
    if (parent === dir) return start;
    dir = parent;
  }
}

/** `KLATCH_ACCESS_KEY_FILE` if set (tests use it), else `<repo root>/.klatch-access-key`. */
export function keyFilePath(): string {
  const fromEnv = process.env.KLATCH_ACCESS_KEY_FILE;
  if (fromEnv) return fromEnv;
  return path.join(findRoot(path.dirname(fileURLToPath(import.meta.url))), KEY_FILE_NAME);
}

/** Read the key, or create one if the file is missing or malformed. */
export function ensureAccessKey(file: string = keyFilePath()): string {
  try {
    const existing = fs.readFileSync(file, 'utf8').trim();
    if (KEY_SHAPE.test(existing)) return existing;
  } catch { /* missing: create below */ }
  const key = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(file, key + '\n', { mode: 0o600 });
  fs.chmodSync(file, 0o600); // writeFileSync's mode applies only when it creates the file
  return key;
}

export function fromBrowser(header: (name: string) => string | undefined): boolean {
  return Boolean(header('origin') || header('sec-fetch-site') || header('referer'));
}

function sameKey(given: string | undefined, key: string): boolean {
  if (!given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(key);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/** Refuse browser requests that don't carry the key. Mount after `cors()`, so preflights are answered first. */
export function requireKeyFromBrowsers(key: string): MiddlewareHandler {
  return async (c, next) => {
    const header = (n: string) => c.req.header(n);
    if (fromBrowser(header) && !sameKey(header(KEY_HEADER), key)) {
      return c.json({ error: 'Missing or wrong access key. Open Klatch through its own address (http://localhost:5173).' }, 403);
    }
    await next();
  };
}
