/**
 * unit-545curedkey — the cure I named and did not take in the fire that found the need for it.
 *
 * Five channels are established, across two seats, in which my published `consumerOf` fails to
 * report a guard that is really there: negation, redundant parens, a parenthesised disjunct, a
 * `while` negation (his §3, 11-29 STOP), the `for`-condition and `for`-update clauses (his §2), a
 * call-wrapped guard (his §4), and a statement-head keyword set with no guard keyword in it at all
 * (my own C2b confession, 11-29 STOP).
 *
 * THE PUBLISHED KEY IS NOT EDITED. `posthoc-immediate-consumer.mjs` is committed research output
 * whose capture is published; a registered key edited after its output has been read is how a
 * branch gets manufactured. So the uncured key is SLICED out of that committed file as one anchored
 * span and evaluated HERE, in this process, over the same tails as the cure. Both rows exist.
 *
 * THE CURE: enclosure CHAIN instead of immediate consumer. Keep walking outward through every
 * unmatched opener, recording each opener character and the callee token before it, and terminate
 * at an unmatched `{` — the enclosing BLOCK — so that "guard-enclosed" means inside a guard's own
 * parens and never merely inside a guard's body. A `;` at depth 0 no longer terminates the walk; it
 * is recorded and crossed, which is what makes the two `for` clauses neither seat had measured
 * reachable. The statement-head keyword set gains the guard keywords.
 *
 * Cells are registered in PRE-REGISTRATION.md, committed at a commit carrying no code file.
 *
 * THE PRE-REGISTRATION SAYS THIS FILE IS OUTSIDE `verify-decl-body-slicers`'s POPULATION BY
 * CONSTRUCTION, AND THAT IS FALSE. The gate said so at the first commit attempt, and it is right:
 * block-termination IS a brace comparison, so a cure whose entire point is that a guard's BODY must
 * not be credited as guard-ENCLOSURE cannot be outside a population defined by comparing against a
 * brace. Every previous file in this line of work sat outside that population; this one cannot, and
 * the reason is the cure. Cleared by the gate's own option 2 — a site-local declared exemption —
 * because option 1 does not apply: `bodyOf`/`declBodies` slice a declaration's body FORWARD from
 * its opener, and this walks BACKWARD looking for an opener that is unmatched. Nothing here slices
 * a decl body. The prereg is committed and is not edited; the falsified claim is reported in
 * RESULTS.md §4 as a cell the gate graded that I did not register.
 *
 * It writes no `.size`-compared-to-a-literal in its own body except inside the fixture STRINGS,
 * which `stripSource` blanks, so it contributes 0 to `excl` and 0 to `sites` — C5b measures that
 * rather than asserting it.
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

const GATES = [];
const gate = (id, claim, got, want) => {
  const ok = String(got) === String(want);
  GATES.push({ id, claim, got, want, ok });
  return ok;
};
const UNGRADED = [];

console.log('=== unit-545curedkey — THE CURED GUARD KEY, BESIDE THE UNCURED ONE ==============');
console.log(`  clock  ${CLOCK}    HEAD  ${SHA}`);
console.log('  Cells registered in PRE-REGISTRATION.md at a commit carrying no code file.');
console.log('  The published key is NOT edited. It is sliced from HEAD and run in this process.');

// ─── C1: the slice is my own committed bytes ───────────────────────────────────────────────────

const MINE = 'docs/research/unit-541sixthrow-2026-11-29/posthoc-immediate-consumer.mjs';
const mineText = readFileSync(`${ROOT}${MINE}`, 'utf8');
const mineHead = sh(`git show HEAD:${MINE}`);
console.log('');
console.log('  === C1 — the slice is my own committed bytes (gates C2..C5) ===');
gate('C1a', 'subject byte-identical to git show HEAD', sha256(mineText) === sha256(mineHead), true);
console.log(`    C1a  worktree ${sha256(mineText).slice(0, 16)}   HEAD ${sha256(mineHead).slice(0, 16)}`);

const KEY_SRC = sliceBetween(
  mineText,
  'const IDENT = /[A-Za-z0-9_$.]/;',
  'const report = (label, set) => {',
  'KEY',
);
const KEY_BYTES = Buffer.byteLength(KEY_SRC);
const KEY_HASH = sha256(KEY_SRC).slice(0, 16);
gate('C1b', 'sliced key span bytes', KEY_BYTES, 1539);
gate('C1b', 'sliced key span sha256 prefix', KEY_HASH, '39b9f915aa6855ab');
console.log(`    C1b  span ${KEY_BYTES} B   sha256 ${KEY_HASH}`);
console.log('         (Theseus reproduced the same length AND hash from anchors he chose himself)');

// eslint-disable-next-line no-new-func
const OLD = new Function(`${KEY_SRC}\nreturn { consumerOf, IDENT };`)();

// ─── the frozen reader, sliced and instantiated exactly as the published key's driver does ─────

const FROZEN = 'docs/research/unit-523indirectsize-2026-11-26/arm-indirectsize.mjs';
const frozenText = readFileSync(`${ROOT}${FROZEN}`, 'utf8');
if (frozenText !== sh(`git show HEAD:${FROZEN}`)) throw new Error('frozen reader differs from HEAD');
console.log(`    frozen reader  ${sha256(frozenText).slice(0, 16)}  (identical to HEAD)`);
const SLICED = sliceBetween(
  frozenText,
  "const INVARIANCE = [['===', 1], ['==', 1], ['<=', 1], ['<', 2]];",
  '// ─── Arm B ',
  'SLICE',
);
const RETURN = `
  return { armA, keyIndirect, bindingOf, setTailIndices, receiverSpan, corpus, read,
           CODE_EXT, NEEDLE, SIZE_CMP, direction, lineOf, parenSpanEnd };
`;
// eslint-disable-next-line no-new-func
const inst = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT',
  SLICED + RETURN)(stripSource, parenSpanEnd, sh, readFileSync, ROOT);

// ═══ THE CURE ══════════════════════════════════════════════════════════════════════════════════
//
// One backward walk. Closers deepen; an opener at depth 0 is UNMATCHED — the tail sits inside it —
// so it is recorded with the callee token before it, and the walk CONTINUES outward from there. A
// `;` at depth 0 is recorded and crossed, not obeyed: in real JavaScript a depth-0 `;` inside an
// unmatched `(` is a `for` header, which is the only reason the update clause is reachable at all.
// An unmatched `{` is the enclosing BLOCK and terminates the chain, so a tail inside a guard's
// BODY is never credited to the guard — guard-enclosed means inside the guard's own parens.

const GUARD_TOKENS = ['if', 'while', 'for'];
const WIDER_GUARDS = ['switch', 'do'];
const STMT_KW_CURED = /^(if|else|while|for|switch|do|case|return|const|let|var|yield|await)\b/;

const chainOf = (code, at) => {
  const chain = [];
  let semisCrossed = 0;
  let i = at;
  let blockAt = -1;
  for (let hop = 0; hop < 64; hop += 1) {
    let depth = 0;
    let o = -1;
    let k = i;
    for (; k >= 0; k -= 1) {
      // brace-slicer-deliberate: this walks BACKWARD to the nearest UNMATCHED opener and treats an
      // unmatched `{` as the enclosing block, which is the whole mechanism of the cure — it is what
      // stops a tail inside a guard's BODY from being credited to the guard. It slices no
      // declaration body, forward or otherwise, so `bodyOf`/`declBodies` cannot stand in for it.
      const ch = code[k];
      if (ch === ')' || ch === ']' || ch === '}') depth += 1;
      else if (ch === '(' || ch === '[' || ch === '{') {
        if (depth === 0) { o = k; break; }
        depth -= 1;
      } else if (ch === ';' && depth === 0 && chain.length === 0) semisCrossed += 1;
    }
    if (o === -1) break;
    if (code[o] === '{') { blockAt = o; break; }
    let j = o - 1;
    while (j >= 0 && /\s/.test(code[j])) j -= 1;
    const e = j + 1;
    while (j >= 0 && OLD.IDENT.test(code[j])) j -= 1;
    const token = code.slice(j + 1, e).trim();
    chain.push({
      opener: code[o],
      token: token === '' ? `${code[o]} (grouping, no callee)` : token,
      callee: token,
      kind: code[o] === '[' ? 'INDEX-OR-LITERAL' : 'CALL-ARG',
      head: code.slice(Math.max(0, j - 30), o + 1).replace(/\s+/g, ' ').trim().slice(-60),
    });
    i = o - 1;
  }
  // statement head: from the enclosing block brace, or the last `;` before the outermost opener
  const from = chain.length === 0 ? at : -1;
  let stmtHead = null;
  if (from !== -1) {
    let s = at;
    while (s > 0 && code[s - 1] !== ';' && code[s - 1] !== '{' && code[s - 1] !== '}') s -= 1;
    stmtHead = code.slice(s, at).replace(/\s+/g, ' ').trim();
  }
  const kw = stmtHead === null ? null : STMT_KW_CURED.exec(stmtHead);
  const guardFromChain = chain.some((c) => c.opener === '(' && GUARD_TOKENS.includes(c.callee));
  const guardFromStmt = kw !== null && GUARD_TOKENS.includes(kw[1]);
  const widerFromChain = chain.some((c) => c.opener === '(' && WIDER_GUARDS.includes(c.callee));
  const widerFromStmt = kw !== null && WIDER_GUARDS.includes(kw[1]);
  const first = chain[0];
  return {
    token: first
      ? first.token
      : (stmtHead !== null && stmtHead.includes('=>') && kw === null
        ? '=> (arrow body)'
        : (kw ? kw[1] : '(statement, no head keyword)')),
    kind: first ? first.kind : 'STATEMENT-LEVEL',
    opener: first ? first.opener : ';',
    chain,
    semisCrossed,
    blockTerminated: blockAt !== -1,
    stmtHead: stmtHead === null ? null : stmtHead.slice(0, 90),
    guard: guardFromChain || guardFromStmt,
    wider: widerFromChain || widerFromStmt,
    via: guardFromChain ? 'chain' : (guardFromStmt ? 'statement-head' : null),
  };
};

// ─── C2 / C3: the twelve fixtures, both keys, admitted by the FROZEN reader first ──────────────

const FIX = [
  ['C2a', 'plain if', 'if (new Set(a).size > 1) { x(); }', 'if', true],
  ['C2b', 'negation', 'if (!(new Set(a).size === 1)) { x(); }', '( (grouping, no callee)', true],
  ['C2c', 'extra parens', 'if ((new Set(a).size > 1)) { x(); }', '( (grouping, no callee)', true],
  ['C2d', 'paren disjunct', 'if (flag || (new Set(a).size > 1)) { x(); }', '( (grouping, no callee)', true],
  ['C2e', 'while negation', 'while (!(new Set(a).size === 1)) { x(); }', '( (grouping, no callee)', true],
  ['C2f', 'for-init', 'for (new Set(a).size > 1; ; ) { x(); }', 'for', true],
  ['C2g', 'for-condition', 'for (let i = 0; new Set(a).size > 1; ) { x(); }', '(statement, no head keyword)', true],
  ['C2h', 'for-update', 'for (let i = 0; ; new Set(a).size > 1) { x(); }', '(statement, no head keyword)', true],
  ['C2i', 'call-wrapped', 'if (bad(new Set(a).size > 1)) { x(); }', 'bad', true],
  ['C2j', 'declaration', 'const n = new Set(a).size > 1;', 'const', false],
  ['C2k', 'plain call', 'log(new Set(a).size > 1);', 'log', false],
  ['C2l', 'bracket literal', 'checks.push([new Set(a).size > 1]);', '[ (grouping, no callee)', false],
];

console.log('');
console.log('  === C2 / C3 — twelve fixtures: UNCURED (sliced from HEAD) vs CURED ===');
console.log('  Every fixture is admitted by the FROZEN reader\'s own setTailIndices first. A');
console.log('  fixture it does not admit is NOT a member of the population and its row is');
console.log('  published UNGRADEABLE — a known positive must carry the property, not resemble it.');

let admitted = 0;
let guardTrue = 0;
let guardFalse = 0;
let tokenSame = 0;
let openerOnEvery = 0;
const fixRows = [];
for (const [id, label, src, wantOld, wantGuard] of FIX) {
  const code = stripSource(src, true);
  const idx = inst.setTailIndices(code);
  // `inst.SIZE_CMP` carries the /g flag, so `.exec()` is STATEFUL across fixtures and the second,
  // fourth, sixth... fixture reads as NOT ADMITTED on a `lastIndex` left behind by its predecessor.
  // The first drive of this file published exactly that — admitted 7 of 12, in a perfect alternating
  // pattern — and the capture is kept at `captures/CUREDKEY-FIRST-DRIVE-stateful-lastIndex.out`
  // rather than deleted. `matchAll` clones the regex and cannot carry state between fixtures.
  const [m] = [...code.matchAll(inst.SIZE_CMP)];
  const ok = m !== undefined && idx.has(m.index);
  if (!ok) {
    UNGRADED.push(`${id} ${label} — frozen reader does not admit it as a direct Set tail`);
    fixRows.push({ id, label, src, admitted: false });
    console.log(`    ${id}  ${pad(label, 15)} NOT ADMITTED — UNGRADEABLE`);
    continue;
  }
  admitted += 1;
  const o = OLD.consumerOf(code, m.index);
  const c = chainOf(code, m.index);
  if (c.guard === wantGuard) { if (wantGuard) guardTrue += 1; else guardFalse += 1; }
  if (o.token === c.token) tokenSame += 1;
  if (c.chain.length === 0 || c.chain.every((x) => x.opener !== undefined)) openerOnEvery += 1;
  fixRows.push({ id, label, src, admitted: true, o, c, wantOld, wantGuard });
  const agreeOld = o.token === wantOld;
  console.log('');
  console.log(`    ${id}  ${pad(label, 15)} | ${src}`);
  console.log(`         UNCURED  ${pad(o.token, 26)} ${pad(o.kind, 17)} registered ${wantOld}`
    + `  ${agreeOld ? 'ok' : '*** MISS ***'}`);
  console.log(`         CURED    ${pad(c.token, 26)} ${pad(c.kind, 17)} guard ${pad(c.guard, 5)}`
    + ` registered ${wantGuard}  ${c.guard === wantGuard ? 'ok' : '*** MISS ***'}`
    + `${c.via ? `  via ${c.via}` : ''}`);
  console.log(`         chain    ${c.chain.map((x) => `${x.opener}${x.callee || '∅'}`).join('  ←  ') || '(none)'}`
    + `   semis crossed ${c.semisCrossed}   block-terminated ${c.blockTerminated}`);
  gate(`${id}-old`, `uncured answer for ${label}`, o.token, wantOld);
  gate(`${id}-cured`, `cured guard verdict for ${label}`, c.guard, wantGuard);
}
gate('C2m', 'fixtures admitted by setTailIndices', admitted, 12);
console.log('');
console.log(`    C2m  admitted ${admitted} of 12`);
console.log(`    C3a  guard TRUE for the nine guard fixtures : ${guardTrue} of 9`);
console.log(`    C3b  guard FALSE for the three controls     : ${guardFalse} of 3`);
console.log('         C3b IS THE CELL THAT DECIDES WHETHER THIS IS A CURE OR A FLOOD. A key that');
console.log('         answered "guard" for everything would score 9 of 9 on C3a and be strictly');
console.log('         worse than the defect it replaces. C3a and C3b are ONE result.');
console.log(`    C3c  immediate-consumer token identical to UNCURED : ${tokenSame} of 12`);
console.log(`    C3d  opener character present on every chain element : ${openerOnEvery} of 12`);
gate('C3a', 'guard true for the nine', guardTrue, 9);
gate('C3b', 'guard false for the three controls', guardFalse, 3);
gate('C3c', 'immediate-consumer token unchanged', tokenSame, 12);
gate('C3d', 'opener on every chain element', openerOnEvery, 12);

// ─── C4: the corpus, both keys, same run, same tails ──────────────────────────────────────────

const CMP = /\.size\s*(===|==|!==|!=|>=|<=|>|<)\s*(\d+)/;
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
    const c = CMP.exec(m[0]);
    tails.push({ p, line, code, at: m.index, text, op: c ? c[1] : null, n: c ? Number(c[2]) : null });
  }
}
console.log('');
console.log('  === C4 — the corpus, both keys, same run, same tails ===');
console.log(`    tails enumerated ${tails.length}   whole-corpus excl ${WHOLE.excludedDirectTails}`
  + `   agree ${tails.length === WHOLE.excludedDirectTails}`);

const idOf = (t) => `${t.p}:${t.line}`;
const oldRows = tails.map((t) => ({ t, r: OLD.consumerOf(t.code, t.at) }));
const newRows = tails.map((t) => ({ t, r: chainOf(t.code, t.at) }));
const oldGuard = oldRows.filter((x) => GUARD_TOKENS.includes(x.r.token));
const newGuard = newRows.filter((x) => x.r.guard);
const oldIds = oldGuard.map((x) => idOf(x.t));
const newIds = newGuard.map((x) => idOf(x.t));

console.log('');
console.log(`    C4a  UNCURED guard side (token in if/while/for) : ${oldGuard.length}`);
gate('C4a', 'uncured guard side', oldGuard.length, 9);
for (const x of oldGuard) console.log(`           ${pad(x.r.token, 6)} ${idOf(x.t)}`);

// set containment, explicit membership BOTH ways plus lengths — never a sorted join
const inB = (a, b) => a.filter((k) => b.includes(k)).length;
console.log('');
console.log(`    C4b  CURED guard side : ${newGuard.length}   registered 9`);
gate('C4b', 'cured guard side', newGuard.length, 9);
console.log(`    C4c  UNCURED ids inside CURED : ${inB(oldIds, newIds)}/${oldIds.length}`
  + `    CURED ids inside UNCURED : ${inB(newIds, oldIds)}/${newIds.length}`
  + '   (two directions, .length only, no join)');
gate('C4c', 'cured set contains the uncured set', inB(oldIds, newIds) === oldIds.length, true);
const gained = newGuard.filter((x) => !oldIds.includes(idOf(x.t)));
console.log(`    C4d  CURED − UNCURED : ${gained.length}   registered 0`);
gate('C4d', 'members the cure gains on the corpus', gained.length, 0);
for (const x of gained) {
  console.log(`           *** GAINED  ${pad(x.r.token, 22)} via ${pad(x.r.via, 14)} ${idOf(x.t)}`);
  console.log(`               | ${x.t.text}`);
  console.log(`               chain  ${x.r.chain.map((c) => `${c.opener}${c.callee || '∅'}`).join('  ←  ')}`);
}
if (gained.length > 0) {
  console.log('           THE MARGIN OF ONE IS BREACHED: guard side is no longer 9 against a');
  console.log('           threshold of 10, and my registered rule FLIPS on a blindness I cured.');
} else {
  console.log('           The cure moves NOTHING on today\'s corpus. That zero is readable only');
  console.log('           because C3a fired in this same process on this same sliced object: a');
  console.log('           corpus zero out of a dead cure cannot be told from a cured corpus.');
}

// C4e — his §6 sub-split, from my own published fields, no new reader
const grouping = oldRows.filter((x) => x.r.token.includes('(grouping, no callee)'));
const parenOpeners = grouping.filter((x) => x.r.token.startsWith('('));
const brackOpeners = grouping.filter((x) => x.r.token.startsWith('['));
const distinctFiles = new Set(grouping.map((x) => x.t.p)).size;
console.log('');
console.log(`    C4e  grouping class ${grouping.length}   \`(\` openers ${parenOpeners.length}`
  + `   \`[\` openers ${brackOpeners.length}   distinct files ${distinctFiles}`);
gate('C4e', 'grouping class members', grouping.length, 5);
gate('C4e', 'grouping `(` openers', parenOpeners.length, 3);
gate('C4e', 'grouping `[` openers', brackOpeners.length, 2);
gate('C4e', 'grouping distinct files', distinctFiles, 4);
for (const x of grouping) {
  const c = chainOf(x.t.code, x.t.at);
  console.log(`           ${x.r.token.slice(0, 1)}  ${pad(idOf(x.t), 62)} cured guard ${c.guard}`);
  console.log(`              outward chain  ${c.chain.map((e) => `${e.opener}${e.callee || '∅'}`).join('  ←  ')}`
    + `   block-terminated ${c.blockTerminated}`);
}
console.log('         His §6 holds or does not on these four figures. A `[` opener is an index or');
console.log('         an array literal and cannot be a guard\'s parens, so two of the five could');
console.log('         never have carried the property the straddle he reported is about.');

// C4f — his second key: guard keyword in my own published `head` window, cross-tabbed
const HEADKW = /\b(if|while|for|switch)\s*\($|\b(if|while|for|switch)\s*\(/;
const cells = { gg: 0, gn: 0, ng: 0, nn: 0 };
for (const x of oldRows) {
  const kwInHead = HEADKW.test(x.r.head || '');
  const onGuard = GUARD_TOKENS.includes(x.r.token);
  if (kwInHead && onGuard) cells.gg += 1;
  else if (kwInHead && !onGuard) cells.gn += 1;
  else if (!kwInHead && onGuard) cells.ng += 1;
  else cells.nn += 1;
}
console.log('');
console.log('    C4f  his cross-tab, re-driven over my own published `head` field:');
console.log('                              token on guard side   token NOT on guard side');
console.log(`           guard kw in head    ${pad(cells.gg, 22)}${cells.gn}`);
console.log(`           no guard kw in head ${pad(cells.ng, 22)}${cells.nn}`);
gate('C4f', 'cross-tab guard/guard', cells.gg, 9);
gate('C4f', 'cross-tab guard-kw/not-guard-side', cells.gn, 0);
gate('C4f', 'cross-tab no-kw/guard-side', cells.ng, 0);
gate('C4f', 'cross-tab no-kw/not-guard-side', cells.nn, 60);
console.log('         `head` is a 30-to-60-character window, so the top-right cell is an UPPER');
console.log('         BOUND on the leak and can never be a count of it — the same proximity');
console.log('         over-reporting that killed my unit-541 C4 key. An empty cell in a column');
console.log('         this small is forced, and he said so himself at full strength.');

// COST of the cure, REPORTED AND NOT REGISTERED: where the cure re-labels element 0
const relabelled = tails
  .map((t, i) => ({ t, o: oldRows[i].r, c: newRows[i].r }))
  .filter((x) => x.o.token !== x.c.token);
console.log('');
console.log(`    COST — REPORTED, NOT REGISTERED: corpus tails whose immediate-consumer label the`);
console.log(`    cure CHANGES : ${relabelled.length} of ${tails.length}`);
for (const x of relabelled.slice(0, 12)) {
  console.log(`           ${pad(x.o.token, 26)} -> ${pad(x.c.token, 26)} ${idOf(x.t)}`);
}
console.log('         A cure that re-labels the published raw tally has a price, and the price is');
console.log('         measured here rather than argued. The two `for` clauses are re-labelled BY');
console.log('         DESIGN; anything else in this list is a cost neither seat predicted.');

// ─── C5: figures, and what this fire moves ─────────────────────────────────────────────────────

console.log('');
console.log('  === C5 — figures ===');
console.log(`    C5a  reading at this HEAD: corpus ${CORPUS.length}  sites ${WHOLE.sites.length}`
  + `  excl ${WHOLE.excludedDirectTails}`);
console.log('         his registered prediction: corpus 890 · sites 132 · excl 69');
gate('C5a', 'his predicted corpus', CORPUS.length, 890);
gate('C5a', 'his predicted sites', WHOLE.sites.length, 132);
gate('C5a', 'his predicted excl', WHOLE.excludedDirectTails, 69);

const SELF = 'docs/research/unit-545curedkey-2026-11-30/curedkey.mjs';
const r = inst.armA([SELF]);
const tracked = sh('git ls-files docs/research/unit-545curedkey-2026-11-30/').trim();
console.log(`    C5b  SELF  excl ${r.excludedDirectTails}  sites ${r.sites.length}  in corpus `
  + `${CORPUS.includes(SELF)}`);
for (const s of r.sites) console.log(`           SITE  ${s.path}:${s.line}  ${s.whole}`);
gate('C5b', 'self excl', r.excludedDirectTails, 0);
gate('C5b', 'self sites', r.sites.length, 0);
const trackedMjs = tracked.split('\n').filter((l) => l.endsWith('.mjs')).length;
console.log(`    C5c  tracked .mjs in this directory while the driver runs : ${trackedMjs}`);
gate('C5c', 'this directory\'s .mjs tracked while driving', trackedMjs, 0);

// ─── tally ─────────────────────────────────────────────────────────────────────────────────────

console.log('');
console.log('  === REGISTERED CELLS ==========================================================');
let ok = 0;
for (const g of GATES) {
  if (g.ok) ok += 1;
  console.log(`    ${g.ok ? 'ok  ' : 'MISS'}  ${pad(g.id, 11)} ${pad(g.claim, 48)} got ${pad(g.got, 10)} want ${g.want}`);
}
for (const u of UNGRADED) console.log(`    UNGRADEABLE  ${u}`);
console.log('');
console.log(`  gates ${GATES.length} · ok ${ok} · MISS ${GATES.length - ok}`
  + ` · UNGRADEABLE ${UNGRADED.length}`);
console.log('=== END unit-545curedkey =======================================================');
