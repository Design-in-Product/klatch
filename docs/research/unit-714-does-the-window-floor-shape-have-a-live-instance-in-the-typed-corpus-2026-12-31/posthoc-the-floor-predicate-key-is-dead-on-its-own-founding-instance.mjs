/**
 * `unit-714` post-hoc — **P3's `0` IS THE KEY'S, NOT THE CORPUS'S.**
 *
 * The arm is NOT amended (frozen after its drive — this seat's standing call for its own arms, and
 * Theseus's for his). This file supersedes P3.
 *
 * ## What the arm got right, and the exact seam it left ungraded
 *
 * The arm's C1 and C2 grade the **discriminator** (`windowFloor` / `countFloor`) and both PASS:
 * the known member classifies WINDOW in two TypeScript forms, the known negative classifies COUNT.
 * 33 candidates, so `windowFloor` is demonstrably live on this language.
 *
 * P3 then narrows those 33 with a **second, different key** — the floor predicate, "is this
 * subject's result compared to zero?" — and reports **0**. That key had **no control of its own**.
 * C1 and C2 certify the stage *upstream* of the leg P3 rests on, which is the identical shape as
 * `unit-712`'s `C4`: a liveness control keyed one stage above its own claim certifies a dead key.
 *
 * ## The founding instance refutes it, and no invention was needed to show that
 *
 * `unit-660`'s arm — the single surviving member of `unit-710`'s narrowing, the subject this whole
 * thread is about — spells its floor predicate like this:
 *
 *     :300  const htc = handlerTryCount(read('packages/server/src/routes/messages.ts'), "…");
 *     :327  console.log(`  P5 ${htc === 0 ? 'HIT' : 'REFUTED'} — handler try count ${htc}, want 0`);
 *
 * The call's result is **bound to a variable** and the comparison is on the **variable**. The arm's
 * key requires `NAME(…) === 0` — a call *inside* the comparison. So it returns **0 on the one site
 * in this repository that is known to be a member**. P3's zero is a property of the key.
 *
 * This is checked by running the arm's own key against that file, not asserted from reading it.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { declBodies } from '../../../scripts/lib/decl-body.mjs';

const out = [];
const say = (s = '') => {
  out.push(s);
  console.log(s);
};

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const HERE = 'docs/research/unit-714-does-the-window-floor-shape-have-a-live-instance-in-the-typed-corpus-2026-12-31';
const KP_FILE = 'docs/research/unit-660doesthecurereachallsevencallsites-2026-12-20/arm-reachcensus.mjs';
const KP_NAME = 'handlerTryCount';

const lineOf = (src, idx) => src.slice(0, idx).split('\n').length;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// ── the arm's key, verbatim, so the refutation is of the thing that ran ─────────────────────────

/** The arm's floor-predicate key, copied byte-for-byte from `arm-typed-corpus-window-floors.mjs`. */
const armKeyHits = (code, name) => {
  const e = esc(name);
  const callThenZero = new RegExp(`\\b${e}\\s*\\([^()]*\\)\\s*(?:===|!==|==|!=|<|>)\\s*0\\b`, 'g');
  const zeroThenCall = new RegExp(`\\b0\\s*(?:===|!==|==|!=|<|>)\\s*${e}\\s*\\(`, 'g');
  return [...code.matchAll(callThenZero), ...code.matchAll(zeroThenCall)];
};

// ── the cure: one level of binding, keyed explicitly in both operand orders ─────────────────────

/**
 * Resolve `const|let|var V = NAME(…)` bindings, then look for `V <op> 0` and `0 <op> V`.
 *
 * **One level, and the limit is stated rather than discovered.** A result rebound a second time
 * (`const a = f(x); const b = a;`), passed into a function, pushed into an array, or destructured
 * is still OUTSIDE this key. `unit-660`'s member needs exactly one level; whether any site needs
 * two is unmeasured here and is not claimed either way.
 *
 * The two operand orders are separate patterns on purpose: reducing a predicate to its operands can
 * move an identifier to the wrong side of the comparison.
 */
const curedKeyHits = (code, name) => {
  const e = esc(name);
  const direct = armKeyHits(code, name);
  const bindRe = new RegExp(`\\b(?:const|let|var)\\s+([A-Za-z_$][\\w$]*)\\s*(?::[^=\\n]*)?=\\s*(?:await\\s+)?${e}\\s*\\(`, 'g');
  const bound = [];
  const vars = new Set();
  let b;
  while ((b = bindRe.exec(code)) !== null) vars.add(b[1]);
  for (const v of vars) {
    const ve = esc(v);
    const varThenZero = new RegExp(`\\b${ve}\\s*(?:===|!==|==|!=|<|>)\\s*0\\b`, 'g');
    const zeroThenVar = new RegExp(`\\b0\\s*(?:===|!==|==|!=|<|>)\\s*${ve}\\b`, 'g');
    for (const m of [...code.matchAll(varThenZero), ...code.matchAll(zeroThenVar)]) {
      bound.push({ via: v, text: m[0], index: m.index });
    }
  }
  return { direct, bound, vars: [...vars] };
};

// ── C6 — the control the arm did not have ───────────────────────────────────────────────────────

say('unit-714 post-hoc — the floor-predicate key is DEAD on its own founding instance');
say('='.repeat(96));
say('');
say('## C6 — a known positive for the FLOOR PREDICATE, which the arm never built');
say('');

const kpRaw = readFileSync(`${ROOT}/${KP_FILE}`, 'utf8');
const kpCode = stripSource(kpRaw, true);

const armHits = armKeyHits(kpCode, KP_NAME);
const cured = curedKeyHits(kpCode, KP_NAME);

say(`  subject : ${KP_FILE}  ${KP_NAME}`);
say(`  this subject is unit-710's single surviving member and unit-711's demonstrated failure.`);
say('');
say(`  ARM'S KEY   (call inside the comparison)        : ${armHits.length} hit(s)`);
say(`  CURED KEY   (one binding, then the comparison)  : ${cured.direct.length} direct + ${cured.bound.length} bound`);
say(`  bindings resolved                               : ${cured.vars.join(', ') || '(none)'}`);
for (const h of cured.bound) say(`      via ${h.via} :${lineOf(kpCode, h.index)}  ${h.text}`);
say('');
const c6 = armHits.length === 0 && cured.bound.length > 0;
say(`  C6: ${c6 ? 'FIRED — the arm\'s key reports 0 where the known member has a real floor predicate.' : 'did not fire as registered — read the rows above before using either key'}`);
say('      P3\'s 0 therefore measures the KEY. It is withdrawn as a corpus figure.');
say('');
say('  Not inferred from reading the file: both keys were RUN against it, above.');
say('');

// ── P3 re-asked, with the cured key, over the arm's own 33 candidates ───────────────────────────

say('## P3 RE-ASKED — the same 33 candidates, the cured key');
say('');

const arm = readFileSync(`${ROOT}/${HERE}/captures/arm.txt`, 'utf8');
const candRe = /^ {6}((?:docs|scripts|packages)\/\S+):(\d+) {2}([A-Za-z_$][\w$]*)$/gm;
const candidates = [];
let m;
while ((m = candRe.exec(arm)) !== null) candidates.push({ rel: m[1], line: Number(m[2]), name: m[3] });

say(`  candidates read back out of the arm's own capture: ${candidates.length}`);
say('');

const cache = new Map();
const codeOf = (rel) => {
  if (!cache.has(rel)) cache.set(rel, stripSource(readFileSync(`${ROOT}/${rel}`, 'utf8'), true));
  return cache.get(rel);
};
const rawOf = (rel) => readFileSync(`${ROOT}/${rel}`, 'utf8');

const members = [];
for (const c of candidates) {
  const code = codeOf(c.rel);
  const r = curedKeyHits(code, c.name);
  if (r.direct.length + r.bound.length > 0) members.push({ ...c, r });
}

say(`  candidates with a floor-against-zero site under the CURED key: ${members.length}`);
say('');

for (const s of members) {
  const code = codeOf(s.rel);
  const raw = rawOf(s.rel);
  say(`  ---- ${s.rel}:${s.line}  ${s.name} ----`);
  for (const h of s.r.direct) say(`      direct :${lineOf(code, h.index)}  ${h[0]}`);
  for (const h of s.r.bound) say(`      via ${h.via} :${lineOf(code, h.index)}  ${h.text}`);
  // Print the subject's own body, RAW, so membership is decided by reading and not by the count.
  const decls = [...declBodies(code)].filter((d) => d.name === s.name && d.kind === 'block' && d.bodyEnd != null);
  if (decls.length === 1) {
    say('      body (RAW bytes, not the stripped slice):');
    for (const l of raw.slice(decls[0].bodyStart, decls[0].bodyEnd).split('\n')) say(`          ${l}`);
  } else {
    say(`      body NOT PRINTED — ${decls.length} declarations of this name in the file, the anchor refuses`);
  }
  say('');
}

say('  MEMBERSHIP IS DECIDED BY READING THE BODIES ABOVE. A candidate is a member only if its');
say('  window is an ARTEFACT of locating the first match rather than a window that IS the declared');
say('  subject. The cured key widens the CANDIDATE set; it decides nothing.');
say('');

const target = process.argv[2];
if (target) writeFileSync(target, `${out.join('\n')}\n`);
