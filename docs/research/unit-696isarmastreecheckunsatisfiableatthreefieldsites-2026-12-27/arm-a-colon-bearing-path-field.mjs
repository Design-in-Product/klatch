#!/usr/bin/env node
/**
 * unit-696 ARM A — is unit-693 arm A's tree check unsatisfiable by construction at every
 * three-field site?
 *
 * PREREG: ./PREREG.md, committed before this file existed.
 *
 * Subject (pinned): docs/research/unit-693…-2026-12-26/arm-a-dead-pin-translation.mjs
 *   :40  RX_TERSE — group 2 captures everything after the FIRST colon
 *   :63  note(…, { path: m[2] })  — the field is NAMED `path` and holds the whole capture
 *   :258 git(['cat-file','-e', `${c.sha}:${p}`]) with p from that field, inside try/catch
 *   :260 a translation is pushed only when that resolves; :277 translations.length IS P2
 *
 * This arm measures satisfiability and population. It does NOT re-drive arm A's candidate
 * matching and makes no claim about translations the cured key would find — PREREG says so.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const git = (a, o = {}) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28, cwd: REPO, ...o });
const say = (s = '') => console.log(s);

say('unit-696 ARM A — colon-bearing `path` field vs. the tree check that consumes it');
say(`repo    ${REPO}`);
say(`HEAD    ${git(['rev-parse', 'HEAD']).trim()}`);
say(`driven  ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);
say();

// ------------------------------------------------------------------ C3: SLICE the key, never retype
const SUBJECT = 'docs/research/unit-693isthedeadpinclasstranslatablefromartefactsthisrepoalreadyholds-2026-12-26/arm-a-dead-pin-translation.mjs';
const subjSrc = readFileSync(join(REPO, SUBJECT), 'utf8');
const subjLines = subjSrc.split('\n');
const DECL = /^const RX_TERSE = (\/.*\/[gimsuy]*);$/;
const declLines = [];
for (let i = 0; i < subjLines.length; i++) {
  const m = DECL.exec(subjLines[i].trim());
  if (m) declLines.push({ line: i + 1, literal: m[1] });
}
say('C3 — REPRODUCTION GUARD (the key is sliced out of the subject, not hand-typed)');
say(`  RX_TERSE declarations found in the subject: ${declLines.length}`);
for (const d of declLines) say(`    ${SUBJECT}:${d.line}   ${d.literal}`);
if (declLines.length !== 1) {
  say('  GUARD FAILED — expected exactly one declaration to slice. Every figure below is ungraded.');
  process.exit(1);
}
const literal = declLines[0].literal;
// Build the running reader FROM the sliced bytes. No second copy of the pattern exists in this file.
const body = literal.slice(1, literal.lastIndexOf('/'));
const flags = literal.slice(literal.lastIndexOf('/') + 1);
const RX_TERSE = new RegExp(body, flags.includes('g') ? flags : flags + 'g');
const roundTrip = `/${RX_TERSE.source}/${RX_TERSE.flags}`;
const same = roundTrip === literal;
say(`  running reader round-trips to the sliced literal: ${same ? 'YES' : 'NO'}   (${roundTrip})`);
if (!same) { say('  GUARD FAILED — the reader this arm runs is not the subject\'s. Ungraded.'); process.exit(1); }
say('  GUARD OK — this arm runs the subject\'s own key, byte-for-byte.');
say();

// ------------------------------------------------------------------ C2: tree-existence reader KP/KN
const KNOWN_PRESENT = 'package.json';
const KNOWN_ABSENT = 'this/path/does/not/exist/anywhere.txt';
const treeHas = (rev, p) => { try { git(['cat-file', '-e', `${rev}:${p}`]); return true; } catch { return false; } };
const c2kp = treeHas('HEAD', KNOWN_PRESENT);
const c2kn = treeHas('HEAD', KNOWN_ABSENT);
say('C2 — TREE-EXISTENCE READER (a 0 from a dead reader is not a finding)');
say(`  KP  HEAD:${KNOWN_PRESENT}  -> ${c2kp ? 'present' : 'ABSENT'}   want present   ${c2kp ? 'PASS' : 'FAIL'}`);
say(`  KN  HEAD:${KNOWN_ABSENT}  -> ${c2kn ? 'PRESENT' : 'absent'}   want absent    ${!c2kn ? 'PASS' : 'FAIL'}`);
const c2ok = c2kp && !c2kn;
say();

// ------------------------------------------------------------------ P1: can a colon-bearing capture resolve?
const p1kp = treeHas('HEAD', KNOWN_PRESENT);
const p1kn = treeHas('HEAD', `${KNOWN_PRESENT}:133`);
say('P1 — a colon-bearing capture as a tree path (the exact string arm A:258 would hand git)');
say(`  HEAD:${KNOWN_PRESENT}        -> ${p1kp ? 'resolves' : 'does not resolve'}`);
say(`  HEAD:${KNOWN_PRESENT}:133    -> ${p1kn ? 'RESOLVES' : 'does not resolve'}`);
const P1 = p1kp && !p1kn;
say(`  P1 ${P1 ? 'HIT' : 'REFUTED'} — a `
  + `<path>:<line> value ${P1 ? 'cannot' : 'CAN'} satisfy arm A's tree check`);
say();

// ------------------------------------------------------------------ population, re-derived
const files = git(['ls-files', '--', 'docs', 'scripts']).split('\n').filter(Boolean);
const sites = [];
for (const f of files) {
  let src;
  try { src = readFileSync(join(REPO, f), 'utf8'); } catch { continue; }
  if (src.includes('\u0000')) continue;
  const lines = src.split('\n');
  for (let i = 0; i < lines.length; i++) {
    RX_TERSE.lastIndex = 0;
    let m;
    while ((m = RX_TERSE.exec(lines[i])) !== null) {
      const after = m[2];                       // arm A stores THIS as `path`
      const colonBearing = after.includes(':'); // => unsatisfiable per P1
      const lastColon = after.lastIndexOf(':');
      const cured = lastColon === -1 ? after : after.slice(0, lastColon);
      const tail = lastColon === -1 ? '' : after.slice(lastColon + 1);
      const curedIsPathLineSplit = colonBearing && /^\d+(-\d+)?$/.test(tail);
      sites.push({ file: f, line: i + 1, sha: m[1], after, colonBearing, cured, curedIsPathLineSplit });
    }
  }
}
const colonSites = sites.filter((s) => s.colonBearing);
const cleanSites = sites.filter((s) => !s.colonBearing);
say('POPULATION, re-derived at this HEAD with the sliced key');
say(`  tracked files in scope (docs/, scripts/)   ${files.length}`);
say(`  terse-shaped sites                         ${sites.length}`);
say(`  colon-bearing \`path\` field (UNSATISFIABLE) ${colonSites.length}`);
say(`    of those, <path>:<line> shaped            ${colonSites.filter((s) => s.curedIsPathLineSplit).length}`);
say(`  colon-free \`path\` field (satisfiable)      ${cleanSites.length}`);
say();
say('  NOT A REPRODUCTION GUARD, said plainly: unit-693 arm A recorded `TERSE_PIN 95` at its own');
say('  HEAD on 12-26 (captures/arm-a.txt:10). This count is taken at a LATER HEAD over a corpus');
say('  that has grown since, so a difference is expected and proves nothing either way. The guard');
say('  on the reader is C3 above; the guard on the population is that both use the same key.');
say();

// ------------------------------------------------------------------ the named subject: the two dead shas
say('THE DEAD-SHA SUBSET (the 11 sites unit-695 recounted as PIN_PATH_AND_LINE)');
let deadColon = 0, deadClean = 0;
for (const target of ['e8262ef', '268457d1']) {
  const hits = sites.filter((s) => s.sha === target || s.sha.startsWith(target));
  say(`  === ${target} — ${hits.length} terse-shaped site(s) ===`);
  for (const h of hits) {
    if (h.colonBearing) deadColon++; else deadClean++;
    say(`    ${h.colonBearing ? 'UNSATISFIABLE' : 'satisfiable  '}  ${h.file}:${h.line}`);
    say(`        arm A stores path = ${JSON.stringify(h.after)}`);
    if (h.colonBearing) say(`        cured path would be = ${JSON.stringify(h.cured)}`);
  }
}
say();
say(`  dead-sha sites with an unsatisfiable path field  ${deadColon}`);
say(`  dead-sha sites with a satisfiable path field     ${deadClean}`);
const P2 = colonSites.length >= 1 && deadClean === 0;
say(`  P2 ${P2 ? 'HIT' : 'MISS'} — suppressed population non-empty AND no dead-sha site escapes it`);
const P3 = cleanSites.length >= 1;
say(`  P3 ${P3 ? 'HIT' : 'ZERO — LARGER THAN PREDICTED'} — arm A's tree check was satisfiable somewhere: ${cleanSites.length} site(s)`);
say();

// ------------------------------------------------------------------ C1: cured splitter on synthetics
say('C1 — CURED SPLITTER (synthetic, DECLARED, excluded from every corpus figure above)');
const C1 = [
  ['packages/server/src/routes/messages.ts:133', 'packages/server/src/routes/messages.ts'],
  ['scripts/lib/recall-tap.mjs', 'scripts/lib/recall-tap.mjs'],
  ['403', ''],
];
let c1ok = true;
for (const [input, want] of C1) {
  const lc = input.lastIndexOf(':');
  const tail = lc === -1 ? '' : input.slice(lc + 1);
  const got = lc === -1 ? (/^\d+(-\d+)?$/.test(input) ? '' : input) : (/^\d+(-\d+)?$/.test(tail) ? input.slice(0, lc) : input);
  const ok = got === want;
  if (!ok) c1ok = false;
  say(`  ${JSON.stringify(input)} -> ${JSON.stringify(got)}  want ${JSON.stringify(want)}  ${ok ? 'PASS' : 'FAIL'}`);
}
say(`  synthetics excluded from the corpus figures: 3 of 3 (none was read off the tree)`);
say();

const controlsOk = c2ok && c1ok;
say('VERDICTS');
say(`  P1  colon-bearing value cannot satisfy the tree check   ${P1 ? 'HIT' : 'REFUTED'}`);
say(`  P2  suppressed population covers the dead-sha sites     ${P2 ? 'HIT' : 'MISS'}`);
say(`  P3  defect narrows rather than kills                    ${P3 ? 'HIT' : 'ZERO (larger finding)'}`);
say(`  CONTROLS  C1 splitter=${c1ok ? 'PASS' : 'FAIL'}  C2 tree reader=${c2ok ? 'PASS' : 'FAIL'}  C3 key slice=OK`);
say();
say(controlsOk ? 'CONTROLS OK' : 'CONTROLS FAILED — every figure above is ungraded');
process.exit(controlsOk ? 0 : 1);
