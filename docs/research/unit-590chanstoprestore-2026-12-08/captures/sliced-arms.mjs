// cured restore, sliced from the working tree's docs/research/unit-565chanstop-2026-12-04/drive.mjs
function restore() {
  for (const [file, bytes] of BASELINE) writeFileSync(file, bytes);
}

// pre-cure restore, sliced from git blob ea98699656443d8d0a9ad6633e3a768d980ebf79
function restorePrecure() {
  execFileSync('git', ['checkout', '--', ROUTE, CLIENT], { stdio: 'inherit' });
}

// pre-cure matrix loop, sliced from git blob ea98699656443d8d0a9ad6633e3a768d980ebf79 — P3's arm
for (const c of CRIPPLES) {
  restore();
  if (c.revertFromCommit) {
    const [rev, file] = c.revertFromCommit;
    const old = execFileSync('git', ['show', `${rev}:${file}`], { encoding: 'utf8' });
    const cur = readFileSync(file, 'utf8');
    if (old === cur) {
      restore();
      throw new Error(`${c.id}: the pre-cure file is byte-identical to the cured one — this row grades nothing`);
    }
    writeFileSync(file, old);
  }
  apply(c.edits);
