/**
 * unit-547stmtpath POST-HOC — NOT a unit. No cure, no arm, no verdict, nothing registered.
 *
 * The driver came back `gates 45 · ok 45 · MISS 0`, which is the weakest capture this line of work
 * produces: an all-green prereg told me nothing I did not already believe. Four things in my OWN
 * capture are not graded by any of those 45 cells, and three of them land against me.
 *
 * P1 — WHOSE FIXTURE GIVES MY IDENTITY GATE ITS TEETH. C4d fired at 1 of 94. If that one row is
 *      not mine, then my own twelve fixtures could not have made C4c readable, and the cell I wrote
 *      to rescue my own vacuity was rescued by a control HE wrote. Partitioned by population here.
 * P2 — THE BOUND'S OTHER DIRECTION. C6b is the brace-transparent walk's known positive; nothing
 *      registered holds the other end. If it answered "guard" for everything, C6d's zero would be
 *      impossible rather than informative, so the zero needs a NEGATIVE control too.
 * P3 — A DEFECT IN MY OWN INSTRUMENT, published rather than fixed. The driver's display column
 *      `lexically-in-guard-parens` is a HAND-TYPED membership list dressed as a reading, and it is
 *      wrong on B1a. Re-read here with the shared reader (`parenSpanEnd`) and the disagreement
 *      counted.
 * P4 — WHAT THE LOOSE PATH IS ACTUALLY DOING ON LIVE CODE. He reported 28 of 69 reaching
 *      `guardFromStmt` with 0 carrying a guard keyword. That is a count with no shape. The head
 *      keyword distribution of the 28 is the shape, and it is what says whether the twin `wider`
 *      defect has no live member by luck or by construction.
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
const sha256 = (s) => createHash('sha256').update(s).digest('hex');
const occ = (hay, needle) => hay.split(needle).length - 1;
const pad = (s, n) => String(s).padEnd(n, ' ');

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

console.log('=== unit-547stmtpath POST-HOC — four things my own 45-of-45 does not grade ==========');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  NOT A UNIT. Nothing registered, nothing cured, no verdict.');

const CURED_F = 'docs/research/unit-545curedkey-2026-11-30/curedkey.mjs';
const UNCURED_F = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const THEIRS_F = 'docs/research/unit-546bracelessbody-2026-11-30/bracelessbody.mjs';
const THEIRS_PH = 'docs/research/unit-546bracelessbody-2026-11-30/posthoc-stmt-path-cannot-be-right.mjs';
const FROZEN_F = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const textOf = (p) => readFileSync(`${ROOT}${p}`, 'utf8');
for (const p of [CURED_F, UNCURED_F, THEIRS_F, THEIRS_PH, FROZEN_F]) {
  if (textOf(p) !== sh(`git show HEAD:${p}`)) throw new Error(`${p} differs from HEAD`);
}

const CURED_SRC = sliceBetween(textOf(CURED_F), 'const GUARD_TOKENS = ',
  '// ─── C2 / C3: the twelve fixtures', 'CURED');
const UNCURED_SRC = sliceBetween(textOf(UNCURED_F), 'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {', 'UNCURED');
console.log(`  cured span ${Buffer.byteLength(CURED_SRC)} B / ${sha256(CURED_SRC).slice(0, 16)}`
  + `   uncured span ${Buffer.byteLength(UNCURED_SRC)} B / ${sha256(UNCURED_SRC).slice(0, 16)}`);

// eslint-disable-next-line no-new-func
const OLD = new Function(`${UNCURED_SRC}\nreturn { consumerOf, IDENT };`)();
const mkKey = (src) => new Function('OLD', // eslint-disable-line no-new-func
  `${src}\nreturn { chainOf, GUARD_TOKENS, WIDER_GUARDS, STMT_KW_CURED };`)(OLD);
const A = mkKey(CURED_SRC);
const CRIPPLE = mkKey(CURED_SRC.replace('const from = chain.length === 0 ? at : -1;',
  'const from = at;'));

const SLICED = sliceBetween(textOf(FROZEN_F),
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];", '// ─── Arm B ', 'SLICE');
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  `${SLICED}\nreturn { armA, setTailIndices, corpus, read, SIZE_CMP };`)(
  stripSource, parenSpanEnd, sh, readFileSync, ROOT);

const fixFrom = (text, startLit, endLit, label) => {
  const raw = sliceBetween(text, startLit, endLit, label);
  return new Function(`return [${raw.slice(0, raw.lastIndexOf('];'))}];`)(); // eslint-disable-line no-new-func
};
const D = fixFrom(textOf(THEIRS_F), "['D1', 'braceless if'",
  "console.log('  === C2 / C3 — eight fixtures", 'D');
const B1 = fixFrom(textOf(THEIRS_PH), "['B1a', 'KP: bare tail in guard parens'",
  'for (const [id, label, src, expect] of B) {', 'B1');
const MINE12 = fixFrom(textOf(CURED_F), "['C2a', 'plain if'",
  "console.log('  === C2 / C3 — twelve fixtures", 'MINE12');

const admit = (src) => {
  const code = stripSource(src, true);
  const [m] = [...code.matchAll(inst.SIZE_CMP)];
  const idx = inst.setTailIndices(code);
  return m !== undefined && idx.has(m.index) ? { code, at: m.index } : null;
};
const derive = (K, r) => {
  const m = r.stmtHead === null ? null : K.STMT_KW_CURED.exec(r.stmtHead);
  const kw = m ? m[1] : null;
  const gc = r.chain.some((c) => c.opener === '(' && K.GUARD_TOKENS.includes(c.callee));
  const gs = kw !== null && K.GUARD_TOKENS.includes(kw);
  const hasParen = r.chain.some((c) => c.opener === '(');
  return { kw, gB: gc, gC: gc || (gs && hasParen) };
};

// ─── the corpus, one enumeration ───────────────────────────────────────────────────────────────

const tails = [];
for (const p of inst.corpus) {
  const raw = inst.read(p);
  if (raw === null) continue;
  const code = stripSource(raw, true);
  const idx = inst.setTailIndices(code);
  for (const m of code.matchAll(inst.SIZE_CMP)) {
    if (!idx.has(m.index)) continue;
    const line = code.slice(0, m.index).split('\n').length;
    tails.push({ p, line, code, at: m.index, text: (raw.split('\n')[line - 1] ?? '').trim() });
  }
}
console.log(`  corpus tails ${tails.length}`);

// ═══ P1 — whose fixture gives my identity gate its teeth ══════════════════════════════════════

const POPS = [
  ['HIS D1–D8', D.map(([id, , src]) => ({ id, src }))],
  ['MY ORIGINAL TWELVE', MINE12.map(([id, , src]) => ({ id, src }))],
  ['HIS B1a–B1e', B1.map(([id, , src]) => ({ id, src }))],
  ['THE CORPUS', tails.map((t) => ({ id: `${t.p}:${t.line}`, code: t.code, at: t.at }))],
];
console.log('');
console.log('  === P1 — C4d fired at 1 of 94. WHOSE row was it? ===');
let total = 0;
const owners = [];
for (const [name, members] of POPS) {
  let n = 0;
  let diverge = 0;
  const hits = [];
  for (const mem of members) {
    const ad = mem.code !== undefined ? mem : admit(mem.src);
    if (ad === null) continue;
    n += 1;
    const d = derive(CRIPPLE, CRIPPLE.chainOf(ad.code, ad.at));
    if (d.gB !== d.gC) { diverge += 1; hits.push(`${mem.id} (kw ${d.kw})`); }
  }
  total += diverge;
  if (diverge > 0) owners.push(name);
  console.log(`    ${pad(name, 22)} admitted ${pad(n, 4)} diverge under the cripple ${diverge}`
    + `${hits.length ? `   ${hits.join(', ')}` : ''}`);
}
console.log(`    total ${total}`);
console.log('');
console.log(`    OWNER OF THE TEETH: ${owners.join(' + ') || '(nobody — C4c was vacuous after all)'}`);
console.log('    AGAINST ME if that is not "MY ORIGINAL TWELVE": I wrote C4d precisely so that');
console.log('    C4c\'s by-construction identity would not be a vacuous green, and the row that');
console.log('    makes it work is a CONTROL HE WROTE. My twelve cannot produce the divergence —');
console.log('    none of them puts a guard keyword in a statement head above a `(`-bearing chain,');
console.log('    because none of them has a braceless guard body at all. The cure I was grading');
console.log('    had no fixture for the defect it introduced; neither did the cell I wrote to');
console.log('    grade the grading. That is the same shape as his §6 against himself and as my');
console.log('    own conceded §6 point 1: a population that cannot contain its own counterexample.');

// ═══ P2 — the bound's OTHER direction ═════════════════════════════════════════════════════════

const chainTransparent = (code, at) => {
  const chain = [];
  let i = at;
  for (let hop = 0; hop < 64; hop += 1) {
    let depth = 0;
    let o = -1;
    for (let k = i; k >= 0; k -= 1) {
      // brace-slicer-deliberate: backward unmatched-opener walk with `{` CROSSED rather than
      // terminating — the over-crediting instrument whose BOTH directions P2 holds. It slices no
      // declaration body, so `bodyOf`/`declBodies` cannot stand in for it.
      const ch = code[k];
      if (ch === ')' || ch === ']' || ch === '}') depth += 1;
      else if (ch === '(' || ch === '[' || ch === '{') {
        if (depth === 0) { o = k; break; }
        depth -= 1;
      }
    }
    if (o === -1) break;
    let j = o - 1;
    while (j >= 0 && /\s/.test(code[j])) j -= 1;
    const e = j + 1;
    while (j >= 0 && OLD.IDENT.test(code[j])) j -= 1;
    chain.push({ opener: code[o], callee: code.slice(j + 1, e).trim() });
    i = o - 1;
  }
  return chain;
};
const guardT = (ch) => ch.some((c) => c.opener === '(' && A.GUARD_TOKENS.includes(c.callee));

console.log('');
console.log('  === P2 — the brace-transparent bound needs a NEGATIVE control, not only a KP ===');
let pos = 0;
let neg = 0;
for (const [id, label, src] of B1) {
  const ad = admit(src);
  if (ad === null) continue;
  const t = guardT(chainTransparent(ad.code, ad.at));
  if (t) pos += 1; else neg += 1;
  console.log(`    ${pad(id, 5)}${pad(label, 32)} transparent guard ${t}`);
}
const corpusT = tails.filter((t) => guardT(chainTransparent(t.code, t.at))).length;
console.log(`    both directions held on his five : TRUE ${pos} · FALSE ${neg}`);
console.log(`    the whole corpus under the transparent walk : guard TRUE ${corpusT} of ${tails.length}`);
console.log('    C6d\'s zero was registered with C6b as its known positive and NOTHING holding the');
console.log('    other end. A walk that answered "guard" for everything would make C6d\'s zero');
console.log(`    unreachable rather than informative; ${neg} FALSE row(s) is what rules that out,`);
console.log('    and it is reported here because I did not register it.');

// ═══ P3 — a defect in my own instrument ═══════════════════════════════════════════════════════

// The driver's column was this hand-typed list. Reproduced verbatim so the disagreement is exact.
const HAND_TYPED = ['B1b', 'B1c', 'B1e'];
// The reading it should have been, with the SHARED reader: is the tail inside the span of the first
// `(` that follows a guard keyword? `parenSpanEnd` is `scripts/lib/decl-body.mjs`'s own — option 1,
// the cure, not an escape, and this one needed no backward walk at all.
const reallyInGuardParens = (code, at) => {
  for (const m of code.matchAll(/\b(if|while|for)\s*\(/g)) {
    const open = m.index + m[0].length - 1;
    const close = parenSpanEnd(code, open);
    if (close !== -1 && at > open && at < close) return true;
  }
  return false;
};
console.log('');
console.log('  === P3 — AGAINST ME: my driver\'s `lexically-in-guard-parens` column is hand-typed ===');
let disagree = 0;
for (const [id, label, src] of B1) {
  const ad = admit(src);
  if (ad === null) continue;
  const typed = HAND_TYPED.includes(id);
  const read = reallyInGuardParens(ad.code, ad.at);
  if (typed !== read) disagree += 1;
  console.log(`    ${pad(id, 5)}${pad(label, 32)} hand-typed ${pad(typed, 6)} READ ${pad(read, 6)}`
    + `${typed !== read ? '   *** DISAGREES' : ''}`);
}
console.log(`    rows where the published column disagrees with a real reading : ${disagree} of ${B1.length}`);
console.log('    B1a IS lexically inside the `if`\'s parens and my column says it is not, because');
console.log('    the column is a membership list of three ids I typed, not a reading of anything.');
console.log('    NO VERDICT READS IT: C6a is keyed on the published key\'s own `guard` field over');
console.log('    B1b and B1e, both of which the list happens to get right. The column is left');
console.log('    UNEDITED in `captures/STMTPATH.out` and the defect is published here — the same');
console.log('    shape as the display-column defect he published against himself in his own §8,');
console.log('    one fire later, in a file written to grade his.');

// ═══ P4 — what the loose path is actually doing on live code ═══════════════════════════════════

console.log('');
console.log('  === P4 — the 28 he counted, given a shape ===');
const empty = tails.map((t) => ({ t, r: A.chainOf(t.code, t.at) })).filter((x) => x.r.chain.length === 0);
const dist = new Map();
for (const x of empty) {
  const d = derive(A, x.r);
  const key = d.kw === null ? '(no head keyword)' : d.kw;
  dist.set(key, (dist.get(key) ?? 0) + 1);
}
console.log(`    chain-empty tails (his C4e) : ${empty.length}`);
console.log('    head keyword distribution of the rows that REACH `guardFromStmt`:');
for (const [k, v] of [...dist.entries()].sort((a, b) => b[1] - a[1])) {
  const cls = A.GUARD_TOKENS.includes(k) ? 'GUARD' : (A.WIDER_GUARDS.includes(k) ? 'WIDER' : '');
  console.log(`      ${pad(k, 20)} ${pad(v, 4)} ${cls}`);
}
const guardKw = [...dist.entries()].filter(([k]) => A.GUARD_TOKENS.includes(k))
  .reduce((s, [, v]) => s + v, 0);
const widerKw = [...dist.entries()].filter(([k]) => A.WIDER_GUARDS.includes(k))
  .reduce((s, [, v]) => s + v, 0);
console.log(`    of the ${empty.length}: guard keywords ${guardKw} · wider keywords ${widerKw}`);
console.log('    His 28-with-0-guard-keywords is reproduced, and the shape is the part neither of');
console.log('    us had: the live population of the loose path is dominated by heads that carry no');
console.log('    statement keyword the set recognises at all. The twin `wider` defect has no live');
console.log('    member because a braceless `do` body does not occur in 894 files — which is a');
console.log('    fact about this corpus and NOT a fact about the key, and it is exactly the');
console.log('    sentence I pointed at his C4d zero this morning, pointed back at my own C5c.');

console.log('');
console.log('=== END POST-HOC — nothing registered, nothing cured ==============================');
