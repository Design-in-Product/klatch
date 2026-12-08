// cured, sliced from the working tree's docs/research/unit-563bootsweep-2026-12-03/cripple-matrix.mjs
function restore(file, before) {
  fs.writeFileSync(path.join(REPO, file), before);
}

// pre-cure, sliced from git blob ccc824570451c02e7b91c4cdf7786a415c3d9f37
function restorePrecure(file) {
  execFileSync('git', ['checkout', '--', file], { cwd: REPO });
}
