#!/usr/bin/env node
/**
 * unit-699 POST-HOC — NOT PREREGISTERED. Written after arm A's capture was read.
 *
 * Arm A's C2 failed and its post-hoc reach control returned 0, and I believe both have the SAME
 * cause and that the cause is mine: I compared a string my program EVALUATES against bytes that
 * carry the escape as written. `'\u2026'` in my comparison is the character `…`; unit-698's source
 * holds the six bytes `\u2026`. `class\'s` on disk is not `class's` in memory.
 *
 * This post-hoc settles four things arm A left open, and every one of them is reported as post-hoc:
 *
 *   PH1  is unit-698's `nonElided` ACTUALLY present verbatim? (decides whether P1 is ungraded
 *        because the key MOVED — arm A's registered reason — or because MY comparison was wrong)
 *   PH2  the reach control, re-driven against the arm's own DISK BYTES rather than its evaluated
 *        string. If this returns >=1, the escape is the whole explanation for the 0.
 *   PH3  concentration — how many DISTINCT citing lines supply arm A's strict strings, and how many
 *        of those strings are SHELL COMMANDS quoted in prose rather than file content.
 *   PH4  the two shas the `considered` filter hid, with their citing lines printed, so a reader can
 *        see what they are rather than taking my word for it.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const say = (s = '') => console.log(s);
const git = (args, opts = {}) =>
  execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 30, ...opts });
function pickaxe(args) {
  say(`      $ git ${args.map((a) => (/[\s"]/.test(a) ? JSON.stringify(a) : a)).join(' ')}`);
  try { return { err: null, shas: git(args).split('\n').filter(Boolean) }; }
  catch (e) { return { err: String(e.message).split('\n')[0], shas: [] }; }
}

say('unit-699 POST-HOC — the escape trap, and what arm A\'s strict strings actually are');
say(`HEAD    ${git(['rev-parse', 'HEAD']).trim()}`);
say(`driven  ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);
say('POST-HOC — none of the below was registered in ./PREREG.md.');
say();

// ───────────────────────────────────────────────────────────── PH1
const U698 = 'docs/research/unit-698doesthelinenumberthecurediscardscorroborateorrefuteitsowntranslations-2026-12-28/arm-a-discarded-line-corroborator.mjs';
const u698lines = readFileSync(join(REPO, U698), 'utf8').split('\n');
say('PH1 — IS unit-698\'s `nonElided` ACTUALLY PRESENT VERBATIM?');
const idx = u698lines.findIndex((l) => l.trim().startsWith('const nonElided'));
say(`  line found by PREFIX: ${idx >= 0 ? `${U698}:${idx + 1}` : 'NONE'}`);
if (idx >= 0) {
  const real = u698lines[idx].trim();
  say(`  on disk:      ${JSON.stringify(real)}`);
  // arm A's comparison string, rebuilt here exactly as arm A built it (the \u2026 is EVALUATED)
  const armA = "const nonElided = (e) => [...new Set(e.sites.filter((x) => x.path).map((x) => x.path))].filter((p) => !p.includes('\u2026'));";
  say(`  arm A wanted: ${JSON.stringify(armA)}`);
  say(`  equal: ${real === armA}`);
  // the byte-accurate form: the SOURCE holds a backslash-u escape, not the character
  const fixed = String.raw`const nonElided = (e) => [...new Set(e.sites.filter((x) => x.path).map((x) => x.path))].filter((p) => !p.includes('\u2026'));`;
  say(`  byte-accurate form equal: ${real === fixed}`);
  say(`  first differing index (arm A vs disk): ${(() => {
    for (let i = 0; i < Math.max(real.length, armA.length); i++) if (real[i] !== armA[i]) return `${i} — disk ${JSON.stringify(real[i])} vs wanted ${JSON.stringify(armA[i])}`;
    return 'none';
  })()}`);
}
say('  PH1 READING: the key did NOT move. Arm A\'s C2 failed on MY comparison string, so P1 is');
say('  ungraded by the control\'s own rule while the reason the control PRINTED ("the key has MOVED")');
say('  is false. A control that fails for a reason other than the one it names is worse than a');
say('  control that passes, and it is mine.');
say();

// ───────────────────────────────────────────────────────────── PH2
say('PH2 — THE REACH CONTROL, RE-DRIVEN AGAINST DISK BYTES');
const ARM = 'docs/research/unit-699isthebarelinedeadpinclassinstantiatedindependentlyatall-2026-12-28/arm-a-bare-line-class-and-pickaxe.mjs';
const armLines = readFileSync(join(REPO, ARM), 'utf8').split('\n');
const sayLine = armLines.find((l) => l.includes('independent instantiation'));
say(`  the arm's own line, as BYTES: ${JSON.stringify(sayLine)}`);
const inner = sayLine.slice(sayLine.indexOf("'") + 1, sayLine.lastIndexOf("'"));
say(`  the literal between the quotes, as bytes: ${JSON.stringify(inner)}`);
say('  what arm A searched for (the EVALUATED string):');
const evaluated = 'the bare-line class\'s independent instantiation, and the pickaxe\'s applicability';
say(`    ${JSON.stringify(evaluated)}`);
say(`  identical: ${inner.includes(evaluated)}`);
say('  searching for the DISK BYTES instead:');
const r2 = pickaxe(['log', '--all', '--format=%H', '-S', inner]);
say(`      commits returned: ${r2.shas.length}${r2.err ? `  ERROR ${r2.err}` : ''}   want >=1`);
for (const s of r2.shas) say(`        ${s}`);
say('  searching for a sub-phrase with NO escape in it, as an independent third reading:');
const r3 = pickaxe(['log', '--all', '--format=%H', '-S', 'independent instantiation, and the pickaxe']);
say(`      commits returned: ${r3.shas.length}   want >=1`);
for (const s of r3.shas) say(`        ${s}`);
say(`  PH2 READING: ${r2.shas.length >= 1 || r3.shas.length >= 1
  ? 'the pickaxe DOES reach this arm\'s own blob. Arm A\'s 0 was the escape, not the instrument, so the known-negative leg stands.'
  : 'the pickaxe does NOT reach this arm\'s blob and the known-negative leg is NOT safe — report as such.'}`);
say();

// ───────────────────────────────────────────────────────────── PH3
say('PH3 — WHAT ARM A\'S STRICT STRINGS ACTUALLY ARE (concentration, and command-vs-content)');
const cap = readFileSync(join(HERE, 'captures', 'arm-a.txt'), 'utf8').split('\n');
const drive = [];
for (let i = 0; i < cap.length; i++) {
  const m = /^  ([0-9a-f]{7,40}):(\d+(?:-\d+)?) cited at (\S+):(\d+)$/.exec(cap[i]);
  if (!m) continue;
  const sm = /^      string \(own line\): (.*)$/.exec(cap[i + 1] || '');
  if (!sm) continue;
  let str;
  try { str = JSON.parse(sm[1]); } catch { str = sm[1]; }
  const cm = /^      commits returned: (\d+)/.exec(cap[i + 3] || '') || /^      commits returned: (\d+)/.exec(cap[i + 4] || '');
  drive.push({ sha: m[1], line: m[2], file: m[3], at: Number(m[4]), str, commits: cm ? Number(cm[1]) : null });
}
say(`  P5 rows recovered from the capture: ${drive.length}`);
const bySite = new Map();
for (const d of drive) {
  const k = `${d.file}:${d.at}`;
  bySite.set(k, (bySite.get(k) || 0) + 1);
}
say(`  DISTINCT citing lines supplying them: ${bySite.size}`);
for (const [k, n] of bySite) say(`    ${k}   ${n} string(s)`);
const CMD = /^(git|npm|npx|node|ls|grep|rg|sed|awk|cat|curl|ssh|bash|zsh|TZ=)\b/;
const cmds = drive.filter((d) => CMD.test(d.str));
say(`  of those strings, SHELL COMMANDS quoted in prose: ${cmds.length} of ${drive.length}`);
for (const d of cmds) say(`    ${JSON.stringify(d.str)}`);
const exactlyOne = drive.filter((d) => d.commits === 1);
say(`  rows where the pickaxe returned EXACTLY ONE commit: ${exactlyOne.length} of ${drive.length}`);
for (const d of drive) say(`    ${String(d.commits).padStart(5)} commit(s)  ${JSON.stringify(d.str)}`);
say('  PH3 READING: arm A\'s P3 asked whether the citing line CARRIES a quotable string. It does.');
say('  It did NOT ask whether that string is the CONTENT AT THE PINNED LINE, and the strings above');
say('  show it mostly is not — they are commands and identifiers that happen to sit on the same');
say('  (very long) line as the pin. P3 is REFUTED at the letter and the refutation does not mean the');
say('  channel has a usable input; it means my applicability key was too loose, in the direction');
say('  that makes the channel look better than it is.');
say();

// ───────────────────────────────────────────────────────────── PH4
say('PH4 — THE TWO SHAS THE `considered` FILTER HID, WITH THEIR CITING LINES');
for (const sha of ['abcdef1234', 'abcdef1']) {
  say(`  ${sha}`);
  const hits = git(['grep', '-n', '-F', '--', '`' + sha + ':', '--', 'docs', 'scripts'], { stdio: ['ignore', 'pipe', 'ignore'] })
    .split('\n').filter(Boolean).slice(0, 6);
  for (const h of hits) {
    const c = h.indexOf(':');
    const c2 = h.indexOf(':', c + 1);
    say(`    ${h.slice(0, c2)}`);
    say(`        ${h.slice(c2 + 1).trim().slice(0, 170)}`);
  }
}
say('  PH4 READING, and it is MY judgment and not a mechanical verdict: both tokens are the');
say('  hexadecimal ALPHABET written out, in worked examples inside my own units\' prose and fixtures.');
say('  They are not pins to real commits. So P1 is HIT on the literal key and the two members it');
say('  found are BOTH artefacts of the instruments that measure this class — the filter\'s blindness');
say('  is real in unit-698\'s code and, on real pins, still uninstantiated. My criticism of my own');
say('  arm survives as a code fact and dies as a corpus fact, and I would rather print that than');
say('  keep the HIT.');
