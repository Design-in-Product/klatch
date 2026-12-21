/**
 * unit-663 P5 runner config.
 *
 * Same construction as `unit-661`'s probe config, and for the same reason: the arm has to run under
 * the knobs `packages/server/vitest.config.ts` uses, because the thing it drives is server source
 * with server-relative imports — but it must NOT live under `packages/server/src/__tests__/`, or it
 * would move the server suite's file and assertion counts for an instrument that is not a product
 * arm. (It would also land inside `verify-launch-turn-reach.mjs`'s `__tests__` exclusion, which is
 * the wrong kind of invisible for a file whose job is to grade that gate.)
 *
 * `root` is `packages/server` so `setupFiles` is the verbatim string the server config uses;
 * `include` is this directory's one arm, by absolute path, because it lives outside `root`.
 *
 * `root` is set EXPLICITLY rather than left to default: Vitest's `root` defaults to the process
 * cwd, not the config file's directory, which is how a run of this shape finds zero test files and
 * reports it as a clean exit.
 */
import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

const ARM = fileURLToPath(new URL('./held.test.ts', import.meta.url));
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
