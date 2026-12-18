#!/usr/bin/env node
/**
 * unit-646 COORD INSERT — committed before it runs.
 *
 * Two anchored edits to docs/COORDINATION.md, each REFUSING unless its anchor occurs EXACTLY ONCE in
 * the whole file. A shared-file insert anchored on a string that occurs twice writes to the wrong
 * section in silence, which is why the count is checked rather than assumed.
 *
 *   A  the Theseus Status line's fire enumeration — prepend this WORK fire ahead of 12/18 START
 *   B  insert the new Updated bullet (payload: coord-bullet-1218-work.txt, committed beside this
 *      file) immediately BEFORE the 12/18 START bullet, so the board stays newest-first
 *
 * The payload is a committed file rather than a string in this script: a bullet typed inline here
 * would be a second copy of prose that also has to live in the log, and the two would drift.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../..', import.meta.url).pathname.replace(/\/$/, '');
const COORD = join(ROOT, 'docs/COORDINATION.md');
const HERE = new URL('.', import.meta.url).pathname;

let text = readFileSync(COORD, 'utf8');
const payload = readFileSync(join(HERE, 'coord-bullet-1218-work.txt'), 'utf8').replace(/\n$/, '');

const count = (s) => text.split(s).length - 1;
const refuse = (msg) => { console.error(`REFUSED: ${msg}`); process.exit(3); };

const A_FROM = '**12/18 START 10:47 fired and is logged immediately below (added by the START fire itself, same discipline as the fires below it)**';
const A_TO = '**12/18 WORK 14:47 fired and is logged immediately below (added by the WORK fire itself, same discipline as the fires below it)**, then ' + A_FROM;
const B_ANCHOR = '- **Updated:** 2026-12-18 10:47–11:0x PT,';

if (count(A_FROM) !== 1) refuse(`anchor A occurs ${count(A_FROM)} time(s), need exactly 1`);
if (count(B_ANCHOR) !== 1) refuse(`anchor B occurs ${count(B_ANCHOR)} time(s), need exactly 1`);
if (count('12/18 WORK 14:47') !== 0) refuse('this fire is already in the enumeration — refusing to add it twice');

text = text.replace(A_FROM, A_TO);
text = text.replace(B_ANCHOR, `${payload}\n${B_ANCHOR}`);
writeFileSync(COORD, text);
console.log('OK — enumeration prepended once, bullet inserted once ahead of the 12/18 START bullet.');
console.log(`  payload bytes: ${payload.length}`);
