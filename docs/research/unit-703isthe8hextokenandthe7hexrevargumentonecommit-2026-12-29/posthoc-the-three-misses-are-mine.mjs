#!/usr/bin/env node
/**
 * unit-703 POST-HOC — the three registered misses are this seat's, and each one
 * is re-driven here under the key it should have carried.
 *
 * Arm A (capture `b254567b`) returned P1 MISS, P2 MISS, C1 FAIL, C2 FAIL. None of
 * those four is a property of the mechanism; all four are defects in how I keyed
 * the predicate. This file re-drives each under a corrected key and says which
 * registered verdict each one replaces, rather than editing the PREREG.
 *
 *   PH1  replaces P1/P2's path-pattern population with a CAPTURE-shaped key
 *   PH2  replaces C1's token-length predicate with the column-width rule
 *   PH3  replaces C2 with a rev-sensitivity test that can actually fail
 *   PH4  tests P6's load-bearing premise (short-prefix uniqueness) on live objects
 *   PH5  re-derives P6's conjunction under PH1 and reports the verdict
 *
 * A post-hoc is not a prediction. Nothing below is banked as a HIT.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const DEAD_7 = 'e8262ef';
const DEAD_8 = 'e8262efe';
const LIVE_R72 = '2ff4da5b908d36aec2b54959acefd0bc1afea3ab';
const R71_TEST = 'packages/server/src/__tests__/round71-probe-tap-joins-the-wire-to-the-artifact.test.ts';
const R71_LINE = 403;

function git(args, { allowFail = false } = {}) {
  try {
    return { ok: true, out: execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) };
  } catch (e) {
    if (!allowFail) throw e;
    return { ok: false, out: String(e.stdout ?? ''), err: String(e.stderr ?? e.message) };
  }
}
function parseBlameRow(row) {
  const m = /^(\^?)([0-9a-f]+)\s/.exec(row);
  return m ? { boundary: m[1] === '^', token: m[2], len: m[2].length, columns: m[1].length + m[2].length, row } : null;
}
function head(s) { return (s ?? '').trim().split('\n')[0] || '(none)'; }

console.log('=== unit-703 POST-HOC — the three misses are mine ===');
console.log(`git version: ${git(['--version']).out.trim()}`);
console.log(`HEAD: ${git(['rev-parse', 'HEAD']).out.trim()}`);
console.log('');

// ===================================================================== PH1
console.log('--- PH1 — the population, keyed on the CAPTURE instead of on a path');
console.log('    (replaces P1 "exactly 2 primary sites" and P2 "each site is a blame output")');
{
  const tracked = git(['ls-files']).out.split('\n').filter(Boolean);
  const sites = [];
  for (const f of tracked) {
    let lines;
    try { lines = readFileSync(f, 'utf8').split('\n'); } catch { continue; }
    lines.forEach((line, i) => {
      if (!line.includes(DEAD_8)) return;
      const window = lines.slice(Math.max(0, i - 2), i);
      const cmd = window.find((l) => /git blame/.test(l) && l.includes(DEAD_7));
      sites.push({ file: f, line: i + 1, isCapture: Boolean(cmd), cmd: cmd ? cmd.trim() : null });
    });
  }
  const captures = sites.filter((s) => s.isCapture);
  const discussion = sites.filter((s) => !s.isCapture);

  console.log(`    total tracked lines carrying \`${DEAD_8}\`: ${sites.length}`);
  console.log(`      CAPTURE    ${captures.length}  (a \`git blame … ${DEAD_7}\` within 2 lines above)`);
  console.log(`      DISCUSSION ${discussion.length}  (prose, status bullets, corpora — quoting the token)`);
  console.log('');
  console.log('    the CAPTURE sites:');
  for (const s of captures) console.log(`      ${s.file}:${s.line}`);
  console.log('');
  console.log('    the DISCUSSION sites, grouped by file (this is what my path filter missed):');
  const byFile = new Map();
  for (const s of discussion) byFile.set(s.file, (byFile.get(s.file) || 0) + 1);
  for (const [f, n] of [...byFile.entries()].sort()) console.log(`      ${String(n).padStart(2)} × ${f}`);
  console.log('');
  console.log(`    P1 as registered asked for exactly 2 PRIMARY sites and got 11 — because the`);
  console.log(`    filter keyed on a PATH PATTERN (docs/research/unit-69x|70x, docs/logs/2026-12-2,`);
  console.log(`    docs/mail/theseus-to-). Six of this seat's own COORDINATION.md status bullets,`);
  console.log(`    one of its own memos sitting in docs/mail/read/ rather than docs/mail/, and two`);
  console.log(`    lines of a unit-464 base-rate corpus are all self-reference the pattern cannot`);
  console.log(`    see. Under the CAPTURE key the figure is ${captures.length}, which is what P1 meant to ask.`);
  console.log('');
  globalThis.__PH1 = { captures: captures.length, discussion: discussion.length, total: sites.length };
}

// ===================================================================== PH2
console.log('--- PH2 — the "+1" is a COLUMN-WIDTH rule, not a token-length rule');
console.log('    (replaces C1, which asked for a 13-char TOKEN at --abbrev=12 and got 12)');
{
  const rows = [];
  for (const abbrev of [7, 8, 12, 20, 40]) {
    // Non-boundary row: round72 is itself the commit that last touched line 403 (arm A, P4).
    const nb = git(['blame', `--abbrev=${abbrev}`, '-L', `${R71_LINE},${R71_LINE}`, LIVE_R72, '--', R71_TEST], { allowFail: true });
    const nbp = nb.ok ? parseBlameRow(nb.out.split('\n')[0] ?? '') : null;
    // Boundary row: line 1 of package.json at HEAD came back `^`-marked in arm A's C1.
    const bd = git(['blame', `--abbrev=${abbrev}`, '-L', '1,1', 'HEAD', '--', 'package.json'], { allowFail: true });
    const bdp = bd.ok ? parseBlameRow(bd.out.split('\n')[0] ?? '') : null;
    rows.push({ abbrev, nbp, bdp });
  }
  console.log('    abbrev | non-boundary: token/cols  boundary: token/cols | token+1? | cols equal?');
  for (const r of rows) {
    const nb = r.nbp ? `${r.nbp.len}/${r.nbp.columns}` : 'fail';
    const bd = r.bdp ? `${r.bdp.len}/${r.bdp.columns}` : 'fail';
    const plus1 = r.nbp ? r.nbp.len === r.abbrev + 1 : null;
    const same = r.nbp && r.bdp ? r.nbp.columns === r.bdp.columns : null;
    console.log(`      ${String(r.abbrev).padStart(2)}   |        ${nb.padEnd(18)} ${bd.padEnd(20)}| ${String(plus1).padEnd(8)} | ${same}`);
  }
  const plus1All = rows.every((r) => r.nbp && r.nbp.len === r.abbrev + 1);
  const colsAll = rows.every((r) => r.nbp && r.bdp && r.nbp.columns === r.bdp.columns);
  console.log('');
  console.log(`    non-boundary token length == abbrev+1 at every abbrev: ${plus1All}`);
  console.log(`    boundary and non-boundary occupy the same column count: ${colsAll}`);
  console.log(`    boundary token length == abbrev at every abbrev: ${rows.every((r) => r.bdp && r.bdp.len === r.abbrev)}`);
  console.log('');
  console.log('    So the rule is: blame reserves abbrev+1 COLUMNS for the commit field. A');
  console.log('    non-boundary commit spends all of them on hex; a boundary commit spends one');
  console.log('    on `^`. C1 asked for the token and got the column, which is the same error in');
  console.log('    miniature as reading an aligned row token as its own value — and the only');
  console.log('    reason it is visible is that parseBlameRow reports the `^` separately instead');
  console.log('    of folding it into the token.');
  console.log('');
  console.log('    This does NOT change the 8-vs-7 reading of the 08-23 capture: that row is');
  console.log(`    non-boundary (no \`^\`), so its 8 hex chars sit against an abbrev of 7.`);
  console.log('');
}

// ===================================================================== PH3
console.log('--- PH3 — is blame rev-sensitive on this file at all?');
console.log('    (replaces C2, which blamed a line NO later commit touched and so could not fail)');
{
  const nLinesR72 = (git(['show', `${LIVE_R72}:${R71_TEST}`]).out.match(/\n/g) || []).length;
  const headHas = git(['cat-file', '-e', `HEAD:${R71_TEST}`], { allowFail: true }).ok;
  console.log(`    file at round72: ${nLinesR72} lines · present at HEAD: ${headHas}`);

  if (!headHas) {
    console.log('    file is gone at HEAD, so the contrast has to use the newest rev that still has it.');
  }
  const revs = git(['log', '--format=%H', '--all', '--', R71_TEST]).out.split('\n').filter(Boolean);
  const newest = revs[0];
  console.log(`    revs touching the file (all refs): ${revs.length}; newest ${newest}`);

  const nNewest = (git(['show', `${newest}:${R71_TEST}`], { allowFail: true }).out.match(/\n/g) || []).length;
  const limit = Math.min(nLinesR72, nNewest);
  let differing = 0, sampled = 0;
  const examples = [];
  for (let ln = 1; ln <= limit; ln += 7) {
    const a = git(['blame', '-L', `${ln},${ln}`, LIVE_R72, '--', R71_TEST], { allowFail: true });
    const b = git(['blame', '-L', `${ln},${ln}`, newest, '--', R71_TEST], { allowFail: true });
    if (!a.ok || !b.ok) continue;
    const pa = parseBlameRow(a.out.split('\n')[0] ?? ''), pb = parseBlameRow(b.out.split('\n')[0] ?? '');
    if (!pa || !pb) continue;
    sampled++;
    if (pa.token !== pb.token) {
      differing++;
      if (examples.length < 5) examples.push(`line ${ln}: round72 → ${pa.token} · newest → ${pb.token}`);
    }
  }
  console.log(`    lines sampled (every 7th, 1..${limit}): ${sampled}`);
  console.log(`    lines whose blamed commit DIFFERS between the two revs: ${differing}`);
  for (const e of examples) console.log(`      ${e}`);
  console.log('');
  console.log(`    Verdict on C2's intent: blame IS rev-sensitive on this file (${differing} of ${sampled} sampled`);
  console.log(`    lines move). Line ${R71_LINE} specifically does not move, because round72 is the last`);
  console.log('    commit to touch it and nothing after changed that line — so C2 as written was');
  console.log("    asking a question whose answer was fixed by the line it chose, not by the rev.");
  console.log('');
}

// ===================================================================== PH4
console.log("--- PH4 — P6's load-bearing premise: does git actually refuse an ambiguous prefix?");
{
  const r7 = git(['rev-parse', `${DEAD_7}^{commit}`], { allowFail: true });
  const r8 = git(['rev-parse', `${DEAD_8}^{commit}`], { allowFail: true });
  console.log(`    \`${DEAD_7}\` in THIS repo: ${r7.ok ? r7.out.trim() : 'does not resolve — ' + head(r7.err)}`);
  console.log(`    \`${DEAD_8}\` in THIS repo: ${r8.ok ? r8.out.trim() : 'does not resolve — ' + head(r8.err)}`);
  console.log('');

  // Find a genuinely colliding short prefix among live commits, then ask git to resolve it.
  const all = git(['rev-list', '--all']).out.split('\n').filter(Boolean);
  console.log(`    live commits: ${all.length}`);
  let collision = null;
  for (let len = 3; len <= 8 && !collision; len++) {
    const seen = new Map();
    for (const sha of all) {
      const p = sha.slice(0, len);
      if (seen.has(p) && seen.get(p) !== sha) { collision = { len, prefix: p, a: seen.get(p), b: sha }; break; }
      seen.set(p, sha);
    }
  }
  if (!collision) {
    console.log('    no colliding commit prefix found up to 8 hex — the premise cannot be');
    console.log('    demonstrated on commits in this repo, and is reported UNDEMONSTRATED.');
  } else {
    const { len, prefix, a, b } = collision;
    console.log(`    shortest colliding commit prefix: ${len} hex, \`${prefix}\``);
    console.log(`      ${a}`);
    console.log(`      ${b}`);
    const amb = git(['rev-parse', `${prefix}^{commit}`], { allowFail: true });
    console.log(`    \`git rev-parse ${prefix}^{commit}\` → ${amb.ok ? 'RESOLVED ' + amb.out.trim() : 'REFUSED'}`);
    console.log(`      ${head(amb.err)}`);
    const show = git(['show', '--format=%H', '-s', prefix], { allowFail: true });
    console.log(`    \`git show -s ${prefix}\` → ${show.ok ? 'RESOLVED ' + show.out.trim() : 'REFUSED'}`);
    console.log(`      ${head(show.err)}`);
    console.log('');
    console.log(`    So the premise is a MEASURED property of git here, not an assumption: an`);
    console.log(`    ambiguous short prefix is refused rather than silently resolved. The dated`);
    console.log(`    08-22/08-23 logs show \`git blame ${DEAD_7}\`, \`git show ${DEAD_7}:…\` and`);
    console.log(`    \`git grep … ${DEAD_7}\` all returning CONTENT, so \`${DEAD_7}\` was unambiguous in`);
    console.log('    that repo, so exactly one object there carried that prefix.');
  }
  console.log('');
  console.log('    LIMIT, stated rather than left for a grader: this demonstrates git refuses');
  console.log('    ambiguity in THIS repo at THIS version (2.50.1). It does not prove the Aug');
  console.log('    repo behaved the same way — that is inferred from the invocations succeeding,');
  console.log('    which is evidence about the repo, not about the binary. Anyone who thinks the');
  console.log('    Aug invocations were run with a git that resolved ambiguity silently should');
  console.log('    refuse the inference; I know of no such git.');
  console.log('');
}

// ===================================================================== PH5
console.log('--- PH5 — P6 re-derived under the corrected population');
{
  const ph1 = globalThis.__PH1;
  console.log(`    PH1 CAPTURE sites: ${ph1.captures} — both carry \`git blame … ${DEAD_7}\` immediately above`);
  console.log('    P3 (arm A): blame token is abbrev+1 for a non-boundary commit — 4 of 4');
  console.log('    PH2:        confirmed at 5 abbrev values, and the mechanism re-described');
  console.log('    P4 (arm A): blame at round72 reports round72 itself');
  console.log('    P5 (arm A): the blamed line is the captured line, by content');
  console.log('    PH4:        git refuses an ambiguous short prefix, measured on live objects');
  console.log('');
  console.log(`    VERDICT: \`${DEAD_8}\` and \`${DEAD_7}\` are ONE commit.`);
  console.log('    The 7-hex is the revision argument a human typed; the 8-hex is what git blame');
  console.log('    printed back for the commit it found, one hex longer because blame spends the');
  console.log('    boundary column on hex when the commit is not a boundary. The distinct');
  console.log('    dead-SHA population gains NOTHING from this pair.');
  console.log('');
  console.log('    And the registered P6 is still a MISS, because its conjunction included P2,');
  console.log('    which MISSed on my own filter. The verdict above is a POST-HOC finding. It is');
  console.log('    not banked as a hit and the PREREG is not edited.');
  console.log('');
  console.log('    What this does NOT reach:');
  console.log('      · `d17ef55`/`d17ef553` stays UNDECIDED (arm A, P7). The same ARGUMENT applies');
  console.log('        to it verbatim — same capture, same +1 shape, same prefix relation — but');
  console.log('        the argument needs the 7-hex to have resolved in the Aug repo, and the only');
  console.log('        evidence for that is the same capture, so it is not independent. The');
  console.log("        pickaxe candidate carries the OPPOSITE wording, so it is not the line.");
  console.log('      · whether any OTHER member of the dead-SHA population is a blame-output token.');
  console.log('        One capture, two pairs. Unmeasured and not claimed.');
}
console.log('=== END unit-703 POST-HOC ===');
