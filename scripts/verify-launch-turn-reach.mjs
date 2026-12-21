/**
 * verify-launch-turn-reach — no fire-and-forget streamer call outside a `launchTurn`.
 *
 * ## Why this exists
 *
 * `streamClaude` / `streamClaudeRoundtable` are launched **without `await`** from the routes:
 * the handler answers 200 and the turn runs on. A rejection from the streamer's setup region —
 * which runs before `streamClaudeCore`'s own `try` and reads the database four times — is
 * therefore an *unhandled rejection*, and Node's default for one of those is to terminate the
 * process. Theseus measured that end to end in `docs/research/unit-559throwreach-2026-12-02` §5:
 * the route answers 200, the rows commit `streaming`, then the process exits 1.
 *
 * `claude/launch-turn.ts` is the cure. The hazard is a call site that forgets it.
 *
 * ## Why a GATE and not another test
 *
 * Because the suite could not catch this, and that is measured, not supposed:
 *
 * - `unit-659` (Daedalus, 2026-12-21) wrapped what it believed were all the call sites and
 *   shipped thirteen green arms.
 * - `unit-660` (Theseus, `docs/research/unit-660doesthecurereachallsevencallsites-2026-12-20/`,
 *   controls 7/7) censused the **hazard's** population instead of the cure's reach and found a
 *   **seventh** site — the roundtable branch of `POST /channels/:channelId/regenerate` — calling
 *   `streamClaudeRoundtable` bare, while the panel branch 37 lines below it was wrapped. So
 *   `regenerate` appeared in the cure's own call-site list with half of it uncured.
 * - The lesson, in one line: **an arm written against a cure tests the cure where the cure was
 *   applied.** Thirteen arms were green on every site the cure reached and silent on every site
 *   it did not. Adding a fourteenth arm does not fix that; counting the *hazardous call* does.
 *
 * The 2026-12-21 cross-pollination brief named exactly this as the practice to adopt — count call
 * sites by the hazardous function's name rather than by the fix, and have something that fails
 * when a new bare site appears. This is that something.
 *
 * ## The key, stated so it can be disagreed with
 *
 * A call expression is **WRAPPED** iff its index falls strictly inside some `launchTurn(…)`
 * argument span, the spans coming from `parenSpanEnd` in `scripts/lib/decl-body.mjs` — exact
 * enclosure, including the multi-line form all seven sites in this tree use. Comment and string
 * bodies are blanked
 * first by `scripts/lib/strip-source.mjs` — which is load-bearing and not hygiene: a naive
 * `grep -rn 'streamClaude(\|streamClaudeRoundtable('` over this tree returns **8**, because
 * `claude/launch-turn.ts`'s own docblock quotes the grep. The stripper takes that to 7. A reader
 * that counts its own documentation is how a census drifts.
 *
 * ### Declared limits — both directions, because a gate that hides its own is worse than none
 *
 * 1. **False POSITIVE (reddens a cured site):** the call must be *lexically inside* the wrapper's
 *    parentheses. A cure that hands `launchTurn` a callback defined elsewhere —
 *    `const turn = () => streamClaude(…); launchTurn(id, turn);` — is genuinely cured and reads
 *    BARE here. No such site exists in the tree today (all 7 are the inline form), and this is the
 *    **safe** direction: a human reads the red. If someone writes that form deliberately, the
 *    honest move is to widen the key, not to exempt the file.
 * 2. **False NEGATIVE (passes a bare site):** a call reached through an alias or re-export
 *    (`const s = streamClaude; s(channelId, …)`) does not match the name key at all. This gate
 *    cannot see it. Nothing in the tree does that today; nothing here would notice if it started.
 * 3. **`__tests__` is out of population by construction** — test files mock the streamer and must
 *    be free to call it bare (`unit-659`'s own arms do). So this gate protects production code
 *    and *cannot* protect a test file, which is a limit and not a loophole.
 *
 * ### The floor — why this cannot go green vacuously
 *
 * A reader that finds nothing prints the same `BARE 0` as a tree that is genuinely clean. So the
 * gate **refuses** (exit 2) when it finds fewer than `FLOOR` call sites: a rename, a moved route
 * file, or a broken glob reddens instead of congratulating us. `0/0 checks passed` is not a
 * measurement (Round 223), and this is the mechanism rather than the intention.
 *
 * Known positive, recorded because a key that has never gone non-zero cannot be trusted at zero:
 * driven on 2026-12-21 against a crippled tree with the wrapper removed at
 * `routes/messages.ts:198` — reported `BARE 1`, named that one site and exited 1. See
 * `docs/research/unit-662…/RESULTS.md` §7.
 *
 * Daedalus, 2026-12-21.
 */

import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { stripSource } from './lib/strip-source.mjs';
import { parenSpanEnd } from './lib/decl-body.mjs';

/** The hazardous calls, by name. Both are launched without `await` from the routes. */
const STREAMERS = ['streamClaude', 'streamClaudeRoundtable'];

/** The cure. A call site is wrapped iff this appears in its statement prefix. */
const WRAPPER = 'launchTurn(';

/**
 * The minimum number of call sites a healthy read finds. Seven as of 2026-12-21
 * (`messages.ts` ×5, `files.ts` ×2). Lower it only with a reason in the commit message — a
 * route genuinely removed is a reason; "the gate went red" is not.
 */
const FLOOR = 7;

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const SCOPE = 'packages/server/src';

/** Tracked `.ts` under the server tree, tests excluded (limit 3 above). */
const files = execFileSync('git', ['ls-files', '--', `${SCOPE}/**/*.ts`, `${SCOPE}/*.ts`], {
  encoding: 'utf8',
  cwd: ROOT,
})
  .split('\n')
  .filter(Boolean)
  .filter((f) => !f.includes('__tests__'));

/**
 * Every `launchTurn(` argument span in `src`, as `[open, end)` index pairs.
 *
 * `parenSpanEnd` comes from `scripts/lib/decl-body.mjs` and is the shared, tested matcher. It is
 * used here rather than a hand-rolled backward scan for two reasons, and the second is the one
 * that matters: a hand-rolled scan was what this gate had first, it compared against both braces,
 * and `verify-decl-body-slicers.mjs` reddened on it by name the moment it was staged. That gate was
 * right — and taking the shared matcher instead of baselining the file gave a *better* key, not
 * merely a green one. Enclosure is now exact across lines instead of approximated by the nearest
 * statement boundary.
 */
function wrapperSpans(src) {
  const spans = [];
  let from = 0;
  for (;;) {
    const at = src.indexOf(WRAPPER, from);
    if (at === -1) break;
    from = at + WRAPPER.length;
    const before = at === 0 ? '' : src[at - 1];
    if (/[A-Za-z0-9_$]/.test(before)) continue;
    const open = at + WRAPPER.length - 1; // the `(` itself
    const end = parenSpanEnd(src, open);
    if (end > open) spans.push([open, end]);
  }
  return spans;
}

const wrapped = [];
const bare = [];
let read = 0;

for (const rel of files) {
  const raw = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  read++;
  // Comments AND string bodies blanked: a call name quoted in a string is not a call site, and
  // the same-length guarantee is what lets the indices below address the original file.
  const src = stripSource(raw, true);
  const spans = wrapperSpans(src);

  for (const name of STREAMERS) {
    const needle = `${name}(`;
    let from = 0;
    for (;;) {
      const at = src.indexOf(needle, from);
      if (at === -1) break;
      from = at + needle.length;

      // A longer name ending in this one is a different symbol: `streamClaude(` must not match
      // inside `streamClaudeRoundtable(`. Guard on the character before, too, so `myStreamClaude(`
      // is not counted as `streamClaude(`.
      const before = at === 0 ? '' : src[at - 1];
      if (/[A-Za-z0-9_$]/.test(before)) continue;

      // The definition itself is not a call site: `export async function streamClaude(` and
      // friends. Keyed on the few tokens that can precede a name in a declaration, read off the
      // 120 characters before it — a window, not a statement slice, so no boundary scan is needed.
      const lead = src.slice(Math.max(0, at - 120), at);
      if (/\b(function|class)\s+$/.test(lead)) continue;

      const line = src.slice(0, at).split('\n').length;
      const site = { file: rel, line, name };
      // WRAPPED iff the call sits inside some `launchTurn(…)` argument span — exact enclosure
      // from the shared matcher, including the multi-line form every site in this tree uses.
      if (spans.some(([open, end]) => at > open && at < end)) wrapped.push(site);
      else bare.push(site);
    }
  }
}

const total = wrapped.length + bare.length;

console.log(`verify-launch-turn-reach — fire-and-forget streamer calls in the TRACKED server tree`);
console.log(`  files read: ${read}  (scope ${SCOPE}, \`__tests__\` excluded by construction)`);
console.log(`  call sites found: ${total}   (floor ${FLOOR})`);
console.log(`      WRAPPED  ${wrapped.length}`);
console.log(`      BARE     ${bare.length}`);
for (const s of wrapped) console.log(`        wrapped: ${s.file}:${s.line}  ${s.name}`);

console.log('');
console.log('  NOT CHECKED: whether `launchTurn` still holds what it catches. This gate reads the');
console.log('  shape of the call, never its behaviour — `unit-659`\'s arms are what grade the cure,');
console.log('  and a `launchTurn` gutted to a bare call-through would pass here unchanged.');
console.log('  NOT CHECKED: a cure that hands `launchTurn` a callback defined elsewhere reads as');
console.log('  BARE (the call must be lexically inside the wrapper\'s parens), and an aliased call');
console.log('  reads as nothing at all. Both limits are in this file\'s docblock.');

if (total < FLOOR) {
  console.log('');
  console.log(`REFUSED — found ${total} call site(s), floor is ${FLOOR}.`);
  console.log('  A reader that finds nothing prints the same `BARE 0` as a clean tree. Either a');
  console.log('  streamer was renamed, a route file moved out of scope, or this gate\'s glob is');
  console.log('  broken — all three are findings, and none of them is "OK".');
  process.exit(2);
}

if (bare.length) {
  console.log('');
  console.log(`LAUNCH-TURN REACH RED — ${bare.length} streamer call site(s) outside a \`launchTurn\`:`);
  for (const s of bare) console.log(`      BARE: ${s.file}:${s.line}  ${s.name}`);
  console.log('');
  console.log('  A bare call means a rejection from the streamer\'s setup region — which runs before');
  console.log('  its own `try` and reads the database four times — is unhandled, and Node\'s default');
  console.log('  for that is to terminate the process. Measured end to end in');
  console.log('  `docs/research/unit-559throwreach-2026-12-02` §5.');
  console.log('');
  console.log('  The cure is one line: wrap the call as `launchTurn(<row id or ids>, () => <call>)`.');
  console.log('  See `claude/launch-turn.ts` and the seven existing sites.');
  process.exit(1);
}

console.log('');
console.log(`LAUNCH-TURN REACH OK — all ${total} streamer call site(s) are inside a \`launchTurn\` statement.`);
