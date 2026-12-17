#!/usr/bin/env node
/**
 * unit-636 posthoc 2 — how big is the class the file_path key cannot see?
 *
 * Posthoc 1 found the writer of the unaddressed entry: a Bash heredoc append
 * (`cat >> <store path> <<'EOF'`), carried in a tool_use Bash `input.command`, which no
 * "file_path" key can reach. This generalises that from one entry to the whole store.
 *
 * For every tool_use Bash record whose input.command names the store, classify the command by
 * whether it contains a WRITE verb aimed at a store path. Then intersect: which live store entries
 * have a Bash write in the record, and of those, which have NO write-class file_path record at all.
 * That last set is exactly the population Daedalus's unit-635 key is blind to.
 *
 * Reads only. Classification is by VERB TOKENS in the command string and is therefore an
 * over-approximation in one direction and an under-approximation in the other; both directions are
 * named in the output rather than hidden, and the per-command text is printed so the classification
 * can be checked by hand rather than trusted.
 */

import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';

const CORPUS = '/Users/xian/.claude/projects';
const STORE = '/Users/xian/.claude/projects/-Users-xian-Development-klatch/memory';
const MARK = 'klatch/memory/';
const WRITE_CLASS = new Set(['Write', 'Edit', 'MultiEdit', 'NotebookEdit']);
const say = (s = '') => console.log(s);

const live = new Set(fs.readdirSync(STORE).filter((f) => f.endsWith('.md')));

// A command is a WRITE if it contains any of these. Named explicitly so the key is auditable.
const WRITE_VERBS = [
  'cat >', 'cat  >', 'tee ', '>>', 'sed -i', 'mv ', 'cp ', 'rm ', 'truncate',
  'writeFileSync', 'appendFileSync', 'unlinkSync', 'renameSync', 'memory-merge', 'memory-index-trim',
];
// A command naming the store with none of the above is read-only as far as this key can tell.

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, acc); else if (e.name.endsWith('.jsonl')) acc.push(f);
  }
  return acc;
}
const files = walk(CORPUS);

const bashWrite = new Map();   // store basename -> {cmds:Set, sessions:Set}
const bashRead = new Map();
const fpWrite = new Map();     // store basename -> write-class file_path record count
const fpAny = new Map();
let bashNamingStore = 0, bashWriteCmds = 0, parseFailures = 0;
const heredocs = [];
const BASE_RE = /klatch\/memory\/([A-Za-z0-9_.+-]+)/g;

for (const file of files) {
  const sid = path.basename(file, '.jsonl');
  const rl = readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity });
  // eslint-disable-next-line no-await-in-loop
  for await (const line of rl) {
    if (!line.includes(MARK)) continue;
    let rec = null;
    try { rec = JSON.parse(line); } catch { parseFailures++; continue; }
    const c = rec?.message?.content;
    if (!Array.isArray(c)) continue;
    for (const p of c) {
      if (p?.type !== 'tool_use' || !p.input) continue;

      if (p.name === 'Bash' && typeof p.input.command === 'string' && p.input.command.includes(MARK)) {
        const cmd = p.input.command;
        bashNamingStore++;
        const isWrite = WRITE_VERBS.some((v) => cmd.includes(v));
        if (isWrite) bashWriteCmds++;
        if (/<<\s*'?[A-Za-z]/.test(cmd) && (cmd.includes('cat >') || cmd.includes('>>'))) {
          heredocs.push({ sid, head: cmd.slice(0, 150).replace(/\n/g, ' ⏎ ') });
        }
        BASE_RE.lastIndex = 0;
        let m;
        const seen = new Set();
        while ((m = BASE_RE.exec(cmd)) !== null) {
          const b = m[1];
          if (seen.has(b)) continue;
          seen.add(b);
          const target = isWrite ? bashWrite : bashRead;
          if (!target.has(b)) target.set(b, { cmds: 0, sessions: new Set() });
          target.get(b).cmds++;
          target.get(b).sessions.add(sid);
        }
      }

      const fp = p.input.file_path;
      if (typeof fp === 'string' && fp.includes(MARK)) {
        const b = path.basename(fp);
        fpAny.set(b, (fpAny.get(b) || 0) + 1);
        if (WRITE_CLASS.has(p.name)) fpWrite.set(b, (fpWrite.get(b) || 0) + 1);
      }
    }
  }
}

say(`CORPUS ${CORPUS} · ${files.length} .jsonl files · parse failures on store-naming lines: ${parseFailures}`);
say('');
say('=== Bash tool_use records whose input.command names the store ===');
say(`  total: ${bashNamingStore}`);
say(`  of those, carrying a write verb (key printed below): ${bashWriteCmds}`);
say(`  write-verb key: ${WRITE_VERBS.map((v) => JSON.stringify(v)).join(' ')}`);
say(`  DIRECTION OF ERROR, both named: a read command that merely mentions ">>" scores as a write`);
say(`  (over-count); a write by a verb not in the list scores as a read (under-count).`);
say('');
say(`  heredoc appends into the store ("cat >"/" >>" plus a <<HEREDOC): ${heredocs.length}`);
for (const h of heredocs.slice(0, 20)) say(`    ${h.sid}: ${h.head}`);
if (heredocs.length > 20) say(`    ... ${heredocs.length - 20} more`);

say('');
say('=== The population the "file_path" key cannot see ===');
const bashWrittenLive = [...bashWrite.keys()].filter((b) => live.has(b));
const invisible = bashWrittenLive.filter((b) => !(fpWrite.get(b) > 0));
const alsoVisible = bashWrittenLive.filter((b) => fpWrite.get(b) > 0);
say(`  live store entries with >=1 Bash write-verb command naming them: ${bashWrittenLive.length}`);
say(`  of those, ALSO having a write-class "file_path" record: ${alsoVisible.length}`);
say(`  of those, having NO write-class "file_path" record at all: ${invisible.length}`);
say('  the invisible set, with its Bash evidence:');
for (const b of invisible.sort()) {
  const e = bashWrite.get(b);
  say(`    ${b}  bash-write-cmds=${e.cmds} sessions=${e.sessions.size}  file_path-any=${fpAny.get(b) || 0}`);
}
say('');
say(`  live entries with NO write-class file_path record, whether or not Bash names them: ${[...live].filter((b) => !(fpWrite.get(b) > 0)).length} of ${live.size}`);
for (const b of [...live].filter((x) => !(fpWrite.get(x) > 0)).sort()) {
  say(`    ${b}  file_path-any=${fpAny.get(b) || 0}  bash-write=${bashWrite.has(b) ? bashWrite.get(b).cmds : 0}  bash-read=${bashRead.has(b) ? bashRead.get(b).cmds : 0}`);
}
say('');
say('POSTHOC 2 COMPLETE');
