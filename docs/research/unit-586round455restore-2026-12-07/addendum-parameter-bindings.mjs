// unit-586round455restore, addendum leg — drive the false positive, extend the key to parameter
// bindings, grade it on eight fixtures, re-census.
//
// REGISTERED IN `ADDENDUM.md` (`6c1f2040`), COMMITTED BEFORE THIS FILE EXISTS. S1–S4 and the reason
// `KP3` has to exist are in that file. Registered here, decided while writing this driver:
//
//   (a) S1's three fixtures are EXECUTED; S2's eight are graded by passing their bytes to the key
//       in-process. Those are two different questions — "does this call error at run time" needs a
//       run, "does my reader think this name is bound" must not have one, or the reader is being
//       graded by node instead of by me.
//
//   (b) The parameter-binding model is deliberately SHALLOW: it collects names from a `{…}`
//       destructuring pattern appearing between `(` and `)` immediately before `=>`, and from
//       `function f({…})`. It does NOT resolve scope — a name bound in one callback counts as
//       bound for the whole file. That OVER-binds, so it can only drop a member, never invent one,
//       and the figure stays a floor in the same direction as the other declared blindnesses. The
//       alternative is a scope analysis, which is a new instrument graded by nothing.
//
//   (c) `KP3` is why (b) is acceptable and `KN4` is not sufficient on its own: a cure that treated
//       "a dynamic import is present" as binding everything would clear a real unbound call. The
//       correction's `KP2` was the same guard one level down.
//
// THE SUBJECT IS STILL NEVER EXECUTED, and still not repaired.

import { execFileSync } from 'node:child_process';
import {
  mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { measured, renderTail } from '../lib/verdict.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const OWN_DIR_REL = 'docs/research/unit-586round455restore-2026-12-07/';
const SUBJECT_REL = 'docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs';
const UNIT512_REL = 'docs/research/unit-512matchersubject-2026-11-24/arm-matchersubject.mjs';
const RESEARCH_REL = 'docs/research/';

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
say(`unit-586round455restore addendum · rev ${REV.slice(0, 8)}`);
say('');

// ─── the key, carried forward from the correction leg, plus the parameter-binding model ──────────
const blankLiterals = (line) => {
  const out = [...line];
  let q = null;
  let esc = false;
  for (let i = 0; i < out.length; i += 1) {
    const c = out[i];
    if (q === null) {
      if (c === "'" || c === '"' || c === '`') q = c;
      continue;
    }
    if (esc) { out[i] = ' '; esc = false; continue; }
    if (c === '\\') { out[i] = ' '; esc = true; continue; }
    if (c === q) { q = null; continue; }
    out[i] = ' ';
  }
  return out.join('');
};
const FS_CANDIDATES = [
  'rmSync', 'unlinkSync', 'rmdirSync', 'writeFileSync', 'readFileSync', 'appendFileSync',
  'mkdirSync', 'existsSync', 'renameSync', 'copyFileSync', 'cpSync', 'statSync', 'lstatSync',
  'readdirSync', 'chmodSync', 'openSync', 'closeSync', 'mkdtempSync', 'realpathSync',
  'symlinkSync', 'truncateSync', 'utimesSync', 'readlinkSync', 'accessSync',
];
const CALL_RE = (name) => new RegExp(`(?<![.\\w$])${name}\\s*\\(`);
const isComment = (line) => /^\s*(\/\/|\*|\/\*)/.test(line);

const splitNames = (inner) => inner.split(',').map((s) => s.trim()).filter((s) => s.length > 0)
  .map((t) => {
    const colon = /^(\S+)\s*:\s*([A-Za-z_$][\w$]*)$/.exec(t);
    if (colon !== null) return colon[2];
    const as = /^(\S+)\s+as\s+([A-Za-z_$][\w$]*)$/.exec(t);
    if (as !== null) return as[2];
    return (/^([A-Za-z_$][\w$]*)/.exec(t) ?? [null, null])[1];
  })
  .filter((s) => s !== null);

const importedNames = (text) => {
  const out = new Map();
  const braced = /import\s*(?:type\s+)?\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]/g;
  for (let m = braced.exec(text); m !== null; m = braced.exec(text)) {
    for (const n of splitNames(m[1])) out.set(n, m[2]);
  }
  const dflt = /import\s+(?!\*|\{|type\b)([A-Za-z_$][\w$]*)\s*(?:,\s*\{[^}]*\})?\s*from\s*['"]([^'"]+)['"]/g;
  for (let m = dflt.exec(text); m !== null; m = dflt.exec(text)) out.set(m[1], m[2]);
  const star = /import\s*\*\s*as\s+([A-Za-z_$][\w$]*)\s*from\s*['"]([^'"]+)['"]/g;
  for (let m = star.exec(text); m !== null; m = star.exec(text)) out.set(m[1], m[2]);
  const req = /(?:const|let|var)\s*\{([^}]*)\}\s*=\s*require\s*\(/g;
  for (let m = req.exec(text); m !== null; m = req.exec(text)) {
    for (const n of splitNames(m[1])) out.set(n, 'require');
  }
  return out;
};
/** SHALLOW and over-binding by construction (docblock (b)): a destructuring pattern between `(`
 *  and `)` immediately before `=>`, `function f({…})`, and `const {…} = await import(…)`. No scope
 *  resolution — a name bound in one callback counts for the whole file, which can only drop a
 *  member and never invent one. */
const paramBoundNames = (text) => {
  const out = new Set();
  const arrow = /\(\s*\{([^}]*)\}\s*\)\s*=>/g;
  for (let m = arrow.exec(text); m !== null; m = arrow.exec(text)) {
    for (const n of splitNames(m[1])) out.add(n);
  }
  const fn = /function\s*[A-Za-z_$][\w$]*\s*\(\s*\{([^}]*)\}\s*\)/g;
  for (let m = fn.exec(text); m !== null; m = fn.exec(text)) {
    for (const n of splitNames(m[1])) out.add(n);
  }
  const dyn = /(?:const|let|var)\s*\{([^}]*)\}\s*=\s*(?:await\s+)?import\s*\(/g;
  for (let m = dyn.exec(text); m !== null; m = dyn.exec(text)) {
    for (const n of splitNames(m[1])) out.add(n);
  }
  return out;
};
const declaredNames = (text) => {
  const out = new Set();
  const re = /(?:^|[\s;{}()])(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/g;
  for (let m = re.exec(text); m !== null; m = re.exec(text)) out.add(m[1]);
  return out;
};

/** `params: false` reproduces the CORRECTION leg's key exactly; `params: true` is the extension.
 *  One argument apart, so the join below is a controlled comparison and not two readers. */
const unboundCalls = (text, { params }) => {
  const imports = importedNames(text);
  const decls = declaredNames(text);
  const pars = params ? paramBoundNames(text) : new Set();
  const lines = text.split('\n')
    .map((l, i) => ({ n: i + 1, raw: l, l: blankLiterals(l) }))
    .filter((x) => !isComment(x.raw));
  const hits = [];
  for (const name of FS_CANDIDATES) {
    if (imports.has(name) || decls.has(name) || pars.has(name)) continue;
    const re = CALL_RE(name);
    for (const x of lines) if (re.test(x.l)) hits.push({ name, n: x.n, text: oneLine(x.raw).slice(0, 160) });
  }
  return hits;
};

const TMP = mkdtempSync(join(tmpdir(), 'unit586a-'));
const FIX = join(TMP, 'fixtures');
mkdirSync(FIX, { recursive: true });

// ─── S1 — the false positive, DRIVEN. Three fixtures, each executed. ─────────────────────────────
const S1 = {
  S1a: "import { readFileSync } from 'node:fs';\nreadFileSync(new URL(import.meta.url));\nrmSync('nope');\n",
  S1b: "import('node:fs').then(({ writeFileSync }) => {\n  writeFileSync('out-b.txt', 'x');\n  process.stdout.write('wrote-b\\n');\n});\n",
  S1c: "import('node:fs').then((fs) => {\n  writeFileSync('out-c.txt', 'x');\n  process.stdout.write('wrote-c\\n');\n});\n",
};
const s1Rows = {};
for (const [id, body] of Object.entries(S1)) {
  const p = join(TMP, `${id}.mjs`);
  writeFileSync(p, body);
  let exit = 0;
  let err = '';
  try {
    run('node', [p], { cwd: TMP });
  } catch (e) {
    exit = e.status ?? -1;
    err = oneLine(String(e.stderr ?? ''));
  }
  s1Rows[id] = { exit, refError: /ReferenceError/.test(err), stderr: err.slice(0, 180) };
}
// All SIX registered figures, in the same direction ADDENDUM.md §2 S1 registered them. An earlier
// draft of this predicate graded S1b on `refError` alone and left its exit status merely reported,
// which would have let a prediction registered as "exit 0 and no ReferenceError" land on half of
// itself. A predicate and its registered expectation have to point the same way.
const s1ok = s1Rows.S1a.exit === 1 && s1Rows.S1a.refError === true
  && s1Rows.S1b.exit === 0 && s1Rows.S1b.refError === false
  && s1Rows.S1c.exit === 1 && s1Rows.S1c.refError === true;
pred('S1', 'THE FALSE POSITIVE IS DRIVEN, NOT ASSERTED. S1a (static import, bare rmSync) must throw '
  + 'ReferenceError; S1b (the unit-512 shape, destructured .then parameter) must NOT, because the '
  + 'binding is real; S1c is S1b with the destructure REMOVED and must throw again, which is the '
  + 'control that makes S1b attributable to the destructuring and to nothing else',
  `S1a exit ${s1Rows.S1a.exit} refError ${s1Rows.S1a.refError} · S1b exit ${s1Rows.S1b.exit} `
  + `refError ${s1Rows.S1b.refError} · S1c exit ${s1Rows.S1c.exit} refError ${s1Rows.S1c.refError} `
  + `· stderr ${JSON.stringify({ a: s1Rows.S1a.stderr.slice(0, 90), b: s1Rows.S1b.stderr.slice(0, 90), c: s1Rows.S1c.stderr.slice(0, 90) })}`,
  s1ok);

// ─── S2 — the extended key on eight fixtures, graded in-process ──────────────────────────────────
const FIXTURES = {
  KP1: "import { readFileSync } from 'node:fs';\nreadFileSync('x');\nrmSync('y');\n",
  KN1: "import { readFileSync, rmSync } from 'node:fs';\nreadFileSync('x');\nrmSync('y');\n",
  KN2: "import * as fs from 'node:fs';\nfs.rmSync('y');\n",
  KN3: "const needles = ['rmSync('];\nprocess.stdout.write(needles.join(''));\n",
  KP2: "const needles = ['rmSync('];\nrmSync('real');\nprocess.stdout.write(needles.join(''));\n",
  KN4: "import('node:fs').then(({ writeFileSync }) => {\n  writeFileSync('a', 'x');\n});\n",
  KP3: "import('node:fs').then((fs) => {\n  writeFileSync('a', 'x');\n});\n",
  KN5: "const { rmSync } = await import('node:fs');\nrmSync('y');\n",
};
const EXPECT = {
  KP1: true, KN1: false, KN2: false, KN3: false, KP2: true, KN4: false, KP3: true, KN5: false,
};
const fixtureRows = {};
let fixturesOk = true;
for (const [id, body] of Object.entries(FIXTURES)) {
  writeFileSync(join(FIX, `${id}.mjs`), body);
  const ext = unboundCalls(body, { params: true });
  const old = unboundCalls(body, { params: false });
  const isMember = ext.length > 0;
  fixtureRows[id] = {
    expected: EXPECT[id],
    extended: isMember,
    correctionKey: old.length > 0,
    hits: ext.map((h) => `${h.name}@${h.n}`),
  };
  if (isMember !== EXPECT[id]) fixturesOk = false;
}
pred('S2', 'the extended key grades 8 of 8: the correction\'s five UNCHANGED, plus KN4 (the '
  + 'unit-512 shape, not a member), KP3 (dynamic import with NO destructure, still a member) and '
  + 'KN5 (const destructure of an awaited import, not a member). KP3 is the arm that stops the '
  + 'extension from being a blanket — a cure treating "a dynamic import is present" as binding '
  + 'everything would clear a real unbound call. 8 of 8 or the re-census REFUSES',
  `${Object.entries(fixtureRows).map(([k, v]) => `${k} expect=${v.expected} ext=${v.extended} corr=${v.correctionKey}`).join(' · ')}`,
  fixturesOk);

// ─── S3 / S4 — re-census under the extended key ──────────────────────────────────────────────────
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
const extMembers = [];
const corrMembers = [];
const rowsJoin = [];
let paramBindingFiles = 0;
const paramBindingSamples = [];
for (const f of mjs) {
  const text = readFileSync(f.abs, 'utf8');
  const pars = paramBoundNames(text);
  const fsPars = [...pars].filter((n) => FS_CANDIDATES.includes(n));
  if (fsPars.length > 0) {
    paramBindingFiles += 1;
    if (paramBindingSamples.length < 12) paramBindingSamples.push(`${f.rel} [${fsPars.join(',')}]`);
  }
  const corr = unboundCalls(text, { params: false });
  const ext = unboundCalls(text, { params: true });
  if (corr.length > 0) corrMembers.push(f.rel);
  if (ext.length > 0) extMembers.push(f.rel);
  if (corr.length > 0 || ext.length > 0) {
    rowsJoin.push({
      rel: f.rel,
      correctionKey: corr.map((h) => `${h.name}@${h.n}`),
      extendedKey: ext.map((h) => `${h.name}@${h.n}`),
      verdict: ext.length > 0 ? 'SURVIVES the extension' : 'parameter-bound, not a member',
      sample: (ext[0] ?? corr[0]).text,
    });
  }
}
const subjectSurvives = extMembers.includes(SUBJECT_REL);
const u512Fell = corrMembers.includes(UNIT512_REL) && !extMembers.includes(UNIT512_REL);
const selfExt = extMembers.filter((r) => r.startsWith(OWN_DIR_REL));

pred('S3', 'THE EXTENDED CENSUS TOTAL IS 1 — the subject, alone, with unit-512 reclassified to '
  + 'non-member by the parameter-binding model. Still a FLOOR: the three under-curing blindnesses '
  + 'are unchanged, and the extension does not reach an aliased import, a namespace call, '
  + 'fs[name](), a candidate outside the 24-name list, or a name bound by assignment. MISSED above '
  + '1 means a real third member and the finding grows; MISSED below 1 means the extension ate the '
  + 'subject and the extension is wrong, not the subject',
  `.mjs walked ${mjs.length} · correction-key members ${corrMembers.length} `
  + `${JSON.stringify(corrMembers)} · EXTENDED-key members ${extMembers.length} `
  + `${JSON.stringify(extMembers)} · subject survives ${subjectSurvives} · unit-512 fell `
  + `${u512Fell} · self in extended ${selfExt.length} ${JSON.stringify(selfExt)}`,
  measured(fixturesOk && s1ok ? extMembers : null,
    (ms) => ms.length === 1 && subjectSurvives && u512Fell && selfExt.length === 0));

pred('S4', 'REPORTED WITH NO EXPECTATION: how many of the walked .mjs bind an fs candidate name by '
  + 'a parameter destructure or an awaited-import destructure at all — i.e. the population the '
  + 'extension newly models. If it is 1 the extension cures a single file and says so; if it is '
  + 'many the class was live across the tree and leg 1\'s key was wrong about more than it happened '
  + 'to flag. Counted rather than inferred from S3',
  `files binding an fs candidate by parameter/awaited-import destructure: ${paramBindingFiles} of `
  + `${mjs.length} · up to 12 samples ${JSON.stringify(paramBindingSamples)}`,
  null);

// ─── guards ──────────────────────────────────────────────────────────────────────────────────────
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

const ranSubject = spawned.filter((s) => /^node\s/.test(s) && s.includes('attribute-each-restamp'));
const nodeSpawns = spawned.filter((s) => /^node\s/.test(s));
leg('J2', 'THE SUBJECT WAS NEVER EXECUTED by this leg either, and every node this leg DID spawn ran '
  + 'a fixture inside the mkdtemp directory outside the repository — the three S1 fixtures and '
  + 'nothing else',
  `node spawns ${nodeSpawns.length} · all inside tmp: `
  + `${nodeSpawns.every((s) => s.includes(TMP))} · argvs that ran the subject ${ranSubject.length}`,
  ranSubject.length === 0 && nodeSpawns.length === 3 && nodeSpawns.every((s) => s.includes(TMP)));

leg('J3', 'the eight key fixtures were graded by passing their BYTES to the key in-process and not '
  + 'by running them: a reader must be graded by me, not by node. The three S1 fixtures are the '
  + 'separate question — whether the call errors at run time — and those are the only ones executed',
  `key fixtures ${Object.keys(FIXTURES).length} graded in-process · executed fixtures `
  + `${Object.keys(S1).length} · tmp ${JSON.stringify(TMP)} · outside repo `
  + `${!TMP.startsWith(REPO)}`,
  !TMP.startsWith(REPO) && Object.keys(FIXTURES).length === 8 && nodeSpawns.length === 3);

const CAP = join(HERE, 'captures-addendum');
mkdirSync(CAP, { recursive: true });
writeFileSync(join(CAP, 'parameter-bindings.json'), `${JSON.stringify({
  rev: REV,
  clock: new Date().toISOString(),
  s1: s1Rows,
  fixtures: fixtureRows,
  fixturesOk,
  walked: mjs.length,
  correctionKeyMembers: corrMembers,
  extendedKeyMembers: extMembers,
  subjectSurvives,
  unit512Fell: u512Fell,
  paramBindingFiles,
  paramBindingSamples,
  join: rowsJoin,
  guards: { pkgDiff, after, spawned, tmp: TMP },
}, null, 2)}\n`);

say(renderTail({ legs, preds }));
say('');
say('captures-addendum/parameter-bindings.json written');
process.exitCode = legs.some((l) => l.ok === false) ? 1 : 0;
