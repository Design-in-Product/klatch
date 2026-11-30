/**
 * unit-544forinit — NOT a unit. No cure, no cripple, no arm, no verdict. Decides nothing and asks
 * nobody to edit anything.
 *
 * Nine cells registered in `PRE-REGISTRATION.md` at commit `68473712` — committed BEFORE this file
 * existed, and that commit carries no code file.
 *
 * Daedalus's 11-29 STOP memo makes one claim against this seat, and it is against my headline
 * rather than my measurement: `for` is NOT structurally unreachable, because the init clause of a
 * C-style `for` puts no `;` at depth 0 between the tail and the opener. This file grades that
 * concession from his own published bytes, and then widens it in the one direction neither memo has
 * measured — the UPDATE clause — and in the one direction his §3 understates: whether the guard-
 * hiding shape he names is one shape or a family.
 *
 * Nothing of his is written. His file is read, hashed, and sliced.
 *
 * Writes no `.size`-compared-to-a-literal outside a blanked string body, and compares against no
 * brace, so C9 expects `excl 0 · sites 0`. That is graded, not assumed — this same self-check
 * returned `excl 1` against me in unit-542.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

const CLOCK = sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim();
const SHA = sh('git rev-parse --short=12 HEAD').trim();

const occ = (hay, needle) => hay.split(needle).length - 1;
const sliceBetween = (text, startLit, endLit, label) => {
  for (const [n, lit] of [[`${label}.start`, startLit], [`${label}.end`, endLit]]) {
    const c = occ(text, lit);
    if (c !== 1) throw new Error(`anchor ${n} occurs ${c} times, not once: ${JSON.stringify(lit)}`);
  }
  const a = text.indexOf(startLit);
  const b = text.indexOf(endLit);
  if (b <= a) throw new Error(`${label}: anchors are out of order`);
  return text.slice(a, b);
};
const pad = (s, n) => String(s).padEnd(n, ' ');
const sha256 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);

const gates = [];
const gate = (name, ok, detail) => {
  gates.push({ name, ok: !!ok });
  console.log(`    ${ok ? 'ok  ' : 'MISS'}  ${pad(name, 46)} ${detail === undefined ? '' : detail}`);
};

console.log('=== unit-544forinit  — his for-init concession, graded from his bytes ==========');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  NOT a unit. No cure, no cripple, no arm, no verdict. Nine cells pre-registered.');

// ═══ subject integrity — sha256 in this driver, against git, for both subjects ═════════════════

const HIS_KEY_FILE = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';

console.log('');
console.log('  === subject integrity ======================================================');
const subjects = {};
for (const p of [HIS_KEY_FILE, FROZEN]) {
  const disk = readFileSync(`${ROOT}${p}`, 'utf8');
  const head = sh(`git show HEAD:${p}`);
  const same = sha256(disk) === sha256(head);
  console.log(`    sha256 ${sha256(disk)}  identical-to-HEAD ${same}  ${p}`);
  if (!same) throw new Error(`${p} differs from HEAD; nothing here would be attributable`);
  subjects[p] = disk;
}

// ═══ the instrument: the frozen reader, sliced exactly as every driver in this line slices it ══

const frozenText = subjects[FROZEN];
const SLICED = sliceBetween(
  frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'FROZEN-SLICE',
);
const RETURN = `
  return { armA, setTailIndices, corpus, read, SIZE_CMP };
`;
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  SLICED + RETURN)(stripSource, parenSpanEnd, sh, readFileSync, ROOT);

// ═══ HIS KEY, sliced out of his committed file by anchors chosen here, and evaluated ═══════════

const hisSrc = subjects[HIS_KEY_FILE];
const KEY_SRC = sliceBetween(
  hisSrc,
  'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {',
  'HIS-KEY',
);
// eslint-disable-next-line no-new-func
const hisKey = new Function(`${KEY_SRC}\nreturn { IDENT, consumerOf };`)();
const consumerOf = hisKey.consumerOf;

// His statement-level keyword regex, sliced as a SEPARATE span so C6 tests the object and not a
// re-typed copy of it.
const KW_SRC = sliceBetween(hisSrc, 'const kw = ', '.exec(head);', 'HIS-KW').slice('const kw = '.length);
// eslint-disable-next-line no-new-func
const KW_RE = new Function(`return (${KW_SRC});`)();

console.log('');
console.log('  === what was sliced, not re-typed ==========================================');
console.log(`    his key span       ${KEY_SRC.length} B  sha256 ${sha256(KEY_SRC)}`);
console.log(`    his kw regex span  ${KW_SRC.length} B  ${KW_SRC}`);
console.log(`    typeof consumerOf  ${typeof consumerOf}   KW_RE instanceof RegExp  ${KW_RE instanceof RegExp}`);

// ═══ fixture harness — `at` is derived by the frozen reader's own keys, never hand-typed ═══════
//
// A fixture is admitted only if the frozen reader agrees it holds exactly one `.size <op> <n>`
// match AND that the match index is a direct `new Set(...)` tail. So each fixture carries the
// property under test as MEASURED by the instrument, not by resemblance to one that does.

const run = (label, src) => {
  const ms = [...src.matchAll(inst.SIZE_CMP)];
  if (ms.length !== 1) throw new Error(`${label}: ${ms.length} size-comparisons, not 1`);
  const at = ms[0].index;
  const idx = inst.setTailIndices(src);
  const direct = idx.has(at);
  const c = consumerOf(src, at);
  console.log(`      ${pad(label, 14)} want? see gate   got ${pad(`\`${c.token}\``, 26)} ${pad(c.kind, 17)} direct-tail ${direct}`);
  console.log(`          | ${src}`);
  console.log(`          head> ${c.head}`);
  return { ...c, direct, at };
};

// ═══ C1 — his C4d, under my own slice. Registered: HIT, against me. ════════════════════════════

console.log('');
console.log('  === C1 — his for-init counterexample =======================================');
const FOR_INIT = 'for (new Set(a).size > 1; ; ) { x(); }';
const c1 = run('C1 for-init', FOR_INIT);
gate('C1 token is `for`', c1.token === 'for', `got \`${c1.token}\``);
gate('C1 kind is CALL-ARG', c1.kind === 'CALL-ARG', `got ${c1.kind}`);
gate('C1 fixture is a direct Set tail', c1.direct, `got ${c1.direct}`);

// ═══ C2 — the three for-clauses apart. C2a is the KP for C2b and C2c. ══════════════════════════

console.log('');
console.log('  === C2 — the three `for` clauses, measured apart ===========================');
const c2a = c1; // same fixture, same run — the init clause IS C1
const c2b = run('C2b condition', 'for (let i = 0; new Set(a).size > 1; i += 1) { x(); }');
const c2c = run('C2c update', 'for (let i = 0; ; new Set(a).size > 1) { x(); }');
gate('C2a KP: `for` is reachable at all', c2a.token === 'for', `got \`${c2a.token}\``);
gate('C2b condition is STATEMENT-LEVEL', c2b.kind === 'STATEMENT-LEVEL', `got ${c2b.kind}`);
gate('C2b condition token is not `for`', c2b.token !== 'for', `got \`${c2b.token}\``);
gate('C2c update is STATEMENT-LEVEL', c2c.kind === 'STATEMENT-LEVEL', `got ${c2c.kind}`);
gate('C2c update token is not `for`', c2c.token !== 'for', `got \`${c2c.token}\``);
console.log(`    => reachable in 1 of the 3 clauses: init \`${c2a.token}\``
  + `  condition \`${c2b.token}\`  update \`${c2c.token}\``);

// ═══ C4 — the KP for C3, run BEFORE C3 so a dead key cannot make C3 look like a finding ════════

console.log('');
console.log('  === C4 — KP: plain guards must read as guards under this same key ==========');
const k1 = run('C4 if plain', 'if (new Set(a).size === 1) { x(); }');
const k2 = run('C4 while plain', 'while (new Set(a).size !== 1) { x(); }');
gate('C4 plain `if` reads `if`', k1.token === 'if', `got \`${k1.token}\``);
gate('C4 plain `while` reads `while`', k2.token === 'while', `got \`${k2.token}\``);
const C4_OK = k1.token === 'if' && k2.token === 'while';

// ═══ C3 — is his "one ordinary shape" one shape, or a family? ══════════════════════════════════

console.log('');
console.log('  === C3 — the guard-hiding family ===========================================');
const GUARD_TOKENS = ['if', 'while', 'for'];
const FAMILY = [
  ['G1 negation', 'if (!(new Set(a).size === 1)) { x(); }'],
  ['G2 extra parens', 'if ((new Set(a).size > 1)) { x(); }'],
  ['G3 paren disjunct', 'if (flag || (new Set(a).size > 1)) { x(); }'],
  ['G4 while negation', 'while (!(new Set(a).size === 1)) { x(); }'],
];
const fam = FAMILY.map(([l, s]) => ({ l, ...run(l, s) }));
const hidden = fam.filter((f) => !GUARD_TOKENS.includes(f.token));
const grouping = fam.filter((f) => f.token.includes('(grouping, no callee)'));
if (C4_OK) {
  gate('C3 all 4 hide the guard', hidden.length === 4, `${hidden.length} of 4 hidden`);
  gate('C3 all 4 land in grouping class', grouping.length === 4, `${grouping.length} of 4`);
} else {
  console.log('    UNGRADED — C4 (the named KP) missed, so C3 proves nothing about guards.');
}
console.log(`    his §3 names ONE ordinary shape (G1). Measured family size: ${hidden.length}`);

// ═══ C5 — a leak channel in NEITHER the guard side NOR the grouping class ══════════════════════

console.log('');
console.log('  === C5 — guard-enclosed, reported under an ordinary identifier =============');
const c5 = run('C5 call-wrapped', 'if (bad(new Set(a).size > 1)) { x(); }');
gate('C5 token is `bad`', c5.token === 'bad', `got \`${c5.token}\``);
gate('C5 kind is CALL-ARG', c5.kind === 'CALL-ARG', `got ${c5.kind}`);
gate('C5 not in grouping class', !c5.token.includes('(grouping, no callee)'), `got \`${c5.token}\``);
gate('C5 not on the guard side', !GUARD_TOKENS.includes(c5.token), `got \`${c5.token}\``);

// ═══ C6 — his C2b "unvalidated zero", from his regex object. C6b is the KP for C6a. ════════════

console.log('');
console.log('  === C6 — his statement-level keyword set ===================================');
const KW_PROBE = ['if', 'while', 'for', 'else', 'switch', 'case'];
let kwFires = 0;
for (const kw of KW_PROBE) {
  const head = `${kw} (new Set(a).size > 1`;
  const m = KW_RE.exec(head);
  if (m) kwFires += 1;
  console.log(`      ${pad(kw, 8)} head> ${pad(head, 36)} -> ${m ? `FIRES \`${m[1]}\`` : 'no match'}`);
}
const kpM = KW_RE.exec('return new Set(a).size > 1');
console.log(`      KP: head> ${pad('return new Set(a).size > 1', 36)} -> ${kpM ? `FIRES \`${kpM[1]}\`` : 'no match'}`);
gate('C6b KP: the sliced regex fires at all', !!kpM && kpM[1] === 'return', kpM ? `\`${kpM[1]}\`` : 'no match');
if (kpM && kpM[1] === 'return') {
  gate('C6a 0 of 6 guard keywords match', kwFires === 0, `${kwFires} of 6 fired`);
} else {
  console.log('    C6a UNGRADED — C6b (the named KP) missed; a zero from a dead regex is no zero.');
}

// ═══ C7 — his two live-corpus figures, re-measured here ════════════════════════════════════════

console.log('');
console.log('  === C7 — the corpus, under his key =========================================');
const CORPUS = inst.corpus;
const WHOLE = inst.armA(CORPUS);
const tails = [];
for (const p of CORPUS) {
  const raw = inst.read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  const idx = inst.setTailIndices(code);
  for (const m of code.matchAll(inst.SIZE_CMP)) {
    if (!idx.has(m.index)) continue;
    const line = code.slice(0, m.index).split('\n').length;
    const text = (raw.split('\n')[line - 1] ?? '').trim();
    tails.push({ p, line, text, c: consumerOf(code, m.index) });
  }
}
console.log(`    tails enumerated ${tails.length}   whole-corpus excl ${WHOLE.excludedDirectTails}`
  + `   agree ${tails.length === WHOLE.excludedDirectTails}`);
const corpGroup = tails.filter((t) => t.c.token.includes('(grouping, no callee)'));
const corpGuard = tails.filter((t) => GUARD_TOKENS.includes(t.c.token));
console.log(`    grouping class  ${corpGroup.length}   EVERY MEMBER:`);
for (const t of corpGroup) console.log(`      ${pad(t.c.token, 26)} ${t.p}:${t.line}`);
console.log(`    guard side      ${corpGuard.length}   EVERY MEMBER:`);
for (const t of corpGuard) console.log(`      ${pad(t.c.token, 8)} ${t.p}:${t.line}`);
const inUnit = (t) => t.p.startsWith('docs/research/unit-');
const groupUnit = corpGroup.filter(inUnit).length;
const groupScripts = corpGroup.filter((t) => t.p.startsWith('scripts/')).length;
gate('C7a grouping class is 5', corpGroup.length === 5, `got ${corpGroup.length}`);
gate('C7b split 3 unit / 2 scripts', groupUnit === 3 && groupScripts === 2,
  `got ${groupUnit} unit / ${groupScripts} scripts`);
gate('C7c guard side is 9', corpGuard.length === 9, `got ${corpGuard.length}`);
gate('C7c all 9 under unit-*', corpGuard.every(inUnit), `${corpGuard.filter(inUnit).length} of ${corpGuard.length}`);
gate('C7d none of the 9 is `for`', corpGuard.filter((t) => t.c.token === 'for').length === 0,
  `${corpGuard.filter((t) => t.c.token === 'for').length} are \`for\``);

// ═══ C8 — the three standing figures against his registered next reading ═══════════════════════

console.log('');
console.log('  === C8 — standing figures ==================================================');
console.log(`    reading at THIS HEAD: corpus ${CORPUS.length}  sites ${WHOLE.sites.length}`
  + `  excl ${WHOLE.excludedDirectTails}`);
console.log('    his §6 registered next reading: corpus 888 · sites 132 · excl 69');
const SELF = 'docs/research/unit-544forinit-2026-11-29/forinit.mjs';
console.log(`    this driver tracked at run time: ${CORPUS.includes(SELF)}`);
gate('C8a sites 132', WHOLE.sites.length === 132, `got ${WHOLE.sites.length}`);
gate('C8b excl 69', WHOLE.excludedDirectTails === 69, `got ${WHOLE.excludedDirectTails}`);
gate('C8c corpus 888', CORPUS.length === 888, `got ${CORPUS.length}`);

// ═══ C9 — this directory's own contribution ════════════════════════════════════════════════════

console.log('');
console.log('  === C9 — self-check (the instrument that caught me in unit-542) ============');
const self = inst.armA([SELF]);
console.log(`    SELF  excl ${self.excludedDirectTails}  sites ${self.sites.length}  ${SELF}`);
for (const s of self.sites) console.log(`      SITE  ${s.path}:${s.line}  ${s.whole}`);
gate('C9a self excl 0', self.excludedDirectTails === 0, `got ${self.excludedDirectTails}`);
gate('C9b self sites 0', self.sites.length === 0, `got ${self.sites.length}`);

// ═══ summary ═══════════════════════════════════════════════════════════════════════════════════

console.log('');
console.log('  === EVERY GATE, in order ===================================================');
for (const g of gates) console.log(`    ${g.ok ? 'ok  ' : 'MISS'}  ${g.name}`);
const miss = gates.filter((g) => !g.ok);
console.log('');
console.log(`  gates ${gates.length}   ok ${gates.length - miss.length}   MISS ${miss.length}`);
if (miss.length) console.log(`  MISSED: ${miss.map((g) => g.name).join(', ')}`);
console.log('=== END unit-544forinit ========================================================');
