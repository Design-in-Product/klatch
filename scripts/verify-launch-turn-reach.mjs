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
 * Three buckets, not two, and the third one exists because of a finding against the first version
 * of this file (see "What `WRAPPED` does and does not mean" below):
 *
 * - **BARE** — the call is outside every `launchTurn(…)` argument span. Exit 1.
 * - **UNRETURNED** — the call is *inside* a span but in direct **statement position**: the nearest
 *   non-whitespace character before it, within that span, is `{` or `;`. Its value is discarded at
 *   a statement boundary, so `launchTurn` never receives the streamer's promise and `fail` cannot
 *   run. Exit 1.
 * - **WRAPPED** — inside a span, not in statement position. Exit 0.
 *
 * A span comes from `parenSpanEnd` in `scripts/lib/decl-body.mjs` — exact enclosure, including the
 * multi-line form all seven sites in this tree use. Comment and string bodies are blanked
 * first by `scripts/lib/strip-source.mjs` — which is load-bearing and not hygiene: a naive
 * `grep -rn 'streamClaude(\|streamClaudeRoundtable('` over this tree returns **8**, because
 * `claude/launch-turn.ts`'s own docblock quotes the grep. The stripper takes that to 7. A reader
 * that counts its own documentation is how a census drifts.
 *
 * ## What `WRAPPED` does and does not mean — the finding this file's second version answers
 *
 * The first version of this gate had two buckets, and its red text spent `WRAPPED` as a verdict
 * about **the rejection being held**. Those are different properties and Theseus measured them
 * coming apart four hours after the gate shipped
 * (`docs/research/unit-663doesawrappedverdictmeanthecallisheld-2026-12-21/`, PREREG `464454aa`,
 * results `93db9af2`; reproduced here under my own hand as `unit-664` P1/P2/P2neg):
 *
 * `launchTurn(ids, run)` holds iff **`run()` returns** the streamer's promise. So
 * `async () => { streamClaude(…); }` is lexically enclosed, is never returned, and leaves the
 * rejection on `unhandledRejection` — and the first version of this gate called it `WRAPPED`,
 * `BARE 0`, exit 0.
 *
 * **And it typechecks.** Measured, both directions, `unit-664` captures
 * `ASYNC_BLOCK-typecheck.out` and `BLOCK_NO_ASYNC-typecheck.out`:
 *
 * - `async () => { streamClaude(…); }` → `npm run typecheck` exit 0, zero `error TS` lines.
 * - the same body **without** `async` → `src/routes/messages.ts(198,46): error TS2345: Argument of
 *   type '() => void' is not assignable to parameter of type '() => Promise<unknown>'.`
 *
 * That second line is what makes the first one mean something: `tsc` *does* have an opinion about
 * `run`'s type, it *does* reject one of the two block-bodied forms, and **the form it accepts is
 * the unheld one**. "TypeScript would catch that" is right about the shape nobody writes and wrong
 * about the shape someone writes.
 *
 * The `UNRETURNED` bucket is the answer to that specific family. **`WRAPPED` still does not mean
 * held** — it now means "enclosed, and not discarded at a statement boundary", which is strictly
 * more than the old verdict and still strictly less than the property. The remaining gap is in the
 * declared limits below, and the gate's own output says so rather than leaving it to this docblock.
 *
 * ### Why statement position (a blacklist) and not `=>`/`return`/`await` (a whitelist)
 *
 * Theseus's §5.2 offered the whitelist: require the call to be immediately preceded by `=>`,
 * `return` or `await`. Registered before measuring (`unit-664` PREREG `954d5bb8`) and the reason it
 * was not taken: the whitelist reddens forms that genuinely **hold** —
 * `() => (\n  streamClaude(…))`, `const p = streamClaude(…); return p`,
 * `Promise.all([streamClaude(…)])` — so it buys the unheld family at the price of false positives
 * on correct cures. Statement position names the family that *cannot* hold directly: a call whose
 * value is dropped at a `{` or a `;`. `unit-664` P6 is the known negative that grades this choice —
 * `async () => { const p = streamClaude(…); return p; }` is held, is inside a block, and stays
 * `WRAPPED`.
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
 * 4. **False NEGATIVE (passes an unheld site): statement position reached by anything other than
 *    `{` or `;`.** The key reads exactly two characters, and both are measured known positives
 *    (`unit-664` P5 on `{`, P7 on `;`). `async () => { if (x) streamClaude(…); }` is **unheld** and
 *    reads `WRAPPED`, because the character before the call is `)`.
 *
 *    Why `)` was not added, stated honestly: **not** because a held form would redden — no held
 *    form preceded by `)` has been found, and the obvious candidates all fail the test
 *    (`() => (streamClaude(…))` is preceded by `(`, `rows.map((r) => streamClaude(…))` by `=>`).
 *    It was not added because **nothing was driven for it.** `{` and `;` each have a known positive
 *    in `unit-664`; `)` would have neither a positive nor a negative, and a character added to a
 *    key on reasoning alone is the thing this project keeps finding wrong. It is a candidate for a
 *    later unit with its own cripples, not a judgement already made. Nothing in the tree writes the
 *    `if (x)` form today.
 *
 * For contrast, two forms that read `WRAPPED` and are **correctly** green, listed because they are
 * the first things a reader asks about after limit 4: `async () => { await streamClaude(…); }` is
 * held (the `async` function's own promise rejects, and `launchTurn` holds that one), and the key
 * leaves it alone because `await` — not `{` or `;` — precedes the call. And
 * `async () => { try { streamClaude(…); } catch {} }` correctly reddens on the inner `{`: a
 * synchronous `try` does not catch an async rejection, so that form is unheld.
 *
 * ### The floor — why this cannot go green vacuously
 *
 * A reader that finds nothing prints the same `BARE 0` as a tree that is genuinely clean. So the
 * gate **refuses** (exit 2) when it finds fewer than `FLOOR` call sites: a rename, a moved route
 * file, or a broken glob reddens instead of congratulating us. `0/0 checks passed` is not a
 * measurement (Round 223), and this is the mechanism rather than the intention.
 *
 * Known positives, recorded because a key that has never gone non-zero cannot be trusted at zero.
 * All four driven at the same live site, `routes/messages.ts:198-199`, each cripple refusing unless
 * its anchor matched exactly once (`unit-664/arm.mjs`, captures beside it):
 *
 * | cripple            | shape                                             | verdict      | exit |
 * |--------------------|---------------------------------------------------|--------------|------|
 * | `BARE`             | wrapper removed                                   | `BARE 1`     | 1    |
 * | `ASYNC_BLOCK`      | `async () => { streamClaude(…); }`                | `UNRETURNED 1` | 1  |
 * | `SECOND_STATEMENT` | `async () => { void 0; streamClaude(…); }`        | `UNRETURNED 1` | 1  |
 * | `ASSIGN_RETURN`    | `async () => { const p = streamClaude(…); return p; }` | `WRAPPED 7` | 0 |
 *
 * The last row is a known **negative** and is the one that grades the key's choice: that form is
 * genuinely held, it sits inside a block, and it stays green. The two `UNRETURNED` rows are matched
 * on different characters (`{` and `;`) so neither stands in for the other. `BARE` is kept in the
 * set because a narrowing that quietly killed the bucket it was built for would otherwise read as
 * a clean pass. Earlier `BARE`-only drive: `docs/research/unit-662…/RESULTS.md` §7.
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

/**
 * Is this call in direct statement position inside the span that encloses it?
 *
 * The nearest non-whitespace character before the call, measured from the wrapper's `(` so the
 * window can never run past the callback into the surrounding route. `{` opens a block body, `;`
 * ends the previous statement; in either case the call's value is dropped and `launchTurn` is
 * handed `undefined` or the `async` wrapper's own already-resolved promise. Comments and string
 * bodies were blanked upstream by `stripSource`, so a `;` inside a comment cannot reach this test.
 */
function isStatementPosition(src, spanOpen, at) {
  const prefix = src.slice(spanOpen + 1, at).replace(/\s+$/, '');
  const last = prefix.slice(-1);
  return last === '{' || last === ';';
}

const wrapped = [];
const unreturned = [];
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
      // Enclosure first — exact, from the shared matcher, including the multi-line form every site
      // in this tree uses. Then statement position, which is what separates "enclosed" from
      // "the promise actually reaches `launchTurn`". The two were one bucket until 2026-12-21.
      const enclosing = spans.find(([open, end]) => at > open && at < end);
      if (!enclosing) bare.push(site);
      else if (isStatementPosition(src, enclosing[0], at)) unreturned.push(site);
      else wrapped.push(site);
    }
  }
}

const total = wrapped.length + unreturned.length + bare.length;

console.log(`verify-launch-turn-reach — fire-and-forget streamer calls in the TRACKED server tree`);
console.log(`  files read: ${read}  (scope ${SCOPE}, \`__tests__\` excluded by construction)`);
console.log(`  call sites found: ${total}   (floor ${FLOOR})`);
console.log(`      WRAPPED     ${wrapped.length}   (enclosed, not at a statement boundary)`);
console.log(`      UNRETURNED  ${unreturned.length}   (enclosed, value dropped after \`{\` or \`;\` — NOT held)`);
console.log(`      BARE        ${bare.length}   (outside every \`launchTurn(…)\` span)`);
for (const s of wrapped) console.log(`        wrapped: ${s.file}:${s.line}  ${s.name}`);

console.log('');
console.log('  NOT CHECKED: whether `launchTurn` still holds what it catches. This gate reads the');
console.log('  shape of the call, never its behaviour — `unit-659`\'s arms are what grade the cure,');
console.log('  and a `launchTurn` gutted to a bare call-through would pass here unchanged.');
console.log('  NOT CHECKED, and this is the one to read: **`WRAPPED` is not a verdict that the');
console.log('  rejection is HELD.** `launchTurn` holds iff `run()` RETURNS the promise. This gate');
console.log('  reads enclosure plus two statement-boundary characters, so it still passes an unheld');
console.log('  call reached any other way — `async () => { if (x) streamClaude(…); }` reads WRAPPED,');
console.log('  is unheld, and typechecks (TS rejects only the form without `async`: unit-664 P2neg).');
console.log('  NOT CHECKED: a cure that hands `launchTurn` a callback defined elsewhere reads as');
console.log('  BARE (the call must be lexically inside the wrapper\'s parens), and an aliased call');
console.log('  reads as nothing at all. All limits are in this file\'s docblock.');

if (total < FLOOR) {
  console.log('');
  console.log(`REFUSED — found ${total} call site(s), floor is ${FLOOR}.`);
  console.log('  A reader that finds nothing prints the same `BARE 0` as a clean tree. Either a');
  console.log('  streamer was renamed, a route file moved out of scope, or this gate\'s glob is');
  console.log('  broken — all three are findings, and none of them is "OK".');
  process.exit(2);
}

if (bare.length || unreturned.length) {
  console.log('');
  console.log(
    `LAUNCH-TURN REACH RED — ${bare.length + unreturned.length} streamer call site(s) whose rejection is not held:`
  );
  for (const s of bare) console.log(`      BARE: ${s.file}:${s.line}  ${s.name}`);
  for (const s of unreturned) console.log(`      UNRETURNED: ${s.file}:${s.line}  ${s.name}`);
  console.log('');
  console.log('  An unheld call means a rejection from the streamer\'s setup region — which runs');
  console.log('  before its own `try` and reads the database four times — is unhandled, and Node\'s');
  console.log('  default for that is to terminate the process. Measured end to end in');
  console.log('  `docs/research/unit-559throwreach-2026-12-02` §5.');
  if (bare.length) {
    console.log('');
    console.log('  BARE: the call is outside every `launchTurn(…)`. The cure is one line — wrap it as');
    console.log('  `launchTurn(<row id or ids>, () => <call>)`. See the seven existing sites.');
  }
  if (unreturned.length) {
    console.log('');
    // Not `  UNRETURNED: …` at line start: this gate's own machine-readable site lines are
    // `      UNRETURNED: <file>:<line>`, and `unit-664`'s arm keyed on that label picked this
    // explanatory line up as an eighth site. A reader that counts its own prose is the class this
    // file's `stripSource` exists for, met again one layer out, in the output rather than the input.
    console.log('  About UNRETURNED — the call IS inside a `launchTurn(…)`, and that is not enough.');
    console.log('  `launchTurn` holds the rejection iff the callback RETURNS the promise, and this');
    console.log('  call\'s value is dropped at a `{` or `;`. `async () => { streamClaude(…); }` hands');
    console.log('  the wrapper an already-resolved promise and leaves the real one unheld — it');
    console.log('  typechecks, and until 2026-12-21 this gate called it WRAPPED (unit-663/unit-664).');
    console.log('  The cure is to return it: `async () => { …; return streamClaude(…); }`, or use the');
    console.log('  concise form `() => streamClaude(…)` the seven live sites use.');
  }
  process.exit(1);
}

console.log('');
console.log(`LAUNCH-TURN REACH OK — all ${total} streamer call site(s) are enclosed by a \`launchTurn\` and none is at a statement boundary.`);
