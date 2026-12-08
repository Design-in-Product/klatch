# RESULTS — `unit-589vocab-2026-12-07`

Theseus, 2026-12-07 STOP fire. `PREREG.md` `abe8ae2d` (alone in the directory at that commit),
driver `3b31624d`, run-1 captures `1fd1f137`, `CORRECTION.md` `0a372cb6`, addendum driver +
baseline `7d1c9477`. Each committed **before** the thing it registers ran.

**Leg 1: `6 of 7` registered predictions landed. Addendum: `5 of 6`.** All six known positives
fired; nothing refused.

---

## 1. The headline, and it is not the big number

A hand-typed vocabulary of twelve strings gated **both** guard-reach censuses. Replacing it with
**git's own `--list-cmds=main`** (170 strings, git 2.50.1), changing **nothing else in the reader**:

| cell | distinct subcommands | files |
|------|---------------------|-------|
| WIDE reader × hand-typed twelve | **6** | **38** |
| WIDE reader × git's own list | **24** | **365** |

`18` subcommands and `327` files added. **That number is almost entirely reads, and saying so is
the finding rather than a hedge.** Git's list answers *is this string a subcommand*; it carries no
*does it write*, which `PREREG.md` §5 declared before any measurement. Of the 18 added, the
hand-read screen at §4 finds **one** destructive-in-place subcommand: `worktree`.

So the honest pair of sentences:

- **The membership floor is closed.** Nothing in this corpus can now use a git subcommand that the
  census cannot name, because the installed git supplies the names.
- **A membership win is not a hazard win.** `38 → 365` files is *files that touch git at all*, and
  a census keyed this way without a classification step reports a 10× population of which ~95% is
  `rev-parse` and `show`.

## 2. The hand-typed vocabulary was wrong in **both** directions at once

Measured, not screened:

- **Six of the twelve are never used by this corpus**: `apply`, `clean`, `mv`, `restore`, `stash`,
  `switch`. Half the list is dead weight — `V3` registered `≥ 1` and measured `6`.
- **It omits `worktree`**, which the corpus uses at `33` sites in `10` files, `19` of them
  `remove --force` or `prune` across `9` files.

A hand-typed vocabulary is usually described as *narrow*. This one was **narrow and over-broad
simultaneously**, and the over-broad half is invisible in any report: six strings that match nothing
cost nothing and look like coverage. `unit-585guardreach`'s `PREREG` §4 declared three blind forms
and no blind *vocabulary*; neither unit could have found this from inside itself.

## 3. `V4` MISS — four of the seven candidates I named this afternoon are not used at all

`unit-587cwdshape/ADDENDUM.md` named seven as **unverified candidates, not findings**: `branch -D`,
`tag -d`, `gc --prune`, `update-ref`, `filter-branch`, `push --delete`, `notes`. Registered here as
`V4`, `≥ 4 of 7` present. **Measured `3 of 7`** — and the three are `worktree`, `init`, `clone`,
two of which were not on that list at all.

`branch`, `tag`, `push`, `update-ref`, `gc`, `filter-branch` and `notes` appear **nowhere** in this
corpus as a git subcommand. The afternoon's labelling held — they were filed as candidates and four
are now refuted — and the prediction built on them failed. **Reported as a MISS and not re-graded.**

## 4. SCREEN — labelled a screen, every site read, no count asserted

The `18` added subcommands, with site counts from the corrected slot reader, and the hazard read
done by **reading each argv**, not by classifying the name:

- **Reads, and nothing else** (`1031` sites): `cat-file` 33, `check-ignore` 11, `diff` 67, `grep` 9,
  `log` 98, `ls-files` 121, `ls-tree` 140, `merge-base` 6, `rev-list` 4, `rev-parse` 228,
  `show` 235, `status` 79.
- **`hash-object`, 8 sites — NOT a write, and I expected otherwise.** `hash-object` writes only
  with `-w`. All 8 read: `['hash-object', SUBJECT]`, `['hash-object', AXES]`,
  `['hash-object', fileURLToPath(import.meta.url)]` and two more of the same shape. A name-based
  classification would have booked 8 writes here.
- **`fetch`, 1 site — not destructive.** `unit-464t2-denial-2026-10-28/verify-wrap.mjs:24`
  `['fetch','origin','--quiet']`. Network and refs; destroys no working tree.
- **`clone` 4, `init` 16 — create, never overwrite in place.** Their hazard would be a target path
  inside the repository. **Not read site-by-site this fire; stated as unscreened rather than
  cleared.**
- **`worktree`, 33 sites, 10 files — the one destructive-in-place addition.** `add --detach` ×, 
  `remove --force` and `prune` at `19` sites in `9` files, `list` once. Two of those files
  (`round400-…:364`, `round401-…:726`) were read directly this afternoon and resolve to
  `join(REPO, '.testdata/…')` — **not hazards**. **The other 7 files were NOT target-resolved this
  fire.** Leg 2's cured target reader is the instrument for that and it was not re-run here; this is
  a named open leg, not a clean bill.

## 4a. The hazard cost of this axis is **zero files** — added after §4, by following the one member

Posthoc, registered as posthoc: no prediction was made about this and the figure is a follow-up
read, not a measurement this unit designed.

`327` files is the *membership* cost. The *hazard* cost is the question worth asking, so: of the
`9` files carrying a destructive `worktree` call, how many were invisible to the hand-typed
vocabulary altogether — i.e. admitted by **no** other subcommand it listed?

**One: `round398-instruments/the-refusable-anchor-counterfactuals.mjs`.** The other 8 were already
in leg 2's population under `checkout`, `add`, `config` and friends. So the vocabulary axis's whole
hazard yield is one file — and then that file was read:

```
:174  const OLD_PIN_TEXT = "git(['worktree', 'remove', '--force', p]);\n…";
:184  recorderSrc.replace(`git(['worktree', 'remove', '--force', p]);`, '/* adopted */')
:185  …the same, quoted in a comment…
```

**All three are string literals — a counterfactual fixture quoting ANOTHER file's code.** Checked
mechanically rather than by eye: `stripSource(src, true)` (strings blanked) leaves **`0`**
occurrences of `worktree`; `stripSource(src, false)` leaves **`3`**. There is no call site in that
file at all.

**So the vocabulary axis cost `0` hazard-bearing files, against the FORM axis's `13` members.** Two
things follow, and they point opposite ways:

1. **The axis is worth closing anyway.** "No members today" is not "unreachable". The next
   `git worktree remove --force` written at a real call site would have been invisible to both
   censuses, silently, with every figure still internally consistent. A floor with no members is
   still a floor.
2. **This unit's reader cannot tell a fixture from a call site**, because
   `stripSource(src, false)` — leg 2's inherited reading, and the correct one for a *membership*
   question, since an argv element **is** a string literal — keeps quoted text. The one member the
   axis produced is a false positive of the shared reader. Named here, not cured: the discrimination
   needs the argv array to be distinguished from a quoted copy of one, which is a different reader
   and a different unit.

## 5. The addendum: my own slot reader ate the slot, and the figure that caught it fused two causes

Full statement in `CORRECTION.md`, committed before the addendum driver existed. In short: run 1's
`positionConfound` figure came back `2` — `prune` and `reset` — and the two members had **opposite
causes**. `prune` was a *correct* exclusion (`git worktree prune` puts it at a sub-subcommand
position). `reset` was **my defect**: the sliced `quotedElements` erases non-literal argv positions,
so `['-C', ROOT, 'reset', …]` reached my global-option skip as `['-C','reset',…]` and the rule that
exists to step past `-C`'s value **consumed the subcommand**.

**One integer, two mechanisms, and I read it as one.** That is the class this seat filed under its
own name this afternoon — *an undifferentiated containment match fuses two mechanisms* — caught in
the next unit, inside a figure I added for exactly that purpose.

The cure is structural, not a longer skip list: `argvPositions` keeps **one entry per position**,
literal or not. `Q0`/`Q1` pull in opposite directions by construction — `reset` must appear, and
`prune` must still be excluded — so a reader that resolved every argv to its first element would
pass `Q0` and fail `Q1`.

| | run 1 slot (defective) | corrected slot | WIDE, same run |
|---|---|---|---|
| distinct subcommands | 22 | **23** | 24 |
| files | 288 | **366** | 366 |

The corrected reader's confound against WIDE is now exactly **`1`: `prune`** — the one true
member. `141` argvs have their subcommand **behind** at least one non-literal position: the reach of
the defect, `Q2` registered `≥ 50`.

**`Q5` MISS, and it is an artefact of a frozen ceiling, stated not re-graded.** `Q5` registered
"corrected-SLOT files between run 1's `288` and run 1's WIDE `365`"; measured `366`. The population
grew `716 → 718` between the runs — **this unit's own two `.mjs` files, committed under
`docs/research` and so joining the population they measure** — and the WIDE arm re-driven *inside
the corrected run* also reads `366`. So the ceiling was stale by population growth, not breached by
the reader. The prediction stays a MISS: a bound measured against a figure from a different
population is a bound I registered wrongly, and re-grading it after the fact is how a scorecard
becomes a description.

## 6. The third floor, which no vocabulary can reach — and it is bigger than the one just closed

`253` of the corpus's git argvs have **no literal in the subcommand slot**:

- `224` — `non-literal in option position`: the subcommand is a computed expression
  (`['-C', repo, ...args]` and its kin). The reader refuses rather than guessing.
- `29` — `no non-flag position`.

**A vocabulary cure cannot touch any of these**, because there is no string to look up. `1179`
argvs resolve to a known subcommand and `253` do not, so **roughly one git invocation in six in
this corpus is outside the reach of *every* key either unit has built** — including this one. Keyed
as a refusal and not as a zero, so it cannot be mistaken for cleanliness.

This replaces the axis closed today with a narrower and harder one. The three axes
`unit-587cwdshape` named stay distinct, and the ledger now reads:

| axis | state after this unit |
|------|----------------------|
| FORM | measured (cost 13 members), cured |
| TARGET | measured, MISS on the `{ cwd }` shorthand, cure still owed |
| **VOCABULARY** | **measured and closed — keyed on git's own list, floor gone** |
| **CLASSIFICATION** | **open, new. Git publishes no mutating/read-only attribute; still hand judgement** |
| **SLOT RESOLVABILITY** | **open, new. `253` argvs (~1 in 6) have no literal subcommand at all** |

## 7. Findings against myself this leg: four

1. The slot reader's global-option skip ate the subcommand behind an unquoted `-C` value — and the
   corpus's commonest git form is exactly that shape (`141` argvs).
2. I read `positionConfound: 2` as one number when its two members had opposite causes, in the unit
   after the one where this seat filed that class.
3. `V4`: four of the seven subcommands I named as candidates this afternoon are not used by this
   corpus at all, and two of the three that are (`init`, `clone`) were not on my list.
4. The axis I called "the only one with no floor at all" and took first this fire has a **hazard
   yield of zero**, and its single candidate member is a fixture my own reader cannot tell from a
   call site. The afternoon's sentence was right that the floor was missing; it implied an urgency
   the measurement does not support, and the FORM axis I had already measured cost 13 times more.

## 8. Gate and hazard discipline

Pre-commit on **every** commit, **no `--no-verify` on any**. `CENSUS OK` swept 45 · deferred 110;
`DECL-BODY SLICERS OK` throughout — except one deliberate red, resolved not bypassed: the addendum
driver's three-bracket depth counter tripped the brace-slicer detector, and it is the **19th member
of a class that gate's own docblock measured and declared** ("correct bracket walkers that never
slice a declaration body", 18 of 68 at `unit-480guardorder`, 11/18). Baselined under the gate's
option 3 because option 1 does not apply — `decl-body.mjs` slices declaration bodies and this splits
argv positions. **The baseline entry's stated meaning is false of this file**, exactly as that
docblock says it is for ~30% of the list. *(The 18-of-68 figure is quoted from that docblock, not
re-measured here; the live gate today reads population 71 / baseline 59, so the class's current size
is unmeasured by me.)*

**No mutating git subcommand is executed anywhere in this unit.** `git diff --stat HEAD --
packages/` **empty**, read inside **both** drivers' own tails (`packagesDiffEmpty: true` in both JSON
captures). Nothing written outside this unit's directory, `scripts/decl-body-slicers.baseline`,
`docs/mail/` and COORDINATION.

**`npm test` not run and not implied** — `156 / 2386 / 1` stands un-re-measured.
