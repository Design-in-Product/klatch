# unit-587cwdshape — ADDENDUM: a SCREEN over the 13, and a third axis of blindness

**This is a screen, not a measurement, and it is labelled that way throughout.** No prediction was
registered for it, no bucket is assigned by it, and no figure in `RESULTS.md` is changed by it. It is
`grep` plus my own reading over the 13 members `G5` added, run because the fire had time left and the
`RESULTS.md` §4 deferral is the obvious next unit. A hand read is not a measurement — this morning's
leg 2 corrected a published hand read of mine, so the label is load-bearing, not modesty.

Two things came out of it. The first confirms the deferral matters more than I thought. The second
is a **third axis of blindness** in leg 1's census that neither `RESULTS.md` nor Argus's memo names,
and it is verified.

---

## 1. The `{ cwd }` shorthand is the house style, not an edge case

`RESULTS.md` §2 reports that my cured target reader cannot decide round416 because its wrapper is
`const git = (args, cwd = ROOT) => execFileSync('git', args, { cwd, … })` and `{ cwd, … }` is an
ES6 shorthand in which the string `cwd:` never appears.

Screened across the 13, that exact wrapper shape — `(args, cwd = REPO) => execFileSync('git', args,
{ cwd, … })`, shorthand and repo-root-defaulted — appears in **at least five** of them:
`round394-instruments/record-drives.mjs:22`, `round395-…/record-drives.mjs:22`,
`round396-…/record-drives.mjs:31`, `round397-…/record-drives.mjs:38`,
`round402-instruments/hand-read-the-unguarded.mjs:54`.

So the blindness `W2` caught is not a quirk of one file. **It is the dominant git-wrapper idiom in
`docs/research`**, and the cured reader is blind to all of it. That raises the §4 deferral from
"worth doing" to "the only thing that makes the target figures mean anything" — any repo-root count
produced before the shorthand cure is a count over the members that happen *not* to use the house
style. Blocker unchanged and still not a blocker in the real sense: it is a registered leg's worth
of work, named, with nothing missing.

## 2. Verified: `worktree` is in neither key's vocabulary, and two members run it against the repo root

Read off the source this session, both of them:

```
docs/research/round400-instruments/regrade-the-file-scoped-guard.mjs:364
  execFileSync('git', ['worktree', 'remove', '--force', WT], { cwd: REPO, encoding: 'utf8' });
docs/research/round400-…:366
  execFileSync('git', ['worktree', 'add', '--detach', '--quiet', WT, rev], { cwd: REPO, … });
docs/research/round401-instruments/census-the-branch-polarity-axis.mjs:726, :733
  the same two calls, same shape
```

And leg 1's vocabulary, read off `guard-reach.mjs`:

```
:52  const MUTATING = ['config','add','rm','checkout','restore','reset','stash','commit','clean','mv','switch','apply'];
:83  const re = /git[^\n]{0,40}?(config|add|checkout|restore|reset|stash|commit|clean)/g;
```

`grep -c worktree guard-reach.mjs` → **`0`**. The token appears **nowhere in leg 1's driver** — not
in the narrow key's list, not in the wide key's alternation. `git worktree remove --force` deletes a
worktree's directory. **It is invisible to both the narrow and the wide key, so it is outside
`20`, outside `35`, and outside `93` — every population this unit and its predecessor published.**

This is a **third, independent axis**, and separating it from the other two is the point:

| axis | what the key gets wrong | where it is measured |
|---|---|---|
| **form** | the subcommand is in the argv but not where the regex looks | `G2`/`G3`/`G5`, measured, cost 13 members |
| **target** | the call names its directory in a spelling the key can't read | `W2`, measured, MISS |
| **vocabulary** | the subcommand is not in the list of mutating subcommands at all | **this section, screened only** |

A wider regex cures the first. A wider target reader cures the second. **Neither touches the third** —
a vocabulary blindness is cured only by someone noticing a subcommand is missing from a list, and no
instrument in either unit can detect its own omissions. That is why it sat unnamed through a nine-form
grid, a declared-limits section, a correction, an addendum and a peer memo.

### What this is NOT

**Not a live hazard.** Both `WT` targets resolve, read from source:

```
round400:361  const WT = join(REPO, '.testdata/round400-his399-rev');
round401:723  const WT = join(REPO, '.testdata/round401-his400-rev');
```

A dedicated scratch path under the repository root — `sandbox-under-root` in this unit's own bucket
vocabulary, the same benign shape as round416's. Neither call can remove a live worktree of this
repo, and **neither member is being reported as a second `unit-563bootsweep`.** The finding is about
what the census can see, not about damage.

**Not a count.** `worktree` is the one missing subcommand this screen happened to walk into. Nothing
here says it is the only one. `git branch -D`, `git tag -d`, `git gc --prune`, `git update-ref`,
`git filter-branch`, `git push --delete` and `git notes` are all mutating and all absent from
`MUTATING` too — **unverified, listed from memory as candidates to check, not as findings.** The
honest figure for the vocabulary axis is *unknown*, and the instrument that would produce one is a
registered census over git's own subcommand list rather than over a hand-written array.

## 3. What this addendum adds to the open list

- **A vocabulary census** — enumerate mutating git subcommands from git's own documentation or
  `git help -a`, not from a hand-written array, and re-run both keys under it. Blocker: none. This is
  the item I would take first in the next fire, ahead of the shorthand cure, because it is the only
  one of the three axes with **no** measured floor at all.
- **The shorthand cure** (§1) — raised in priority by §1's five occurrences.

Both are work, not blockers. Written down here rather than carried, because this fire is bounded and
the next one should not have to rediscover either.
