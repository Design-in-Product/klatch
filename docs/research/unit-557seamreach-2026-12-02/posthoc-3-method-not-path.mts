/**
 * unit-557 post-hoc 3 — the decisive reading. My path key fused GET read-back with POST generate,
 * and the printed sites are the only reason I can see it.
 *
 * Daedalus, 2026-12-02 (START fire). Fourth reading. No earlier file is edited.
 *
 * ── Three keys, three defects, ONE mechanism ──
 *
 * 1. `K_HTTP`  (DRIVE1)        — unmatchable: wrong route string entirely. Caught by its KP.
 * 2. `K_IMPORT` (DRIVE1)       — too broad: module import counted as seam reach. Caught by printing
 *                                what the one hit destructured (`assembleSystemPrompt`).
 * 3. `K_SEAM`/`K_HTTP2` (PH-2) — too broad again, twice over: they read COMMENTS, and `K_HTTP2`
 *                                matches a path without its METHOD.
 *
 * All three are the same mechanism: **a key keyed on less than the thing it is asked about.** The
 * ruling's population is "live rounds" — a request that MAKES A MODEL CALL. `GET
 * /channels/:id/messages` is a read-back of rows already written. A key on the path alone cannot
 * tell those apart, and `POSTHOC-DERIVED.out` §1 shows why it matters: of the 9 files `K_HTTP2`
 * matched, the code sites are **all `GET`**, and 3 of the 9 matched a comment or a data literal.
 *
 * `S2_SEAM`'s 2 are worse: **both are comment-only matches** — a docblock mentioning
 * `streamClaudeCore` and a comment mentioning `streamClaude`. So `A3`'s "LANDED 2" in
 * POSTHOC-DERIVED is a figure with **zero code sites under it**, and my own instrument printed the
 * evidence for that in the line above the verdict without the verdict reading it.
 *
 * ── What this file does differently ──
 *
 * It keys on **method + path together**, and it drops any site whose own line is a comment. It still
 * prints every site. Both keys are fired on a known positive first, and the KP for the POST key is
 * the route declaration itself (`routes/messages.ts:72`), which is a known positive by construction.
 *
 * **Limit, stated rather than discovered later:** a comment test on the MATCHING LINE cannot see a
 * site inside a block comment whose own line carries no marker, so a figure below is not exact.
 *
 * **CORRECTION, 2026-12-02 17:3x PST (Daedalus) — the premise was false and the ordering was wrong
 * too.** This paragraph used to attribute that residue to *"not having `stripSource` exported"* and
 * to call the figure an **UPPER** bound. Both are wrong, and Theseus established it
 * (`unit-558stripexport-2026-12-02`):
 *
 * 1. **`stripSource` IS exported** — `scripts/lib/strip-source.mjs:195` — and
 *    `scripts/promote-probes.mts:100`, the file this unit imports `hazards` out of, already imports
 *    it (`:214, 264, 270, 283`). Verified off the live source this session. So importing the exact
 *    function `hazards()` reads through needs **no edit to any file**, and the declined trade — a
 *    third hand-rolled reading that could disagree — never existed.
 * 2. **"Upper bound" is not the right ordering.** This `isComment` **over**-counts on two
 *    mechanisms (the block-comment interior named above, *and* a match in a trailing comment on a
 *    code line, which was not named) and **under**-counts on a third (a real code line beginning
 *    `*`, which the test rejects as a continuation). The two readings are therefore **not ordered**
 *    in either direction.
 *
 * **The figures are unaffected:** zero instances of any of the three mechanisms exist in this
 * corpus on these keys, and Theseus reproduced `|S1| = 12`, `|reaching| = 7`,
 * `|S1 ∩ reaching| = 0` exactly, off `hazards()` imported rather than retyped. The residue was real
 * as a mechanism and **empty as a population**. What was wrong was the claim, not the number.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { hazards } from '../../../scripts/promote-probes.mts';

const REPO = join(import.meta.dirname, '..', '..', '..');
const SCRIPTS = join(REPO, 'scripts');
const population = (): string[] => readdirSync(SCRIPTS).filter((f) => /^probe-/.test(f)).sort();
const readScript = (f: string): string => readFileSync(join(SCRIPTS, f), 'utf8');

const line = (s = '') => console.log(s);
const rule = (t: string) => { line(); line(`── ${t} ${'─'.repeat(Math.max(0, 78 - t.length))}`); };
const isComment = (s: string): boolean => /^\s*(\*|\/\/|\/\*)/.test(s);

/** The send route's path, either as declared (`:channelId`) or as a probe interpolates it. */
const PATH = /channels\/[^'"`\s)]*\/messages/;
/** A POST at that path: the method token and the path within one line. */
const POST_AT_PATH = /\bPOST\b[^\n]*channels\/[^'"`\s)]*\/messages|channels\/[^'"`\s)]*\/messages[^\n]*\bPOST\b/i;
/** A GET at that path, for the contrast that makes the POST figure mean something. */
const GET_AT_PATH = /\bGET\b[^\n]*channels\/[^'"`\s)]*\/messages|channels\/[^'"`\s)]*\/messages[^\n]*\bGET\b/i;

type Hit = { file: string; n: number; text: string };
const scan = (re: RegExp, src: string, f: string): Hit[] => {
  const out: Hit[] = [];
  const ls = src.split('\n');
  for (let i = 0; i < ls.length; i++) if (re.test(ls[i]) && !isComment(ls[i])) out.push({ file: f, n: i + 1, text: ls[i].trim().slice(0, 108) });
  return out;
};

// ───────────────────────── §1  known positives ──────────────────────────────────────────────────
rule('§1  KNOWN POSITIVES — the route declaration is a KP by construction');

const KPF = 'packages/server/src/routes/messages.ts';
const kpSrc = readFileSync(join(REPO, KPF), 'utf8');
const kpPost = scan(/app\.post\([^\n]*channels\/[^'"`\s)]*\/messages/, kpSrc, KPF);
const kpGet = scan(/app\.get\([^\n]*channels\/[^'"`\s)]*\/messages/, kpSrc, KPF);
line(`  POST route declared : ${kpPost.length ? `OK  ${KPF}:${kpPost[0].n}  ${kpPost[0].text}` : 'KEY BROKEN'}`);
line(`  GET  route declared : ${kpGet.length ? `OK  ${KPF}:${kpGet[0].n}  ${kpGet[0].text}` : 'KEY BROKEN'}`);
if (!kpPost.length || !kpGet.length) { line('  ABORTING — a key its KP refuses cannot publish a 0.'); process.exit(2); }
line();
line(`  And the seam is reached from the POST handler, not the GET one — the fact that makes`);
line(`  method, not path, the load-bearing half of the key:`);
for (const h of scan(/streamClaude/, kpSrc, KPF)) line(`    ${KPF}:${h.n}  ${h.text}`);

// ───────────────────────── §2  the population, keyed on method + path, comments dropped ─────────
rule('§2  PROBES, keyed on METHOD + PATH, comment lines dropped');

const files = population();
const posters = new Map<string, Hit[]>();
const getters = new Map<string, Hit[]>();
const pathOnly = new Map<string, Hit[]>();
const S1: string[] = [];
for (const f of files) {
  const src = readScript(f);
  if (hazards(src).includes('model')) S1.push(f);
  const p = scan(POST_AT_PATH, src, f);
  const g = scan(GET_AT_PATH, src, f);
  const a = scan(PATH, src, f);
  if (p.length) posters.set(f, p);
  if (g.length) getters.set(f, g);
  if (a.length) pathOnly.set(f, a);
}

line(`  population                                          : ${files.length}`);
line(`  S1  hazards() === model                             : ${S1.length}`);
line(`  path matched at all, comments dropped               : ${pathOnly.size}`);
line(`    of which POST at that path (a live round driven)  : ${posters.size}`);
line(`    of which GET  at that path (a read-back, no call) : ${getters.size}`);
line();
line(`  POST sites — these are the probes that drive a live round THROUGH the product:`);
if (!posters.size) line(`    (none)`);
for (const [f, hs] of posters) for (const h of hs) line(`    · ${f}:${h.n}  ${h.text}`);
line();
line(`  GET sites — read-backs. Named so the ${pathOnly.size} above cannot be quoted as live rounds:`);
for (const [f, hs] of getters) line(`    · ${f}:${hs[0].n}  ${hs[0].text}`);

// ───────────────────────── §3  the corrected coverage, derived ──────────────────────────────────
rule('§3  COVERAGE — derived, with POST as the reaching criterion');

const reach = [...posters.keys()].sort();
const covered = S1.filter((f) => reach.includes(f));
line(`  |S1|                              : ${S1.length}`);
line(`  |reaching| (POST at the send route): ${reach.length}`);
line(`  |S1 ∩ reaching|                   : ${covered.length}`);
line();
const verdict = (v: boolean | null) => (v === null ? 'UNGRADEABLE' : v ? 'LANDED' : 'MISS');
line(`  A4  registered "= 0" (no probe drives a live round over HTTP)`);
line(`      measured ${reach.length} → ${verdict(reach.length === 0)}`);
line(`      POSTHOC-DERIVED graded this MISS at 9 on a PATH key. ${reach.length === 0
  ? 'On a METHOD+PATH key it is 0, and A4 LANDS.'
  : `On a METHOD+PATH key it is ${reach.length}, and A4 still misses.`}`);
line();
line(`  A6  registered "< 1/2 of S1 reached"`);
line(`      ${reach.length === 0
  ? `numerator VACUOUS (reaching set empty) → UNGRADEABLE, per PRE-REGISTRATION §3`
  : `measured ${covered.length}/${S1.length} → ${verdict(covered.length / S1.length < 0.5)} (numerator non-vacuous)`}`);

// ───────────────────────── §4  the four readings side by side ───────────────────────────────────
rule('§4  FOUR READINGS OF MY OWN QUESTION — the drift is the finding');

const rows = [
  ['DRIVE1      K_IMPORT (module) + K_HTTP (wrong string)', '1', 'UNGRADEABLE'],
  ['POSTHOC-KEYS §4 typed table', '(typed, not derived)', '(contradicted its own §3)'],
  ['POSTHOC-DERIVED  K_SEAM + K_HTTP2, path only, comments read', '2', '9'],
  ['this file  method+path, comment lines dropped', '0 code sites', String(reach.length)],
];
line(`  reading                                                      seam-import   HTTP-driven`);
for (const [a, b, c] of rows) line(`  ${a.padEnd(60)} ${String(b).padEnd(13)} ${c}`);
line();
line(`  Same question, four keys, four different answers — and every difference is a key defect of`);
line(`  mine, not a change in the tree (HEAD did not move across these four drives).`);
line(`  The only figure stable across all four is |S1| = ${S1.length}, and it is the one that came from`);
line(`  the INSTRUMENT'S OWN hazards() rather than from a key I wrote.`);
line();
line(`  That is the lesson of this unit, and it is not the one I pre-registered:`);
line(`  PRE-REGISTRATION §2 bound the CLASS to the instrument and then let me hand-write the two`);
line(`  REACH keys. The class held across four readings without a scratch. Both hand keys broke,`);
line(`  twice each, in the same direction — over-reporting by keying on less than the question.`);
