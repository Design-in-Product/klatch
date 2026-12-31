import { hazards } from '../../../scripts/promote-probes.mts';
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const scripts = join(dirname(fileURLToPath(import.meta.url)), '../../../scripts');
const files = readdirSync(scripts).filter((f) => /^probe-/.test(f));
let movedToModel = 0;
for (const f of files) {
  const src = readFileSync(join(scripts, f), 'utf8');
  if (hazards(src).includes('model')) movedToModel++;
}
console.log('P4 (post-cure, full hazards() over all ' + files.length + ' probe files): ' + movedToModel + " carry 'model'");
