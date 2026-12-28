/**
 * unit-694 arm C driver — writes the capture with a provenance header read by the SAME process
 * that writes it: clock, HEAD, the arm's own blob and the SUBJECT's blob. Never typed, never
 * recalled. The subject blob matters here because arm C reads a production module that this fire
 * also intends to change, and a capture that does not name the bytes it read cannot be audited
 * against them. [[feedback_a_present_anchor_does_not_mean_an_intact_span]]
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '..', '..', '..');
const arm = path.join(here, 'arm-c-p5-reach-into-extractfromzip.ts');
const subject = path.join(repo, 'packages/server/src/import/claude-ai-zip.ts');
// A label is REQUIRED, not defaulted. This arm reads a production module this fire also changes,
// and the one failure mode that matters here is a post-cure capture overwriting the pre-cure one
// and reading as though the file had always behaved that way.
// [[feedback_a_restoration_leg_must_diff_a_pre_action_baseline]]
const label = process.argv[2];
if (!label || !/^[a-z0-9-]+$/.test(label)) {
  console.error('usage: node drive-arm-c.mjs <label>   e.g. pre-cure | post-cure');
  process.exit(2);
}
const outPath = path.join(here, 'captures', `arm-c-${label}.out`);

const git = (...a) => execFileSync('git', a, { cwd: repo, encoding: 'utf-8' }).trim();
const stamp = execFileSync('date', ['+DRIVEN %a %b %d %H:%M:%S %Z %Y'], {
  encoding: 'utf-8',
  env: { ...process.env, TZ: 'America/Los_Angeles' },
}).trim();

let body;
let exitNote;
try {
  body = execFileSync('npx', ['tsx', arm], { cwd: repo, encoding: 'utf-8', maxBuffer: 32 * 1024 * 1024 });
  exitNote = 'EXIT 0';
} catch (e) {
  body = (e.stdout || '') + (e.stderr || '');
  exitNote = 'EXIT ' + e.status;
}

const header = [
  stamp,
  'HEAD ' + git('rev-parse', 'HEAD'),
  'arm blob ' + git('hash-object', arm),
  'subject blob ' + git('hash-object', subject) + '  (packages/server/src/import/claude-ai-zip.ts)',
  'git status --porcelain -- packages scripts: ' +
    git('status', '--porcelain', '--', 'packages', 'scripts').split('\n').filter(Boolean).length,
  '',
].join('\n');

mkdirSync(path.dirname(outPath), { recursive: true });
writeFileSync(outPath, header + body + exitNote + '\n');
console.log('wrote ' + path.relative(repo, outPath));
console.log(exitNote);
