/**
 * unit-571streamhalf — POST-HOC: the reading RESULTS §3.1 says I did not have
 *
 * §3.1 against me: both keys in the driver's `routeSourceReading()` carry the
 * `||` that joins the two disjuncts, so under *either* cripple *both* read 0 —
 * the published per-state reading attests the REMOVED half and says nothing
 * about the SURVIVING one. This closes that in the same fire, without a server
 * and without re-running the matrix (which would make the published table a
 * second run).
 *
 * It is sound without the crippled files still existing because `applyState` is
 * a pure string substitution on bytes that are themselves pinned: the pristine
 * source comes from `git show 6e90b0ca:<route>`, and each reconstruction is
 * accepted ONLY if its sha256 equals the hash the driver read off disk at that
 * state's boot — the file the server for that state actually loaded. If a
 * reconstruction's hash misses, this script says so and grades nothing.
 *
 * Keys here are OPERAND-level and carry no `||`.
 */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const SUBJECT = '6e90b0ca';
const ROUTE_REL = 'packages/server/src/routes/messages.ts';
const FILTER_ANCHOR = "(m) => m.status === 'streaming' || isTurnPending(m.id));";

const sha = (s: string) => crypto.createHash('sha256').update(s).digest('hex');
const pristine = execFileSync('git', ['show', `${SUBJECT}:${ROUTE_REL}`], { cwd: REPO, encoding: 'utf8' });
const published = JSON.parse(fs.readFileSync(path.join(HERE, 'captures/matrix.json'), 'utf8'));

const reconstruct = (state: 'U' | 'C1' | 'C2') =>
  state === 'U' ? pristine
    : pristine.replace(FILTER_ANCHOR, state === 'C1'
      ? '(m) => isTurnPending(m.id));'
      : "(m) => m.status === 'streaming');");

/**
 * The filter expression itself, cut at its own anchor rather than by substring
 * search over the whole file — which is what put a COMMENT in the driver's
 * `filterLine` field (RESULTS §3.2).
 */
function filterExpression(src: string): string | null {
  const i = src.indexOf('const messages = getMessages(channelId).filter(');
  if (i < 0) return null;
  const j = src.indexOf(';', i);
  return src.slice(i, j + 1).replace(/\s+/g, ' ');
}

const rows = (['U', 'C1', 'C2'] as const).map((state) => {
  const src = reconstruct(state);
  const bootSha = published.states[state]?.sourceAtBoot?.sha256;
  const expr = filterExpression(src) ?? '';
  return {
    state,
    reconstructedSha256: sha(src),
    publishedBootSha256: bootSha,
    // The gate: without this, nothing below is about the file any server ran.
    matchesTheFileTheServerLoaded: sha(src) === bootSha,
    filterExpression: expr,
    // OPERAND-level, no `||` in either key.
    streamingOperandPresent: expr.includes("m.status === 'streaming'"),
    pendingOperandPresent: expr.includes('isTurnPending(m.id)'),
    joinedByOr: expr.includes('||'),
  };
});

const out = {
  ranAt: new Date().toISOString(),
  subject: SUBJECT,
  pristineSha256: sha(pristine),
  rows,
  verdict: {
    allThreeReconstructionsMatchTheirBootHash: rows.every((r) => r.matchesTheFileTheServerLoaded),
    // What §3.1 said was missing: the surviving operand, per cripple.
    C1_keptPendingOperand: rows.find((r) => r.state === 'C1')!.pendingOperandPresent
      && !rows.find((r) => r.state === 'C1')!.streamingOperandPresent,
    C2_keptStreamingOperand: rows.find((r) => r.state === 'C2')!.streamingOperandPresent
      && !rows.find((r) => r.state === 'C2')!.pendingOperandPresent,
    U_carriesBothJoinedByOr: rows.find((r) => r.state === 'U')!.streamingOperandPresent
      && rows.find((r) => r.state === 'U')!.pendingOperandPresent
      && rows.find((r) => r.state === 'U')!.joinedByOr,
  },
};

fs.writeFileSync(path.join(HERE, 'captures/operand-reading.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
