/**
 * unit-661 probe-local runner config.
 *
 * The claim under test is scoped "under this runner", so the probe has to run
 * under the SAME runner knobs as `packages/server/vitest.config.ts` — read off
 * that file this fire: globals true, environment node, the server setup file,
 * the same exclude list, testTimeout 15000, no pool named (so Vitest's default
 * for 4.0.18, same as the suite).
 *
 * `root` is `packages/server` so that `setupFiles: './src/__tests__/setup.ts'`
 * is the verbatim string the server config uses. `include` is this directory's
 * one arm, by absolute path, because the arm lives outside `root` on purpose:
 * putting it under `src/__tests__/` would move the gate's file and assertion
 * counts for an instrument that is not a product arm.
 */
import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

const ARM = fileURLToPath(new URL('./arm-unhandledchannel.test.ts', import.meta.url));
const SERVER_ROOT = fileURLToPath(new URL('../../../packages/server/', import.meta.url));

export default defineConfig({
  root: SERVER_ROOT,
  test: {
    globals: true,
    environment: 'node',
    setupFiles: ['./src/__tests__/setup.ts'],
    include: [ARM],
    exclude: ['**/node_modules/**', '**/dist/**', '**/.claude/**'],
    testTimeout: 15000,
  },
});
