/**
 * unit-559throwreach — P5, the rival that would rescue the word "loudly".
 *
 * **What this measures, and what it deliberately does NOT.** It measures Node's
 * *policy* for a promise that rejects with nobody awaiting or catching it, in
 * this repo's own Node, invoked the way the server is invoked. It does **not**
 * import `streamClaude`: that needs a database and the SDK, and the question at
 * P5 is about Node's unhandled-rejection mode, not about `client.ts`. The shape
 * is reproduced faithfully and the scoping is stated rather than left implicit.
 *
 * The shape under test, from `routes/messages.ts:113`:
 *
 *   streamClaude(channelId, assistant.assistantMessageId, entity, …);   // no await, no .catch
 *   return c.json({ … });                                              // 200, already answered
 *
 * `streamClaude` is `async` (`client.ts:1184`), so a throw inside it — including
 * one in its synchronous prefix, and including one from `streamClaudeCore`'s
 * synchronous prefix before that function's first `await` — becomes a **rejected
 * promise**, never a synchronous throw the route handler could see.
 *
 * Three arms, because "the process dies" and "the response was already sent" are
 * different claims and only both together say what a probe actually observes.
 */

import { spawnSync } from 'node:child_process';

/** Arm 1 — the fire-and-forget rejection, exactly the production shape. */
const FIRE_AND_FORGET = `
  async function streamClaudeCore() {
    throw new Error('KLATCH_RAW_JSON is set to "sure", which is not one of on/off');
  }
  async function streamClaude() { await streamClaudeCore(); }
  // The route: call it, do not await, do not catch, answer the request.
  streamClaude();
  console.log('ROUTE-ANSWERED-200');
  // Keep the process alive the way an HTTP server does, so the rejection is
  // observed by Node's policy rather than by process exit racing it.
  setTimeout(() => { console.log('STILL-ALIVE-AFTER-TICK'); }, 50);
`;

/** Arm 2 — the known NEGATIVE: same shape, but the rejection IS caught. */
const CAUGHT = `
  async function streamClaudeCore() {
    throw new Error('KLATCH_RAW_JSON is set to "sure", which is not one of on/off');
  }
  async function streamClaude() { await streamClaudeCore(); }
  streamClaude().catch((e) => console.log('CAUGHT:', e.message.slice(0, 20)));
  console.log('ROUTE-ANSWERED-200');
  setTimeout(() => { console.log('STILL-ALIVE-AFTER-TICK'); }, 50);
`;

/** Arm 3 — the known POSITIVE for the reader: no rejection at all. */
const CLEAN = `
  async function streamClaude() { return undefined; }
  streamClaude();
  console.log('ROUTE-ANSWERED-200');
  setTimeout(() => { console.log('STILL-ALIVE-AFTER-TICK'); }, 50);
`;

const ARMS = [
  ['fire-and-forget (production shape)', FIRE_AND_FORGET],
  ['caught (known negative)', CAUGHT],
  ['no rejection (known positive)', CLEAN],
];

console.log(`node ${process.version}`);
console.log('');

for (const [label, src] of ARMS) {
  const r = spawnSync(process.execPath, ['-e', src], { encoding: 'utf8' });
  const out = (r.stdout || '').trim().split('\n').filter(Boolean);
  const err = (r.stderr || '').trim();
  console.log(`── ${label}`);
  console.log(`   exit code        : ${r.status}`);
  console.log(`   route answered   : ${out.includes('ROUTE-ANSWERED-200') ? 'YES' : 'no'}`);
  console.log(`   survived a tick  : ${out.includes('STILL-ALIVE-AFTER-TICK') ? 'YES' : 'NO'}`);
  console.log(`   stderr names the switch: ${/KLATCH_RAW_JSON/.test(err) ? 'YES' : 'no'}`);
  console.log(`   stderr first line: ${err.split('\n')[0]?.slice(0, 96) || '(empty)'}`);
  console.log('');
}
