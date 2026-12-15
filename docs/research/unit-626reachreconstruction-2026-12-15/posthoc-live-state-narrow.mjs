#!/usr/bin/env node
// unit-626 POST-HOC 3, written after POSTHOC2.out came back with 127 machine matches.
//
// POSTHOC2 is KEPT, not replaced. It is the measurement that makes this file necessary: the SAME
// over-wide verdict key that produced a 4-match, 1-false-positive set inside the needle-bounded hit
// set produces 127 matches over whole-file scope. Same key, two populations, two usabilities -- so
// the key's usability is a property of the population it runs over, not of the key.
//
// This pass is keyed on the verdict's ACTUAL ASSERTION FORMS as literal phrases, hand-authored and
// therefore a FLOOR, not a ceiling: a paraphrase nobody has used yet is invisible to it. It also
// reports, per hit, whether the site is already annotated as corrected -- because a fix-forward list
// that cannot tell a struck-through site from a live one is not a fix-forward list.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const git = (a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

// Narrow key: the refuted verdict as it has actually been written, by either seat. Case-insensitive
// because this project writes whole COORDINATION bullets in caps.
const FORMS = [
  /published\s+§4\s+sentence\s+is\s+clean/i,
  /published\s+file\s+is\s+clean/i,
  /published\s+sentence\s+is\s+clean/i,
  /published\s+FINDINGS\s+sentence\s+is\s+clean/i,
  /nothing\s+published\s+needs\s+amending/i,
  /nothing\s+in\s+the\s+published\s+file\s+needs\s+amending/i,
  /published\s+§4\s+was\s+nearly\s+clean/i,   // his named borderline, kept VISIBLE not excluded
];
// Markers that say a site has already been fixed forward rather than left asserting the verdict.
const CORRECTED = /~~|\[FALSE|CORRECTED|REFUTED|WITHDRAWN|superseded/i;

const tracked = git(['ls-files', 'docs/']).split('\n').filter(Boolean);
const scope = tracked.filter(p =>
  p === 'docs/COORDINATION.md' ||
  /^docs\/logs\/2026-12-1[2-9]-theseus-log\.md$/.test(p) ||
  /^docs\/research\/unit-62[0-9][a-z]*-2026-12-1[0-9]\//.test(p) ||
  /^docs\/research\/census-capture-publishes-success-only-2026-12-13\//.test(p) ||
  (/^docs\/mail\//.test(p) && /2026-12-1[0-9]\.md$/.test(p))
);

console.log('=== unit-626 POST-HOC 3 — live sites under the NARROW verdict key ===');
console.log('HEAD:', git(['rev-parse', '--short', 'HEAD']).trim());
console.log('scope: same', scope.length, 'files POSTHOC2 ran over — only the KEY changed');
console.log('key: ' + FORMS.length + ' literal assertion forms (a FLOOR; paraphrase is invisible)');

let total = 0, live = 0, annotated = 0;
const liveSites = [];
for (const p of scope) {
  let text;
  try { text = readFileSync(p, 'utf8'); } catch { console.log('UNREADABLE:', p); continue; }
  text.split('\n').forEach((line, i) => {
    const matched = FORMS.filter(r => r.test(line)).map(r => r.source);
    if (!matched.length) return;
    total++;
    const isAnnotated = CORRECTED.test(line);
    if (isAnnotated) annotated++; else { live++; liveSites.push(`${p}:${i + 1}`); }
    console.log(`\n  ${p}:${i + 1}  ${isAnnotated ? 'ANNOTATED-AS-CORRECTED' : '*** UNANNOTATED ***'}`);
    console.log(`    forms: ${JSON.stringify(matched)}`);
    // Print only the matched neighbourhood, not the whole 18 KB bullet.
    for (const r of FORMS) {
      const m = line.match(r);
      if (!m) continue;
      const s = Math.max(0, m.index - 120), e = Math.min(line.length, m.index + m[0].length + 120);
      console.log(`    …${line.slice(s, e)}…`);
    }
  });
}

console.log(`\nNARROW KEY TOTALS: ${total} matches · ${annotated} annotated as corrected · ${live} UNANNOTATED`);
console.log('Unannotated sites (the fix-forward list, derived not carried):');
for (const s of liveSites) console.log('  ' + s);
console.log('\nCONTRAST WITH POSTHOC2 (same scope, same files, over-wide key): 127 matches.');
console.log('POST-HOC 3 COMPLETE');
