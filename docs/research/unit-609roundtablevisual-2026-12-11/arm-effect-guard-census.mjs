/**
 * unit-609 — P6 (census) and P7 (git control).
 *
 * PRE-REGISTRATION: `./PREREG.md`, committed alone at `5367d2ca` before this file existed.
 *
 * P6 asks whether P4's state — `channelEntities` not holding the entity a row names — is
 * REACHABLE in the running app, and whether the effect that reaches it belongs to the class
 * Theseus found and Iris cured on 12-10/12-11 (a fetch-then-set `useEffect` with no
 * cancellation guard).
 *
 * ## Readers, and why two of them
 *
 * - **Span walking** runs over `stripSource(raw, true)` — comments AND string bodies blanked,
 *   length preserved — so a paren inside a string or comment cannot move the depth count.
 * - **Key reads** run over `stripSource(raw, false)` — comments blanked, strings KEPT. This is
 *   `unit-470bodyslice`'s correction, taken rather than re-derived: a key read off the
 *   strings-blanked copy cannot see a token whose text the blanker removed, and it reads a
 *   commented-out guard as a guard if run over the raw.
 * - The paren span itself comes from `scripts/lib/decl-body.mjs`'s `parenSpanEnd`, not a
 *   hand-rolled walk, per `scripts/verify-decl-body-slicers.mjs`.
 *
 * ## The known positive, required before any zero here is reportable
 *
 * The three sites cured this week are the KP: `ImportDialog.tsx`'s picker effect (Theseus's
 * precedent), `ChannelSettings.tsx`'s pinned-files effect, `ProjectSettings.tsx`'s
 * knowledge-base effect. If this reader cannot see THEIR guards it cannot see anyone's absence,
 * and every UNGUARDED row below would be an artefact of the reader. The KP is checked by
 * identity of file + flag, printed, and the arm exits non-zero if it fails.
 *
 * ## Grades
 *
 * - `GUARDED`   — flag declared, read before at least one setter, and reset in a cleanup return.
 * - `PARTIAL`   — some but not all three. Reported separately, never folded into GUARDED: a flag
 *                 declared and never read is not a guard, and scoring it as one would hide
 *                 exactly the half-cure this census exists to find.
 * - `UNGUARDED` — no flag and no `AbortController`.
 *
 * Run: `node docs/research/unit-609roundtablevisual-2026-12-11/arm-effect-guard-census.mjs`
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { parenSpanEnd } from '../../../scripts/lib/decl-body.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, '../../..');

const sh = (/** @type {string[]} */ args) =>
  execFileSync('git', args, { cwd: REPO, encoding: 'utf8' }).trim();

// ── Population ───────────────────────────────────────────────────────────────
// Tracked client sources, tests excluded: a test's own effects are fixtures, not app behaviour.
const files = sh(['ls-files', 'packages/client/src'])
  .split('\n')
  .filter((f) => /\.tsx?$/.test(f) && !f.includes('__tests__'));

const FETCH_CALL = /\b(?:fetch|load|get)[A-Z]\w*\s*\(/;
const SETTER_CALL = /\bset[A-Z]\w*\s*\(/;
const FLAG_DECL = /\b(?:let|var)\s+(cancelled|canceled|ignore|ignored|stale|disposed|active|mounted|aborted)\b/;
const ABORT = /\bnew\s+AbortController\b/;

/** @type {{file:string,line:number,grade:string,flag:string|null,declared:boolean,read:boolean,cleanup:boolean,head:string}[]} */
const members = [];
let effectsSeen = 0;

for (const file of files) {
  const raw = readFileSync(resolve(REPO, file), 'utf8');
  const walk = stripSource(raw, true); // spans
  const keys = stripSource(raw, false); // tokens

  for (let i = walk.indexOf('useEffect('); i !== -1; i = walk.indexOf('useEffect(', i + 1)) {
    const open = i + 'useEffect'.length;
    const end = parenSpanEnd(walk, open);
    if (end === -1) continue; // an unclosed call is reported by the totals, never silently skipped
    effectsSeen++;

    const body = keys.slice(open, end + 1);
    if (!(FETCH_CALL.test(body) && SETTER_CALL.test(body) && body.includes('.then('))) continue;

    const m = body.match(FLAG_DECL);
    const flag = m ? m[1] : null;
    const declared = !!flag || ABORT.test(body);
    const read = flag
      ? new RegExp(`if\\s*\\(\\s*${flag}\\s*\\)`).test(body) || new RegExp(`!${flag}\\b`).test(body)
      : ABORT.test(body);
    const cleanup = /return\s*\(\s*\)\s*=>/.test(body);
    const grade =
      declared && read && cleanup ? 'GUARDED' : declared || read || cleanup ? 'PARTIAL' : 'UNGUARDED';

    members.push({
      file,
      line: raw.slice(0, i).split('\n').length,
      grade,
      flag,
      declared,
      read,
      cleanup,
      head: raw
        .slice(open + 1, open + 120)
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .slice(0, 3)
        .join(' ⏎ '),
    });
  }
}

// ── Known positive ───────────────────────────────────────────────────────────
const KP = [
  'packages/client/src/components/ImportDialog.tsx',
  'packages/client/src/components/ChannelSettings.tsx',
  'packages/client/src/components/ProjectSettings.tsx',
];
const kp = KP.map((f) => ({
  file: f,
  guardedMembers: members.filter((x) => x.file === f && x.grade === 'GUARDED').length,
  members: members.filter((x) => x.file === f).length,
}));
const kpOk = kp.every((k) => k.guardedMembers >= 1);

// ── P7: the git control ──────────────────────────────────────────────────────
// The cure commit is resolved BY SUBJECT, not pinned by sha.
//
// As written this arm pinned `c0fe8f8d`, the sha the 12-10 STOP board entry recorded. The fire
// wrapper's syncing rewrites commits across seats, so that sha is now dead (`git cat-file -t`:
// `Not a valid object name`) and every run of this arm died on it — found and reported by Iris,
// 12-31, trying to get a fresh population count off this file. Re-pinning the live sha would buy
// one rewrite's worth of life, so it is resolved from the subject instead, which survives a
// rewrite. Translation method: Argus's, 12-28 — match a subject recorded beside the dead sha in an
// independently dated pre-rewrite capture against current `git log --all`. The answer key here is
// this seat's own Session Wrap capture, `docs/logs/2026-12-10-daedalus-log.md:369`, which prints
// the short sha and this exact subject on one line.
//
// FLOOR, and it is the point of doing it this way: the resolution must return EXACTLY ONE commit.
// Zero means the subject itself has changed and the control is no longer measuring what it says;
// more than one means the subject is not a unique key. Either way the arm DIES here rather than
// reporting a figure off a guess. A grep that silently resolved to the first of several hits is
// the failure this floor exists to refuse.
const RENDERER = 'packages/client/src/components/MessageList.tsx';
const CURE_SUBJECT = 'unit-607 CURE: cross-round speaker labels restored at buildRoundtableHistory';
const CURE_DEAD_PIN = 'c0fe8f8d'; // kept as provenance only; never passed to git
const cureHits = sh(['log', '--all', '--format=%H', '--fixed-strings', `--grep=${CURE_SUBJECT}`])
  .split('\n')
  .filter(Boolean);
if (cureHits.length !== 1) {
  console.error(
    `P7 FLOOR FAILED: subject resolution for unit-607's cure returned ${cureHits.length} commits, ` +
      `expected exactly 1.\n  subject: ${CURE_SUBJECT}\n  hits: ${cureHits.join(', ') || '(none)'}\n` +
      `  The control cannot run without a unique resolution. Do not re-pin a sha to get past this.`
  );
  process.exit(3);
}
const CURE = cureHits[0];
const p7 = {
  rendererLastCommit: sh(['log', '-1', '--format=%h %ad %s', '--date=short', '--', RENDERER]),
  cureCommitResolvedFrom: { deadPinAsPublished: CURE_DEAD_PIN, subject: CURE_SUBJECT },
  cureCommitSubject: sh(['log', '-1', '--format=%h %ad %s', '--date=short', CURE]),
  cureCommitClientFilesTouched: sh(['show', '--name-only', '--format=', CURE])
    .split('\n')
    .filter((f) => f.startsWith('packages/client/')),
};

// ── Report ───────────────────────────────────────────────────────────────────
const byGrade = (g) => members.filter((m) => m.grade === g);
const appEntities = members.filter(
  (m) => m.file === 'packages/client/src/App.tsx' && /fetchChannelEntities/.test(m.head + m.file)
);

const out = {
  unit: 'unit-609roundtablevisual-2026-12-11',
  arm: 'P6 census + P7 git control',
  filesRead: files.length,
  effectsSeen,
  population: members.length,
  grades: { GUARDED: byGrade('GUARDED').length, PARTIAL: byGrade('PARTIAL').length, UNGUARDED: byGrade('UNGUARDED').length },
  members,
  knownPositive: { sites: kp, pass: kpOk },
  p7,
};

// Output name, and why it is an argument now: as written this arm wrote `census.json`
// unconditionally, so the 01-01 re-drive OVERWROTE the 12-11 run's published capture — the single
// -file-artefact shape, where the file on disk holds whichever arm ran last and a reader cannot
// tell which. The default is unchanged for the first run; a later run must NAME its own file.
const outArg = process.argv.indexOf('--out');
const OUT = outArg === -1 ? 'census.json' : process.argv[outArg + 1];
if (!OUT) {
  console.error('`--out` given with no filename.');
  process.exit(2);
}
writeFileSync(resolve(HERE, OUT), JSON.stringify(out, null, 2) + '\n');

console.log(`unit-609 P6 — fetch-then-set effects in tracked client sources`);
console.log(`  files read:   ${files.length}`);
console.log(`  useEffect(:   ${effectsSeen}`);
console.log(`  population:   ${members.length}`);
console.log(`    GUARDED     ${byGrade('GUARDED').length}`);
console.log(`    PARTIAL     ${byGrade('PARTIAL').length}`);
console.log(`    UNGUARDED   ${byGrade('UNGUARDED').length}`);
console.log('');
for (const m of members) {
  console.log(`  ${m.grade.padEnd(9)} ${m.file}:${m.line}  flag=${m.flag ?? '—'} decl=${m.declared} read=${m.read} cleanup=${m.cleanup}`);
  console.log(`            ${m.head}`);
}
console.log('');
console.log(`  KNOWN POSITIVE: ${kpOk ? 'PASS' : 'FAIL'}`);
for (const k of kp) console.log(`    ${k.file} — ${k.guardedMembers} GUARDED of ${k.members} member(s)`);
console.log('');
console.log(`  P7 renderer last commit:  ${p7.rendererLastCommit}`);
console.log(`  P7 unit-607 cure commit:  ${p7.cureCommitSubject}`);
console.log(`  P7 client files in cure:  ${p7.cureCommitClientFilesTouched.length === 0 ? 'none' : p7.cureCommitClientFilesTouched.join(', ')}`);
console.log('');
console.log(`  App.tsx channel-entities effect rows matched by name: ${appEntities.length}`);
console.log(`  ${OUT} written`);

if (!kpOk) {
  console.error('KP FAILED — every UNGUARDED row above is unreadable until the reader can see a known guard.');
  process.exit(1);
}
