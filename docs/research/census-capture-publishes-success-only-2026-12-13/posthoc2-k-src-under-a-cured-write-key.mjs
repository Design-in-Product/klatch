/**
 * POST-HOC 2, labelled as one, committed before it ran. Not a registered expectation.
 *
 * Theseus's §3 stopped exactly where honesty required: "Whether those 83 also satisfy `K_ACC` — and
 * so would be `K_SRC` members under a cured write key — is not measured and I am not claiming it."
 * It is the question his figure raises and this answers it, because the census's own headline is
 * `K_SRC`, not `K_WRITE`, and a bound on the write key alone does not move the headline on its own
 * ([[feedback_a_downstream_key_is_blind_until_the_upstream_selector_is_cured]]).
 *
 * The write key used here is the published one widened by ONE hop and nothing else, with the
 * quoting cure (match must start outside every string literal) applied so that files which merely
 * QUOTE the shape in order to test for it — two exist at this HEAD, one of them mine — are not
 * counted as having it.
 *
 * This is a figure, not a finding: it says how many members the census's headline key would have
 * under a cured write key, and nothing about whether any of them ever threw.
 */

import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const ROOT = new URL('../../../', import.meta.url).pathname;
const sh = (cmd) => execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const say = (s) => { console.log(s); };
const UNIT = 'docs/research/census-capture-publishes-success-only-2026-12-13';

say(`clock ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
say(`HEAD  ${sh('git rev-parse --short=12 HEAD').trim()}`);

const driverText = readFileSync(`${ROOT}${UNIT}/census-publish-success-only.mjs`, 'utf8');
const sliceKey = (n) => driverText.match(new RegExp(`const ${n} = /(.*)/;`))[1];
const SRC_ACC = sliceKey('K_ACC');
const SRC_WRITE = sliceKey('K_WRITE');
if (SRC_ACC !== String.raw`\b(?:L|OUT|LINES|lines|out|log)\s*\.push\(`
  || SRC_WRITE !== String.raw`writeFileSync\([^)]*captures`) throw new Error('VOID: published key text moved');
const K_ACC = new RegExp(SRC_ACC);
const K_WRITE = new RegExp(SRC_WRITE);

function literalSpans(text) {
  const spans = []; let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (c === '/' && text[i + 1] === '/') { while (i < text.length && text[i] !== '\n') i += 1; continue; }
    if (c === '/' && text[i + 1] === '*') { i += 2; while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i += 1; i += 2; continue; }
    if (c === "'" || c === '"' || c === '`') {
      const start = i; const q = c; i += 1;
      while (i < text.length) {
        if (text[i] === '\\') { i += 2; continue; }
        if (text[i] === q) { i += 1; break; }
        if (q !== '`' && text[i] === '\n') break;
        i += 1;
      }
      spans.push([start, i]); continue;
    }
    i += 1;
  }
  return spans;
}
const outsideAll = (spans, pos) => !spans.some(([a, b]) => pos > a && pos < b);
function writeCalls(text) {
  const out = []; const re = /writeFileSync\s*\(/g; let m;
  while ((m = re.exec(text)) !== null) {
    let depth = 1; let i = re.lastIndex;
    while (i < text.length && depth > 0) { if (text[i] === '(') depth += 1; else if (text[i] === ')') depth -= 1; i += 1; }
    out.push({ index: m.index, args: text.slice(re.lastIndex, i - 1) });
  }
  return out;
}
// Cured write key: direct OR one hop, and the call must start outside every string literal.
function writeCured(text) {
  const spans = literalSpans(text);
  const binds = []; const re = /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*([^;\n]*)/g; let m;
  while ((m = re.exec(text)) !== null) if (/captures/.test(m[2]) && outsideAll(spans, m.index)) binds.push(m[1]);
  for (const call of writeCalls(text)) {
    if (!outsideAll(spans, call.index)) continue;
    if (/captures/.test(call.args)) return true;
    for (const id of binds) if (new RegExp(`\\b${id.replace(/\$/g, '\\$')}\\b`).test(call.args)) return true;
  }
  return false;
}
// K_ACC with the same quoting cure: the push must be real code, not quoted code.
function accCured(text) {
  const spans = literalSpans(text);
  const re = new RegExp(SRC_ACC, 'g'); let m;
  while ((m = re.exec(text)) !== null) if (outsideAll(spans, m.index)) return true;
  return false;
}

const DRIVERS = sh('git ls-files docs/research').split('\n').filter((p) => /\.(mjs|mts)$/.test(p));
const texts = new Map(DRIVERS.map((p) => [p, readFileSync(`${ROOT}${p}`, 'utf8')]));

const asPublished = DRIVERS.filter((p) => K_ACC.test(texts.get(p)) && K_WRITE.test(texts.get(p)));
const cured = DRIVERS.filter((p) => accCured(texts.get(p)) && writeCured(texts.get(p)));
const gained = cured.filter((p) => !asPublished.includes(p));
const lost = asPublished.filter((p) => !cured.includes(p));

say('');
say(`population (tracked .mjs/.mts under docs/research/): ${DRIVERS.length}`);
say(`K_SRC as published at this HEAD:            ${asPublished.length}`);
say(`K_SRC under a cured write key + quoting cure: ${cured.length}`);
say(`  gained (invisible to the published key):  ${gained.length}`);
say(`  lost   (quoting files, correctly dropped): ${lost.length}`);
for (const p of lost) say(`     DROPPED ${p}`);
say('');
say('THE FIGURE THIS ANSWERS: how many drivers accumulate a report into an array AND write it to a');
say('captures path, counting the one-hop variable form the published key could not see.');
say('Gained members, all of them, because a count conceals a false positive and a list does not:');
for (const p of gained) say(`     ${p}`);
say('');
say(`clock-out ${sh('TZ=America/Los_Angeles date "+%Y-%m-%d %H:%M:%S %Z"').trim()}`);
