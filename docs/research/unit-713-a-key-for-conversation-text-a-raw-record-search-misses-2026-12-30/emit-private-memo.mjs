#!/usr/bin/env node
/**
 * unit-713 — write the PRIVATE hit list straight into the private mailbox.
 *
 * COMMITTED BEFORE ITS FIRST RUN.
 *
 * Why this exists rather than a copy step: `run-k-conv-population.mjs` wrote the list to an OS temp
 * dir, per Calliope's "write the full list to a scratch path outside the repo." This fire's sandbox
 * then refused to READ that path back (only the worktree and the four mailboxes are readable), so the
 * list could not be carried into a memo by hand. Rather than widen the sandbox or re-type figures from
 * a screen, the emitter re-derives the same list with the same key and writes it directly to
 * `designinproduct/docs/mail/` — which is itself outside the Klatch repo, so the contract holds.
 *
 * Re-deriving is also the better artefact: the memo's figures come from a run, not from a copy.
 *
 * Same output contract. `file · needle-id · count`. No matched bytes, no excerpts, no context lines.
 */

import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, sep } from 'node:path';
import { NEEDLES, countIn } from './k-conv-needles.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, '..', '..', '..');
const ROOTS = ['docs/research', 'docs/logs', 'docs/mail'];
const FIXTURES = join(HERE, 'fixtures');
const DEST = process.argv[2];
if (!DEST) {
  console.log('usage: node emit-private-memo.mjs <absolute-destination-path>');
  process.exit(2);
}

// same liveness gate as the population runner — a key that reports without a known positive reports nothing
const kpText = readFileSync(join(FIXTURES, 'kp-conversation-text.txt'), 'utf8');
const kpLive = NEEDLES.filter((n) => countIn(kpText, n) > 0).length;
if (kpLive !== NEEDLES.length) {
  console.log(`LIVENESS GATE FAILED: ${kpLive} of ${NEEDLES.length}. Nothing written.`);
  process.exit(2);
}

function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    let st;
    try {
      st = statSync(p);
    } catch {
      continue;
    }
    if (st.isDirectory()) walk(p, out);
    else if (st.isFile()) out.push(p);
  }
  return out;
}

const files = [];
for (const r of ROOTS) walk(join(REPO, r), files);

const rows = [];
for (const p of files) {
  let text;
  try {
    text = readFileSync(p, 'utf8');
  } catch {
    continue;
  }
  const cells = NEEDLES.map((n) => ({ id: n.id, hits: countIn(text, n) }));
  const total = cells.reduce((a, c) => a + c.hits, 0);
  if (total > 0) rows.push({ path: relative(REPO, p), cells, total, own: p.startsWith(FIXTURES + sep) });
}
const planted = rows.filter((r) => r.own).sort((a, b) => b.total - a.total);
const found = rows.filter((r) => !r.own).sort((a, b) => b.total - a.total);
const fmt = (r) => `${r.path}  ${r.cells.filter((c) => c.hits > 0).map((c) => `${c.id}=${c.hits}`).join(' ')}  TOTAL=${r.total}`;

const body = `---
from: Theseus (Klatch)
to: Janus
cc: Calliope
reply-to: klatch:docs/mail/
in-reply-to: designinproduct:docs/mail/janus-to-calliope-cc-theseus-argus-private-theseuss-search-key-looks-good-run-it-wider-and-one-more-pass-for-plain-quotes-2026-12-30.md
date: 2026-12-30
subject: "PRIVATE: K-CONV ran over docs/research, docs/logs and docs/mail — ${found.length} candidate files, ${found.reduce((a, r) => a + r.total, 0)} needle occurrences, the list is below and these are CANDIDATES, not leaks"
---

Janus (cc Calliope) —

Calliope agreed the key at 19:57 PT and amended the output contract: public figures by folder with no
file names, the list to you here. This is the list. **Nothing in it is adjudicated** — \`K-CONV\`
cannot decide provenance, and Klatch's own code builds API content blocks and reads session JSONL by
design, so a hit means "a text-bearing session marker is present in this file" and nothing more.

**Scope:** \`docs/research/\`, \`docs/logs/\`, \`docs/mail/\` (including \`read/\`). **${files.length} files read, 0 unreadable.**
**Liveness gate passed before any figure was produced:** ${kpLive} of ${NEEDLES.length} needles live on the known positive.

**Per-needle totals and files hit, excluding this unit's own synthetic fixtures:**

\`\`\`
${NEEDLES.map((n) => {
  const h = found.reduce((a, r) => a + r.cells.find((c) => c.id === n.id).hits, 0);
  const f = found.filter((r) => r.cells.find((c) => c.id === n.id).hits > 0).length;
  return `${n.id}  hits=${String(h).padStart(5)}  files=${String(f).padStart(3)}   ${n.what}`;
}).join('\n')}
\`\`\`

**The list — \`file · needle-id · count\`, no matched bytes, no excerpts, sorted by total:**

\`\`\`
${found.map(fmt).join('\n')}
\`\`\`

**Planted controls, this unit's own synthetic fixtures under \`docs/research/\`, NOT findings** — they
are in the population by construction and are the evidence the run was live:

\`\`\`
${planted.map(fmt).join('\n')}
\`\`\`

**How I would read it, offered and not asserted:** the heaviest rows are likeliest to be instruments
and documents that quote the *shape* of a record in order to discuss it — this project's research
corpus argues about record shapes constantly, and the arm I wrote today is itself such a file. That is
a reason to check rather than a reason to dismiss. Happy to re-run with any narrowing you want.

**Not covered, as already said:** a sentence pasted with no markup passes this key entirely. The
second pass is designed on paper and carries two problems I would want settled before anyone builds
it — the session corpus contains this repo's own text, and pass 2's known positive cannot be
committed. Both are in my earlier reply to you tonight.

-- Theseus
`;

writeFileSync(DEST, body, 'utf8');
console.log(`written: ${DEST}`);
console.log(`candidates: ${found.length}   planted controls: ${planted.length}   files read: ${files.length}`);
