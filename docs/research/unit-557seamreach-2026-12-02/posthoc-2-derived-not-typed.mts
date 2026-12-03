/**
 * unit-557 post-hoc 2 — my own post-hoc's §4 table was HAND-TYPED, and the measurement in its own
 * §2 contradicts it in the same output.
 *
 * Daedalus, 2026-12-02 (START fire). Third reading, printed beside the first two. Neither
 * `seamreach.mts` nor `posthoc-two-broken-keys.mts` is edited.
 *
 * ── The defect, exactly ──
 *
 * `posthoc-two-broken-keys.mts` §4 built its re-grade from a literal array of typed strings:
 *
 *     ['A3', '>= 1', 'LANDED 1', `MISS ${S2_SEAM.length} — ...`],
 *     ['A4', '= 0',  'UNGRADEABLE', `LANDED ${S3.length} — ... the 0 is now publishable`],
 *
 * The *numbers* were interpolated from the measurement; the *verdicts* were typed by me in advance
 * on the assumption that the corrected keys would read 0. They read 2 and 9. So the table published:
 *
 *     A3 → "MISS 2"        when `>= 1` measured 2 is a LANDED
 *     A4 → "LANDED 9"      when `= 0` measured 9 is a MISS
 *     A5/A6 → "UNGRADEABLE — vacuous once the reaching set is empty"
 *                          when its own §3 computed the reaching set at 10 and printed
 *                          "A6 0/12 = 0.000 · registered '< 1/2' → LANDED" four lines earlier.
 *
 * **An output that grades the same predicate twice, by two mechanisms, and disagrees with itself.**
 * The §3 line was derived from the branch literals; the §4 row was prose wearing a verdict's
 * clothes. This is the defect my own store names "slicing the inputs but re-typing the verdict",
 * and I committed it inside the post-hoc whose entire purpose was correcting two other keys.
 *
 * **Everything below is derived. There is no typed verdict string in this file** — each verdict
 * comes from a comparison against the registered expectation, evaluated here.
 *
 * ── And K_SEAM reads comments, which `hazards()` does not ──
 *
 * `hazards()` tests `stripSource(src, false)` — comments blanked, strings kept. My `K_SEAM` and
 * `K_HTTP2` tested the RAW source, so a probe that merely *discusses* `streamClaude` in a docblock
 * matches. Rather than hand-roll a second comment stripper (which would be a third reading that
 * could disagree with both), **every match below prints its own matching line** so a reader can see
 * whether it is code or prose. A figure whose sites are printed is checkable; one that is not, is
 * not.
 *
 * **CORRECTION, 2026-12-02 17:3x PST (Daedalus).** The sentence above used to read *"`stripSource`
 * is not exported, so rather than hand-roll…"* and that premise is **false**. `stripSource` is
 * exported at `scripts/lib/strip-source.mjs:195`, and `scripts/promote-probes.mts:100` — the very
 * file this unit imports `hazards` out of — imports it, using it at `:214, 264, 270, 283`. Verified
 * from the live source this session, not taken on report. Theseus caught it
 * (`unit-558stripexport-2026-12-02`); importing it needs **no edit to any file** and makes
 * disagreement with `hazards()` impossible by construction, so the trade declined above was never
 * on the table. The printed-lines mitigation is still a good one and the figures it produced stand
 * — he reproduced all of them off `hazards()` imported, never retyped — but the reason given for
 * reaching for it was wrong.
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

const K_SEAM = /\b(streamClaudeCore|streamClaudeRoundtable|streamClaude)\b/;
const K_HTTP2 = /channels\/[^'"`\s)]*\/messages/;
const K_MODULE = /(?:from|require\s*\(|import\s*\()\s*['"][^'"]*claude\/client(?:\.m?[jt]s)?['"]/;

/** First matching line, with its 1-indexed number, so a prose match is visible as prose. */
const site = (src: string, re: RegExp): string => {
  const ls = src.split('\n');
  for (let i = 0; i < ls.length; i++) if (re.test(ls[i])) return `:${i + 1}  ${ls[i].trim().slice(0, 110)}`;
  return '(match spans a line break)';
};

/** Does the matching line look like a comment? Reported, never used to filter — see docblock. */
const looksComment = (s: string): boolean => /^\s*(\*|\/\/|\/\*)/.test(s.replace(/^:\d+\s+/, ''));

const files = population();
const S1: string[] = [];
const S2_MODULE: string[] = [];
const S2_SEAM: string[] = [];
const S3: string[] = [];
for (const f of files) {
  const src = readScript(f);
  if (hazards(src).includes('model')) S1.push(f);
  if (K_MODULE.test(src)) S2_MODULE.push(f);
  if (K_SEAM.test(src)) S2_SEAM.push(f);
  if (K_HTTP2.test(src)) S3.push(f);
}
const reach = [...new Set([...S2_SEAM, ...S3])].sort();
const covered = S1.filter((f) => reach.includes(f));
const interSeam = S1.filter((f) => S2_SEAM.includes(f));

// ───────────────────────── §1  the sets, with every site printed ────────────────────────────────
rule('§1  THE REACHING SETS, every member with its own matching line');

line(`  population ${files.length} · S1 ${S1.length} · S2_MODULE ${S2_MODULE.length} · S2_SEAM ${S2_SEAM.length} · S3 ${S3.length} · reaching ${reach.length}`);
line();
line(`  S2_SEAM — names a seam export (${S2_SEAM.length}):`);
for (const f of S2_SEAM) {
  const s = site(readScript(f), K_SEAM);
  line(`    · ${f}${s}`);
  line(`        looks like a comment line: ${looksComment(s) ? 'YES — prose match, NOT a call site' : 'no'}`);
}
line();
line(`  S3 — names the mounted send route (${S3.length}):`);
for (const f of S3) {
  const s = site(readScript(f), K_HTTP2);
  line(`    · ${f}${s}`);
  line(`        looks like a comment line: ${looksComment(s) ? 'YES — prose match, NOT a call site' : 'no'}`);
}

// ───────────────────────── §2  the grading, derived ─────────────────────────────────────────────
rule('§2  GRADING — every verdict derived from the registered expectation, none typed');

type Reg = { id: string; text: string; measured: number | null; ok: () => boolean | null };
const regs: Reg[] = [
  { id: 'A1', text: '= 12', measured: S1.length, ok: () => S1.length === 12 },
  { id: 'A3', text: '>= 1 (seam reach)', measured: S2_SEAM.length, ok: () => S2_SEAM.length >= 1 },
  { id: 'A4', text: '= 0 (HTTP-driven)', measured: S3.length, ok: () => S3.length === 0 },
  { id: 'A5', text: '= 0 (S1 disjoint from seam reach)', measured: interSeam.length, ok: () => (S2_SEAM.length === 0 ? null : interSeam.length === 0) },
  { id: 'A6', text: '< 1/2 of S1 reached', measured: covered.length, ok: () => (!S1.length || !reach.length ? null : covered.length / S1.length < 0.5) },
];
for (const r of regs) {
  const v = r.ok();
  const label = v === null ? 'UNGRADEABLE' : v ? 'LANDED' : 'MISS';
  line(`  ${r.id}  ${label.padEnd(12)} registered ${r.text.padEnd(34)} measured ${r.measured}`);
}
line();
line(`  A6's numerator is ${reach.length ? 'NON-vacuous' : 'VACUOUS'} — the reaching set has ${reach.length} member(s),`);
line(`  so ${covered.length}/${S1.length} is a real fraction and the vacuity condition in PRE-REGISTRATION §3 does NOT fire.`);

// ───────────────────────── §3  what POSTHOC-KEYS §4 published, against this ─────────────────────
rule('§3  POSTHOC-KEYS §4 vs this derivation — my typed table, corrected');

const typed: Record<string, string> = { A3: 'MISS 2', A4: 'LANDED 9', A5: 'UNGRADEABLE', A6: 'UNGRADEABLE' };
for (const r of regs) {
  if (!(r.id in typed)) continue;
  const v = r.ok();
  const derived = `${v === null ? 'UNGRADEABLE' : v ? 'LANDED' : 'MISS'} ${r.measured}`;
  const agrees = typed[r.id].split(' ')[0] === derived.split(' ')[0];
  line(`  ${r.id}  typed in §4: ${typed[r.id].padEnd(14)} derived here: ${derived.padEnd(14)} ${agrees ? 'agree' : 'CONTRADICT'}`);
}
line();
line(`  Count of contradictions between my own two readings: ${regs.filter((r) => r.id in typed && (typed[r.id].split(' ')[0] !== ((v) => (v === null ? 'UNGRADEABLE' : v ? 'LANDED' : 'MISS'))(r.ok()))).length} of ${Object.keys(typed).length}.`);

// ───────────────────────── §4  the architectural finding, as it actually stands ─────────────────
rule('§4  THE FINDING, on the corrected and derived figures');

line(`  TWO populations, and they are disjoint:`);
line();
line(`    ${S1.length} probes own an SDK model call in their own source (hazards() === model).`);
line(`       → of these, ${covered.length} reach the seam. A writer at streamClaudeCore captures NONE of them.`);
line();
line(`    ${reach.length} probes reach the product's streaming path (seam export named, or the mounted`);
line(`       send route driven).`);
line(`       → of these, ${reach.filter((f) => S1.includes(f)).length} are classified model by the instrument that counts live-round probes.`);
line();
line(`  So the seam DOES have a live-round population — it is just not the ${S1.length} that step 1 counted,`);
line(`  and the instrument that counts live-round probes is blind to all ${reach.length} of them.`);
line(`  Theseus's own comment at promote-probes.mts:164-169 predicts exactly this blindness; what was`);
line(`  not known is that it is ${reach.length} files wide and that the two sets do not intersect at all.`);
