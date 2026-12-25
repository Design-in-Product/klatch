/**
 * `unit-683` arm B — POST-HOC, written after arm A graded, and labelled so here rather than in the
 * memo. Arm A's P6 came back MISS: the instrument gate carries zero backticked pins, so the
 * population in the two files arm A was registered over is ONE file. This arm asks whether that is
 * because the class is rare or because arm A's population was two files.
 *
 * Census over every `.mjs` in `scripts/` and `scripts/lib/` (module extension chosen because the
 * reader imports `strip-source.mjs`, and the `.mts` probes are a second population this arm does not
 * claim to cover -- a declared exclusion, not a measured zero).
 *
 * ## The staleness proxy, and the direction it fails in
 *
 * Whether a pin's sentence still describes its target is not mechanisable: it needs the sentence.
 * This arm reports a NARROW, high-precision subset instead -- pins whose target line is
 * SELF-EVIDENTLY not a pinnable site: blank, a lone closing brace, a lone comment terminator, or
 * past the end of the file. (That third shape is spelled in words here and not as the two
 * characters, because writing it inside a block comment ends the block comment -- `node --check`
 * caught exactly that in this docblock before this file's first run, which is the same class
 * Daedalus's check caught in his own docblock earlier today.) A pin can be thoroughly stale and still land on a plausible-looking statement (arm A's
 * `:605-606` lands on a real `console.error`, one of them blank and one of them prose from another
 * refusal), so this proxy UNDER-reports and the figure it prints is a floor, not a rate.
 *
 * `scripts/lib/strip-source.mjs` is the comment and block reader here too, same as arm A.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripSource } from '../../../scripts/lib/strip-source.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const CAPTURES = path.join(HERE, 'captures');
const out = [];
const say = (s = '') => { out.push(s); console.log(s); };

function pinsIn(src) {
  const commentsBlanked = stripSource(src, false);
  const lineStarts = [0];
  for (let i = 0; i < src.length; i++) if (src[i] === '\n') lineStarts.push(i + 1);
  const lineOf = (idx) => { let lo = 0, hi = lineStarts.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (lineStarts[mid] <= idx) lo = mid; else hi = mid - 1; }
    return lo + 1; };
  const found = [];
  const re = /`:(\d+)(?:-(\d+))?`/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    if (commentsBlanked.slice(m.index, m.index + m[0].length).trim() !== '') continue;
    found.push({ writtenOn: lineOf(m.index), text: m[0], targets: m[2] ? [Number(m[1]), Number(m[2])] : [Number(m[1])] });
  }
  return found;
}

const DEAD = (t) => t === undefined ? 'past end of file'
  : t.trim() === '' ? 'blank line'
  : /^\}[;,)]?$/.test(t.trim()) ? 'lone closing brace'
  : t.trim() === '*/' ? 'lone comment terminator'
  : null;

const dirs = [path.join(REPO, 'scripts'), path.join(REPO, 'scripts/lib')];
const files = [];
for (const d of dirs) for (const f of fs.readdirSync(d)) if (f.endsWith('.mjs')) files.push(path.join(d, f));
files.sort();

say('=== ARM B (post-hoc) — backticked comment pins across scripts/*.mjs and scripts/lib/*.mjs ===');
say(`${files.length} files read`);
say('');

let totalPins = 0, totalTargets = 0, filesWithPins = 0;
const dead = [];
for (const abs of files) {
  const rel = path.relative(REPO, abs);
  const src = fs.readFileSync(abs, 'utf8');
  const pins = pinsIn(src);
  if (!pins.length) continue;
  filesWithPins++;
  totalPins += pins.length;
  const raw = src.split('\n');
  say(`--- ${rel} — ${pins.length} pin(s)`);
  for (const p of pins) {
    for (const n of p.targets) {
      totalTargets++;
      const t = raw[n - 1];
      const verdict = DEAD(t);
      if (verdict) dead.push({ rel, writtenOn: p.writtenOn, text: p.text, n, verdict });
      say(`    ${p.text} on :${p.writtenOn}  ->  :${n}  ${verdict ? `[${verdict}]` : (t ?? '').trim().slice(0, 90)}`);
    }
  }
}

say('');
say(`TOTAL: ${totalPins} pin(s) over ${filesWithPins} file(s) of ${files.length}, ${totalTargets} target line(s)`);
say(`SELF-EVIDENTLY DEAD TARGETS (floor, not a rate): ${dead.length}`);
for (const d of dead) say(`  ${d.rel}  ${d.text} on :${d.writtenOn} -> :${d.n} [${d.verdict}]`);
say('');
say('Declared: a pin landing on a plausible statement in the WRONG construct is invisible to this');
say('proxy. Arm A found exactly that shape, so this floor is known to be below the true figure.');

fs.writeFileSync(path.join(CAPTURES, 'arm-b-pin-population.out'), `${out.join('\n')}\n`);
