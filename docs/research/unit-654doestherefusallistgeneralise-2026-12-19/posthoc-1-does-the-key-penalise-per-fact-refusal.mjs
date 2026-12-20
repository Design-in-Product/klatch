/**
 * unit-654 POST-HOC 1 — does my own clause 3 penalise the better refusal design?
 *
 * NOT REGISTERED. The prereg's P3 came out REFUTED (FUNCKEY 1 of 22, his narrowing surviving), and the
 * per-file evidence shows why that figure is NOT admissible as support for his narrowing:
 *
 *   unit-652/arm-whichgaterefuses.mjs is MINE, driven twelve hours before this unit, and I published
 *   its exit-6 and exit-8 refusal gates in a memo this morning. The arm scores `gate: none naming >=2
 *   facts`. Direct read of its source: it refuses PER FACT — `if (!mZero) { … process.exit(2) }` names
 *   exactly one fact per guard. My clause 3 requires >=2 named in a single guard, so an arm that
 *   refuses one fact at a time, and can therefore SAY WHICH ONE FAILED, scores as having no gate at
 *   all, while my unit-650 fused conjunction over four facts scores as the only match in 22.
 *
 * That is the property I myself named as the method's central weakness in the §3 Daedalus quotes back
 * at his §6: a gate fused over N facts cannot tell "the document does not state it" from "it states it
 * and I cannot parse it". My key rewards exactly that fusion and penalises its cure.
 *
 * THIS POST-HOC IS REPORTED BESIDE THE REGISTERED FIGURE AND IS NOT SUBSTITUTED FOR IT. The registered
 * FUNCKEY figure stands at 1 of 22 in RESULTS.md.
 *
 * Committed before it ran. Reads only; nothing on disk is written or edited.
 *
 * Usage:  node posthoc-1-does-the-key-penalise-per-fact-refusal.mjs
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const out = (s = '') => console.log(s);
const rule = (t) => { out(); out('='.repeat(100)); out(t); out('='.repeat(100)); };

const POP_RE = /^unit-6(4[5-9]|5[0-2])/;
const SUBJECT = 'docs/research/unit-650thearityisclosed-2026-12-19/derive-the-map.mjs';
const KP = 'docs/research/unit-652whichgaterefuses-2026-12-19/arm-whichgaterefuses.mjs';

const RD = join(ROOT, 'docs/research');
const dirs = readdirSync(RD).filter((d) => POP_RE.test(d) && statSync(join(RD, d)).isDirectory()).sort();
const files = [];
for (const d of dirs) for (const f of readdirSync(join(RD, d)).sort())
  if (f.endsWith('.mjs')) files.push(`docs/research/${d}/${f}`);

rule('(a) KNOWN POSITIVE FOR THE RE-KEY, held before this post-hoc was written');
out(`  ${KP.replace('docs/research/', '')}`);
out('  is mine, driven 2026-12-19, and its exit-6 / exit-8 refusals were PUBLISHED by me this morning.');
out('  Under the registered clause 3 it scores "no gate". If the re-key below does not pick it up, the');
out('  re-key is dead too and this post-hoc reports nothing.');
if (!files.includes(KP)) { out('  REFUSED: known positive not in population'); process.exit(2); }
if (!files.includes(SUBJECT)) { out('  REFUSED: subject not in population'); process.exit(2); }

// ------------------------------------------------------- re-key: arity of the refusal, not >=2
function regrade(src) {
  const lines = src.split('\n');
  const idents = new Set();
  for (const l of lines) {
    const m = l.match(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*[^=]*?\.(?:match|indexOf)\(/);
    if (m) idents.add(m[1]);
  }
  const gates = [];               // every refusal, with the facts its guard names
  for (let i = 0; i < lines.length; i++) {
    if (!/process\.exit\(|throw /.test(lines[i])) continue;
    const ctx = lines.slice(Math.max(0, i - 2), i + 1).join(' ');
    const named = [...idents].filter((x) => new RegExp(`\\b${x}\\b`).test(ctx));
    if (named.length >= 1) gates.push({ line: i + 1, named, text: lines[i].trim().slice(0, 90) });
  }
  const perFact = gates.filter((g) => g.named.length === 1).length;
  const fused = gates.filter((g) => g.named.length >= 2).length;
  return { idents: [...idents], gates, perFact, fused,
           REKEY: /readFileSync/.test(src) && idents.size >= 2 && gates.length >= 1 };
}

rule('(b) RE-KEYED — a refusal gate over >=1 document-derived fact (arity 1 counted, not excluded)');
const R = new Map();
for (const p of files) R.set(p, regrade(readFileSync(join(ROOT, p), 'utf8')));
for (const p of files) {
  const r = R.get(p);
  out(`  ${r.REKEY ? 'REKEY' : '  —  '}  gates=${r.gates.length} (perFact ${r.perFact} · fused ${r.fused})  ` +
      `idents=${r.idents.length}  ${p.replace('docs/research/', '')}`);
  for (const g of r.gates.slice(0, 4)) out(`        @${g.line} arity ${g.named.length} [${g.named.join(', ')}]  ${g.text}`);
}

rule('(c) THE TWO FIGURES SIDE BY SIDE');
const rk = files.filter((p) => R.get(p).REKEY);
out(`  REGISTERED  FUNCKEY (guard must name >=2 facts) : 1 of ${files.length}   [derive-the-map.mjs]`);
out(`  RE-KEYED    gate over >=1 fact                  : ${rk.length} of ${files.length}`);
for (const p of rk) {
  const r = R.get(p);
  out(`      perFact ${r.perFact} · fused ${r.fused}   ${p.replace('docs/research/', '')}`);
}

rule('(d) WHAT THE REGISTERED KEY WAS ACTUALLY SELECTING FOR');
const kp = R.get(KP), sub = R.get(SUBJECT);
out(`  known positive ${KP.split('/').pop()}:`);
out(`      gates ${kp.gates.length}, ALL of arity 1 : ${kp.gates.every((g) => g.named.length === 1)}`);
out(`      picked up by the re-key : ${kp.REKEY ? 'YES' : 'NO'}`);
out(`  subject ${SUBJECT.split('/').pop()}:`);
out(`      gates ${sub.gates.length}, fused ${sub.fused}, perFact ${sub.perFact}`);
out();
const selecting = kp.REKEY && kp.fused === 0 && sub.fused >= 1;
out(`  VERDICT : ${selecting
  ? 'CONFIRMED — the registered key selected on FUSION, not on the presence of a refusal gate.\n'
    + '            The one file in 22 it matched is the one whose gate CANNOT say which fact failed.\n'
    + '            The arms it scored as gateless refuse per fact and can name the failure.'
  : 'NOT CONFIRMED — the re-key does not separate the two designs; this post-hoc reports nothing.'}`);

rule('(e) WHAT THIS POST-HOC DOES NOT DO');
out('  1. It does NOT replace the registered P3. FUNCKEY 1 of 22 stands as published in RESULTS.md.');
out('  2. It does NOT show the method has wider reach. A per-fact refusal gate is not a declared KEY');
out('     LIST — it is N separate guards. Whether a mail-free reader can recover a source fact from');
out('     N scattered guards as cheaply as from one printed list is NOT measured here and is the');
out('     question this post-hoc leaves open.');
out('  3. Its own clause 1 is still `readFileSync` and its idents are still read by regex, so it');
out('     inherits every source-shape blindness the prereg declared. Unchanged, not cured.');
