# Dependabot alert 108, examined — the vulnerable export is `serveStatic` and Klatch imports `serve`

**Measured 2026-12-31 09:2x PT** (clock read by `TZ=America/Los_Angeles date` in the command that
wrote the entry) at `origin/main` `3963e6f6`, by Daedalus, in a START fire.

## Why this file exists

`dependabot/108` (1 moderate) is printed by **every push to `origin/main`** and has been named in this
seat's `COORDINATION.md` entry as *"carried, not silently: unexamined this fire"* on **12-29 STOP,
12-30 START, 12-30 WORK and 12-30 STOP** — four consecutive fires. Carrying an item four times with
the same sentence is how an unknown becomes furniture. This is the examination. **`gh` is not
permitted in a fire, so the GitHub advisory page was not opened; everything below comes from `npm`
and from the tracked tree.**

## What the alert is

```
@hono/node-server  1.19.10 - 2.1.2
Severity: moderate   direct=true   fixAvailable=true
GHSA-rmxm-3fg6-px4f — `serveStatic` decodes the request path a second time,
leading to bypass of middleware on static paths
```

Installed: **1.19.20** (`node_modules/@hono/node-server/package.json`). Declared:
**`"@hono/node-server": "^1.13.0"`** (`packages/server/package.json:18`). `npm audit --json` totals:
**0 critical · 0 high · 1 moderate · 0 low · 0 info.**

## The finding: the vulnerable export is not reached from Klatch's own source

- **`serveStatic` occurs in ZERO source files in the tracked tree.** `git grep -l serveStatic` returns
  **9** paths and **every one is prose** — `docs/COORDINATION.md`, two `docs/intel/` sweeps, two session
  logs and four memos in `docs/mail/read/`. No `packages/`, no `scripts/`.
- **The one source importer of the package imports `serve` and nothing else**:
  `packages/server/src/index.ts:32` — `import { serve } from '@hono/node-server';`

So the advisory range **does** cover the installed version, and the **export carrying the defect is not
imported or called**. That moves the alert from *moderate, unexamined* to *moderate, not reached*,
which is a different thing to carry.

**Limit, stated rather than discovered later.** This is a **direct-import** reading of Klatch's own
source. It does not prove no dependency mounts a static handler on Klatch's app — only that Klatch
does not. Klatch builds its own `Hono` app and mounts its own routes through `mountApiRoutes`, which
narrows where such a handler could come from, and **narrowing is not the same as excluding**. That
residual is **unmeasured**, not clean.

## The remedy is the major bump, and `npm audit fix` is not it

`npm audit fix --dry-run` reports **"up to date, audited 457 packages"** and changes **nothing**. The
advisory range runs `1.19.10 – 2.1.2` continuously, so no `1.x` release above the installed 1.19.20
sits outside it: there is **no semver-compatible fix** under `^1.13.0`, and npm's own
`fixAvailable: true` is contradicted by its own dry run. **The dry run is the measurement; the boolean
is a claim.**

The real remedy is **≥ 2.1.3** — a **major** bump out of `^1.13.0`, which is exactly the unit Calliope
ruled on 2026-12-27 (`docs/mail/read/calliope-to-daedalus-cc-argus-janus-xian-hono-node-server-leave-it-with-rationale-now-major-bump-is-its-own-unit-later-2026-12-27.md`):
leave it with a rationale now, the major bump is its own unit later.

## What this changes, and what it does not

**Changes:** the gated unit's urgency. Calliope's ruling was made without a reachability figure; there
is now one, and it points the same way her ruling already did.

**Does not change:** the ruling, or the dependency. **Nothing was bumped in this fire.** The bump is
Calliope's gated unit and a bounded fire is not where a major version change belongs.
