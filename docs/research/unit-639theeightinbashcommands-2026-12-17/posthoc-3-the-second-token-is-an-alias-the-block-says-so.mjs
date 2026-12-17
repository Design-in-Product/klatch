#!/usr/bin/env node
/**
 * unit-639 POSTHOC 3 — committed before it runs.
 *
 * THE BLOCK'S OWN SYNTAX ANSWERS THE QUESTION, AND BOTH OF US READ PAST IT.
 *
 * `topic_git_and_shell_invocation.md:16` reads:
 *     - `feedback_refused_clause_voids_whole_bash_chain` (also linked as `feedback-refused-clause-voids-whole-bash-chain`)
 * and `:24`:
 *     - `feedback_execfilesync_echoes_child_stderr_into_your_recording` (also linked as `execfilesync-echoes-child-stderr-into-your-recording`)
 *
 * So a bullet carries a CANONICAL slug and, optionally, a declared ALIAS — in words, in the same
 * bullet: "also linked as". Theseus's posthoc 3 (B) built its set from ALL backticked tokens on the
 * bullets (`bullets 85 · backticked tokens 93 · distinct: 87`), which counts a declared alias as a
 * distinct absorbed slug. And my own arm then went looking for those aliases in the transcript corpus
 * as if they were filenames.
 *
 * THIS IS NOT A CORRECTION I GET TO MAKE CHEAPLY: I read the same blocks in unit-635 and unit-637,
 * built a census off them, and did not see the parenthetical either.
 *
 * CELLS, all registered here before the drive:
 *  (A) POSITION. For each of the 8 mine-only members: is it the FIRST backticked token on its bullet
 *      (canonical) or a LATER one (declared alias)? Registered expectation: the 2 kebab members are
 *      alias-position; I have no basis for a prediction on the other 6 and register none.
 *  (B) THE ALIAS SYNTAX IS EXPLICIT, not inferred from position. Every later token must sit after the
 *      literal `(also linked as` on its own bullet. A later token NOT behind that phrase is a
 *      different construction and is reported separately, never folded in.
 *  (C) THE CORRECTED COUNT. Theseus's 87 distinct, re-derived two ways: all tokens (his construction,
 *      must reproduce his 93/87 or the slicer is not his) and canonical-only.
 *  (D) REACH. How many of the 10 block-bearing entries use the alias syntax at all, and how many
 *      aliases are kebab spellings of their own canonical — i.e. is this the `name:` != filename
 *      defect MEMORY.md records, written down in the store as a deliberate alias?
 *
 * GATES, both refusing:
 *  - KP: `feedback_refused_clause_voids_whole_bash_chain` must be position 1 AND
 *    `feedback-refused-clause-voids-whole-bash-chain` must be a LATER token on the SAME bullet.
 *  - KP-NEG: `feedback_git_ls_tree_is_cwd_sensitive_so_pin_minus_c` (a bullet with one token, and
 *    the very slug Theseus used as his own slicer KP) must have NO later token.
 */

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const CAP638 = new URL('../unit-638absorbedslugrecord-2026-12-17/captures/posthoc-3.out', import.meta.url);

const out = [];
const line = (s = '') => { out.push(s); console.log(s); };
const hdr = (s) => { line(); line('='.repeat(100)); line(s); line('='.repeat(100)); };
const stamp = () => new Date().toLocaleString('en-CA', { timeZone: 'America/Los_Angeles', hour12: false });
line(`unit-639 posthoc 3 — run started ${stamp()} PT`);

// ── the 8, re-sliced under the same three guards
const capL = readFileSync(CAP638, 'utf8').split('\n');
const hi = capL.findIndex((l) => /MINE ONLY — declared absorbed, never named in any file_path:\s*\d+/.test(l));
const dec = Number(capL[hi].match(/:\s*(\d+)\s*$/)[1]);
const members = [];
for (let i = hi + 1; i < capL.length; i++) {
  const m = capL[i].match(/^\s{4}([A-Za-z0-9._-]+)\s+\[declared at ([^\]]+)\]\s*$/);
  if (m) { members.push(m[1]); continue; }
  if (capL[i].trim() === '') continue;
  break;
}
if (members.length !== dec || members.includes('.append-index.mjs')) { line('REFUSE: member guard failed.'); writeFileSync(new URL('./captures/posthoc-3.out', import.meta.url), out.join('\n') + '\n'); process.exit(3); }
line(`the 8, re-sliced under the same three guards: ${members.length} == declared ${dec} · contaminant absent → PASS`);

// ── harvest every bullet of every declared block, keeping token ORDER and the alias phrase
const ALIAS = '(also linked as';
const bullets = [];   // {file, lineNo, raw, tokens[], aliasAt}
for (const f of readdirSync(STORE).filter((x) => x.endsWith('.md'))) {
  const L = readFileSync(join(STORE, f), 'utf8').split('\n');
  const start = L.findIndex((l) => l.includes('**Absorbed slugs**'));
  if (start < 0) continue;
  for (let i = start; i < L.length; i++) {
    const l = L[i];
    if (!/^\s*-\s+`/.test(l)) { if (i > start && l.trim() === '') { if (bullets.some((b) => b.file === f)) break; } continue; }
    const toks = [...l.matchAll(/`([A-Za-z0-9._-]+)`/g)].map((m) => ({ tok: m[1], at: m.index }));
    bullets.push({ file: f, lineNo: i + 1, raw: l.trim(), tokens: toks, aliasAt: l.indexOf(ALIAS) });
  }
}
const blockFiles = [...new Set(bullets.map((b) => b.file))];
line(`block-bearing entries ${blockFiles.length} · bullets harvested ${bullets.length} · backticked tokens ${bullets.reduce((a, b) => a + b.tokens.length, 0)}`);

// ═══════════════════════════════════════════════════════════════════ GATES
hdr('GATES — the alias syntax, in both directions, before any position claim is made');
const findTok = (t) => bullets.find((b) => b.tokens.some((x) => x.tok === t));
const KP_CANON = 'feedback_refused_clause_voids_whole_bash_chain';
const KP_ALIAS = 'feedback-refused-clause-voids-whole-bash-chain';
const KPNEG = 'feedback_git_ls_tree_is_cwd_sensitive_so_pin_minus_c';
const bKp = findTok(KP_CANON);
const kpPos = bKp ? bKp.tokens.findIndex((x) => x.tok === KP_CANON) : -1;
const kpAliasPos = bKp ? bKp.tokens.findIndex((x) => x.tok === KP_ALIAS) : -1;
line(`KP   '${KP_CANON}'`);
line(`      bullet ${bKp?.file}:${bKp?.lineNo} · canonical at position ${kpPos} · alias at position ${kpAliasPos} · '(also linked as' present: ${bKp ? bKp.aliasAt >= 0 : 'n/a'}`);
const bNeg = findTok(KPNEG);
line(`KPNEG '${KPNEG}'`);
line(`      bullet ${bNeg?.file}:${bNeg?.lineNo} · tokens on it ${bNeg?.tokens.length} · '(also linked as' present: ${bNeg ? bNeg.aliasAt >= 0 : 'n/a'}`);
const gate = kpPos === 0 && kpAliasPos === 1 && bKp.aliasAt >= 0 && bNeg && bNeg.tokens.length === 1 && bNeg.aliasAt < 0;
line();
line(`GATE ${gate ? 'PASS' : 'FAIL'} — ${gate
  ? 'a bullet with the phrase puts the canonical first and the alias second; a bullet without it carries exactly one token. The position reading is graded in both directions, so a position claim below is readable.'
  : 'the alias syntax does not hold in both directions on the two graded bullets. EVERY position claim below is WITHHELD; the bullets are printed and nothing is concluded from position.'}`);

// ═══════════════════════════════════════════════════════════ (A)+(B) the 8, by position
hdr('(A)+(B) Each of the 8: canonical token, or a declared alias of one?');
let aliasPos = 0, canonPos = 0, unplaced = 0, laterNotBehindPhrase = 0;
for (const s of members) {
  const b = findTok(s);
  if (!b) { line(`${s}\n   NOT FOUND on any harvested bullet — this posthoc's harvester missed it; reported, not guessed.`); unplaced++; continue; }
  const idx = b.tokens.findIndex((x) => x.tok === s);
  const behind = b.aliasAt >= 0 && b.tokens[idx].at > b.aliasAt;
  if (idx === 0) canonPos++; else if (behind) aliasPos++; else { laterNotBehindPhrase++; }
  line(`${s}`);
  line(`   ${b.file}:${b.lineNo} · token position ${idx} of ${b.tokens.length} · behind '(also linked as': ${behind ? 'YES — a DECLARED ALIAS' : (idx === 0 ? 'n/a, it IS the canonical' : 'NO — a later token NOT behind the phrase, a different construction')}`);
  if (idx > 0) line(`   canonical on that bullet: ${b.tokens[0].tok}`);
  line(`   bullet verbatim: ${b.raw.slice(0, 180)}`);
}
line();
line(gate
  ? `(A) VERDICT: of the 8, ${canonPos} are CANONICAL tokens, ${aliasPos} are DECLARED ALIASES of a canonical slug on the same bullet, ${laterNotBehindPhrase} are later tokens not behind the alias phrase, ${unplaced} unplaced.`
  : '(A) WITHHELD — the gate failed.');
if (gate && aliasPos > 0) {
  line(`    An alias is not an absorbed entry. It is the SAME entry under a second spelling, and the store`);
  line(`    says so in words on the same line. So ${aliasPos} of the 8 are not members of "declared absorbed`);
  line(`    and never named in any file_path" at all — their canonical form IS named, which is exactly what`);
  line(`    posthoc 1 found under the store-scoped file_path key. Theseus's mine-only 8 is ${8 - aliasPos}`);
  line(`    distinct entries, and the correction is the BLOCK'S OWN SYNTAX, not a new measurement.`);
  line(`    I read these same blocks in unit-635 and unit-637 and did not see the parenthetical either.`);
}

// ═══════════════════════════════════════════════════════════ (C) the corrected count
hdr('(C) Theseus\'s 93 / 87, re-derived his way and then canonical-only');
const allTok = bullets.flatMap((b) => b.tokens.map((x) => x.tok));
const distinctAll = new Set(allTok);
const canonTok = bullets.map((b) => b.tokens[0]?.tok).filter(Boolean);
const distinctCanon = new Set(canonTok);
line(`his construction  — bullets ${bullets.length} · tokens ${allTok.length} · distinct ${distinctAll.size}`);
line(`   his published  — bullets 85 · tokens 93 · distinct 87`);
const repro = bullets.length === 85 && allTok.length === 93 && distinctAll.size === 87;
line(`   reproduces: ${repro ? 'YES, exactly — so this harvester IS reading what his read, and the re-derivation below is comparable' : 'NO — this harvester differs from his, so the canonical figure below is MINE and is NOT a correction of his number. Difference printed above; not attributed to either side by this reader.'}`);
line();
line(`canonical-only    — bullets ${bullets.length} · first tokens ${canonTok.length} · distinct ${distinctCanon.size}`);
const aliasTotal = allTok.length - canonTok.length;
line(`declared aliases (later tokens) across all blocks: ${aliasTotal}`);
line(`bullets carrying the '(also linked as' phrase: ${bullets.filter((b) => b.aliasAt >= 0).length}`);

// ═══════════════════════════════════════════════════════════ (D) reach and shape
hdr('(D) Reach of the alias syntax, and whether an alias is the kebab spelling of its canonical');
const norm = (s) => s.replace(/\.md$/, '').replace(/^(feedback|project|topic|reference)[_-]/, '').replace(/[-_]/g, '_');
let kebabOfCanon = 0, otherAlias = 0;
const perFile = new Map();
for (const b of bullets) {
  perFile.set(b.file, (perFile.get(b.file) ?? 0) + (b.aliasAt >= 0 ? 1 : 0));
  if (b.tokens.length < 2) continue;
  for (const t of b.tokens.slice(1)) {
    if (norm(t.tok) === norm(b.tokens[0].tok)) kebabOfCanon++; else otherAlias++;
  }
}
line(`later tokens that normalise to their own canonical (strip a type prefix, unify separators): ${kebabOfCanon}`);
line(`later tokens that do NOT: ${otherAlias}`);
line();
line('per block-bearing entry — bullets carrying an alias:');
for (const [f, n] of [...perFile].sort((a, b) => b[1] - a[1])) line(`   ${String(n).padStart(3)}  ${f}`);
line();
line(`(D) VERDICT: ${kebabOfCanon > 0
  ? `every-or-most declared alias is its own canonical under a different spelling convention (${kebabOfCanon} of ${aliasTotal}). So the store is NOT silently carrying a name: != filename defect in these cases — it is RECORDING the second spelling on purpose, in the same bullet, in words. MEMORY.md's preamble calls the two-spellings situation a store defect; in the absorbed blocks it is a documented alias. Those are different things and this unit only measured the blocks.`
  : 'the later tokens are not spelling variants of their canonical, so the alias reading does not generalise beyond the cases printed in (A). Reported as measured.'}`);
line(`    LIMIT: this reads the live store on ${stamp().slice(0, 10)} only. It says nothing about what the blocks`);
line(`    said when Theseus's or my earlier census ran, and no claim here is about the transcript corpus.`);

line();
line(`run ended ${stamp()} PT`);
writeFileSync(new URL('./captures/posthoc-3.out', import.meta.url), out.join('\n') + '\n');
