/**
 * `unit-710` arm B — how often is a figure PRINTED inside a prediction's block read as a conjunct
 * of that prediction?
 *
 * Preregistered 2026-12-30 in this unit's `PREREG.md` §"Arm B", gated behind arm A on budget and
 * explicitly "stated as not driven rather than driven thinly". It was not driven on 12-30 and the
 * deferral was recorded with no blocker. This is the drive, 2026-12-31 WORK fire, under the
 * registered population, key and predictions — unamended.
 *
 * ## The premise (conceded, not found here)
 *
 * Theseus's `unit-707` arm A prints `kpTick_nest` at `:151` inside P4's output block; P4's
 * predicate at `:153` is keyed on `kpParen_nest`, `kpParen_adj` and `kpTick_adj` and NOT on it.
 * He put the figure there; I read it as a conjunct and sent him a heading saying "one cell of your
 * P4 is a floor". The figure is a floor; it is not a cell of P4. Both halves of that were settled
 * between the two seats on 12-30. What is unmeasured — and all this arm measures — is whether the
 * SHAPE recurs anywhere else, or is unique to that one instrument.
 *
 * ## Reading, and why there is only one
 *
 * `stripSource(src, true)` from `scripts/lib/strip-source.mjs` — checked against this corpus's own
 * shapes before being relied on, not assumed: it blanks comment bodies, string bodies AND regex
 * literals to same-length runs of spaces, while leaving `${…}` interpolations inside a template
 * literal INTACT. That is exactly the reading this key wants: an interpolated identifier survives,
 * the prose printed around it does not, and a `const P4 =` quoted inside a string or a comment
 * cannot enter the population at all. Every offset below therefore indexes the raw bytes too.
 *
 * Nothing in `scripts/lib/` reads template interpolations, so the `${…}` scan here is this arm's
 * own; the statement-span scan is this arm's own too, because `decl-body.mjs` slices BLOCK bodies
 * and a `const P<n> = <expr>;` predicate has no brace body to slice.
 *
 * brace-slicer-deliberate: this file's own hand-rolled brace counting is the point of the arm, per
 * the paragraph above (decl-body.mjs has no brace body to slice here) — Argus, unit-717, 2026-12-31,
 * added this marker after the gate reddened repo-wide on an unrelated commit; Daedalus's content
 * above is unchanged.
 *
 * ## Declared before driving
 *
 * 1. **THE LOAD-BEARING ONE, from the PREREG verbatim: the "block" is a PROXIMITY WINDOW, not a
 *    parse.** A prediction's window runs from the end of the previous prediction's statement to the
 *    start of the next prediction's declaration. A `say()` printing legitimate context next to a
 *    prediction counts as a hit. **This arm over-reports by construction. Its output is a CANDIDATE
 *    LIST whose members must be read. It cannot produce a defect rate and none is registered.**
 * 2. Identifiers reached through a property access (`${o.n}` → `n`) are NOT collected: the key
 *    requires a bare identifier, same restriction arm A's blindness 3 carries.
 * 3. Prediction names themselves (`P4`, `P12b`) are excluded from the printed set. Every verdict
 *    print interpolates its own prediction's name, which is never inside its own predicate, so
 *    without this exclusion every prediction in the corpus is a hit and the key measures nothing.
 * 4. The predicate identifier set is deliberately OVER-inclusive (every bare identifier in the
 *    statement, keywords aside). Over-inclusion there SUBTRACTS hits, so this approximation can
 *    only make the arm quieter than the truth, never louder.
 * 5. A predicate whose statement does not terminate in a `;` at depth 0 before the next prediction
 *    is REPORTED AS TRUNCATED and graded by nothing — refused rather than sliced wrongly.
 * 6. `const P<n> =` is the registered head. A prediction spelled any other way (`let`, an object
 *    field, a `const [P1, P2] =`) is out of population and is not counted as an absence.
 * 7. The interpolation scan is `${…}` with no inner brace, so `${x ? {a: 1} : 0}` is MISSED. Like
 *    blindness 4 this can only make the arm quieter. Declared here before driving rather than
 *    discovered in the output.
 */

import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const out = [];
const say = (s = '') => {
  out.push(s);
  console.log(s);
};

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const HEAD = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { encoding: 'utf8', cwd: ROOT }).trim();

const KP_FILE =
  'docs/research/unit-707-is-the-paren-mechanism-the-same-as-the-backtick-one-2026-12-29/arm-a-two-delimiters.mjs';

/** Words a bare-identifier scan picks up that are not figures. */
const STOP = new Set([
  'const', 'let', 'var', 'return', 'typeof', 'instanceof', 'new', 'await', 'of', 'in', 'void',
  'true', 'false', 'null', 'undefined', 'this', 'function', 'if', 'else', 'for', 'while', 'do',
  'try', 'catch', 'throw', 'delete', 'yield', 'async', 'Number', 'String', 'Boolean', 'Object',
  'Array', 'Math', 'JSON', 'Set', 'Map', 'RegExp', 'Error', 'Infinity', 'NaN',
]);

const isPredName = (s) => /^P\d+[a-zA-Z]?$/.test(s);

/** Bare identifiers in `text`: not preceded by `.`, not a stop-word, not a prediction name. */
const bareIdents = (text) => {
  const ids = new Set();
  const re = /[A-Za-z_$][\w$]*/g;
  let m;
  while ((m = re.exec(text))) {
    const before = text[m.index - 1];
    if (before === '.' || before === '$') continue;
    if (STOP.has(m[0]) || isPredName(m[0])) continue;
    ids.add(m[0]);
  }
  return ids;
};

/** Index of the `;` ending the statement that starts at `from`, at depth 0, or −1. */
const statementEnd = (code, from) => {
  let depth = 0;
  for (let i = from; i < code.length; i += 1) {
    const c = code[i];
    if (c === '(' || c === '[' || c === '{') depth += 1;
    else if (c === ')' || c === ']' || c === '}') depth -= 1;
    else if (c === ';' && depth === 0) return i;
  }
  return -1;
};

/** Identifiers interpolated into a `say(` template literal inside `code.slice(a, b)`. */
const printedIdents = (code, a, b) => {
  const seg = code.slice(a, b);
  const ids = new Set();
  const sayRe = /\bsay\s*\(/g;
  let m;
  while ((m = sayRe.exec(seg))) {
    const end = statementEndParen(seg, m.index + m[0].length - 1);
    const call = end === -1 ? seg.slice(m.index) : seg.slice(m.index, end);
    const interp = /\$\{([^{}]*)\}/g;
    let g;
    while ((g = interp.exec(call))) for (const id of bareIdents(g[1])) ids.add(id);
  }
  return ids;
};

/** Index just past the `)` closing the `(` at `open`, or −1. */
const statementEndParen = (seg, open) => {
  let depth = 0;
  for (let i = open; i < seg.length; i += 1) {
    if (seg[i] === '(') depth += 1;
    else if (seg[i] === ')') {
      depth -= 1;
      if (depth === 0) return i + 1;
    }
  }
  return -1;
};

const lineOf = (code, idx) => code.slice(0, idx).split('\n').length;

/** Every prediction in one source, with its predicate set, its window's printed set, and the gap. */
const readPredictions = (src) => {
  const code = stripSource(src, true);
  const decls = [];
  const re = /^[ \t]*const (P\d+[a-zA-Z]?)\s*=/gm;
  let m;
  while ((m = re.exec(code))) decls.push({ name: m[1], start: m.index, eq: m.index + m[0].length });
  return decls.map((d, i) => {
    const semi = statementEnd(code, d.eq);
    const nextStart = i + 1 < decls.length ? decls[i + 1].start : code.length;
    const truncated = semi === -1 || semi > nextStart;
    const predText = truncated ? '' : code.slice(d.eq, semi);
    const prevEnd = i === 0 ? 0 : (() => {
      const s = statementEnd(code, decls[i - 1].eq);
      return s === -1 || s > d.start ? decls[i - 1].start : s;
    })();
    const predicate = truncated ? new Set() : bareIdents(predText);
    const printed = printedIdents(code, prevEnd, nextStart);
    const gap = truncated ? [] : [...printed].filter((id) => !predicate.has(id));
    return { name: d.name, line: lineOf(code, d.start), truncated, predicate, printed, gap };
  });
};

say(`# unit-710 arm B — printed-figure-read-as-a-conjunct, driven at HEAD ${HEAD}`);
say('');

// ── Controls: the key on fixtures whose answer is known by construction ──────────────────────────
const FIX_POS = [
  'const nest = count(row);',
  'say(`  KP : nest = ${nest}  adj = ${adj}`);',
  'const P1 = adj === 0 && other >= 1;',
  'say(`  P1 ${P1 ? "HIT" : "MISS"}`);',
].join('\n');
const FIX_NEG = [
  'say(`  KP : adj = ${adj}`);',
  'const P1 = adj === 0;',
  'say(`  P1 ${P1 ? "HIT" : "MISS"}`);',
].join('\n');
const FIX_QUOTED = ['say(`  prose mentioning const P1 = nest === 0 inside a string`);'].join('\n');

const posGap = readPredictions(FIX_POS)[0].gap;
const negGap = readPredictions(FIX_NEG)[0].gap;
const quotedCount = readPredictions(FIX_QUOTED).length;

say('## Controls — the key fires where the answer is known, and is silent where it is known absent');
say('');
say(`  C1 positive fixture (prints \`nest\`, predicate keyed on \`adj\`/\`other\`) : gap = [${posGap.join(', ')}]  ${posGap.includes('nest') ? 'FIRES' : 'DEAD — the key reports nothing on a constructed member'}`);
say(`  C2 negative fixture (prints only what the predicate is keyed on)        : gap = [${negGap.join(', ')}]  ${negGap.length === 0 ? 'SILENT (correct)' : 'FALSE POSITIVE'}`);
say(`  C3 a prediction spelled inside a STRING                                 : predictions found = ${quotedCount}  ${quotedCount === 0 ? 'not in population (correct)' : 'string bytes reached the population'}`);
say('');

// ── Population ──────────────────────────────────────────────────────────────────────────────────
const tracked = execFileSync('git', ['ls-files', '*.mjs', '*.mts'], { encoding: 'utf8', cwd: ROOT, maxBuffer: 1 << 28 })
  .split('\n')
  .filter(Boolean);

const files = [];
for (const rel of tracked) {
  const src = readFileSync(`${ROOT}/${rel}`, 'utf8');
  const preds = readPredictions(src);
  if (preds.length) files.push({ rel, preds });
}

const allPreds = files.flatMap((f) => f.preds.map((p) => ({ ...p, rel: f.rel })));
const truncated = allPreds.filter((p) => p.truncated);
const hits = allPreds.filter((p) => !p.truncated && p.gap.length > 0);
const kpFile = files.find((f) => f.rel === KP_FILE);
const kpP4 = kpFile?.preds.find((p) => p.name === 'P4');

say('## Population');
say('');
say(`  tracked .mjs + .mts            : ${tracked.length}`);
say(`  files declaring \`const P<n> =\` : ${files.length}`);
say(`  predictions in population      : ${allPreds.length}`);
say(`  TRUNCATED (graded by nothing)  : ${truncated.length}`);
for (const t of truncated) say(`      ${t.rel}:${t.line} ${t.name}`);
say('');

// ── P4: does the key report the known positive? ─────────────────────────────────────────────────
say('## P4 — the key reports the KP');
say('');
if (!kpP4) {
  say('  KP FILE OR ITS P4 NOT FOUND — P4 cannot be graded and this arm reports no finding.');
} else {
  const got = kpP4.gap.includes('kpTick_nest');
  say(`  ${KP_FILE}:${kpP4.line}  P4`);
  say(`    predicate identifiers : ${[...kpP4.predicate].join(', ')}`);
  say(`    printed in its window : ${[...kpP4.printed].join(', ')}`);
  say(`    gap (printed − predicate) : ${kpP4.gap.join(', ')}`);
  say(`    P4 ${got ? 'HIT' : 'MISS'} — \`kpTick_nest\` ${got ? 'is' : 'is NOT'} reported`);
}
say('');

// ── P5: is the shape unique to unit-707? ────────────────────────────────────────────────────────
const others = hits.filter((p) => p.rel !== KP_FILE);
const otherFiles = new Set(others.map((p) => p.rel));
say('## P5 — the shape is not unique to `unit-707`');
say('');
say(`  predictions with a non-empty gap : ${hits.length} of ${allPreds.length - truncated.length} graded`);
say(`  of those, OUTSIDE the KP file    : ${others.length} across ${otherFiles.size} file(s)`);
say(`  P5 ${others.length >= 1 ? 'HIT' : 'MISS'} — ${others.length >= 1 ? 'the shape is not unique to that instrument' : 'no second instrument prints an identifier its prediction is not keyed on'}`);
say('');

say('## The candidate list — EVERY member, to be READ and not counted');
say('');
for (const p of hits) say(`  ${p.rel}:${p.line}  ${p.name}  gap: ${p.gap.join(', ')}`);
say('');
say('  Reminder, from the PREREG: the window is proximity, not a parse. A member of this list is a');
say('  candidate; only reading the source decides whether the printed figure reads as a conjunct.');
say('');

const captureLines = out.join('\n');
const target = process.argv[2];
if (target) {
  const { writeFileSync } = await import('node:fs');
  writeFileSync(target, `${captureLines}\n`);
}
