#!/usr/bin/env node
/**
 * unit-706 post-hoc — name K6-lineno's two false positives, and measure the conjunction.
 *
 * POST-HOC, declared as such: arm A's figures were registered in PREREG 2b5ac2ab; nothing below
 * was predicted. It exists because arm A's precision figure (0.800 over 11,174 artefact rows) is
 * two rows, and a precision read off two rows must name them.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const out = [];
const say = (s = '') => { out.push(s); console.log(s); };

const K2 = /^\s*\^?[0-9a-f]{7,40}\s+\(/;
const ISO = /\d{4}-\d{2}-\d{2}/;
const strip = (l) => l.replace(/^\s*\^?[0-9a-f]{7,40}/, '');
const k5date = (l) => ISO.test(strip(l));
const k6 = (l) => /\s\d+\)/.test(strip(l));
const k7 = (p) => /^docs\/research\/unit-[^/]*\/captures\//.test(p);
const GEN = ['e8262efe', 'd17ef553'];

say('unit-706 post-hoc — naming the two false positives and measuring the conjunction');
say(`run: ${execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);
say('');

const tracked = execFileSync('git', ['ls-files'], { cwd: REPO, encoding: 'utf8', maxBuffer: 1 << 28 }).split('\n').filter(Boolean);
const rows = [];
for (const rel of tracked) {
  let src; try { src = readFileSync(join(REPO, rel), 'utf8'); } catch { continue; }
  if (src.includes('\u0000')) continue;
  const lines = src.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (!K2.test(lines[i])) continue;
    const tok = (lines[i].match(/^\s*\^?([0-9a-f]{7,40})/) || [])[1] || '';
    rows.push({ path: rel, lineNo: i + 1, line: lines[i], tok,
      genuine: GEN.includes(tok) && /\s\d+\)/.test(lines[i]) });
  }
}

const genuine = rows.filter(r => r.genuine);
const artefact = rows.filter(r => !r.genuine);

say(`## 1. K6-lineno's false positives — every one, named (${artefact.filter(r => k6(r.line)).length} of ${artefact.length})`);
for (const r of artefact.filter(r => k6(r.line))) {
  say(`  ${r.path}:${r.lineNo}`);
  say(`     ${JSON.stringify(r.line.slice(0, 160))}`);
  say(`     token=${r.tok}  K7-path(under captures/)=${k7(r.path)}`);
}
say('');

say('## 2. K6-lineno\'s false NEGATIVES over artefact rows is the wrong question; here is its reach');
say(`  artefact rows K6 rejects: ${artefact.filter(r => !k6(r.line)).length}`);
say(`  genuine rows K6 accepts:  ${genuine.filter(r => k6(r.line)).length} of ${genuine.length}`);
say('');

say('## 3. Why K5-date collapses — the repo\'s own directory naming carries ISO dates');
const dateFps = artefact.filter(r => k5date(r.line));
const inPathDate = dateFps.filter(r => {
  const m = strip(r.line).match(ISO);
  if (!m) return false;
  // Is the matched date inside a path-looking run (no spaces) rather than a standalone field?
  const s = strip(r.line);
  const at = s.search(ISO);
  let a = at; while (a > 0 && !/\s/.test(s[a - 1])) a--;
  let b = at; while (b < s.length && !/\s/.test(s[b])) b++;
  return /\//.test(s.slice(a, b));
});
say(`  K5-date false positives: ${dateFps.length}`);
say(`  of those, the matched date sits inside a slash-bearing (path-like) token: ${inPathDate.length}`);
say(`  i.e. the date key is defeated by this repo's OWN convention (unit-NNN…-YYYY-MM-DD/ directories),`);
say(`  not by anything about blame output. Example:`);
if (inPathDate[0]) say(`     ${JSON.stringify(inPathDate[0].line.slice(0, 160))}`);
say('');

say('## 4. The conjunction — K6-lineno AND K7-path');
const conj = (r) => k6(r.line) && !k7(r.path);
const tp = genuine.filter(conj).length, fnc = genuine.length - tp;
const fp = artefact.filter(conj).length;
say(`  TP=${tp} FN=${fnc} FP=${fp}  precision=${(tp / (tp + fp)).toFixed(3)}  recall=${(tp / genuine.length).toFixed(3)}`);
for (const r of artefact.filter(conj)) say(`     surviving FP: ${r.path}:${r.lineNo}  ${JSON.stringify(r.line.slice(0, 120))}`);
say('');

say('## 5. The oracle itself — is `genuine` a defensible answer key?');
say('  `genuine` is defined by unit-704\'s two tokens. A real blame row for ANY OTHER commit is');
say('  therefore scored as artefact by construction. Count of K6-accepted rows whose paren field');
say('  carries BOTH a date and a trailing line number (blame\'s full signature) but whose token is');
say('  not one of the two:');
const blameShaped = artefact.filter(r => k6(r.line) && k5date(r.line));
say(`     ${blameShaped.length}`);
for (const r of blameShaped) say(`     ${r.path}:${r.lineNo}  token=${r.tok}  ${JSON.stringify(r.line.slice(0, 120))}`);
say('');

say('## 6. Growth — the single file that carries the contamination');
const byPath = {};
for (const r of artefact) byPath[r.path] = (byPath[r.path] || 0) + 1;
for (const [p, n] of Object.entries(byPath).sort((a, b) => b[1] - a[1])) say(`  ${String(n).padStart(6)}  ${p}`);

mkdirSync(join(HERE, 'captures'), { recursive: true });
writeFileSync(join(HERE, 'captures', 'posthoc-false-positives.txt'), out.join('\n') + '\n');
say('');
say('capture: captures/posthoc-false-positives.txt');
