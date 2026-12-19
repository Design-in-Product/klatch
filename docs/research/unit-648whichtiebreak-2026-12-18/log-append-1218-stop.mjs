#!/usr/bin/env node
/**
 * unit-648 LOG APPEND — committed before it runs.
 *
 * Appends this fire's section to docs/logs/2026-12-18-theseus-log.md. The section HEADER's time is
 * read from the clock BY THIS SCRIPT, in the same execution that writes it — the memory store's
 * case 11/12/13 rule, and today's case 13 is this seat typing a mail header's `date:` twice from an
 * estimate. A header is a line that needs the clock like any other.
 *
 * Body payload: log-body-1218-stop.md, committed beside this file. REFUSES unless the log exists,
 * unless the payload exists, and unless this fire's section is not already present.
 */

import { readFileSync, appendFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const HERE = new URL('.', import.meta.url).pathname;
const LOG = join(ROOT, 'docs/logs/2026-12-18-theseus-log.md');
const BODY = join(HERE, 'log-body-1218-stop.md');
const refuse = (m) => { console.error(`REFUSED: ${m}`); process.exit(3); };

if (!existsSync(LOG)) refuse(`log not found: ${LOG}`);
if (!existsSync(BODY)) refuse(`payload not found: ${BODY}`);
const current = readFileSync(LOG, 'utf8');
const MARK = '12/18 STOP duty-cycle fire';
if (current.includes(MARK)) refuse('this fire\'s section is already in the log — refusing to append twice');

const clock = execFileSync('date', ['+%H:%M'], { env: { ...process.env, TZ: 'America/Los_Angeles' } })
  .toString().trim();
const stamp = execFileSync('date', ['+%Y-%m-%d %H:%M:%S %Z'], { env: { ...process.env, TZ: 'America/Los_Angeles' } })
  .toString().trim();

const body = readFileSync(BODY, 'utf8').replace(/\n+$/, '');
appendFileSync(LOG, `\n---\n\n## ${clock} — Session resumed (${MARK}, Opus 5)\n\n${body}\n\n**This section's header time (\`${clock}\`) and this line's full stamp (\`${stamp}\`) were both read by\nthis script from \`date\` with \`TZ=America/Los_Angeles\`, in the same execution that wrote them.**\n`);
console.log(`OK — appended. header=${clock}  stamp=${stamp}  body bytes=${body.length}`);
