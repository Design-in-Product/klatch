// unit-586round455restore — grade Theseus's §1 sentence about round455's restore arm, and census
// the class it belongs to.
//
// REGISTERED IN THIS DOCBLOCK, COMMITTED BEFORE THIS FILE IS RUN. `PREREG.md` (`bd0eb311`, alone in
// this directory at that commit) carries P0–P5 and G0–G4. What is registered HERE is only what was
// decided while writing the driver and is therefore not in that file:
//
//   (a) P4's token key will match COMMENTS. The subject's line 74 says "indiscriminate about
//       authorship" in prose. My PREREG registered "authorship/ownership/mtime tests ANYWHERE in
//       the file ... 0" with a token list as the operationalisation, and the token `author` is
//       present. So P4 as registered is going to MISS, and I am saying so before the run rather
//       than after it. The driver reports BOTH the registered figure (raw, anywhere) and the
//       figure the claim was actually about (non-comment lines only). P4 is graded on what I
//       registered, not on the one that flatters it.
//
//   (b) KN2, an unregistered control, reported and NOT predicted. `import * as fs` + `fs.rmSync()`
//       must NOT be a census member: a bare `/\brmSync\s*\(/` would flag it, because `\b` sits
//       between the `.` and the `r`. The key uses `(?<![.\w$])` for that reason. KN2 exists to
//       drive the FALSE-POSITIVE direction, which KP and KN (both registered) do not reach — they
//       only grade the true-positive and true-negative arms. Added while writing the key, so it is
//       reported as a control and carries no prediction.
//
//   (d) G2 is keyed on NODE SPAWNS, not on "any argv naming the subject", and the raw count is
//       reported beside it. This driver runs `git log -- <subject>` to answer P0, so an argv
//       naming the subject is EXPECTED and non-zero; an undifferentiated containment match would
//       fuse "mentions the subject" with "executes the subject" and redden G2 for the wrong
//       reason. Caught while writing the key, before the run, and written down here rather than
//       discovered in the output.
//
//   (c) P3's "filter sites inside the `restore` body" is measured LINE-LOCALLY — every line
//       mentioning `RESTORABLE`, with its text printed — and NOT by slicing the function body.
//       This repo's pre-commit gate forbids a new hand-rolled brace-balance body slicer, and the
//       gate is right: a slicer here would be a new instrument graded by nothing. The cost is that
//       "inside the body" is evidenced by the printed lines rather than proven by a parse, and the
//       reader can check it because the lines are printed verbatim.
//
// THE SUBJECT IS NEVER EXECUTED. It drives 8 subjects with `cwd: REPO` and checks out whatever goes
// dirty in each window; running it to study it would BE the hazard. `G2` records every child argv
// this driver spawns and refuses unless the subject's path appears in none of them.

import { execFileSync } from 'node:child_process';
import {
  mkdirSync, mkdtempSync, readFileSync, readdirSync, statSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { measured, renderTail } from '../lib/verdict.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const OWN_DIR_REL = 'docs/research/unit-586round455restore-2026-12-07/';
const SUBJECT_REL = 'docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs';
const SUBJECT_DIR_REL = 'docs/research/round455-instruments/';
const RESEARCH_REL = 'docs/research/';

// ─── spawn ledger: every child process this driver starts, by argv. G2 reads this. ───────────────
const spawned = [];
const run = (file, args, opts = {}) => {
  spawned.push([file, ...args].join(' '));
  return execFileSync(file, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opts });
};
const git = (args) => run('git', args, { cwd: REPO });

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
say(`unit-586round455restore · rev ${REV.slice(0, 8)}`);
say('');

// ─── G1a: tree snapshot BEFORE anything. NUL-delimited, slice(3) per RECORD. ─────────────────────
// Never a fixed offset into trimmed whole-output: that is the defect unit-584 leg 3 drove on my own
// reader this morning, which read "ackage-lock.json".
const porcelain = () => git(['status', '--porcelain', '-z']).split('\0')
  .filter((s) => s.length > 0)
  .map((s) => ({ code: s.slice(0, 2), path: s.slice(3) }));
const before = porcelain();

// ─── the subject, read as BYTES. Never run. ──────────────────────────────────────────────────────
const subjectText = readFileSync(join(REPO, SUBJECT_REL), 'utf8');
const subjectLines = subjectText.split('\n');
const isComment = (line) => /^\s*(\/\/|\*|\/\*)/.test(line);
const codeLines = subjectLines.map((l, i) => ({ n: i + 1, l })).filter((x) => !isComment(x.l));

const sitesOf = (lines, re) => lines.filter((x) => re.test(x.l)).map((x) => x.n);
const allLines = subjectLines.map((l, i) => ({ n: i + 1, l }));

// ─── P0 — the subject's DIRECTORY is one author's, not just the one file ─────────────────────────
const dirFiles = readdirSync(join(REPO, SUBJECT_DIR_REL)).sort();
const authorsByFile = {};
const authorSet = new Set();
for (const f of dirFiles) {
  const names = git(['log', '--format=%an', '--', `${SUBJECT_DIR_REL}${f}`])
    .split('\n').map((s) => s.trim()).filter((s) => s.length > 0);
  authorsByFile[f] = [...new Set(names)].sort();
  for (const n of names) authorSet.add(n);
}
const authors = [...authorSet].sort();
pred('P0', 'the subject\'s whole directory is Theseus\'s, so "whoever owns round455\'s instruments" '
  + 'resolves to the seat that wrote the memo. Registered: the distinct %an set over EVERY file in '
  + 'the directory is exactly {Theseus (Klatch)}, size 1. A second seat in that history makes his '
  + '"authorship is not mine" defensible and my correction the error',
  `files ${dirFiles.length} ${JSON.stringify(dirFiles)} · distinct authors ${authors.length} `
  + `${JSON.stringify(authors)} · per file ${JSON.stringify(authorsByFile)}`,
  authors.length === 1 && authors[0] === 'Theseus (Klatch)');

// ─── P1 — `rmSync` is called and never bound ─────────────────────────────────────────────────────
const CALL_RE = (name) => new RegExp(`(?<![.\\w$])${name}\\s*\\(`);
const rmCallSites = sitesOf(codeLines, CALL_RE('rmSync'));
const rmCallSitesRaw = sitesOf(allLines, CALL_RE('rmSync'));

// import bindings: `import { a, b as c } from '…'`, `import d from '…'`, `import * as e from '…'`
const importedNames = (text) => {
  const out = new Map(); // local name -> source
  const braced = /import\s*(?:type\s+)?\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]/g;
  for (let m = braced.exec(text); m !== null; m = braced.exec(text)) {
    for (const part of m[1].split(',')) {
      const t = part.trim();
      if (t.length === 0) continue;
      const as = /^(\S+)\s+as\s+(\S+)$/.exec(t);
      out.set(as === null ? t : as[2], m[2]);
    }
  }
  const dflt = /import\s+(?!\*|\{|type\b)([A-Za-z_$][\w$]*)\s*(?:,\s*\{[^}]*\})?\s*from\s*['"]([^'"]+)['"]/g;
  for (let m = dflt.exec(text); m !== null; m = dflt.exec(text)) out.set(m[1], m[2]);
  const star = /import\s*\*\s*as\s+([A-Za-z_$][\w$]*)\s*from\s*['"]([^'"]+)['"]/g;
  for (let m = star.exec(text); m !== null; m = star.exec(text)) out.set(m[1], m[2]);
  const req = /(?:const|let|var)\s*\{([^}]*)\}\s*=\s*require\s*\(/g;
  for (let m = req.exec(text); m !== null; m = req.exec(text)) {
    for (const part of m[1].split(',')) {
      const t = part.trim();
      if (t.length === 0) continue;
      const as = /^(\S+)\s*:\s*(\S+)$/.exec(t);
      out.set(as === null ? t : as[2], 'require');
    }
  }
  return out;
};
const declaredNames = (text) => {
  const out = new Set();
  const re = /(?:^|[\s;{}()])(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/g;
  for (let m = re.exec(text); m !== null; m = re.exec(text)) out.add(m[1]);
  return out;
};
const subjectImports = importedNames(subjectText);
const subjectDecls = declaredNames(subjectText);
const rmImported = subjectImports.has('rmSync');
const rmDeclared = subjectDecls.has('rmSync');

// the DRIVEN half: a synthetic assembled from the subject's OWN BYTES, never retyped.
const IMPORT_LINE_N = subjectLines.findIndex((l) => /^import\s*\{[^}]*\}\s*from\s*'node:fs';\s*$/.test(l)) + 1;
const importLine = IMPORT_LINE_N > 0 ? subjectLines[IMPORT_LINE_N - 1] : null;
const callLineN = rmCallSites.length === 1 ? rmCallSites[0] : null;
const callLine = callLineN === null ? null : subjectLines[callLineN - 1];

const TMP = mkdtempSync(join(tmpdir(), 'unit586-'));
let synthExit = null;
let synthErr = '';
let synthPath = null;
if (importLine !== null && callLine !== null) {
  // the call line verbatim, with only its two bound inputs rebound to the synthetic's own file
  const rebound = callLine.replace('join(REPO, p)', 'VICTIM').replace('of untracked)', 'of [1])');
  synthPath = join(TMP, 'kp-unbound-rmsync.mjs');
  writeFileSync(synthPath, [
    '// KP for unit-586 P1. The import line and the call line are SLICED out of the subject.',
    importLine,
    "import { writeFileSync as wfs } from 'node:fs';",
    "import { join } from 'node:path';",
    "const VICTIM = join(process.cwd(), 'victim.txt');",
    "wfs(VICTIM, 'x');",
    rebound,
    "process.stdout.write('reached-end\\n');",
    '',
  ].join('\n'));
  try {
    run('node', [synthPath], { cwd: TMP });
    synthExit = 0;
  } catch (e) {
    synthExit = e.status ?? -1;
    synthErr = oneLine(String(e.stderr ?? ''));
  }
}
const synthSaysRefError = /ReferenceError/.test(synthErr) && /rmSync is not defined/.test(synthErr);

pred('P1', 'rmSync is CALLED and never BOUND in the subject, so its untracked restore arm raises '
  + 'ReferenceError the first time it is reached. Registered 1 call site / 0 import bindings / 0 '
  + 'local declarations, PLUS a driven demonstration — because a static count shows a name unbound '
  + 'under one reader\'s model of binding and cannot show that the call errors. The synthetic\'s '
  + 'import line and call line are SLICED from the subject, not retyped: a hand-typed KP '
  + 'demonstrates a property of my typing',
  `call sites (code lines) ${rmCallSites.length} ${JSON.stringify(rmCallSites)} · raw incl. comments `
  + `${rmCallSitesRaw.length} ${JSON.stringify(rmCallSitesRaw)} · imported ${rmImported} · declared `
  + `${rmDeclared} · sliced import line ${IMPORT_LINE_N} ${JSON.stringify(importLine)} · sliced call `
  + `line ${callLineN} ${JSON.stringify(callLine)} · synthetic exit ${synthExit} · stderr tail `
  + `${JSON.stringify(synthErr.slice(0, 200))}`,
  rmCallSites.length === 1 && rmImported === false && rmDeclared === false
    && synthExit === 1 && synthSaysRefError);

// ─── P2 — the arm has never been reached ─────────────────────────────────────────────────────────
const recNames = dirFiles.filter((f) => /\.(out|err)$/.test(f));
const recCounts = {};
let restoreFailedTotal = 0;
let refErrorTotal = 0;
for (const f of recNames) {
  const t = readFileSync(join(REPO, SUBJECT_DIR_REL, f), 'utf8');
  const rf = t.split('\n').filter((l) => l.includes('RESTORE FAILED')).length;
  const re = t.split('\n').filter((l) => l.includes('ReferenceError')).length;
  recCounts[f] = { bytes: t.length, restoreFailed: rf, referenceError: re };
  restoreFailedTotal += rf;
  refErrorTotal += re;
}
pred('P2', 'the arm is DEAD CODE THAT HAS NEVER EXECUTED, so P1\'s defect is latent and has never '
  + 'cost anyone anything. Registered 0 `RESTORE FAILED` lines and 0 `ReferenceError` lines across '
  + 'all four recordings in the subject\'s directory. Rival named in advance: a non-zero count means '
  + 'the arm HAS been reached and the subject\'s own output already records the defect, in which '
  + 'case this unit re-finds it rather than finds it',
  `recordings ${recNames.length} ${JSON.stringify(recNames)} · RESTORE FAILED total `
  + `${restoreFailedTotal} · ReferenceError total ${refErrorTotal} · per file `
  + JSON.stringify(recCounts),
  recNames.length === 4 && restoreFailedTotal === 0 && refErrorTotal === 0);

// ─── P3 — his §1 is wrong in REACH: the bound exists, is applied, is reported, is graded ─────────
const restorableDefs = allLines.filter((x) => /^\s*const\s+RESTORABLE\s*=/.test(x.l));
const restorableValue = restorableDefs.length === 1
  ? (/const\s+RESTORABLE\s*=\s*(['"][^'"]*['"])/.exec(restorableDefs[0].l) ?? [null, null])[1]
  : null;
const restorableMentions = allLines.filter((x) => x.l.includes('RESTORABLE'));
const restorableFilterSites = restorableMentions.filter((x) => /\.filter\s*\(|startsWith\s*\(/.test(x.l));
const refusedPushSites = allLines.filter((x) => /refusedRestores\s*\.\s*push\s*\(/.test(x.l));
const refusedInLegSites = allLines.filter((x) => x.l.includes('refusedRestores')
  && !/\.push\s*\(/.test(x.l) && !/^\s*const\s+refusedRestores/.test(x.l));
const a5Present = allLines.filter((x) => /leg\(\s*'A5'/.test(x.l));

const p3ok = restorableDefs.length === 1 && restorableValue === "'docs/research/'"
  && restorableFilterSites.length >= 1 && refusedPushSites.length >= 1
  && refusedInLegSites.length >= 1 && a5Present.length === 1;
pred('P3', 'THEIR §1 IS WRONG IN REACH. "another seat\'s uncommitted work removed, with no trace in '
  + 'any guard that driver has" — but a bound exists, is applied, is reported and is graded. '
  + 'Registered: 1 RESTORABLE definition valued exactly \'docs/research/\', >=1 filter site, >=1 '
  + 'refusedRestores push, >=1 leg detail mentioning it, and the A5 leg. Measured line-locally with '
  + 'every line printed, NOT by slicing the function body (this repo\'s gate forbids a new '
  + 'brace-balance slicer and is right to). MISSED means his sentence stands as written and mine is '
  + 'the error',
  `RESTORABLE defs ${restorableDefs.length} at ${JSON.stringify(restorableDefs.map((x) => x.n))} `
  + `value ${restorableValue} · mentions ${restorableMentions.length} at `
  + `${JSON.stringify(restorableMentions.map((x) => x.n))} · filter/startsWith sites `
  + `${restorableFilterSites.length} ${JSON.stringify(restorableFilterSites.map((x) => `${x.n}:${oneLine(x.l)}`))} `
  + `· refusedRestores pushes ${refusedPushSites.length} at `
  + `${JSON.stringify(refusedPushSites.map((x) => x.n))} · reported in leg detail `
  + `${refusedInLegSites.length} at ${JSON.stringify(refusedInLegSites.map((x) => x.n))} · A5 leg `
  + `${a5Present.length} at ${JSON.stringify(a5Present.map((x) => x.n))}`,
  p3ok);

// ─── P4 — the residual hazard, graded ON WHAT I REGISTERED ───────────────────────────────────────
const AUTH_TOKENS = ['%an', 'author', 'blame', 'mtime', 'statSync', 'uid', 'whoami'];
const authRaw = [];
const authCode = [];
for (const x of allLines) {
  for (const t of AUTH_TOKENS) {
    if (x.l.includes(t)) {
      authRaw.push(`${x.n}:${t}`);
      if (!isComment(x.l)) authCode.push(`${x.n}:${t}`);
    }
  }
}
pred('P4', 'and the residual hazard is REAL one level narrower than he put it: INSIDE '
  + '`docs/research/` the checkout is indiscriminate about who wrote the bytes. Registered: 0 '
  + 'authorship/ownership/mtime tests ANYWHERE in the file over a fixed token list. GRADED ON THAT '
  + 'REGISTRATION. The docblock of this driver said before the run that the token `author` is '
  + 'present in the subject\'s own prose at :74 and that this prediction would therefore MISS — the '
  + 'figure the claim was about (non-comment lines) is reported beside it and is NOT what P4 is '
  + 'scored on',
  `raw occurrences (registered predicate) ${authRaw.length} ${JSON.stringify(authRaw)} · `
  + `non-comment occurrences ${authCode.length} ${JSON.stringify(authCode)}`,
  authRaw.length === 0);

// ─── P5 — the class, as a FLOOR, with KP/KN driven BEFORE any census figure ──────────────────────
const FS_CANDIDATES = [
  'rmSync', 'unlinkSync', 'rmdirSync', 'writeFileSync', 'readFileSync', 'appendFileSync',
  'mkdirSync', 'existsSync', 'renameSync', 'copyFileSync', 'cpSync', 'statSync', 'lstatSync',
  'readdirSync', 'chmodSync', 'openSync', 'closeSync', 'mkdtempSync', 'realpathSync',
  'symlinkSync', 'truncateSync', 'utimesSync', 'readlinkSync', 'accessSync',
];
/** member iff it CALLS a candidate on a non-comment line with no import binding and no local
 *  declaration for that name. `(?<![.\w$])` so `fs.rmSync()` is a member expression, not a bare
 *  call — the false-positive arm KN2 drives. */
const unboundCalls = (text) => {
  const imports = importedNames(text);
  const decls = declaredNames(text);
  const lines = text.split('\n').map((l, i) => ({ n: i + 1, l })).filter((x) => !isComment(x.l));
  const hits = [];
  for (const name of FS_CANDIDATES) {
    if (imports.has(name) || decls.has(name)) continue;
    const re = CALL_RE(name);
    for (const x of lines) if (re.test(x.l)) hits.push(`${name}@${x.n}`);
  }
  return hits;
};

// fixtures, planted OUTSIDE the walked surface — a unit that plants a shape in the tree it censuses
// contaminates its own population (unit-585 P6, whose sign went the wrong way this morning).
const FIX = join(TMP, 'fixtures');
mkdirSync(FIX, { recursive: true });
const fixture = (name, body) => { const p = join(FIX, name); writeFileSync(p, body); return p; };
const kpPath = fixture('kp.mjs', "import { readFileSync } from 'node:fs';\nreadFileSync('x');\nrmSync('y');\n");
const knPath = fixture('kn.mjs', "import { readFileSync, rmSync } from 'node:fs';\nreadFileSync('x');\nrmSync('y');\n");
const kn2Path = fixture('kn2.mjs', "import * as fs from 'node:fs';\nfs.rmSync('y');\n");
const kpHits = unboundCalls(readFileSync(kpPath, 'utf8'));
const knHits = unboundCalls(readFileSync(knPath, 'utf8'));
const kn2Hits = unboundCalls(readFileSync(kn2Path, 'utf8'));
const keyGraded = kpHits.length > 0 && knHits.length === 0;

leg('G5', 'the census key is a KNOWN POSITIVE for a module calling an fs function it never imports '
  + 'and a KNOWN NEGATIVE for one that imports what it calls, both driven BEFORE any census figure '
  + 'is computed and both planted OUTSIDE the walked surface. Without this row a key that can never '
  + 'name a member would publish "1 of N" and read as agreement with the subject being the only one',
  `KP hits ${JSON.stringify(kpHits)} · KN hits ${JSON.stringify(knHits)} · KN2 (unregistered `
  + `false-positive control, namespace import plus fs.rmSync()) hits ${JSON.stringify(kn2Hits)} · `
  + `fixtures under ${JSON.stringify(FIX)}`,
  keyGraded);

// the walk: recursive readdirSync, NOT a glob — a `**` pathspec silently drops files at the
// searched directory's own top level (unit-585 §3(2)).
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
const members = [];
for (const f of mjs) {
  const hits = unboundCalls(readFileSync(f.abs, 'utf8'));
  if (hits.length > 0) members.push({ rel: f.rel, hits });
}
const selfRow = members.find((m) => m.rel.startsWith(OWN_DIR_REL)) ?? null;
const subjectIsMember = members.some((m) => m.rel === SUBJECT_REL);

pred('P5', 'THE CLASS, PUBLISHED AS A FLOOR. Registered: members >=1, point value 1 — the subject '
  + 'and nothing else. A floor because the key is a fixed list of literal names and cannot see an '
  + 'aliased import, a namespace call, a dynamic fs[name](), or a candidate I did not list; a '
  + 'detector that under-flags by construction bounds a population FROM BELOW ONLY. REFUSES rather '
  + 'than reporting if G5\'s KP/KN did not grade the key. Self-membership registered with its sign '
  + 'explicit: this driver is inside the walked surface and is NOT a member, and its row prints '
  + 'either way',
  `.mjs walked ${mjs.length} · members ${members.length} ${JSON.stringify(members.map((m) => m.rel))} `
  + `· subject among them ${subjectIsMember} · hits ${JSON.stringify(members.map((m) => m.hits))} · `
  + `self row ${selfRow === null ? 'NOT a member (as registered)' : JSON.stringify(selfRow)} · `
  + `candidates ${FS_CANDIDATES.length}`,
  measured(keyGraded ? members : null,
    (ms) => ms.length === 1 && subjectIsMember && selfRow === null));

// ─── guards ──────────────────────────────────────────────────────────────────────────────────────
const pkgDiff = git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();
leg('G0', 'nothing under `packages/` was read or written by this unit, read inside the driver\'s own '
  + 'tail rather than asserted in prose afterwards',
  `git diff --stat HEAD -- packages/ : ${pkgDiff.length === 0 ? 'EMPTY' : JSON.stringify(pkgDiff)}`,
  pkgDiff.length === 0);

const after = porcelain();
const beforeSet = new Set(before.map((e) => `${e.code}${e.path}`));
const moved = after.filter((e) => !beforeSet.has(`${e.code}${e.path}`));
const movedOutside = moved.filter((e) => !e.path.startsWith(OWN_DIR_REL));
leg('G1', 'tree hygiene: a NUL-delimited porcelain snapshot before and after, slice(3) PER RECORD '
  + 'and never a fixed offset into trimmed whole-output — the defect unit-584 leg 3 drove on my own '
  + 'reader this morning. Refuses if any path outside this unit\'s own directory moved',
  `before ${before.length} · after ${after.length} · moved ${moved.length} `
  + `${JSON.stringify(moved.map((e) => `${e.code}|${e.path}`))} · moved OUTSIDE ${OWN_DIR_REL}: `
  + `${movedOutside.length} ${JSON.stringify(movedOutside.map((e) => e.path))}`,
  movedOutside.length === 0);

const namesSubject = spawned.filter((s) => s.includes('attribute-each-restamp'));
const ranSubject = namesSubject.filter((s) => /^node\s/.test(s));
leg('G2', 'THE SUBJECT WAS NEVER EXECUTED. It drives 8 subjects with `cwd: REPO` and checks out '
  + 'whatever goes dirty in each window, so running it to study it would BE the hazard. Keyed on '
  + 'this driver\'s own ledger of every child argv it spawned, not on my intention — and keyed on '
  + 'NODE spawns, because `git log -- <subject>` answers P0 and an argv MENTIONING the subject is '
  + 'expected and non-zero. The raw mention count is reported beside the graded one so the '
  + 'difference is visible rather than silently keyed away',
  `children spawned ${spawned.length} · argvs MENTIONING the subject ${namesSubject.length} `
  + `(expected, from P0's git log) · argvs that RAN it ${ranSubject.length} `
  + `${JSON.stringify(ranSubject)} · node spawns overall `
  + `${JSON.stringify(spawned.filter((s) => /^node\s/.test(s)))}`,
  ranSubject.length === 0);

const tmpOutside = !join(TMP, 'x').startsWith(join(REPO, ''));
leg('G3', 'every synthetic fixture ran in a mkdtemp directory OUTSIDE the repository, so no '
  + 'lifecycle script ran, no module resolved against the real tree, and no repo byte was written '
  + 'by a fixture',
  `tmp root ${JSON.stringify(TMP)} · repo ${JSON.stringify(REPO)} · outside: ${tmpOutside} · `
  + `fixtures ${JSON.stringify(readdirSync(FIX).sort())} · synthetic ${JSON.stringify(synthPath)}`,
  tmpOutside);

leg('G4', '`npm test` was not run and not implied: this unit reads `.mjs` and recordings under '
  + '`docs/research/` and writes only its own captures. 156 / 2386 / 1 stands un-re-measured',
  `child commands were ${JSON.stringify([...new Set(spawned.map((s) => s.split(' ')[0]))])} · `
  + `npm among them: ${spawned.some((s) => s.startsWith('npm'))}`,
  spawned.some((s) => s.startsWith('npm')) === false);

// ─── capture ─────────────────────────────────────────────────────────────────────────────────────
const CAP = join(HERE, 'captures');
mkdirSync(CAP, { recursive: true });
writeFileSync(join(CAP, 'restore-arm.json'), `${JSON.stringify({
  rev: REV,
  clock: new Date().toISOString(),
  subject: SUBJECT_REL,
  p0: { dirFiles, authors, authorsByFile },
  p1: {
    callSitesCode: rmCallSites,
    callSitesRaw: rmCallSitesRaw,
    imported: rmImported,
    declared: rmDeclared,
    slicedImportLine: { n: IMPORT_LINE_N, text: importLine },
    slicedCallLine: { n: callLineN, text: callLine },
    syntheticExit: synthExit,
    syntheticStderr: synthErr,
  },
  p2: { recordings: recNames, restoreFailedTotal, refErrorTotal, perFile: recCounts },
  p3: {
    restorableDefs: restorableDefs.map((x) => ({ n: x.n, text: x.l })),
    restorableValue,
    restorableMentions: restorableMentions.map((x) => ({ n: x.n, text: x.l })),
    refusedPushSites: refusedPushSites.map((x) => ({ n: x.n, text: x.l })),
    refusedInLegSites: refusedInLegSites.map((x) => x.n),
    a5: a5Present.map((x) => x.n),
  },
  p4: { tokens: AUTH_TOKENS, raw: authRaw, nonComment: authCode },
  p5: {
    candidates: FS_CANDIDATES,
    walked: mjs.length,
    members,
    keyGraded,
    kpHits,
    knHits,
    kn2Hits,
    selfRow,
  },
  guards: {
    pkgDiff, before: before.length, after: after.length, moved, spawned, tmp: TMP,
  },
}, null, 2)}\n`);

say(renderTail({ legs, preds }));
say('');
say(`captures/restore-arm.json written · tmp fixtures left at ${TMP} (outside the repo)`);
process.exitCode = legs.some((l) => l.ok === false) ? 1 : 0;
