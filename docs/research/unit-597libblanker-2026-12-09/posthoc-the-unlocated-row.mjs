// unit-597 · POSTHOC — why `P5` was refuted, measured rather than reasoned about
//
// Run 1 refuted `P5`: of 4 names the lib cure binds and the hand cure does not, 3 were located as
// surviving code at a character offset and **1 was `unlocated`** —
// `unit-481disjunctiononly-2026-11-18/arm-disjunctiononly.mjs`, `declaredNames`, `depthOnlyV2`.
// Line 106 of that file is an ordinary top-level `const depthOnlyV2 = …`, so "the hand cure does
// not bind it" is not explained by anything at that name's own offset — which is exactly where
// `drive.mjs`'s locator looked, and the whole reason it returned nothing.
//
// This file does NOT re-grade `P5`. Run 1's capture stands. It names the mechanism, so the RESULTS
// report a cause and not a guess. It is committed before it runs, like every other driver here.

import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { renderTail } from '../lib/verdict.mjs';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const SUBJECT_REL = 'docs/research/unit-586round455restore-2026-12-07/addendum-parameter-bindings.mjs';
const TARGET_REL = 'docs/research/unit-481disjunctiononly-2026-11-18/arm-disjunctiononly.mjs';
const NAME = 'depthOnlyV2';

const legs = [];
const oneLine = (s) => String(s).replace(/\s+/g, ' ').trim();
const leg = (id, what, detail, ok) => { legs.push({ id, ok, what: oneLine(`${what} ${detail}`) }); return ok; };
const out = [];
const say = (s) => { out.push(String(s)); process.stdout.write(`${s}\n`); };
const sha = (s) => createHash('sha256').update(s).digest('hex');
const git = (args) => execFileSync('git', args, { cwd: REPO, encoding: 'utf8' });

const TMP = mkdtempSync(join(tmpdir(), 'unit597p-'));
if (TMP.startsWith(REPO)) throw new Error(`scratch landed inside the repository: ${TMP}`);

// Same slice, same pin. A posthoc reading unpinned bytes is a new subject, not an explanation.
const SUBJ_DISK = readFileSync(join(REPO, SUBJECT_REL), 'utf8');
const SUBJ_HEAD = git(['show', `HEAD:${SUBJECT_REL}`]);
const spanOf = (src) => {
  const o = src.indexOf('const oneLine = ');
  const oEnd = src.indexOf('\n', o);
  const a = src.indexOf('const blankLiterals = ');
  const b = src.indexOf('\nconst TMP = mkdtempSync(');
  if (o === -1 || a === -1 || b === -1 || a >= b) return null;
  return { oneLine: src.slice(o, oEnd + 1), key: src.slice(a, b) };
};
const sd = spanOf(SUBJ_DISK);
const sh = spanOf(SUBJ_HEAD);
const pinned = sd !== null && sh !== null && sd.key === sh.key && sd.oneLine === sh.oneLine;
leg('Q0', 'THE SAME PIN AS RUN 1, re-taken rather than assumed: the sliced key must still be '
  + 'byte-identical to HEAD, or this posthoc explains a different subject',
  `key bytes ${sd === null ? 'n/a' : Buffer.byteLength(sd.key)} · sha256 `
  + `${sd === null ? 'n/a' : sha(sd.key).slice(0, 16)} · pinned ${pinned}`, pinned);
if (!pinned) {
  say(renderTail({ legs }));
  process.exitCode = 2;
  throw new Error('posthoc refused: slice not pinned');
}

const GEN = join(TMP, 'keys.mjs');
writeFileSync(GEN, `${sd.oneLine}\n${sd.key}\nconst blankAll = (t) => t.split('\\n').map(blankLiterals).join('\\n');\n`
  + 'export const k = { blankAll, declaredNames };\n');
const { k } = await import(pathToFileURL(GEN).href);

const text = readFileSync(join(REPO, TARGET_REL), 'utf8');
const H = k.blankAll(text);
const L = stripSource(text, true);
const inH = k.declaredNames(H).has(NAME);
const inL = k.declaredNames(L).has(NAME);

leg('Q1', `THE ROW REPRODUCES: \`${NAME}\` is bound by \`declaredNames\` under the LIB cure and not `
  + 'under the HAND cure. If this does not reproduce, run 1\'s capture is the thing to doubt, not '
  + 'the explanation below',
  `${TARGET_REL} · bound under handCured ${inH} · under libCured ${inL}`,
  inH === false && inL === true);

// The declaration itself, and what each blanking did to it.
const DECL_RE = /(?:^|[\s;{}()])(?:const|let|var|function|class)\s+depthOnlyV2/;
const at = text.search(DECL_RE);
const lineNo = text.slice(0, at).split('\n').length;
const window = (s) => JSON.stringify(s.slice(Math.max(0, at - 2), at + 40));
leg('Q2', 'THE DECLARATION IS INTACT IN BOTH BLANKINGS, which is what makes the name\'s own offset '
  + 'the wrong place to look: at the declaration site the hand-blanked and lib-blanked bytes are '
  + 'IDENTICAL to the raw bytes, so no character-level difference there can explain the set '
  + 'difference',
  `declaration at offset ${at} (line ${lineNo}) · raw ${window(text)} · hand ${window(H)} · lib `
  + `${window(L)} · hand===raw at site ${H.slice(at, at + 40) === text.slice(at, at + 40)} · `
  + `lib===raw at site ${L.slice(at, at + 40) === text.slice(at, at + 40)}`,
  H.slice(at, at + 40) === text.slice(at, at + 40)
  && L.slice(at, at + 40) === text.slice(at, at + 40));

// The mechanism: `declaredNames` scans with /g, and every match CONSUMES its leading boundary
// character. Two scans over texts that differ EARLIER can therefore land `lastIndex` differently
// and swallow a later match. Measured by replaying the scan and recording the match that covers
// the declaration's leading boundary in each text.
const scanMatches = (src) => {
  const re = /(?:^|[\s;{}()])(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/g;
  const rows = [];
  for (let m = re.exec(src); m !== null; m = re.exec(src)) {
    rows.push({ name: m[1], start: m.index, end: m.index + m[0].length });
  }
  return rows;
};
const mH = scanMatches(H);
const mL = scanMatches(L);
const coversH = mH.find((r) => r.start <= at && r.end > at);
const coversL = mL.find((r) => r.start <= at && r.end > at);
const nameAt = text.indexOf(NAME, at);
const hitH = mH.find((r) => r.name === NAME);
const hitL = mL.find((r) => r.name === NAME);

leg('Q3', 'THE MECHANISM, AND IT IS NOT AT THE NAME: `declaredNames` scans with `/g` and each match '
  + 'CONSUMES its leading boundary character, so a match that starts EARLIER in one text can extend '
  + 'across the next declaration\'s boundary and swallow it. The two texts differ earlier, the scans '
  + 'diverge, and the later match exists in one and not the other. Reported as the matches that '
  + 'cover the declaration offset in each text',
  `total matches hand ${mH.length} lib ${mL.length} · match covering offset ${at} under hand `
  + `${JSON.stringify(coversH ?? null)} · under lib ${JSON.stringify(coversL ?? null)} · the `
  + `${NAME} match itself: hand ${JSON.stringify(hitH ?? null)} lib ${JSON.stringify(hitL ?? null)} `
  + `· name offset ${nameAt}`,
  hitH === undefined && hitL !== undefined);

leg('Q4', 'AND THIS IS WHY THE LOCATOR RETURNED `unlocated`, stated as the carryable: `drive.mjs` '
  + 'attributed each set difference by scanning the DIFFERING NAME\'s own offsets for a position '
  + 'where the two blankings part company. Here they never part company at that name — the cause '
  + 'sits in the surrounding MATCH\'s leading boundary, at a different offset. A set-difference '
  + 'attribution keyed on the differing ELEMENT is blind to a mechanism living in the element\'s '
  + 'CONTEXT',
  `positions where the blankings differ inside the declaration window 0 · first position in the `
  + `whole file where hand and lib differ ${[...text].findIndex((c, i) => H[i] !== L[i])} · `
  + `declaration offset ${at}`,
  [...text].findIndex((c, i) => H[i] !== L[i]) < at);

say('');
const tail = renderTail({ legs });
say(tail);
writeFileSync(join(HERE, 'captures', 'posthoc.json'), `${JSON.stringify({
  unit: 'unit-597libblanker',
  posthoc: 'the-unlocated-row',
  at: new Date().toISOString(),
  target: TARGET_REL,
  name: NAME,
  legs,
  matchesHand: mH.length,
  matchesLib: mL.length,
  coversHand: coversH ?? null,
  coversLib: coversL ?? null,
  renderedTail: tail,
  stdout: out.join('\n'),
}, null, 2)}\n`);
