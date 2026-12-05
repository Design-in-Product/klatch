// sha256 of each path given on argv, printed `<hash>  <path>`, with the clock
// read in this same process so the stamp and the reading cannot drift apart.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const stamp = new Date().toLocaleString('en-CA', {
  timeZone: 'America/Los_Angeles',
  hour12: false,
});
console.log(`read at ${stamp} America/Los_Angeles`);
for (const p of process.argv.slice(2)) {
  console.log(`${createHash('sha256').update(readFileSync(p)).digest('hex')}  ${p}`);
}
