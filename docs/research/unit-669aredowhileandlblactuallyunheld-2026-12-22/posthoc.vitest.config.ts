/**
 * unit-669 POSTHOC runner config.
 *
 * Its own config rather than an extra `include` entry in `held669.vitest.config.ts`: that config is
 * the one the published drive in `captures/held669.out` ran under, and widening it would mean the
 * reading in that capture could no longer be reproduced by the file that produced it.
 *
 * Same `root` pin, same knobs, same reason as `held669.vitest.config.ts` — and the knobs matter more
 * here than anywhere else in this unit, because the thing being measured IS the transform this
 * config selects.
 */
import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

const ARM = fileURLToPath(new URL('./posthoc-whatranshape.test.ts', import.meta.url));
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
