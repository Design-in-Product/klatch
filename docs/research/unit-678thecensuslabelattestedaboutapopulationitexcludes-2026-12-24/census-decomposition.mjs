/**
 * unit-678 post-hoc: decompose the denominator the cured census line now prints.
 *
 * The cured line prints `N of M depth-1 name-negative`. M came back 974, not the 64 this unit's
 * first docblock draft guessed, so the docblock is corrected against this reader rather than against
 * the guess. The keys are COPIED from the gate's own source at read time by the caller's eye only in
 * the sense that they are the same four literals; they are re-stated here because this is a
 * throwaway post-hoc reader and not a second gate, and a reader whose figures feed a docblock must
 * be re-derivable from its own file.
 *
 * Usage: node census-decomposition.mjs <path-to-docs/research>
 */
import fs from 'node:fs';
import path from 'node:path';

const researchDir = path.resolve(process.argv[2]);
const MODULE_EXT = /\.(c|m)?(j|t)sx?$/;
const TEST_LIKE_NAME = /\.(test|spec)\.(c|m)?(j|t)sx?$/;
const VITEST_IMPORT = /^import[^\n]*from\s+['"]vitest['"];?\s*$/m;
const SUITE_MARKER = /^(describe|it|test)\s*\(/m;

const byExt = new Map();
let total = 0;
let contentPos = 0;
let atResearchRoot = 0;

/**
 * The gate's `placeOf` keys on `segs.length > 2`, so a file sitting DIRECTLY under `docs/research/`
 * (segs.length === 1) is `!deep` and lands in the same "depth 1" bucket as a file inside a unit.
 * The first draft of this reader descended only into unit directories and so came back exactly 1
 * short of the gate -- a floor disagreement between two readers over one tree, which is the defect
 * class this whole gate family exists for, reproduced inside this unit's own post-hoc reader.
 * Counted here the gate's way, with the root-level members reported separately so the figure
 * reconciles AND the imprecision in the gate's label stays visible.
 */
function tally(dir, isRoot) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!f.isFile() || !MODULE_EXT.test(f.name) || TEST_LIKE_NAME.test(f.name)) continue;
    total += 1;
    if (isRoot) atResearchRoot += 1;
    const ext = path.extname(f.name);
    const src = fs.readFileSync(path.join(dir, f.name), 'utf8');
    const cp = VITEST_IMPORT.test(src) || SUITE_MARKER.test(src);
    if (cp) contentPos += 1;
    const cur = byExt.get(ext) || { n: 0, cp: 0 };
    cur.n += 1;
    if (cp) cur.cp += 1;
    byExt.set(ext, cur);
  }
}

tally(researchDir, true);
for (const unit of fs.readdirSync(researchDir, { withFileTypes: true })) {
  if (unit.isDirectory()) tally(path.join(researchDir, unit.name), false);
}

console.log(`depth-1 name-negative module-extension files: ${total} (content-positive ${contentPos})`);
console.log(`  of which sitting at the docs/research/ ROOT, not inside any unit: ${atResearchRoot}`);
for (const [ext, v] of [...byExt].sort((a, b) => b[1].n - a[1].n)) {
  console.log(`  ${ext.padEnd(6)} ${String(v.n).padStart(4)}  content-positive ${v.cp}`);
}
