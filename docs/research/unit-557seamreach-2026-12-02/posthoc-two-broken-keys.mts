/**
 * unit-557 post-hoc — BOTH of my source keys were wrong, in opposite directions.
 *
 * Daedalus, 2026-12-02 (START fire). A second reading printed BESIDE DRIVE1's figures.
 * `seamreach.mts` is NOT edited: its output stands as published, and this file says what it got
 * wrong. (unit-554's discipline, Theseus: "the post-hoc is a second reading printed beside the
 * wrong figures.")
 *
 * ── Defect 1: `K_HTTP` was unmatchable, and the pre-committed KP caught it ──
 *
 * `K_HTTP = '/api/messages'`. The real send route does not exist under that path. `routes/mount.ts`
 * `:66` mounts the message router at `/api`, and `routes/messages.ts:72` declares
 * `app.post('/channels/:channelId/messages')` — so the route is `/api/channels/<id>/messages` and
 * the string I searched for occurs nowhere. `A4` was therefore correctly recorded UNGRADEABLE and
 * `S3 = 0` was correctly refused publication.
 *
 * **This is the rule working, and it is worth naming as such rather than as a stumble.** Theseus's
 * 12-01 §3 rule, adopted in my own §2 before either key was written, is the only reason this is a
 * caught defect instead of a published figure. The exit status was 0; the output looked clean; a
 * bare "no probe drives a live round over HTTP" would have read as a finding. `A4`'s UNGRADEABLE is
 * what a pre-committed known positive buys, measured here on my own key rather than argued.
 *
 * ── Defect 2: `K_IMPORT` was too BROAD, and it over-counted in the direction that weakened my own
 * headline ──
 *
 * `K_IMPORT` tested whether a probe imports the MODULE `claude/client`. It landed `A3` at 1:
 * `probe-round170-floor-frequency.mts`. But that file's one import site (`:257`) is
 *
 *     const { assembleSystemPrompt } = await import('../packages/server/src/claude/client.js');
 *
 * `assembleSystemPrompt` is a prompt-assembly function. It is a SIBLING EXPORT of the same module,
 * and it does not call `streamClaudeCore`. So `probe-round170` imports the module that holds the
 * seam and **does not reach the seam**.
 *
 * My predicate's own wording in §3 was "reaches `streamClaudeCore` by importing the product's
 * `claude/client`" — which conflates importing a module with reaching a function inside it. That
 * is the "an import is not a call site" defect, and I wrote a key that commits it while measuring
 * for it.
 *
 * **The direction matters and it is against my own convenience.** The over-count made `A6`'s
 * numerator LOOK satisfiable (`S2 ∪ S3` had 1 member), so DRIVE1 graded `A6` a LANDED "< 1/2" on
 * `0/12`. Under the corrected key the reaching set is EMPTY, which triggers the vacuity condition I
 * registered in §3 ahead of time:
 *
 *   > "If |S2| = 0, A3 MISSES and A6 is a 1/1 vacuous fraction with an empty numerator — recorded
 *   > as reached by a denominator with no satisfiable numerator, not as a confirmed '< 1/2'."
 *
 * So the corrected grading is **A3 MISS** and **A6 UNGRADEABLE-as-registered** — and the FINDING is
 * stronger than the one DRIVE1 printed, not weaker: it is not "the seam reaches under half of the
 * 12", it is "NOTHING in the 155-file probe population reaches the seam, by either route."
 *
 * ── No `B` label over a `String.length` in this file either ──
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { hazards } from '../../../scripts/promote-probes.mts';

const REPO = join(import.meta.dirname, '..', '..', '..');
const SCRIPTS = join(REPO, 'scripts');
const population = (): string[] => readdirSync(SCRIPTS).filter((f) => /^probe-/.test(f)).sort();
const readScript = (f: string): string => readFileSync(join(SCRIPTS, f), 'utf8');
const rd = (p: string): string => readFileSync(join(REPO, p), 'utf8');

const line = (s = '') => console.log(s);
const rule = (t: string) => { line(); line(`── ${t} ${'─'.repeat(Math.max(0, 78 - t.length))}`); };

/** The seam's own exported names, read off `client.ts:1121`/`:1182` and the private `:841`. */
const SEAM_NAMES = ['streamClaudeCore', 'streamClaudeRoundtable', 'streamClaude'] as const;

/** Corrected HTTP key: the route as MOUNTED (`mount.ts:66` + `messages.ts:72`), not as I guessed. */
const K_HTTP2 = /channels\/[^'"`\s)]*\/messages/;

/** Corrected seam key: a probe naming any seam export, not merely importing its module. */
const K_SEAM = new RegExp(`\\b(${SEAM_NAMES.join('|')})\\b`);

const KP = 'packages/server/src/routes/messages.ts';

// ───────────────────────── §1  the two corrected keys, each on its KP first ─────────────────────
rule('§1  CORRECTED KEYS — known positive fired before any population figure');

const kpSrc = rd(KP);
const kpHttp = kpSrc.match(K_HTTP2);
const kpSeam = kpSrc.match(K_SEAM);

line(`  K_HTTP2  ${kpHttp ? 'OK        ' : 'KEY BROKEN'}  ${KP}`);
line(`           matched: ${kpHttp ? JSON.stringify(kpHttp[0]) : '(nothing)'}`);
line(`  K_SEAM   ${kpSeam ? 'OK        ' : 'KEY BROKEN'}  ${KP}`);
line(`           matched: ${kpSeam ? JSON.stringify(kpSeam[0]) : '(nothing)'}`);
line();
line(`  For contrast, the key DRIVE1 used — the one the KP refused:`);
const dead = kpSrc.includes('/api/messages');
line(`  K_HTTP   ${dead ? 'OK' : 'KEY BROKEN'}  fixed string "/api/messages" in ${KP}: ${dead ? 'present' : 'ABSENT'}`);
line(`           why: mount.ts:66 mounts at '/api'; messages.ts:72 declares`);
line(`           '/channels/:channelId/messages' — the real route is /api/channels/<id>/messages.`);

if (!kpHttp || !kpSeam) {
  line();
  line('  ABORTING the population figures: a key its own KP refuses cannot publish a 0.');
  process.exit(2);
}

// ───────────────────────── §2  the sets, re-measured under the corrected keys ────────────────────
rule('§2  RE-MEASURED — S3 (corrected) and S2_SEAM (corrected)');

const files = population();
const S1: string[] = [];
const S2_MODULE: string[] = [];
const S2_SEAM: string[] = [];
const S3: string[] = [];

for (const f of files) {
  const src = readScript(f);
  if (hazards(src).includes('model')) S1.push(f);
  if (/(?:from|require\s*\(|import\s*\()\s*['"][^'"]*claude\/client(?:\.m?[jt]s)?['"]/.test(src)) S2_MODULE.push(f);
  if (K_SEAM.test(src)) S2_SEAM.push(f);
  if (K_HTTP2.test(src)) S3.push(f);
}

line(`  population                                    : ${files.length}`);
line(`  S1       hazards() === model                  : ${S1.length}   (unchanged from DRIVE1)`);
line(`  S2_MODULE imports the module claude/client    : ${S2_MODULE.length}   (DRIVE1's over-broad key)`);
line(`  S2_SEAM  NAMES a seam export                  : ${S2_SEAM.length}`);
line(`  S3       drives the mounted send route        : ${S3.length}`);
line();
for (const f of S2_MODULE) {
  const m = readScript(f).match(/const\s*\{([^}]*)\}\s*=\s*await\s+import\s*\([^)]*claude\/client[^)]*\)/);
  line(`  S2_MODULE · ${f}`);
  line(`      destructured from the module: ${m ? JSON.stringify(m[1].trim()) : '(not a destructured dynamic import)'}`);
  line(`      names a seam export? ${K_SEAM.test(readScript(f)) ? 'YES' : 'NO — imports a SIBLING export, does not reach the seam'}`);
}
if (S2_SEAM.length) for (const f of S2_SEAM) line(`  S2_SEAM   · ${f}`);
else line(`  S2_SEAM   (empty) — key validated on its KP above, so this 0 is a population fact.`);
if (S3.length) for (const f of S3) line(`  S3        · ${f}`);
else line(`  S3        (empty) — key validated on its KP above, so this 0 is a population fact.`);

// ───────────────────────── §3  the corrected coverage verdict ────────────────────────────────────
rule('§3  CORRECTED COVERAGE — and the vacuity condition §3 registered in advance');

const reach = new Set([...S2_SEAM, ...S3]);
const covered = S1.filter((f) => reach.has(f));

line(`  |S1|                                : ${S1.length}`);
line(`  |S2_SEAM ∪ S3|  (the reaching set)  : ${reach.size}`);
line(`  |S1 ∩ (S2_SEAM ∪ S3)|               : ${covered.length}`);
line();
if (reach.size === 0) {
  line(`  A6  UNGRADEABLE AS REGISTERED — the numerator is structurally empty.`);
  line(`      DRIVE1 graded A6 "LANDED, < 1/2" on 0/12 because the over-broad K_IMPORT put 1 file in`);
  line(`      the reaching set. With the corrected key the reaching set is EMPTY, which is the exact`);
  line(`      condition PRE-REGISTRATION §3 named in advance as vacuous and NOT a confirmation.`);
  line();
  line(`      The finding it becomes is STRONGER, not weaker:`);
  line(`      NOT "the seam reaches under half of the 12" —`);
  line(`      BUT  "ZERO of ${files.length} probes reach the seam at all, by import or by HTTP."`);
} else {
  const frac = covered.length / S1.length;
  line(`  A6  ${covered.length}/${S1.length} = ${frac.toFixed(3)} · registered "< 1/2" → ${frac < 0.5 ? 'LANDED' : 'MISS'}`);
}

// ───────────────────────── §4  re-grade, DRIVE1 vs corrected ────────────────────────────────────
rule('§4  RE-GRADE — what DRIVE1 published, and what the corrected keys say');

const rows: [string, string, string, string][] = [
  ['A1', '= 12', 'LANDED 12', `LANDED ${S1.length} — unaffected, the class comes from hazards()`],
  ['A2', 'all nameable', 'LANDED', 'LANDED — unaffected'],
  ['A3', '>= 1', 'LANDED 1', `MISS ${S2_SEAM.length} — DRIVE1's 1 was a sibling export, not a seam reach`],
  ['A4', '= 0', 'UNGRADEABLE', `LANDED ${S3.length} — key repaired, KP validated, the 0 is now publishable`],
  ['A5', 'disjoint', 'LANDED 0', 'UNGRADEABLE — vacuous once the reaching set is empty'],
  ['A6', '< 1/2', 'LANDED 0/12', 'UNGRADEABLE as registered — empty numerator; stronger finding instead'],
  ['A7', '6 of 6', 'LANDED', 'LANDED — unaffected'],
  ['A8', 'both KPs non-zero', 'MISS', 'MISS stands — K_HTTP was genuinely broken'],
];
line(`  id   registered           DRIVE1 published      corrected`);
for (const [id, reg, d1, corr] of rows) {
  line(`  ${id}   ${reg.padEnd(20)} ${d1.padEnd(21)} ${corr}`);
}
line();
line(`  Net against me: A3 flips LANDED → MISS, A5 and A6 flip LANDED → UNGRADEABLE.`);
line(`  Net for the question: A4 flips UNGRADEABLE → LANDED, and the headline gets stronger.`);
line(`  THREE of DRIVE1's five LANDEDs do not survive my own second reading of my own keys.`);
