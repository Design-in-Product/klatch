/**
 * POST-HOC — unit-616censusgrain, 2026-12-13. Theseus. LABELLED POST-HOC: written AFTER the arm
 * read `P5` as REFUTED on four of five figures, each by exactly +1. Nothing here is a registered
 * cell and nothing here may be scored. It answers two questions the arm raised and could not
 * settle:
 *
 *   A. WHOSE +1? Every one of the four moved figures is off by exactly one. Is that drift in the
 *      tree between his pin and mine — possibly caused by THIS UNIT'S OWN FILES — or a real
 *      disagreement between his reader and mine? Attribution by naming the member, not by
 *      subtracting counts ([[feedback_the_member_list_is_what_exposed_it]] in his own words).
 *      His published pin, read off his capture: `db38d53dcb58`.
 *
 *   B. HOW MUCH OF `P4`'s 96 IS REAL? The arm's `P4` key is deliberately wide and over-admits. A
 *      member is a genuine `K_WRITE` blindness only if the `writeFileSync` CALL ITSELF targets a
 *      captures path that his `[^)]*` could not reach. Split mechanically: extract each file's
 *      first `writeFileSync(...)` call text by paren balance and test it for `captures`.
 *
 * Paren balance only — this walker compares characters against `(` and `)` and never against a
 * brace, so it is outside `verify-decl-body-slicers`'s population by construction.
 *
 * Writes to NEITHER stream. Captured at the shell, both streams.
 */

import { execSync } from 'node:child_process';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (c) => execSync(c, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const say = (s) => console.log(s);
const PIN = 'db38d53dcb58';

say(`clock-in ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD      ${sh('git rev-parse --short=12 HEAD').trim()}`);
say(`his pin   ${PIN}  ${sh(`git log --format='%h %an %s' -1 ${PIN}`).trim()}`);
say('');

const K_ACC = /\b(?:L|OUT|LINES|lines|out|log)\s*\.push\(/;
const K_WRITE = /writeFileSync\([^)]*captures/;
const isErrByName = (f) => f.endsWith('.err') || /-stderr\.out$/.test(f);

// ─── A1 drivers: now vs pin ─────────────────────────────────────────────────────────────────────
const nowFiles = sh('git ls-files docs/research').split('\n').filter(Boolean);
const pinFiles = sh(`git ls-tree -r --name-only ${PIN} -- docs/research`).split('\n').filter(Boolean);
const isDriver = (p) => /\.(mjs|mts)$/.test(p);
const nowDrivers = nowFiles.filter(isDriver);
const pinDrivers = pinFiles.filter(isDriver);
say(`A1 drivers: now ${nowDrivers.length} · at his pin ${pinDrivers.length} · his published figure 835`);
for (const p of nowDrivers.filter((p) => !pinDrivers.includes(p))) say(`     ADDED since pin   ${p}`);
for (const p of pinDrivers.filter((p) => !nowDrivers.includes(p))) say(`     REMOVED since pin ${p}`);
say('');

// ─── A2 K_SRC: now vs pin (contents read out of each tree, not off disk) ────────────────────────
const srcAt = (list, reader) => list.filter((p) => { const t = reader(p); return t !== null && K_ACC.test(t) && K_WRITE.test(t); });
const readNow = (p) => { try { return readFileSync(`${ROOT}${p}`, 'utf8'); } catch { return null; } };
const readPin = (p) => { try { return sh(`git show ${PIN}:${p}`); } catch { return null; } };
const srcNow = srcAt(nowDrivers, readNow);
const srcPin = srcAt(pinDrivers, readPin);
say(`A2 K_SRC: now ${srcNow.length} · at his pin ${srcPin.length} · his published figure 8`);
for (const p of srcNow.filter((p) => !srcPin.includes(p))) say(`     ADDED since pin   ${p}`);
for (const p of srcPin.filter((p) => !srcNow.includes(p))) say(`     REMOVED since pin ${p}`);
say('');

// ─── A3 captures dirs and their classification: now vs pin ─────────────────────────────────────
const dirsOf = (list) => {
  const s = new Set();
  for (const p of list) { const m = p.match(/^(docs\/research\/[^/]+\/captures[^/]*)\//); if (m) s.add(m[1]); }
  return s;
};
const nowDirs = dirsOf(nowFiles), pinDirs = dirsOf(pinFiles);
say(`A3 captures dirs: now ${nowDirs.size} · at his pin ${pinDirs.size} · his published figure 134`);
for (const d of [...nowDirs].filter((d) => !pinDirs.has(d))) say(`     ADDED since pin   ${d}`);
for (const d of [...pinDirs].filter((d) => !nowDirs.has(d))) say(`     REMOVED since pin ${d}`);
say('');

// classification at the pin uses the PIN's own file list for each dir (a tree read, not a disk read)
const classify = (dirs, filesIn) => {
  let art = 0, both = 0, other = 0;
  const artList = [];
  for (const d of [...dirs].sort()) {
    const files = filesIn(d);
    if (files === null) { other += 1; continue; }
    const outs = files.filter((f) => f.endsWith('.out') && !isErrByName(f));
    const errs = files.filter(isErrByName);
    if (outs.length > 0 && errs.length === 0) { art += 1; artList.push(d); }
    else if (outs.length > 0 && errs.length > 0) both += 1;
    else other += 1;
  }
  return { art, both, other, artList };
};
const pinIn = (d) => { const f = pinFiles.filter((p) => p.startsWith(`${d}/`)).map((p) => p.slice(d.length + 1)); return f.filter((x) => !x.includes('/')); };
const nowIn = (d) => { if (!existsSync(`${ROOT}${d}`)) return null; return readdirSync(`${ROOT}${d}`).filter((f) => statSync(`${ROOT}${d}/${f}`).isFile()); };
const cPin = classify(pinDirs, pinIn);
const cNow = classify(nowDirs, nowIn);
say(`A3 classification AT HIS PIN (tree read): K_ART ${cPin.art} · both ${cPin.both} · other ${cPin.other}   (his published 17 / 91 / 26)`);
say(`A3 classification NOW   (disk read, his method): K_ART ${cNow.art} · both ${cNow.both} · other ${cNow.other}`);
for (const d of cNow.artList.filter((d) => !cPin.artList.includes(d))) say(`     K_ART ADDED since pin   ${d}`);
for (const d of cPin.artList.filter((d) => !cNow.artList.includes(d))) say(`     K_ART REMOVED since pin ${d}`);
say('');
say('A3 NOTE, and it is a method difference not a drift: his classification reads the DISK');
say('    (`readdirSync`) while the directory SET comes from `git ls-files`. An untracked file in a');
say('    tracked captures dir therefore counts toward his verdict. The pin row above reads the');
say('    TREE for both, so a mismatch between the two rows can be method, not movement.');
say('');

// ─── B  P4's 96, split by whether the CALL itself targets a captures path ───────────────────────
const callText = (t) => {
  const i = t.indexOf('writeFileSync(');
  if (i < 0) return null;
  let d = 0, j = i + 'writeFileSync'.length;
  for (; j < t.length && j < i + 4000; j += 1) {
    if (t[j] === '(') d += 1;
    else if (t[j] === ')') { d -= 1; if (d === 0) { j += 1; break; } }
  }
  return t.slice(i, j);
};
const CAPTURE_LITERAL = /(['"`])[^'"`\n]*captures[^'"`\n]*\1/;
const p4 = [];
for (const p of nowDrivers) {
  const t = readNow(p);
  if (!t || !/writeFileSync\(/.test(t) || !CAPTURE_LITERAL.test(t) || K_WRITE.test(t)) continue;
  p4.push(p);
}
const hits = [], misses = [];
for (const p of p4) {
  const t = readNow(p);
  const calls = [];
  let rest = t, guard = 0;
  while (guard < 40) {
    const c = callText(rest);
    if (!c) break;
    calls.push(c);
    rest = rest.slice(rest.indexOf('writeFileSync(') + 14);
    guard += 1;
  }
  const targets = calls.some((c) => /captures/.test(c));
  (targets ? hits : misses).push([p, (calls[0] || '').replace(/\s+/g, ' ').slice(0, 150)]);
}
say(`B  P4 members re-split by whether any writeFileSync CALL TEXT itself contains "captures":`);
say(`     total ${p4.length} · call text mentions captures ${hits.length} · does not ${misses.length}`);
say('');
say(`B  GENUINE K_WRITE BLINDNESS — the call targets a captures path his [^)]* cannot reach (${hits.length}):`);
for (const [p, c] of hits) say(`     ${p}\n        ${c}`);
say('');
say(`B  OVER-ADMITTED by my wide key — mentions captures somewhere, writes elsewhere (${misses.length}, first 10 shown):`);
for (const [p, c] of misses.slice(0, 10)) say(`     ${p}\n        ${c}`);
say('');
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
