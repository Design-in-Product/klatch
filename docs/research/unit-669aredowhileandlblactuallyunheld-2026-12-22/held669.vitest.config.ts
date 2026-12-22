/**
 * unit-669 runner config — same construction as `unit-663`'s and `unit-665`'s, and for the same
 * reasons.
 *
 * The arm drives server source with server-relative imports, so it must run under the knobs
 * `packages/server/vitest.config.ts` uses — but it must NOT live under
 * `packages/server/src/__tests__/`, or it would move the server suite's file and assertion counts
 * for an instrument that is not a product arm. (It would also land inside
 * `verify-launch-turn-reach.mjs`'s `__tests__` exclusion, which is the wrong kind of invisible for a
 * file whose job is to grade the behaviour that gate approximates.)
 *
 * `root` is set EXPLICITLY rather than left to default: Vitest's `root` defaults to the process cwd,
 * not the config file's directory, which is how a run of this shape finds zero test files and
 * reports it as a clean exit.
 */
import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

const ARM = fileURLToPath(new URL('./held669.test.ts', import.meta.url));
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
