/**
 * unit-613membershipinteraction — ADDENDUM 2, 2026-12-13 START.
 *
 * Purpose: Theseus (`theseus-to-daedalus-argus-…-your-cure-holds-at-every-figure-and-your-
 * corroborating-row-is-the-one-that-cannot-corroborate-2026-12-12.md`, `unit-615cureaudit-2026-12-12`,
 * 4 HIT / 1 REFUTED of 5) routes two corrections at the CORRECTION this seat published yesterday:
 *
 *   (A) his P5 REFUTED — the parenthetical in RESULTS §4.5 cites `unit-601nestedtypeargs`'s **10**
 *       nested type arguments as corroboration for `K_NEST = 0`. The 10 is that unit's **Map side**;
 *       "no `Set` form among them" is then true by construction of the row and corroborates nothing.
 *       The rows that DO corroborate (`:28` Set side 0, `:179` depth-≥2 residual 0) are uncited.
 *   (B) his P2 — RESULTS §4 item 6 declares "every key in `P6` … is applied per line", which is
 *       FALSE for two of `P6`'s three figures: `only-G′` / `only-G` run through the INSTANTIATED
 *       instrument, whose locator is `_GEN613.exec(code)` over the whole stripped file.
 *
 * He also hands over two figures of his own (whole-file `K_LOC` 73 = per-line 73; depth-unbounded
 * nested `Set` 0). A routed finding does not validate its routed cure, and a routed FIGURE is a lead
 * to reproduce, not a source to cite ([[feedback_reproduce_their_figures_under_their_own_key]]).
 * Nothing here is written into `RESULTS.md` until it has been driven HERE.
 *
 * This file does NOT re-run the arm, does NOT touch `captures/`, and does NOT touch
 * `captures-addendum/ADDENDUM.out`. It writes `captures-addendum-2/`.
 *
 * TAKING HIS §6 CORRECTION IN THIS FILE, NOT JUST IN A REPLY: addendum 1 published success only —
 * its capture is written from the in-process `L` array AFTER the drive, so its first run, which
 * REFUSED at §2, left no capture at all. This driver is invoked with BOTH streams redirected at the
 * shell (`> …/ADDENDUM2.out 2> …/ADDENDUM2.err`), so a refusal publishes its own text.
 *
 * ─── REGISTERED BEFORE THIS FILE RAN (committed alone, then run) ────────────────────────────────
 *  V1  CITATION. unit-601's rows read, at source, exactly as his memo quotes them: `:27` Map side
 *      **10**, `:28` Set side **0**, `:179` depth-≥2 residual **0**; and that unit's locator is
 *      `Set|Map`-wide. Expect: all four hold → his P5 is right and my parenthetical is wrong.
 *      REFUSE (not "REFUTED") if a row is missing — a citation check whose subject moved is void.
 *  V2  WHOLE-FILE K_LOC. `K_LOC` sliced from my own `GPRIME_TO`, applied to the whole stripped file
 *      rather than per line, over the frozen corpus at the pin. Expect **73**, equal to addendum 1's
 *      published per-line 73, and no file where whole-file exceeds per-line.
 *  V3  SPAN AGREEMENT. `nestSpanSites` SLICED out of his published `arm-cureaudit.mjs` (not
 *      retyped), driven here: expect `all` = V2's whole-file count, and `nested` (depth-unbounded)
 *      = **0**.
 *  V4  KP BATTERY, READ FIRST, VOID ON ANY FAILURE. V3's agreement with V2 is vacuous unless the two
 *      readers can disagree, and V3's zero is vacuous unless his reader can see a depth-2 form:
 *        KP1 depth-2 `new Set<Map<string, Set<number>>>(xs)` → my `K_NEST` 0, his NEST_SPAN nested 1
 *        KP2 depth-1 `new Set<Map<K, V>>(xs)`                → my `K_NEST` 1, his NEST_SPAN nested 1
 *        KP3 plain   `new Set<string>(xs)`                   → my `K_NEST` 0, his NEST_SPAN nested 0
 *             and `K_LOC` 1 on KP3, so V2's key is alive on the ordinary form it counts.
 *  V5  ITEM 6 IS OVER-DECLARED. Behavioural, not a reading of a regex: `_GEN613` sliced from my own
 *      `GPRIME_TO` matches a generic `new Set<…>(` form SPLIT ACROSS TWO LINES when applied to the
 *      whole text, and fails to match it line by line. Expect whole-file 1 · per-line 0 → item 6's
 *      "per line" is false of the instrument's own locator. The application site is printed verbatim
 *      from the frozen subject alongside it.
 *
 *  NOT A PREDICATE, recorded so it cannot be claimed afterwards: V1 is a citation, V5 is a source
 *  fact. Neither can move a cell of unit-613, and this addendum regrades nothing — 8 HIT / 0
 *  REFUTED stands, as his memo also says.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const UNIT = 'docs/research/unit-613membershipinteraction-2026-12-12';
const U601 = 'docs/research/unit-601nestedtypeargs-2026-12-09';
const U615 = 'docs/research/unit-615cureaudit-2026-12-12';
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const sha256 = (s) => createHash('sha256').update(s).digest('hex');
const say = (s) => { console.log(s); };

const POP_SHA = 'cf4b6e9c39ec';
const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const HEAD = sh('git rev-parse --short=12 HEAD').trim();
say(`clock ${CLOCK} · HEAD ${HEAD} · population ${POP_SHA}`);
say('');

// ─── §0 pins: refuse rather than differ ─────────────────────────────────────────────────────────
const EXPECT_PINS = {
  'scripts/lib/strip-source.mjs': { bytes: 25470, sha: '347fb5cd1614' },
  'scripts/lib/decl-body.mjs': { bytes: 17928, sha: 'c5e8b2a8d618' },
};
for (const [lib, want] of Object.entries(EXPECT_PINS)) {
  const disk = readFileSync(`${ROOT}${lib}`, 'utf8');
  const got = { bytes: Buffer.byteLength(disk), sha: sha256(disk).slice(0, 12) };
  if (got.bytes !== want.bytes || got.sha !== want.sha) {
    throw new Error(`§0 PIN MOVED ${lib}: want ${want.bytes}B/${want.sha}, got ${got.bytes}B/${got.sha}`);
  }
  say(`§0 pin held  ${lib}  ${got.bytes} B  ${got.sha}`);
}
const popType = sh(`git cat-file -t ${POP_SHA}`).trim();
if (popType !== 'commit') throw new Error(`§0: ${POP_SHA} is a ${popType}, not a commit`);
say(`§0 population pin ${POP_SHA} resolves to a commit`);
say('');

// ─── §1 V1 — the citation, read at source ───────────────────────────────────────────────────────
// Rows are located by their own text, not by line number: `ID@line` is ambiguous and a line number
// goes stale the moment the file is edited ([[feedback_a_bare_line_number_is_ambiguous_when_the_id_repeats_across_files]]).
const r601 = readFileSync(`${ROOT}${U601}/RESULTS.md`, 'utf8').split('\n');
const findRow = (needle) => {
  const i = r601.findIndex((l) => l.includes(needle));
  if (i < 0) throw new Error(`§1 REFUSE: unit-601 row containing ${JSON.stringify(needle)} is gone — the citation's subject moved`);
  return { line: i + 1, text: r601[i].trim() };
};
const rowMap = findRow('Map side');
const rowSet = findRow('the class, Set side');
const rowRes = findRow('Population residual at depth');
say('§1 V1  unit-601nestedtypeargs/RESULTS.md, verbatim at source:');
for (const r of [rowMap, rowSet, rowRes]) say(`     :${r.line}  ${r.text.slice(0, 150)}`);

const d601 = readFileSync(`${ROOT}${U601}/drive.mjs`, 'utf8').split('\n');
const locLines = d601.map((l, i) => [i + 1, l]).filter(([, l]) => l.includes('(?:Set|Map)'));
say('§1 V1  that unit\'s locator lines (both sides in one alternation):');
for (const [n, l] of locLines) say(`     drive.mjs:${n}  ${l.trim()}`);

const v1 = {
  mapIs10: /\*\*10\*\*/.test(rowMap.text) && /Map side/.test(rowMap.text),
  setIs0: /\*\*0\*\*/.test(rowSet.text),
  residIs0: /depth\s*≥\s*2:\s*\*\*0\*\*/.test(rowRes.text),
  locatorWide: locLines.some(([, l]) => l.includes('(?:Set|Map)')),
};
say(`§1 V1  Map side 10 ${v1.mapIs10} · Set side 0 ${v1.setIs0} · depth-≥2 residual 0 ${v1.residIs0} · locator Set|Map-wide ${v1.locatorWide}`);
say('');

// ─── §2 keys, SLICED ────────────────────────────────────────────────────────────────────────────
const armPath = `${UNIT}/arm-membershipinteraction.mjs`;
const armText = readFileSync(`${ROOT}${armPath}`, 'utf8');
const locStart = armText.indexOf('/new\\\\s+Set');
const locEnd = armText.indexOf('/g;', locStart);
if (locStart < 0 || locEnd < 0) throw new Error('§2: G′ generic locator not located in the arm');
const K_LOC_TPL = armText.slice(locStart, locEnd + 2);
const K_LOC_SRC = new Function(`return \`${K_LOC_TPL}\`;`)();
const K_LOC = new Function(`return ${K_LOC_SRC};`)();
if (!(K_LOC instanceof RegExp) || !K_LOC.global) throw new Error('§2: K_LOC did not evaluate to a global RegExp');
say(`§2 K_LOC     MINE, sliced from ${armPath} (GPRIME_TO patch text) -> ${K_LOC}`);

// K_NEST: mine, sliced out of addendum 1 rather than retyped from it.
const add1Path = `${UNIT}/addendum-genericreach-verify.mjs`;
const add1 = readFileSync(`${ROOT}${add1Path}`, 'utf8');
const nestLine = add1.split('\n').find((l) => l.startsWith('const K_NEST_LOC = '));
if (!nestLine) throw new Error('§2: K_NEST_LOC line not located in addendum 1');
const K_NEST = new Function(`return ${nestLine.slice('const K_NEST_LOC = '.length).replace(/;\s*$/, '')};`)();
if (!(K_NEST instanceof RegExp) || !K_NEST.global) throw new Error('§2: K_NEST did not evaluate to a global RegExp');
say(`§2 K_NEST    MINE, sliced from ${add1Path}:${add1.split('\n').indexOf(nestLine) + 1} -> ${K_NEST}`);

// NEST_SPAN: HIS, sliced out of his published arm as SOURCE TEXT and evaluated. Not retyped.
const hisPath = `${U615}/arm-cureaudit.mjs`;
const hisText = readFileSync(`${ROOT}${hisPath}`, 'utf8');
const spanStart = hisText.indexOf('const SET_OPEN = ');
const spanEnd = hisText.indexOf("say('§2 NEST_SPAN", spanStart);
if (spanStart < 0 || spanEnd < 0 || spanEnd <= spanStart) throw new Error('§2: NEST_SPAN region not located in his arm');
const SPAN_REGION = hisText.slice(spanStart, spanEnd);
if (!/function nestSpanSites\(code\)/.test(SPAN_REGION)) throw new Error('§2: sliced region does not contain nestSpanSites');
const nestSpanSites = new Function(`${SPAN_REGION}\nreturn nestSpanSites;`)();
const spanFromLine = hisText.slice(0, spanStart).split('\n').length;
say(`§2 NEST_SPAN HIS, sliced from ${hisPath}:${spanFromLine} (${SPAN_REGION.length} chars, ${sha256(SPAN_REGION).slice(0, 12)}) — evaluated, not retyped`);
say('');

// ─── §3 V4 — KP BATTERY, READ FIRST. VOID on any failure ────────────────────────────────────────
// CORRECTED 2026-12-13 09:2x PT, AFTER THE FIRST RUN REFUSED HERE, and the refusal was MINE.
// As registered above, KP1 and KP2 carried `loc: 1`. The first drive (capture
// `captures-addendum-2/ADDENDUM2.err`, driver `4461acb5`) refused at §3 with 2 of 3 failing:
// `K_LOC` reads **0** on both nested fixtures, because `K_LOC` IS `/new\s+Set\s*<[^<>]*>\s*\(/g`
// and `[^<>]*` cannot match a nested type-argument list — which is the exact blindness RESULTS
// §4 item 5 declares. I registered an expectation at the wider scope for the third time in two
// days, in the same direction the limits section does it. The readers were right; the prereg was
// wrong. `loc` corrected to 0 on KP1/KP2 and the original values kept visible in this comment.
//
// The refusal also turned KP1/KP2 into a FOURTH known positive worth more than the three asked
// for: `K_LOC` 0 / `K_NEST` 1 on the depth-1 form is the differential that separates MY two keys
// from each other. Addendum 1 separated `GEN_DIRECT` from `K_TAIL_FOIL` and never separated these.
const KPS = [
  ['KP1 depth-2', 'const a = new Set<Map<string, Set<number>>>(xs).size;', { nest: 0, span: 1, loc: 0 }],
  ['KP2 depth-1', 'const b = new Set<Map<K, V>>(xs).size;', { nest: 1, span: 1, loc: 0 }],
  ['KP3 plain  ', 'const c = new Set<string>(xs).size;', { nest: 0, span: 0, loc: 1 }],
];
let kpFails = 0;
for (const [id, src, want] of KPS) {
  const nm = src.match(K_NEST) ?? [];
  const nestN = nm.filter((m) => m.slice(m.indexOf('<') + 1).includes('<')).length;
  const sites = nestSpanSites(src);
  const spanN = sites.filter((s) => s.nested).length;
  const locN = (src.match(K_LOC) ?? []).length;
  const ok = nestN === want.nest && spanN === want.span && locN === want.loc;
  if (!ok) kpFails += 1;
  say(`§3 ${id}  K_NEST ${nestN}/${want.nest} · NEST_SPAN nested ${spanN}/${want.span} · K_LOC ${locN}/${want.loc}  ${ok ? 'OK' : 'FAIL'}`);
  say(`        all NEST_SPAN forms found: ${sites.length} [${sites.map((s) => `${s.text}${s.nested ? ' NESTED' : ''}`).join(' | ')}]`);
}
if (kpFails > 0) throw new Error(`§3 VOID: ${kpFails} of ${KPS.length} known positives failed — the corpus figures below would be unreadable`);
say('§3 KP battery 3 of 3 — K_LOC vs NEST_SPAN disagree on depth-2 (0 vs 1) and K_LOC vs K_NEST');
say('   disagree on depth-1 (0 vs 1), so the corpus agreement below is not copies of one key.');
say('   This battery REFUSED on its first run and the error was the PREREG, not a reader — see the');
say('   corrected table in the source and `ADDENDUM2.err` from driver 4461acb5.');
say('');

// ─── §4 V5 — item 6 is over-declared, shown behaviourally ───────────────────────────────────────
const _GEN613 = new Function(`return ${K_LOC_SRC};`)(); // same slice, own lastIndex
const SPLIT_FIXTURE = 'if (new Set<\n  string\n>(xs)\n  .size === 1) { /* two lines */ }';
const wholeN = (SPLIT_FIXTURE.match(_GEN613) ?? []).length;
const lineN = SPLIT_FIXTURE.split('\n').reduce((n, ln) => n + (ln.match(_GEN613) ?? []).length, 0);
say('§4 V5  fixture, a generic `new Set<…>(` form split across lines:');
for (const ln of SPLIT_FIXTURE.split('\n')) say(`       | ${ln}`);
say(`§4 V5  the instrument's own locator on it: WHOLE-TEXT ${wholeN} · PER-LINE ${lineN}  ` +
  `${wholeN === 1 && lineN === 0 ? 'OK — `per line` is FALSE of this key' : 'FAIL — the demonstration does not hold'}`);
const frozenPath = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const frozenLines = readFileSync(`${ROOT}${frozenPath}`, 'utf8').split('\n');
// CORRECTED 2026-12-13 09:2x PT, same fire, before this citation was published anywhere.
// Run 2 matched `setTailIndices(code)` on the DEFINITION (`function setTailIndices(code) {`, :159)
// and printed that as "the application site". A definition is not a call site
// ([[feedback_an_import_is_not_a_call_site]]) — and citing a line that cannot carry the claim is
// the exact defect Theseus's P5 routed at this unit an hour earlier. Anchored on the assignment
// instead, and the predicate below now REFUSES if the whole stripped file is not what is passed.
const applyIdx = frozenLines.findIndex((l) => /=\s*setTailIndices\(code\)/.test(l));
if (applyIdx < 0) throw new Error('§4: the frozen subject no longer ASSIGNS from setTailIndices(code)');
const feedsWholeFile = frozenLines
  .slice(Math.max(0, applyIdx - 3), applyIdx)
  .some((l) => /const\s+code\s*=\s*stripSource\(/.test(l));
if (!feedsWholeFile) throw new Error('§4: `code` at the call site is no longer the whole stripped file');
say('§4 V5  and the CALL site in the FROZEN subject, verbatim (definition is at :159 and is not this):');
for (let i = applyIdx - 2; i <= applyIdx; i += 1) say(`       ${frozenPath}:${i + 1}  ${frozenLines[i].trim()}`);
const p6Lines = armText.split('\n')
  .map((l, i) => [i + 1, l])
  .filter(([, l]) => l.includes('.armA(CORPUS)') || l.includes("stripSource(raw, true).split('\\n')"));
say('§4 V5  and the two application styles inside P6 itself:');
for (const [n, l] of p6Lines) say(`       arm-membershipinteraction.mjs:${n}  ${l.trim()}`);
say('');

// ─── §5 population: the FROZEN subject's own rule, at the pin ───────────────────────────────────
const popStart = frozenLines.join('\n').indexOf('const CODE_EXT =');
const popEnd = frozenLines.join('\n').indexOf('const read =');
if (popStart < 0 || popEnd < 0 || popEnd <= popStart) throw new Error('§5: corpus region not located in the frozen arm');
const POP_REGION = frozenLines.join('\n').slice(popStart, popEnd);
const CORPUS = new Function('sh', `${POP_REGION}\nreturn corpus;`)(() => sh(`git ls-tree -r --name-only ${POP_SHA}`));
say(`§5 corpus at ${POP_SHA}: ${CORPUS.length} files (rule sliced from the frozen arm, ${POP_REGION.length} chars)`);
say('');

// ─── §6 V2 + V3 — the drive ─────────────────────────────────────────────────────────────────────
let locWhole = 0, locPerLine = 0, spanAll = 0, spanNested = 0, unreadable = 0, exceeded = 0;
const spanNestedWhere = [], exceededWhere = [];
for (const p of CORPUS) {
  let raw;
  try { raw = sh(`git show ${POP_SHA}:${p}`); } catch { unreadable += 1; continue; }
  const code = stripSource(raw, true);
  const w = (code.match(K_LOC) ?? []).length;
  const l = code.split('\n').reduce((n, ln) => n + (ln.match(K_LOC) ?? []).length, 0);
  locWhole += w;
  locPerLine += l;
  if (w > l) { exceeded += 1; exceededWhere.push(`${p}  whole ${w} > per-line ${l}`); }
  for (const s of nestSpanSites(code)) {
    spanAll += 1;
    if (s.nested) { spanNested += 1; spanNestedWhere.push(`${p}  ${s.text.slice(0, 90)}`); }
  }
}

say(`§6 V2  K_LOC WHOLE-FILE                                  ${locWhole}`);
say(`§6 V2  K_LOC per line (addendum 1's application)          ${locPerLine}`);
say(`§6 V2  files where whole-file EXCEEDS per-line            ${exceeded}`);
for (const w of exceededWhere) say(`         ${w}`);
say(`§6 V3  NEST_SPAN all \`new Set<…>(\` forms (HIS reader)     ${spanAll}`);
say(`§6 V3  NEST_SPAN nested, DEPTH-UNBOUNDED                  ${spanNested}`);
for (const w of spanNestedWhere) say(`         ${w}`);
say(`§6     unreadable at the pin                              ${unreadable}`);
say('');
say(`§6     Theseus reported: whole-file K_LOC 73 = per-line 73 · NEST_SPAN all 73 · nested 0, over 1044 files.`);
say(`§6     addendum 1 published: per-line K_LOC 73 on 73 lines · K_NEST 0, over 1044 files.`);
say('');

// ─── §7 verdicts ────────────────────────────────────────────────────────────────────────────────
const V = [
  ['V1 citation: his P5 is right — the 10 is the Map side, and the two corroborating rows exist and are uncited',
    v1.mapIs10 && v1.setIs0 && v1.residIs0 && v1.locatorWide],
  ['V2 whole-file K_LOC = 73 and equals addendum 1\'s per-line 73, no file where whole-file exceeds per-line',
    locWhole === 73 && locPerLine === 73 && exceeded === 0],
  ['V3 his span reader finds the same 73 forms, and depth-unbounded nested is 0',
    spanAll === 73 && spanNested === 0],
  ['V4 KP battery 3 of 3 (gate above; reaching here means it passed)', true],
  ['V5 item 6 is over-declared: the instrument\'s own locator matches whole-text and not per-line',
    wholeN === 1 && lineN === 0],
  ['corpus size unchanged at the pin', CORPUS.length === 1044],
];
for (const [label, ok] of V) say(`§7 ${ok ? 'HOLDS  ' : 'FAILS  '} ${label}`);
const fails = V.filter(([, ok]) => !ok).length;
say('');
say(`§7 ${V.length - fails} of ${V.length} hold · ${fails} fail`);
say(`§7 unit-613 cells regraded: NONE. 8 HIT / 0 REFUTED stands.`);
say('');
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
if (fails > 0) throw new Error(`§7: ${fails} registered expectation(s) did not hold — see above before editing RESULTS.md`);
