// unit-586round455restore, correction leg — re-key the census with string literals excluded, and
// join the old key's 14 against the new key's members per file.
//
// REGISTERED IN `CORRECTION.md` (`2cebea27`), COMMITTED BEFORE THIS FILE EXISTS. R1–R4 and the
// reason the obvious form of the repair must not be used are all in that file. What is registered
// HERE is only what was decided while writing this driver:
//
//   (a) The blanker replaces a literal's CONTENTS with spaces of equal length, so a reported line
//       and column still point at the same byte offset in the real file and a reader can check a
//       site by hand. It does NOT delete the literal, because a length-changing substitution makes
//       every site after it on the line unverifiable.
//
//   (b) The blanker is a character scanner over the line, not a regex. A regex for "quoted span"
//       either stops at the first escape or, in the greedy form, eats the code between two
//       unrelated literals. The scanner tracks one state (none | ' | " | `) and honours `\` as an
//       escape inside a literal, which is the smallest thing that is correct for both.
//
//   (c) It is a PER-LINE scanner, and that is a declared blindness rather than an oversight: a
//       template literal spanning several lines leaves its continuation lines unblanked, so a
//       candidate name inside a multi-line template can still read as a call. This UNDER-cures and
//       therefore leaves the figure a FLOOR in the same direction `PREREG.md` §2 P5 already
//       registered — it cannot manufacture a member that is not there, which is the direction that
//       would matter. Named here so it is not discovered in the output.
//
//   (c2) Two more declared blindnesses of the same sign, both under-curing: a quote character
//       inside a REGEX literal (`/['"]/`) opens a span that is not a string, and an apostrophe in
//       a trailing `//` comment on a code line opens one that runs to end of line. Both blank
//       MORE than they should, so both can only drop a hit, never invent one. A key that can only
//       lose members keeps the figure a floor; one that could gain them would need a different
//       argument, and this one does not have to make it.
//
//   (d) It is not a brace-balance body slicer and does not compare against braces, so it is out of
//       the DECL-BODY SLICERS gate's population by construction, not by exemption.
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
say(`unit-586round455restore correction · rev ${REV.slice(0, 8)}`);
say('');

// ─── the blanker: contents of ' " ` spans → spaces of equal length, per line ─────────────────────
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

const importedNames = (text) => {
  const out = new Map();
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

/** `blank` false reproduces leg 1's key exactly; `blank` true is the corrected one. The two keys
 *  differ in ONE argument, so the join below is a controlled comparison rather than two readers. */
const unboundCalls = (text, { blank }) => {
  const imports = importedNames(text);
  const decls = declaredNames(text);
  const lines = text.split('\n')
    .map((l, i) => ({ n: i + 1, raw: l, l: blank ? blankLiterals(l) : l }))
    .filter((x) => !isComment(x.raw));
  const hits = [];
  for (const name of FS_CANDIDATES) {
    if (imports.has(name) || decls.has(name)) continue;
    const re = CALL_RE(name);
    for (const x of lines) if (re.test(x.l)) hits.push({ name, n: x.n, text: oneLine(x.raw).slice(0, 160) });
  }
  return hits;
};

// ─── R1 — five fixtures, planted OUTSIDE the walked surface, driven before any census figure ─────
const TMP = mkdtempSync(join(tmpdir(), 'unit586c-'));
const FIX = join(TMP, 'fixtures');
mkdirSync(FIX, { recursive: true });
const fixture = (name, body) => { const p = join(FIX, name); writeFileSync(p, body); return body; };

const FIXTURES = {
  KP1: fixture('kp1.mjs', "import { readFileSync } from 'node:fs';\nreadFileSync('x');\nrmSync('y');\n"),
  KN1: fixture('kn1.mjs', "import { readFileSync, rmSync } from 'node:fs';\nreadFileSync('x');\nrmSync('y');\n"),
  KN2: fixture('kn2.mjs', "import * as fs from 'node:fs';\nfs.rmSync('y');\n"),
  KN3: fixture('kn3.mjs', "const needles = ['rmSync('];\nprocess.stdout.write(needles.join(''));\n"),
  KP2: fixture('kp2.mjs', "const needles = ['rmSync('];\nrmSync('real');\nprocess.stdout.write(needles.join(''));\n"),
};
const EXPECT = { KP1: true, KN1: false, KN2: false, KN3: false, KP2: true };
const fixtureRows = {};
let fixturesOk = true;
for (const [id, body] of Object.entries(FIXTURES)) {
  const hits = unboundCalls(body, { blank: true });
  const old = unboundCalls(body, { blank: false });
  const isMember = hits.length > 0;
  const ok = isMember === EXPECT[id];
  fixtureRows[id] = {
    expected: EXPECT[id], newKey: isMember, oldKey: old.length > 0, hits: hits.map((h) => `${h.name}@${h.n}`),
  };
  if (!ok) fixturesOk = false;
}
pred('R1', 'the corrected key is graded on five fixtures before any census figure is computed, two '
  + 'of which carry the string-literal property leg 1\'s key got wrong: KN3 (the only occurrence is '
  + 'a quoted needle) must NOT be a member, and KP2 (a quoted needle AND a real bare call) MUST be '
  + '— KP2 is the arm the OBVIOUS form of the repair, dropping any file whose name appears in a '
  + 'string, would get wrong. 5 of 5 or the census REFUSES',
  `${Object.entries(fixtureRows).map(([k, v]) => `${k} expect=${v.expected} new=${v.newKey} old=${v.oldKey}`).join(' · ')} · rows ${JSON.stringify(fixtureRows)}`,
  fixturesOk);

// ─── the walk, both keys, joined per file ────────────────────────────────────────────────────────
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
const join14 = [];
const newMembers = [];
const oldMembers = [];
for (const f of mjs) {
  const text = readFileSync(f.abs, 'utf8');
  const oldHits = unboundCalls(text, { blank: false });
  const newHits = unboundCalls(text, { blank: true });
  if (oldHits.length > 0) oldMembers.push(f.rel);
  if (newHits.length > 0) newMembers.push(f.rel);
  if (oldHits.length > 0 || newHits.length > 0) {
    join14.push({
      rel: f.rel,
      old: oldHits.map((h) => `${h.name}@${h.n}`),
      new: newHits.map((h) => `${h.name}@${h.n}`),
      verdict: newHits.length > 0 ? 'SURVIVES' : 'was a quoted needle',
      sample: (newHits[0] ?? oldHits[0]).text,
    });
  }
}
const subjectSurvives = newMembers.includes(SUBJECT_REL);
const selfNew = newMembers.filter((r) => r.startsWith(OWN_DIR_REL));
const nonSubjectOld = oldMembers.filter((r) => r !== SUBJECT_REL);
const nonSubjectNew = newMembers.filter((r) => r !== SUBJECT_REL);

pred('R2', 'the subject SURVIVES the correction: its rmSync@90 is a real call in executable code, '
  + 'not a quoted needle. If the correction removed the subject, P1\'s driven ReferenceError and '
  + 'this key would contradict each other and one of them would be wrong',
  `subject in corrected members: ${subjectSurvives} · its corrected hits `
  + JSON.stringify((join14.find((r) => r.rel === SUBJECT_REL) ?? { new: [] }).new),
  measured(fixturesOk ? subjectSurvives : null, (s) => s === true));

pred('R3', 'the corrected total is 1 — every non-subject member of the 14 was a quoted needle. '
  + 'Registered point value 1, i.e. all 13 non-subject members fall, of which 4 were already known '
  + 'to be strings from CORRECTION.md §1 (declared there as inputs) and 9 were unread at '
  + 'registration. A corrected total above 1 means there are REAL unbound-fs call sites in this '
  + 'repo\'s research drivers beyond the subject, which is a LARGER finding than the one this unit '
  + 'opened with. Still a FLOOR: blanking strings removes false positives and adds no reach',
  `.mjs walked ${mjs.length} · OLD key members ${oldMembers.length} · CORRECTED key members `
  + `${newMembers.length} ${JSON.stringify(newMembers)} · non-subject old ${nonSubjectOld.length} `
  + `· non-subject corrected ${nonSubjectNew.length} ${JSON.stringify(nonSubjectNew)} · self in `
  + `corrected ${selfNew.length} ${JSON.stringify(selfNew)}`,
  measured(fixturesOk ? newMembers : null, (ms) => ms.length === 1 && subjectSurvives));

pred('R4', 'the old key\'s members and the new key\'s are reported AS A JOIN, per file, each with '
  + 'the VERBATIM text of its hit line, so the reclassification is checkable by a reader rather '
  + 'than asserted by me. Registered with NO EXPECTATION beyond R3\'s count: this row exists so R3 '
  + 'cannot be satisfied by a number alone',
  `joined rows ${join14.length} · old members ${oldMembers.length} · every row carries verbatim `
  + `text: ${join14.every((r) => typeof r.sample === 'string' && r.sample.length > 0)} · subject row `
  + `present: ${join14.some((r) => r.rel === SUBJECT_REL)} · rows gained by the corrected key `
  + `(must be 0 — blanking can only drop a hit): `
  + `${newMembers.filter((r) => !oldMembers.includes(r)).length} · ${JSON.stringify(join14)}`,
  join14.length === oldMembers.length
    && join14.every((r) => typeof r.sample === 'string' && r.sample.length > 0)
    && join14.some((r) => r.rel === SUBJECT_REL)
    && newMembers.filter((r) => !oldMembers.includes(r)).length === 0);

// ─── guards ──────────────────────────────────────────────────────────────────────────────────────
const pkgDiff = git(['diff', '--stat', 'HEAD', '--', 'packages/']).trim();
leg('H0', 'nothing under `packages/` was read or written, read inside this driver\'s own tail',
  `git diff --stat HEAD -- packages/ : ${pkgDiff.length === 0 ? 'EMPTY' : JSON.stringify(pkgDiff)}`,
  pkgDiff.length === 0);

const porcelain = () => git(['status', '--porcelain', '-z']).split('\0')
  .filter((s) => s.length > 0)
  .map((s) => ({ code: s.slice(0, 2), path: s.slice(3) }));
const after = porcelain();
const outside = after.filter((e) => !e.path.startsWith(OWN_DIR_REL));
leg('H1', 'tree hygiene, NUL-delimited and slice(3) PER RECORD: nothing outside this unit\'s own '
  + 'directory is dirty at the end of the run',
  `porcelain ${after.length} ${JSON.stringify(after.map((e) => `${e.code}|${e.path}`))} · outside `
  + `${OWN_DIR_REL}: ${outside.length} ${JSON.stringify(outside.map((e) => e.path))}`,
  outside.length === 0);

const ranSubject = spawned.filter((s) => /^node\s/.test(s) && s.includes('attribute-each-restamp'));
leg('H2', 'THE SUBJECT WAS NEVER EXECUTED by this leg either. Keyed on node spawns from this '
  + 'driver\'s own ledger — and this leg spawns no node at all, because its fixtures are graded by '
  + 'calling the key in-process rather than by running them',
  `children ${spawned.length} · node spawns ${spawned.filter((s) => /^node\s/.test(s)).length} · `
  + `argvs that ran the subject ${ranSubject.length} · commands `
  + JSON.stringify([...new Set(spawned.map((s) => s.split(' ')[0]))]),
  ranSubject.length === 0);

leg('H3', 'the five fixtures live in a mkdtemp directory OUTSIDE the repository and are graded by '
  + 'passing their bytes to the key in-process, so nothing was executed and no repo byte written',
  `tmp ${JSON.stringify(TMP)} · outside: ${!TMP.startsWith(REPO)} · fixtures on disk `
  + JSON.stringify(readdirSync(FIX).sort()),
  !TMP.startsWith(REPO));

const CAP = join(HERE, 'captures-correction');
mkdirSync(CAP, { recursive: true });
writeFileSync(join(CAP, 'string-literals.json'), `${JSON.stringify({
  rev: REV,
  clock: new Date().toISOString(),
  fixtures: fixtureRows,
  fixturesOk,
  walked: mjs.length,
  oldMembers,
  newMembers,
  nonSubjectOld,
  nonSubjectNew,
  subjectSurvives,
  join: join14,
  guards: { pkgDiff, after, spawned, tmp: TMP },
}, null, 2)}\n`);

say(renderTail({ legs, preds }));
say('');
say('captures-correction/string-literals.json written');
process.exitCode = legs.some((l) => l.ok === false) ? 1 : 0;
