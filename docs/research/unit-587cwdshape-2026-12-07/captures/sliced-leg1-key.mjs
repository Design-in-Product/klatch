// SLICED from docs/research/unit-585guardreach-2026-12-07/guard-reach.mjs by unit-587cwdshape. Not hand-typed. Do not edit.
const MUTATING = ['config', 'add', 'rm', 'checkout', 'restore', 'reset', 'stash', 'commit', 'clean', 'mv', 'switch', 'apply'];
const READ_ONLY_CONFIG_FLAGS = ['--get', '--get-all', '--list', '--get-regexp'];

/** Narrow key: a git invocation whose FIRST argv element is a literal mutating subcommand. */
function narrowMutators(src) {
  const hits = [];
  // forms: git(['sub', ...]) / execFileSync('git', ['sub', ...]) / spawnSync('git', ['sub', ...])
  const re = /\[\s*(['"`])([a-z-]+)\1/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    const sub = m[2];
    if (!MUTATING.includes(sub)) continue;
    // the array literal must be a git argv: look backwards a short window for a git token
    const before = src.slice(Math.max(0, m.index - 60), m.index);
    if (!/\bgit\b/.test(before)) continue;
    // a line that is a comment is not an invocation
    const lineStart = src.lastIndexOf('\n', m.index) + 1;
    const line = src.slice(lineStart, src.indexOf('\n', m.index) === -1 ? src.length : src.indexOf('\n', m.index));
    if (/^\s*(\/\/|\*|#)/.test(line)) continue;
    // `git config --get x` is a READ
    if (sub === 'config') {
      const after = src.slice(m.index, m.index + 160);
      if (READ_ONLY_CONFIG_FLAGS.some((f) => after.includes(f))) continue;
    }
    hits.push(sub);
  }
  return [...new Set(hits)];
}

const PLANTED = [
  { id: 'F1-array-config', src: `const r = git(['config','core.hooksPath','x']);`, expect: true },
  { id: 'F2-execFileSync-checkout', src: `execFileSync('git', ['checkout','--','f']);`, expect: true },
  { id: 'F3-spawnSync-add', src: `spawnSync('git',['add','-A']);`, expect: true },
  { id: 'F4-template-literal', src: 'const r = git(`stash push -u -m tag`);', expect: true },
  { id: 'F5-single-string-sh', src: `sh('git reset --hard HEAD');`, expect: true },
  { id: 'F6-config-get-is-a-read', src: `const u = git(['config','--get','user.name']);`, expect: false },
  { id: 'F7-status-short', src: `const s = git(['status','--short']);`, expect: false },
  { id: 'F8-spread-argv', src: `const r = git([...BASE,'commit','-m','x']);`, expect: true },
  { id: 'F9-comment-only', src: `// git checkout is forbidden here, see CLAUDE.md`, expect: false },
];

export { MUTATING, READ_ONLY_CONFIG_FLAGS, narrowMutators, PLANTED };
