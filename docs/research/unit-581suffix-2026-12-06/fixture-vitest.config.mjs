/**
 * unit-581suffix — the fixture's vitest config.
 *
 * ADDITION TO PREREG §4, and recorded as one rather than slipped in: §4 said "roots vitest
 * at the scratch copy" and nothing more. A bare `--root <scratch>` run does not boot —
 * the repo's own root config defines `projects`, which vitest then resolves RELATIVE TO
 * THE NEW ROOT and fails at startup looking for `<scratch>/packages/server`. Measured by
 * probe before this driver was written (RESULTS §0 carries the error text).
 *
 * So the fixture run needs its own config, and this is the smallest one that boots: no
 * projects, no setup files, no coverage, nothing from `packages/`. `include` names the
 * fixture's extension because vitest's default include would also collect anything else
 * that landed in the scratch directory.
 */
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['**/*.spec.mjs'],
    environment: 'node',
  },
});
