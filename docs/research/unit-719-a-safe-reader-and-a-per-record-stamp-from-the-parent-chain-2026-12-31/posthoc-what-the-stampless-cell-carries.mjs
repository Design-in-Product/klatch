#!/usr/bin/env node
/**
 * unit-719 — POST-HOC. Written AFTER captures/arm.txt, regrades nothing, and no prediction in
 * PREREG.md is keyed on it. Committed before its first run.
 *
 * The arm's P3 read 0 of 94,325 — every stamp-less BLOCKS record terminated at NO_PARENT_FIELD, so the
 * resolver never had a chain to walk. P1 is HIT, which is what makes that zero readable at all: the
 * resolver RESOLVES a minted parent at depth 1, so 0 here means the field is absent, not that the
 * walker is broken. This asks the one question that turns the zero into a consequence:
 *
 *   what do those records carry instead, and are they the same producer's records as the stamped ones?
 *
 * Published: top-level field NAMES and counts only — names are structure, which R-2026-12-30-d permits
 * and unit-718 already published 17 of. No value, no id, no folder name, no path.
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.join(os.homedir(), '.claude', 'projects');
const SHAPES = ['NO_MESSAGE', 'NO_CONTENT', 'STRING', 'BLOCKS', 'BLOCKS_NO_TEXT', 'OTHER'];
function textShape(r) {
  if (!r || typeof r.message !== 'object' || r.message === null) return 'NO_MESSAGE';
  const c = r.message.content;
  if (c === undefined || c === null) return 'NO_CONTENT';
  if (typeof c === 'string') return 'STRING';
  if (Array.isArray(c)) {
    for (const b of c) if (b && typeof b.text === 'string') return 'BLOCKS';
    return 'BLOCKS_NO_TEXT';
  }
  return 'OTHER';
}
const usableStamp = (r) => (r && typeof r.timestamp === 'string' && Number.isFinite(Date.parse(r.timestamp)))
  ? r.timestamp : null;

const files = [];
(function walk(dir) {
  let ents; try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of ents) {
    const q = path.join(dir, e.name);
    if (e.isDirectory()) walk(q); else if (e.name.endsWith('.jsonl')) files.push(q);
  }
})(ROOT);
files.sort();

const nameNoStamp = new Map(), nameStamped = new Map();
let noStamp = 0, stamped = 0;
let filesNoStamp = 0, filesStamped = 0, filesBoth = 0;
const pu = { ABSENT: 0, NULL: 0, STRING: 0, OTHER: 0 };   // what parentUuid actually IS on the cell

for (const f of files) {
  let txt; try { txt = fs.readFileSync(f, 'utf8'); } catch { continue; }
  let sawNo = false, sawYes = false;
  for (const line of txt.split('\n')) {
    if (!line.trim()) continue;
    let r; try { r = JSON.parse(line); } catch { continue; }
    if (textShape(r) !== 'BLOCKS') continue;
    const keys = (typeof r === 'object' && r !== null) ? Object.keys(r) : [];
    if (usableStamp(r)) {
      stamped++; sawYes = true;
      for (const k of keys) nameStamped.set(k, (nameStamped.get(k) || 0) + 1);
    } else {
      noStamp++; sawNo = true;
      for (const k of keys) nameNoStamp.set(k, (nameNoStamp.get(k) || 0) + 1);
      const v = r.parentUuid;
      if (!('parentUuid' in r)) pu.ABSENT++;
      else if (v === null) pu.NULL++;
      else if (typeof v === 'string') pu.STRING++;
      else pu.OTHER++;
    }
  }
  if (sawNo) filesNoStamp++;
  if (sawYes) filesStamped++;
  if (sawNo && sawYes) filesBoth++;
}

const show = (label, m, den) => {
  console.log(`  ${label} (${den} records):`);
  for (const [k, v] of [...m.entries()].sort((a, b) => b[1] - a[1])) {
    console.log(`    ${k.padEnd(24)} ${String(v).padStart(10)}   ${den ? (v / den * 100).toFixed(2) : 'n/a'}%`);
  }
  console.log('');
};

console.log(`unit-719 POST-HOC — what the stamp-less BLOCKS cell carries · ${new Date().toISOString()}`);
console.log(`  files: ${files.length}`);
console.log('');
show('top-level field NAMES on BLOCKS records with NO usable stamp', nameNoStamp, noStamp);
show('top-level field NAMES on BLOCKS records WITH a usable stamp', nameStamped, stamped);
console.log('  what `parentUuid` IS on the stamp-less cell:');
for (const k of Object.keys(pu)) console.log(`    ${k.padEnd(10)} ${String(pu[k]).padStart(10)}`);
console.log('');
console.log('  file-level separation (are the two cells the same producer\'s files?):');
console.log(`    files holding >=1 stamp-less BLOCKS record: ${filesNoStamp}`);
console.log(`    files holding >=1 stamped    BLOCKS record: ${filesStamped}`);
console.log(`    files holding BOTH:                        ${filesBoth}`);
