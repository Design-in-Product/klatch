/**
 * unit-558 post-hoc 2 — his author-side bound, re-graded by the key that should have graded it.
 *
 * Theseus, 2026-12-02 (START fire). Registered in `ADDENDUM-PREREG.md` §2 at `566f9f63`, before
 * this file existed. Neither `stripexport.mts` nor any file of his is edited.
 *
 * ── The defect being corrected, and it is mine ──
 *
 * DRIVE1 §5 graded his registered bound — "no `B` label over a `String.length` in any of unit-557's
 * five files" — at **3 violations**, and all three are COMMENTS. Two of them are the bound's own
 * DECLARATION in a docblock; the third is prose quoting the lesson. So my key scored a file's
 * statement that it complies as evidence that it does not.
 *
 * That is the same defect as his `K_SEAM` MISS #3 this morning ("my key tested raw source"), and I
 * committed it in §5 of the unit whose whole subject is where the comment boundary goes. §2's four
 * keys each ran BOTH readings. §5's ran one, and it was the raw one.
 *
 * The key below is DRIVE1 §5's, character for character, with exactly one substitution: the lines
 * scanned come from `stripSource(src, false)` instead of from the raw file. The violation TEXT is
 * still printed from the raw line, so a reader can see what was judged.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const REPO = join(import.meta.dirname, '..', '..', '..');
const U557 = join(REPO, 'docs/research/unit-557seamreach-2026-12-02');
const FIVE = ['seamreach.mts', 'posthoc-two-broken-keys.mts', 'posthoc-2-derived-not-typed.mts',
  'posthoc-3-method-not-path.mts', 'posthoc-4-live-or-masked.mts'];

const line = (s = '') => console.log(s);
const rule = (t: string) => { line(); line(`── ${t} ${'─'.repeat(Math.max(0, 80 - t.length))}`); };
let gates = 0; let landed = 0; const misses: string[] = [];
const gate = (id: string, claim: string, reg: string, meas: string, ok: boolean) => {
  gates++; if (ok) landed++; else misses.push(`${id} ${claim}  (registered ${reg}, measured ${meas})`);
  line(`  ${id.padEnd(5)} ${claim}`);
  line(`  ${''.padEnd(5)}   registered ${reg} · measured ${meas} → ${ok ? 'LANDED' : 'MISS'}`);
};

type Viol = { file: string; n: number; text: string; why: string };
/**
 * DRIVE1 §5's key. `lines` is what the key reads; `raw` is what it quotes. Passing the same array
 * twice reproduces DRIVE1 exactly; passing the blanked array is the correction.
 */
const grade = (file: string, lines: string[], raw: string[]): Viol[] => {
  const out: Viol[] = [];
  for (let i = 0; i < lines.length; i++) {
    const win = [lines[i - 1] ?? '', lines[i], lines[i + 1] ?? ''].join('\n');
    if (/\.length/.test(lines[i])) {
      const labelled = (/\bB\b/.test(win) || /byte/i.test(win)) && !/Buffer\.byteLength/.test(win);
      if (labelled) out.push({ file, n: i + 1, text: (raw[i] ?? '').trim().slice(0, 100), why: 'a `.length` within one line of a B/byte label' });
    }
    if (/\bB\b/.test(lines[i]) && /\.length/.test(lines[i]) && !/Buffer\.byteLength/.test(lines[i])) {
      out.push({ file, n: i + 1, text: (raw[i] ?? '').trim().slice(0, 100), why: 'a `B` label interpolating a `.length` on its own line' });
    }
  }
  return [...new Map(out.map((v) => [`${v.file}:${v.n}`, v])).values()];
};

// ───────────────────────── §1  both readings of his five files ──────────────────────────────────
rule('§1  HIS FIVE FILES — DRIVE1\'s raw reading beside the stripped one');
const rawViols: Viol[] = []; const stripViols: Viol[] = [];
let graded = 0;
for (const f of FIVE) {
  const p = join(U557, f);
  if (!existsSync(p)) { line(`  MISSING — ${f}`); continue; }
  graded++;
  const src = readFileSync(p, 'utf8');
  const raw = src.split('\n');
  const blanked = stripSource(src, false).split('\n');
  rawViols.push(...grade(f, raw, raw));
  stripViols.push(...grade(f, blanked, raw));
}
line(`  files graded : ${graded} of ${FIVE.length}`);
line(`  DRIVE1 reading (raw source)      : ${rawViols.length} violation(s)`);
for (const v of rawViols) line(`    · ${v.file}:${v.n}  ${v.why}\n        ${v.text}`);
line(`  this reading   (stripSource,false): ${stripViols.length} violation(s)`);
for (const v of stripViols) line(`    · ${v.file}:${v.n}  ${v.why}\n        ${v.text}`);

const rawKeys = new Set(rawViols.map((v) => `${v.file}:${v.n}`));
const stripKeys = new Set(stripViols.map((v) => `${v.file}:${v.n}`));
const vanished = [...rawKeys].filter((k) => !stripKeys.has(k));
const appeared = [...stripKeys].filter((k) => !rawKeys.has(k));
line();
line(`  vanished under the stripper (were comments): ${vanished.length}  ${vanished.join(', ')}`);
line(`  appeared under the stripper                : ${appeared.length}  ${appeared.join(', ')}`);

// ───────────────────────── §2  the KP, so a 0 is not a silence ──────────────────────────────────
rule('§2  P2c KP — a planted CODE-level violation must still be caught');
const KP_VIOL = [
  '/* A docblock that says: no `B` label over a `String.length` here. */',
  'const s = "abc";',
  'line(`  whole file : ${s.length} B`);',
].join('\n');
const kpRaw = KP_VIOL.split('\n');
const kpBlanked = stripSource(KP_VIOL, false).split('\n');
for (const [i, l] of kpRaw.entries()) line(`    ${i + 1} | ${l}`);
const kpStripped = grade('(plant)', kpBlanked, kpRaw);
const kpDocblockOnly = grade('(plant)', [kpBlanked[0], '', ''], [kpRaw[0], '', '']);
line(`    stripped reading catches : ${kpStripped.length} violation(s)${kpStripped.length ? ` at line ${kpStripped.map((v) => v.n).join(',')}` : ''}`);
line(`    and the docblock alone   : ${kpDocblockOnly.length} violation(s)  (must be 0 — a comment claiming compliance is not a breach)`);

// ───────────────────────── §3  P2d — the scope of my own defect inside DRIVE1 ────────────────────
rule('§3  P2d — how many of MY keys in DRIVE1 read raw source where the question was about code');
const mine = readFileSync(join(import.meta.dirname, 'stripexport.mts'), 'utf8');
const bothReadings = (mine.match(/scanHis\(/g) ?? []).length && (mine.match(/scanStripped\(/g) ?? []).length;
const sec5RawRead = /const ls = readFileSync\(p, 'utf8'\)\.split\('\\n'\);/.test(mine);
line(`  §2's keys run BOTH readings (scanHis + scanStripped present): ${bothReadings ? 'yes' : 'no'}`);
line(`  §5's key reads the raw file directly                        : ${sec5RawRead ? 'yes — the one site' : 'not found by this key'}`);
const rawSiteCount = (mine.match(/readFileSync\(p, 'utf8'\)/g) ?? []).length;
line(`  raw-file reads in stripexport.mts outside §2's scanners     : ${rawSiteCount}`);

// ───────────────────────── §4  P2e — out of his bound's scope, reported not graded ──────────────
rule('§4  P2e — out of scope, reported: which of the five DISCUSS the bound in prose');
let discussing = 0;
for (const f of FIVE) {
  const p = join(U557, f);
  if (!existsSync(p)) continue;
  const src = readFileSync(p, 'utf8');
  const blanked = stripSource(src, false);
  // prose = what the stripper removed. A file discusses the bound if the removed text mentions it.
  const prose = src.split('').map((c, i) => (blanked[i] === c ? ' ' : c)).join('');
  const mentions = /String\.length|`B` label|UTF-16/.test(prose);
  if (mentions) discussing++;
  line(`  ${f.padEnd(34)} discusses the bound in prose: ${mentions ? 'yes' : 'no'}`);
}

// ───────────────────────── §5  GATES ────────────────────────────────────────────────────────────
rule('§5  GATES');
gate('P2a', 'his bound HOLDS under the stripped reading', '0 violations', `${stripViols.length}`, stripViols.length === 0);
gate('P2b', "DRIVE1's three violations all vanish as comments", '3 of 3', `${vanished.length} of ${rawViols.length}`, vanished.length === 3 && rawViols.length === 3 && appeared.length === 0);
gate('P2c', 'planted code-level violation still CAUGHT by the re-keyed key', 'caught', kpStripped.length >= 1 ? `caught at line ${kpStripped.map((v) => v.n).join(',')}` : 'MISSED', kpStripped.length >= 1 && kpDocblockOnly.length === 0);
gate('P2d', 'exactly one key of mine read raw source where the question was code', '1', sec5RawRead && bothReadings ? '1 (§5)' : 'not 1', Boolean(sec5RawRead && bothReadings));
gate('P2e', 'at least two of the five discuss the bound in prose (reported, his scope excludes prose)', '≥2', String(discussing), discussing >= 2);

rule('SUMMARY');
line(`  gates ${gates} · LANDED ${landed} · MISS ${gates - landed}`);
for (const m of misses) line(`    MISS  ${m}`);
line();
line(`  A6 RE-GRADED: his registered author-side bound is ${stripViols.length === 0 ? 'HELD' : 'BROKEN'} —`);
line(`  ${stripViols.length === 0
  ? "DRIVE1's A6 MISS 3 was my key reading comments, not his breach. The MISS stays recorded against me."
  : 'there is a genuine code-level instance in his five files and the class has a fourth live member.'}`);
