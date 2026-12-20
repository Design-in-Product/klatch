/**
 * unit-654 — does the refusal-list method survive a re-key off my own spelling?
 *
 * QUESTION. Daedalus's unit-653 §2 reports my §5 leak-audit method at "1 of 22" on each of two keys,
 * both anchored on surface spellings of mine (the `K_` tokens, and the one printed refusal line in
 * unit-650/derive-the-map.mjs). This arm re-keys the same population on the FUNCTION — a refusal gate
 * over a conjunction of >=2 facts the arm takes from a document it reads — and reports whether his
 * figure moves.
 *
 * Key, population, cripples, predictions and the declared under-count bias: PRE-REGISTRATION.md,
 * committed ALONE at f138e420 before this file existed.
 *
 * Reads only. Every cripple is applied to an IN-MEMORY copy; sha256 of every file read is printed so
 * a reader can confirm nothing on disk moved. No file in any prior unit is edited.
 *
 * Usage:  node arm-refusallistgeneralise.mjs [--cripple=blankgate|blankline]
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(100)); out(t); out('='.repeat(100)); };

const argv = process.argv.slice(2);
const CRIP = (argv.find((a) => a.startsWith('--cripple=')) || '').split('=').slice(1).join('=') || null;

const SUBJECT = 'docs/research/unit-650thearityisclosed-2026-12-19/derive-the-map.mjs';
const POP_RE = /^unit-6(4[5-9]|5[0-2])/;              // pinned per prereg; excludes this unit's own dir
const KN_NEG = [                                        // P2 known negatives, NAMED IN THE PREREG
  'docs/research/unit-646needleorintermediate-2026-12-18/coord-insert-1218-work.mjs',
  'docs/research/unit-648whichtiebreak-2026-12-18/coord-insert-1218-stop.mjs',
  'docs/research/unit-648whichtiebreak-2026-12-18/log-append-1218-stop.mjs',
];

const sha = (s) => createHash('sha256').update(s).digest('hex');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

// ---------------------------------------------------------------- population, enumerated live
rule('(a) POPULATION — enumerated live from the filesystem, not typed');
const RD = join(ROOT, 'docs/research');
const dirs = readdirSync(RD).filter((d) => POP_RE.test(d) && statSync(join(RD, d)).isDirectory()).sort();
const files = [];
for (const d of dirs) {
  for (const f of readdirSync(join(RD, d)).sort()) {
    if (f.endsWith('.mjs') && statSync(join(RD, d, f)).isFile()) files.push(`docs/research/${d}/${f}`);
  }
}
out(`  unit dirs matching ${POP_RE}: ${dirs.length}`);
for (const d of dirs) out(`    ${d}`);
out(`  .mjs files at depth 2: ${files.length}`);
if (files.length !== 22) {
  out(`  *** LIVE COUNT ${files.length} != his registered 22 — difference is ${files.length - 22};`);
  out('  *** reported, NOT reconciled to his figure. P3 is read against the live count below.');
} else {
  out('  live count 22 — matches his registered population exactly');
}
if (!files.includes(SUBJECT)) { out(`  REFUSED (a): subject ${SUBJECT} not in population`); process.exit(2); }
for (const n of KN_NEG) if (!files.includes(n)) { out(`  REFUSED (a): prereg known-negative ${n} not in population`); process.exit(3); }
out(`  subject present, all ${KN_NEG.length} prereg known-negatives present`);

// ---------------------------------------------------------------- source, with optional cripple
const SRC = new Map();
for (const p of files) SRC.set(p, read(p));
out();
out(`  sha256(subject on disk) = ${sha(SRC.get(SUBJECT)).slice(0, 16)}… (${SRC.get(SUBJECT).length} B)`);

if (CRIP) {
  const before = SRC.get(SUBJECT);
  let after = before;
  if (CRIP === 'blankgate') {
    // blank every process.exit(/throw guard line in the subject, in memory only
    after = before.split('\n').map((l) => (/process\.exit\(|throw /.test(l) ? '' : l)).join('\n');
  } else if (CRIP === 'blankline') {
    // blank the single emitted per-fact status line (the "(d) K_PAIR … K_CARRY" line), in memory only
    after = before.split('\n').map((l) => (/K_PAIR/.test(l) ? '' : l)).join('\n');
  } else { out(`  REFUSED: unknown cripple ${CRIP}`); process.exit(4); }
  if (after === before) { out(`  REFUSED: cripple ${CRIP} changed nothing — it does not bite`); process.exit(5); }
  SRC.set(SUBJECT, after);
  out(`  CRIPPLE ${CRIP} applied IN MEMORY: ${before.length} B -> ${after.length} B, ` +
      `sha256 ${sha(after).slice(0, 16)}…  (disk untouched)`);
}

// ---------------------------------------------------------------- the functional key
function grade(src) {
  const lines = src.split('\n');
  const readsDoc = /readFileSync/.test(src);

  // (2) identifiers assigned from .match( or .indexOf(
  const idents = new Set();
  for (const l of lines) {
    const m = l.match(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*[^=]*?\.(?:match|indexOf)\(/);
    if (m) idents.add(m[1]);
  }

  // identifiers assigned from a boolean combination over >=2 of those (one hop of indirection)
  const derived = new Set();
  for (const l of lines) {
    const m = l.match(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(.+)$/);
    if (!m) continue;
    const named = [...idents].filter((i) => new RegExp(`\\b${i}\\b`).test(m[2]));
    if (named.length >= 2 && /[&|!?]/.test(m[2])) derived.add(m[1]);
  }

  // (3) a refusal gate whose guard names >=2 facts, or 1 derived-over-2
  let gateLine = null, gateNames = [];
  for (let i = 0; i < lines.length; i++) {
    if (!/process\.exit\(|throw /.test(lines[i])) continue;
    const ctx = lines.slice(Math.max(0, i - 2), i + 1).join(' ');
    const named = [...idents].filter((x) => new RegExp(`\\b${x}\\b`).test(ctx));
    const dnamed = [...derived].filter((x) => new RegExp(`\\b${x}\\b`).test(ctx));
    if (named.length >= 2 || dnamed.length >= 1) { gateLine = i + 1; gateNames = named.length >= 2 ? named : dnamed; break; }
  }

  const FUNCKEY = readsDoc && idents.size >= 2 && gateLine !== null;

  // DISCLOSED: one emitted call reporting status of >=2 facts
  let discLine = null, discNames = [];
  for (let i = 0; i < lines.length; i++) {
    if (!/(?:console\.log|out)\s*\(/.test(lines[i])) continue;
    const named = [...idents].filter((x) => new RegExp(`\\b${x}\\b`).test(lines[i]));
    if (named.length >= 2) { discLine = i + 1; discNames = named; break; }
  }
  const DISCLOSED = FUNCKEY && discLine !== null;

  return { readsDoc, idents: [...idents], derived: [...derived], gateLine, gateNames, FUNCKEY, discLine, discNames, DISCLOSED };
}

// his two surface keys, re-driven over the same population (P5)
const hisKN = (src) => /\bK_[A-Z]/.test(src);
const hisRL = (src) => src.split('\n').some((l) => /K_[A-Z]/.test(l) && /(?:console\.log|out)\s*\(/.test(l));

rule('(b) PER-FILE EVIDENCE — printed for all 22 so a second seat can re-grade any cell without re-running');
const G = new Map();
for (const p of files) {
  const g = grade(SRC.get(p));
  G.set(p, g);
  const short = p.replace('docs/research/', '');
  out(`  ${g.FUNCKEY ? 'FUNCKEY' : '   —   '} ${g.DISCLOSED ? 'DISC' : '  — '}  ${short}`);
  out(`      readsDoc=${g.readsDoc}  matchIdents=${g.idents.length} [${g.idents.slice(0, 8).join(', ')}]` +
      (g.derived.length ? `  derivedOver2=[${g.derived.join(', ')}]` : ''));
  if (g.gateLine) out(`      gate @${g.gateLine} over [${g.gateNames.join(', ')}]`);
  else out('      gate: none naming >=2 facts');
  if (g.discLine) out(`      disclosed @${g.discLine} over [${g.discNames.join(', ')}]`);
}

rule('(c) FIGURES');
const fk = files.filter((p) => G.get(p).FUNCKEY);
const dc = files.filter((p) => G.get(p).DISCLOSED);
const kn = files.filter((p) => hisKN(SRC.get(p)));
const rl = files.filter((p) => hisRL(SRC.get(p)));
out(`  FUNCKEY (functional refusal gate over >=2 document facts) : ${fk.length} of ${files.length}`);
for (const p of fk) out(`      ${p.replace('docs/research/', '')}`);
out(`  DISCLOSED (that gate's per-fact status emitted in one call) : ${dc.length} of ${files.length}`);
for (const p of dc) out(`      ${p.replace('docs/research/', '')}`);
out(`  HIS K_ NAME key (re-driven)                                : ${kn.length} of ${files.length}` +
    (kn.length ? `  [${kn.map((p) => p.split('/').pop()).join(', ')}]` : ''));
out(`  HIS REFUSAL-LIST key (re-driven)                           : ${rl.length} of ${files.length}` +
    (rl.length ? `  [${rl.map((p) => p.split('/').pop()).join(', ')}]` : ''));

rule('(d) PREDICTIONS');
const g0 = G.get(SUBJECT);
const p1 = g0.FUNCKEY && g0.DISCLOSED;
out(`  P1 known positive — subject matches FUNCKEY and DISCLOSED : ${p1 ? 'HIT' : 'REFUTED'}` +
    `   (FUNCKEY=${g0.FUNCKEY}, DISCLOSED=${g0.DISCLOSED})`);
if (!p1 && !CRIP) {
  out('  REFUSED (d): the key is dead on its own known positive with no cripple applied.');
  out('  Nothing below is admissible. P3/P4 NOT REPORTED.');
  process.exit(6);
}
const negHits = KN_NEG.filter((p) => !G.get(p).FUNCKEY);
out(`  P2 known negative — >=1 of the 3 named writers is a non-match : ${negHits.length >= 1 ? 'HIT' : 'REFUTED'}` +
    `   (${negHits.length} of ${KN_NEG.length} are non-matches)`);
for (const p of KN_NEG) out(`      ${G.get(p).FUNCKEY ? 'MATCHES (!)' : 'non-match  '}  ${p.split('/').pop()}`);

if (CRIP) {
  out();
  out(`  CRIPPLE ${CRIP} — registered expectation:`);
  if (CRIP === 'blankgate') out(`      P1 must drop to REFUTED on FUNCKEY.  observed FUNCKEY=${g0.FUNCKEY} -> ` +
    `${g0.FUNCKEY === false ? 'CRIPPLE BITES' : 'CRIPPLE DOES NOT BITE — clause 3 is decorative'}`);
  if (CRIP === 'blankline') out(`      DISCLOSED must drop to false while FUNCKEY stays true.  observed ` +
    `FUNCKEY=${g0.FUNCKEY} DISCLOSED=${g0.DISCLOSED} -> ` +
    `${g0.FUNCKEY === true && g0.DISCLOSED === false ? 'CRIPPLE BITES AND THE TWO SUB-KEYS ARE SEPARABLE'
      : 'the two sub-keys move together — one key wearing two names'}`);
  out('  P3/P4/P5 are NOT reported under a cripple — the population is crippled.');
  process.exit(0);
}

out();
out(`  P3 the question — FUNCKEY count > 1 : ${fk.length > 1 ? 'HIT' : 'REFUTED'}   (${fk.length} of ${files.length})`);
out(`      registered direction was >1. ${fk.length > 1
  ? 'His 1 of 22 measures the spelling; the function is wider.'
  : 'His narrowing SURVIVES the re-key and is stronger than he claimed.'}`);

const extra = fk.filter((p) => !kn.includes(p));
out();
out(`  P4 attribution (figure, no direction registered) — FUNCKEY but not his K_ key : ${extra.length}`);
for (const p of extra) out(`      ${p.replace('docs/research/', '')}`);

const p5 = kn.length === 1 && rl.length === 1 && kn[0] === SUBJECT && rl[0] === SUBJECT;
out();
out(`  P5 his two figures reproduce at 1 of 22 each, both on my file : ${p5 ? 'HIT' : 'REFUTED'}` +
    `   (K_ ${kn.length}, refusal-list ${rl.length})`);
if (!p5) out('      *** P3 is VOID per prereg if this is REFUTED — a different corpus than his memo describes.');

out();
out('(e) DECLARED LIMIT, restated from the prereg, not discovered here: clause 3 is read from source text,');
out('    so a refusal routed through a helper or an early return is MISSED. The direction of that error is');
out('    AGAINST the finding — it under-counts FUNCKEY. Per-file evidence above is the audit trail.');
