#!/usr/bin/env node
/**
 * unit-703 arm A — is the 8-hex blame token the same commit as the 7-hex rev argument?
 *
 * Drives P1–P7 and C1–C4 of
 * docs/research/unit-703isthe8hextokenandthe7hexrevargumentonecommit-2026-12-29/PREREG.md
 * (registered and committed at 731bd3d5, before this file's first run).
 *
 * Every figure below is read from a child process in THIS run. Nothing is transcribed
 * from the PREREG or from a prior unit, except the two inputs the PREREG names as given:
 * the dead token `e8262ef` and `unit-693`'s translation `2ff4da5b908d36aec2b54959acefd0bc1afea3ab`.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const DEAD_7 = 'e8262ef';
const DEAD_8 = 'e8262efe';
const LIVE_R72 = '2ff4da5b908d36aec2b54959acefd0bc1afea3ab';
const R71_TEST = 'packages/server/src/__tests__/round71-probe-tap-joins-the-wire-to-the-artifact.test.ts';
const R71_LINE = 403;
const PARALLEL_7 = 'd17ef55';
const PARALLEL_8 = 'd17ef553';
const PARALLEL_PATH = 'scripts/lib/recall-call-kind.mjs';
const PARALLEL_LINE = 118;

/** Files that only DISCUSS the token — this seat's own 12-26..12-29 work. P1's exclusion. */
const SELF_REFERENCE = /^docs\/(research\/unit-69[0-9]|research\/unit-70[0-9]|logs\/2026-12-2|mail\/theseus-to-)/;

const results = [];
function record(id, label, verdict, detail) {
  results.push({ id, label, verdict, detail });
  console.log(`[${verdict}] ${id} — ${label}`);
  for (const line of detail) console.log(`        ${line}`);
  console.log('');
}

function git(args, { allowFail = false } = {}) {
  try {
    return { ok: true, out: execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) };
  } catch (e) {
    if (!allowFail) throw e;
    return { ok: false, out: String(e.stdout ?? ''), err: String(e.stderr ?? e.message) };
  }
}

/**
 * Parse one `git blame` row. Returns the commit token EXACTLY as git printed it,
 * with the boundary marker reported separately rather than silently stripped — a
 * `^` that got folded into the token would change its measured length by one, which
 * is the whole quantity P3 is about.
 */
function parseBlameRow(row) {
  const m = /^(\^?)([0-9a-f]+)\s+(\(|\S)/.exec(row);
  if (!m) return null;
  return { boundary: m[1] === '^', token: m[2], len: m[2].length, row };
}

console.log('=== unit-703 arm A ===');
console.log(`git version: ${git(['--version']).out.trim()}`);
console.log(`core.abbrev: ${git(['config', '--get', 'core.abbrev'], { allowFail: true }).out.trim() || '(unset)'}`);
console.log(`HEAD: ${git(['rev-parse', 'HEAD']).out.trim()}`);
console.log('');

// ---------------------------------------------------------------- P1 / C4
{
  const tracked = git(['ls-files']).out.split('\n').filter(Boolean);
  const hits = [];
  for (const f of tracked) {
    let text;
    try { text = readFileSync(f, 'utf8'); } catch { continue; }
    if (!text.includes(DEAD_8)) continue;
    text.split('\n').forEach((line, i) => {
      if (line.includes(DEAD_8)) hits.push({ file: f, line: i + 1, text: line });
    });
  }
  const primary = hits.filter((h) => !SELF_REFERENCE.test(h.file));
  const excluded = hits.filter((h) => SELF_REFERENCE.test(h.file));

  const first60 = primary.map((h) => h.text.trim().slice(0, 60));
  const identical = first60.length === 2 && first60[0] === first60[1];

  record(
    'P1', 'exactly 2 primary sites, byte-identical over their first 60 chars',
    primary.length === 2 && identical ? 'HIT' : 'MISS',
    [
      `unfiltered hits in tracked files: ${hits.length}  (C4: reported both ways)`,
      `excluded as self-reference:       ${excluded.length}`,
      `primary sites:                    ${primary.length}`,
      ...primary.map((h) => `  ${h.file}:${h.line}`),
      `first-60 identical: ${identical}`,
      ...(first60.length ? [`  [0] ${JSON.stringify(first60[0])}`] : []),
      ...(first60.length > 1 ? [`  [1] ${JSON.stringify(first60[1])}`] : []),
    ],
  );

  record(
    'C4', 'the exclusion removed only self-reference',
    excluded.every((h) => SELF_REFERENCE.test(h.file)) ? 'PASS' : 'FAIL',
    excluded.length
      ? [`${excluded.length} excluded line(s), all under this seat's own 12-26..12-29 work:`,
         ...[...new Set(excluded.map((h) => h.file))].map((f) => `  ${f}`)]
      : ['nothing was excluded — the filter is inert in this tree, so P1 rests on the raw count'],
  );

  // ------------------------------------------------------------- P2
  const p2 = [];
  for (const h of primary) {
    const lines = readFileSync(h.file, 'utf8').split('\n');
    const window = lines.slice(Math.max(0, h.line - 3), h.line - 1); // <= 2 lines above
    const cmd = window.find((l) => /git blame/.test(l) && l.includes(DEAD_7));
    p2.push({
      site: `${h.file}:${h.line}`,
      found: Boolean(cmd),
      cmd: cmd ? cmd.trim() : null,
      prefix: DEAD_8.startsWith(DEAD_7),
    });
  }
  record(
    'P2', 'each 8-hex token is the output of a `git blame` whose rev argument is the 7-hex',
    p2.length > 0 && p2.every((r) => r.found && r.prefix) ? 'HIT' : 'MISS',
    [
      `\`${DEAD_7}\` is a strict prefix of \`${DEAD_8}\`: ${DEAD_8.startsWith(DEAD_7) && DEAD_8.length > DEAD_7.length}`,
      ...p2.flatMap((r) => [`${r.site}  command found within 2 lines above: ${r.found}`,
                            ...(r.cmd ? [`  ${r.cmd}`] : [])]),
    ],
  );
}

// ---------------------------------------------------------------- P3
{
  // Three distinct live commits, taken from the log rather than hand-picked, each
  // blamed through a file it actually touched. The comparison is token LENGTH against
  // `rev-parse --short` for the SAME object — it does not require blame to report the
  // rev argument itself, which is P4's separate question.
  const shas = git(['log', '--format=%H', '-40', 'HEAD']).out.split('\n').filter(Boolean);
  const rows = [];
  for (const sha of shas) {
    if (rows.length >= 4) break;
    const files = git(['show', '--pretty=', '--name-only', sha]).out.split('\n').filter(Boolean);
    const file = files.find((f) => {
      const c = git(['cat-file', '-e', `${sha}:${f}`], { allowFail: true });
      return c.ok;
    });
    if (!file) continue;
    const b = git(['blame', '-L', '1,1', sha, '--', file], { allowFail: true });
    if (!b.ok) continue;
    const parsed = parseBlameRow(b.out.split('\n')[0] ?? '');
    if (!parsed) continue;
    const short = git(['rev-parse', '--short', sha]).out.trim();
    rows.push({ sha: sha.slice(0, 12), file, short, shortLen: short.length, token: parsed.token, tokenLen: parsed.len, boundary: parsed.boundary });
  }
  const agree = rows.filter((r) => r.tokenLen === r.shortLen + 1);
  record(
    'P3', 'blame prints a commit token exactly one hex longer than `rev-parse --short`',
    rows.length >= 3 && agree.length === rows.length ? 'HIT' : rows.length < 3 ? 'UNDECIDED' : 'MISS',
    [
      `commits driven: ${rows.length} (predicate asked for >= 3)`,
      `agreeing:       ${agree.length}`,
      ...rows.map((r) => `  ${r.sha}  short=${r.short} (${r.shortLen})  blame=${r.token} (${r.tokenLen})  boundary=${r.boundary}  ${r.file}`),
    ],
  );

  // ------------------------------------------------------------- C1
  const c1 = git(['blame', '--abbrev=12', '-L', '1,1', 'HEAD', '--', 'package.json'], { allowFail: true });
  const c1p = c1.ok ? parseBlameRow(c1.out.split('\n')[0] ?? '') : null;
  record(
    'C1', '`--abbrev=12` prints a 13-char token (the +1 is a rule, not a default artefact)',
    c1p && c1p.len === 13 ? 'PASS' : 'FAIL',
    c1p ? [`token: ${c1p.token}  length: ${c1p.len}  boundary: ${c1p.boundary}`,
           `row:   ${c1p.row.slice(0, 100)}`]
         : [`blame failed: ${(c1.err ?? '').trim().split('\n')[0]}`],
  );
}

// ---------------------------------------------------------------- P4 / P5
{
  const b = git(['blame', '-L', `${R71_LINE},${R71_LINE}`, LIVE_R72, '--', R71_TEST], { allowFail: true });
  const parsed = b.ok ? parseBlameRow(b.out.split('\n')[0] ?? '') : null;
  let full = null;
  if (parsed) {
    const r = git(['rev-parse', parsed.token], { allowFail: true });
    full = r.ok ? r.out.trim() : null;
  }
  const p4hit = full === LIVE_R72;

  const content = parsed ? parsed.row.replace(/^[^)]*\)\s?/, '') : '';
  const p5hit = content.includes('The case is reachable from today\u2019s producer')
    || content.includes("The case is reachable from today's producer");

  record(
    'P5', 'the blamed line is the captured one, not a coincidentally-numbered one',
    parsed ? (p5hit ? 'HIT' : 'MISS') : 'UNDECIDED',
    parsed ? [`line content: ${JSON.stringify(content.trim().slice(0, 120))}`]
           : [`blame failed: ${(b.err ?? '').trim().split('\n')[0]}`],
  );
  record(
    'P4', 'blame at the round72 rev reports the round72 commit itself',
    !parsed ? 'UNDECIDED' : !p5hit ? 'VACUOUS' : p4hit ? 'HIT' : 'MISS',
    [
      `rev argument:   ${LIVE_R72}`,
      `blame token:    ${parsed ? parsed.token : '(none)'}  (length ${parsed ? parsed.len : 0}, boundary ${parsed ? parsed.boundary : 'n/a'})`,
      `resolves to:    ${full ?? '(unresolvable)'}`,
      `equals rev arg: ${p4hit}`,
      ...(parsed && !p5hit ? ['graded VACUOUS by the PREREG: P5 MISSed, so this is the wrong line'] : []),
    ],
  );

  // ------------------------------------------------------------- C2
  const later = git(['log', '--format=%H', `${LIVE_R72}..HEAD`, '--', R71_TEST], { allowFail: true })
    .out.split('\n').filter(Boolean);
  if (later.length === 0) {
    record('C2', 'P4 is not true of every rev', 'UNDECIDED',
      ['no commit after round72 touches that file, so no later rev exists to contrast against']);
  } else {
    const laterSha = later[0];
    const lb = git(['blame', '-L', `${R71_LINE},${R71_LINE}`, laterSha, '--', R71_TEST], { allowFail: true });
    const lp = lb.ok ? parseBlameRow(lb.out.split('\n')[0] ?? '') : null;
    const lfull = lp ? (git(['rev-parse', lp.token], { allowFail: true }).out || '').trim() : null;
    record(
      'C2', 'blaming the same line at a LATER rev reports a different commit',
      lp && lfull && lfull !== LIVE_R72 ? 'PASS' : 'FAIL',
      [
        `later commits touching the file: ${later.length}`,
        `rev used (newest):               ${laterSha}`,
        `blamed commit there:             ${lfull ?? '(blame failed)'}`,
        `differs from round72:            ${lfull ? lfull !== LIVE_R72 : 'n/a'}`,
      ],
    );
  }

  // ------------------------------------------------------------- C3
  const nLines = (git(['show', `${LIVE_R72}:${R71_TEST}`]).out.match(/\n/g) || []).length;
  const beyond = nLines + 500;
  const c3 = git(['blame', '-L', `${beyond},${beyond}`, LIVE_R72, '--', R71_TEST], { allowFail: true });
  record(
    'C3', 'a line beyond the file errors rather than returning a row',
    !c3.ok ? 'PASS' : 'FAIL',
    [
      `file is ${nLines} lines at that rev; asked for line ${beyond}`,
      `rc: ${c3.ok ? 0 : 'non-zero'}`,
      `stderr: ${((c3.err ?? '').trim().split('\n')[0]) || '(none)'}`,
      `stdout: ${JSON.stringify((c3.out ?? '').slice(0, 80))}`,
    ],
  );
}

// ---------------------------------------------------------------- P7
{
  const dead7Live = git(['cat-file', '-e', `${PARALLEL_7}^{commit}`], { allowFail: true }).ok;
  const dead8Live = git(['cat-file', '-e', `${PARALLEL_8}^{commit}`], { allowFail: true }).ok;

  // Translate by the method unit-693 used: the capture puts the sha and the line's
  // own text on the same row, so look for the line in the live tree and ask which
  // commit introduced it. No subject is available for this one.
  const pick = git(['log', '--format=%H', '-1', '-S', 'Unreachable against today', '--', PARALLEL_PATH], { allowFail: true });
  const candidate = pick.ok ? pick.out.trim() : '';

  let detail = [
    `\`${PARALLEL_7}\` resolves in this repo: ${dead7Live}`,
    `\`${PARALLEL_8}\` resolves in this repo: ${dead8Live}`,
    `\`${PARALLEL_7}\` is a strict prefix of \`${PARALLEL_8}\`: ${PARALLEL_8.startsWith(PARALLEL_7)}`,
    `pickaxe candidate for the blamed line: ${candidate || '(none)'}`,
  ];
  let verdict = 'UNDECIDED';
  if (candidate) {
    const b = git(['blame', '-L', `${PARALLEL_LINE},${PARALLEL_LINE}`, candidate, '--', PARALLEL_PATH], { allowFail: true });
    const p = b.ok ? parseBlameRow(b.out.split('\n')[0] ?? '') : null;
    const full = p ? (git(['rev-parse', p.token], { allowFail: true }).out || '').trim() : null;
    detail = detail.concat([
      `blame at candidate, line ${PARALLEL_LINE}: ${p ? p.token : '(failed)'} (length ${p ? p.len : 0})`,
      `resolves to: ${full ?? '(unresolvable)'}`,
      `equals candidate: ${full === candidate}`,
      `line content: ${p ? JSON.stringify(p.row.replace(/^[^)]*\)\s?/, '').trim().slice(0, 100)) : '(none)'}`,
    ]);
    // P7 is only answerable if the 7-hex translates; it does not here by construction
    // (both spellings are dead). Report the structural relation and say so.
    verdict = 'UNDECIDED';
  }
  record(
    'P7', 'the d17ef55/d17ef553 pair stands in the same relation',
    verdict,
    detail.concat(['PREREG registered UNDECIDED as the outcome if `d17ef55` does not translate;',
                   'no subject-bearing capture names it, so the translation route that closed',
                   '`e8262ef` is not available for this one. Reported, not claimed.']),
  );
}

// ---------------------------------------------------------------- P6
{
  const by = (id) => results.find((r) => r.id === id);
  const p2 = by('P2'), p3 = by('P3'), p4 = by('P4'), p5 = by('P5');
  const premises = [p2, p3, p4, p5].every((r) => r && r.verdict === 'HIT');
  record(
    'P6', 'VERDICT: e8262efe and e8262ef are ONE commit; the distinct-dead-SHA count gains nothing',
    premises ? 'HIT' : 'MISS',
    [
      `P2 ${p2?.verdict} · P3 ${p3?.verdict} · P4 ${p4?.verdict} · P5 ${p5?.verdict}`,
      'Registered as an INFERENCE, not an object lookup: both spellings are dead in this',
      'repo by construction, so no cat-file can settle it directly. Load-bearing premise,',
      'stated in the PREREG so a grader can refuse it: `e8262ef` resolved UNAMBIGUOUSLY in',
      'the pre-rewrite repo, evidenced by blame/show/grep against it succeeding in the',
      'dated 08-22/08-23 logs; so exactly one object there carried that 7-hex prefix, and',
      'a real 8-hex extension of it is that same object.',
    ],
  );
}

// ---------------------------------------------------------------- summary
const tally = results.reduce((a, r) => ((a[r.verdict] = (a[r.verdict] || 0) + 1), a), {});
console.log('=== SUMMARY ===');
for (const r of results) console.log(`  ${r.id.padEnd(3)} ${r.verdict.padEnd(9)} ${r.label}`);
console.log('');
console.log(`  tally: ${Object.entries(tally).map(([k, v]) => `${k}=${v}`).join(' · ')}`);
const bad = results.filter((r) => r.verdict === 'MISS' || r.verdict === 'FAIL');
console.log(`  MISS/FAIL: ${bad.length}${bad.length ? ' — ' + bad.map((r) => r.id).join(', ') : ''}`);
console.log('=== END unit-703 arm A ===');
