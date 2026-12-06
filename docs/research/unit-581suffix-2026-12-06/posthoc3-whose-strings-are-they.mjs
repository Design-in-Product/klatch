/**
 * unit-581suffix — POST-HOC 3. REGISTERED IN THIS DOCBLOCK AND COMMITTED BEFORE IT RAN.
 *
 * Leg 2's R4 MISSED: registered `suffixOnlyPairs: 0`, measured 1, and the pair printed is
 *
 *     "S: expected 2 to be 3 // Object.is equality"
 *     "S: expected 2 to be 3"
 *
 * which is `P3` and `P10` of THIS UNIT'S OWN FIXTURE, published into
 * `captures/fixture.out` and `captures/suffix-reach.json` eight minutes before the census
 * read them. Leg 2 recorded pair TEXTS and not pair PROVENANCE, so it cannot say that
 * from its own capture — which is why this is a new leg and not a re-reading.
 *
 * Registered:
 *   S1  REFUSAL, the detector again: `fusedRaw false` and `fusedStripped true` on the
 *       planted pair. Unchanged, and re-run rather than carried over.
 *   S2  PROVENANCE. Every suffix-only pair's members carry the committed files they were
 *       harvested from. Registered claim: the single pair leg 2 found has BOTH members
 *       provenanced wholly inside `docs/research/unit-581suffix-2026-12-06`.
 *   S3  THE SELF-EXCLUDED CENSUS. With every file under this unit's own directory removed
 *       from both populations, `suffixOnlyPairs == 0`. This is the figure leg 2's R4 was
 *       trying to be, and it is the one worth publishing: whether a hint-only pair exists
 *       in work nobody wrote to find one.
 *   S4  CONTAMINATION, named as a quantity rather than an anecdote: how many distinct
 *       harvested strings come only from this unit's own directory.
 *   S5  Reported: the same population counts, so the two legs can be compared.
 *
 * Declared limits, before the run:
 *   - Same hint wording, same two populations, same sliced instruments, same global
 *     pairing as leg 2. This leg adds provenance and an exclusion; it changes no key.
 *   - A zero from S3 is a zero over committed JSON string values and committed `.out`
 *     recordings under `docs/research`, excluding this unit. Gitignored scratch is out of
 *     scope by construction.
 *   - The exclusion is by path prefix. It removes this unit's fixture output AND its
 *     prose-free captures alike; it does not try to tell a deliberate fixture from an
 *     incidental string inside the same unit.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../../../', import.meta.url).pathname;
const U577 = 'docs/research/unit-577defused-2026-12-05/';
const SELF = 'docs/research/unit-581suffix-2026-12-06';
const sha = (b) => createHash('sha256').update(b).digest('hex');
const die = (m) => {
  console.error(`REFUSING: ${m}`);
  process.exit(2);
};

const outArg = process.argv[2];
if (!outArg) die('output directory must be argv[2]');
const OUT = outArg.endsWith('/') ? outArg : outArg + '/';
if (existsSync(OUT)) die(`${OUT} already exists`);

const gridSrc = readFileSync(ROOT + U577 + 'grid.mjs', 'utf8');
if (sha(gridSrc) !== 'fc44c5f615ce5edd6ea1b4e04b68d4b5ee043984bc2b3140c7d736166ee56bf9') die('grid.mjs moved');
const count = (h, n) => h.split(n).length - 1;
const PARSER_ANCHOR = "  const clean = out.replace(/\\u001b\\[[0-9;]*m/g, '');";
const PARSER_TAIL = '    failures.push({ arm: m[1], assertion, pinned });';
const FUSED_ANCHOR = '      fusedByMessage: a !== null && b !== null && a === b,';
for (const [n, a] of [['parser', PARSER_ANCHOR], ['tail', PARSER_TAIL], ['fused', FUSED_ANCHOR]]) {
  if (count(gridSrc, a) !== 1) die(`${n} anchor is not unique`);
}
const parserSlice = gridSrc.slice(
  gridSrc.indexOf(PARSER_ANCHOR),
  gridSrc.indexOf('\n  }', gridSrc.indexOf(PARSER_TAIL)) + '\n  }'.length
);
if (sha(parserSlice) !== '387f6eda1dea62b90601eca29c7c01568daa47e798f53e4835119f95697dd94c') die(`parser slice sha256 is ${sha(parserSlice)}`);
const fusedExpr = FUSED_ANCHOR.trim().replace(/^fusedByMessage:\s*/, '').replace(/,$/, '');
/* eslint-disable no-new-func */
const parse = new Function('out', parserSlice + '\n  return { failures };');
const fusedRaw = new Function('a', 'b', `return (${fusedExpr});`);
/* eslint-enable no-new-func */
const HINT = ' // Object.is equality';
const strip = (t) => (typeof t === 'string' ? t.replace(/\s*\/\/ Object\.is equality$/, '') : t);
const fusedStripped = (a, b) => fusedRaw(strip(a), strip(b));

const s1 = { raw: fusedRaw('S: expected 2 to be 3' + HINT, 'S: expected 2 to be 3'), stripped: fusedStripped('S: expected 2 to be 3' + HINT, 'S: expected 2 to be 3') };
s1.hit = s1.raw === false && s1.stripped === true;
if (!s1.hit) die(`S1: detector dead (${JSON.stringify(s1)})`);

const tracked = (g) => execFileSync('git', ['ls-files', '-z', '--', g], { cwd: ROOT, encoding: 'utf8' }).split('\0').filter(Boolean);
const glob = (ext) => [...new Set([...tracked(`docs/research/*/*.${ext}`), ...tracked(`docs/research/*/*/*.${ext}`), ...tracked(`docs/research/*/*/*/*.${ext}`)])].sort();
const jsonFiles = glob('json');
const outFiles = glob('out');

const SHAPE = /expected /;
const harvest = new Map();
const add = (s, file) => {
  if (typeof s !== 'string' || !s.length) return;
  if (!harvest.has(s)) harvest.set(s, new Set());
  harvest.get(s).add(file);
};
const deep = (node, file) => {
  if (node === null || typeof node !== 'object') return;
  if (Array.isArray(node)) return void node.forEach((v) => deep(v, file));
  for (const [, v] of Object.entries(node)) {
    if (typeof v === 'string') {
      if (SHAPE.test(v)) add(v, file);
    } else deep(v, file);
  }
};
for (const f of jsonFiles) {
  try {
    deep(JSON.parse(readFileSync(ROOT + f, 'utf8')), f);
  } catch {
    /* leg 2 published unparseable: [] over this same set */
  }
}
for (const f of outFiles) {
  for (const fl of parse(readFileSync(ROOT + f, 'utf8')).failures) if (typeof fl.assertion === 'string') add(fl.assertion, f);
}

const isSelf = (file) => file.startsWith(SELF);
const pairsOf = (list) => {
  const found = [];
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      if (!fusedRaw(list[i], list[j]) && fusedStripped(list[i], list[j])) {
        found.push({
          a: list[i],
          b: list[j],
          aFrom: [...harvest.get(list[i])],
          bFrom: [...harvest.get(list[j])],
          bothWhollySelf: [...harvest.get(list[i])].every(isSelf) && [...harvest.get(list[j])].every(isSelf),
        });
      }
    }
  }
  return found;
};

const all = [...harvest.keys()];
const pairsAll = pairsOf(all);
// S3: drop every string whose ONLY provenance is this unit's own directory.
const external = all.filter((s) => [...harvest.get(s)].some((f) => !isSelf(f)));
const pairsExternal = pairsOf(external);

const selfOnly = all.filter((s) => [...harvest.get(s)].every(isSelf));
const out = {
  unit: 'unit-581suffix',
  leg: 'posthoc3-whose-strings-are-they',
  at: new Date().toISOString(),
  slice: { parserSha256: sha(parserSlice), fusedExpr },
  s1,
  s2: { pairs: pairsAll, allPairsWhollySelf: pairsAll.length > 0 && pairsAll.every((p) => p.bothWhollySelf), hit: pairsAll.length === 1 && pairsAll[0].bothWhollySelf },
  s3: { suffixOnlyPairsExcludingSelf: pairsExternal.length, pairs: pairsExternal, hit: pairsExternal.length === 0 },
  s4: { distinctAll: all.length, distinctExternal: external.length, selfOnlyStrings: selfOnly.length, selfOnly },
  s5: { jsonFilesTracked: jsonFiles.length, outFilesTracked: outFiles.length, pairsComparedAll: (all.length * (all.length - 1)) / 2, pairsComparedExternal: (external.length * (external.length - 1)) / 2 },
};
try {
  out.gitDiffPackages = execFileSync('git', ['diff', '--stat', 'HEAD', '--', 'packages/'], { cwd: ROOT, encoding: 'utf8' }).trim();
} catch (e) {
  out.gitDiffPackages = `failed: ${e.message}`;
}
out.verdict = { S1: s1.hit, S2: out.s2.hit, S3: out.s3.hit };
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}provenance.json`, JSON.stringify(out, null, 2));

console.log(`S1 detector  raw=${s1.raw} stripped=${s1.stripped}`);
console.log(`S2 pairs     ${pairsAll.length}, allWhollySelf=${out.s2.allPairsWhollySelf}`);
for (const p of pairsAll) console.log(`   a=${JSON.stringify(p.a)} from ${JSON.stringify(p.aFrom)}\n   b=${JSON.stringify(p.b)} from ${JSON.stringify(p.bFrom)}`);
console.log(`S3 EXTERNAL  suffixOnlyPairs=${out.s3.suffixOnlyPairsExcludingSelf} over ${out.s5.pairsComparedExternal} pairs of ${external.length} distinct`);
console.log(`S4 contam    distinctAll=${all.length} external=${external.length} selfOnly=${selfOnly.length}`);
console.log(`gitDiffPackages ${JSON.stringify(out.gitDiffPackages)}  VERDICT ${JSON.stringify(out.verdict)}`);
