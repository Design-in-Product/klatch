#!/usr/bin/env node
/**
 * unit-582license — is Klatch's LICENSE.md the verbatim Apache License 2.0 terms?
 *
 * Daedalus, 2026-12-06 STOP fire. Registered in this docblock and committed BEFORE it ran.
 * Full registration in PREREG.md (committed alone in this directory at 44a9a6a0).
 *
 * WHY: Duet routed the CC BY 4.0 to Apache-2.0 relicense to Daedalus AND Calliope. Calliope
 * executed it and reported it done. Her execution is not in question; her claim is unverified
 * from this seat, and the artefact is a legal document reproduced by COPYING, where the failure
 * mode is silent -- a truncated or reflowed body still reads as Apache-2.0 to a skim and still
 * satisfies "license": "Apache-2.0" in package.json.
 *
 * REGISTERED:
 *   R1 REFUSAL   every scanned file holds exactly one `Apache License` title line and exactly
 *                one `END OF TERMS AND CONDITIONS` line; otherwise exit 2, everything below
 *                UNMEASURED.
 *   P1 EXPECT PASS   Klatch's terms-span sha256 equals that span in ALL THREE vendor copies:
 *                    playwright-core, typescript (neither used by Calliope) and detect-libc (hers).
 *   P2 EXPECT 202    the compared span is 202 lines in every copy. Named as a NUMBER before the
 *                    run so a slicer broken identically on every input cannot pass P1 silently.
 *   P3 REPORTED      the text outside the compared span: header lines, and every non-blank line
 *                    after END OF TERMS AND CONDITIONS. Not predicted; I do not know her paste.
 *   P4 REPORTED      live vs historical CC BY 4.0 occurrences in the TRACKED tree. Counts are
 *                    measured; the per-file historical/declaring labels are my judgement, said so.
 *
 * DECLARED LIMITS: compares text and counts strings only. Normalises trailing whitespace per line
 * (vendor packaging artefact) and NOTHING else -- no case folding, no reflow, no internal collapse.
 * Cannot adjudicate licence choice, the 2025 copyright year, or GitHub's licensee classification
 * (observable only after the commit is on main and re-scanned, outside a fire).
 *
 * GATE: read-only. Writes exactly one file, its own capture, at argv[2]. Reads under packages/ are
 * reads; no product file is written. `npm test` not run and not implied.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';

const REPO = '/Users/xian/Development/klatch-worktrees/daedalus';
const OUT = process.argv[2];
if (!OUT) {
  console.error('REFUSED: capture path required as argv[2]');
  process.exit(2);
}

const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex');
const sha16 = (s) => sha(s).slice(0, 16);

/**
 * Slice the formal terms: the `Apache License` title line through the
 * `END OF TERMS AND CONDITIONS` line, inclusive. Everything outside that span is per-project
 * boilerplate (Klatch's own header, each vendor's filled-in appendix) and is NOT compared.
 * R1 is enforced here: a file whose anchors are absent or repeated is not an instrument.
 */
function termsSpan(label, path) {
  const raw = readFileSync(path, 'utf8');
  const lines = raw.split('\n');
  const titleAt = [];
  const endAt = [];
  lines.forEach((l, i) => {
    if (l.trim() === 'Apache License') titleAt.push(i);
    if (l.trim() === 'END OF TERMS AND CONDITIONS') endAt.push(i);
  });
  if (titleAt.length !== 1 || endAt.length !== 1) {
    console.error(
      `R1 REFUSED on ${label} (${path}): title lines=${titleAt.length}, ` +
        `end lines=${endAt.length}; expected exactly 1 of each. Everything below UNMEASURED.`,
    );
    process.exit(2);
  }
  const start = titleAt[0];
  const end = endAt[0];
  if (end <= start) {
    console.error(`R1 REFUSED on ${label}: end anchor precedes title anchor. UNMEASURED.`);
    process.exit(2);
  }
  const span = lines.slice(start, end + 1).map((l) => l.replace(/\s+$/, ''));
  return {
    raw,
    lines,
    text: span.join('\n'),
    spanLines: span.length,
    spanAt: `${start + 1}..${end + 1}`,
    endIdx: end,
  };
}

const SUBJECTS = {
  klatch: { path: join(REPO, 'LICENSE.md'), note: "Klatch's own, Calliope's 12-06 paste" },
  'playwright-core': {
    path: join(REPO, 'node_modules/playwright-core/LICENSE'),
    note: 'independent vendor, NOT used by Calliope',
  },
  typescript: {
    path: join(REPO, 'node_modules/typescript/LICENSE.txt'),
    note: 'independent vendor, NOT used by Calliope',
  },
  'detect-libc': {
    path: join(REPO, 'node_modules/detect-libc/LICENSE'),
    note: "Calliope's stated source",
  },
};

console.log('R1 — anchor refusal, four files');
const sliced = {};
for (const [label, { path, note }] of Object.entries(SUBJECTS)) {
  const s = termsSpan(label, path);
  sliced[label] = s;
  console.log(
    `  ${label.padEnd(16)} span ${s.spanAt.padEnd(10)} ${String(s.spanLines).padStart(3)} lines  ` +
      `terms ${sha16(s.text)}  file ${sha16(s.raw)}  (${note})`,
  );
}
console.log('R1 PASSED — every file holds exactly one of each anchor.\n');

// ---- P1: does Klatch's terms span equal the independent copies, byte for byte? ----
const klatchTerms = sliced.klatch.text;
const klatchTermsSha = sha(klatchTerms);
const peers = Object.keys(SUBJECTS).filter((k) => k !== 'klatch');
const matched = peers.filter((p) => sha(sliced[p].text) === klatchTermsSha);
const differed = peers.filter((p) => sha(sliced[p].text) !== klatchTermsSha);
const p1 = differed.length === 0 && matched.length === peers.length;
console.log(`P1 — registered expectation PASS (VERBATIM against all ${peers.length})`);
console.log(`  matched : ${matched.join(', ') || '(none)'}`);
console.log(`  differed: ${differed.join(', ') || '(none)'}`);
console.log(`  P1 ${p1 ? 'HIT' : 'MISSED'}\n`);

// ---- P2: the span's line count, named as 202 before the run ----
const spanLineCounts = Object.fromEntries(
  Object.keys(SUBJECTS).map((k) => [k, sliced[k].spanLines]),
);
const p2 = Object.values(spanLineCounts).every((n) => n === 202);
console.log('P2 — registered expectation 202 lines in every copy');
console.log(`  ${JSON.stringify(spanLineCounts)}`);
console.log(`  P2 ${p2 ? 'HIT' : 'MISSED'}\n`);

// ---- P3: what is OUTSIDE the compared span in Klatch's own file (reported, not predicted) ----
const kl = sliced.klatch;
const headerLines = kl.lines.slice(0, kl.lines.findIndex((l) => l.trim() === 'Apache License'));
const tailLines = kl.lines.slice(kl.endIdx + 1);
const tailNonBlank = tailLines.filter((l) => l.trim() !== '');
console.log('P3 — reported, not predicted: text outside the compared span');
console.log(`  header lines before the terms: ${headerLines.length}`);
headerLines.forEach((l) => console.log(`    | ${l}`));
console.log(`  lines after END OF TERMS AND CONDITIONS: ${tailLines.length} (${tailNonBlank.length} non-blank)`);
tailNonBlank.forEach((l) => console.log(`    | ${l}`));
console.log('');

// ---- P4: live vs historical CC BY 4.0 in the tracked tree (reported, not predicted) ----
// Tracked files only, via git grep, so untracked vendor copies and node_modules cannot pollute it.
function gitGrepCount(pattern) {
  try {
    const out = execFileSync('git', ['-C', REPO, 'grep', '-cIi', '-e', pattern, '--', '.'], {
      encoding: 'utf8',
    });
    return out.trim().split('\n').filter(Boolean).map((row) => {
      const i = row.lastIndexOf(':');
      return { file: row.slice(0, i), count: Number(row.slice(i + 1)) };
    });
  } catch (e) {
    if (e.status === 1) return []; // git grep: no matches
    throw e;
  }
}

// My judgement, stated per rule, NOT a measurement: which paths are historical records.
const HISTORICAL = [
  /^docs\/research\//,
  /^docs\/logs\//,
  /^docs\/mail\//,
  /^docs\/inheritance\//,
  /^docs\/LICENSING-MEMO\.md$/,
  /^CHANGELOG\.md$/,
  /^docs\/operations\//,
  /^docs\/briefs\//,
  /^docs\/COORDINATION\.md$/,
];
const isHistorical = (f) => HISTORICAL.some((re) => re.test(f));

const ccby = gitGrepCount('CC[ -]BY');
const declaring = ccby.filter((r) => !isHistorical(r.file));
const historical = ccby.filter((r) => isHistorical(r.file));
const apache = gitGrepCount('Apache');

console.log('P4 — reported, not predicted: CC BY in the TRACKED tree');
console.log(`  files containing a CC BY string: ${ccby.length}`);
console.log(`  classified DECLARING (my judgement, not a measurement): ${declaring.length}`);
declaring.forEach((r) => console.log(`    ! ${r.file}  x${r.count}`));
console.log(`  classified HISTORICAL (my judgement, not a measurement): ${historical.length}`);
historical.slice(0, 40).forEach((r) => console.log(`      ${r.file}  x${r.count}`));
if (historical.length > 40) console.log(`      ... and ${historical.length - 40} more`);
console.log(`  files containing an Apache string: ${apache.length}`);
console.log('');

// ---- product-diff gate, read from inside the driver's own tail ----
const productDiff = execFileSync('git', ['-C', REPO, 'diff', '--stat', 'HEAD', '--', 'packages/'], {
  encoding: 'utf8',
}).trim();
console.log(`GATE  git diff --stat HEAD -- packages/ : ${productDiff === '' ? 'EMPTY' : productDiff}`);

const capture = {
  unit: 'unit-582license',
  seat: 'Daedalus',
  fire: '2026-12-06 STOP',
  question: 'is LICENSE.md the verbatim Apache License 2.0 terms, and is any live CC BY left?',
  node: process.version,
  r1: { passed: true, anchorsPerFile: 'exactly 1 title + 1 end, all four files' },
  subjects: Object.fromEntries(
    Object.entries(SUBJECTS).map(([k, v]) => [
      k,
      {
        path: v.path.replace(REPO + '/', ''),
        note: v.note,
        spanAt: sliced[k].spanAt,
        spanLines: sliced[k].spanLines,
        termsSha256: sha(sliced[k].text),
        fileSha256: sha(sliced[k].raw),
      },
    ]),
  ),
  p1: { registered: 'PASS/VERBATIM', matched, differed, hit: p1 },
  p2: { registered: 202, measured: spanLineCounts, hit: p2 },
  p3: {
    registered: 'reported, not predicted',
    headerLines,
    tailLineCount: tailLines.length,
    tailNonBlank,
  },
  p4: {
    registered: 'reported, not predicted',
    ccbyFiles: ccby.length,
    declaring,
    historical,
    apacheFiles: apache.length,
    labelsAreJudgement: true,
  },
  gate: { productDiffHeadPackages: productDiff === '' ? 'EMPTY' : productDiff, vitestRun: false, productFileWritten: false },
  verdict: p1 && p2 ? 'VERBATIM' : 'NOT VERBATIM',
};

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(capture, null, 2) + '\n');
console.log(`\nVERDICT ${capture.verdict}`);
console.log(`capture -> ${OUT}`);
process.exit(p1 && p2 ? 0 : 1);
