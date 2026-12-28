import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

// Walk up from this file to find .env at the monorepo root
const __dirname = path.dirname(fileURLToPath(import.meta.url));
function findEnv(dir: string): string | undefined {
  const candidate = path.join(dir, '.env');
  if (fs.existsSync(candidate)) return candidate;
  const parent = path.dirname(dir);
  if (parent === dir) return undefined; // reached filesystem root
  return findEnv(parent);
}
// A PORT handed to us by whoever spawned us is read HERE, before the override
// below can replace it. `override: true` means a `PORT` line in `.env` beats the
// environment: measured 2026-09-22, a child spawned with PORT=54029 and PORT=9999
// in `.env` reads 9999 afterwards. `.env` carries no PORT today (only
// ANTHROPIC_API_KEY), so this changes nothing now — it keeps an explicit caller
// winning if one is ever added, which is the whole point of the variable.
const portFromCaller = process.env.PORT;
// Same capture, same reason, for the database path. `db/index.ts` reads this out
// of the environment rather than receiving it as an argument, so the channel back
// to it is `process.env` — restored below, after dotenv has had its say.
const dbFromCaller = process.env.KLATCH_DB;

// override: true because Claude for Mac sets ANTHROPIC_API_KEY="" in the
// environment, and dotenv's default is to not overwrite existing vars.
dotenv.config({ path: findEnv(__dirname), override: true });
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { serve } from '@hono/node-server';
import { mountApiRoutes } from './routes/mount.js';
import { getDb } from './db/index.js';
import { fromEnv, resolvePort } from './port.js';
import { resolveRawJsonEnabled } from './claude/raw-json.js';
import { resolveStreamMaxWaitMs } from './routes/stream-wait.js';
import { resolveBootSweepEnabled, sweepOrphanedStreamingRows } from './db/boot-sweep.js';
import { LISTEN_HOST, allowLocalOrigin } from './local-only.js';
import { ensureAccessKey, requireKeyFromBrowsers } from './access-key.js';

const app = new Hono();

// Only pages from this machine may read replies. See `local-only.ts`.
app.use('/*', cors({ origin: allowLocalOrigin }));
// Browser requests must carry the per-install key, which the Vite proxy adds to
// the app's own requests. Mounted after cors() so preflights are answered first.
// See `access-key.ts`.
app.use('/*', requireKeyFromBrowsers(ensureAccessKey()));
// The mount list lives in `routes/mount.ts` so the test harness uses this exact
// list, in this exact order, rather than a second copy of it. See that file.
mountApiRoutes(app);

// Precedence: a PORT from whoever spawned us, then one out of `.env`, then 3001.
// See `port.ts` for what the lever is for, and the note above `dotenv.config()`
// for why the caller's value had to be captured before this line could use it.
//
// Resolved BEFORE `getDb()`, not after: getDb() runs initSchema() and
// runMigrations(), so it writes. A misconfigured PORT must not migrate klatch.db
// on its way to failing.
const port = resolvePort(fromEnv(portFromCaller) ?? fromEnv(process.env.PORT));

// The raw-JSON switch, validated at boot for the same reason and in the same
// place as PORT: an unrecognised value must fail before `getDb()` migrates
// anything, and before any route can insert a message row.
//
// The value is thrown away. This call is here only for its throw. The writer
// re-reads the variable per invocation inside `streamClaudeCore`, deliberately,
// because a probe can set it after this module is imported
// (`resolveRawJsonEnabled`'s own note) — so this line is not the lever's single
// read, it is the earliest point at which a misconfigured one is refused.
//
// Why it is needed at all: until 2026-12-02 the only read was inside
// `streamClaudeCore`, where the throw escaped as an unhandled rejection from a
// fire-and-forget call — which killed the process *after* the send route had
// answered 200 and committed a `streaming` row per @mentioned entity, leaving
// rows nothing in this server reconciles. Measured by Theseus,
// `docs/research/unit-559throwreach-2026-12-02/`. Refusing to start is what
// "a misconfigured probe fails loudly" was always supposed to mean.
resolveRawJsonEnabled();

// The SSE observer's wait, same treatment and the same two reasons: the value is
// thrown away (the route re-reads it per request, because a probe sets it after
// this module is imported), and this line exists only for its throw. A caller
// who misspells this one is a probe waiting on the stream route deliberately,
// and a silent fallback to two minutes reads to that caller as a branch that
// cannot be reached — see `routes/stream-wait.ts`.
resolveStreamMaxWaitMs();

// The boot sweep's lever, same treatment and the same reason: refused here,
// before `getDb()` writes anything, rather than at the moment of the sweep. A
// caller who sets this is running a server against a database another process
// may be streaming into (see `db/boot-sweep.ts`), and that caller must not get
// as far as a migration on the way to finding out they misspelled it.
resolveBootSweepEnabled();

// Same precedence for the database: a KLATCH_DB from whoever spawned us, then one
// out of `.env`. `override: true` means dotenv has already clobbered the caller's
// value by this point, so put it back before anything opens the database. Until
// Round 253 this was moot in both directions — `db/index.ts` resolved its path at
// module scope, i.e. before line 25 ran, so `.env` could not reach it and the
// caller always won by accident. Now that `.env` works, the accident has to
// become a decision.
if (fromEnv(dbFromCaller) !== undefined) process.env.KLATCH_DB = dbFromCaller;

// Initialize database on startup. Resolves KLATCH_DB when called, not when
// imported — see `dbPath.ts`.
getDb();

// Reconcile orphaned `streaming` rows before the first request can arrive.
//
// **After `getDb()` because it reads and writes the database; before `serve()`
// because its premise is that nothing in this process is streaming**, and the
// instant a route can be reached that stops being true. A row still `streaming`
// here belongs to a process that is gone: `activeStreams` and `pendingTurns`
// are in-memory and empty by construction at this line. Full reasoning, and the
// one configuration that breaks the premise, in `db/boot-sweep.ts`.
//
// Until 2026-12-03 the only thing that ever marked such a row was the SSE
// observer's orphan branch, 120 seconds after somebody opened the message
// (`routes/messages.ts`). That branch stays — it covers the stream that dies
// inside a *live* process, which this line cannot see.
const sweep = sweepOrphanedStreamingRows();
if (sweep.enabled && sweep.marked.length > 0) {
  // **"with no live stream in this server process", not "left behind by a
  // previous run"** — reworded 2026-12-04 because the second clause is false of
  // a population that actually occurs. Theseus measured it on 12-03
  // (`docs/research/unit-564sharedb-2026-12-03`): two servers on one
  // `klatch.db`, and the rows this sweep marked belonged to the *other server,
  // running at that second* — 2 of 2 false orphans. The sentence told the
  // operator their previous run had left litter; what it had actually done was
  // overwrite a live round.
  //
  // What the premise above licenses is exactly the narrower claim: `activeStreams`
  // and `pendingTurns` are empty by construction at this line, so this process has
  // no stream for the row. Whether the row's *own* process is gone is not something
  // this line can see. The count and both plural branches are kept — Theseus's
  // advice, and they are the parts an operator can act on.
  //
  // Pre-reword bytes, for anyone reading an older capture: unit-564's P3 quotes
  // `Marked 3 interrupted replies left behind by a previous run.` verbatim, and
  // `unit-566abortcatch-2026-12-04/captures/drive.out` holds the plural form from
  // a live server. Neither file is edited by this change; the post-reword singular
  // is captured fresh in `unit-567abortcatch-2026-12-04/captures/boot.out`.
  console.log(
    `Marked ${sweep.marked.length} interrupted ${sweep.marked.length === 1 ? 'reply' : 'replies'} ` +
    `with no live stream in this server process.`);
}

serve({ fetch: app.fetch, port, hostname: LISTEN_HOST }, (info) => {
  console.log(`Klatch server running on http://localhost:${info.port}`);
});
