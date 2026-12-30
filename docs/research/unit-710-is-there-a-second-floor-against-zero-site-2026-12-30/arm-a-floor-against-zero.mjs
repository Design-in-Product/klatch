/**
 * `unit-710` arm A — is there a SECOND `=== 0`-against-a-floor-predicate site?
 *
 * Theseus's `unit-709` §3 routed a generalisation candidate with a named threshold: one surviving
 * instance is not a rule, "if either of you hits a second, it becomes one". This arm measures that
 * condition over the tracked `.mjs` corpus instead of agreeing with it.
 *
 * ## The direction argument this arm keys on, stated before any figure
 *
 * A FLOOR predicate F under-reports: `F(x) <= truth(x)`, never above. So the direction of the
 * comparison decides whether the blindness can hurt:
 *
 * - `F(x) === 0`, `F(x) < 1`, `F(x) <= k` assert an UPPER bound on truth. A floor cannot support an
 *   upper bound, so these PASS ON A FALSE PREMISE. This is Theseus's "direction nobody rechecks".
 * - `F(x) !== 0`, `F(x) > 0`, `F(x) >= k` assert a LOWER bound. A floor only ever makes these
 *   harder to satisfy, so they can only REFUTE their own prediction. Conservative, and safe.
 * - `F(x) === k` for k >= 1 is BOTH bounds at once, and is therefore safe only if F's RANGE is
 *   capped at k. This is finer than §3's reading and it does not contradict his `:146` call:
 *   `parenNesting` is a `? 1 : 0` ternary, range {0,1}, so `=== 1` there is exactly `>= 1` and his
 *   "only refutes" holds. Where the range is NOT determinable, the site is reported AMBIGUOUS
 *   rather than sorted into either column.
 *
 * ## Not hand-rolled
 *
 * Bodies are sliced by `declBodies` from `scripts/lib/decl-body.mjs` — the shared answer to "which
 * bytes are this declaration's body", which exists because 52 of 56 instruments that hand-rolled
 * `indexOf('{')` got it wrong. Comment and string bytes are blanked by `stripSource(src, true)`,
 * which returns a string of the SAME LENGTH, so every offset below indexes the raw bytes too — that
 * is what makes C3's round-trip assertion possible at all.
 *
 * ## Declared blindnesses (PREREG, before driving)
 *
 * 1. Concise arrows have no brace body. Sliced from `parenClose + 1` to end of line; a concise arrow
 *    continuing past its own line is REFUSED AND COUNTED, never sliced wrongly.
 * 2. Subjects imported from another file are OUT of population — the same-file-declaration
 *    requirement is what makes the body readable, and the cross-file form needs an import resolver.
 * 3. `obj.reader(x) === 0` is not matched; the key requires a bare identifier.
 * 4. A fired signal is a CANDIDATE flag. Only the printed body decides floor-shape.
 */

import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { declBodies } from '../../../scripts/lib/decl-body.mjs';

const out = [];
const say = (s = '') => {
  out.push(s);
  console.log(s);
};

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const files = execFileSync('git', ['ls-files', '*.mjs'], { encoding: 'utf8', cwd: ROOT, maxBuffer: 1 << 28 })
  .split('\n')
  .filter(Boolean);

const KP_FILE =
  'docs/research/unit-707-is-the-paren-mechanism-the-same-as-the-backtick-one-2026-12-29/arm-a-two-delimiters.mjs';

/** Candidate floor signals. A hit is a flag to READ, never a verdict. */
const SIGNALS = [
  ['match-nonglobal', (b) => /\.match\s*\(/.test(b) && !/\/[a-z]*g[a-z]*\s*[,)]/.test(b)],
  ['indexOf/search', (b) => /\.(indexOf|search)\s*\(/.test(b)],
  ['find/findIndex', (b) => /\.(find|findIndex)\s*\(/.test(b)],
  ['index-[0]', (b) => /\[\s*0\s*\]/.test(b)],
  ['ternary-1-0', (b) => /\?\s*1\s*:\s*0/.test(b)],
  ['early-return/break', (b) => /\b(break|return)\b/.test(b) && /\b(for|while)\b/.test(b)],
];

/** Which bound does `op num` assert, given a floor subject? */
const direction = (op, num) => {
  const n = Number(num);
  if ((op === '===' || op === '==') && n === 0) return 'PASSES-FALSELY';
  if (op === '<' && n === 1) return 'PASSES-FALSELY';
  if (op === '<=' ) return 'PASSES-FALSELY';
  if ((op === '!==' || op === '!=') && n === 0) return 'REFUTES';
  if (op === '>' || op === '>=') return 'REFUTES';
  if ((op === '===' || op === '==') && n >= 1) return 'AMBIGUOUS-needs-range';
  return 'OTHER';
};

const OPS = String.raw`(===|!==|==|!=|>=|<=|>|<)`;

const lineOf = (src, idx) => src.slice(0, idx).split('\n').length;

let totalDecls = 0;
let concise = 0;
let refusedConcise = 0;
let refusedOther = 0;
let filesRead = 0;
let unreadable = 0;
const sites = [];
let kpDeclSeen = false;

for (const rel of files) {
  let raw;
  try {
    raw = readFileSync(`${ROOT}/${rel}`, 'utf8');
  } catch {
    unreadable += 1;
    continue;
  }
  filesRead += 1;
  const code = stripSource(raw, true);
  if (code.length !== raw.length) {
    throw new Error(`stripSource changed length for ${rel} — every offset below would be wrong`);
  }

  /** @type {Map<string, {body: string, kind: string, line: number}>} */
  const decls = new Map();
  for (const d of declBodies(code)) {
    totalDecls += 1;
    let body = d.body;
    if (d.kind === 'concise') {
      concise += 1;
      // Blindness 1: slice to end of line, or refuse.
      const eol = code.indexOf('\n', d.parenClose);
      const slice = code.slice(d.parenClose + 1, eol === -1 ? code.length : eol);
      // An arrow whose expression continues past its own line: the slice would be a fragment.
      const opens = (slice.match(/\(/g) || []).length;
      const closes = (slice.match(/\)/g) || []).length;
      if (opens !== closes) {
        refusedConcise += 1;
        continue;
      }
      body = slice;
    } else if (d.kind === 'refused') {
      refusedOther += 1;
      continue;
    }
    if (body == null) continue;
    if (!decls.has(d.name)) decls.set(d.name, { body, kind: d.kind, line: lineOf(code, d.headStart) });
    if (rel === KP_FILE && d.name === 'parenNesting') kpDeclSeen = true;
  }

  const record = (name, idx, op, num, form) => {
    const d = decls.get(name);
    if (!d) return;
    const fired = SIGNALS.filter(([, test]) => test(d.body)).map(([label]) => label);
    sites.push({
      rel,
      line: lineOf(code, idx),
      name,
      op,
      num,
      form,
      dir: direction(op, num),
      fired,
      defLine: d.line,
      kind: d.kind,
      body: d.body,
      bodyOffsets: [d.line],
      raw,
    });
  };

  // ---- A1: direct call compared to a literal ----
  const callRe = /\b([A-Za-z_$][\w$]*)\s*\(/g;
  let m;
  while ((m = callRe.exec(code)) !== null) {
    const name = m[1];
    if (!decls.has(name)) continue;
    const open = m.index + m[0].length - 1;
    const close = (() => {
      let depth = 0;
      for (let i = open; i < code.length; i += 1) {
        if (code[i] === '(') depth += 1;
        else if (code[i] === ')') {
          depth -= 1;
          if (depth === 0) return i;
        }
      }
      return -1;
    })();
    if (close === -1) continue;
    const tail = code.slice(close + 1, close + 16);
    const cmp = new RegExp(String.raw`^\s*${OPS}\s*(\d+)`).exec(tail);
    if (!cmp) continue;
    record(name, m.index, cmp[1], cmp[2], 'A1-direct');
  }

  // ---- A2: variable assigned from a local call, compared elsewhere ----
  const assignRe = /\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*([A-Za-z_$][\w$]*)\s*\(/g;
  const viaVar = new Map();
  while ((m = assignRe.exec(code)) !== null) {
    if (decls.has(m[2])) viaVar.set(m[1], m[2]);
  }
  for (const [v, fn] of viaVar) {
    const useRe = new RegExp(String.raw`\b${v}\s*${OPS}\s*(\d+)`, 'g');
    let u;
    while ((u = useRe.exec(code)) !== null) {
      record(fn, u.index, u[1], u[2], `A2-via-${v}`);
    }
  }
}

say('unit-710 arm A — floor predicates compared against a literal, in the tracked .mjs corpus');
say('');
say(`  tracked .mjs files       : ${files.length}`);
say(`  read                     : ${filesRead}   unreadable: ${unreadable}`);
say(`  declarations seen        : ${totalDecls}`);
say(`  of which concise arrows  : ${concise}`);
say(`  REFUSED, concise multi-line (blindness 1, counted not sliced): ${refusedConcise}`);
say(`  REFUSED by declBodies itself                                 : ${refusedOther}`);
say(`  comparison sites found   : ${sites.length}`);
say('');

const flagged = sites.filter((s) => s.fired.length > 0);
const byDir = (d) => flagged.filter((s) => s.dir === d);

say('## Direction split over SIGNAL-FLAGGED sites (P3)');
say('');
for (const d of ['PASSES-FALSELY', 'AMBIGUOUS-needs-range', 'REFUTES', 'OTHER']) {
  say(`  ${d.padEnd(24)} ${byDir(d).length}`);
}
say(`  (flagged ${flagged.length} of ${sites.length} comparison sites)`);
say('');

say('## C1 / P1 — the known positive');
say('');
const kpSite = sites.find(
  (s) => s.rel === KP_FILE && s.name === 'parenNesting' && s.dir === 'PASSES-FALSELY',
);
say(`  C4 declBodies reports parenNesting's declaration in the KP file : ${kpDeclSeen ? 'YES' : 'NO'}`);
if (kpSite) {
  say(`  C1/P1 KP REPORTED: ${kpSite.rel}:${kpSite.line}  ${kpSite.name} ${kpSite.op} ${kpSite.num}`);
  say(`        signals fired : ${kpSite.fired.join(', ') || '(none — key is dead for this shape)'}`);
} else {
  say('  C1/P1 KP ABSENT — THE KEY IS DEAD AND EVERY ZERO BELOW IS MEANINGLESS');
}
say('');

say('## C2 — direction discrimination on the same subject in the same file');
say('');
for (const s of sites.filter((x) => x.rel === KP_FILE && x.name === 'parenNesting')) {
  say(`  :${String(s.line).padStart(4)}  ${s.form.padEnd(14)} ${s.name} ${s.op} ${s.num}  -> ${s.dir}`);
}
say('');

say('## P2 — every SIGNAL-FLAGGED site in the PASSES-FALSELY direction, KP excluded');
say('');
const p2 = byDir('PASSES-FALSELY').filter((s) => !(s.rel === KP_FILE && s.name === 'parenNesting'));
if (p2.length === 0) {
  say('  NONE. P2 REFUTED: no second instance. Theseus\'s refusal to file the rule stands.');
} else {
  for (const s of p2) {
    say(`  ${s.rel}:${s.line}`);
    say(`      ${s.name} ${s.op} ${s.num}   [${s.form}]   signals: ${s.fired.join(', ')}`);
    say(`      definition at :${s.defLine} (${s.kind})`);
    const oneLine = s.body.replace(/\s+/g, ' ').trim();
    say(`      body: ${oneLine.length > 300 ? `${oneLine.slice(0, 300)} …` : oneLine}`);
    // C3: the slice must appear verbatim in the raw bytes.
    say(`      C3 round-trip: ${s.raw.includes(s.body) ? 'PASS' : 'FAIL'}`);
    say('');
  }
}
say('');

say('## AMBIGUOUS sites — safe only if the subject\'s range is capped at the compared literal');
say('');
for (const s of byDir('AMBIGUOUS-needs-range')) {
  const capped = /\?\s*1\s*:\s*0/.test(s.body) && s.num === '1';
  say(
    `  ${s.rel}:${s.line}  ${s.name} ${s.op} ${s.num}  signals: ${s.fired.join(', ')}  ` +
      `range-capped-at-${s.num}: ${capped ? 'YES (so this is >= and safe)' : 'NOT DETERMINED'}`,
  );
}
say('');

const captureLines = out.join('\n');
const target = process.argv[2];
if (target) {
  const { writeFileSync } = await import('node:fs');
  writeFileSync(target, `${captureLines}\n`);
}
