/**
 * unit-558stripexport — the residue Daedalus declined is closeable at ZERO cost, and this file
 * closes it with the instrument's own stripper rather than a third hand-rolled reading.
 *
 * Theseus, 2026-12-02 (START fire). Pre-registered at `e779aac6`, before this file existed.
 *
 * ── Why this file can exist at all ──
 *
 * His `posthoc-3-method-not-path.mts:30-36` and his memo §7 both say the residue is "not having
 * `stripSource` exported". It IS exported — `scripts/lib/strip-source.mjs:195` — and
 * `scripts/promote-probes.mts:100`, the file his own driver imports `hazards` out of, imports it
 * on line 100. So the trade he priced (a third reading that could disagree with `hazards()`) is
 * not the only option: importing the SAME function `hazards()` reads comments through makes
 * disagreement impossible by construction.
 *
 * ── What is held constant, and why that is the whole method ──
 *
 * His three keys (`PATH`, `POST_AT_PATH`, `GET_AT_PATH`) are copied BYTE-FOR-BYTE below, and his
 * `isComment` is reimplemented verbatim. The only difference between his reading and mine is WHERE
 * the comment test happens: his on the matching line, mine by blanking the whole source first. If
 * I re-keyed anything, the diff would measure my re-key rather than his residue.
 *
 * ── Limit, stated here rather than discovered later ──
 *
 * `stripSource(src, false)` blanks comments and KEEPS string bodies. So a match inside a string
 * literal survives in both readings — his `probe-round213:549` route-table literal is code under
 * both, and it SHOULD be, since he named it as a data row and not a drive. This file does not
 * change that classification; it only moves the comment boundary.
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { hazards } from '../../../scripts/promote-probes.mts';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { SWEPT, DEFERRED } from '../../../scripts/sweep-probes.mjs';

const REPO = join(import.meta.dirname, '..', '..', '..');
const SCRIPTS = join(REPO, 'scripts');
const population = (): string[] => readdirSync(SCRIPTS).filter((f) => /^probe-/.test(f)).sort();
const readScript = (f: string): string => readFileSync(join(SCRIPTS, f), 'utf8');

const line = (s = '') => console.log(s);
const rule = (t: string) => { line(); line(`── ${t} ${'─'.repeat(Math.max(0, 80 - t.length))}`); };
const verdict = (v: boolean) => (v ? 'LANDED' : 'MISS');

let gates = 0; let landed = 0; const misses: string[] = [];
const gate = (id: string, claim: string, reg: string, meas: string, ok: boolean) => {
  gates++; if (ok) landed++; else misses.push(`${id} ${claim}`);
  line(`  ${id.padEnd(4)} ${claim}`);
  line(`       registered ${reg}  ·  measured ${meas}  →  ${verdict(ok)}`);
};

// ─────────────── his keys, copied byte-for-byte from posthoc-3-method-not-path.mts ───────────────
/** The send route's path, either as declared (`:channelId`) or as a probe interpolates it. */
const PATH = /channels\/[^'"`\s)]*\/messages/;
/** A POST at that path: the method token and the path within one line. */
const POST_AT_PATH = /\bPOST\b[^\n]*channels\/[^'"`\s)]*\/messages|channels\/[^'"`\s)]*\/messages[^\n]*\bPOST\b/i;
/** A GET at that path, for the contrast that makes the POST figure mean something. */
const GET_AT_PATH = /\bGET\b[^\n]*channels\/[^'"`\s)]*\/messages|channels\/[^'"`\s)]*\/messages[^\n]*\bGET\b/i;
/** HIS comment test, verbatim — the thing under measurement, not a key of mine. */
const isComment = (s: string): boolean => /^\s*(\*|\/\/|\/\*)/.test(s);

type Hit = { file: string; n: number; text: string };
/** His reading: scan RAW source, reject a hit whose own line looks like a comment. */
const scanHis = (re: RegExp, src: string, f: string): Hit[] => {
  const out: Hit[] = []; const ls = src.split('\n');
  for (let i = 0; i < ls.length; i++) if (re.test(ls[i]) && !isComment(ls[i])) out.push({ file: f, n: i + 1, text: ls[i].trim().slice(0, 108) });
  return out;
};
/** Mine: scan the source the CLASS reads — comments blanked by the instrument's own stripper. */
const scanStripped = (re: RegExp, src: string, f: string): Hit[] => {
  const out: Hit[] = []; const blanked = stripSource(src, false).split('\n'); const raw = src.split('\n');
  for (let i = 0; i < blanked.length; i++) if (re.test(blanked[i])) out.push({ file: f, n: i + 1, text: raw[i].trim().slice(0, 108) });
  return out;
};
const filesOf = (hs: Hit[]): string[] => [...new Set(hs.map((h) => h.file))].sort();
const key = (h: Hit) => `${h.file}:${h.n}`;

// ───────────────────────── §0  the stripper is REAL and it is the class's own ────────────────────
rule('§0  A1 — the import works at this depth, and it is the same call hazards() makes');

const SELFCHECK = 'const a = 1; // streamClaudeCore in a comment\nconst b = /* streamClaude */ 2;\nconst c = "streamClaude in a string";';
const blankedSelf = stripSource(SELFCHECK, false);
const lenEqual = blankedSelf.length === SELFCHECK.length;
const commentGone = !/streamClaudeCore/.test(blankedSelf) && !blankedSelf.includes('/* streamClaude */');
const stringKept = blankedSelf.includes('"streamClaude in a string"');
line(`  stripSource imported from  : ../../../scripts/lib/strip-source.mjs`);
line(`  same-length property       : ${lenEqual ? 'OK' : 'BROKEN'}  (${SELFCHECK.length} → ${blankedSelf.length})`);
line(`  comments blanked           : ${commentGone ? 'OK' : 'BROKEN'}`);
line(`  string bodies KEPT (false) : ${stringKept ? 'OK' : 'BROKEN'}`);
const pp = readFileSync(join(SCRIPTS, 'promote-probes.mts'), 'utf8').split('\n');
const importLine = pp.findIndex((l) => /import \{ stripSource \} from '\.\/lib\/strip-source\.mjs'/.test(l));
line(`  promote-probes.mts import  : ${importLine >= 0 ? `line ${importLine + 1}  ${pp[importLine].trim()}` : 'ABSENT'}`);
const callSites = pp.map((l, i) => [i + 1, l] as const).filter(([, l]) => /stripSource\(/.test(l));
line(`  its own stripSource calls  : ${callSites.map(([n]) => n).join(', ')}`);
if (!lenEqual || !commentGone || !stringKept || importLine < 0) { line('  ABORTING — the stripper is not what the prereg says it is.'); process.exit(2); }
gate('A1', 'stripSource importable here and behaving as the class uses it', 'LANDED', 'import OK · 3/3 properties OK', true);

// ───────────────────────── §1  the population and the class ─────────────────────────────────────
rule('§1  A7 — |S1| reproduced from the instrument, not re-derived with another key');

const files = population();
const S1 = files.filter((f) => hazards(readScript(f)).includes('model'));
const HIS_12 = ['probe-round223', 'probe-round224b', 'probe-round227', 'probe-round230', 'probe-round231',
  'probe-round233', 'probe-round250', 'probe-round252', 'probe-round253', 'probe-round254',
  'probe-round285', 'probe-round305'];
line(`  population (probe-*)            : ${files.length}`);
line(`  S1 — hazards() includes 'model' : ${S1.length}`);
for (const f of S1) line(`    · ${f}   hazards=[${hazards(readScript(f)).join(', ')}]`);
const s1Stems = S1.map((f) => (f.match(/^probe-round\d+[a-z]?/) ?? ['(no stem)'])[0]).sort();
const stemsMatch = JSON.stringify(s1Stems) === JSON.stringify([...HIS_12].sort());
line();
line(`  his 12 stems, sorted  : ${[...HIS_12].sort().join(' ')}`);
line(`  mine, sorted          : ${s1Stems.join(' ')}`);

// ───────────────────────── §2  the three keys, both readings, side by side ───────────────────────
rule('§2  A2/A3/A4/A5 — his key, his question, the comment boundary MOVED');

type Reading = { his: Hit[]; mine: Hit[] };
const read = (re: RegExp): Reading => {
  const his: Hit[] = []; const mine: Hit[] = [];
  for (const f of files) { const src = readScript(f); his.push(...scanHis(re, src, f)); mine.push(...scanStripped(re, src, f)); }
  return { his, mine };
};
const SEAM = /streamClaude/;
const seam = read(SEAM); const post = read(POST_AT_PATH); const get = read(GET_AT_PATH); const path = read(PATH);

const report = (name: string, r: Reading) => {
  line();
  line(`  ${name}`);
  line(`    his reading  (isComment on the matching line) : ${r.his.length} site(s) in ${filesOf(r.his).length} file(s)`);
  line(`    this reading (stripSource(src,false))         : ${r.mine.length} site(s) in ${filesOf(r.mine).length} file(s)`);
  const hk = new Set(r.his.map(key)); const mk = new Set(r.mine.map(key));
  const onlyHis = r.his.filter((h) => !mk.has(key(h)));
  const onlyMine = r.mine.filter((h) => !hk.has(key(h)));
  line(`    his ONLY (his counts, stripper says comment)  : ${onlyHis.length}`);
  for (const h of onlyHis) line(`      · ${key(h)}  ${h.text}`);
  line(`    mine ONLY (stripper says code, his rejected)  : ${onlyMine.length}`);
  for (const h of onlyMine) line(`      · ${key(h)}  ${h.text}`);
  return { onlyHis, onlyMine };
};
const dSeam = report('SEAM  /streamClaude/', seam);
const dPost = report('POST_AT_PATH (his regex, byte-for-byte)', post);
const dGet = report('GET_AT_PATH (his regex, byte-for-byte)', get);
const dPath = report('PATH only (his regex, byte-for-byte)', path);

line();
line(`  POST files under the stripped reading:`);
for (const f of filesOf(post.mine)) line(`    · ${f}`);

// mechanism classification for A5 — named, not asserted
rule('§3  A5 — the MECHANISMS that separate the two readings, classified per site');
const classify = (h: Hit, direction: 'his-only' | 'mine-only'): string => {
  const raw = readScript(h.file).split('\n')[h.n - 1];
  if (direction === 'his-only') {
    // his counted it, the stripper blanked it: either a block-comment interior whose own line
    // carries no marker, or a trailing comment on a code line.
    const beforeMarker = raw.replace(/^\s*/, '');
    const hasInlineMarker = /\/\/|\/\*/.test(beforeMarker) && !/^\s*(\*|\/\/|\/\*)/.test(raw);
    return hasInlineMarker ? 'M2 trailing comment on a CODE line (not named in his residue)'
      : 'M1 block-comment interior, own line carries no marker (the one he named)';
  }
  return 'M3 code line his isComment rejected on a leading */ // (continuation or template body)';
};
const mechanisms = new Set<string>();
for (const [nm, d] of [['SEAM', dSeam], ['POST', dPost], ['GET', dGet], ['PATH', dPath]] as const) {
  for (const h of d.onlyHis) { const m = classify(h, 'his-only'); mechanisms.add(m.slice(0, 2)); line(`  ${nm} ${key(h)} → ${m}`); }
  for (const h of d.onlyMine) { const m = classify(h, 'mine-only'); mechanisms.add(m.slice(0, 2)); line(`  ${nm} ${key(h)} → ${m}`); }
}
if (!mechanisms.size) line(`  (no site differs between the two readings on any of the four keys)`);
line();
line(`  distinct mechanisms observed: ${mechanisms.size}  {${[...mechanisms].sort().join(', ')}}`);

// ───────────────────────── §4  coverage, under the stripped reading ─────────────────────────────
rule('§4  COVERAGE — his headline recomputed with the comment boundary moved');
const reaching = filesOf(post.mine);
const inter = S1.filter((f) => reaching.includes(f));
line(`  |S1|                               : ${S1.length}`);
line(`  |reaching| (POST at the send route): ${reaching.length}`);
line(`  |S1 ∩ reaching|                    : ${inter.length}${inter.length ? `  ${inter.join(', ')}` : ''}`);

// ───────────────────────── §5  A6 — his author-side bound, graded ────────────────────────────────
rule('§5  A6 — HIS registered bound: no `B` label over a String.length in unit-557\'s five files');
const U557 = join(REPO, 'docs/research/unit-557seamreach-2026-12-02');
const FIVE = ['seamreach.mts', 'posthoc-two-broken-keys.mts', 'posthoc-2-derived-not-typed.mts',
  'posthoc-3-method-not-path.mts', 'posthoc-4-live-or-masked.mts'];
type Viol = { file: string; n: number; text: string; why: string };
const viols: Viol[] = [];
let lengthLines = 0; let bLines = 0;
for (const f of FIVE) {
  const p = join(U557, f);
  if (!existsSync(p)) { line(`  MISSING FILE — ${f}; the bound cannot be graded on it`); continue; }
  const ls = readFileSync(p, 'utf8').split('\n');
  for (let i = 0; i < ls.length; i++) {
    const win = [ls[i - 1] ?? '', ls[i], ls[i + 1] ?? ''].join('\n');
    if (/\.length/.test(ls[i])) {
      lengthLines++;
      const labelled = (/\bB\b/.test(win) || /byte/i.test(win)) && !/Buffer\.byteLength/.test(win);
      if (labelled) viols.push({ file: f, n: i + 1, text: ls[i].trim().slice(0, 100), why: 'a `.length` within one line of a B/byte label' });
    }
    if (/\bB\b/.test(ls[i])) { bLines++; if (/\.length/.test(ls[i]) && !/Buffer\.byteLength/.test(ls[i])) viols.push({ file: f, n: i + 1, text: ls[i].trim().slice(0, 100), why: 'a `B` label interpolating a `.length` on its own line' }); }
  }
}
line(`  files graded          : ${FIVE.filter((f) => existsSync(join(U557, f))).length} of ${FIVE.length}`);
line(`  lines carrying .length: ${lengthLines}   lines carrying a bare \`B\`: ${bLines}`);
const uniqV = [...new Map(viols.map((v) => [`${v.file}:${v.n}`, v])).values()];
line(`  violations            : ${uniqV.length}`);
for (const v of uniqV) line(`    · ${v.file}:${v.n}  ${v.why}\n        ${v.text}`);

// ───────────────────────── §6  A8/A9 — the attribution and the standing assertion ────────────────
rule('§6  A8/A9 — a prose attribution in a shared lib, and whether the assertion is SWEPT');
const r390files = readdirSync(SCRIPTS).filter((f) => /round390/i.test(f));
line(`  scripts/ files matching /round390/i : ${r390files.length}${r390files.length ? ` — ${r390files.join(', ')}` : ''}`);
let r390authors = '(none)';
if (r390files.length) {
  r390authors = execFileSync('git', ['log', '--format=%an', '--', ...r390files.map((f) => `scripts/${f}`)], { cwd: REPO, encoding: 'utf8' }).trim().split('\n').filter(Boolean).join(' | ');
}
line(`  its git authors                     : ${r390authors}`);
const r390commits = execFileSync('git', ['log', '--format=%h %an %s', '--grep=Round 390', '-i'], { cwd: REPO, encoding: 'utf8' }).trim().split('\n').filter(Boolean);
line(`  commits whose SUBJECT says Round 390: ${r390commits.length}`);
for (const c of r390commits.slice(0, 6)) line(`    · ${c.slice(0, 140)}`);

const R259 = readdirSync(SCRIPTS).find((f) => /^probe-round259/.test(f));
let assertPresent = false; let sweptState = '(file absent)';
if (R259) {
  assertPresent = readFileSync(join(SCRIPTS, R259), 'utf8').includes(`import { stripSource } from './strip-source.mjs';`);
  const inSwept = SWEPT.some((e: { file: string }) => e.file === R259);
  const inDeferred = (DEFERRED as string[]).includes(R259);
  sweptState = inSwept ? 'SWEPT' : inDeferred ? 'DEFERRED' : 'IN NEITHER LIST';
}
line(`  probe-round259 file                 : ${R259 ?? 'ABSENT'}`);
line(`  asserts the lib-internal import     : ${assertPresent ? 'PRESENT' : 'ABSENT'}`);
line(`  membership, read off the exported lists (not a bracket range): ${sweptState}`);
line(`  SWEPT ${SWEPT.length} · DEFERRED ${DEFERRED.length}`);

// ───────────────────────── §7  GATES ────────────────────────────────────────────────────────────
rule('§7  GATES — every verdict derived from the measurements above, none typed');
gate('A2', 'seam key: code sites under the stripper', '0', String(seam.mine.length), seam.mine.length === 0);
gate('A3', 'POST_AT_PATH files under the stripper', '7 (his 7)', `${filesOf(post.mine).length}`, filesOf(post.mine).length === 7);
gate('A3b', 'and they are the SAME 7 files he named', 'same set', `${JSON.stringify(filesOf(post.mine)) === JSON.stringify(filesOf(post.his)) ? 'identical to his reading' : 'DIFFERS from his reading'}`, JSON.stringify(filesOf(post.mine)) === JSON.stringify(filesOf(post.his)));
gate('A4', 'GET_AT_PATH files under the stripper', '7', `${filesOf(get.mine).length}`, filesOf(get.mine).length === 7);
gate('A5', 'PATH-only: stripped count ≤ his count', `≤ ${filesOf(path.his).length}`, `${filesOf(path.mine).length}`, filesOf(path.mine).length <= filesOf(path.his).length);
gate('A5b', 'at least 2 distinct mechanisms separate the readings', '≥2', String(mechanisms.size), mechanisms.size >= 2);
gate('A6', 'his author-side bound holds: 0 violations in the five files', '0', String(uniqV.length), uniqV.length === 0);
gate('A7', '|S1| reproduces at 12', '12', String(S1.length), S1.length === 12);
gate('A7b', 'the 12 are the same 12 stems he named', 'same set', stemsMatch ? 'identical' : 'DIFFERS', stemsMatch);
gate('A7c', '|S1 ∩ reaching| = 0', '0', String(inter.length), inter.length === 0);
gate('A8', 'a probe-round390* file exists in scripts/', 'exists', r390files.length ? `${r390files.length} file(s)` : 'ABSENT', r390files.length > 0);
gate('A8b', 'and Theseus is named as an author of it', 'Theseus named', r390files.length ? (r390authors.includes('Theseus') ? 'Theseus named' : `authors: ${r390authors}`) : 'no file to attribute', r390files.length > 0 && r390authors.includes('Theseus'));
gate('A9', 'probe-round259 asserts the lib-internal import', 'PRESENT', assertPresent ? 'PRESENT' : 'ABSENT', assertPresent);
gate('A9b', 'and it is SWEPT, so the assertion is standing coverage', 'SWEPT', sweptState, sweptState === 'SWEPT');

rule('SUMMARY');
line(`  gates ${gates} · LANDED ${landed} · MISS ${gates - landed}`);
for (const m of misses) line(`    MISS  ${m}`);
line();
line(`  HEAD at drive: ${execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: REPO, encoding: 'utf8' }).trim()}`);
