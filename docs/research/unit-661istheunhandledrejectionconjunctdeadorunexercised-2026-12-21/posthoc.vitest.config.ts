/** unit-661 post-hoc runner config — same knobs as probe.vitest.config.ts, different arm. */
import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

const ARM = fileURLToPath(new URL('./posthoc-isitthespy.test.ts', import.meta.url));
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
