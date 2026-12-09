// unit-597 · the deferred three-reader cure, measured against the blanker that already ships
//
// Registered in PREREG.md at `a4090e37`, alone in this directory, before this file existed.
//
// WHAT THIS FILE IS CAREFUL ABOUT, stated where it can be checked rather than claimed in prose:
//
//   (a) BOTH SUBJECTS ARE PINNED. The four readers come from ONE contiguous byte slice of
//       `unit-586*/addendum-parameter-bindings.mjs` as committed at HEAD (`C1`, unit-594's anchors
//       unchanged). The rival blanker is IMPORTED from `scripts/lib/strip-source.mjs` and that file
//       is pinned too (`C2`) — a shared lib is a moving subject unless pinned. Neither is re-typed
//       and neither subject is EXECUTED.
//
//   (b) THE TWO CURES DIFFER BY EXACTLY ONE FUNCTION. `handCured` = `reader(blankAll(t))`,
//       unit-594's measured cure; `libCured` = `reader(stripSource(t, true))`. `unboundCalls`'s own
//       internal per-line `blankLiterals` is untouched in every variant.
//
//   (c) THE REGISTERED CRIPPLE IS WRONG AND IS RUN ANYWAY. PREREG §5 `C4` substitutes the IDENTITY
//       function for `stripSource` and expects agreement to rise to N of N. That cannot happen:
//       identity collapses `libCured` onto `published`, not onto `handCured`. `C4a` grades the
//       registered substitution AS REGISTERED, in two separately-graded halves, and `C4b` runs the
//       substitution `C4` should have named (`blankAll` for `stripSource`), which is the one that
//       attributes the measured disagreement to the blanker. The registered row is not relaxed.
//
//   (d) ATTRIBUTION IS POSITIONAL, NOT BY EYE. Every dropped or added name is attributed by
//       classifying the CHARACTER OFFSET of its binding occurrence against three same-length
//       blankings of the file, so "inside a comment" and "inside a multi-line template" are
//       mechanical readings and not a human's reading of a sample.

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { renderTail } from '../lib/verdict.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const OWN_DIR_REL = 'docs/research/unit-597libblanker-2026-12-09/';
const SUBJECT_REL = 'docs/research/unit-586round455restore-2026-12-07/addendum-parameter-bindings.mjs';
const UNIT586_DIR_REL = 'docs/research/unit-586round455restore-2026-12-07/';
const UNIT512_REL = 'docs/research/unit-512matchersubject-2026-11-24/arm-matchersubject.mjs';
const LIB_REL = 'scripts/lib/strip-source.mjs';
const RESEARCH_REL = 'docs/research/';

const spawned = [];
const written = [];
const run = (file, args, opts = {}) => {
  spawned.push([file, ...args].join(' '));
  return execFileSync(file, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opts });
};
const git = (args) => run('git', args, { cwd: REPO });
const write = (abs, text) => { written.push(abs); writeFileSync(abs, text); };
const sha = (s) => createHash('sha256').update(s).digest('hex');

const legs = [];
const preds = [];
const oneLine = (s) => String(s).replace(/\s+/g, ' ').trim();
const leg = (id, what, detail, ok) => { legs.push({ id, ok, what: oneLine(`${what} ${detail}`) }); return ok; };
const pred = (id, what, detail, landed) => {
  preds.push({ id, landed, what: oneLine(`${what} ${detail}`) });
  return landed;
};
const out = [];
const say = (s) => { out.push(String(s)); process.stdout.write(`${s}\n`); };

const REV = git(['rev-parse', 'HEAD']).trim();
say(`unit-597libblanker · rev ${REV.slice(0, 8)}`);
say('');

const TMP = mkdtempSync(join(tmpdir(), 'unit597-'));
if (TMP.startsWith(REPO)) throw new Error(`scratch tree landed inside the repository: ${TMP}`);

// ─── C5's BEFORE snapshot, taken before this driver writes anything at all ──────────────────────
const hashTree = (relDir) => {
  const acc = {};
  const all = (absDir, rel) => {
    for (const e of readdirSync(absDir, { withFileTypes: true })) {
      const abs = join(absDir, e.name);
      if (e.isDirectory()) { all(abs, `${rel}${e.name}/`); continue; }
      if (e.isFile()) acc[`${rel}${e.name}`] = sha(readFileSync(abs));
    }
  };
  all(join(REPO, relDir), relDir);
  return acc;
};
const u586Before = hashTree(UNIT586_DIR_REL);

// ─── C1 / C2 — both subjects pinned, refusing before any figure ─────────────────────────────────
const SUBJ_DISK = readFileSync(join(REPO, SUBJECT_REL), 'utf8');
const SUBJ_HEAD = git(['show', `HEAD:${SUBJECT_REL}`]);
const LIB_DISK = readFileSync(join(REPO, LIB_REL), 'utf8');
const LIB_HEAD = git(['show', `HEAD:${LIB_REL}`]);

const ONELINE_ANCHOR = 'const oneLine = ';
const KEY_START_ANCHOR = 'const blankLiterals = ';
const KEY_END_ANCHOR = '\nconst TMP = mkdtempSync(';
const spanOf = (src) => {
  const o = src.indexOf(ONELINE_ANCHOR);
  const oEnd = src.indexOf('\n', o);
  const a = src.indexOf(KEY_START_ANCHOR);
  const b = src.indexOf(KEY_END_ANCHOR);
  if (o === -1 || oEnd === -1 || a === -1 || b === -1 || a >= b) return null;
  return { oneLine: src.slice(o, oEnd + 1), key: src.slice(a, b) };
};
const spanDisk = spanOf(SUBJ_DISK);
const spanHead = spanOf(SUBJ_HEAD);
const sliceOk = spanDisk !== null && spanHead !== null
  && spanDisk.key === spanHead.key && spanDisk.oneLine === spanHead.oneLine;

leg('C1', 'THE SUBJECT SLICE IS PINNED, NOT TRUSTED: the whole key section of '
  + `${SUBJECT_REL} (\`blankLiterals\` through \`unboundCalls\`) is taken as ONE contiguous byte `
  + 'range and must be byte-identical between the working tree and `git show HEAD:<subject>` — '
  + 'unit-594\'s anchors, unchanged. Nothing in either cure is re-typed by this file',
  `slice found on disk ${spanDisk !== null} · at HEAD ${spanHead !== null} · key bytes `
  + `${spanDisk === null ? 'n/a' : Buffer.byteLength(spanDisk.key)} · key sha256 `
  + `${spanDisk === null ? 'n/a' : sha(spanDisk.key).slice(0, 16)} · disk===HEAD ${sliceOk}`,
  sliceOk);

const libOk = LIB_DISK === LIB_HEAD;
leg('C2', 'THE SHARED LIB IS PINNED TOO, because a lib is a MOVING SUBJECT unless pinned: '
  + `${LIB_REL} must be byte-identical between the working tree and HEAD. It is imported, never `
  + 'sliced or re-typed, so if this reddens every figure below is from unknown bytes',
  `lib bytes ${Buffer.byteLength(LIB_DISK)} · sha256 ${sha(LIB_DISK).slice(0, 16)} · `
  + `disk===HEAD ${libOk} · last touched ${git(['log', '-1', '--format=%h %ad', '--date=short', '--', LIB_REL]).trim()}`,
  libOk);

if (!sliceOk || !libOk) {
  say(renderTail({ legs, preds }));
  say('');
  say('REFUSED before any figure: a subject is not byte-identical to its committed bytes.');
  write(join(REPO, OWN_DIR_REL, 'captures', 'refusal.txt'),
    `REFUSED at ${new Date().toISOString()} · sliceOk=${sliceOk} libOk=${libOk}\n`);
  process.exitCode = 2;
  throw new Error('subject pin failed — no figure is reported from an unpinned subject');
}

// ─── the four readers, as one generated module over the pinned slice ────────────────────────────
const GEN_SRC = `// GENERATED by ${OWN_DIR_REL}drive.mjs at rev ${REV}.
// Everything between the markers is a VERBATIM SLICE of ${SUBJECT_REL} as committed at HEAD,
// pinned byte-for-byte by leg C1. The only hand-written line here is \`blankAll\`, which is
// unit-594's cure vehicle, carried over unchanged.
// ── SLICE BEGINS ──
${spanDisk.oneLine}
${spanDisk.key}
// ── SLICE ENDS ──
const blankAll = (t) => t.split('\\n').map(blankLiterals).join('\\n');
export const published = {
  blankLiterals, blankAll, isComment, FS_CANDIDATES, CALL_RE,
  importedNames, paramBoundNames, declaredNames, unboundCalls,
};
`;
const GEN_PATH = join(TMP, 'keys.mjs');
write(GEN_PATH, GEN_SRC);
const { published } = await import(pathToFileURL(GEN_PATH).href);
const { blankAll, FS_CANDIDATES } = published;
const FS = new Set(FS_CANDIDATES);
const READERS = ['importedNames', 'declaredNames', 'paramBoundNames'];
const namesOf = (reader, text) => {
  const r = published[reader](text);
  return new Set(r instanceof Map ? [...r.keys()] : [...r]);
};
/** The three cure variants. One function apart, by construction. */
const BLANKERS = {
  published: (t) => t,
  handCured: (t) => blankAll(t),
  libCured: (t) => stripSource(t, true),
};

// ─── the corpus, re-walked rather than assumed at 829 ───────────────────────────────────────────
const walk = (absDir, relDir, acc) => {
  for (const e of readdirSync(absDir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const abs = join(absDir, e.name);
    const rel = `${relDir}${e.name}`;
    if (e.isDirectory()) { walk(abs, `${rel}/`, acc); continue; }
    if (e.isFile() && e.name.endsWith('.mjs')) acc.push({ abs, rel });
  }
  return acc;
};
const mjs = walk(join(REPO, RESEARCH_REL), RESEARCH_REL, []);
const texts = new Map(mjs.map((f) => [f.rel, readFileSync(f.abs, 'utf8')]));
const N = texts.size;

// ─── C3 — the invariants every figure below rests on ────────────────────────────────────────────
const lenBad = [];
const lineBad = [];
const idemBad = [];
for (const [rel, text] of texts) {
  const L = stripSource(text, true);
  if (L.length !== text.length) lenBad.push(rel);
  if (L.split('\n').length !== text.split('\n').length) lineBad.push(rel);
  if (stripSource(L, true) !== L) idemBad.push(rel);
}
leg('C3', 'THE INVARIANTS, MEASURED OVER THE WHOLE CORPUS rather than read off the lib\'s docblock: '
  + '`stripSource(t,true)` must be the SAME LENGTH as `t` (positional attribution below indexes one '
  + 'against the other), must have the same LINE COUNT (`unboundCalls` reports line numbers), and '
  + 'must be idempotent (`unboundCalls` blanks its own lines, so pre-blanked text is blanked twice)',
  `files ${N} · length violations ${lenBad.length} ${JSON.stringify(lenBad.slice(0, 5))} · `
  + `line-count violations ${lineBad.length} ${JSON.stringify(lineBad.slice(0, 5))} · `
  + `idempotence violations ${idemBad.length} ${JSON.stringify(idemBad.slice(0, 5))}`,
  lenBad.length === 0 && lineBad.length === 0 && idemBad.length === 0);

// ─── positional attribution (d): classify a character offset in the raw text ────────────────────
/**
 * Three same-length blankings per file: `H` hand-rolled, `L` lib strings+comments, `C` lib comments
 * only. A position's class follows from which of them replaced it, so "inside a comment" and
 * "inside a multi-line template" are read off offsets, never off a sample by eye.
 */
const blankingsOf = (text) => ({
  H: blankAll(text), L: stripSource(text, true), C: stripSource(text, false),
});
const classify = (text, b, i) => {
  if (b.C[i] === ' ' && text[i] !== ' ') return 'comment';
  const inString = (j) => j >= 0 && j < text.length
    && text[j] !== ' ' && text[j] !== '\n' && b.L[j] === ' ' && b.C[j] === text[j];
  if (!inString(i)) return 'code';
  let a = i;
  while (a - 1 >= 0 && (inString(a - 1) || text[a - 1] === '\n')) a -= 1;
  let z = i;
  while (z + 1 < text.length && (inString(z + 1) || text[z + 1] === '\n')) z += 1;
  return text.slice(a, z + 1).includes('\n') ? 'multiline-string' : 'single-line-string';
};
/**
 * Every offset at which `name` appears as a whole identifier.
 *
 * RUN 0 CRASHED HERE, and the cause is a finding rather than a typo: `$` is a legal JS identifier
 * — `declaredNames` binds it — and interpolated RAW into a pattern it is the END ANCHOR. The
 * resulting regex matches the EMPTY STRING at end of input, `g` never advances `lastIndex` past a
 * zero-length match, and `acc.push` ran until `RangeError: Invalid array length`. Fixed by escaping
 * the name AND by refusing to loop on a zero-length match; `C7` reports how many bound names in the
 * corpus carry a metacharacter, so the population behind the crash is a figure and not an anecdote.
 * Run 0's first failure text is committed at `captures/run0-crash.txt`.
 */
const RE_META = /[.*+?^${}()|[\]\\]/;
const occurrences = (text, name) => {
  const re = new RegExp(`(?<![.\\w$])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w$])`, 'g');
  const acc = [];
  for (let m = re.exec(text); m !== null; m = re.exec(text)) {
    acc.push(m.index);
    if (m[0].length === 0) break;
  }
  return acc;
};
const lineOf = (text, i) => text.slice(0, i).split('\n').length;

// ─── P1a..P1d — per-reader agreement, and the narrow key that decides anything ──────────────────
const disagree = { importedNames: [], declaredNames: [], paramBoundNames: [] };
const disagreeFS = { importedNames: [], declaredNames: [], paramBoundNames: [] };
/** `{ rel, reader, name, class, line }` for every name the hand cure binds and the lib cure drops. */
const drops = [];
/** The same, in the other direction: bound by the lib cure and not by the hand cure. */
const adds = [];
const setEq = (a, b) => a.size === b.size && [...a].every((x) => b.has(x));
/** Every name either cure binds anywhere in the corpus — `C7`'s population. */
const allNames = new Set();
for (const [rel, text] of texts) {
  const b = blankingsOf(text);
  for (const reader of READERS) {
    const h = namesOf(reader, b.H);
    const l = namesOf(reader, b.L);
    for (const n of h) allNames.add(n);
    for (const n of l) allNames.add(n);
    if (!setEq(h, l)) {
      disagree[reader].push(rel);
      const hOnly = [...h].filter((n) => !l.has(n));
      const lOnly = [...l].filter((n) => !h.has(n));
      if (hOnly.some((n) => FS.has(n)) || lOnly.some((n) => FS.has(n))) disagreeFS[reader].push(rel);
      for (const name of hOnly) {
        // The occurrence that mattered: the first at which the two blankings part company.
        const at = occurrences(text, name).find((i) => b.L[i] === ' ' && b.H[i] === text[i]);
        drops.push({
          rel, reader, name, fs: FS.has(name),
          class: at === undefined ? 'unlocated' : classify(text, b, at),
          line: at === undefined ? null : lineOf(text, at),
        });
      }
      for (const name of lOnly) {
        const at = occurrences(text, name).find((i) => b.H[i] === ' ' && b.L[i] === text[i]);
        adds.push({
          rel, reader, name, fs: FS.has(name),
          survivesVerbatim: at !== undefined,
          class: at === undefined ? 'unlocated' : classify(text, b, at),
          line: at === undefined ? null : lineOf(text, at),
        });
      }
    }
  }
}
const agree = (reader) => N - disagree[reader].length;

pred('P1a', 'IMPORT STATEMENTS ARE A HEAVY SHAPE: `importedNames` agrees between the two cures on '
  + '>= 0.90*N files, because a comment or string carrying a WHOLE import statement is rare',
  `N ${N} · floor ${Math.ceil(0.9 * N)} · agree ${agree('importedNames')} · disagree `
  + `${disagree.importedNames.length} ${JSON.stringify(disagree.importedNames.slice(0, 6))}`,
  agree('importedNames') >= Math.ceil(0.9 * N));

pred('P1b', 'THE LOUD FIGURE, REGISTERED IN THE DIRECTION THAT MAKES MY OWN CANDIDATE LOOK NOISIER: '
  + '`declaredNames` matches `(const|let|var|function|class) NAME` ANYWHERE in the text, so ordinary '
  + 'prose and commented-out code bind names under the hand cure and not under the lib cure. '
  + 'DISAGREEMENT >= 50 files',
  `disagree ${disagree.declaredNames.length} of ${N} · agree ${agree('declaredNames')} · sample `
  + `${JSON.stringify(disagree.declaredNames.slice(0, 6))}`,
  disagree.declaredNames.length >= 50);

pred('P1c', '`paramBoundNames` disagrees on >= 1 and <= 0.10*N files — a destructuring-parameter '
  + 'shape inside a comment or a fixture string is real but not common',
  `disagree ${disagree.paramBoundNames.length} of ${N} · ceiling ${Math.floor(0.1 * N)} · sample `
  + `${JSON.stringify(disagree.paramBoundNames.slice(0, 6))}`,
  disagree.paramBoundNames.length >= 1 && disagree.paramBoundNames.length <= Math.floor(0.1 * N));

const fsFiles = [...new Set(READERS.flatMap((r) => disagreeFS[r]))];
pred('P1d', 'THE NARROW KEY, AND THE ONLY ONE THAT DECIDES ANYTHING: restricted to the subject\'s '
  + 'own `FS_CANDIDATES` vocabulary — the only names that can move the exclusion set — the three '
  + 'readers disagree on <= 5 files. P1b\'s figure is loud and irrelevant; this one is small and '
  + 'load-bearing, so it is registered separately rather than folded into it',
  `files with an FS-name disagreement ${fsFiles.length} ${JSON.stringify(fsFiles)} · per reader `
  + `${JSON.stringify(Object.fromEntries(READERS.map((r) => [r, disagreeFS[r].length])))}`,
  fsFiles.length <= 5);

// ─── P2 — the member list, keyed exactly as unit-594 keyed it ───────────────────────────────────
const fsBound = (set) => [...set].filter((n) => FS.has(n)).sort();
const membersUnder = (blanker) => {
  const acc = [];
  for (const [rel, text] of texts) {
    if (fsBound(namesOf('paramBoundNames', BLANKERS[blanker](text))).length > 0) acc.push(rel);
  }
  return acc.sort();
};
const pubMembers = membersUnder('published');
const handMembers = membersUnder('handCured');
const libMembers = membersUnder('libCured');
const sameList = JSON.stringify(libMembers) === JSON.stringify([UNIT512_REL]);
pred('P2', 'THE FIGURE DOES NOT MOVE, compared as a sorted MEMBER LIST and not a count: the `S4` '
  + 'key under the lib cure must be exactly unit-512\'s `arm-matchersubject.mjs` — the same single '
  + 'member unit-594 measured under the hand cure. A count can match with different members, and a '
  + 'member list survives the corpus growing',
  `published-key members ${pubMembers.length} ${JSON.stringify(pubMembers)} · hand-cured `
  + `${handMembers.length} ${JSON.stringify(handMembers)} · LIB-cured ${libMembers.length} `
  + `${JSON.stringify(libMembers)} · list===[unit-512] ${sameList}`,
  sameList);

// ─── P3 / P3b / P4 / P5 — the attributed differences ────────────────────────────────────────────
const byClass = (rows, cls, fsOnly) => rows.filter((r) => r.class === cls && (!fsOnly || r.fs));
const commentDrops = byClass(drops, 'comment', false);
const commentDropsFS = byClass(drops, 'comment', true);
const mlDrops = byClass(drops, 'multiline-string', false);
const mlDropsFS = byClass(drops, 'multiline-string', true);
const fmt = (rows, k = 8) => JSON.stringify(rows.slice(0, k)
  .map((r) => `${r.rel}:${r.line} ${r.reader} ${r.name}`));

pred('P3', 'COMMENT-EMBEDDED BINDINGS ARE REAL, and the hand-rolled blanker cannot reach them at '
  + 'all: `blankLiterals` blanks QUOTED spans only, so a binding written inside a comment still '
  + 'binds under unit-594\'s cure. >= 1 file, any name. Attributed by OFFSET, not by eye',
  `comment-attributed drops ${commentDrops.length} across `
  + `${new Set(commentDrops.map((r) => r.rel)).size} files · sample ${fmt(commentDrops)}`,
  commentDrops.length >= 1);

pred('P3b', 'AND IT IS LATENT, NOT LIVE — the same reading unit-594 gave its own defect: restricted '
  + 'to `FS_CANDIDATES`, the comment-embedded count is 0',
  `FS comment-attributed drops ${commentDropsFS.length} · sample ${fmt(commentDropsFS)}`,
  commentDropsFS.length === 0);

pred('P4', 'unit-594\'s DECLARED RESIDUAL IS LATENT TOO: restricted to `FS_CANDIDATES`, the count '
  + 'of multi-line-template-attributed disagreements is 0. MISS if >= 1 — in which case the residual '
  + 'unit-594 declared and did not repair is live in the tree today',
  `FS multi-line-template drops ${mlDropsFS.length} · all multi-line-template drops `
  + `${mlDrops.length} · sample ${fmt(mlDrops)}`,
  mlDropsFS.length === 0);

const addsLocated = adds.filter((r) => r.survivesVerbatim);
pred('P5', 'EVERY NAME THE LIB CURE BINDS THAT THE HAND CURE DOES NOT IS GENUINELY CODE, proved '
  + 'per occurrence rather than argued: the binding text must survive VERBATIM in '
  + '`stripSource(t,true)` output at that offset. Expected mechanism is `${…}` interpolation, which '
  + '`blankLiterals` blanks wholesale and the scanner correctly keeps. The COUNT is reported; the '
  + 'ATTRIBUTION is the falsifiable part',
  `lib-only bindings ${adds.length} · located as surviving code ${addsLocated.length} · classes `
  + `${JSON.stringify(Object.fromEntries([...new Set(adds.map((r) => r.class))]
    .map((c) => [c, adds.filter((r) => r.class === c).length])))} · sample ${fmt(adds)}`,
  adds.length === addsLocated.length);

// ─── KP1 / KP2 / KP3 — and what each can certify ────────────────────────────────────────────────
const FIX = join(TMP, 'fixtures');
mkdirSync(FIX, { recursive: true });
const FIXTURES = {
  KP1: 'const sample = `\nimport { rmSync } from \'node:fs\';\n`;\nrmSync(\'real\');\n',
  KP2: '// import { rmSync } from \'node:fs\';\nrmSync(\'real\');\n',
  KP3: 'import { rmSync } from \'node:fs\';\nrmSync(\'real\');\n',
};
const fixRows = {};
for (const [id, body] of Object.entries(FIXTURES)) {
  write(join(FIX, `${id}.mjs`), body);
  fixRows[id] = Object.fromEntries(Object.keys(BLANKERS).map((v) => [
    v, [...namesOf('importedNames', BLANKERS[v](body))],
  ]));
}
const boundIn = (id, v) => fixRows[id][v].includes('rmSync');

leg('KP1', 'PLANTED, AND DECLARED BUCKET-ONLY: a MULTI-LINE TEMPLATE carrying an import of an FS '
  + 'name must bind under the hand cure and NOT under the lib cure. Because P4 registers that the '
  + 'population has ZERO members of this shape, this KP cannot be drawn from the population — so it '
  + 'certifies that the comparison can SEE the shape and NOTHING about coverage of how the '
  + 'population spells it (Theseus 12-08 §3, filed this morning)',
  `hand-cured binds rmSync ${boundIn('KP1', 'handCured')} · lib-cured binds `
  + `${boundIn('KP1', 'libCured')} · published binds ${boundIn('KP1', 'published')}`,
  boundIn('KP1', 'handCured') === true && boundIn('KP1', 'libCured') === false);

const popDropFile = commentDropsFS[0] ?? commentDrops[0] ?? null;
leg('KP2', 'PLANTED, THEN RE-DRAWN FROM THE POPULATION IF ONE EXISTS: a commented-out import of an '
  + 'FS name must bind under the hand cure and not under the lib cure. The planted row certifies the '
  + 'bucket; the population row, when P3 finds one, is the half a planted KP cannot buy',
  `planted: hand ${boundIn('KP2', 'handCured')} lib ${boundIn('KP2', 'libCured')} · `
  + `population member ${popDropFile === null ? 'NONE FOUND — planted row is all this KP has' : `${popDropFile.rel}:${popDropFile.line} ${popDropFile.reader} ${popDropFile.name}`}`,
  boundIn('KP2', 'handCured') === true && boundIn('KP2', 'libCured') === false);

leg('KP3', 'THE NEGATIVE CONTROL, without which "binds fewer names" cannot be told from "stopped '
  + 'excluding genuine imports": a GENUINE top-level import of an FS name stays bound under ALL '
  + 'THREE variants. If this reddens, the lib cure scores for breaking the key',
  `published ${boundIn('KP3', 'published')} · hand-cured ${boundIn('KP3', 'handCured')} · `
  + `lib-cured ${boundIn('KP3', 'libCured')}`,
  boundIn('KP3', 'published') && boundIn('KP3', 'handCured') && boundIn('KP3', 'libCured'));

// ─── C4a — the cripple AS REGISTERED, graded in two separate halves ─────────────────────────────
const driveWith = (rival) => {
  const dis = { importedNames: 0, declaredNames: 0, paramBoundNames: 0 };
  let commentAttributed = 0;
  for (const [, text] of texts) {
    const b = blankingsOf(text);
    const R = rival(text);
    for (const reader of READERS) {
      const h = namesOf(reader, b.H);
      const l = namesOf(reader, R);
      if (!setEq(h, l)) {
        dis[reader] += 1;
        for (const name of [...h].filter((n) => !l.has(n))) {
          const at = occurrences(text, name).find((i) => R[i] === ' ' && b.H[i] === text[i]);
          if (at !== undefined && classify(text, b, at) === 'comment') commentAttributed += 1;
        }
      }
    }
  }
  return { dis, commentAttributed, agreeAll: READERS.every((r) => dis[r] === 0) };
};
const c4a = driveWith((t) => t);
leg('C4a-i', 'THE REGISTERED CRIPPLE\'S FIRST HALF: with the IDENTITY function substituted for '
  + '`stripSource`, the comment-attributed count must fall to 0 — raw text binds MORE, so nothing '
  + 'can be dropped for being in a comment',
  `comment-attributed drops under identity ${c4a.commentAttributed} (uncrippled `
  + `${commentDrops.length})`,
  c4a.commentAttributed === 0);
leg('C4a-ii', 'THE REGISTERED CRIPPLE\'S SECOND HALF, AND THE REGISTRATION IS WRONG: PREREG §5 says '
  + 'agreement must rise to N of N under identity. It cannot — identity collapses the rival onto '
  + '`published`, not onto `handCured`, so this measures quoted-fixture disagreement and not the '
  + 'harness. Graded AS REGISTERED and expected RED; C4b is the substitution C4 should have named',
  `per-reader disagreement under identity `
  + `${JSON.stringify(c4a.dis)} · agreement N of N ${c4a.agreeAll}`,
  c4a.agreeAll);

const c4b = driveWith((t) => blankAll(t));
leg('C4b', 'THE CRIPPLE C4 SHOULD HAVE NAMED: substitute `blankAll` for `stripSource` and the two '
  + 'sides become the SAME function, so every reader must agree on N of N and the comment-attributed '
  + 'count must be 0. That attributes every figure above to the BLANKER rather than to this harness. '
  + 'An uncrippled row sits beside it so the table is not all-green on a dead detector',
  `crippled: per-reader disagreement ${JSON.stringify(c4b.dis)} · comment-attributed `
  + `${c4b.commentAttributed} · agreement N of N ${c4b.agreeAll} || UNCRIPPLED: per-reader `
  + `${JSON.stringify(Object.fromEntries(READERS.map((r) => [r, disagree[r].length])))} · `
  + `comment-attributed ${commentDrops.length}`,
  c4b.agreeAll && c4b.commentAttributed === 0
  && READERS.some((r) => disagree[r].length > 0) && commentDrops.length > 0);

// ─── C5 / C6 — what this leg did to the tree, and what it ran ───────────────────────────────────
const u586After = hashTree(UNIT586_DIR_REL);
const keys = [...new Set([...Object.keys(u586Before), ...Object.keys(u586After)])];
const changed = keys.filter((k) => u586Before[k] !== undefined && u586After[k] !== undefined
  && u586Before[k] !== u586After[k]);
const added = keys.filter((k) => u586Before[k] === undefined);
const removed = keys.filter((k) => u586After[k] === undefined);
const insideRepo = written.filter((p) => p.startsWith(REPO)
  && !p.startsWith(join(REPO, OWN_DIR_REL, 'captures')));
leg('C5', 'NO WRITES INSIDE THE REPOSITORY, and the subject directory hashed before and after: this '
  + 'leg READS unit-586\'s committed driver and must not edit it. Scratch is `mkdtempSync` in '
  + '`os.tmpdir()`, asserted outside this repository at run time; neither subject is EXECUTED',
  `unit-586 files hashed ${Object.keys(u586Before).length} · changed ${changed.length} `
  + `${JSON.stringify(changed)} · added ${added.length} · removed ${removed.length} · scratch `
  + `${TMP} outside repo ${!TMP.startsWith(REPO)} · writes inside the repository outside my own `
  + `captures ${insideRepo.length} ${JSON.stringify(insideRepo)}`,
  changed.length === 0 && added.length === 0 && removed.length === 0
  && !TMP.startsWith(REPO) && insideRepo.length === 0);

const metaNames = [...allNames].filter((n) => RE_META.test(n)).sort();
leg('C7', 'THE POPULATION BEHIND RUN 0\'S CRASH, reported as a figure rather than left as a fixed '
  + 'typo: a name interpolated RAW into a pattern is a pattern, and `$` is a legal JS identifier that '
  + 'is also the END ANCHOR. This counts the bound names in the corpus carrying a regex '
  + 'metacharacter — every one of them would have mis-matched, and the subset that can match EMPTY '
  + 'hung the loop. Not an assertion of zero: this leg is ok when the figure is REPORTED with its '
  + 'members named',
  `distinct bound names ${allNames.size} · carrying a regex metacharacter ${metaNames.length} `
  + `${JSON.stringify(metaNames.slice(0, 12))} · run 0 first failure text `
  + `${join(OWN_DIR_REL, 'captures', 'run0-crash.txt')}`,
  metaNames.length >= 1);

const nodeSpawns = spawned.filter((s) => /^node\b/.test(s));
const MUTATING = /^git (add|commit|checkout|reset|rm|mv|clean|stash|push|merge|rebase|restore|switch|apply|init|clone|worktree)\b/;
const mutatingGit = spawned.filter((s) => MUTATING.test(s));
leg('C6', 'WHAT THIS LEG RAN, counted off the argv wrapper rather than asserted: no `node` spawn '
  + 'and no mutating `git` subcommand. The only `git` calls are `rev-parse`, `show` and `log`',
  `spawns ${spawned.length} · node ${nodeSpawns.length} · mutating git ${mutatingGit.length} · `
  + `argv ${JSON.stringify([...new Set(spawned.map((s) => s.split(' ').slice(0, 2).join(' ')))])}`,
  nodeSpawns.length === 0 && mutatingGit.length === 0);

// ─── the tail, and its own machine record ───────────────────────────────────────────────────────
say('');
const tail = renderTail({ legs, preds });
say(tail);

const CAP = join(REPO, OWN_DIR_REL, 'captures');
mkdirSync(CAP, { recursive: true });
writeFileSync(join(CAP, 'run.json'), `${JSON.stringify({
  unit: 'unit-597libblanker',
  rev: REV,
  at: new Date().toISOString(),
  corpus: { N, researchRel: RESEARCH_REL },
  shas: { subjectKeySlice: sha(spanDisk.key), lib: sha(LIB_DISK) },
  legs,
  preds,
  figures: {
    agree: Object.fromEntries(READERS.map((r) => [r, agree(r)])),
    disagree: Object.fromEntries(READERS.map((r) => [r, disagree[r].length])),
    disagreeFS: Object.fromEntries(READERS.map((r) => [r, disagreeFS[r].length])),
    fsDisagreeFiles: fsFiles,
    members: { published: pubMembers, handCured: handMembers, libCured: libMembers },
    drops: { total: drops.length, comment: commentDrops.length, commentFS: commentDropsFS.length, multiline: mlDrops.length, multilineFS: mlDropsFS.length },
    adds: { total: adds.length, located: addsLocated.length },
    names: { distinct: allNames.size, regexMeta: metaNames },
    cripples: { identity: c4a, blankAll: c4b },
  },
  dropRows: drops,
  addRows: adds,
  renderedTail: tail,
  stdout: out.join('\n'),
}, null, 2)}\n`);
say('');
say(`captures written: ${join(OWN_DIR_REL, 'captures', 'run.json')}`);
