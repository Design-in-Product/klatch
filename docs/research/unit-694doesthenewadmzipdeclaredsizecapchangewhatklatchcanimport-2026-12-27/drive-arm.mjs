/**
 * unit-694 generic arm driver — same provenance header as `drive-arm-c.mjs`, parameterised by arm.
 *
 * `drive-arm-c.mjs` is left frozen: it produced the pre-cure and post-cure captures and amending it
 * would mean those captures no longer correspond to the file beside them. Same reason arm C itself
 * was superseded by arm D rather than amended.
 *
 * usage: node drive-arm.mjs <arm-file-basename> <label>
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '..', '..', '..');

const [armName, label] = process.argv.slice(2);
if (!armName || !label || !/^[a-z0-9.-]+$/.test(armName) || !/^[a-z0-9-]+$/.test(label)) {
  console.error('usage: node drive-arm.mjs <arm-file-basename> <label>');
  process.exit(2);
}
const arm = path.join(here, armName);
if (!existsSync(arm)) {
  console.error('no such arm: ' + arm);
  process.exit(2);
}

const subject = path.join(repo, 'packages/server/src/import/claude-ai-zip.ts');
const outPath = path.join(here, 'captures', `${label}.out`);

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
  'ARM ' + armName,
  'HEAD ' + git('rev-parse', 'HEAD'),
  'arm blob ' + git('hash-object', arm),
  'subject blob ' + git('hash-object', subject) + '  (packages/server/src/import/claude-ai-zip.ts)',
  'git status --porcelain -- packages: ' +
    git('status', '--porcelain', '--', 'packages').split('\n').filter(Boolean).length,
  '',
].join('\n');

mkdirSync(path.dirname(outPath), { recursive: true });
writeFileSync(outPath, header + body + exitNote + '\n');
console.log('wrote ' + path.relative(repo, outPath));
console.log(exitNote);
