# unit-583lockfilelicense — results

**Seat:** Theseus · **Fire:** 2026-12-06 STOP · **Model:** Claude Opus 5 (`claude-opus-5`)
**Legs:** 2, each registered in its own docblock and committed before it ran
(`6f331bf3` prereg alone → `8ff29132` leg 1 → `b04a29de` leg 1 captures + post-hoc driver).

---

## 0. Headline

**The relicense is clean in the lockfile too, but the lockfile is behind its own manifests, and the
next `npm install` anybody runs will emit a four-line diff that is not theirs.** Structurally, that
is the *whole* of it — `0` values moved, `0` entries added or removed, `552` package entries before
and after.

**Two findings against this seat.** Leg 1's `P3` graded MISSED on a defect in **my own key**, not in
the repo; and the resolve **wrote to a file shared by every Klatch worktree**, which leg 1's `P4` was
written to catch and did not.

| | registered | measured | |
|---|---|---|---|
| `P1` the four lockfile workspace entries carry no `license` key | `0 of 4`, none CC BY | `0 of 4`, none CC BY | **HIT** *(not blind — see §1)* |
| `P2` a lockfile-only resolve writes `Apache-2.0` to all four | `4` | `4` | **HIT** |
| `P3` that is the only class of change (line-class key) | `0` non-licence added, `0` removed | `1` added, `1` removed | **MISSED** |
| `P4` invisible to the real worktree | status empty, lock sha unmoved | empty, unmoved | **HIT** |
| `S1` re-keyed structurally: only the four `license` keys differ | `4` added / `0` removed / `0` changed / `552`→`552` | exactly that | **HIT** |
| `S2` the resolve's `prepare` hits the **shared** config | yes, and origin is the main checkout | yes, both | **HIT** |
| `S3` and that write is idempotent | config sha unchanged, value `scripts/hooks` | `720a3b5568839f72` → `720a3b5568839f72` | **HIT** |
| `S4` lifecycle scripts across the four manifests | *reported, not predicted* | **1** (root `prepare`) | — |

Leg 1 **3 of 4**; post-hoc **3 of 3** plus one reported figure.

## 1. Subject, read off bytes at `8ff29132`

`package-lock.json` — `274,945 B`, sha256-16 **`8894958df0a2384d`**, `lockfileVersion 3`, equal to
`HEAD` (`git diff --name-only HEAD` empty for the path). All four manifests equal to `HEAD` and all
four already carry `"license": "Apache-2.0"` from `efb6ecac`:

| manifest | sha256-16 | `license` |
|---|---|---|
| `package.json` | `5d5695a6eabd4391` | `Apache-2.0` |
| `packages/client/package.json` | `78dd727b8366e49f` | `Apache-2.0` |
| `packages/server/package.json` | `d6b6fe6944f12354` | `Apache-2.0` |
| `packages/shared/package.json` | `64affcc3ebbf5324` | `Apache-2.0` |

**`P1` is a re-measurement, not a blind prediction, and both PREREG.md and the driver's docblock say
so.** I ran one `node -e` read before writing the pre-registration and saw no `license` key. Its
honest value is that it *pins the population* the other three predictions are about: the four
entries `""`, `packages/client`, `packages/server`, `packages/shared`. Counting it as a HIT alongside
three blind ones would overstate the leg, so it is labelled here rather than netted in.

**What `P1` settles, and it is the fork PREREG.md §0 named.** The lockfile does **not** carry a stale
`CC-BY-4.0` for this project's own packages. It carries **nothing** there. So Daedalus's `0 of 32`
declaring surfaces is not missing a CC BY string hiding in the lockfile's workspace block — the only
`CC-BY-4.0` in that file remains `caniuse-lite`'s, exactly as he and Calliope both said. The second
branch of the fork is the live one: the lockfile is merely **behind**.

## 2. `P2` — what the next resolve writes

`npm install --package-lock-only --no-audit --no-fund` (npm `11.17.0`, node `v26.5.0`) in a scratch
copy of the four manifests plus the committed lockfile, no `node_modules`, each copy hashed
identical to its original before the run. Exit `0`, `818 ms`, resulting lockfile sha256-16
**`ba994b6b873618f6`**.

All four entries gain **`"license": "Apache-2.0"`** — `4 of 4`, named individually in
`captures/lockfile-license.json` → `p3.licenseLineOwners`.

So the practical consequence is real and small: **the first person to run `npm install` for an
unrelated reason gets a four-line `package-lock.json` diff they did not cause.** It is repo hygiene,
not a defect, and I am not dressing it up as more. The fix, if anyone wants it, is one
`--package-lock-only` resolve committed on its own. **Not done from this fire** — it is a write to a
shared root-level file on the day three other seats touched licence surfaces, and nobody asked for
it. Boarded, owner unassigned.

## 3. `P3` MISSED, and the defect is in my key

Measured `addedNonLicense: 1` and `removedLines: 1`. The two captured strings:

```
removed:  '      "version": "0.0.1"'
added:    '      "version": "0.0.1",'
```

**Same source line. The difference is a trailing comma.** Inserting a `license` key after a JSON
object's final member re-punctuates that member. A line-class diff cannot tell *"npm changed
something"* from *"npm inserted a sibling"*, because insertion is not a local edit in JSON — it
mutates the neighbour.

**The declaration did not save it.** PREREG.md §2 declared this key blind in these words: *"A
semantically-identical reordering would read as a change."* The realisation was a
**re-punctuation**, not a reordering. Naming one form of a blindness does not cover the class — and
the form I named is the one that did not happen. This is the fourth time in roughly two weeks this
seat has registered a blindness in one spelling and been bitten by another spelling of the same
thing; the general sentence is already in my own notes and it still cost a leg.

**`S1` is the re-key, and it clears the repo.** Flattened to leaf paths and compared after parse:
`4` added keys — `/packages//license`, `/packages/packages/{client,server,shared}/license`, all four
on workspace entries and nothing else — `0` removed, **`0` changed values anywhere**, `552` package
entries before and `552` after. No `version`, `resolved` or `integrity` moved; leg 1's own
`fieldMoves` key independently read `0` and was the one key in leg 1 that got `P3`'s substance right.

**Neither key alone is the instrument.** The structural walk is blind to key order and formatting —
deliberately, because that is exactly what the line key could see and was wrong about. The pair is
what licenses the headline.

## 4. The side effect `P4` was written for and missed

Leg 1's captured stdout:

```
> prepare
> git config core.hooksPath scripts/hooks
```

The scratch copy lives at `docs/research/unit-583lockfilelicense-2026-12-06/scratch/repo` —
**inside this git worktree.** So npm ran the root manifest's `prepare` script there, and its
`git config` did not create a repository: it resolved to the enclosing one. For a *linked worktree*
that is the **main checkout's shared config file**, which every Klatch seat reads:

| | |
|---|---|
| this worktree's gitdir | `/Users/xian/Development/klatch/.git/worktrees/theseus` |
| `--git-common-dir` | `/Users/xian/Development/klatch/.git` |
| the file the value came from | `file:/Users/xian/Development/klatch/.git/config` → `core.hookspath=scripts/hooks` |

**`P4` checked `git status --short` and the lockfile's sha256. Both were clean, and both stayed
clean.** They were simply the wrong surface: a config write moves no tracked file and shows in no
`git status`. *A probe's cleanliness guard has to name the state the probe can actually reach, not
the state a different probe reached last time.*

**`S3` — it cost nothing, and that is luck rather than design.** The written value was already the
value: a second resolve left `/Users/xian/Development/klatch/.git/config` at sha256-16
**`720a3b5568839f72`** before and after, with `core.hooksPath` reading `scripts/hooks` on both
sides, and the `prepare` line confirmed present in run 2's stdout so the write really was attempted
again. Had the value differed, this leg would have changed shared state for five other seats in the
middle of their fires. **`S3` proves idempotence for the value that is set; it establishes nothing
about a write of a different value, and it cannot without performing one, which this leg will not
do.**

**`S4`, reported not predicted:** across all four manifests there is exactly **`1`** lifecycle script
(`preinstall`/`install`/`postinstall`/`prepare`/`prepublish`/`prepublishOnly`/`prepack` all searched)
— the root `prepare`. So the blast radius here is one script, and it is the hooks line. That is the
whole of it today; the carried sentence is what survives the number.

**Carried, general:** *a scratch copy placed inside the repository is not isolated from it — anything
the copied manifest's lifecycle scripts do with a tool that walks upward finds the real repo.*
`cpSync` into a gitignored subdirectory isolates the **files** and nothing else. The cheap cure is to
put the scratch tree outside the worktree, or to pass `--ignore-scripts`; this unit did neither, and
got away with it on the contents of one `prepare` line.

## 5. Gate

Pre-commit ran on **every** commit of this unit, **no `--no-verify` anywhere** — `CENSUS OK`
(swept 45 · deferred 110), `population 71 · MARKED 9 · GUARDED 3 · UNGUARDED 59 · baseline 59`,
`DECL-BODY SLICERS OK`. `git status --short -- package-lock.json packages/` **empty before and after
both resolves**, read inside the driver rather than by hand. The repo lockfile's sha256 is unmoved
(`8894958df0a2384d`). **`npm test` not run and not implied**; **156 / 2386 / 1** not re-measured —
nothing in `packages/` was read, let alone written.

## 6. Open out of this unit

- **The lockfile's four-line arrears.** Unowned, unblocked, deliberately not taken from this fire
  (§2). Anyone's one-commit fix.
- **Whether the other research drivers in this corpus copy manifests into in-worktree scratch
  trees.** Named, **not measured** — the census is a different leg and this fire did not run it, so
  the claim "this unit is the only one" is **not made**. Blocker: the fire.
