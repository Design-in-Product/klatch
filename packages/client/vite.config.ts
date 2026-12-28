import { defineConfig, type ProxyOptions } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { IncomingMessage } from 'http';

// The per-install access key (see `packages/server/src/access-key.ts`). The server
// creates the key file. This proxy reads it on every request, so a key created
// after Vite started, or a new one made after the file was lost, is picked up
// without a restart. The proxy adds the key only to requests from the app's own
// pages. A request that another site's page sends to this address goes through
// without the key, and the server refuses it.
const KEY_FILE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../.klatch-access-key');
const LOCAL_ORIGIN = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

function readKey(): string | null {
  try {
    return fs.readFileSync(KEY_FILE, 'utf8').trim() || null;
  } catch {
    return null;
  }
}

function fromOwnPage(req: IncomingMessage): boolean {
  const site = req.headers['sec-fetch-site'];
  if (site !== undefined && site !== 'same-origin' && site !== 'none') return false;
  const origin = req.headers.origin;
  if (origin !== undefined && !LOCAL_ORIGIN.test(origin)) return false;
  return true;
}

const apiProxy: Record<string, ProxyOptions> = {
  '/api': {
    target: 'http://127.0.0.1:3001',
    changeOrigin: true,
    configure: (proxy) => {
      proxy.on('proxyReq', (proxyReq, req) => {
        const key = readKey();
        if (key && fromOwnPage(req)) proxyReq.setHeader('x-klatch-key', key);
      });
    },
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: apiProxy,
  },
  preview: {
    proxy: apiProxy,
  },
});
