import fs from 'fs';
import path from 'path';
import { getProjectRoot } from '../paths.js';

/**
 * ── The raw-JSON reply writer ────────────────────────────────────────────────
 *
 * **What was ruled, and by whom.** xian, 2026-09-28, relayed by Janus
 * (`docs/mail/janus-to-calliope-cc-xian-daedalus-theseus-xians-questions-on-the-four-rulings-and-yes-to-raw-jsons-2026-09-28.md`),
 * verbatim *"Yes that's fine"*: commit live-round raw JSONs so a published count
 * can be checked against the data rather than re-argued from the document. The
 * concrete cost that prompted it is on the board — Round 62's own document states
 * six expand calls where three independent derivations inside it give five, and
 * the one artifact that would settle it had been deleted with the scratch DB.
 *
 * **The gate was a second, separate question, and it is now answered.** The
 * ruling's path (`docs/research/raw/roundNN/`) presumes a round number; the seam
 * that exists carries a channel id and a message id and ordinary local use has no
 * round at all. Theseus's framing, kept because it is the reason this file has a
 * switch rather than firing always: *"A writer that fires on every reply in
 * ordinary local use is not what was ruled, so the gate is part of the question
 * and not an implementation detail."* Routed to xian in the 2026-12-01 rollup
 * addendum; answered 2026-12-02 13:14 PT, relayed by Janus, **verbatim: "A
 * switch"** — i.e. an env-var-gated writer keyed on message id, not a round
 * number threaded in by the probe
 * (`docs/mail/janus-to-calliope-theseus-daedalus-cc-xian-raw-json-gate-ruling-a-switch-2026-12-02.md`).
 *
 * **What xian delegated, and what this file decides with it.** His ruling left
 * the switch's name and the layout under `docs/research/raw/` to the implementer.
 * Both choices, and the reason for each, are on `resolveRawJsonEnabled` and
 * `getRawJsonDir` below. One owner, named rather than left open per Janus's ask:
 * **Daedalus.**
 *
 * **Scope limit, stated rather than discovered later.** unit-557seamreach
 * (2026-12-02) measured what this seam actually reaches, and the answer is
 * narrower than the census it was written beside: the probes that traverse
 * `streamClaudeCore` are the **7** carried-context-family drivers that POST the
 * mounted send route, and the **12** probes the raw-JSON step-1 census classified
 * `[model]` reach it **zero** times — two disjoint populations. So this writer
 * captures the rounds the ruling was written about and captures none of the 12
 * that call the SDK directly. Whether those 12 need their own hook is an open
 * question with xian, deliberately not answered here.
 */

/** The accepted spellings of "on" and "off", shared by the error message. */
const OFF_VALUES = ['off', '0', 'false', 'no'] as const;
const ON_VALUES = ['on', '1', 'true', 'yes'] as const;

/**
 * Is the writer switched on? **Default: off.**
 *
 * **Name.** `KLATCH_RAW_JSON` — the `KLATCH_` prefix every other lever in this
 * repo carries (`KLATCH_DB`, `KLATCH_FILES_DIR`, `KLATCH_EXPORT_ROOT`,
 * `KLATCH_FINGERPRINT_CACHE`), and the plain noun rather than a verb, because the
 * companion `KLATCH_RAW_JSON_DIR` has to read as the same lever's destination.
 *
 * **Off is the default, and that is the ruling rather than a preference.** What
 * was ruled is capture for *research* rounds; "fires on every reply in ordinary
 * local use" is explicitly not it. An unset variable therefore means no files, no
 * directory created, and no repo growth — the state every existing checkout is
 * already in.
 *
 * **Read per call, not captured at module load** — same reason as
 * `getExportRoot()` and `resolveFingerprintCacheEnabled()`: a probe sets the
 * variable when it spawns the server, which can be after this module is
 * imported, and a cached read would make the lever silently inert. A switch that
 * looks set and writes nothing is worse than no switch, because the probe reads
 * the empty directory as "the seam was never reached."
 *
 * **Unrecognised values throw; they never fall back to off.** Falling back to off
 * is exactly the silent-inertness failure above: `KLATCH_RAW_JSON=yes please`
 * would produce no files, and the absence would be indistinguishable from a seam
 * nothing traversed.
 *
 * **Where the throw lands — corrected 2026-12-02 after it was measured.** This
 * docblock used to say the throw "is raised before the stream starts … so a
 * misconfigured probe fails loudly on its first reply." Theseus drove that
 * (`docs/research/unit-559throwreach-2026-12-02/`) and the second half was false
 * in the shape it described: the only read was inside `streamClaudeCore`, where
 * the throw escaped as a rejection from a call every one of the seven production
 * call sites drops. The process did die — so not *silent* — but only **after**
 * the send route had answered 200 and committed one `streaming` row per
 * `@mention`ed entity, and nothing in this server reconciles orphaned
 * `streaming` rows. The claim is now built rather than asserted, in two places:
 *
 * - **`index.ts` calls this function at boot**, before `getDb()` migrates
 *   anything and before any route exists to insert a row. A probe that spawns
 *   the server with a misspelled value gets a non-zero exit and this message on
 *   stderr — which is what "fails on its first reply" was reaching for, one step
 *   earlier than a reply.
 * - **`streamClaudeCore` reads it inside its `try`**, not before it, so the
 *   residual case (the variable mutated in-process after a validated boot) marks
 *   the row `error` with this message rather than stranding it at `streaming`.
 */
export function resolveRawJsonEnabled(): boolean {
  const configured = process.env.KLATCH_RAW_JSON?.trim().toLowerCase();
  if (!configured) return false;
  if ((OFF_VALUES as readonly string[]).includes(configured)) return false;
  if ((ON_VALUES as readonly string[]).includes(configured)) return true;
  throw new Error(
    `KLATCH_RAW_JSON is set to ${JSON.stringify(configured)}, which is not one of ` +
    `on/off (also 1/0, true/false, yes/no). Refusing to fall back to off: a caller that set ` +
    `this variable is capturing replies, and an empty capture directory cannot be told apart ` +
    `from a seam no round reached.`);
}

/**
 * Where the files go. Default: `<project root>/docs/research/raw`.
 *
 * **Layout: one file per reply, named for the message id** —
 * `docs/research/raw/<messageId>.json`. xian's ruling is "keyed on message id",
 * and a flat file per id is the whole of that. A directory per id was the
 * alternative and is rejected for now: the only thing that would go in it is the
 * one file, and `docs/research/raw/roundNN/` — the ruling's original path — is
 * the shape that *caused* the question, because the seam has no round number to
 * put there. If a per-id directory is ever needed, nothing here prevents it.
 *
 * **Resolved from the project root, never the working directory.** The server
 * runs with its cwd at `packages/server` (`npm run dev -w packages/server`) while
 * `docs/` is one level up. Round 233 already paid for this once: a session file
 * committed to `exports/sessions/` was invisible in Browse because the scan was
 * handed the working directory. See `paths.ts`.
 *
 * **`KLATCH_RAW_JSON_DIR` relocates it**, with the same replace semantics as
 * `KLATCH_EXPORT_ROOT`: setting it moves the destination, it does not add a
 * second one. This exists so the tests and any probe that wants its own corpus
 * can capture into a temp directory instead of dirtying a tracked path in the
 * repo — the default destination is tracked on purpose (committing the artifacts
 * is the ruling), which means an un-relocated test run would leave real files in
 * `docs/`. A relative value resolves against the project root, for the same
 * reason `getExportRoot()` does: the working directory is not an input here.
 */
export function getRawJsonDir(): string {
  const configured = process.env.KLATCH_RAW_JSON_DIR?.trim();
  if (!configured) return path.join(getProjectRoot(), 'docs', 'research', 'raw');
  return path.isAbsolute(configured) ? configured : path.resolve(getProjectRoot(), configured);
}

/**
 * What one captured reply looks like on disk.
 *
 * `calls` is an array, not a single object, and that is the one shape decision
 * here that is not cosmetic. `streamClaudeCore` loops over tool-use rounds and
 * **reassigns** its `finalMessage` each time round, so a writer that recorded
 * only what the seam holds at completion would silently drop every pre-tool
 * round's raw JSON — and a recall round, which is precisely the kind this was
 * ruled for, is *two or more* SDK calls. One entry per SDK call, in order.
 */
export interface RawJsonCapture {
  /** The assistant message row these calls produced. The key, per the ruling. */
  messageId: string;
  /** Clock at write time, ISO 8601. Not the model's, not the row's `created_at`. */
  writtenAt: string;
  /** The model actually used for the turn, after the entity/default fallback. */
  model: string;
  /**
   * The SDK's own final message object per call, unmodified. Whatever the SDK
   * returned is what is recorded — nothing is reshaped, renamed or summarised,
   * because a reshaped artifact answers questions about the reshaping.
   */
  calls: unknown[];
}

/**
 * Message ids are `uuidv4()` out of the database, so this never fires in ordinary
 * use. It exists because the id becomes a **filename**: the one input that must
 * not be allowed to mean a path. Refused loudly rather than sanitised — a
 * silently renamed file is an artifact whose key does not match its content,
 * which is the one property this whole feature is for.
 */
const SAFE_ID = /^[A-Za-z0-9._-]+$/;

/**
 * Write one reply's raw JSON. Returns the path written, or `undefined` when the
 * switch is off.
 *
 * **Caller is expected to have checked the switch already** (so that the
 * unrecognised-value throw happens before the stream starts, not mid-reply), but
 * this checks again rather than trusting a boolean argument: a second read cannot
 * turn a no-write into a write, and it keeps the function honest if it is ever
 * called from somewhere new.
 *
 * **Overwrites.** A retry re-streams the same message row, and the right artifact
 * for that row is the attempt that produced the content now stored in it.
 */
export function writeRawJson(
  messageId: string,
  model: string,
  calls: readonly unknown[],
): string | undefined {
  if (!resolveRawJsonEnabled()) return undefined;

  if (!SAFE_ID.test(messageId)) {
    throw new Error(
      `Refusing to write a raw-JSON capture for message id ${JSON.stringify(messageId)}: ` +
      `the id is the filename, and this one is not [A-Za-z0-9._-]+.`);
  }

  const dir = getRawJsonDir();
  fs.mkdirSync(dir, { recursive: true });

  const capture: RawJsonCapture = {
    messageId,
    writtenAt: new Date().toISOString(),
    model,
    calls: [...calls],
  };

  const file = path.join(dir, `${messageId}.json`);
  fs.writeFileSync(file, JSON.stringify(capture, null, 2) + '\n', 'utf8');
  return file;
}
