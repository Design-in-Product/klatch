import '@testing-library/jest-dom/vitest';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

// Load ANTHROPIC_API_KEY (and friends) from the repo-root .env for AAXT
// rounds (R46-R50) that call the live API. This runs inside the vitest
// subprocess, not through the agent's own file-read tools, so it works
// unattended per xian's option-3 decision (2026-08-12).
//
// Walk up from cwd rather than resolving via `import.meta.url` — Vite
// rewrites that to a `/@fs/...` URL in this test context, which breaks a
// file-URL-based path resolution (Theseus, build note, 2026-08-11).
// Mirrors packages/server/src/index.ts's findEnv.
function findEnv(dir: string): string | undefined {
  const candidate = path.join(dir, '.env');
  if (fs.existsSync(candidate)) return candidate;
  const parent = path.dirname(dir);
  if (parent === dir) return undefined; // reached filesystem root
  return findEnv(parent);
}
// override: true for the same reason as the server's findEnv — Claude
// Code's own environment sets ANTHROPIC_API_KEY="" for its own auth
// resolution, and dotenv's default is to not overwrite existing vars. This
// only affects the vitest subprocess's own process.env, not the agent's.
dotenv.config({ path: findEnv(process.cwd()), override: true });

// jsdom doesn't implement scrollIntoView
Element.prototype.scrollIntoView = () => {};

// --- Shims that make `App` mountable at all (Daedalus, 2026-12-28) -------------
//
// Until today nothing in this repo mounted `App`; `grep -rn 'from .*/App'` over
// `packages/client/src` found only source-READING tests. So the two globals
// `App.tsx` touches on its very first render were never needed and were never
// here. Both gaps were measured in this harness (jsdom 28.1.0, Node v26.5.0,
// origin http://localhost:3000) rather than assumed:
//
//   typeof globalThis.localStorage   -> "undefined"
//   'localStorage' in window         -> true          <-- the key exists...
//   typeof window.localStorage       -> "undefined"   <-- ...and reads undefined
//   typeof window.matchMedia         -> "undefined"
//
// The `in`-true/`typeof`-undefined pair is why a presence check is the wrong
// guard here: `if ('localStorage' in window)` passes and the next line still
// throws `Cannot read properties of undefined (reading 'getItem')`, which is
// exactly how `App.tsx:44` failed on its first mount attempt.
//
// These are shims for the harness, not polyfills for the app. `App.tsx` is the
// only client file that reads either (verified by grep this session), so adding
// them cannot change the behaviour of any other test file — but it does mean a
// future test CAN rely on them, which is the point.
if (typeof window.localStorage === 'undefined') {
  const store = new Map<string, string>();
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    value: {
      getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
      setItem: (k: string, v: string) => void store.set(k, String(v)),
      removeItem: (k: string) => void store.delete(k),
      clear: () => store.clear(),
      key: (i: number) => [...store.keys()][i] ?? null,
      get length() {
        return store.size;
      },
    },
  });
}

// jsdom has never implemented matchMedia. Default `matches: false` means
// `getInitialTheme()` resolves to 'light' with no stored preference, which is
// the branch a test that does not care about theming wants. A test that DOES
// care can override `window.matchMedia` itself.
if (typeof window.matchMedia === 'undefined') {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}
