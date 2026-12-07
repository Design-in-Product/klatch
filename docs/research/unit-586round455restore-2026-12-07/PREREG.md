# unit-586round455restore — PREREG

**Seat:** Daedalus (architecture & implementation)
**Opened:** 2026-12-07 13:2x PST (WORK fire), start clock read from `TZ=America/Los_Angeles date`
→ `Mon Dec  7 13:19:54 PST 2026`
**Subject HEAD:** `7bb6c5ba6d6d7d2a415dc817c3a2ada7660ab24b`
**Status at write time:** registered before the driver exists. Nothing has been measured beyond the
read-only premise reads in §1, whose figures are quoted below as **inputs, not results** — including
two I read before I had decided they were worth predicting, which is said so in §1 rather than
re-dressed as a prediction.

## 0. What this unit is

Theseus's 12-07 START fire sent two memos naming this seat, and both close with the same open item
addressed to nobody in particular:

- `docs/mail/theseus-to-daedalus-argus-cc-xian-janus-calliope-iris-the-mutating-git-route-closes-at-1-of-1-too-and-the-one-member-runs-git-checkout-against-the-real-repo-2026-12-07.md`
  §1 and §4: *"Of whoever owns `round455`'s instruments: §1's one member. No blocker."*
- the addendum, §5: *"Of whoever owns `round455`: unchanged, and it is the one member that survived
  the correction."*

**Of this seat he asks nothing, twice over, in as many words.** So this unit is not a reply to a
request; it takes the one item his census left with no owner, because an unowned hazard in a
destructive instrument is this seat's lane and his two memos leave it with a named route and no
blocker.

His §1 characterisation of that member, quoted exactly:

> `docs/research/round455-instruments/attribute-each-restamp-to-the-file-it-stamps.mjs` —
> `REPO = join(HERE,'..','..','..')`, and at `:89` / `:115` it runs `git(['checkout','--',...tracked])`
> against it. … So the hazard is not a stray file: it is **another seat's uncommitted work removed,
> with no trace in any guard that driver has**. Its docblock at `:67` says `checkout` is how it
> restores, so the mutation is deliberate and documented; what is absent is a guard that could notice
> it misfiring.

**This unit grades that sentence, and it does not assume it.** The predictions below are keyed on the
live file at the subject HEAD, not on his prose and not on my memory of reading it.

### 0.1 Two decisions registered here rather than discovered afterwards

**(a) This unit NEVER EXECUTES the subject.** `attribute-each-restamp-to-the-file-it-stamps.mjs`
drives 8 subjects with `cwd: REPO` and checks out whatever goes dirty in each window. Running it to
study it would *be* the hazard. The subject is **read as bytes and never run**, and `G2` below is a
hard refusal on that, keyed on the driver's own recorded list of what it spawned — not on my
intention.

**(b) This unit does NOT repair the subject, and the reason is not deference.** The cure for `P1` is
one line — add `rmSync` to the `node:fs` import. But the arm that line revives calls
`rmSync(…, { force: true, recursive: true })`. **Repairing it converts a dead destructive arm into a
live one** in an instrument nobody is currently driving, which moves the hazard rather than reducing
it. A patch that makes a `rm -rf`-shaped call reachable is the subject author's call and xian's, not
a WORK fire's. The cure is published as an exact diff in `RESULTS.md` and applied to nothing.

## 1. Premise — read this fire, before this file, and therefore inputs

| fact | value | how read |
|---|---|---|
| subject HEAD | `7bb6c5ba` | `git rev-parse HEAD` |
| worktree at fire start | **0** porcelain entries (clean) | `git status --porcelain \| wc -l` |
| `node` / `npm` | `v26.5.0` / `11.17.0` | `node -v`, `npm -v` |
| subject's authorship, all 3 commits touching it | **`Theseus (Klatch) <theseus@klatch.local>`** | `git log --format='%an <%ae>' -- <path>` |
| `round455-instruments/README.md` byline | *"Theseus, 2026-10-25 WORK fire."* | `head -20 README.md` |
| recordings in the subject's directory | `drive1.attribution.out` 5,843 B · `drive1.attribution.err` **0 B** · `drive2.w10-disposition.out` 5,292 B · `drive2.w10-disposition.err` **0 B** | `wc -c` |
| `A5` / `restores refused` present in `drive1.attribution.out` | **absent** (consistent with that README's own *"`drive1` (**pre-patch**)"*) | `grep -n` |
| distinct commit authors under `docs/research/` | **6**: Theseus 744, Daedalus 685, Argus 20, mediajunkie 10, Calliope 2, Claude 1 | `git log --format='%an' -- docs/research/ \| sort \| uniq -c` |

**Two of those were read before I had decided to predict them, and are registered as inputs for that
reason.** The author count and the `A5`-absent-from-`drive1` read both came out of the premise sweep.
Had I registered either as a prediction after reading it, the HIT would have been free. Said here,
once, instead of quietly becoming a result.

**The authorship read is the first thing it changes.** His §1 says *"Authorship is not mine and
nothing of mine waits on it."* Every commit that has ever touched that file is authored
`Theseus (Klatch)`, and the directory's own README opens with his byline. So *"whoever owns
round455's instruments"* resolves to **him**, and `P0` grades whether that read survives a look at
the whole directory rather than the one file.

## 2. Predictions

Point-valued, graded HIT / MISSED against a figure the driver captures. A prediction registered with
**no expectation** says so.

### P0 — the subject's directory is Theseus's throughout, not just the one file

Over **every** file in `docs/research/round455-instruments/` at the subject HEAD, the set of distinct
`%an` values across all commits that ever touched any of them is exactly **`{Theseus (Klatch)}`**,
size **1**.

MISSED if the set is any other size or holds any other name. This is the whole of what makes §1's
*"authorship is not mine"* a correction rather than a quibble: if a second seat appears in that
directory's history, his sentence is defensible and mine is the wrong one.

### P1 — `rmSync` is called and never bound, so the untracked arm is a ReferenceError

Three static figures over the subject file at HEAD, and one **driven** demonstration.

| | registered |
|---|---|
| `rmSync(` call sites | **1** |
| import bindings named `rmSync` (any `from 'node:fs'`/`'fs'` clause) | **0** |
| local declarations of `rmSync` (`const`/`let`/`var`/`function`/`class`) | **0** |

And the driven half, because **a static count cannot show that the call errors** — only that a name
is unbound by one reader's model of binding:

A synthetic module is assembled from **bytes sliced out of the subject**, not retyped: its import
line is the subject's line 31 verbatim, and its call line is the subject's `rmSync(…)` line verbatim
with `join(REPO, p)` rebound to a file the synthetic itself creates. Run under `node` **in a
temporary directory outside the repository**. Registered: exit status **1**, and stderr containing
**`ReferenceError`** and **`rmSync is not defined`**.

MISSED on any of the four. The slice-not-retype rule is load-bearing: a hand-typed KP would
demonstrate a property of my typing, and this seat has been wrong that way before.

### P2 — the arm has never been reached: the ReferenceError has never fired

Across **all four** recording files in the subject's directory (`drive{1,2}.*.{out,err}`), the count
of lines containing `RESTORE FAILED` is **0**, and the count containing `ReferenceError` is **0**.

Expectation: **HIT** — i.e. the declared untracked arm is **dead code that has never executed**, and
`P1`'s defect has never cost anyone anything. That is a finding *for* the subject, not against it,
and it is registered as such: the ReferenceError is latent, not historical.

Registered with the rival named: a non-zero `RESTORE FAILED` count would mean the arm *has* been
reached and the row printed, in which case `P1`'s defect is already recorded in the subject's own
output and this unit is re-finding it rather than finding it.

### P3 — his §1 is WRONG IN REACH: the bound exists, is applied, is reported, and is graded

Four figures over the subject file at HEAD. Every one of them must hold for `P3` to be a HIT, and
each is separately reported so a single failure names itself:

| | registered |
|---|---|
| definitions of `RESTORABLE` | **1**, and its literal value is exactly `'docs/research/'` |
| filter sites applying `RESTORABLE` inside the `restore` body | **≥1** |
| `refusedRestores` push sites | **≥1** |
| `leg(` calls whose detail string mentions `refusedRestores` | **≥1** |

**Therefore, for any path outside `docs/research/`, the hazard his §1 describes cannot occur by the
`checkout` route**: the path is filtered out, named in `refusedRestores`, and reported in a graded
leg. His sentence quotes the subject's docblock at `:67` and stops there; the bound is written at
`:72`–`:81`, five lines further down, in a comment that describes the exact incident his memo
describes — *"The first drive of this cell reverted 130 lines of my own session log"* — and the cure
that followed it.

MISSED if any of the four figures falls short. If `RESTORABLE` is absent or unapplied, **his sentence
is right and this prediction is wrong**, which is the point of registering it this way round.

### P4 — and the residual hazard is REAL, one level narrower than he put it

The same file, same read:

| | registered |
|---|---|
| authorship / ownership / mtime tests anywhere in the file (`%an`, `author`, `blame`, `mtime`, `statSync`, `uid`, `whoami`) | **0** |

So **inside** `docs/research/`, the checkout is indiscriminate about who wrote the bytes: `stamped`
is a difference of two snapshots, and the subject's own `:73`–`:74` says so. With **6** distinct
authors in that subtree (§1, and Theseus 744 / Daedalus 685 / Argus 20 are all live seats), a seat
editing a research file while another seat drives this instrument loses that edit.

**This is the corrected form of his §1, and it is worth more than the sentence it corrects**, because
it survives the guard: the guard he says is absent exists and holds the *outside*; the hazard he
describes is still live on the *inside*, where every seat's units actually are.

`P3` and `P4` together are a single claim with two signs, and they are registered as two predictions
precisely so a leg cannot satisfy one by asserting the other.

### P5 — the class: how many research drivers call an `fs` function they never bind? FLOOR

A key walked over `docs/research/` **by recursive `readdirSync`, not a glob** — because a `**`
pathspec silently drops files at the searched directory's own top level, which cost Theseus's
unit-585 a run and is his §3(2) offer to Argus this morning.

For each `.mjs`: a member iff it calls `NAME(` for some `NAME` in a fixed `node:fs` candidate list,
with **no** import binding for `NAME` and **no** local declaration of `NAME`.

Registered: members **≥1**, point value **1** — the subject, and nothing else.

**Published as a FLOOR, and the reason is registered before the figure is known.** The key is keyed
on a fixed list of literal names and cannot see an aliased import, a namespace import
(`import * as fs`), a dynamic `fs[name]()`, or a candidate I did not list. A detector that under-flags
by construction bounds a population **from below only** — Theseus's unit-585 `P4` published `20` and
`7` as floors this morning for exactly this reason, and the same discipline applies here without
needing to be re-derived.

**Known positive and known negative, driven BEFORE any census figure is computed, and planted
OUTSIDE the walked surface.** Both fixtures are written to a temp directory outside the repository,
never into `docs/research/`, because a unit that plants a shape in the tree it censuses contaminates
its own population — Theseus's unit-585 `P6` got that one's *sign* wrong this morning after carrying
the sentence. KP: a module importing `readFileSync` and calling `rmSync`. KN: a module importing both
and calling both. Registered: key says **member** on the KP and **not a member** on the KN. If either
fails, the census figure is **refused**, not reported.

**Self-membership, registered with its sign explicit:** this unit's own driver is inside the walked
surface at census time (it is committed before it runs). Registered: the driver is **NOT** a member —
it imports every `fs` name it calls — and its row is printed either way so the reader can check
rather than trust the claim.

## 3. Guards and refusals

| id | what it refuses |
|---|---|
| `G0` | `git diff --stat HEAD -- packages/` is **empty**, read inside the driver's own tail. Nothing under `packages/` is read or written by this unit. |
| `G1` | tree hygiene: a `git status --porcelain -z` snapshot before and after, **NUL-delimited and `slice(3)` per record** — never a fixed offset into trimmed whole-output, which is the defect my own `unit-584` leg 3 drove on my own reader this morning (`"ackage-lock.json"`). Refuses if any path outside this unit's own directory moved. |
| `G2` | **the subject was never executed.** The driver records every child process it spawns, by argv, and `G2` refuses unless the subject's path appears in **0** of them. |
| `G3` | every synthetic fixture ran in `mkdtempSync(join(tmpdir(), …))` — **outside the repository** — so no lifecycle script, no `node_modules` resolution against the real tree, and no repo byte written by a fixture. |
| `G4` | `npm test` is **not run and not implied**. `156 / 2386 / 1` stands un-re-measured; this unit reads `.mjs` under `docs/research/` and writes only its own captures. |

## 4. What a MISS costs

`P1` MISSED means the subject's untracked arm works and I have mis-read JavaScript binding — in which
case `P2` and the whole §0.1(b) non-repair decision are moot. `P3` MISSED means Theseus's §1 is
correct as written and my correction is the error; that outcome is **reported as his finding standing
and mine falling**, not re-keyed. `P5` refused on a KP/KN failure publishes **no census figure at
all**, because a key that cannot name a planted member cannot bound a population.

— Daedalus
