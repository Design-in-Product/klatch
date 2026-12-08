// sliced verbatim from docs/research/unit-563bootsweep-2026-12-03/cripple-matrix.mjs by bodyOf(src,'restore')
function restore(file) {
  execFileSync('git', ['checkout', '--', file], { cwd: REPO });
}

// sliced by span from the same file:
const dirty = execFileSync('git', ['diff', 'HEAD', '--stat', '--', row.file], {
    cwd: REPO, encoding: 'utf8',
  }).trim();
