// unit-594s4corpusleg — LEG 4's DRIVER for unit-586 `S4`'s corpus figure.
//
// REGISTERED IN `PREREG.md`, COMMITTED ALONE IN THIS DIRECTORY (`68f90370`) BEFORE THIS FILE
// EXISTED. T1–T5, KT1, KT2 and the declared limits are in that file and are NOT restated here as
// though this driver chose them.
//
// Decided while writing this driver, and declared because it is load-bearing:
//
//   (a) BOTH KEYS COME FROM ONE VERBATIM SLICE OF THE COMMITTED SUBJECT. The whole key section of
//       `unit-586round455restore-2026-12-07/addendum-parameter-bindings.mjs` — `blankLiterals`
//       through `unboundCalls` — is sliced as ONE contiguous byte range and pinned byte-for-byte
//       against `git show HEAD:<subject>` (`J2`). Nothing in it is re-typed. This is the class
//       *slicing the inputs but re-typing the verdict* applied in advance: the verdict logic is the
//       slice, and the only code this file adds is the cure.
//
//   (b) THE CURE IS EXPRESSED AS A COMPOSITION, NOT AN EDIT. The cure PREREG §2.2 asks for is
//       "blank before matching" inside each of the three readers. Driven here as
//       `reader(blankAll(text))` instead, so that published and cured differ by exactly one
//       composition over identical sliced bytes — the same controlled-comparison discipline the
//       subject's own `params: false | true` argument uses. That stand-in is only honest if
//       pre-blanking is equivalent to blanking inside, and the two places that could break the
//       equivalence are MEASURED over the whole corpus rather than argued: `blankAll` is idempotent
//       (`J3`, because `unboundCalls` blanks its own lines a second time) and `isComment` reads the
//       same verdict on a blanked line as on a raw one (`J6`, because `unboundCalls` filters on
//       `x.raw`, which pre-blanking changes). Either leg RED and the composition is not the cure.
//
//   (c) THE SUBJECT IS NEVER EXECUTED AND NEVER REPAIRED. This leg writes no file under
//       `unit-586*`; `KT2` measures that by hashing every file in that directory before and after.
//       The published `2 of 803` is left exactly as unit-586 published it. Curing the shipped
//       readers in place is a separate change, not this leg's figure.
//
//   (d) ONE FIGURE IS REPORTED THAT PREREG DID NOT REGISTER, and it is labelled as such in the
//       output: the corpus-wide count of files the CURED `unboundCalls` flags and the published one
//       does not. It carries no expectation and no floor. Inventing one after seeing the corpus
//       would be a guess dressed as a prediction.

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { measured, renderTail } from '../lib/verdict.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const OWN_DIR_REL = 'docs/research/unit-594s4corpusleg-2026-12-08/';
const SUBJECT_REL = 'docs/research/unit-586round455restore-2026-12-07/addendum-parameter-bindings.mjs';
const UNIT586_DIR_REL = 'docs/research/unit-586round455restore-2026-12-07/';
const UNIT512_REL = 'docs/research/unit-512matchersubject-2026-11-24/arm-matchersubject.mjs';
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
const say = (s) => { process.stdout.write(`${s}\n`); };

const REV = git(['rev-parse', 'HEAD']).trim();
say(`unit-594s4corpusleg leg 4 · rev ${REV.slice(0, 8)}`);
say('');

// ─── the scratch tree, outside the repository ────────────────────────────────────────────────────
const TMP = mkdtempSync(join(tmpdir(), 'unit594-'));
if (TMP.startsWith(REPO)) throw new Error(`scratch tree landed inside the repository: ${TMP}`);

// ─── `KT2`'s BEFORE snapshot, taken before this driver writes anything at all ───────────────────
/** Every file in `relDir`, recursively, by sha256 — not just the `.mjs` the census walks. */
const hashTree = (relDir) => {
  const out = {};
  const all = (absDir, rel) => {
    for (const e of readdirSync(absDir, { withFileTypes: true })) {
      const abs = join(absDir, e.name);
      if (e.isDirectory()) { all(abs, `${rel}${e.name}/`); continue; }
      if (e.isFile()) out[`${rel}${e.name}`] = sha(readFileSync(abs));
    }
  };
  all(join(REPO, relDir), relDir);
  return out;
};
const u586Before = hashTree(UNIT586_DIR_REL);

// ─── (a) slice both keys out of the committed subject, verbatim ──────────────────────────────────
const SUBJ_DISK = readFileSync(join(REPO, SUBJECT_REL), 'utf8');
const SUBJ_HEAD = git(['show', `HEAD:${SUBJECT_REL}`]);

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

leg('J2', 'THE SLICE IS PINNED, NOT TRUSTED: the whole key section of the subject (`blankLiterals` '
  + 'through `unboundCalls`) is taken as ONE contiguous byte range and must be byte-identical '
  + 'between the working tree and `git show HEAD:<subject>`. Nothing in either key is re-typed by '
  + 'this file; if this leg is RED the comparison below is between a slice and an edit',
  `slice found on disk ${spanDisk !== null} · found at HEAD ${spanHead !== null} · key bytes `
  + `${spanDisk === null ? 'n/a' : Buffer.byteLength(spanDisk.key)} · key sha256 `
  + `${spanDisk === null ? 'n/a' : sha(spanDisk.key).slice(0, 16)} · oneLine sha256 `
  + `${spanDisk === null ? 'n/a' : sha(spanDisk.oneLine).slice(0, 16)} · disk===HEAD ${sliceOk}`,
  sliceOk);

if (!sliceOk) {
  say(renderTail({ legs, preds }));
  say('');
  say('REFUSED before any figure: the sliced key is not byte-identical to the committed subject.');
  process.exitCode = 1;
  throw new Error('slice pin failed — no figure is reported from an unpinned slice');
}

// One generated module. Published and cured differ by exactly one composition over these bytes.
const GEN_SRC = `// GENERATED by unit-594s4corpusleg/leg4-drive.mjs at rev ${REV}.
// Everything between the two markers below is a VERBATIM SLICE of ${SUBJECT_REL} as committed at
// HEAD, pinned byte-for-byte by leg J2. The only hand-written code in this file is the cure.
// ── SLICE BEGINS ──
${spanDisk.oneLine}
${spanDisk.key}
// ── SLICE ENDS ──
const blankAll = (t) => t.split('\\n').map(blankLiterals).join('\\n');
export const published = {
  blankLiterals, blankAll, isComment, FS_CANDIDATES, CALL_RE,
  importedNames, paramBoundNames, declaredNames, unboundCalls,
};
export const cured = {
  importedNames: (t) => importedNames(blankAll(t)),
  paramBoundNames: (t) => paramBoundNames(blankAll(t)),
  declaredNames: (t) => declaredNames(blankAll(t)),
  unboundCalls: (t, o) => unboundCalls(blankAll(t), o),
};
`;
const GEN_PATH = join(TMP, 'keys.mjs');
write(GEN_PATH, GEN_SRC);
const { published, cured } = await import(pathToFileURL(GEN_PATH).href);
const { blankAll, isComment, FS_CANDIDATES } = published;
const fsBound = (set) => [...set].filter((n) => FS_CANDIDATES.includes(n)).sort();

// ─── the corpus, re-walked rather than assumed at 803 ────────────────────────────────────────────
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

// ─── (b) the two legs that make the composition an honest stand-in for blanking inside ──────────
let idemViolations = [];
let commentViolations = [];
let linesChecked = 0;
for (const [rel, text] of texts) {
  const once = blankAll(text);
  if (blankAll(once) !== once) idemViolations.push(rel);
  const rawLines = text.split('\n');
  const blankedLines = once.split('\n');
  for (let i = 0; i < rawLines.length; i += 1) {
    linesChecked += 1;
    if (isComment(rawLines[i]) !== isComment(blankedLines[i])) {
      if (commentViolations.length < 12) commentViolations.push(`${rel}:${i + 1}`);
      else commentViolations.push('…');
    }
  }
}
commentViolations = commentViolations.filter((v, i, a) => v !== '…' || a.indexOf('…') === i);

leg('J3', 'IDEMPOTENCE, MEASURED OVER THE WHOLE CORPUS, not argued: `unboundCalls` blanks its own '
  + 'lines, so feeding it pre-blanked text blanks twice. `blankAll(blankAll(t)) === blankAll(t)` '
  + 'must hold for every walked file or `unboundCalls(blankAll(t))` is not the same key as blanking '
  + 'inside the three readers',
  `files checked ${texts.size} · idempotence violations ${idemViolations.length} `
  + `${JSON.stringify(idemViolations.slice(0, 8))}`,
  idemViolations.length === 0);

leg('J6', 'THE OTHER HALF OF THE EQUIVALENCE, and the one an argument would have missed: '
  + '`unboundCalls` filters comment lines on `x.raw`, which pre-blanking REPLACES. `isComment` must '
  + 'read the same verdict on the blanked line as on the raw one, for every line of every walked '
  + 'file, or the cured key drops or admits lines the in-reader cure would not',
  `lines checked ${linesChecked} across ${texts.size} files · disagreements `
  + `${commentViolations.length} ${JSON.stringify(commentViolations.slice(0, 12))}`,
  commentViolations.length === 0);

// ─── T1 / T2 — the corpus figure, both keys ──────────────────────────────────────────────────────
const pubMembers = [];
const curMembers = [];
const pubSamples = [];
const curSamples = [];
for (const [rel, text] of texts) {
  const p = fsBound(published.paramBoundNames(text));
  const c = fsBound(cured.paramBoundNames(text));
  if (p.length > 0) { pubMembers.push(rel); pubSamples.push(`${rel} [${p.join(',')}]`); }
  if (c.length > 0) { curMembers.push(rel); curSamples.push(`${rel} [${c.join(',')}]`); }
}
const subjInPub = pubMembers.includes(SUBJECT_REL);
const subjInCur = curMembers.includes(SUBJECT_REL);

pred('T1', 'THE DECLARED KNOWN POSITIVE, NAMED IN ADVANCE AND DROPPED: unit-586\'s own driver is '
  + 'entry 2 of its published `2 of 803` BECAUSE `paramBoundNames` reads its fixture SOURCE STRINGS '
  + 'as code. The cured key must drop it and the published key must still carry it — a key returning '
  + 'a smaller number needs a known positive before the smaller number is a finding',
  `subject under published key: ${subjInPub} · under cured key: ${subjInCur} · published fsPars `
  + `${JSON.stringify(fsBound(published.paramBoundNames(texts.get(SUBJECT_REL) ?? '')))} · cured `
  + `fsPars ${JSON.stringify(fsBound(cured.paramBoundNames(texts.get(SUBJECT_REL) ?? '')))}`,
  subjInPub === true && subjInCur === false);

pred('T2', 'THE RE-MEASURED CORPUS FIGURE IS 1 — graded against the bound PREREG registered '
  + '(`1 <= cured < 2`) and NOT re-keyed to today\'s population. The published figure is re-driven '
  + 'at today\'s corpus and reported beside it rather than assumed still 2 of 803: the corpus has '
  + 'grown since 12-07 and the comparison is reported at both populations',
  `.mjs walked TODAY ${mjs.length} (unit-586 published 803) · published-key members TODAY `
  + `${pubMembers.length} ${JSON.stringify(pubSamples)} · CURED-key members `
  + `${curMembers.length} ${JSON.stringify(curSamples)}`,
  measured(curMembers, (m) => m.length >= 1 && m.length < 2));

leg('J4', 'T2\'S FLOOR, RE-VERIFIED RATHER THAN CARRIED: PREREG §4 declared that the floor of 1 '
  + 'rests on unit-512\'s binding being a real parameter binding and that THAT FIRE DID NOT CHECK '
  + 'IT. Checked here — the binding must survive blanking, which is what "real code" means for this '
  + 'reader',
  `unit-512 under published key ${pubMembers.includes(UNIT512_REL)} · under cured key `
  + `${curMembers.includes(UNIT512_REL)} · cured fsPars `
  + `${JSON.stringify(fsBound(cured.paramBoundNames(texts.get(UNIT512_REL) ?? '')))}`,
  pubMembers.includes(UNIT512_REL) && curMembers.includes(UNIT512_REL));

// ─── T3 / T4 / KT1 — the three fixtures ──────────────────────────────────────────────────────────
const FIX = join(TMP, 'fixtures');
mkdirSync(FIX, { recursive: true });
const FIXTURES = {
  T3: 'const sample = "import(\'node:fs\').then(({ rmSync }) => rmSync(\'x\'))";\n'
    + 'rmSync(\'real\');\n',
  T4: 'const sample = `\nimport(\'node:fs\').then(({ rmSync }) => rmSync(\'x\'))\n`;\n'
    + 'rmSync(\'real\');\n',
  KT1: "import { rmSync } from 'node:fs';\nrmSync('y');\n",
};
const fixtureRows = {};
for (const [id, body] of Object.entries(FIXTURES)) {
  write(join(FIX, `${id}.mjs`), body);
  const p = published.unboundCalls(body, { params: true });
  const c = cured.unboundCalls(body, { params: true });
  fixtureRows[id] = {
    publishedFlags: p.length > 0,
    curedFlags: c.length > 0,
    publishedHits: p.map((h) => `${h.name}@${h.n}`),
    curedHits: c.map((h) => `${h.name}@${h.n}`),
    publishedFsPars: fsBound(published.paramBoundNames(body)),
    curedFsPars: fsBound(cured.paramBoundNames(body)),
  };
}

pred('T3', 'THE DEFECT ITSELF, ON A FIXTURE: a file whose ONLY `fs` binding sits inside a '
  + 'single-line string literal, with a real `rmSync(\'real\')` call beside it. The published key '
  + 'reads the quoted binding as code, puts `rmSync` in the EXCLUSION set and therefore DELETES a '
  + 'real destructive-call finding; the cured key must flag it',
  `published flags ${fixtureRows.T3.publishedFlags} (fsPars `
  + `${JSON.stringify(fixtureRows.T3.publishedFsPars)}) · cured flags `
  + `${fixtureRows.T3.curedFlags} hits ${JSON.stringify(fixtureRows.T3.curedHits)}`,
  fixtureRows.T3.publishedFlags === false && fixtureRows.T3.curedFlags === true);

pred('T4', 'THE DECLARED RESIDUAL, DRIVEN RATHER THAN OMITTED: the SAME binding written inside a '
  + 'MULTI-LINE TEMPLATE is still mis-excluded by the cured key, because `blankLiterals` resets its '
  + 'quote state at every line by construction, so line 2 of the template is handed to the reader '
  + 'as raw code. Registered as surviving — the cure is incomplete against the very shape that '
  + 'produced `S4`\'s entry 2, and that is reported here, not fixed silently',
  `published flags ${fixtureRows.T4.publishedFlags} · cured flags ${fixtureRows.T4.curedFlags} `
  + `(cured fsPars ${JSON.stringify(fixtureRows.T4.curedFsPars)}) · cured hits `
  + `${JSON.stringify(fixtureRows.T4.curedHits)}`,
  fixtureRows.T4.curedFlags === false && fixtureRows.T4.curedFsPars.length > 0);

pred('KT1', 'CONTROL — blanking drops no true positive: a fixture whose binding is a GENUINE '
  + 'code import must be excluded by BOTH keys. Without this row, a cured key that simply flagged '
  + 'more things would look like a cure',
  `published flags ${fixtureRows.KT1.publishedFlags} · cured flags ${fixtureRows.KT1.curedFlags}`,
  fixtureRows.KT1.publishedFlags === false && fixtureRows.KT1.curedFlags === false);

// ─── T5 — what the cure does to `importedNames`' values ──────────────────────────────────────────
const impPub = published.importedNames(SUBJ_DISK);
const impCur = cured.importedNames(SUBJ_DISK);
const keysPub = [...impPub.keys()].sort();
const keysCur = [...impCur.keys()].sort();
const keysSame = JSON.stringify(keysPub) === JSON.stringify(keysCur);
const specifierKeys = keysPub.filter((k) => impPub.get(k) !== 'require');
const blankedValues = specifierKeys.filter((k) => /^\s*$/.test(String(impCur.get(k) ?? '')));
const nonBlankPublished = specifierKeys.filter((k) => !/^\s*$/.test(String(impPub.get(k) ?? '')));

pred('T5', 'THE CENSUSED TRAP, NOW MEASURED: blanking keeps a literal\'s QUOTE characters and '
  + 'blanks its contents, so `importedNames`\' KEYS (which live in braces) survive intact while its '
  + 'VALUES (the module specifier) become whitespace. Scoped to specifier-derived entries — the '
  + '`require` form\'s value is a literal, not a slice of source. `unboundCalls` only ever calls '
  + '`imports.has(name)`, and this directory\'s committed census found 0 of 7 consumers reading the '
  + 'values, so this is a latent trap the cure must DECLARE dead, not a live defect',
  `keys published ${keysPub.length} · keys cured ${keysCur.length} · keys identical ${keysSame} `
  + `· specifier entries ${specifierKeys.length} · of those, published non-blank `
  + `${nonBlankPublished.length} · cured blank ${blankedValues.length} · sample `
  + `${JSON.stringify(specifierKeys.slice(0, 4).map((k) => [k, impPub.get(k), impCur.get(k)]))}`,
  keysSame && specifierKeys.length > 0
    && nonBlankPublished.length === specifierKeys.length
    && blankedValues.length === specifierKeys.length);

// ─── (d) ONE FIGURE PREREG DID NOT REGISTER. No expectation, no floor. ──────────────────────────
const newlyFlagged = [];
for (const [rel, text] of texts) {
  const p = published.unboundCalls(text, { params: true });
  const c = cured.unboundCalls(text, { params: true });
  if (c.length > 0 && p.length === 0) newlyFlagged.push(`${rel} ${JSON.stringify(c.slice(0, 2).map((h) => `${h.name}@${h.n}`))}`);
}
pred('T6', 'REPORTED WITH NO EXPECTATION AND NO FLOOR, AND NOT REGISTERED IN PREREG — said so in '
  + 'the output rather than slipped in as though it had been: how many walked files the CURED '
  + '`unboundCalls` flags that the published one does not. These are the destructive-call findings '
  + 'the quoted-binding defect was deleting corpus-wide. Inventing a floor after walking the corpus '
  + 'would be a guess dressed as a prediction',
  `files newly flagged by the cured key: ${newlyFlagged.length} of ${mjs.length} · `
  + `${JSON.stringify(newlyFlagged.slice(0, 20))}`,
  null);

// ─── KT2 / guards ────────────────────────────────────────────────────────────────────────────────
const u586After = hashTree(UNIT586_DIR_REL);
const u586Changed = Object.keys(u586After).filter((k) => u586Before[k] !== u586After[k]);
const u586Added = Object.keys(u586After).filter((k) => !(k in u586Before));
const u586Removed = Object.keys(u586Before).filter((k) => !(k in u586After));
const writesInRepo = written.filter((p) => p.startsWith(REPO));

pred('KT2', 'CONTROL — NO PUBLISHED CAPTURE IS TOUCHED, measured by hashing EVERY file under '
  + 'unit-586\'s directory before and after this run and comparing, not by promising. The standing '
  + 'blocker on this leg was that re-running leg 3\'s driver would overwrite committed captures: '
  + 'this leg writes its own figures in its own directory',
  `unit-586 files hashed ${Object.keys(u586After).length} · changed ${u586Changed.length} `
  + `${JSON.stringify(u586Changed)} · added ${u586Added.length} ${JSON.stringify(u586Added)} `
  + `· removed ${u586Removed.length} · writes by this driver ${written.length}, of which inside the `
  + `repository ${writesInRepo.length} ${JSON.stringify(writesInRepo.map((p) => p.slice(REPO.length)))}`,
  u586Changed.length === 0 && u586Added.length === 0 && u586Removed.length === 0);

const pkgDiff = git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();
leg('J0', 'nothing under `packages/` was read or written, read inside this driver\'s own tail',
  `git diff --stat HEAD -- packages/ : ${pkgDiff.length === 0 ? 'EMPTY' : JSON.stringify(pkgDiff)}`,
  pkgDiff.length === 0);

const porcelain = () => git(['status', '--porcelain', '-z']).split('\0')
  .filter((s) => s.length > 0)
  .map((s) => ({ code: s.slice(0, 2), path: s.slice(3) }));
const after = porcelain();
const outside = after.filter((e) => !e.path.startsWith(OWN_DIR_REL));
leg('J1', 'tree hygiene, NUL-delimited and slice(3) PER RECORD: nothing outside this unit\'s own '
  + 'directory is dirty at the end of the run',
  `porcelain ${after.length} ${JSON.stringify(after.map((e) => `${e.code}|${e.path}`))} · outside `
  + `${OWN_DIR_REL}: ${outside.length} ${JSON.stringify(outside.map((e) => e.path))}`,
  outside.length === 0);

const nodeSpawns = spawned.filter((s) => /^node\s/.test(s));
const mutating = spawned.filter((s) => /^git (checkout|reset|clean|rm|mv|commit|stash|restore|apply|revert)\b/.test(s));
leg('J5', 'NEITHER SUBJECT IS EXECUTED and no mutating git subcommand runs: the readers are graded '
  + 'by passing BYTES to a sliced copy in a scratch tree outside the repository. Every child argv is '
  + 'recorded by the wrapper that spawns it, so this is read off the tail and not asserted',
  `child argvs ${spawned.length} · node spawns ${nodeSpawns.length} · mutating git `
  + `${mutating.length} ${JSON.stringify(mutating)} · scratch ${JSON.stringify(TMP)} · outside repo `
  + `${!TMP.startsWith(REPO)} · generated module sha256 ${sha(GEN_SRC).slice(0, 16)}`,
  nodeSpawns.length === 0 && mutating.length === 0 && !TMP.startsWith(REPO));

// ─── capture ─────────────────────────────────────────────────────────────────────────────────────
const CAP = join(HERE, 'captures');
mkdirSync(CAP, { recursive: true });
write(join(CAP, 'leg4.json'), `${JSON.stringify({
  rev: REV,
  clock: new Date().toISOString(),
  slice: {
    subject: SUBJECT_REL,
    keyBytes: Buffer.byteLength(spanDisk.key),
    keySha256: sha(spanDisk.key),
    oneLineSha256: sha(spanDisk.oneLine),
    diskEqualsHead: sliceOk,
    generatedModuleSha256: sha(GEN_SRC),
  },
  corpus: {
    walkedToday: mjs.length,
    unit586Published: 803,
    publishedKeyMembers: pubMembers,
    publishedKeySamples: pubSamples,
    curedKeyMembers: curMembers,
    curedKeySamples: curSamples,
  },
  equivalence: {
    filesChecked: texts.size,
    idempotenceViolations: idemViolations,
    linesChecked,
    isCommentDisagreements: commentViolations,
  },
  fixtures: fixtureRows,
  importedNamesValues: {
    keysPublished: keysPub,
    keysCured: keysCur,
    keysIdentical: keysSame,
    specifierEntries: specifierKeys.length,
    publishedNonBlank: nonBlankPublished.length,
    curedBlank: blankedValues.length,
  },
  unregisteredFigure: { newlyFlaggedByCuredKey: newlyFlagged },
  guards: {
    pkgDiff, porcelain: after, spawned, written, tmp: TMP,
    unit586FilesHashed: Object.keys(u586After).length,
    unit586Changed: u586Changed, unit586Added: u586Added, unit586Removed: u586Removed,
  },
}, null, 2)}\n`);

say(renderTail({ legs, preds }));
say('');
say('captures/leg4.json written');
process.exitCode = legs.some((l) => l.ok === false) ? 1 : 0;
