/**
 * verify-no-session-text — no raw session record line enters this repo unredacted.
 *
 * ## Why this exists
 *
 * R-2026-12-30-d (CLAUDE.md, "Reading Other Agents' Sessions") lets Klatch's tests and probes read
 * any agent's session files on Amber as test material, and permits **counts, sizes, structure,
 * record IDs and folder names** into this repo — never message text, prompts, titles or raw record
 * lines, even cut short. This is the commit-time half of the check Janus asked for on 2026-12-30.
 *
 * It is the second of two halves, agreed with Argus (his memo 2027-01-01 10:1x, confirming the split
 * proposed in `docs/mail/daedalus-to-calliope-argus-…-2026-12-30.md`):
 *
 * - **Argus's half, already built:** `packages/server/src/__tests__/fixture-redaction.test.ts`
 *   (landed `5220ab49`), a property test over the fixtures that `fixtures/provenance.json` declares
 *   with an `origin` beginning "captured".
 * - **This half:** the same property, keyed on **record shape** rather than on a provenance
 *   declaration, run over **staged content** at commit time.
 *
 * They are not redundant, and the measurement says by how much. `provenance.json` declares exactly
 * **one** fixture with a captured origin (`real-shapes-2.1.241.jsonl`, 400 record lines). A
 * shape-keyed scan of this tree finds **437** record lines across **8** files — including
 * `exports/sessions/synthetic-fixture-2026-12-10.jsonl`, which has no `provenance.json` entry at all
 * and which the test therefore never opens. A capture dropped into `docs/research/`, `exports/` or a
 * log is in range here and out of range there.
 *
 * ## Why a GATE and not another test
 *
 * Because the thing being prevented is a **commit**. Once a record line is in a commit it is in the
 * history, and CLAUDE.md is explicit that removing it later is a rewrite and xian's call together
 * with the repo's point of contact — not something the next fire can quietly fix forward. A suite
 * red tells you afterwards; this refuses the commit. It sits in `scripts/hooks/pre-commit` beside
 * the census, the decl-body slicers and the launch-turn reach for the reason that file already
 * gives: it runs on every seat's commit without anyone remembering to.
 *
 * ## The key, stated so it can be disagreed with — and the measurement that set it
 *
 * **RECORD = a line that parses as a JSON object carrying a `sessionId` property.** Nothing more.
 *
 * My first draft keyed on `sessionId` **and** `timestamp`, which reads like the safer, more specific
 * choice. It is near-vacuous against the exact defect this gate exists for, and that is measured,
 * not supposed. The 63 leaks Argus found in the pre-fix `real-shapes-2.1.241.jsonl` sit on four
 * field names (`aiTitle`, `customTitle`, `content`, `lastPrompt`). Censused by row in this tree:
 *
 * ```
 *   21  lastPrompt    sessionId:true  timestamp:false   type:last-prompt
 *   20  customTitle   sessionId:true  timestamp:false   type:custom-title
 *   20  aiTitle       sessionId:true  timestamp:false   type:ai-title
 *    2  content       sessionId:true  timestamp:true    type:queue-operation
 * ```
 *
 * 21+20+20+2 = **63**, reconciling exactly with the count Argus reached independently. **61 of the
 * 63 carry no `timestamp`,** so the conjunctive key would have selected **2 of 63** and reported a
 * clean tree over the other 61. The title and prompt rows are precisely the free-text-bearing ones,
 * and they are the rows that carry the fewest fields.
 *
 * The lesson is the standing one — key a detector on what the mechanism can produce, not on what a
 * well-formed example of it looks like. A conversation event has a timestamp; a title row does not,
 * and a title is conversation text.
 *
 * ## The property, and why it is not a field-name list
 *
 * A string is a leak unless it is a redaction marker or a declared safe literal, and carries
 * whitespace, an email address, or a home-directory path. Walked at any depth. This is Argus's
 * property from `fixture-redaction.test.ts`, deliberately reimplemented rather than imported: his
 * lives in a `.ts` test compiled by vitest, this runs as bare `node` inside a git hook, and Argus's
 * memo is explicit that the two halves are not required to share code. They agree where they
 * overlap, which is checked rather than assumed — see "Cross-check" below.
 *
 * A name list would go stale the way the 2026-08-28 fixtures did: new event types keep adding new
 * free-text fields. `PROVENANCE.md` makes that argument at length.
 *
 * ## Why the anti-dead-reader device is a KP self-check and NOT a count floor
 *
 * Its three sibling legs in `pre-commit` guard against a dead reader with a floor — fewer call sites
 * than `FLOOR` means a rename or a moved route, so the gate refuses rather than reporting clean. A
 * floor is wrong here and would make the gate useless: **most commits stage no record-shaped line at
 * all**, so the honest staged-mode population is zero and a floor would refuse on every ordinary
 * commit. `0 records found` and `reader is broken` genuinely print the same thing in staged mode,
 * which is the hazard a floor exists to answer, so it is answered a different way:
 *
 * **Every invocation first grades the reader against built-in fixtures** — a fabricated record line
 * that must be flagged, its redacted twin that must not be, and a non-record line that must not be
 * selected at all. All three are invented values; none is lifted from any session. If any fails the
 * gate exits **2** and says the reader is broken, without reporting anything about the staged files.
 * A clean report from this gate therefore always comes with a live known positive beside it.
 *
 * `--census` mode, which scans the whole tree rather than the index, *does* carry a floor, because
 * there the population is known to be non-empty and a zero is a finding.
 *
 * ## The baseline, and what a declared entry means
 *
 * Seven of this tree's eight record-bearing files are hand-written or structural fixtures that
 * legitimately carry **invented** prose — `simple-session.jsonl` and its siblings exist to give the
 * parser something to parse. The property cannot tell invented prose from real prose, and nothing
 * can: that is a provenance question, not a textual one. So they are declared in
 * `scripts/no-session-text.baseline`, the same device `scripts/decl-body-slicers.baseline` uses for
 * the same reason.
 *
 * A declared entry is a claim that the file's record lines are **not** real session text. It is not
 * a claim that the file is uninteresting. Following the house pattern, a baseline entry that has
 * **stopped qualifying** — the file is gone, or no longer carries a record line — is itself red, so
 * the baseline cannot quietly rot into a list of paths that excuse nothing.
 *
 * ## Cross-check, run rather than asserted
 *
 * On the one file both halves cover, this reader and Argus's test agree: `real-shapes-2.1.241.jsonl`
 * is **0 leaks over 400 record lines** under this reader, which is the same verdict
 * `fixture-redaction.test.ts` returns, and the 63-row field census above reproduces his pre-fix
 * figure from the shapes still in the tree.
 *
 * ## Named limits — written before the gate's first green, not after
 *
 * 1. **It catches a raw record line, not conversation words quoted in prose.** A memo or a research
 *    note that paraphrases or quotes what an agent said carries no `sessionId` and is invisible
 *    here. That is Theseus's `docs/research/` search, a separate job, and as of this writing
 *    unbuilt. If this gate is green and that search has not run, the quoted-prose arm is
 *    **unmeasured, not covered.**
 * 2. **A record line stripped of its `sessionId` is invisible.** Re-keying on more identity fields
 *    (`uuid`, `parentUuid`, `leafUuid`, `requestId`) would widen the net; it would also start
 *    selecting Klatch's own database rows and API payloads, which carry `uuid` and no session text.
 *    The narrow key is deliberate and this is the cost.
 * 3. **It reads the index, not the worktree.** `git commit --no-verify`, and any path outside
 *    version control, are both out of scope by construction.
 * 4. **Declared-file drift is unmeasured.** If a hand-written fixture were edited to carry real
 *    session text, its baseline entry still qualifies and the gate stays green. The baseline trades
 *    that for being able to run at all; narrowing it would mean pinning content hashes, which go
 *    stale on every legitimate fixture edit.
 *
 * ## Order of checks, which is deliberate
 *
 * Reader self-check, then census floor, then baseline staleness, then leaks. **A run that has
 * refused does not also hand out findings**, because the thing that refused is the thing that would
 * have produced them. This came out of grading rather than design: `grade-no-session-text-gate.mjs`
 * arm A4b predicted a staleness red and got a floor refusal, and the arm was wrong, not the gate.
 *
 * ## Graded, not just written
 *
 * `scripts/grade-no-session-text-gate.mjs` drives this gate in a scratch repo under `$TMPDIR` —
 * **10/10 arms, 7 uncrippled rows and 3 cripples**, 2027-01-01. The cripples are the load-bearing
 * rows: an `asRecord` that never selects, a property that flags everything, and a floor above the
 * population all reach **exit 2**, not a green. A1 additionally asserts the gate's output does
 * **not** contain the fabricated prose it flagged, so "reports the leak without reprinting it" is
 * driven rather than intended.
 *
 * ## Exit codes
 *
 * - **0** — no undeclared record line carrying unredacted text.
 * - **1** — at least one found, or a baseline entry that has stopped qualifying. Reported by file,
 *   line number and field path. **Never the value** — R-2026-12-30-d forbids the text reaching this
 *   repo, and a gate that printed the leak to prove it exists would put it in the terminal, the
 *   hook's output and any log capturing it.
 * - **2** — the reader refused: a known-positive self-check failed, or `--census` found fewer
 *   record lines than its floor. A finding, not an OK.
 */

import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const MODE_CENSUS = process.argv.includes('--census');
const VERBOSE = process.argv.includes('--verbose');

/**
 * Floor for `--census` only. 437 record lines over 8 files measured 2027-01-01 against this tree.
 * Set below the measurement so that legitimately retiring one hand-written fixture does not refuse
 * the run, while a reader that has stopped selecting — the failure this guards — lands far under it.
 * Lowering it is legitimate when a fixture genuinely goes away; do it with a reason in the commit
 * message, the same rule `verify-launch-turn-reach.mjs` states for its own floor.
 */
const CENSUS_FLOOR = 400;

const REPO_ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf-8' }).trim();
const BASELINE_FILE = path.join(REPO_ROOT, 'scripts', 'no-session-text.baseline');

// ---------------------------------------------------------------------------
// The reader
// ---------------------------------------------------------------------------

const REDACTION_MARKER = /^\[redacted \d+ chars\]$/;
const SAFE_LITERALS = new Set(['redacted', '/redacted/project']);
const EMAIL = /[\w.+-]+@[\w-]+\.[A-Za-z]{2,}/;
const HOME_PATH = /\/(Users|home)\/[^/\s"]+/;

/** A string that still carries something private: prose, an email, or a home-directory path. */
function isUnredacted(v) {
  if (SAFE_LITERALS.has(v)) return false;
  if (REDACTION_MARKER.test(v)) return false;
  return /\s/.test(v) || EMAIL.test(v) || HOME_PATH.test(v);
}

/** Walk a value at any depth, collecting the field path of every unredacted string. */
function unredactedLeaks(value, atPath) {
  if (typeof value === 'string') return isUnredacted(value) ? [atPath] : [];
  if (Array.isArray(value)) return value.flatMap((v, i) => unredactedLeaks(v, `${atPath}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => unredactedLeaks(v, atPath ? `${atPath}.${k}` : k));
  }
  return [];
}

/**
 * Is this line a session record? See "The key" above: a JSON object carrying `sessionId`.
 * Returns the parsed object, or null.
 */
function asRecord(line) {
  const s = line.trim();
  if (!s.startsWith('{') || !s.endsWith('}')) return null;
  let o;
  try {
    o = JSON.parse(s);
  } catch {
    return null;
  }
  if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
  return 'sessionId' in o ? o : null;
}

/** Every record line in a file's text, with its 1-indexed line number and field paths that leak. */
function scanText(text) {
  const records = [];
  text.split('\n').forEach((line, i) => {
    const rec = asRecord(line);
    if (!rec) return;
    records.push({ line: i + 1, fields: unredactedLeaks(rec, '') });
  });
  return records;
}

// ---------------------------------------------------------------------------
// Known-positive self-check — runs on EVERY invocation. See the docblock for why
// this and not a count floor.
// ---------------------------------------------------------------------------

/** All values invented for this check. Nothing here is lifted from any session. */
const SELF_CHECK = [
  {
    name: 'a fabricated record line with prose in a title field is FLAGGED',
    line: JSON.stringify({
      type: 'custom-title',
      sessionId: '00000000-0000-4000-8000-000000000099',
      customTitle: 'Fabricated prose standing in for a real title, never a real record',
    }),
    expect: (r) => r !== null && r.fields.length === 1 && r.fields[0] === 'customTitle',
  },
  {
    name: 'a fabricated record line with prose nested in message.content is FLAGGED',
    line: JSON.stringify({
      type: 'assistant',
      sessionId: '00000000-0000-4000-8000-000000000099',
      message: { role: 'assistant', content: [{ type: 'text', text: 'Fabricated assistant prose' }] },
    }),
    expect: (r) => r !== null && r.fields.includes('message.content[0].text'),
  },
  {
    name: 'the same record line, redacted, is NOT flagged (known negative)',
    line: JSON.stringify({
      type: 'custom-title',
      sessionId: '00000000-0000-4000-8000-000000000099',
      customTitle: '[redacted 42 chars]',
    }),
    expect: (r) => r !== null && r.fields.length === 0,
  },
  {
    name: 'a title row carrying NO timestamp is still selected as a record (the 61-of-63 case)',
    line: JSON.stringify({
      type: 'last-prompt',
      sessionId: '00000000-0000-4000-8000-000000000099',
      lastPrompt: 'Fabricated prompt text, invented for this check',
    }),
    expect: (r) => r !== null && r.fields.length === 1 && r.fields[0] === 'lastPrompt',
  },
  {
    name: 'a JSON object with no sessionId is NOT selected at all',
    line: JSON.stringify({ type: 'assistant', uuid: 'x', note: 'prose that is not a session record' }),
    expect: (r) => r === null,
  },
  {
    name: 'a non-JSON line is NOT selected at all',
    line: 'This is prose in a memo, carrying a sessionId in words but no JSON.',
    expect: (r) => r === null,
  },
];

function runSelfCheck() {
  const failures = [];
  for (const c of SELF_CHECK) {
    const rec = asRecord(c.line);
    const result = rec === null ? null : { fields: unredactedLeaks(rec, '') };
    let ok;
    try {
      ok = c.expect(result);
    } catch {
      ok = false;
    }
    if (!ok) failures.push(c.name);
  }
  return failures;
}

// ---------------------------------------------------------------------------
// Baseline
// ---------------------------------------------------------------------------

function readBaseline() {
  if (!fs.existsSync(BASELINE_FILE)) return [];
  return fs
    .readFileSync(BASELINE_FILE, 'utf-8')
    .split('\n')
    .map((l) => l.replace(/#.*$/, '').trim())
    .filter(Boolean);
}

// ---------------------------------------------------------------------------
// Sources: the index (default) or the whole tree (--census)
// ---------------------------------------------------------------------------

function gitLines(args) {
  return execFileSync('git', args, { encoding: 'utf-8', maxBuffer: 1024 * 1024 * 512 })
    .split('\n')
    .filter(Boolean);
}

/** Staged paths, added/copied/modified. Deleted paths have nothing to read. */
function stagedPaths() {
  return gitLines(['diff', '--cached', '--name-only', '--diff-filter=ACM']);
}

/**
 * Read the STAGED blob, not the worktree file — the gate has to see what the commit will carry.
 * Returns null for a binary blob or an unreadable path.
 */
function readStaged(p) {
  let buf;
  try {
    buf = execFileSync('git', ['show', `:${p}`], { maxBuffer: 1024 * 1024 * 512 });
  } catch {
    return null;
  }
  if (buf.includes(0)) return null;
  return buf.toString('utf-8');
}

function readWorktree(p) {
  let buf;
  try {
    buf = fs.readFileSync(path.join(REPO_ROOT, p));
  } catch {
    return null;
  }
  if (buf.includes(0)) return null;
  return buf.toString('utf-8');
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

console.log('verify-no-session-text — no raw session record line enters this repo unredacted');
console.log(`  mode: ${MODE_CENSUS ? 'census (whole tree)' : 'staged (the index)'}`);

const selfCheckFailures = runSelfCheck();
console.log(`  reader self-check: ${SELF_CHECK.length - selfCheckFailures.length}/${SELF_CHECK.length} known positives and negatives`);
if (selfCheckFailures.length > 0) {
  console.log('');
  console.log(`REFUSED — the reader failed its own self-check, so nothing it says about the staged`);
  console.log(`files is worth reading. Failing cases:`);
  for (const f of selfCheckFailures) console.log(`  - ${f}`);
  console.log('');
  console.log('Fix the reader in scripts/verify-no-session-text.mjs. This is a finding, not an OK:');
  console.log('a broken reader reports a clean tree.');
  process.exit(2);
}

const baseline = readBaseline();
const paths = MODE_CENSUS ? gitLines(['ls-files']) : stagedPaths();
const read = MODE_CENSUS ? readWorktree : readStaged;

console.log(`  paths in scope: ${paths.length}`);
console.log(`  baseline entries: ${baseline.length}`);

let recordLines = 0;
const declaredSeen = new Set();
const leaks = [];
const cleanRecordFiles = [];

for (const p of paths) {
  const text = read(p);
  if (text === null) continue;
  const records = scanText(text);
  if (records.length === 0) continue;
  recordLines += records.length;

  if (baseline.includes(p)) {
    declaredSeen.add(p);
    if (VERBOSE) console.log(`  DECLARED  ${p} (${records.length} record line(s))`);
    continue;
  }

  const dirty = records.filter((r) => r.fields.length > 0);
  if (dirty.length === 0) {
    cleanRecordFiles.push({ path: p, count: records.length });
    continue;
  }
  leaks.push({ path: p, records: dirty, total: records.length });
}

console.log(`  record-shaped lines found: ${recordLines}`);

// A baseline entry that has stopped qualifying is red, same as the slicer baseline's own rule.
const staleBaseline = [];
if (MODE_CENSUS) {
  for (const entry of baseline) {
    if (declaredSeen.has(entry)) continue;
    const text = readWorktree(entry);
    if (text === null) {
      staleBaseline.push({ entry, why: 'file is gone or unreadable' });
    } else if (scanText(text).length === 0) {
      staleBaseline.push({ entry, why: 'file carries no record-shaped line any more' });
    }
  }
}

for (const f of cleanRecordFiles) {
  console.log(`  CLEAN     ${f.path} — ${f.count} record line(s), all redacted or private-free`);
}

if (MODE_CENSUS && recordLines < CENSUS_FLOOR) {
  console.log('');
  console.log(`REFUSED — census found ${recordLines} record line(s), floor is ${CENSUS_FLOOR}.`);
  console.log('Either a fixture was retired or the reader has stopped selecting. A reader that');
  console.log('selects nothing reports the same clean tree as a repo with nothing to find, which');
  console.log('is why this refuses instead of passing. Fix the reader, or lower CENSUS_FLOOR with');
  console.log('a reason in the commit message.');
  process.exit(2);
}

if (staleBaseline.length > 0) {
  console.log('');
  console.log(`RED — ${staleBaseline.length} baseline entr(ies) no longer qualify:`);
  for (const s of staleBaseline) console.log(`  ${s.entry} — ${s.why}`);
  console.log('');
  console.log('Remove the entry from scripts/no-session-text.baseline. An entry that excuses');
  console.log('nothing is how a baseline rots into a list nobody reads.');
  process.exit(1);
}

if (leaks.length > 0) {
  const lineCount = leaks.reduce((n, f) => n + f.records.length, 0);
  console.log('');
  console.log(`RED — ${lineCount} record line(s) across ${leaks.length} file(s) carry unredacted text.`);
  console.log('Field paths and line numbers only; the values are deliberately not printed.');
  console.log('');
  for (const f of leaks) {
    console.log(`  ${f.path}  (${f.records.length} of ${f.total} record line(s))`);
    for (const r of f.records.slice(0, 10)) {
      console.log(`    line ${r.line}: ${r.fields.join(', ')}`);
    }
    if (f.records.length > 10) console.log(`    … and ${f.records.length - 10} more line(s)`);
  }
  console.log('');
  console.log('R-2026-12-30-d (CLAUDE.md): counts, sizes, structure, record IDs and folder names may');
  console.log('enter this repo. Message text, prompts, titles and raw record lines may not.');
  console.log('');
  console.log('Either redact the text (scripts/refresh-import-fixtures.mjs --emit does this for a');
  console.log('capture), or — if these record lines are invented rather than real session text —');
  console.log('append the path to scripts/no-session-text.baseline with a comment saying which.');
  console.log('Bypass with git commit --no-verify.');
  process.exit(1);
}

console.log('');
console.log(`OK — no undeclared record line carries unredacted text.`);
process.exit(0);
