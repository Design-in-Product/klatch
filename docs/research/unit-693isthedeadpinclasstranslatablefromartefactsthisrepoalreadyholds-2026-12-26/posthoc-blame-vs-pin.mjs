#!/usr/bin/env node
/**
 * unit-693 POST-HOC — labelled post-hoc, registered in no prereg.
 *
 * Question it answers, raised by arm A's own §5(c): the terse pin spelling `<sha>:<path>:<line>`
 * and the `git blame` spelling `<sha>:<line>` are indistinguishable under a key that only requires
 * a colon. My 12-25 figure — "14 terse pins", which part 5's spelling argument partly rested on —
 * was counted under such a key. How many of the 14 are blame citations?
 *
 * The separator: after the colon, a PIN carries a path (a `/` or a known code extension) before any
 * line number; a BLAME citation carries digits and nothing else.
 *
 * Reads only. No plants. Does NOT re-grade arm A and does NOT restate any arm-A figure.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const REPO = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const git = (a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28, cwd: REPO });

const say = (s = '') => console.log(s);
say('unit-693 POST-HOC — blame citation vs terse pin, under the same colon key');
say(`HEAD    ${git(['rev-parse', 'HEAD']).trim()}`);
say(`driven  ${execFileSync('date', [], { encoding: 'utf8', env: { ...process.env, TZ: 'America/Los_Angeles' } }).trim()}`);
say();

// Same RX_TERSE as arm A, unmodified, so this post-hoc grades arm A's own population and not a
// different one. The classification below is the only new thing.
const RX_TERSE = /`([0-9a-f]{7,40}):([^`\s]+)`/g;

const EXT = /\.(ts|tsx|js|jsx|mjs|mts|cjs|json|md|yml|yaml|sql|css|html|sh|txt|out|err)$/;

const files = git(['ls-files', '--', 'docs', 'scripts']).split('\n').filter(Boolean);
const rows = [];
for (const f of files) {
  let src;
  try { src = readFileSync(join(REPO, f), 'utf8'); } catch { continue; }
  if (src.includes('\u0000')) continue;
  const lines = src.split('\n');
  for (let i = 0; i < lines.length; i++) {
    RX_TERSE.lastIndex = 0;
    let m;
    while ((m = RX_TERSE.exec(lines[i])) !== null) {
      const sha = m[1];
      const after = m[2];
      // Split the capture on the LAST colon: `<path>:<line>` vs a bare `<line>`.
      const lastColon = after.lastIndexOf(':');
      const head = lastColon === -1 ? after : after.slice(0, lastColon);
      const tail = lastColon === -1 ? '' : after.slice(lastColon + 1);
      let kind;
      if (/^\d+(-\d+)?$/.test(after)) kind = 'BLAME_LINE_ONLY';
      else if ((head.includes('/') || EXT.test(head)) && /^\d+(-\d+)?$/.test(tail)) kind = 'PIN_PATH_AND_LINE';
      else if (after.includes('/') || EXT.test(after)) kind = 'PIN_PATH_NO_LINE';
      else kind = 'OTHER';
      const elided = after.includes('…') || after.includes('...');
      rows.push({ file: f, line: i + 1, sha, after, kind, elided });
    }
  }
}

const byKind = {};
for (const r of rows) byKind[r.kind] = (byKind[r.kind] || 0) + 1;
say(`terse-shaped tokens in scope   ${rows.length}`);
say(`by classification              ${JSON.stringify(byKind)}`);
say(`elided (… or ...) in the capture ${rows.filter((r) => r.elided).length}`);
say();

// The named subject: the two shas the 12-25 figure was about.
for (const target of ['e8262ef', '268457d1']) {
  const hits = rows.filter((r) => r.sha === target || r.sha.startsWith(target));
  say(`=== ${target} — ${hits.length} terse-shaped site(s) ===`);
  const k = {};
  for (const h of hits) k[h.kind] = (k[h.kind] || 0) + 1;
  say(`    ${JSON.stringify(k)}`);
  for (const h of hits) {
    say(`    ${h.kind.padEnd(18)} ${h.elided ? 'ELIDED ' : '       '} ${h.file}:${h.line}   \`${h.sha}:${h.after}\``);
  }
  say();
}

// Known positive / known negative for the classifier itself, so a 0 is not a dead key.
const KP = [
  ['abcdef1', 'packages/server/src/routes/messages.ts:133', 'PIN_PATH_AND_LINE'],
  ['abcdef1', '403', 'BLAME_LINE_ONLY'],
  ['abcdef1', 'scripts/lib/recall-tap.mjs', 'PIN_PATH_NO_LINE'],
];
say('CLASSIFIER CONTROLS (synthetic, not from the corpus)');
let ctlOk = true;
for (const [sha, after, want] of KP) {
  const lastColon = after.lastIndexOf(':');
  const head = lastColon === -1 ? after : after.slice(0, lastColon);
  const tail = lastColon === -1 ? '' : after.slice(lastColon + 1);
  let kind;
  if (/^\d+(-\d+)?$/.test(after)) kind = 'BLAME_LINE_ONLY';
  else if ((head.includes('/') || EXT.test(head)) && /^\d+(-\d+)?$/.test(tail)) kind = 'PIN_PATH_AND_LINE';
  else if (after.includes('/') || EXT.test(after)) kind = 'PIN_PATH_NO_LINE';
  else kind = 'OTHER';
  const ok = kind === want;
  if (!ok) ctlOk = false;
  say(`  \`${sha}:${after}\`  -> ${kind}  want ${want}  ${ok ? 'PASS' : 'FAIL'}`);
}
say();
say(ctlOk ? 'CONTROLS OK' : 'CONTROLS FAILED — every figure above is ungraded');
process.exit(ctlOk ? 0 : 1);
