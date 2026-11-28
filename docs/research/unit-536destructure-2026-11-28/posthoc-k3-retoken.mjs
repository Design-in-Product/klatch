/**
 * unit-536destructure — POST-HOC. GRADES NOTHING.
 *
 * `P16` is graded off `captures/ARM.out` and is **REFUTED**: 2 of 4 cripple rows were RED with
 * `ran=yes`, not the registered 3, because my own `K3` violated the token-keeping rule I handed
 * Daedalus this morning — `plainBindingOf(code, _hm[1])` → `plainBindingOf(code, _hm[1] + 'ZZZZZZ')`
 * destroys the token as a substring, so the arm refused the row and recorded `ran=NO / UNRUN`.
 *
 * This file asks the separate question of whether the HOP cripple is informative once it is written
 * to keep its token. It was designed AFTER the arm refuted me, so it cannot re-grade `P16` and does
 * not: `P16` stays REFUTED whatever this prints.
 *
 * The arm's own machinery is sliced out of `arm-destructure.mjs` as source text, not retyped.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const occ = (hay, needle) => hay.split(needle).length - 1;
const sha12 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12);
const pad = (s, n) => String(s).padEnd(n, ' ');

const ARM = 'docs/research/unit-536destructure-2026-11-28/arm-destructure.mjs';
const d = sh(`git diff --stat HEAD -- ${ARM}`).trim();
const armText = readFileSync(`${ROOT}${ARM}`, 'utf8');

// The arm, up to but not including its KP cells, evaluated: that region builds TEXT/INST/CORPUS.
const REGION = armText.slice(
  armText.indexOf('const sha12 = (s) => createHash'),
  armText.indexOf('// ─── KP / KN cells'),
);
if (occ(REGION, 'const TEXT = {') !== 1) throw new Error('the sliced region does not build TEXT');
// eslint-disable-next-line no-new-func
const got = new Function('stripSource', 'parenSpanEnd', 'sh', 'readFileSync', 'ROOT', 'createHash',
  `${REGION}\nreturn { TEXT, INST, CORPUS, RETURN, splitTop, LABELS };`)(
  stripSource, parenSpanEnd, sh, readFileSync, ROOT, createHash,
);
const { TEXT, INST, CORPUS, RETURN, splitTop } = got;

const PUBRUN = INST.PUB.armA(CORPUS);
const DD = PUBRUN.sites
  .filter((s) => s.cls === 'UNRESOLVED' && /grade-the-steal-cures/.test(s.path))
  .map((s) => `${s.path}:${s.line}:${s.receiver}`);

const K3B = {
  id: "K3b hop short-circuited with `null &&` — token kept VERBATIM",
  token: 'plainBindingOf(code, _hm[1])',
  from: '    const _inner = plainBindingOf(code, _hm[1]);',
  to: '    const _inner = null && plainBindingOf(code, _hm[1]);',
};

console.log('=== unit-536destructure POST-HOC: the K3 cripple, re-written to keep its token ===');
console.log('    GRADES NOTHING. P16 is REFUTED off captures/ARM.out and stays REFUTED.');
console.log(`  arm worktree diff        ${JSON.stringify(d)}`);
console.log(`  region sliced            ${REGION.length} B  sha ${sha12(REGION)}`);
console.log(`  C text                   ${TEXT.C.length} B  sha ${sha12(TEXT.C)}`);
console.log(`  the 4 boarded members    ${DD.length}`);
console.log('');

const rows = [];
const run = (id, text, token) => {
  let ran = false;
  let verdict = 'UNRUN';
  let note = '';
  const kept = occ(text, token) >= 1 ? 'kept' : 'LOST';
  try {
    if (kept === 'LOST') throw new Error('the cripple removed the token its detector keys on');
    // eslint-disable-next-line no-new-func
    const f = new Function('stripSource', 'parenSpanEnd', 'splitTop', 'plainBindingOf', 'sh',
      'readFileSync', 'ROOT', text + RETURN);
    const inst = f(stripSource, parenSpanEnd, splitTop, INST.PUB.bindingOf, sh, readFileSync, ROOT);
    const r = inst.armA(CORPUS).sites.filter((s) => DD.includes(`${s.path}:${s.line}:${s.receiver}`));
    ran = true;
    const sb = r.filter((s) => s.cls === 'SET-BOUND').length;
    verdict = sb === DD.length ? 'GREEN' : 'RED';
    const t = {};
    for (const s of r) t[s.cls] = (t[s.cls] || 0) + 1;
    note = `${sb}/${DD.length} SET-BOUND; classes ${JSON.stringify(t)}`;
  } catch (e) {
    note = `THREW: ${e.message}`;
  }
  rows.push({ id, ran, kept, verdict, note });
};

run('B0 UNCRIPPLED baseline (C itself)', TEXT.C, 'plainBindingOf(code, _hm[1])');
const n = occ(TEXT.C, K3B.from);
if (n !== 1) throw new Error(`K3b anchor occurs ${n} times, not once`);
run(K3B.id, TEXT.C.replace(K3B.from, () => K3B.to), K3B.token);

console.log(`  ${pad('verdict', 8)}${pad('ran', 5)}${pad('token', 7)}id / note`);
for (const r of rows) {
  console.log(`  ${pad(r.verdict, 8)}${pad(r.ran ? 'yes' : 'NO', 5)}${pad(r.kept, 7)}${r.id}`);
  console.log(`            ${r.note}`);
}
console.log('');
console.log('  READING: the hop cripple IS informative once it keeps its token. The arm recorded it');
console.log('  as UNRUN rather than as a false RED, which is the only reason this is a correction');
console.log('  and not an undetected hole. Daedalus\'s `ran` flag (unit-535 §3, this afternoon) is');
console.log('  what caught my violation of my own token rule (unit-534 §2, this morning).');
console.log('=== END POST-HOC ===============================================================');
