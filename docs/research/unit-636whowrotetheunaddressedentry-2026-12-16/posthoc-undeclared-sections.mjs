#!/usr/bin/env node
/**
 * unit-636 posthoc 3 — the one open item this unit named, driven rather than deferred.
 *
 * RESULTS §8 and the memo to Daedalus both named this as unblocked and not reached: whether the
 * other 9 live topic files also carry absorbed sections their "**Absorbed slugs**" block does not
 * declare. It is a heading-vs-list diff over 10 files and costs seconds, so there was no blocker to
 * name and leaving it named would have been time-boxing.
 *
 * A heading counts as an undeclared absorbed section when its text is a store-slug-shaped token
 * (`feedback_`, `topic_`, `project_`, `reference_`) that is NOT in that file's declared list.
 * (Written as four backticked prefixes rather than as a slash-separated glob list: the glob spelling
 * contains a comment terminator, which closed this docblock early and made `node --check` fail on
 * the line below. Recorded rather than silently fixed.) Headings that
 * are prose — which is what most sections in these files are — are not slugs and are reported
 * separately, never folded into the undeclared count.
 *
 * Reads only.
 */

import fs from 'node:fs';
import path from 'node:path';

const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const say = (s = '') => console.log(s);

const live = fs.readdirSync(STORE).filter((f) => f.endsWith('.md'));
const liveSet = new Set(live);
const SLUG_SHAPED = /^(feedback|topic|project|reference)_[a-z0-9_]+$/;

let totalUndeclared = 0;
const rows = [];

for (const f of live) {
  if (!f.startsWith('topic_')) continue;
  const text = fs.readFileSync(path.join(STORE, f), 'utf8');
  const at = text.indexOf('**Absorbed slugs**');
  const declared = new Set();
  if (at >= 0) {
    for (const line of text.slice(at).split('\n')) {
      const m = line.match(/^- `([A-Za-z0-9_.+-]+)`/);
      if (m) declared.add(m[1]);
      else if (declared.size && line.trim() === '') break;
    }
  }
  const headings = (text.match(/^#+[ \t]+(.*)$/gm) || []).map((h) => h.replace(/^#+[ \t]+/, '').trim());
  const slugHeadings = headings.filter((h) => SLUG_SHAPED.test(h));
  const undeclared = slugHeadings.filter((h) => !declared.has(h));
  totalUndeclared += undeclared.length;
  rows.push({ f, declaredList: at >= 0, declared: declared.size, headings: headings.length, slugHeadings: slugHeadings.length, undeclared });
}

say('=== Undeclared absorbed sections, per live topic file ===');
say('  key: a heading whose TEXT is a store-slug-shaped token and is not in that file\'s declared list.');
say('  prose headings are not slugs and are counted separately, never folded in.');
say('');
say('  file                                        list?  declared  headings  slug-headings  UNDECLARED');
for (const r of rows.sort((a, b) => b.undeclared.length - a.undeclared.length)) {
  say(`  ${r.f.padEnd(44)} ${String(r.declaredList).padEnd(6)} ${String(r.declared).padEnd(9)} ${String(r.headings).padEnd(9)} ${String(r.slugHeadings).padEnd(14)} ${r.undeclared.length}`);
  for (const u of r.undeclared) {
    say(`      undeclared: ${u}   (its own .md live? ${liveSet.has(u + '.md')})`);
  }
}
say('');
say(`  topic files examined: ${rows.length}`);
say(`  carrying an "**Absorbed slugs**" block: ${rows.filter((r) => r.declaredList).length}`);
say(`  total undeclared slug-shaped sections: ${totalUndeclared}`);
say(`  topic files with >=1: ${rows.filter((r) => r.undeclared.length).length}`);
say('');
say('LIMIT, both directions: a section absorbed under a PROSE heading is invisible to this key');
say('(under-count), and a slug-shaped heading written as a cross-reference rather than as an');
say('absorbed body would score as undeclared (over-count). Each undeclared member is printed above');
say('so it can be read by hand rather than trusted.');
say('');
say('POSTHOC 3 COMPLETE');
