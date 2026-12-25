#!/usr/bin/env node
/**
 * verify-harness-typecheck.mjs — unit-672, Daedalus, 2026-12-23 START fire.
 *
 * Runs the research harness family's type program (`docs/research/tsconfig.harness.json`) AND
 * asserts the program actually contains the family before believing its error count.
 *
 * ── Why the floor, which neither sibling config has ────────────────────────────
 *
 * `scripts/tsconfig.json` and `scripts/tsconfig.lib-mjs.json` are both driven by a bare
 * `tsc -p` in `npm run typecheck:scripts`. If either `include` glob stopped matching — a
 * directory renamed, a file moved one level deeper, an extension changed — `tsc` prints nothing
 * and exits 0, and the leg reports a clean program that is reading no files. That is the same
 * hazard `verify-launch-turn-reach.mjs` carries a FLOOR for, in that gate's own words: "a dead
 * reader prints the same `BARE 0` as a clean tree." This family is more exposed than either
 * sibling, because its population is one directory per unit and a new unit's directory is
 * created by hand every working day.
 *
 * So the population is read twice, from two independent places, and the gate refuses on
 * disagreement rather than reporting the compiler's figure:
 *
 *   1. The filesystem — every `*.test.ts` directly under a `docs/research/<unit>/` directory.
 *      (Spelled with `<unit>` rather than a glob on purpose: the glob's second half closes a
 *      block comment, which is how the first draft of this file failed `node --check`.)
 *   2. The compiler — `tsc --listFilesOnly`, which is the set the program actually opened.
 *
 * Exit 0 = the two sets agree and the program is clean.
 * Exit 1 = the two sets agree and `tsc` reported errors. The errors are the finding.
 * Exit 2 = REFUSED. The sets disagree, so no error count is published at all. A file on disk
 *          and not in the program is the hazard above; a file in the program and not on disk
 *          means this script's own walk is wrong, which is equally a finding.
 *
 * Exit 2 is deliberately NOT a pass and deliberately NOT reported as a type error: those are
 * different repairs. Fix the glob (or this walk), do not widen whichever one is smaller to make
 * them match — relaxing a gate to fit is how a population key gets quietly keyed on nothing.
 *
 * ── What is excluded, and why it is declared here rather than only in the config ──
 *
 * `captures/**` — frozen copies of a subject. A copy sits one directory deeper than its
 * original, so its relative imports do not resolve from where it lands; `unit-671` §6 measured
 * that (a `TS2307` that is a property of the copy's depth, not of the family) and it is the
 * reason the obvious `git show`-into-a-scratch-dir way of pricing this family's history is
 * wrong.
 *
 * CORRECTED, `unit-674`, 2026-12-23 WORK. This paragraph used to end "The exclusion is
 * structural: the walk only looks one level down, and `captures/` is two." That sentence named
 * the wrong mechanism and Theseus's `unit-673` §4 measured it: **zero** test-like-named files
 * exist under any `captures/` directory in this repo (13 `.ts` files sit there — 12 of
 * `unit-668`'s one-statement fixtures and one of `unit-670`'s pre-action baselines — and not one
 * carries a `.test.` infix). Reproduced under my own commands before this edit. So the depth key
 * was excluding an EMPTY SET, and the thing actually keeping frozen copies out is their NAME.
 * The exclusion is now spelled as what it is — a `captures` path segment — and is enforced by
 * the boundary arm below rather than by an accident of how far the walk descends.
 *
 * ── The boundary arm, and why the floor above could not grade the depth key ──
 *
 * The floor at the top reads the population twice and refuses on disagreement. It catches a key
 * present in one leg and absent from the other. It is blind to a key that is wrong in BOTH, and
 * this gate has now been caught that way twice over the same population:
 *
 *   1. The EXTENSION key, `unit-672`, found by the cross-pollination brief rather than by the
 *      floor: the config's `include` and this script's walk both read `.test.ts` alone, so the
 *      gate reported a complete census of an 8-member population over a family of 12.
 *   2. The DEPTH key, `unit-673` §2, found by Theseus: the config's one-level `include` (a single
 *      `<unit>` segment then the suffix -- spelled out rather than globbed because the glob's
 *      second half closes a block comment, which is how the FIRST draft of this file failed
 *      `node --check` and how this paragraph just failed it a second time) and the walk's
 *      non-descending `readdirSync` are the same one-level assumption written twice. He planted
 *      a module carrying an unambiguous `TS2322` two levels down and this gate printed
 *      `family 12 · … · OK — 8 harnesses, 0 errors`, exit 0 — a reading byte-identical to the
 *      un-planted baseline but for his own cell label. Every figure, the whole declared-out
 *      block, the verdict string: identical.
 *
 * The cure is NOT to widen the population — widening changes what the gate measures, and the
 * `.test.tsx` four below are the standing proof that a wider population can be the wrong answer.
 * It is to grade the boundary and leave the population where it is. That shape is already in this
 * repo, chosen for this same hazard: `probe-round224-a-skip-must-not-summarise-as-a-pass.mts`
 * arm G narrows its claim to "no script DIRECTLY under scripts/ — the probe population, one
 * level" and then runs a SEPARATE recursive walk so "a real probe placed in a subdirectory reds
 * loudly here, rather than arm G quietly not seeing it," with the subdirectory detector carrying
 * its own known positive and known negative. `unit-673` §6 names it; this is that design applied
 * a second time.
 *
 * So: one recursive walk, over NINE test-like suffixes rather than this gate's two, and every hit
 * classified into exactly one of four named buckets. There is deliberately no fall-through bucket
 * — each bucket's condition is written positively and a hit matching zero or two of them is
 * itself a refusal, because a terminal bucket reached by falling through absorbs every blindness
 * upstream of it.
 *
 * Exit 2 is reached from three more places as a result, all of them "the population key is
 * incomplete, so no error count is published": a test-like file at depth ≥2 outside `captures/`,
 * a depth-1 file whose suffix is outside `HARNESS_SUFFIXES`, and a classification that did not
 * partition.
 *
 * What the arm is worth today, stated plainly rather than overclaimed: the depth bucket and the
 * extension bucket are both **0** and were 0 before it was written. It grades a key; it did not
 * find a defect. `unit-673` §3 holds its own author to the same line and it applies here.
 *
 * ── CORRECTED, `unit-676`, 2026-12-23 STOP: the buckets above were fed by the key they grade ──
 *
 * The paragraph above is now false in the direction that matters, and Theseus's `unit-675` §4 found
 * it by reading this file under a CONTENT key (does the file import `vitest`, or begin a line with
 * `describe(`/`it(`/`test(`) rather than a name key. Two live members, both reproduced here before
 * this paragraph was written:
 *
 *   (a) `unit-581suffix-2026-12-06/fixture-matchers.spec.mjs` — a real five-case vitest suite at
 *       depth 1 whose suffix is `.spec.mjs`, a TENTH spelling. The nine-suffix walk never saw it,
 *       so `extBreach` printed 0 while a file sat in exactly the condition `extBreach` refuses on.
 *
 *   (b) `unit-670…/captures/held665.PREACTION-baseline.ts` — a real TypeScript vitest harness (a
 *       `describe` with four `it(` cases) under a `captures/` directory. Being OUT of the program
 *       is correct and `unit-671` §6 is still the reason. The defect is HOW it is out:
 *       `capturesOut` is fed by `walkBoundary()`, keyed on those same nine suffixes, so this file
 *       was not in the bucket and not printed. The line read `depth-2+ under captures 0` with a
 *       real frozen vitest harness sitting under a `captures/` directory. **Invisible, not
 *       excluded** — which is the exact failure the sentence beside that print exists to forbid.
 *
 * The shape is this gate's own `unit-672` finding one layer in: a floor built from two readers that
 * share a key cannot catch that key being wrong, and the arm written to escape that reproduced it
 * INSIDE ITSELF by feeding a bucket from the key the bucket exists to grade. Measured, not argued:
 * a name walk over SIXTEEN spellings returns 0 hits under any `captures/` segment; the content key
 * returns 1. **No widening of a name key can reach (b).** That is why the repair below is a second
 * reading and not a longer list.
 *
 * Three changes, and the one thing deliberately NOT changed:
 *
 *   1. The arm's name key is a regex over sixteen spellings (`test|spec` × eight extensions), not a
 *      list of nine. (a) is now a boundary hit.
 *   2. The depth-1-outside-the-population-key condition SPLITS, positively, by extension family.
 *      TypeScript-family keeps refusing — a program could cover it. JS-family prints and does not
 *      refuse, because `tsconfig.harness.json` sets neither `allowJs` nor `checkJs` (read off the
 *      live config, and `tsc --listFilesOnly` does not list (a)), so no rename puts (a) in a
 *      program and the cure is a priced config decision rather than a rename. Printed every run
 *      with its members, which is the whole of what this bucket is for.
 *   3. A SEPARATE content-keyed census at depth ≥ 2, printed with its members. Separate from the
 *      five-bucket partition rather than a sixth bucket in it, because it reads a different key
 *      and fusing two keys into one partition is how (b) happened.
 *
 *   NOT changed: no refusal is keyed on content, and the reason is measured rather than cautious.
 *   Under THIS gate's key the depth-1 name-negative count is 1 today, and that one member is a
 *   FALSE POSITIVE — Theseus's own `unit-675/arm.mjs`, which reproduces a vitest import inside a
 *   template literal. (His own K1 returned 2 such false positives over the same tree; this key's
 *   import pattern is end-anchored as well as line-anchored, which drops `unit-579…/
 *   posthoc-tier-fixtures.mjs` at no recall cost — all 13 name-keyed members stay positive. The
 *   difference is the anchoring, not the vocabulary, and it is reported to him rather than used to
 *   claim the shape is closed: a template literal at column 0 still matches, including this unit's
 *   own arm had it been written one indentation level out.)
 *   He reports that against himself and measures it as unclosable by any column anchor:
 *   "separating a vitest import from a template literal that reproduces one needs a parser, not a
 *   regex." A content-keyed refusal would red this suite on another seat's instrument. Content
 *   feeds VISIBILITY here and nothing else. Making it refuse needs the AST predicate named in
 *   `unit-668` §6 — which is the third direction that item has now arrived from.
 *
 *   And still NOT closed, said here rather than left for the next reader to assume: a harness using
 *   neither `vitest` nor those globals — a bare `node:assert` script, an `arm.mjs` printing its own
 *   verdict line — is invisible to the content key exactly as `.spec.mjs` was to the name key.
 *   Theseus registers that blindness in his own PREREG before his figures existed; it transfers
 *   here unchanged. This closes one bucket's vacuity. It does not make the key complete.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const researchDir = path.join(repoRoot, 'docs', 'research');
const configPath = path.join(researchDir, 'tsconfig.harness.json');

/**
 * The family's extensions, as a FAMILY -- deliberately wider than the config's `include`.
 *
 * The first draft of this gate read `.test.ts` alone and so did the config, so both population legs
 * were blind identically: the gate reported "8 harnesses" over a family with 12 members and the
 * floor could not see it, because a floor built from two readers that share a key cannot catch that
 * key being wrong. The walk is now the wider of the two on purpose, and the difference between it
 * and the program is accounted for explicitly below rather than being the gap it was.
 */
const HARNESS_SUFFIXES = ['.test.ts', '.test.tsx'];

/**
 * The boundary arm's name key -- SIXTEEN spellings, deliberately wider than the population's two.
 *
 * `unit-674` spelled this as a list of NINE, taken from Theseus's `unit-673` P4 census so that the
 * arm's reading and his published figures were readings of the same set. His `unit-675` §4(a) then
 * found a real five-case vitest suite at depth 1 whose suffix is `.spec.mjs` -- a tenth spelling
 * neither of us had written down -- sitting in exactly the condition `extBreach` refuses on while
 * `extBreach` read 0. A LIST is wrong here for the reason a list is always wrong as a key over an
 * open vocabulary: its completeness is a reading of the tree on the day it was typed.
 *
 * So: `test|spec` × the eight module extensions TypeScript and Node actually resolve. Sixteen
 * spellings, generated rather than enumerated, which is the only form in which "the extension cure
 * is complete" can be a property of the key rather than of today's directory listing.
 *
 * Its own limit, stated at the site: this is still a NAME key. A harness named without a
 * `test`/`spec` infix is invisible to it at any width -- that is `unit-675` §4(b), and it is why
 * the content census below exists rather than a longer regex.
 */
const TEST_LIKE_NAME = /\.(test|spec)\.(c|m)?(j|t)sx?$/;

/** The two extension families the depth-1 breach condition splits on. See the docblock, change 2. */
const TS_FAMILY = /\.(c|m)?tsx?$/;
const JS_FAMILY = /\.(c|m)?jsx?$/;

/** Module extensions, for the content census's population. Every file it could ever read. */
const MODULE_EXT = /\.(c|m)?(j|t)sx?$/;

/**
 * The content key -- `unit-675` §2's, not one I invented, and external to this repository: it is
 * vitest's published API. Line-anchored on purpose, so a `*`-prefixed docblock line mentioning
 * `describe(` does not match; the import is end-anchored too, which is what keeps an indented
 * import inside an emitted fixture string out.
 *
 * Its measured cost is in the docblock and is not hidden here: it has a false-positive shape (a
 * template literal reproducing a vitest import at column 0) that no anchor closes, which is why
 * nothing keyed on it refuses.
 */
const VITEST_IMPORT = /^import[^\n]*from\s+['"]vitest['"];?\s*$/m;
const SUITE_MARKER = /^(describe|it|test)\s*\(/m;

/** The name that carries the frozen-copy exclusion. See the docblock's CORRECTED paragraph. */
const CAPTURES_SEGMENT = 'captures';

/**
 * Harnesses that run from a COPY at a different path than the one they are committed at, and are
 * therefore outside this program as a population -- not as a baseline.
 *
 * The distinction is the point of this gate. A baseline says "this file has a defect we are not
 * fixing." This says "this file's relative imports do not resolve from the path it lives at, so any
 * reading taken here is a reading of the path." That is `unit-671` §6's finding (a copy one
 * directory off its original gains a TS2307 that belongs to the copy's location) applied one
 * population wider than it was found in.
 *
 * Measured before being declared, rather than assumed: putting these four in cost 36 errors, of
 * which 17 were JSX-without-`--jsx`, 9 were absent jest-dom matcher types, and 10 were exactly the
 * unresolvable `../components/…` imports described above. ZERO were defects in the harnesses.
 * `docs/research/unit-672…/captures/widened-tsx-price.out`.
 *
 * Each entry carries the path it actually runs from. Checking them for real needs a second config
 * rooted there; that item is named in unit-672 §7 and is not claimed by this gate.
 */
const EXTERNAL_RUN_PATH = new Map([
  ['docs/research/unit-604pickerfailopen-2026-12-10/arm-pickerfailopen.test.tsx', 'packages/client/src/__tests__/'],
  ['docs/research/unit-606filepanelsempty-2026-12-10/arm-filepanelsempty.test.tsx', 'packages/client/src/__tests__/'],
  ['docs/research/unit-608curedifferential-2026-12-10/arm-b-filepanels.test.tsx', 'packages/client/src/__tests__/'],
  ['docs/research/unit-608curedifferential-2026-12-10/arm-b-picker.test.tsx', 'packages/client/src/__tests__/'],
]);

/** Population leg 1: the filesystem, exactly one level under docs/research/. */
function walkPopulation() {
  const found = [];
  for (const entry of fs.readdirSync(researchDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const unitDir = path.join(researchDir, entry.name);
    for (const file of fs.readdirSync(unitDir, { withFileTypes: true })) {
      // Only files, only directly here -- `captures/` is a directory and is never descended into.
      // BOTH extensions: see the config's `include` comment. This walk read `.test.ts` alone in its
      // first draft, matching the config's first draft, so the two legs were blind identically and
      // the floor compared two readers sharing one defect.
      if (file.isFile() && HARNESS_SUFFIXES.some((s) => file.name.endsWith(s))) {
        found.push(path.relative(repoRoot, path.join(unitDir, file.name)));
      }
    }
  }
  return found.sort();
}

/**
 * The boundary arm's walk: the WHOLE `docs/research/` tree, no depth limit, under whichever name
 * key is handed in -- `TEST_LIKE_NAME` (sixteen spellings) for the bucket partition, `MODULE_EXT`
 * (every module extension) for the content census. Parameterised in `unit-676` rather than left
 * hard-coded, so the two readings are visibly two keys over one walk instead of one key doing two
 * jobs, which is the defect `unit-675` §4(b) found.
 *
 * Separate from `walkPopulation()` on purpose and not a replacement for it -- the population stays
 * one level (see the docblock). `node_modules` and `.git` are skipped; neither exists anywhere under
 * `docs/research/` today (checked: 0 `node_modules` directories, 629 directories, 5,932 files), so
 * the skip is defensive rather than load-bearing, and it is named here rather than left as a silent
 * third exclusion.
 */
function walkBoundary(nameKey) {
  const hits = [];
  const stack = [researchDir];
  while (stack.length) {
    const dir = stack.pop();
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      // `dir` is tracked explicitly rather than read off `entry.parentPath`, which does not exist
      // before Node 20.12 and is `entry.path` before that again -- a version-dependent field in a
      // gate that runs in every fire is a silent empty walk on the wrong runtime.
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== 'node_modules' && entry.name !== '.git') stack.push(abs);
      } else if (entry.isFile() && nameKey.test(entry.name)) {
        hits.push(path.relative(repoRoot, abs));
      }
    }
  }
  return hits.sort();
}

/** Depth, measured from `docs/research/`: `<unit>/<file>` is depth 1, two segments below it. */
function placeOf(rel) {
  const segs = path.relative(researchDir, path.join(repoRoot, rel)).split(path.sep);
  return { deep: segs.length > 2, underCaptures: segs.slice(0, -1).includes(CAPTURES_SEGMENT) };
}

/**
 * The printed name for the complement of `deep`, read by EVERY line that prints a `!deep` bucket.
 *
 * `placeOf` keys on `segs.length > 2`, so `!deep` admits a file at the `docs/research/` ROOT as well
 * as one at `<unit>/<file>`. SEVEN printed labels said `depth-1` about that -- five counter-line
 * label reads and two `console.error` lines in the `extBreach` refusal block, found by `unit-681` §1
 * after the first five were cured -- and the sentence saying otherwise lived only in a docblock.
 *
 * It is a CONSTANT rather than seven corrected words because this is the third instance of one
 * mechanism, not three defects: `unit-677` §5 found a conjunct dropped from a printed string whose
 * docblock carried it, `unit-679` §2 found the replacement string mislabelling the denominator its
 * docblock described correctly, and this unit's own CTRL-H found a refusal message asserting a cause
 * its own code contradicts. Each time the predicate was right and the prose beside it was not, and
 * each time the fix was one word. A fourth one-word fix leaves the mechanism -- a depth word typed
 * next to a depth predicate, free to drift from it -- exactly where it was. Derived here once, so a
 * change to `placeOf` cannot leave a label behind.
 */
const SHALLOW_LABEL = 'depth ≤ 1';

/**
 * The content census -- `unit-675` §4(b)'s repair, and the ONLY reading here that is not keyed on a
 * filename.
 *
 * Reads every module-extension file under `docs/research/` and asks whether it is a vitest harness
 * by content. Deliberately NOT merged into the bucket partition above: that partition is keyed on a
 * name and a hit in it is a classification; this is a second reading under a second key, and fusing
 * the two is precisely how the `captures/` bucket came to be fed by the key it exists to grade.
 *
 * Reported at two depths, for two different reasons:
 *   - depth >= 2 WITH MEMBERS NAMED. This is the repair. A real frozen harness under `captures/` is
 *     now printed by name on every run, and one at depth >= 2 OUTSIDE `captures/` is printed too --
 *     the second is the genuinely dangerous case (invisible AND not named out), and it is 0 today.
 *   - depth 1, COUNT ONLY, and the count is not a finding. Every depth-1 name-negative
 *     content-positive measured so far is an INSTRUMENT that emits harness source as a string,
 *     not a harness -- 1 of 1 under this key today (`unit-675/arm.mjs`), 2 of 2 under Theseus's
 *     own wider K1. Naming them every run would train a reader to skip the line that carries the
 *     real members. The count is here so the key is visibly live rather than silently dead, which
 *     is the whole lesson of the bucket this census replaces.
 *
 * `unit-677` §5 (Theseus), and the defect was in the PRINTED STRING, not in this docblock. The line
 * read `depth-1 name-negative N (instruments; not a finding)` while the counter beside it is reached
 * only PAST the content filter below -- so it counts depth-1 name-negative content-POSITIVES, a
 * population of 1, under a label naming a population of 977. A label that attests "not a finding"
 * about a population its own counter excludes by construction is the `captures/` bucket's defect in
 * prose form: a reader checking whether the instruments are covered reads the line, gets `1`, and
 * gets a parenthetical telling them not to look.
 *
 * Two changes, and the second is the one that makes the first honest:
 *   1. The string carries the `content-positive` conjunct the counter is keyed on.
 *   2. The DENOMINATOR is printed beside it -- every depth-1 name-negative file of a module
 *      extension, content-positive or not. Without it the line still attests about a population it
 *      cannot see; with it, the gap IS the figure.
 *
 * The denominator came back **977** at the end of the 2026-12-24 START fire, and this sentence is a
 * measured decomposition rather than the `64` an earlier draft of this very docblock guessed before
 * the line had been driven once. Read by a third reader
 * (`unit-678/captures/census-decomposition-reconciled.out`), the shape at 975 was
 * **903 `.mjs` + 63 `.mts` + 9 `.ts`**, content-positive 1, one of the `.mjs` sitting at the
 * `docs/research/` ROOT rather than inside a unit -- which is itself worth knowing, because
 * `placeOf` keys on `segs.length > 2`, so what this line's label used to call "depth 1" is depth
 * <= 1. **That is `unit-679` §2 (Theseus), and it is now cured at the predicate rather than in the
 * string**: every `!deep` label reads `SHALLOW_LABEL`, so the SEVEN places that typed a depth word --
 * two on the boundary line, one on its per-member line, two on this census line, and two in the
 * `extBreach` refusal block below (`console.error` of the `REFUSED` headline and the per-member
 * line inside `if (extBreach.length)`; cited as `:605-606` until `626f973d` moved them, which is
 * this docblock's own instance of a pin outliving its target), only ONE of which was the line he
 * reported -- cannot disagree with `placeOf` again. The one he reported was the one whose figure a reader quotes; the
 * other six were the same defect sitting where nobody had looked yet, and are included here because
 * fixing only the reported instance is what made this the third round of one mechanism.
 *
 * **This sentence said `five` and reached five until `unit-682`.** `unit-681` §1 (Theseus) measured
 * the derivation over whole `console.*` calls with each site's enclosing block resolved by brace
 * depth, and found 5 derived / 2 hardcoded / 7 total: the two misses were `console.error` calls in a
 * refusal block rather than label reads in a counter line, so a cure written as "every label read"
 * passed over them, and the count in this docblock recorded the cure's reach as its scope. Both are
 * now derived. The lesson is the one the constant already carries, one level up: a cure's own
 * docblock count is a reading of what the cure reached, not of the population it claims.
 *
 * **The denominator is LIVE and rises with every unit**, and it moved three times inside the single
 * fire that cured this line: 974 before `unit-678` existed, 975 once its first reader landed, 977
 * once its two arms did. The 63 `.mts` held constant throughout. So a figure in this comment is a
 * dated reading, not a constant, and a future reader finding a different number has almost
 * certainly found growth rather than drift -- check the `.mts` term, which is the one a scope
 * decision was taken against. What does NOT drift is the decomposition's shape, and that is the
 * part worth citing.
 *
 * The same fire also closed the `.mts` term: those 63 are now in a type program of their own,
 * `docs/research/tsconfig.instruments.json`, gated by `npm run typecheck:instruments` with its own
 * population floor. They remain ungraded BY THIS KEY, which is what this line reports.
 *
 * Only the 63 `.mts` are a priced gap: `unit-677` §1-§3 measured them as TypeScript-family drivers
 * that could enter a type program today with no flag that is not already set, at a cost of 2
 * `error TS`. The 903 `.mjs` cannot enter this program at all (§4.2 above: neither `allowJs` nor
 * `checkJs`), and the 9 `.ts` are the eight vitest configs plus one declared known negative. This
 * gate REPORTS that gap and does not decide it; the scope call is recorded in `docs/ARCHITECTURE.md`.
 */
function contentCensus() {
  const deep = [];
  let depthOneNameNegative = 0;
  let depthOneNameNegativeContentPositive = 0;
  for (const rel of walkBoundary(MODULE_EXT)) {
    const src = fs.readFileSync(path.join(repoRoot, rel), 'utf8');
    const contentPositive = VITEST_IMPORT.test(src) || SUITE_MARKER.test(src);
    const place = placeOf(rel);
    const depthOneNameNeg = !place.deep && !TEST_LIKE_NAME.test(path.basename(rel));
    if (depthOneNameNeg) depthOneNameNegative += 1;
    if (!contentPositive) continue;
    if (place.deep) deep.push({ rel, underCaptures: place.underCaptures });
    else if (depthOneNameNeg) depthOneNameNegativeContentPositive += 1;
  }
  return { deep, depthOneNameNegative, depthOneNameNegativeContentPositive };
}

/** Population leg 2: the compiler's own file list. */
function programFiles() {
  let out;
  try {
    out = execFileSync('npx', ['tsc', '-p', configPath, '--listFilesOnly'], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (err) {
    // --listFilesOnly does not typecheck, so a non-zero exit here is a config/resolution failure,
    // not a type error. Surface its text rather than swallowing it into an empty set, which would
    // read as "the program contains nothing" and refuse for the wrong reason.
    out = `${err.stdout ?? ''}${err.stderr ?? ''}`;
    // `.test.ts` is a substring of `.test.tsx`, so this one test covers both suffixes -- stated
    // rather than left to be noticed, because relying on that silently is how the suffix bug above
    // would come back.
    if (!HARNESS_SUFFIXES.some((s) => out.includes(s))) {
      console.error('HARNESS TYPECHECK REFUSED: `tsc --listFilesOnly` failed before listing any');
      console.error('  harness file. Its output follows; this is a config error, not a type error.');
      console.error(out.trim());
      process.exit(2);
    }
  }
  return out
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => (path.isAbsolute(l) ? path.relative(repoRoot, l) : l))
    .filter(
      (l) =>
        l.startsWith(path.join('docs', 'research')) &&
        HARNESS_SUFFIXES.some((s) => l.endsWith(s))
    )
    .sort();
}

const family = walkPopulation();
const inProgram = programFiles();

// The declared-out set, intersected with what is actually on disk -- so a stale entry (a unit
// directory deleted or renamed) shows up as a disagreement rather than silently padding the maths.
const declaredOut = family.filter((f) => EXTERNAL_RUN_PATH.has(f));
const staleDeclarations = [...EXTERNAL_RUN_PATH.keys()].filter((f) => !family.includes(f));
const onDisk = family.filter((f) => !EXTERNAL_RUN_PATH.has(f));

const missingFromProgram = onDisk.filter((f) => !inProgram.includes(f));
const missingFromDisk = inProgram.filter((f) => !onDisk.includes(f));

// Both readings print BEFORE any refusal, so every capture of this gate carries the population
// figures and the boundary figures whichever arm reddened. The first draft of the boundary arm
// exited before the population block, which made a refusal capture less informative than a pass.
console.log(
  `HARNESS TYPECHECK population: family ${family.length} · declared out ${declaredOut.length} · expected in program ${onDisk.length} · in program ${inProgram.length}`
);
// Printed every run, green or red: an exclusion nobody sees is the baseline this gate exists to
// avoid becoming.
for (const f of declaredOut) {
  console.log(`  declared OUT (runs from ${EXTERNAL_RUN_PATH.get(f)}, imports do not resolve here): ${f}`);
}

// ── Boundary arm: classify every test-like file in the tree into exactly one named bucket ──
//
// No fall-through. Each condition is written positively, and a hit that matches zero or two of
// them is a refusal in its own right -- a terminal bucket reached by falling through absorbs every
// blindness upstream of it, which is how this gate's own population key went wrong twice.
const boundaryHits = walkBoundary(TEST_LIKE_NAME);
const inPopulation = [];
const extBreach = [];
const jsFamilyOut = [];
const capturesOut = [];
const depthBreach = [];
const unclassified = [];

for (const rel of boundaryHits) {
  const { deep, underCaptures } = placeOf(rel);
  const harnessSuffix = HARNESS_SUFFIXES.some((s) => rel.endsWith(s));
  // Written as two positive tests rather than one and its negation: a hit whose extension is in
  // NEITHER family matches zero buckets and refuses below, which is the only way the sixteen-spelling
  // regex and these two can be caught disagreeing.
  const tsFamily = TS_FAMILY.test(rel);
  const jsFamily = JS_FAMILY.test(rel);

  const buckets = [
    [!deep && harnessSuffix, inPopulation],
    [!deep && !harnessSuffix && tsFamily, extBreach],
    [!deep && !harnessSuffix && jsFamily, jsFamilyOut],
    [deep && underCaptures, capturesOut],
    [deep && !underCaptures, depthBreach],
  ].filter(([cond]) => cond);

  if (buckets.length === 1) buckets[0][1].push(rel);
  else unclassified.push(`${rel} (matched ${buckets.length} buckets)`);
}

const census = contentCensus();
const censusOutsideCaptures = census.deep.filter((e) => !e.underCaptures);

console.log(
  `HARNESS TYPECHECK boundary: depth-2+ outside captures ${depthBreach.length} · depth-2+ under captures ${capturesOut.length} · ${SHALLOW_LABEL} outside the suffix set ${extBreach.length} · ${SHALLOW_LABEL} JS-family out ${jsFamilyOut.length}`
);
// Printed every run at its current value, including when it is zero -- a boundary arm whose reading
// is invisible while it reads 0 is the same silent exclusion the declared-OUT block exists to avoid.
// `unit-676`: that sentence was true and this bucket did not honour it, because it was fed by the
// nine-suffix name key. The census line below is the reading that does.
for (const f of capturesOut) {
  console.log(`  boundary — frozen copy, excluded BY NAME (a '${CAPTURES_SEGMENT}' path segment), not by depth: ${f}`);
}
for (const f of jsFamilyOut) {
  console.log(
    `  boundary — ${SHALLOW_LABEL} test-like, JS-family extension: ${f}` +
      ` (NO type program covers it: tsconfig.harness.json sets neither allowJs nor checkJs — a priced config decision, not a rename)`
  );
}
console.log(
  `HARNESS TYPECHECK content census (vitest by CONTENT, not by name): depth-2+ ${census.deep.length}` +
    ` (under captures ${census.deep.length - censusOutsideCaptures.length} · outside ${censusOutsideCaptures.length})` +
    ` · ${SHALLOW_LABEL} name-negative AND content-positive ${census.depthOneNameNegativeContentPositive}` +
    ` of ${census.depthOneNameNegative} ${SHALLOW_LABEL} name-negative (the content-positives are instruments` +
    ` that emit harness source as a string; the content-NEGATIVE remainder is NOT graded by any key` +
    ` here — see the docblock and unit-677 §1)`
);
for (const e of census.deep) {
  console.log(
    `  census — real vitest harness by content, name-negative to EVERY suffix key: ${e.rel}` +
      (e.underCaptures ? " (under 'captures/': correctly out of the program, now VISIBLY out)" : ' (NOT under captures/: read the next line)')
  );
}
if (censusOutsideCaptures.length) {
  console.log(
    '  census — the line above is the dangerous case: a real harness at depth 2+ that is in neither'
  );
  console.log(
    '  population leg AND is not named out. It is NOT a refusal here (no refusal in this gate is keyed'
  );
  console.log(
    '  on content — see the docblock) and it wants the AST predicate from unit-668 §6 to become one.'
  );
}

if (unclassified.length) {
  console.error('HARNESS TYPECHECK REFUSED: the boundary classification did not partition.');
  for (const f of unclassified) console.error(`  ${f}`);
  console.error('');
  console.error('  Every test-like file must fall in exactly one bucket. Fix the four conditions;');
  console.error('  do NOT add a catch-all -- a fall-through bucket is what this arm exists to avoid.');
  process.exit(2);
}

// Self-consistency between two readers that share the NAME key, stated as that and not as a third
// population leg: both are filesystem walks keyed on HARNESS_SUFFIXES, so agreement here is no
// evidence about whether that name key is right.
//
// They do NOT share a depth key, and an earlier version of this comment said they did.
// `walkPopulation()` skips non-directories (its `if (!entry.isDirectory()) continue;` -- pinned as
// `:253` and graded CORRECT by hand at `unit-684` (`a3bc31da`, which has no
// `docs/research/unit-684*` directory -- it was a routed cure taken in-fire, not a round, so the
// commit is the only thing that resolves it; measured at `unit-685` as the ONE citation of 62 that
// does not resolve by id alone), unlike the `:605-606` pin that the same census
// docblock above carried; a construct name is here because a correct pin is only correct until the
// next edit above it, not because this one was ever wrong) and is depth-1 only; `walkBoundary()` starts AT
// `researchDir` and has no depth limit (its own docblock says so). So a harness-suffixed file at
// the research ROOT is in the second and not the first, and the disagreement below is then a real
// depth-0 boundary finding rather than a bug.
//
// `unit-680` CTRL-H drove exactly that: a `.test.ts` at the research root refused here at exit 2
// with `12 · 13`, no filename, and a message asserting "a bug in one of the walks". The refusal was
// right, the stated cause was wrong, and the one fact that would have resolved it -- which file is
// the thirteenth -- was the fact being withheld. Both halves are fixed below: the members are named,
// and the message offers the two causes this check cannot tell apart instead of asserting one.
if (inPopulation.length !== family.length) {
  const familySet = new Set(family);
  const inPopulationSet = new Set(inPopulation);
  const onlyBoundary = inPopulation.filter((f) => !familySet.has(f));
  const onlyPopulation = family.filter((f) => !inPopulationSet.has(f));
  console.error('HARNESS TYPECHECK REFUSED: the two filesystem walks disagree about the population.');
  console.error(`  walkPopulation() ${family.length} · walkBoundary() harness-suffixed ${inPopulation.length}`);
  for (const f of onlyBoundary) {
    console.error(`  seen by walkBoundary() ONLY (walkPopulation() is depth-1; this may be depth 0): ${f}`);
  }
  for (const f of onlyPopulation) {
    console.error(`  seen by walkPopulation() ONLY (walkBoundary() has no depth limit, so this IS a walk bug): ${f}`);
  }
  console.error('  Two causes, and the counts alone cannot tell them apart — read the named files:');
  console.error('    1. a harness-suffixed file at the research ROOT (depth 0), which walkPopulation()');
  console.error('       skips by design. A real boundary finding; put the file in a unit directory.');
  console.error('    2. a genuine bug in one of the two walks, which is the smaller case.');
  process.exit(2);
}

if (depthBreach.length) {
  console.error('HARNESS TYPECHECK REFUSED: test-like file(s) below the population depth, no error count published.');
  for (const f of depthBreach) console.error(`  depth 2+ and not under '${CAPTURES_SEGMENT}/': ${f}`);
  console.error('');
  console.error('  The population and the config glob are both one level deep. A harness here is in');
  console.error('  NEITHER leg, so the floor above cannot see it -- unit-673 §2 drove exactly this');
  console.error('  case at exit 0 before this arm existed. Move the harness up one level, or, if it');
  console.error('  is a frozen copy, put it under a `captures/` directory so the exclusion is named.');
  process.exit(2);
}

if (extBreach.length) {
  console.error(`HARNESS TYPECHECK REFUSED: ${SHALLOW_LABEL} TypeScript-family test-like file(s) outside HARNESS_SUFFIXES, no error count published.`);
  for (const f of extBreach) console.error(`  ${SHALLOW_LABEL}, suffix outside the population key: ${f}`);
  console.error('');
  console.error(`  The population key is ${HARNESS_SUFFIXES.join(', ')}; the boundary arm's name key is`);
  console.error(`  ${TEST_LIKE_NAME} -- sixteen spellings, test|spec by eight module extensions.`);
  console.error('  A file in the gap is in neither population leg, and unlike the JS-family bucket a');
  console.error('  TypeScript program CAN cover it, so this is a refusal rather than a printed line.');
  console.error('  Rename it to a key suffix, or widen HARNESS_SUFFIXES and the config `include`');
  console.error('  TOGETHER and price the widening first -- unit-672 priced the `.test.tsx` widening at');
  console.error('  36 errors, zero of them harness defects.');
  console.error('');
  console.error('  If the file is at the research ROOT (depth 0), renaming it to a key suffix does NOT');
  console.error('  clear this gate: walkPopulation() is depth-1, so the renamed file lands in the');
  console.error('  walk-disagreement refusal above instead. Put it in a unit directory FIRST, then');
  console.error('  rename -- unit-681 §2-3 (Theseus) drove both halves and unit-682 §1 reproduced the');
  console.error('  depth-0 half under a second drive.');
  process.exit(2);
}

if (staleDeclarations.length) {
  console.error('HARNESS TYPECHECK REFUSED: a declared-out entry is not on disk.');
  for (const f of staleDeclarations) console.error(`  declared out but NOT found: ${f}`);
  console.error('');
  console.error('  Remove the stale entry from EXTERNAL_RUN_PATH, or restore the file. A declared');
  console.error('  exclusion over a file that no longer exists is an exclusion nobody is checking.');
  process.exit(2);
}

if (missingFromProgram.length || missingFromDisk.length) {
  console.error('HARNESS TYPECHECK REFUSED: population disagreement, no error count published.');
  for (const f of missingFromProgram) console.error(`  on disk but NOT in the program: ${f}`);
  for (const f of missingFromDisk) console.error(`  in the program but NOT on disk: ${f}`);
  console.error('');
  console.error('  Fix the `include` glob in docs/research/tsconfig.harness.json, or this');
  console.error('  script\'s walk -- do NOT shrink whichever set is larger to make them agree.');
  process.exit(2);
}

/** The check itself, only now that the program is known to contain the family. */
let tscOut = '';
let tscFailed = false;
try {
  tscOut = execFileSync('npx', ['tsc', '-p', configPath], {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
} catch (err) {
  tscFailed = true;
  tscOut = `${err.stdout ?? ''}${err.stderr ?? ''}`;
}

const errorLines = tscOut.split('\n').filter((l) => /error TS\d+:/.test(l));

if (tscFailed || errorLines.length) {
  console.error(`HARNESS TYPECHECK RED: ${errorLines.length} error(s) across ${onDisk.length} harnesses.`);
  console.error(tscOut.trim());
  console.error('');
  console.error('  Fix the harness at the site. There is no baseline file and no `exclude` list');
  console.error('  for this gate, deliberately -- see the config comment and unit-672.');
  process.exit(1);
}

console.log(`HARNESS TYPECHECK OK — ${onDisk.length} harnesses, 0 errors.`);
process.exit(0);
