/**
 * THE OPERAND-LEVEL ZERO-ASSERTION KEY — side-effect-free, importable, graded elsewhere.
 *
 * Every declaration below the imports is SLICED VERBATIM from
 * `docs/research/unit-643theassertionsidehop-2026-12-18/posthoc-1-the-operand-not-the-line.mjs`
 * by `docs/research/../unit-645theexportedkey-2026-12-18/extract-the-key.mjs`.
 * DO NOT EDIT BY HAND. `unit-645/arm-is-the-export-the-same-key.mjs` re-slices both files and
 * reddens on any byte of difference.
 *
 * WHAT THIS KEY DOES. Given a source line and an identifier, `assertsZeroOf` answers: is THIS NAME
 * the thing asserted to be zero on this line — as the left operand of `=== 0` / `== 0`, as
 * `.length === 0`, as `!n.length`, or as the subject of `must (be|return|NOT)` / `absent` within
 * its own clause. It exists because a LINE-CONTAINMENT key cannot tell *the zero-assertion is about
 * this name* from *this name sits on a line asserting zero about something else* — a conjunctive
 * gate line fuses the two. `derivedNames` walks single-line `const|let|var` bindings to a depth cap
 * so the assertion may be found on a variable derived from the needle; `classifyAt` composes the two
 * and returns `ABSENCE-CONTROL` (something asserts the name zero) or `NEGATIVE-CASE` (nothing does).
 *
 * TWO VALUES, AND THE THIRD IT CANNOT RETURN — read this before quoting any figure from it.
 * A row whose value is an ADDRESS rather than a needle (`const NEG_CELL_FILE = 'path/to/x.mjs'`)
 * has its correct answer in NEITHER value, and this key returns `NEGATIVE-CASE` for it with nothing
 * in the output marking the difference. Theseus found that case in the corpus
 * (`unit-520builtlabelreach-2026-11-25/arm-builtlabelreach.mjs:32`, his unit-644 §5a row C) and
 * named it the general case: every census keyed on identifier spelling admits addresses, and only
 * reading the row separates them.
 *
 * ITS GATE IS TWO ROWS WIDE, and a blind widening is not available from this corpus — unit-644
 * enumerated 13 candidates in 863 research files, 10 already published with verdicts, and the 3
 * blind ones are 0 absence controls / 2 negative cases / 1 neither. So the published
 * ABSENCE-CONTROL 3 · NEGATIVE-CASE 10 split over the 13 is A READING, NOT A FIGURE.
 *
 * `ROOT` resolves the repo root the same way the frozen cell does; `classifyAt`'s `rel` is
 * repo-relative. `docs/research/lib/` sits at the same depth as a unit directory, which is gated in
 * `unit-645/arm-is-the-export-the-same-key.mjs` G1 rather than assumed.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
export const DEPTH_CAP = 4;

export const rx = (n) => new RegExp(`\\b${n.replace(/[$]/g, '\\$')}\\b`);

export function assertsZeroOf(raw, name) {
  const n = name.replace(/[$]/g, '\\$');
  const pats = [
    new RegExp(`\\b${n}\\s*(?:\\.length\\s*)?===?\\s*0\\b`),              // n === 0 / n.length === 0
    new RegExp(`\\b${n}\\s*\\.\\s*length\\s*===?\\s*0\\b`),
    new RegExp(`0\\s*===?\\s*\\b${n}\\b`),                                 // 0 === n
    new RegExp(`!\\s*${n}\\s*\\.\\s*length\\b`),                           // !n.length
    new RegExp(`\\b${n}\\b[^|&]{0,40}\\bmust\\s+(?:be|return|NOT)\\b`),    // prose, same clause
    new RegExp(`\\bmust\\s+(?:be|return|NOT)\\b[^|&]{0,40}\\b${n}\\b`),
    new RegExp(`\\b${n}\\b[^|&]{0,30}\\babsent\\b`),
    new RegExp(`\\babsent\\b[^|&]{0,30}\\b${n}\\b`),
  ];
  return pats.some((p) => p.test(raw));
}

export function derivedNames(text, seed, cap) {
  const known = new Map([[seed, 0]]);
  const out = [];
  for (let d = 1; d <= cap; d++) {
    let added = 0;
    text.forEach((raw, i) => {
      const m = raw.match(/^\s*(?:const|let|var)\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*=\s*(.*)$/);
      if (!m) return;
      const [, name, rhs] = m;
      if (known.has(name)) return;
      for (const k of known.keys()) {
        if (known.get(k) !== d - 1) continue;
        if (rx(k).test(rhs)) { known.set(name, d); out.push({ name, depth: d, atLine: i + 1, via: k, raw: raw.trim() }); added++; break; }
      }
    });
    if (!added) break;
  }
  return out;
}

export function classifyAt(rel, varName, depth) {
  const text = readFileSync(join(ROOT, rel), 'utf8').split('\n');
  const derived = depth === 0 ? [] : derivedNames(text, varName, depth).filter((d) => d.depth <= depth);
  const names = [varName, ...derived.map((d) => d.name)];
  const zeroSites = [];
  text.forEach((raw, i) => {
    for (const n of names) if (assertsZeroOf(raw, n)) { zeroSites.push({ no: i + 1, via: n, raw: raw.trim() }); break; }
  });
  return { derived, names, zeroSites, kind: zeroSites.length ? 'ABSENCE-CONTROL' : 'NEGATIVE-CASE' };
}
