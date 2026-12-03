/**
 * How long an SSE observer waits for an emitter that has not appeared yet.
 *
 * `GET /messages/:id/stream` can arrive before the stream it wants exists — a
 * roundtable entity waiting for its turn is the ordinary case — so the route
 * polls `activeStreams` rather than answering immediately. Two minutes is the
 * value that branch has always used; this function only makes it settable.
 *
 * **Why a lever at all.** The wait is also the *only* thing standing between a
 * test and the orphan branch underneath it. Theseus measured that branch
 * (`docs/research/unit-560orphanrestart-2026-12-02/`): against an orphaned
 * `streaming` row — one whose process died with the emitter in it — the route
 * waited **120,008 ms** and then told the client the message had **completed**,
 * with an empty string. A suite cannot afford a two-minute arm per observation,
 * so before this lever existed the only way to see that branch was a bespoke
 * drive outside the suite. The cure in `routes/messages.ts` has standing arms
 * because this variable exists.
 *
 * **Read per call, not captured at module load** — same reason as
 * `resolveRawJsonEnabled()` and `getExportRoot()`: a probe sets the variable
 * when it spawns the server, which can be after this module is imported, and a
 * cached read would make the lever silently inert.
 *
 * **Unrecognised values throw; they never fall back to the default.** A silent
 * fallback is the worst outcome for exactly the caller who sets this: a probe
 * that asked for a 300 ms wait and got 120 s does not see a configuration
 * error, it sees a branch that appears unreachable, and concludes the opposite
 * of the truth. Validated at boot in `index.ts`, next to `PORT` and
 * `KLATCH_RAW_JSON`, so a misconfigured value is refused before `getDb()`
 * migrates anything and before any route exists to insert a row.
 */
export const DEFAULT_STREAM_MAX_WAIT_MS = 120_000;

export function resolveStreamMaxWaitMs(): number {
  const raw = process.env.KLATCH_STREAM_MAX_WAIT_MS?.trim();
  if (!raw) return DEFAULT_STREAM_MAX_WAIT_MS;

  // `Number()` and not `parseInt`, deliberately: `parseInt('300abc')` is 300,
  // which is the silent-acceptance failure one character away from the silent
  // -fallback one. A value this function accepts has to be the whole string.
  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(
      `KLATCH_STREAM_MAX_WAIT_MS is set to ${JSON.stringify(raw)}, which is not a positive ` +
      `whole number of milliseconds. Refusing to fall back to ${DEFAULT_STREAM_MAX_WAIT_MS}: a ` +
      `caller that set this variable is waiting on the stream route deliberately, and a wait ` +
      `that silently stays at two minutes reads as an unreachable branch rather than as a ` +
      `misconfiguration.`);
  }
  return parsed;
}
