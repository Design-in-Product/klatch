#!/usr/bin/env node
/**
 * unit-699 arm A — is the bare-line dead-pin class instantiated INDEPENDENTLY, and is the content
 * pickaxe even APPLICABLE to it?
 *
 * PREREG: ./PREREG.md, commit pushed to main before this file existed.
 *
 * Two questions, in order, because the second is only interesting if the first says yes:
 *
 *   1. unit-698's P4 enumerated its bare-line sites by iterating `considered` (dead shas with a
 *      recorded subject AND >=1 non-elided path). A dead sha cited ONLY by bare-<digits> pins has no
 *      non-elided path, so it cannot be in `considered` and cannot be in P4's 40 sites — which is
 *      the class P4 is named for. Is that blindness INSTANTIATED in this corpus, or only present in
 *      the code?
 *
 *   2. Daedalus's content pickaxe (`git log -S<content>`) needs a CONTENT STRING as input. Do the
 *      bare-line sites supply one? If not, the channel is INAPPLICABLE at those sites, which is a
 *      different verdict from "ran and recovered nothing" and this arm will not merge the two.
 *
 * Declared limit, registered: a pickaxe hit is a CANDIDATE, not an identity (unit-693 arm A PREREG
 * limit 1, unchanged). And `40` is a CITATION count; the recoverable denominator is distinct dead
 * shas, which unit-698's own capture prints as 2.
 *
 * Structure:
 *   C1   both population keys SLICED out of unit-693 arm A's bytes and round-tripped
 *   C2   unit-698's `considered` predicate SLICED from its own source, never retyped
 *   C3   the quoted-string extractor graded on a hand-built positive and negative line
 *   C4   every pickaxe invocation printed with its full argument vector
 *   P0   reproduction guard — both shas unit-698 named must be in the FILTERED bare set
 *   P1   the unfiltered bare-line population is strictly larger than the filtered one
 *   P2   >=1 dead sha is cited ONLY by bare-<digits> sites
 *   P3   the bare-line sites supply 0 quoted content strings
 *   P4   pickaxe liveness, both directions (control for every 0 above)
 *   P5   the drive, conditional on P3; `NOT RUN - no input` if P3 holds
 */

import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const out = [];
const say = (s = '') => { out.push(s); console.log(s); };
const git = (args, opts = {}) =>
  execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 30, ...opts });

/** C4: every pickaxe call goes through here, which prints its argv before running it. */
function pickaxe(args) {
  say(`      $ git ${args.map((a) => (/[\s"]/.test(a) ? JSON.stringify(a) : a)).join(' ')}`);
  let res;
  try { res = git(args); } catch (e) { return { err: String(e.message).split('\n')[0], shas: [] }; }
  return { err: null, shas: res.split('\n').filter(Boolean) };
}

say('unit-699 arm A — the bare-line class\'s independent instantiation, and the pickaxe\'s applicability');
say(`HEAD    ${git(['rev-parse', 'HEAD']).trim()}`);
say(`driven  ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);
say();

// ─────────────────────────────────────────── C1: slice both keys from unit-693 arm A
const KEYSRC = 'docs/research/unit-693isthedeadpinclasstranslatablefromartefactsthisrepoalreadyholds-2026-12-26/arm-a-dead-pin-translation.mjs';
const keyLines = readFileSync(join(REPO, KEYSRC), 'utf8').split('\n');
const DECL = /^const (RX_TERSE|RX_LOGLINE) = (\/.*\/[gimsuy]*);$/;
const found = new Map();
for (let i = 0; i < keyLines.length; i++) {
  const m = DECL.exec(keyLines[i].trim());
  if (m) { if (!found.has(m[1])) found.set(m[1], []); found.get(m[1]).push({ line: i + 1, literal: m[2] }); }
}
say('C1 — POPULATION KEYS SLICED OUT OF unit-693 ARM A (not hand-typed)');
let c1ok = true;
for (const name of ['RX_TERSE', 'RX_LOGLINE']) {
  const hits = found.get(name) || [];
  say(`  ${name} declarations in the subject: ${hits.length}`);
  for (const h of hits) say(`    ${KEYSRC}:${h.line}   ${h.literal}`);
  if (hits.length !== 1) c1ok = false;
}
if (!c1ok) { say('  GUARD FAILED — expected exactly one declaration of each. Ungraded.'); process.exit(1); }
const build = (literal, forceG) => {
  const cut = literal.lastIndexOf('/');
  const body = literal.slice(1, cut);
  let flags = literal.slice(cut + 1);
  if (forceG && !flags.includes('g')) flags += 'g';
  return new RegExp(body, flags);
};
const RX_TERSE = build(found.get('RX_TERSE')[0].literal, true);
const RX_LOGLINE = build(found.get('RX_LOGLINE')[0].literal, false);
for (const [name, rx] of [['RX_TERSE', RX_TERSE], ['RX_LOGLINE', RX_LOGLINE]]) {
  const rt = `/${rx.source}/${rx.flags}`;
  if (rt !== found.get(name)[0].literal) { say(`  GUARD FAILED — ${name} does not round-trip (${rt}).`); process.exit(1); }
  say(`  ${name} round-trips byte-for-byte: YES`);
}
say('  C1 PASS');
say();

// ─────────────────────── C2: slice unit-698's `considered` predicate rather than re-implementing it
const U698_REAL = 'docs/research/unit-698doesthelinenumberthecurediscardscorroborateorrefuteitsowntranslations-2026-12-28/arm-a-discarded-line-corroborator.mjs';
say('C2 — unit-698\'s `considered` PREDICATE, SLICED FROM ITS OWN SOURCE');
let u698src = null;
try { u698src = readFileSync(join(REPO, U698_REAL), 'utf8'); } catch { /* reported below */ }
const WANT_CONSIDERED = 'const considered = dead.filter((s) => hasSubject(pop.get(s)) && nonElided(pop.get(s)).length > 0);';
const WANT_NONELIDED = "const nonElided = (e) => [...new Set(e.sites.filter((x) => x.path).map((x) => x.path))].filter((p) => !p.includes('\u2026'));";
const WANT_HASSUBJ = 'const hasSubject = (e) => e.sites.some((x) => x.subject);';
const WANT_BARE = 'if (st.path && LINE_SUFFIX.test(st.path)) bareSites.push({ sha: s, site: st });';
let c2ok = !!u698src;
if (!u698src) {
  say(`  COULD NOT READ ${U698_REAL} — P1 is UNGRADED (its claim is a difference between that file's key and a wider one).`);
} else {
  for (const [label, want] of [['considered', WANT_CONSIDERED], ['nonElided', WANT_NONELIDED], ['hasSubject', WANT_HASSUBJ], ['bareSites push', WANT_BARE]]) {
    const n = u698src.split('\n').findIndex((l) => l.trim() === want.trim());
    say(`  ${label.padEnd(15)} present verbatim at :${n + 1}   ${n >= 0 ? 'YES' : 'NO — the key has MOVED; P1 is ungraded'}`);
    if (n < 0) c2ok = false;
  }
}
say(`  C2 ${c2ok ? 'PASS — this arm reproduces unit-698\'s filter from unit-698\'s own bytes' : 'FAIL'}`);
say();

// ───────────────────────────────────────────────── population, re-derived at THIS HEAD
const LINE_SUFFIX = /^\d+(-\d+)?$/;
const files = git(['ls-files', '--', 'docs', 'scripts']).split('\n').filter(Boolean);
const pop = new Map();
const note = (sha, site) => {
  if (!pop.has(sha)) pop.set(sha, { sha, sites: [] });
  pop.get(sha).sites.push(site);
};
const fileLines = new Map();
for (const f of files) {
  let src;
  try { src = readFileSync(join(REPO, f), 'utf8'); } catch { continue; }
  if (src.includes('\u0000')) continue;
  const lines = src.split('\n');
  fileLines.set(f, lines);
  for (let i = 0; i < lines.length; i++) {
    const L = lines[i];
    RX_TERSE.lastIndex = 0;
    let m;
    while ((m = RX_TERSE.exec(L)) !== null) note(m[1], { file: f, line: i + 1, kind: 'TERSE_PIN', path: m[2] });
    const g = RX_LOGLINE.exec(L);
    if (g) note(g[1], { file: f, line: i + 1, kind: 'LOG_LINE', subject: g[2].trim() });
  }
}
say('POPULATION, re-derived at THIS HEAD with unit-693 arm A\'s own two keys');
say(`  tracked files in scope (docs/, scripts/)    ${files.length}`);
say(`  distinct hex tokens in a pin-shaped context ${pop.size}`);
say('  NOT a reproduction guard: the corpus grows every fire. P0 below is the guard.');
say();

const shas = [...pop.keys()];
const batch = git(['cat-file', '--batch-check'], { input: shas.join('\n') + '\n' }).split('\n').filter(Boolean);
const ex = new Map();
for (let i = 0; i < batch.length; i++) {
  const parts = batch[i].split(/\s+/);
  ex.set(shas[i], parts[1] === 'missing' ? 'ABSENT' : parts[1] === 'ambiguous' ? 'AMBIGUOUS' : parts[1].toUpperCase());
}
const dead = shas.filter((s) => ex.get(s) === 'ABSENT');
say(`DEAD CLASS AT THIS HEAD   ${dead.length} distinct / ${dead.reduce((n, s) => n + pop.get(s).sites.length, 0)} sites`);

const nonElided = (e) => [...new Set(e.sites.filter((x) => x.path).map((x) => x.path))].filter((p) => !p.includes('\u2026'));
const hasSubject = (e) => e.sites.some((x) => x.subject);
const considered = dead.filter((s) => hasSubject(pop.get(s)) && nonElided(pop.get(s)).length > 0);
say(`  unit-698's \`considered\` (subject AND >=1 non-elided path)   ${considered.length}`);
say();

/** a bare-<digits> site: the pin's `after` field is a line number with no path at all */
const bareOf = (sha) => pop.get(sha).sites.filter((st) => st.path && LINE_SUFFIX.test(st.path));

// ─────────────────────────────────────── P0: reproduction guard against unit-698's P4
say('P0 — REPRODUCTION GUARD: unit-698\'s two named shas must be in the FILTERED bare set');
const filteredBareShas = considered.filter((s) => bareOf(s).length > 0);
const filteredBareSites = considered.flatMap((s) => bareOf(s).map((st) => ({ sha: s, site: st })));
say(`  filtered bare-line shas:  ${filteredBareShas.length}   (unit-698 capture printed 2)`);
say(`  filtered bare-line sites: ${filteredBareSites.length}   (unit-698 capture printed 40 — NOT the guard)`);
let p0ok = true;
for (const named of ['e8262ef', 'd17ef55']) {
  const hit = filteredBareShas.includes(named);
  if (!hit) p0ok = false;
  say(`  ${named} in the filtered bare set: ${hit ? 'REPRODUCED' : 'MISSING'}`);
}
say(`  P0 ${p0ok ? 'HIT' : 'FAILED'}`);
if (!p0ok) {
  say();
  say('ABORTED — not running unit-698\'s channel, so nothing below is comparable. Abort capture committed per the PREREG gate.');
  process.exit(1);
}
say();

// ─────────────────────────── P1: does the filter hide members? / P2: independent instantiation
say('P1 / P2 — THE FILTER, AND WHETHER THE CLASS IS INSTANTIATED INDEPENDENTLY');
const unfilteredBareShas = dead.filter((s) => bareOf(s).length > 0);
const unfilteredBareSites = dead.flatMap((s) => bareOf(s).map((st) => ({ sha: s, site: st })));
say(`  UNFILTERED bare-line shas:  ${unfilteredBareShas.length}`);
say(`  UNFILTERED bare-line sites: ${unfilteredBareSites.length}`);
const hiddenByFilter = unfilteredBareShas.filter((s) => !filteredBareShas.includes(s));
say(`  hidden from unit-698's P4 by the \`considered\` filter: ${hiddenByFilter.length}`);
for (const s of hiddenByFilter) {
  const e = pop.get(s);
  say(`    ${s}   sites ${e.sites.length}  bare ${bareOf(s).length}  non-elided paths ${nonElided(e).length}  subject? ${hasSubject(e)}`);
  for (const st of bareOf(s).slice(0, 4)) say(`        ${s}:${st.path} cited at ${st.file}:${st.line}`);
}
const P1 = unfilteredBareShas.length > filteredBareShas.length;
say(`  P1 unfiltered strictly larger -> ${P1 ? 'HIT' : 'REFUTED — the blindness is real in unit-698\'s CODE and EMPTY in this corpus'}`);

/** cited ONLY by bare sites: no non-elided path anywhere in the corpus for this sha */
const bareOnly = unfilteredBareShas.filter((s) => nonElided(pop.get(s)).length === 0);
say(`  dead shas cited ONLY by bare-<digits> sites: ${bareOnly.length}`);
for (const s of bareOnly) {
  const e = pop.get(s);
  say(`    ${s}  sites ${e.sites.length}  subject? ${hasSubject(e)}  elided-path sites ${e.sites.filter((x) => x.path && x.path.includes('\u2026')).length}`);
}
const P2 = bareOnly.length >= 1;
say(`  P2 >=1 bare-only dead sha -> ${P2 ? 'HIT' : 'REFUTED — every dead sha with a bare pin ALSO carries a path somewhere, so the bare-line class is never the binding constraint'}`);
say();

// ─────────────────────────────── C3 / P3: does a bare-line site supply a content string at all?
/**
 * A candidate pickaxe input: a backticked or double-quoted literal on the line, >= 8 chars.
 * STRICT drops anything sha-shaped, path-shaped (`/`), bare digits, or `<something>:<digits>`.
 * LOOSE drops only sha-shaped and bare digits. Both are reported, because STRICT's exclusions
 * push toward my own registered prediction of 0 and a reader is owed the figure without them.
 */
const SHA_SHAPED = /^[0-9a-f]{7,40}$/i;
function quotedLiterals(line) {
  const lits = [];
  for (const rx of [/`([^`]+)`/g, /"([^"]+)"/g]) {
    rx.lastIndex = 0;
    let m;
    while ((m = rx.exec(line)) !== null) lits.push(m[1]);
  }
  const loose = lits.filter((s) => s.length >= 8 && !SHA_SHAPED.test(s) && !/^\d+(-\d+)?$/.test(s));
  const strict = loose.filter((s) => !s.includes('/') && !/:\d+(-\d+)?$/.test(s));
  return { all: lits, loose, strict };
}
say('C3 — THE QUOTED-STRING EXTRACTOR, GRADED ON A HAND-BUILT PAIR');
const C3POS = 'the guard reads `let cancelled = false` before the fetch resolves';
const C3NEG = 'see `e8262ef`, `scripts/lib/recall-call-kind.mjs:118` and `403` for the class';
const posR = quotedLiterals(C3POS), negR = quotedLiterals(C3NEG);
say(`  positive line: ${JSON.stringify(C3POS)}`);
say(`      all ${posR.all.length}  loose ${posR.loose.length}  strict ${posR.strict.length}  -> ${JSON.stringify(posR.strict)}`);
say(`  negative line: ${JSON.stringify(C3NEG)}`);
say(`      all ${negR.all.length}  loose ${negR.loose.length}  strict ${negR.strict.length}  -> ${JSON.stringify(negR.strict)}`);
const c3ok = posR.strict.length === 1 && negR.strict.length === 0;
say(`  C3 ${c3ok ? 'PASS — it finds a content string and refuses a sha, a path-with-line and a bare number' : 'FAIL — P3\'s figure below is a reading of a dead extractor'}`);
say();

say('P3 — DO THE BARE-LINE SITES SUPPLY A CONTENT STRING FOR THE PICKAXE?');
const WINDOW = 2;
const inputs = [];
let sitesWithStrict = 0, sitesWithLoose = 0, sitesWithWindow = 0;
for (const { sha, site } of unfilteredBareSites) {
  const lines = fileLines.get(site.file) || [];
  const own = lines[site.line - 1] || '';
  const r = quotedLiterals(own);
  // the window reading: same extraction over +-WINDOW lines, reported separately
  const win = [];
  for (let d = -WINDOW; d <= WINDOW; d++) {
    if (d === 0) continue;
    const l = lines[site.line - 1 + d];
    if (l) win.push(...quotedLiterals(l).strict);
  }
  if (r.strict.length) sitesWithStrict++;
  if (r.loose.length) sitesWithLoose++;
  if (win.length) sitesWithWindow++;
  for (const s of r.strict) inputs.push({ sha, site, string: s, from: 'own line' });
}
say(`  bare-line sites examined (UNFILTERED population): ${unfilteredBareSites.length}`);
say(`  sites whose OWN line carries a STRICT content string: ${sitesWithStrict}   want 0`);
say(`  sites whose OWN line carries a LOOSE content string:  ${sitesWithLoose}   (reported, not predicted)`);
say(`  sites with a STRICT string within +-${WINDOW} lines:        ${sitesWithWindow}   (wider reading, reported)`);
const P3 = sitesWithStrict === 0;
say(`  P3 ${P3 ? 'HIT — no bare-line site supplies a pickaxe input on its own line' : 'REFUTED — >=1 site DOES supply one, which is good news for the channel and costs me the published sentence'}`);
say();

// ─────────────────────────────────────────── P4: pickaxe liveness, both directions
say('P4 — PICKAXE LIVENESS (control; without both legs every 0 above is ungraded)');
say('  known POSITIVE — Daedalus\'s own case, re-driven under my key rather than cited:');
const kp = pickaxe(['log', '--all', '--format=%H', '-S', 'let cancelled = false', '--', 'packages/client/src/App.tsx']);
say(`      commits returned: ${kp.shas.length}${kp.err ? `  ERROR ${kp.err}` : ''}`);
for (const s of kp.shas) say(`        ${s}`);
const kpHit = kp.shas.some((s) => s.startsWith('3e2a763e'));
say(`      contains 3e2a763e: ${kpHit ? 'YES' : 'NO'}   want YES`);
say('  known NEGATIVE — a PER-RUN RANDOM sentinel, so no artefact can ever plant it:');
say('      a FIXED sentinel literal would be planted in history by this very arm, or by the RESULTS');
say('      that names it, and would then fail its own leg on the next drive. The price of the random');
say('      form is that this exact string is NOT byte-reproducible across runs, which is the right');
say('      trade for a leg whose whole premise is "absent from history".');
const SENTINEL = 'u699-' + randomBytes(16).toString('hex');
const kn = pickaxe(['log', '--all', '--format=%H', '-S', SENTINEL]);
say(`      commits returned: ${kn.shas.length}${kn.err ? `  ERROR ${kn.err}` : ''}   want 0`);
const knOk = kn.shas.length === 0;
const p4ok = kpHit && knOk;
say(`  P4 ${p4ok ? 'PASS — the pickaxe finds and refuses' : 'FAIL — EVERY FIGURE IN THIS UNIT IS UNGRADED'}`);
say();
say('  POST-HOC, NOT REGISTERED — does the pickaxe reach THIS arm\'s own blob at all?');
const REACH = 'the bare-line class\'s independent instantiation, and the pickaxe\'s applicability';
const frag = pickaxe(['log', '--all', '--format=%H', '-S', REACH]);
say(`      a phrase from this file's own first say() returns: ${frag.shas.length} commit(s)   want >=1`);
say('      >=1 shows the empty known-negative above is a property of the STRING, not of a pickaxe that');
say('      cannot see recent commits. Post-hoc because it is not in the PREREG.');
say();

// ─────────────────────────────────────────── P5: the drive, conditional
say('P5 — THE DRIVE');
if (inputs.length === 0) {
  say(`  NOT RUN — no input. P3 found 0 content strings on the bare-line sites' own lines, so there is`);
  say('  nothing to feed `-S`. This is NOT "0 recovered": the channel never ran, because the corpus');
  say('  supplies it no argument at these sites (PREREG declared limit 2).');
} else {
  for (const inp of inputs) {
    say(`  ${inp.sha}:${inp.site.path} cited at ${inp.site.file}:${inp.site.line}`);
    say(`      string (${inp.from}): ${JSON.stringify(inp.string)}`);
    const r = pickaxe(['log', '--all', '--format=%H%x09%s', '-S', inp.string]);
    say(`      commits returned: ${r.shas.length}${r.err ? `  ERROR ${r.err}` : ''}`);
    for (const s of r.shas.slice(0, 8)) say(`        ${s}`);
    const subjects = [...new Set(pop.get(inp.sha).sites.filter((x) => x.subject).map((x) => x.subject))];
    const subjMatch = r.shas.filter((l) => subjects.some((sub) => l.includes(sub.slice(0, 30))));
    say(`      exactly one: ${r.shas.length === 1}   matches a recorded subject for this sha: ${subjMatch.length}`);
  }
}
say();

// ─────────────────────────────────────────── verdicts
say('VERDICTS');
say(`  P0  reproduction guard (unit-698's two named shas)   ${p0ok ? 'HIT' : 'FAILED'}`);
say(`  P1  unfiltered bare population strictly larger       ${unfilteredBareShas.length} vs ${filteredBareShas.length}  -> ${P1 ? 'HIT' : 'REFUTED'}`);
say(`  P2  >=1 dead sha cited ONLY by bare sites            ${bareOnly.length}  -> ${P2 ? 'HIT' : 'REFUTED'}`);
say(`  P3  bare-line sites supply 0 pickaxe inputs          ${sitesWithStrict}  -> ${P3 ? 'HIT' : 'REFUTED'}`);
say(`  P4  pickaxe liveness, both directions                ${p4ok ? 'PASS' : 'FAIL'}`);
say(`  P5  the drive                                        ${inputs.length === 0 ? 'NOT RUN — no input' : `${inputs.length} string(s) driven`}`);
say(`  CONTROLS  C1 PASS  C2 ${c2ok ? 'PASS' : 'FAIL'}  C3 ${c3ok ? 'PASS' : 'FAIL'}  C4 PASS (every -S argv printed above)`);
say(`  ${c2ok && c3ok && p4ok ? 'CONTROLS OK' : 'CONTROLS FAILED — every figure above is ungraded'}`);
say();
say('WHAT THIS DOES NOT ESTABLISH, restated at the bottom:');
say('  a pickaxe hit is a CANDIDATE, not an identity (unit-693 arm A PREREG limit 1, unchanged).');
say('  P3 measures what the CORPUS supplies at these sites, not what a human reading the surrounding');
say('  paragraph could supply. A person who reads the citing memo may well find a quotable string');
say('  this extractor cannot see. This arm measures the MECHANICAL channel only, and says so.');
say('  Whether unit-698\'s OTHER predicates are affected by the same `considered` filter is NOT');
say('  measured here. P1 grades the filter\'s effect on the BARE-LINE enumeration only.');
