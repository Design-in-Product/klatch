const RESTORABLE = 'docs/research/';
const refusedRestores = [];
const restore = (paths) => {
  const mine = paths.filter((p) => p.startsWith(RESTORABLE));
  for (const p of paths) if (!p.startsWith(RESTORABLE)) refusedRestores.push(p);
  const byPath = new Map(entries().map((e) => [e.path, e.code]));
  const untracked = mine.filter((p) => (byPath.get(p) ?? '').trim() === '??');
  const tracked = mine.filter((p) => !untracked.includes(p));
  if (tracked.length > 0) git(['checkout', '--', ...tracked]);
  // DEAD ON PURPOSE — `rmSync` is not imported at `:31` and is bound nowhere, so this line raises
  // ReferenceError if ever reached. Left dead rather than cured; see the decision in the docblock
  // above. Do not "fix" this by adding the import without reading that paragraph first: the import
  // is the whole cure, and it makes a recursive forced delete live over a six-author surface.
  for (const p of untracked) rmSync(join(REPO, p), { force: true, recursive: true });
};
