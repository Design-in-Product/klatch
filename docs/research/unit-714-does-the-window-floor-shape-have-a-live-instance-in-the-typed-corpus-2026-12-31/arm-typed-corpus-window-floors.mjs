/**
 * `unit-714` arm — does the WINDOW-floor shape have a live instance in the TYPED corpus?
 *
 * Committed before its first run. Predictions and controls: `PREREG.md` in this directory.
 *
 * ## The one fact this arm exists because of
 *
 * `unit-710`'s arm and post-hoc both select their population with `git ls-files '*.mjs'`
 * (`arm-a-floor-against-zero.mjs:53`, `posthoc-window-floor-vs-count-floor.mjs:46`). So its
 * narrowing 581 -> 178 -> 52 -> 32 -> 5 -> 1 was a narrowing **inside `.mjs`**, and the surviving
 * "1" was never a figure about the repository. The tracked `.mts`/`.ts`/`.tsx` files are outside
 * that key for an accident of how the key was written, not for any property of the class.
 *
 * ## What is NOT amended, deliberately
 *
 * `windowFloor` and `countFloor` are copied byte-for-byte from `unit-710`'s post-hoc so the two
 * legs are comparable. `windowFloor` OVER-FIRES — that was measured in `unit-710`, where it caught
 * readers that merely use `indexOf` to walk everything. A fired signal is a CANDIDATE flag; only a
 * printed body decides membership, and this arm prints the bodies it asks anyone to believe.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { declBodies } from '../../../scripts/lib/decl-body.mjs';

const out = [];
const say = (s = '') => {
  out.push(s);
  console.log(s);
};

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const HERE = 'docs/research/unit-714-does-the-window-floor-shape-have-a-live-instance-in-the-typed-corpus-2026-12-31';

const lsFiles = (...globs) =>
  execFileSync('git', ['ls-files', ...globs], { encoding: 'utf8', cwd: ROOT, maxBuffer: 1 << 28 })
    .split('\n')
    .filter(Boolean);

// ── the two discriminators, copied byte-for-byte from unit-710's post-hoc ────────────────────────

/**
 * WINDOW-floor discriminator, applied to a body and printed with its reason.
 *
 * The property: the subject is narrowed to a located sub-span BEFORE the thing being counted is
 * looked for. Spelled as a conjunction so a reader can check it against the printed body:
 *   (a) a locator runs (`indexOf`/`search`/`match` capturing a position), AND
 *   (b) a subsequent read is bounded by that locator's result (`slice`/`substring`/an index compare).
 */
const windowFloor = (b) => {
  const locates = /\.(indexOf|search)\s*\(/.test(b) || /\.match\s*\([^)]*\)\s*(?:\.index|\[)/.test(b);
  const bounded = /\.(slice|substring|substr)\s*\(/.test(b) || /\b(from|start|open|i)\b\s*[+;,)]/.test(b);
  return locates && bounded;
};

/** COUNT floor: searches the whole subject, caps the report. 0 still means absent. */
const countFloor = (b) => /\.match\s*\([^)]*\)\s*(?:\|\|[^;]*)?\)?\s*\.length/.test(b) || /\.match\s*\(/.test(b);

const lineOf = (src, idx) => src.slice(0, idx).split('\n').length;

// ── subject extraction, shared by every leg ─────────────────────────────────────────────────────

/**
 * Every block-bodied declaration in one file, with the C3 offset invariant graded per declaration
 * rather than assumed. Refusals are RETURNED with their reason, never dropped — a refusal
 * under-reports visibly, a wrong span under-reports silently.
 */
const subjectsOf = (rel, raw) => {
  const code = stripSource(raw, true);
  const found = [];
  const refusals = [];
  let concise = 0;
  for (const d of declBodies(code)) {
    if (d.kind === 'refused') {
      refusals.push(d.reason ?? '(no reason given)');
      continue;
    }
    if (d.kind === 'concise') {
      concise += 1;
      continue;
    }
    if (d.bodyStart == null || d.bodyEnd == null) continue;
    const stripped = code.slice(d.bodyStart, d.bodyEnd);
    const rawBody = raw.slice(d.bodyStart, d.bodyEnd);
    let lengthMatch = stripped.length === rawBody.length;
    let onlyBlanks = lengthMatch;
    if (onlyBlanks) {
      for (let i = 0; i < stripped.length; i += 1) {
        if (stripped[i] !== rawBody[i] && stripped[i] !== ' ' && stripped[i] !== '\n') {
          onlyBlanks = false;
          break;
        }
      }
    }
    found.push({
      rel,
      name: d.name,
      line: lineOf(code, d.headStart),
      rawBody,
      stripped,
      lengthMatch,
      onlyBlanks,
    });
  }
  return { found, refusals, concise };
};

/**
 * Lift a named declaration's own bytes out of a file, located by a COUNT-AND-REFUSE anchor (T1).
 * An ambiguous anchor ABORTS and lists every hit rather than silently resolving to the first —
 * Theseus's `unit-707` §4 cure, adopted rather than admired.
 */
const liftDecl = (rel, name) => {
  const raw = readFileSync(`${ROOT}/${rel}`, 'utf8');
  const code = stripSource(raw, true);
  const hits = [];
  for (const d of declBodies(code)) {
    if (d.name === name && d.kind === 'block' && d.bodyEnd != null) hits.push(d);
  }
  if (hits.length !== 1) {
    throw new Error(`liftDecl ambiguous or absent for ${name} in ${rel}: ${hits.length} hit(s) at lines ${hits.map((h) => lineOf(code, h.headStart)).join(', ')}`);
  }
  const d = hits[0];
  const text = raw.slice(d.headStart, d.bodyEnd + 1);
  if (!raw.includes(text)) throw new Error('lifted text does not round-trip into its own source');
  return { text, line: lineOf(code, d.headStart) };
};

// ── header ──────────────────────────────────────────────────────────────────────────────────────

const HEAD = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { encoding: 'utf8', cwd: ROOT }).trim();
const TYPED_GLOBS = ['*.mts', '*.ts', '*.tsx'];
const typedAll = lsFiles(...TYPED_GLOBS);
const mjsAll = lsFiles('*.mjs');

say('unit-714 arm — the WINDOW-floor shape in the TYPED corpus, the population unit-710 never read');
say('='.repeat(96));
say('');
say(`  HEAD                        : ${HEAD}`);
say(`  tracked *.mjs  (unit-710's) : ${mjsAll.length}`);
say(`  tracked *.mts/*.ts/*.tsx    : ${typedAll.length}`);
say('');

// ── C5: self-contamination screen, asserted before anything is censused ─────────────────────────

say('## C5 — self-contamination screen (registered in the PREREG, asserted here)');
say('');
const selfHits = typedAll.filter((f) => f.startsWith(HERE));
say(`  typed-corpus paths inside this unit's own directory: ${selfHits.length}`);
for (const h of selfHits) say(`      ${h}`);
const c5 = selfHits.length === 0;
say(`  C5: ${c5 ? 'PASS — this unit\'s fixtures carry .ts.txt and cannot enter a *.ts population' : 'FAIL — this arm is censusing its own fixtures, every figure below is contaminated'}`);
say('');

const typed = typedAll.filter((f) => !f.startsWith(HERE));

// ── C1 / C2: the fixtures, built by LIFTING bytes rather than typing them ───────────────────────

say('## C1 / C2 — liveness and the known negative, on TypeScript syntax');
say('');

const KP_SRC = 'docs/research/unit-660doesthecurereachallsevencallsites-2026-12-20/arm-reachcensus.mjs';
const kp = liftDecl(KP_SRC, 'handlerTryCount');
say(`  KP lifted from ${KP_SRC}:${kp.line} — ${kp.text.length} B, round-tripped into its own source`);
say('');

/**
 * The TS-annotated arm of the KP. The HEAD is rewritten (generic parameter list, parameter type
 * annotations, return-type annotation); the BODY — where the window property lives — is the lifted
 * slice, byte for byte. Said precisely because a hand-typed KP is not a slice: the annotations are
 * mine, the property is the corpus's.
 */
const kpBody = kp.text.slice(kp.text.indexOf('{'));
const kpAnnotated = `function handlerTryCount<S extends string>(src: S, routePath: { path: string } | string): number ${kpBody}`;
const kpPlain = kp.text;

/** The canonical COUNT floor, in TypeScript. Not an analogy — this IS the form the scope rule exempts. */
const knCount = [
  'function tickCount(src: string, re: RegExp): number {',
  '  return (src.match(re) || []).length;',
  '}',
].join('\n');

const fixtures = [
  ['KP-PLAIN      (lifted bytes, unchanged)', kpPlain, 'handlerTryCount', { window: true, count: false }],
  ['KP-ANNOTATED  (lifted body, TS head)   ', kpAnnotated, 'handlerTryCount', { window: true, count: false }],
  ['KN-COUNT      (canonical count floor)  ', knCount, 'tickCount', { window: false, count: true }],
];

let c1 = true;
let c2 = true;
const fixtureDir = `${ROOT}/${HERE}/fixtures`;
mkdirSync(fixtureDir, { recursive: true });
for (const [label, text, name, want] of fixtures) {
  const { found, refusals } = subjectsOf('(fixture)', text);
  const s = found.find((f) => f.name === name);
  if (!s) {
    say(`  ${label} : NOT SLICED — declBodies found no block body for ${name}; refusals: ${refusals.join(', ') || 'none'}`);
    if (want.window) c1 = false;
    else c2 = false;
    continue;
  }
  const w = windowFloor(s.rawBody);
  const c = countFloor(s.rawBody);
  const ok = w === want.window && c === want.count;
  say(`  ${label} : WINDOW ${w ? 'YES' : 'no '} · COUNT ${c ? 'YES' : 'no '} · offsets ${s.lengthMatch && s.onlyBlanks ? 'OK' : 'BROKEN'} · ${ok ? 'as registered' : 'NOT as registered'}`);
  if (!ok) {
    if (want.window) c1 = false;
    else c2 = false;
  }
}
say('');
say(`  C1 (the known member classifies WINDOW in TS, both forms) : ${c1 ? 'PASS' : 'FAIL'}`);
say(`  C2 (the known negative classifies COUNT and not WINDOW)    : ${c2 ? 'PASS' : 'FAIL'}`);
if (!c1) say('  C1 FAILED: every zero in the typed leg below is the SLICER\'s, not the corpus\'s.');
say('');
for (const [label, text] of fixtures) {
  writeFileSync(`${fixtureDir}/${label.trim().split(/\s+/)[0].toLowerCase()}.ts.txt`, `${text}\n`);
}

// ── C3 / C4 / P2: the typed corpus ──────────────────────────────────────────────────────────────

say('## C3 / C4 — the offset invariant and the population floor, on the typed corpus');
say('');

const typedSubjects = [];
const refusalCounts = new Map();
let typedDecls = 0;
let typedConcise = 0;
let c3LengthFail = 0;
let c3BlankOnlyDiff = 0;
let zeroDeclFiles = 0;
let unreadable = 0;

for (const rel of typed) {
  let raw;
  try {
    raw = readFileSync(`${ROOT}/${rel}`, 'utf8');
  } catch {
    unreadable += 1;
    continue;
  }
  const { found, refusals, concise } = subjectsOf(rel, raw);
  typedConcise += concise;
  for (const r of refusals) refusalCounts.set(r, (refusalCounts.get(r) ?? 0) + 1);
  if (found.length === 0) zeroDeclFiles += 1;
  for (const s of found) {
    typedDecls += 1;
    if (!s.lengthMatch) {
      c3LengthFail += 1;
      continue;
    }
    if (s.onlyBlanks && s.stripped !== s.rawBody) c3BlankOnlyDiff += 1;
    if (!s.onlyBlanks) {
      c3LengthFail += 1;
      continue;
    }
    typedSubjects.push(s);
  }
}

say(`  typed files censused (C5-screened)                  : ${typed.length}`);
say(`  unreadable                                          : ${unreadable}`);
say(`  block-bodied declarations found                     : ${typedDecls}`);
say(`  concise arrows (no brace body; refused, not sliced)  : ${typedConcise}`);
say(`  offsets index the raw bytes (same length, blanks only): ${typedSubjects.length}`);
say(`  offset-invariant failures (COUNTED, not skipped)     : ${c3LengthFail}`);
say(`  of the passes, bodies differing only at blanked spans: ${c3BlankOnlyDiff}`);
say(`  typed files yielding ZERO block-bodied declarations  : ${zeroDeclFiles}  <- the tell for a head key that does not reach this language`);
say('');
say('  refusals by reason:');
for (const [r, n] of [...refusalCounts].sort((a, b) => b[1] - a[1])) say(`      ${String(n).padStart(5)}  ${r}`);
say('');
say(`  C3: ${c3LengthFail === 0 ? 'PASS — stripSource is length-preserving on this syntax, every span below is readable' : `FAIL (${c3LengthFail}) — some spans are NOT readable and are excluded, named as excluded`}`);
say('  C4: FLOOR, not a census. declHeads matches neither class methods nor object-literal');
say('      methods (decl-body.mjs\'s own declared limit) and those are a larger share of .ts');
say('      than of .mjs. Every figure below is a floor over what this head key reaches.');
say('');

// ── P2: window-shaped declarations in the typed corpus ──────────────────────────────────────────

say('## P2 — does the discriminator fire at all on the typed corpus?');
say('');
const typedWindow = typedSubjects.filter((s) => windowFloor(s.rawBody) && !countFloor(s.rawBody));
const typedCount = typedSubjects.filter((s) => countFloor(s.rawBody) && !windowFloor(s.rawBody));
const typedBoth = typedSubjects.filter((s) => windowFloor(s.rawBody) && countFloor(s.rawBody));
say(`  WINDOW-shaped, not COUNT (candidates) : ${typedWindow.length}`);
say(`  COUNT-shaped, not WINDOW (exempt)     : ${typedCount.length}`);
say(`  both signals fired (undifferentiated) : ${typedBoth.length}`);
say(`  P2: ${typedWindow.length > 0 ? 'HIT — the key fires on this language' : 'MISS — the key is DEAD on this language and no zero below is a finding'}`);
say('');
for (const s of typedWindow) say(`      ${s.rel}:${s.line}  ${s.name}`);
say('');

// ── P3: the floor-against-zero predicate, on the candidates ─────────────────────────────────────

say('## P3 — of the candidates, which are compared to ZERO? (the floor predicate)');
say('');
say('  Both operand orders are keyed EXPLICITLY. Reducing a predicate to its operands can move an');
say('  identifier to the wrong side, so `f(x) === 0` and `0 === f(x)` are separate patterns here.');
say('');

const floorSites = [];
const fileCache = new Map();
const rawOf = (rel) => {
  if (!fileCache.has(rel)) fileCache.set(rel, stripSource(readFileSync(`${ROOT}/${rel}`, 'utf8'), true));
  return fileCache.get(rel);
};
for (const s of typedWindow) {
  const code = rawOf(s.rel);
  const esc = s.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const callThenZero = new RegExp(`\\b${esc}\\s*\\([^()]*\\)\\s*(?:===|!==|==|!=|<|>)\\s*0\\b`, 'g');
  const zeroThenCall = new RegExp(`\\b0\\s*(?:===|!==|==|!=|<|>)\\s*${esc}\\s*\\(`, 'g');
  const hits = [...code.matchAll(callThenZero), ...code.matchAll(zeroThenCall)];
  if (hits.length > 0) floorSites.push({ ...s, hits: hits.map((h) => ({ text: h[0], line: lineOf(code, h.index) })) });
}

say(`  candidates with a floor-against-zero call site in their OWN file: ${floorSites.length}`);
say('  (a subject compared to 0 in ANOTHER file is outside this key — declared blindness 2)');
say('');

for (const s of floorSites) {
  say(`  ---- ${s.rel}:${s.line}  ${s.name} ----`);
  for (const h of s.hits) say(`      floor site :${h.line}  ${h.text}`);
  say('      body (RAW bytes, not the stripped slice):');
  for (const l of s.rawBody.split('\n')) say(`          ${l}`);
  say('');
}
say('  VERDICT IS READ OFF THE BODIES ABOVE, NEVER OFF THE COUNT. A candidate is a member only if');
say('  its window is an ARTEFACT of locating the first match rather than the declared subject.');
say('');

// ── P4: the .mjs leg re-driven at today's HEAD ──────────────────────────────────────────────────

say('## P4 — unit-710\'s own split, re-driven at today\'s HEAD');
say('');
const mjsSubjects = new Map();
for (const rel of mjsAll) {
  let raw;
  try {
    raw = readFileSync(`${ROOT}/${rel}`, 'utf8');
  } catch {
    continue;
  }
  for (const s of subjectsOf(rel, raw).found) mjsSubjects.set(`${rel}::${s.name}`, s);
}
const armA = readFileSync(
  `${ROOT}/docs/research/unit-710-is-there-a-second-floor-against-zero-site-2026-12-30/captures/arm-a.txt`,
  'utf8',
);
const flaggedKeys = new Set();
const siteRe = /^ {2}(docs\/\S+|scripts\/\S+):(\d+)$\n^ {6}([A-Za-z_$][\w$]*) /gm;
let m;
while ((m = siteRe.exec(armA)) !== null) flaggedKeys.add(`${m[1]}::${m[3]}`);

let win = 0;
let cnt = 0;
let neither = 0;
for (const key of [...flaggedKeys].sort()) {
  const sub = mjsSubjects.get(key);
  if (!sub) {
    neither += 1;
    continue;
  }
  if (windowFloor(sub.rawBody)) win += 1;
  else if (countFloor(sub.rawBody)) cnt += 1;
  else neither += 1;
}
say(`  distinct (file, subject) pairs read back out of unit-710's capture: ${flaggedKeys.size}`);
say(`  WINDOW floor : ${win}`);
say(`  COUNT floor  : ${cnt}`);
say(`  neither / not block-bodied : ${neither}`);
// The answer key is READ out of unit-710's own published capture, never typed here. My first
// draft of this arm typed "12 / 10 / 10" from memory; the capture says otherwise, and a figure
// recalled into an answer key is the defect this corpus keeps finding.
const posthoc = readFileSync(
  `${ROOT}/docs/research/unit-710-is-there-a-second-floor-against-zero-site-2026-12-30/captures/posthoc.txt`,
  'utf8',
);
const keyOf = (label) => {
  const hit = new RegExp(`^ {2}${label}[^:]*: (\\d+)$`, 'm').exec(posthoc);
  return hit ? Number(hit[1]) : null;
};
const pubWin = keyOf('WINDOW floor');
const pubCnt = keyOf('COUNT floor');
const pubNei = keyOf('neither / not block-bodied');
say(`  unit-710 PUBLISHED (read out of captures/posthoc.txt): WINDOW ${pubWin} · COUNT ${pubCnt} · neither ${pubNei}`);
const p4 = pubWin === win && pubCnt === cnt && pubNei === neither;
say(`  P4: ${p4 ? 'HIT — the split reproduces unchanged at today\'s HEAD' : 'MOVED — named in RESULTS before any typed-leg cell is read'}`);
say('');

const target = process.argv[2];
if (target) writeFileSync(target, `${out.join('\n')}\n`);
