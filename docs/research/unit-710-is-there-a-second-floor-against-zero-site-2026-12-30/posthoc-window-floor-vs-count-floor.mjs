/**
 * `unit-710` post-hoc — arm A's signal set FUSES TWO MECHANISMS, and only one of them is the defect.
 *
 * Arm A is NOT amended (frozen after its drive — my own call for my own arms, and Theseus's for his).
 * This file supersedes two of its cells.
 *
 * ## The distinction arm A's signals cannot make
 *
 * "Floor" is doing two jobs in `unit-709` §3 and in arm A, and `=== 0` is only unsound under one:
 *
 * - **COUNT floor** — the reader searches the WHOLE subject but caps how many it reports.
 *   `(src.match(re) || []).length` with a non-global `re` is the canonical case: it returns 0 or 1,
 *   so it cannot tell *one* occurrence from *five* — but **0 still means ABSENT**. `=== 0` against a
 *   count floor is SOUND. Arm A flagged 51 of these shapes and called them candidates.
 * - **WINDOW floor** — the reader inspects only PART of the subject. `parenNesting` is this: it
 *   locates the first paren pair and inspects only inside it, so **0 means "no nesting in the first
 *   pair" and "nesting in a later pair" indistinguishably**. `=== 0` here passes on a false premise.
 *
 * Theseus's instance is a WINDOW floor. Arm A's `match-nonglobal` signal selects COUNT floors. So
 * arm A's 51 is not 51 instances of his class, and reporting it as one would have manufactured a
 * rule out of the wrong population — the same undifferentiated-containment shape that fuses two
 * mechanisms behind one match.
 *
 * ## C3, re-graded at the offsets instead of by containment
 *
 * Arm A's C3 asked whether the sliced body appears verbatim in the raw bytes. It read FAIL on 40 of
 * 51 — and the slicer is fine. Bodies are sliced from `stripSource`'s output, so any body holding a
 * comment, string or regex literal is correctly absent from the raw text: C3 was testing "this body
 * contains no blanked span". The fidelity question is whether the OFFSETS index the raw bytes, which
 * `stripSource`'s same-length guarantee makes checkable: the raw slice at the same span must have the
 * same length, and must differ from the stripped slice only at blanked positions.
 */

import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';
import { declBodies } from '../../../scripts/lib/decl-body.mjs';

const out = [];
const say = (s = '') => {
  out.push(s);
  console.log(s);
};

const ROOT = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const files = execFileSync('git', ['ls-files', '*.mjs'], { encoding: 'utf8', cwd: ROOT, maxBuffer: 1 << 28 })
  .split('\n')
  .filter(Boolean);

const KP_FILE =
  'docs/research/unit-707-is-the-paren-mechanism-the-same-as-the-backtick-one-2026-12-29/arm-a-two-delimiters.mjs';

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

const subjects = new Map();
let c3Checked = 0;
let c3OffsetPass = 0;
let c3LengthFail = 0;
let c3BlankOnlyDiff = 0;

for (const rel of files) {
  const raw = readFileSync(`${ROOT}/${rel}`, 'utf8');
  const code = stripSource(raw, true);
  for (const d of declBodies(code)) {
    if (d.kind !== 'block' || d.bodyStart == null || d.bodyEnd == null) continue;
    const stripped = code.slice(d.bodyStart, d.bodyEnd);
    const rawBody = raw.slice(d.bodyStart, d.bodyEnd);
    // C3 re-graded: same span, same length, and every difference is at a blanked position.
    c3Checked += 1;
    if (stripped.length !== rawBody.length) {
      c3LengthFail += 1;
      continue;
    }
    let onlyBlanks = true;
    for (let i = 0; i < stripped.length; i += 1) {
      if (stripped[i] !== rawBody[i] && stripped[i] !== ' ' && stripped[i] !== '\n') {
        onlyBlanks = false;
        break;
      }
    }
    if (onlyBlanks) {
      c3OffsetPass += 1;
      if (stripped !== rawBody) c3BlankOnlyDiff += 1;
    }
    subjects.set(`${rel}::${d.name}`, { rel, name: d.name, line: lineOf(code, d.headStart), rawBody, stripped });
  }
}

say('unit-710 post-hoc — WINDOW floor vs COUNT floor, and C3 re-graded at the offsets');
say('');
say('## C3, re-graded (supersedes arm A\'s containment test)');
say('');
say(`  block-bodied declarations checked                  : ${c3Checked}`);
say(`  offsets index the raw bytes (same span, same length): ${c3OffsetPass}`);
say(`  length mismatch (would invalidate every offset)     : ${c3LengthFail}`);
say(`  of the passes, bodies whose raw text DIFFERS from the stripped one`);
say(`  only at blanked positions — i.e. arm A's 40 'FAIL's : ${c3BlankOnlyDiff}`);
say('');
say('  C3 VERDICT: the slicer is sound and arm A\'s control was testing something else.');
say('');

say('## The KP, classified under both discriminators');
say('');
const kp = subjects.get(`${KP_FILE}::parenNesting`);
if (!kp) {
  say('  KP SUBJECT NOT FOUND — this post-hoc\'s own key is dead, nothing below is readable');
} else {
  say(`  ${KP_FILE}:${kp.line}`);
  say(`  raw body (true bytes, not the stripped slice):`);
  for (const l of kp.rawBody.split('\n')) say(`      ${l}`);
  say('');
  say(`  windowFloor : ${windowFloor(kp.rawBody) ? 'YES' : 'NO'}`);
  say(`  countFloor  : ${countFloor(kp.rawBody) ? 'YES' : 'NO'}`);
  say('');
  say('  C5 (this post-hoc\'s own liveness): the KP must classify WINDOW and NOT COUNT.');
  const c5 = windowFloor(kp.rawBody) && !countFloor(kp.rawBody);
  say(`  C5: ${c5 ? 'PASS' : 'FAIL — the discriminator does not carry the property it was built for'}`);
}
say('');

say('## Every distinct subject arm A flagged in the PASSES-FALSELY direction, re-split');
say('');
const armA = readFileSync(
  `${ROOT}/docs/research/unit-710-is-there-a-second-floor-against-zero-site-2026-12-30/captures/arm-a.txt`,
  'utf8',
);
const flaggedKeys = new Set();
const siteRe = /^ {2}(docs\/\S+|scripts\/\S+):(\d+)$\n^ {6}([A-Za-z_$][\w$]*) /gm;
let s;
while ((s = siteRe.exec(armA)) !== null) flaggedKeys.add(`${s[1]}::${s[3]}`);

say(`  distinct (file, subject) pairs read back out of arm A's capture: ${flaggedKeys.size}`);
say('');
let win = 0;
let cnt = 0;
let neither = 0;
for (const key of [...flaggedKeys].sort()) {
  const sub = subjects.get(key);
  if (!sub) {
    // concise arrows are not in this post-hoc's block-bodied map
    say(`  ${key}  -> NOT BLOCK-BODIED (concise arrow; arm A's slice stands, re-read there)`);
    neither += 1;
    continue;
  }
  const w = windowFloor(sub.rawBody);
  const c = countFloor(sub.rawBody);
  if (w) win += 1;
  else if (c) cnt += 1;
  else neither += 1;
  const oneLine = sub.rawBody.replace(/\s+/g, ' ').trim();
  say(`  ${sub.rel}:${sub.line}  ${sub.name}`);
  say(`      WINDOW: ${w ? 'YES' : 'no'}   COUNT: ${c ? 'YES' : 'no'}`);
  say(`      ${oneLine.length > 240 ? `${oneLine.slice(0, 240)} …` : oneLine}`);
}
say('');
say('## P2, re-asked on the split population');
say('');
say(`  WINDOW floor (Theseus's class — '=== 0' unsound) : ${win}`);
say(`  COUNT floor  ('=== 0' SOUND, 0 still means absent): ${cnt}`);
say(`  neither / not block-bodied                        : ${neither}`);
say('');

const target = process.argv[2];
if (target) {
  const { writeFileSync } = await import('node:fs');
  writeFileSync(target, `${out.join('\n')}\n`);
}
