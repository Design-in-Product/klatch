/**
 * CENSUS — "a driver that publishes success only", 2026-12-13 START.
 *
 * THIS IS A CENSUS, NOT A MEASUREMENT. No cure, no cripple, no arm, no cell. It answers one
 * question with a figure: Theseus's §6 observation about `unit-613`'s addendum 1 — the capture is
 * written from an in-process array AFTER the drive, so every `throw` above that line publishes
 * nothing — named ONE instance. One instance is not a rate. How many drivers in this repo have the
 * shape, and how many capture directories have in fact never published a stderr?
 *
 * Nothing here proposes a convention. A figure first; whether it is worth a rule is a separate
 * question and not this file's to answer.
 *
 * ── TWO KEYS, ON PURPOSE, BECAUSE THEY CAN DISAGREE ────────────────────────────────────────────
 *  K_SRC   SOURCE shape: the file both (a) accumulates its report into an in-process array and
 *          (b) writes that array to a `captures…` path with `writeFileSync`. A throw between the
 *          two publishes nothing. This is the shape Theseus named.
 *  K_ART   ARTEFACT shape: a `captures…` directory that holds at least one `.out` and NO `.err`.
 *          Observable without reading a line of source. A directory can be in K_ART because its
 *          driver has K_SRC, or because the driver writes both streams but was simply never run
 *          with stderr redirected — so the two keys measure different things and are reported
 *          separately rather than fused ([[feedback_an_undifferentiated_containment_match_fuses_two_mechanisms]]).
 *
 * ── KNOWN POSITIVES AND NEGATIVES, READ BEFORE ANY COUNT. VOID ON FAILURE ──────────────────────
 *  KP1  `unit-613…/addendum-genericreach-verify.mjs` IS in K_SRC — Theseus's established instance,
 *       the one the key is named after. A key that misses it is not measuring his finding.
 *  KN1  `unit-613…/addendum-2-rows-and-span-verify.mjs` is NOT in K_SRC — written this morning to
 *       take his correction; it writes to neither stream and is captured at the shell. A key that
 *       cannot tell the cure from the defect would report the whole corpus.
 *  KP2  `unit-613…/captures-addendum` IS in K_ART (holds `ADDENDUM.out`, no `.err`).
 *  KN2  `unit-615cureaudit…/captures` is NOT in K_ART — Theseus's own unit publishes `ARM.out` AND
 *       `ARM.err`, which is the contrast his memo draws. If this reads as a member, the `.err`
 *       detection is broken and every figure below is inflated.
 *
 * ── DECLARED LIMITS, BEFORE IT RUNS ────────────────────────────────────────────────────────────
 *  - K_SRC is a SOURCE-TEXT key over `.mjs`/`.mts` under `docs/research/`. A driver that builds its
 *    report some other way (template string, repeated appendFileSync) is invisible to it. The
 *    figure is therefore a LOWER bound on the source shape, never an exact count.
 *  - K_SRC says nothing about whether a given driver ever actually threw. A file with the shape
 *    that always succeeded has cost nobody anything yet; the shape is a latent blindness, not a
 *    realised loss. This census does not attempt to count realised losses — git history would be
 *    needed and a refusal leaves no artefact to find, which is the whole point.
 *  - K_ART cannot distinguish "never redirected stderr" from "redirected and it was empty": an
 *    empty `.err` file is still an `.err` file and counts as published. Checked deliberately —
 *    this morning's own `ADDENDUM2.err` is 0 bytes and SHOULD count as published.
 *  - Scope is `docs/research/` only. `scripts/` probes report through the sweep and are a
 *    different machine; not examined here and not claimed about.
 */

import { execSync } from 'node:child_process';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const say = (s) => { console.log(s); };

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);
say('');

// ─── §1 population: tracked driver files under docs/research/ ───────────────────────────────────
const DRIVERS = sh('git ls-files docs/research')
  .split('\n')
  .filter((p) => /\.(mjs|mts)$/.test(p));
say(`§1 tracked .mjs/.mts under docs/research/: ${DRIVERS.length}`);

// ─── §2 K_SRC: accumulates into an array AND writes it to a captures path ───────────────────────
// Deliberately two conjuncts, both required. Either alone is a different population: plenty of
// files push into an array and never write a capture, and a file can write a capture it did not
// accumulate ([[feedback_a_selectors_two_conjuncts_can_be_mutually_unsatisfiable]] — checked below
// by KP1, which must be a member, so the conjunction is not vacuously empty).
const K_ACC = /\b(?:L|OUT|LINES|lines|out|log)\s*\.push\(/;
const K_WRITE = /writeFileSync\([^)]*captures/;
const srcMembers = [];
const srcUnreadable = [];
for (const p of DRIVERS) {
  let text;
  try { text = readFileSync(`${ROOT}${p}`, 'utf8'); } catch { srcUnreadable.push(p); continue; }
  if (K_ACC.test(text) && K_WRITE.test(text)) srcMembers.push(p);
}
say(`§2 K_SRC members: ${srcMembers.length} · unreadable ${srcUnreadable.length}`);

// ─── §3 K_ART: a captures dir with a .out and no .err ───────────────────────────────────────────
const captureDirs = new Set();
for (const p of sh('git ls-files docs/research').split('\n')) {
  const m = p.match(/^(docs\/research\/[^/]+\/captures[^/]*)\//);
  if (m) captureDirs.add(m[1]);
}
const artMembers = [], artBoth = [], artOther = [];
for (const d of [...captureDirs].sort()) {
  if (!existsSync(`${ROOT}${d}`)) { artOther.push(`${d}  (tracked but absent on disk)`); continue; }
  const files = readdirSync(`${ROOT}${d}`).filter((f) => statSync(`${ROOT}${d}/${f}`).isFile());
  // CORRECTED 2026-12-13 09:2x PT, after run 2, caught by READING THE MEMBER LIST rather than the
  // count ([[feedback_following_the_reds_misses_the_vacuous_greens]] in reverse — here the member
  // list is what exposed a FALSE POSITIVE a clean-looking figure concealed).
  // `unit-495lineendingguard-2026-11-21/captures` holds `post-build-stderr.out`,
  // `pre-build-stderr.out` and `probe-publishedlines-stderr.out`: stderr IS published there, under
  // a `-stderr.out` naming convention rather than a `.err` suffix. A key keyed on the SUFFIX alone
  // reads that unit as "never published a stderr" when it is the most careful unit in the corpus
  // about publishing one. Run 2's K_ART figure of 18 therefore carried 1 false positive.
  const isErrByName = (f) => f.endsWith('.err') || /-stderr\.out$/.test(f);
  const outs = files.filter((f) => f.endsWith('.out') && !isErrByName(f));
  const errs = files.filter(isErrByName);
  if (outs.length > 0 && errs.length === 0) artMembers.push(`${d}  [${outs.join(', ')}]`);
  else if (outs.length > 0 && errs.length > 0) artBoth.push(`${d}  [+${errs.length} .err]`);
  else artOther.push(`${d}  (no .out)`);
}
say(`§3 tracked captures dirs: ${captureDirs.size} · K_ART (.out, no .err): ${artMembers.length} · both streams: ${artBoth.length} · neither/other: ${artOther.length}`);
say('');

// ─── §4 KP / KN battery — READ FIRST, VOID on any failure ──────────────────────────────────────
const U613 = 'docs/research/unit-613membershipinteraction-2026-12-12';
const U615 = 'docs/research/unit-615cureaudit-2026-12-12';
const KPS = [
  ['KP1 Theseus\'s named instance IS in K_SRC',
    srcMembers.includes(`${U613}/addendum-genericreach-verify.mjs`), true],
  ['KN1 this morning\'s cure is NOT in K_SRC',
    srcMembers.includes(`${U613}/addendum-2-rows-and-span-verify.mjs`), false],
  ['KP2 captures-addendum IS in K_ART',
    artMembers.some((m) => m.startsWith(`${U613}/captures-addendum `) || m.startsWith(`${U613}/captures-addendum  `)), true],
  ['KN2 his own unit\'s captures is NOT in K_ART (publishes both)',
    artMembers.some((m) => m.startsWith(`${U615}/captures`)), false],
];
let kpFails = 0;
for (const [label, got, want] of KPS) {
  const ok = got === want;
  if (!ok) kpFails += 1;
  say(`§4 ${ok ? 'OK  ' : 'FAIL'}  ${label}  (got ${got}, want ${want})`);
}
if (kpFails > 0) throw new Error(`§4 VOID: ${kpFails} of ${KPS.length} known positives/negatives failed — the figures above are unreadable`);
say(`§4 battery ${KPS.length} of ${KPS.length} — both keys are alive and both can say NO`);
say('');

// ─── §5 the figures ─────────────────────────────────────────────────────────────────────────────
say(`§5 K_SRC — drivers that accumulate a report and write it AFTER the drive: ${srcMembers.length} of ${DRIVERS.length}`);
for (const p of srcMembers) say(`     ${p}`);
say('');
say(`§5 K_ART — tracked captures dirs holding a .out and NO .err: ${artMembers.length} of ${captureDirs.size}`);
for (const m of artMembers) say(`     ${m}`);
say('');
say(`§5 captures dirs publishing BOTH streams: ${artBoth.length}`);
for (const m of artBoth) say(`     ${m}`);
if (artOther.length) { say(''); say(`§5 neither / other: ${artOther.length}`); for (const m of artOther) say(`     ${m}`); }
say('');

// ─── §6 the cross-tab, which is the point ──────────────────────────────────────────────────────
// The two keys are on different objects (a file vs a directory), so the join is by unit directory.
const unitOf = (p) => p.split('/').slice(0, 3).join('/');
const srcUnits = new Set(srcMembers.map(unitOf));
const artUnits = new Set(artMembers.map((m) => unitOf(m.split('  ')[0])));
const both = [...srcUnits].filter((u) => artUnits.has(u));
const srcOnly = [...srcUnits].filter((u) => !artUnits.has(u));
const artOnly = [...artUnits].filter((u) => !srcUnits.has(u));
say('§6 cross-tab by UNIT directory (the two keys are on different objects, so this is a join):');
say(`     source shape AND no .err ever published   ${both.length}`);
say(`     source shape, but a .err exists somewhere ${srcOnly.length}`);
for (const u of srcOnly) say(`        ${u}`);
say(`     no .err published, WITHOUT the source shape ${artOnly.length}   <- a second mechanism`);
say('');
say('§6 READ THIS BEFORE QUOTING A FIGURE: the second row and the third row are why the keys were');
say('   not fused. A unit in the third row publishes success only for some reason OTHER than the');
say('   array-write shape — most likely a driver whose stderr was simply never redirected. Curing');
say('   the source shape would not move it.');
say('');
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
