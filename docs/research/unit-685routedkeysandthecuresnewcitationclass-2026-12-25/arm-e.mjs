/**
 * `unit-685` arm E — the citation class the pin CURE created: does a cited `unit-NNN` resolve?
 *
 * The 12-25 cure replaced a line pin in `scripts/verify-harness-typecheck.mjs` with a construct name
 * plus "graded CORRECT by hand at `unit-684`". A line pin was traded for a unit id, which is the right
 * trade only if the id resolves. So: census every `unit-\d+` token written inside a COMMENT in the
 * same population arm D walks, and resolve each against the repo's own convention, which is a
 * directory `docs/research/unit-NNN<slug>-<date>/`.
 *
 * Two resolution levels, reported separately, because "dangling" and "findable only by a repo-wide
 * grep" are different failures and collapsing them would overstate:
 *   L1  a `docs/research/unit-NNN*` directory exists        -- resolves under the convention
 *   L2  the id occurs anywhere else in the tracked tree      -- recoverable, but not under the convention
 *
 * KNOWN POSITIVES, checked before any total or any zero from this arm is allowed to be a figure
 * (a key returning a number is not a finding until a member with a known answer comes back right):
 *   KP-A  `unit-684`  MUST be L1-UNRESOLVED  (no such directory; it is a commit label)
 *   KP-B  `unit-679`  MUST be L1-RESOLVED    (`docs/research/unit-679…` was ls-ed this fire)
 * If either fails, this arm prints WITHDRAWN and its figures do not enter RESULTS.md.
 *
 * Declared limits:
 *   - Keys on the literal token `unit-\d+`. A unit named in words is invisible, unmeasured.
 *   - The prefix match pins the digits: `unit-68` must not resolve against `unit-680`, so the
 *     directory's own id is parsed from `^unit-(\d+)` rather than tested as a string prefix.
 *   - L2 is a grep over tracked files only, via `git grep -l`, so an id living in an untracked
 *     scratch file reads as dangling. That is the correct direction for a durability claim.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const out = [];
const say = (s = '') => { out.push(s); console.log(s); };

const researchDir = path.join(REPO, 'docs/research');
const haveIds = new Set();
for (const d of fs.readdirSync(researchDir)) {
  const m = /^unit-(\d+)/.exec(d);
  if (m) haveIds.add(m[1]);
}

const dirs = [path.join(REPO, 'scripts'), path.join(REPO, 'scripts/lib')];
const files = [];
for (const d of dirs) for (const f of fs.readdirSync(d)) if (f.endsWith('.mjs')) files.push(path.join(d, f));
files.sort();

function lineOfIndex(src, idx) {
  let n = 1;
  for (let i = 0; i < idx; i++) if (src[i] === '\n') n++;
  return n;
}

const cites = [];
for (const abs of files) {
  const rel = path.relative(REPO, abs);
  const src = fs.readFileSync(abs, 'utf8');
  const blanked = stripSource(src, false);
  const re = /unit-(\d+)/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    // keep only matches that sit inside a comment (blanked by the stripper)
    if (blanked.slice(m.index, m.index + m[0].length).trim() !== '') continue;
    cites.push({ rel, id: m[1], line: lineOfIndex(src, m.index) });
  }
}

const idSet = [...new Set(cites.map((c) => c.id))].sort((a, b) => Number(a) - Number(b));
const unresolved = idSet.filter((id) => !haveIds.has(id));

/** L2: does the id occur anywhere else in the TRACKED tree? */
function l2(id) {
  try {
    const r = execFileSync('git', ['-C', REPO, 'grep', '-l', '-F', `unit-${id}`], { encoding: 'utf8' });
    return r.split('\n').filter(Boolean);
  } catch { return []; }
}

say('=== ARM E — do the unit ids cited in scripts/*.mjs comments resolve? (first run of this file) ===');
say('');
say(`research directories with a parseable id: ${haveIds.size}`);
say(`files walked: ${files.length}`);
say(`unit-id citations inside comments: ${cites.length}`);
say(`distinct ids cited: ${idSet.length}`);
say('');

const kpA = !haveIds.has('684');
const kpB = haveIds.has('679');
say('--- KNOWN POSITIVES, evaluated before any figure above is allowed to stand');
say(`    KP-A  unit-684 L1-UNRESOLVED : ${kpA ? 'HIT' : 'MISS'}`);
say(`    KP-B  unit-679 L1-RESOLVED   : ${kpB ? 'HIT' : 'MISS'}`);
say(`    => arm E figures ${kpA && kpB ? 'STAND' : 'WITHDRAWN'}`);
say('');

say(`--- L1-UNRESOLVED ids (no docs/research/unit-NNN* directory): ${unresolved.length}`);
for (const id of unresolved) {
  const where = cites.filter((c) => c.id === id).map((c) => `${c.rel}:${c.line}`);
  const other = l2(id).filter((f) => !f.startsWith('scripts/'));
  say(`    unit-${id}  cited at ${where.join(', ')}`);
  say(`        L2 (tracked files outside scripts/ naming it): ${other.length}${other.length ? ` -> ${other.slice(0, 4).join(', ')}` : '  <-- DANGLING under both levels'}`);
}
say('');

say('--- every distinct cited id, resolution under L1');
for (const id of idSet) {
  const n = cites.filter((c) => c.id === id).length;
  say(`    unit-${id}  cites=${n}  L1=${haveIds.has(id) ? 'resolved' : 'UNRESOLVED'}`);
}

fs.writeFileSync(path.join(HERE, 'captures', 'arm-e-unit-id-citations.out'), `${out.join('\n')}\n`);
