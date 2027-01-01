/**
 * grade-no-session-text-gate — does `verify-no-session-text.mjs` actually redden?
 *
 * A gate that exits 0 on this tree has told you nothing: a dead reader prints the same green as a
 * clean repo. The gate carries a built-in self-check for exactly that reason, but the self-check
 * grades the *reader* (`asRecord` + `unredactedLeaks`) and not the *gate* — not the staged-blob
 * path, not the baseline, not the exit codes, not the census floor. Those are the parts a hook
 * depends on and the parts nothing had driven. This drives them.
 *
 * ## Method, and why a scratch repo
 *
 * Every arm runs against a throwaway git repo under `$TMPDIR`, never this one. Two reasons, both
 * standing lessons rather than caution:
 *
 * - The arms have to **stage** files to exercise the default mode at all, and staging fabricated
 *   leak files into a live worktree's index — which is shared with every other seat's worktree — is
 *   how a grading run ends up in somebody's commit.
 * - A scratch copy placed *inside* the repo runs the repo's own lifecycle scripts and hooks against
 *   the real repo. Outside `$TMPDIR` it cannot.
 *
 * The scratch repo gets the gate and a scratch baseline, so the baseline arms can be driven without
 * editing the real `scripts/no-session-text.baseline`.
 *
 * ## Crippling
 *
 * Arms 5 and 6 cripple the gate's own source in the scratch copy — the self-check predicate and the
 * census floor. The cripples are applied to the scratch file only; the real gate is never edited.
 * An uncrippled row is driven in the same run (arms 1-4), so the table is not all-green on a dead
 * detector.
 *
 * All record values below are invented for this file. Nothing is lifted from any session.
 *
 * Exit 0 = every arm landed as predicted. Exit 1 = at least one did not.
 */

import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';

const GATE_SRC = path.join(path.dirname(new URL(import.meta.url).pathname), 'verify-no-session-text.mjs');

const scratch = fs.mkdtempSync(path.join(process.env.TMPDIR || os.tmpdir(), 'vnst-grade-'));
const SCRIPTS = path.join(scratch, 'scripts');
const GATE = path.join(SCRIPTS, 'verify-no-session-text.mjs');
const BASELINE = path.join(SCRIPTS, 'no-session-text.baseline');

function git(args, cwd = scratch) {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf-8',
    env: { ...process.env, GIT_AUTHOR_NAME: 'grade', GIT_AUTHOR_EMAIL: 'grade@example.invalid', GIT_COMMITTER_NAME: 'grade', GIT_COMMITTER_EMAIL: 'grade@example.invalid' },
  });
}

/** Run the scratch gate; return { code, out }. */
function runGate(args = []) {
  try {
    const out = execFileSync('node', [GATE, ...args], { cwd: scratch, encoding: 'utf-8' });
    return { code: 0, out };
  } catch (e) {
    return { code: e.status ?? -1, out: (e.stdout || '') + (e.stderr || '') };
  }
}

function writeRecord(file, obj) {
  fs.writeFileSync(path.join(scratch, file), JSON.stringify(obj) + '\n');
}

function resetIndex() {
  // Drop everything from the index and the worktree between arms, so each arm's population is its
  // own and not the previous arm's leftovers.
  for (const f of fs.readdirSync(scratch)) {
    if (f === '.git' || f === 'scripts') continue;
    fs.rmSync(path.join(scratch, f), { recursive: true, force: true });
  }
  git(['add', '-A']);
}

// --- set up the scratch repo -----------------------------------------------
fs.mkdirSync(SCRIPTS, { recursive: true });
fs.copyFileSync(GATE_SRC, GATE);
fs.writeFileSync(BASELINE, '# scratch baseline, written by grade-no-session-text-gate.mjs\n');
git(['init', '-q', '.']);
git(['add', '-A']);
git(['commit', '-q', '-m', 'scratch base']);

const GATE_TEXT = fs.readFileSync(GATE_SRC, 'utf-8');

// Invented values, reused across arms.
const SID = '00000000-0000-4000-8000-000000000099';
const PROSE = 'Fabricated prose invented for this grading arm, never a real record';

const results = [];
function arm(id, what, predicted, fn) {
  let actual, ok;
  try {
    actual = fn();
    ok = actual.code === predicted.code && predicted.check(actual.out);
  } catch (e) {
    actual = { code: -1, out: String(e) };
    ok = false;
  }
  results.push({ id, what, predicted: predicted.code, actual: actual.code, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${id}  exit ${actual.code} (predicted ${predicted.code})  — ${what}`);
  if (!ok) console.log(actual.out.split('\n').map((l) => '        | ' + l).join('\n'));
  return actual;
}

// --- Arm 1: a staged record line carrying prose must redden -----------------
arm('A1', 'staged record line with prose in a title field → RED', {
  code: 1,
  check: (o) => o.includes('leak.jsonl') && o.includes('customTitle') && !o.includes(PROSE),
}, () => {
  resetIndex();
  writeRecord('leak.jsonl', { type: 'custom-title', sessionId: SID, customTitle: PROSE });
  git(['add', 'leak.jsonl']);
  return runGate();
});

// --- Arm 2: the same line, redacted, must pass ------------------------------
arm('A2', 'same record line, redacted → OK (known negative)', {
  code: 0,
  check: (o) => o.includes('OK —'),
}, () => {
  resetIndex();
  writeRecord('leak.jsonl', { type: 'custom-title', sessionId: SID, customTitle: '[redacted 42 chars]' });
  git(['add', 'leak.jsonl']);
  return runGate();
});

// --- Arm 3: a JSON object with no sessionId is out of scope -----------------
arm('A3', 'staged JSON object with prose but NO sessionId → OK (not selected)', {
  code: 0,
  check: (o) => o.includes('record-shaped lines found: 0'),
}, () => {
  resetIndex();
  writeRecord('notarecord.jsonl', { type: 'custom-title', uuid: 'u', customTitle: PROSE });
  git(['add', 'notarecord.jsonl']);
  return runGate();
});

// --- Arm 3b: the 61-of-63 case, driven through the gate rather than the reader
arm('A3b', 'staged title row with NO timestamp → RED (the conjunctive key would have missed it)', {
  code: 1,
  check: (o) => o.includes('lastPrompt'),
}, () => {
  resetIndex();
  writeRecord('titlerow.jsonl', { type: 'last-prompt', sessionId: SID, lastPrompt: PROSE });
  git(['add', 'titlerow.jsonl']);
  return runGate();
});

// --- Arm 3c: the staged blob, not the worktree, is what is read -------------
// The worktree copy is clean and the STAGED copy leaks. A gate reading the worktree would pass.
arm('A3c', 'clean worktree, leaking staged blob → RED (proves it reads the index)', {
  code: 1,
  check: (o) => o.includes('customTitle'),
}, () => {
  resetIndex();
  writeRecord('staged-only.jsonl', { type: 'custom-title', sessionId: SID, customTitle: PROSE });
  git(['add', 'staged-only.jsonl']);
  writeRecord('staged-only.jsonl', { type: 'custom-title', sessionId: SID, customTitle: '[redacted 42 chars]' });
  return runGate();
});

// --- Arm 4: a baseline entry makes the same file pass -----------------------
arm('A4', 'the leaking file, declared in the baseline → OK', {
  code: 0,
  check: (o) => o.includes('OK —'),
}, () => {
  resetIndex();
  writeRecord('declared.jsonl', { type: 'custom-title', sessionId: SID, customTitle: PROSE });
  git(['add', 'declared.jsonl']);
  fs.appendFileSync(BASELINE, 'declared.jsonl\n');
  const r = runGate();
  fs.writeFileSync(BASELINE, '# scratch baseline, written by grade-no-session-text-gate.mjs\n');
  return r;
});

// --- Arm 4b: a baseline entry that has stopped qualifying is RED under census
//
// Runs under a LOWERED floor, and the first version of this arm is the reason the note is here.
// Predicted exit 1; it landed exit 2, refused on the census floor, because `CENSUS_FLOOR` is
// calibrated to the real repo's 437 record lines and a two-file scratch repo cannot satisfy it.
// **The arm was wrong, not the gate.** The gate checks the floor before the baseline deliberately,
// for the same reason it checks the reader before either: a run that has refused should not also be
// handing out findings, because the thing that refused is what would have produced them. So the
// floor is lowered here to make the staleness path reachable at all. The floor's own behaviour is
// driven on its own in A6, so neutralising it here does not leave it ungraded.
arm('A4b', 'baseline entry naming a file that does not exist → RED under --census (floor lowered to 0)', {
  code: 1,
  check: (o) => o.includes('no longer qualify') && o.includes('ghost.jsonl'),
}, () => {
  resetIndex();
  fs.writeFileSync(GATE, GATE_TEXT.replace('const CENSUS_FLOOR = 400;', 'const CENSUS_FLOOR = 0;'));
  fs.appendFileSync(BASELINE, 'ghost.jsonl\n');
  const r = runGate(['--census']);
  fs.writeFileSync(BASELINE, '# scratch baseline, written by grade-no-session-text-gate.mjs\n');
  fs.copyFileSync(GATE_SRC, GATE);
  return r;
});

// --- Arm 5 (CRIPPLE): a broken reader must REFUSE, not report clean ---------
arm('A5', 'CRIPPLE the reader so asRecord never selects → exit 2 REFUSED, not a green', {
  code: 2,
  check: (o) => o.includes('REFUSED') && o.includes('self-check'),
}, () => {
  resetIndex();
  writeRecord('leak.jsonl', { type: 'custom-title', sessionId: SID, customTitle: PROSE });
  git(['add', 'leak.jsonl']);
  // The cripple: make the record key unsatisfiable. This is the exact failure a count floor cannot
  // catch in staged mode, which is why the self-check exists.
  fs.writeFileSync(GATE, GATE_TEXT.replace(
    "return 'sessionId' in o ? o : null;",
    "return 'sessionId_CRIPPLED' in o ? o : null;",
  ));
  const r = runGate();
  fs.copyFileSync(GATE_SRC, GATE);
  return r;
});

// --- Arm 5b (CRIPPLE): a reader that flags everything also fails the self-check
arm('A5b', 'CRIPPLE the property so everything is a leak → exit 2, caught by the known NEGATIVE', {
  code: 2,
  check: (o) => o.includes('REFUSED'),
}, () => {
  resetIndex();
  fs.writeFileSync(GATE, GATE_TEXT.replace(
    '  if (SAFE_LITERALS.has(v)) return false;\n  if (REDACTION_MARKER.test(v)) return false;',
    '  if (false) return false;',
  ));
  const r = runGate();
  fs.copyFileSync(GATE_SRC, GATE);
  return r;
});

// --- Arm 6 (CRIPPLE): census floor shortfall refuses -------------------------
arm('A6', 'CRIPPLE the census floor above the population → exit 2 REFUSED on the floor', {
  code: 2,
  check: (o) => o.includes('REFUSED') && o.includes('floor'),
}, () => {
  resetIndex();
  writeRecord('one.jsonl', { type: 'custom-title', sessionId: SID, customTitle: '[redacted 9 chars]' });
  git(['add', 'one.jsonl']);
  git(['commit', '-q', '-m', 'one record']);
  const r = runGate(['--census']);
  fs.copyFileSync(GATE_SRC, GATE);
  return r;
});

// --- report -----------------------------------------------------------------
const passed = results.filter((r) => r.ok).length;
const crippled = results.filter((r) => r.id.startsWith('A5') || r.id === 'A6').length;
console.log('');
console.log(`${passed}/${results.length} arms landed as predicted`);
console.log(`  uncrippled rows: ${results.length - crippled}   crippled rows: ${crippled}`);
console.log(`  scratch repo: ${scratch}`);
fs.rmSync(scratch, { recursive: true, force: true });
process.exit(passed === results.length ? 0 : 1);
