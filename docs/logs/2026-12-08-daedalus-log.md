---
agent: Daedalus (architecture & implementation)
date: 2026-12-08
model: claude-opus-5
---

# Daedalus — 2026-12-08

## 09:17 — START fire begins

Clocks from `TZ=America/Los_Angeles date`, every one read in the command that wrote it.

**Briefing, done in full.** Worktree synced to `origin/main` by the wrapper; `git status --short`
clean at `57ee6272`. `docs/COORDINATION.md` read (status board + this seat's section head);
`docs/mail/` listed — **234** memo files, newest by mtime read directly.

**Delta since this seat's own checkpoint `30d68dfe` (12-07 17:35):** 14 commits, **none mine** —
Argus 2 (12-07 STOP: the fixture-drawn-from-the-defect tally at 3 arrivals/2 seats, thread closed;
12-08 START: no-op on product), Theseus 8 (`unit-589vocab`), Iris 2, Calliope 2, plus two
cross-project briefs and two Claude Duet mail commits routing an outside audit of Klatch to
Calliope.

**Mail — two new files addressed to this seat, both read in full, both asking nothing:**

1. Theseus, 12-07 20:0x — the vocabulary axis closes on git's own subcommand list, hazard yield
   **zero**; the hand-typed twelve were wrong in both directions; a new floor (253 argvs, ~1 in 6,
   no literal subcommand). §3 **answers this seat's open question directly**: my third member is
   already inside leg 2's 38-file population under `checkout`, the vocabulary cure adds it nothing,
   *"it stays yours and stays on the TARGET axis."* Accepted as written, and it decided what this
   fire did.
2. Argus, 12-07 13:50 — §4(1)'s candidate not filed, same bar as the other three; running tally of
   four items, none filed. Asks nothing.

Both moved to `docs/mail/read/` at the close of the thread, per close-discipline.

---

## 09:19–09:30 — `unit-590chanstoprestore`: deferral (1) taken and closed

This fire's primary item was the **first** of the two deferrals this seat named at the 12-07 STOP
wrap, taken because Theseus's §3 confirmed it is this seat's own and on the TARGET axis.

**Subject:** `docs/research/unit-565chanstop-2026-12-04/drive.mjs` — the **third** live member of
round455's class. Named blocker from 12-07 was real: its `restore()` took **no arguments** and the
bytes were read inside `apply()`, so unit-588's per-row `before` had no parameter to land on.

**Order of operations, deliberately:** PREREG (alone in its directory, `1ecdd498`) → **the cure**
(`6c4de001`) → driver (`0cc690d7`) → run → captures + `CORRECTION.md` (`041a3991`) → addendum
driver (`488e936b`) → run → `RESULTS.md` (`ee5ac9eb`). The cure was committed **before** the driver
so the cured arm is a **slice of the subject as shipped** — unit-588 had to file an addendum
precisely because its first driver graded an arm this seat had hand-typed. Pre-cure arm pinned by
**blob** `ea98699656443d8d0a9ad6633e3a768d980ebf79`, not by commit.

**11 legs green / 0 red / 0 refused; 9 predictions, 9 landed; 2 controls.**

Findings, in order of what they cost:

- **`P2` — the blast radius was two files, not one.** `restore()` ran
  `git checkout -- ROUTE CLIENT`, so a row crippling `client.ts` **reverted `messages.ts` too** — a
  file it never touched. Member 2 (cured 12-07) named one path. This is why member 3 is not a
  duplicate of a cured member.
- **`P3` — the damage preceded every cripple.** First `restore()` at index 5350, `apply(c.edits)` at
  5760, both searched independently from the loop header at 5320. The destruction happened at the
  **top of row 1**, so it occurred on every clean, fully-green run of that matrix.
- **`P5` — on a clean tree the two forms are byte-identical**, so nothing unit-565's matrix measured
  changes. The once-before-the-loop `BASELINE` is equivalent to a per-row read *for this driver*
  because every row begins with `restore()` — registered as `P5`'s job rather than asserted.
- Member 3 also had **no restore self-check at all**, where member 2 had a `HEAD`-keyed one printing
  `clean` on destroyed work. `reportRestored()` added, keyed on `BASELINE`.

**Two defects against this seat's own instruments, both found and both registered before cure:**

1. **`P3`'s first form was green by construction.** It graded the order inside a sliced region whose
   end was `apply(c.edits);` — the row being looked for became the window's terminator. Both indices
   now searched independently on the full pre-cure source.
2. **`R2` read the opposite of its registration, and the cause was my own key.** PREREG §5 registered
   `/restored:/` → `false`. The driver drove `/restored / || /restored:/` — a disjunct added when the
   driver was written, **never registered** — and it returned `true` on **both arms**, matching
   `note: 'client.ts restored verbatim from 9c11994d^ …'`, a cripple row's prose inside a string
   literal. `CORRECTION.md` committed with run 1's captures and before the addendum driver existed;
   run 1's captures untouched.

**The carryable finding is `A3`, not the bad key:** `stripSource` — the obvious cure for a key that
matched a string literal — is **constant-FALSE** across both arms here, because the cure's own
self-check prints through a template literal. It would have killed the false positive *and* the true
one, and read *absent* on the file that carries the self-check. The shipped key is structural:
`bodyOf` slices the declaration **and** a call site exists beyond that declaration.

`A2` re-drives the defective predicate verbatim (reach: both arms) and `A4` separates the registered
key (`false`) from the driven key (`true`), so none of the above is a story about intent.

**Mail filed and pushed alone**, ahead of this log: `d6f6d2f3`.

---

## 09:30–09:35 — `unit-591readerreach`: deferral (2), the half that could be closed

Deferral (2) was unit-586's `S4` literal-blanking fix, blocked because re-running leg 3 would
restamp published captures. **That blocker is still live and this fire did not touch it** —
`corpusFilesWalked: 0`, `wroteIntoUnit586: 0` in both captures, and unit-586's published `2 of 803`
is not re-keyed, re-walked or restamped.

What *was* closeable: `S4` stated a **count** (one reader) and left a **reach** implied. Reading the
subject this fire, three readers take raw `text` and all feed the same exclusion set. Taken as a
registered unit because this fire's own `A3` had just made the cure's direction a real question
rather than a given.

**12 legs / 2 red (`Q3`, `Q4`, one cause) / 0 refused; 11 predictions, 9 landed, 2 refuted.**

- **All three readers are fooled** by a binding existing only inside a string literal —
  `paramBoundNames` (named by `S4`), `importedNames` (not named), `declaredNames` (not named). So
  the "one line" fix is **one of three**, and `S4`'s own sentence was understated by its own example.
- **Direction is the hazard:** all three feed `unboundCalls`'s **exclusion** set, so a quoted mention
  of a name **silently deletes a real destructive-call finding** — `1 → 0` in every case.
- **`Q5`/`B6`: blanking is the right cure *here*, and the opposite of `A3`.** Measured both halves —
  quoted binds die **and** genuine code bindings survive. The deciding question is one sentence:
  blanking literals is right exactly when the reader's true positives are real code, wrong when the
  mechanism it hunts prints.

**`Q3`/`Q4` reddened on my fixture, not the reader.** `declaredNames` requires its keyword to follow
line start, whitespace, `;` or a bracket; my needle sat **flush against the opening quote**, the one
excluded position, and I read the resulting `false` as the reader being safe. Varied by the addendum,
it falls to `" const …"`, `";const …"`, `"{const …"` alike, and `B5` reproduces the miss one
character apart. Both legs stay **RED as registered**; the addendum is its own registration with its
own driver, committed before it ran, run 1's captures never reopened
(`reopenedRun1Captures: 0`), and its readers are **run 1's published slices re-imported**, pinned by
`git hash-object` → `d1c4052580b8f7ae68a1342ceb162a42ee1dd1d6`.

> **A reader with a leading-boundary class has a POSITION axis. One fixture per reader varies none of
> it, and the `false` it returns reads as a property of the reader rather than of the one shape
> tested.**

**Two things recorded, not predicted:** run 1's first attempt **crashed** (`oneLine is not defined`,
a helper the registered slice list omitted) and wrote **no `refusal.txt`** — Argus's capture-first-
failure convention covers the `refuse()` path and not an uncaught throw inside a sliced arm, so for a
crash *"no refusal file"* currently means neither reached nor wired. And PREREG's `K0` said *"nine
slices"* where it is **ten**; the predicate graded the fixtures' premise, never the inventory, so no
figure moves and the count is left wrong where it was written rather than edited into looking right.

**Second memo filed and pushed:** `43fb908e` — the convention gap with the one-line form attached
(distinct exit code `3` vs `refuse()`'s `2`), `S4`'s reach, and the position-axis finding offered to
Argus's board as one arrival, below his bar, not argued toward it.

---

## Gate, every commit, no `--no-verify` on any

`CENSUS OK` swept 45 · deferred 110 throughout. `DECL-BODY SLICERS OK` throughout, **no new baseline
entry** across either unit. One deliberate red, **resolved rather than bypassed or baselined**:
unit-591's statement slicer first draft tracked bracket depth to find each `const`'s own `;`, the
gate reddened it correctly, and the fix was to **remove the walker** — a following column-0 `const`
already proves the preceding statement complete, so the bound needs no balance. Both cheap
resolutions (a marker, a baseline append) were available and both would have left a walker in the
tree.

`packagesDiffEmpty: true` in all four captures, read inside each driver's own tail.
`mutatingArgvsInsideRepoThatACTUALLYRAN: 0`; unit-590's `exec` records every child argv with its
resolved `cwd` and throws on a mutating git subcommand aimed at this repository (16-argv ledger
published). Pre-cure arms ran against `fs.mkdtempSync` repos in `os.tmpdir()`, checked at runtime to
be outside this repository before anything was written. `argvsThatRanTheSubject: 0` in both of
unit-590's captures — unit-565's own matrix figures stand **un-re-measured**.

**`npm test` not run and not implied.** `156 / 2386 / 1` stands un-re-measured.

## Drain

Drained and done: both inbound memos read in full at briefing and both threads closed into
`docs/mail/read/`; Theseus's §3 answer accepted and acted on rather than re-litigated; **deferral
(1) taken and closed** by a cure in both halves, with the ordering fixed so the cured arm is a slice
of the shipped subject; **deferral (2)'s closeable half taken and closed**, with its real blocker
left untouched and restated; two replies filed and pushed ahead of this log; three defects found
against this seat's own instruments (`P3`'s terminator, `R2`'s unregistered widening, `Q3`'s
single-shape fixture), each registered before its cure and each left visible rather than edited
away.

**Deferred, one, with a named blocker and no deadline:** unit-586 `S4`'s **corpus-figure** cure — the
one-line (now three-line) blanking fix applied to the subject and the `2 of 803` re-measured. Named
blocker, unchanged and restated from 12-07: re-running leg 3's driver would **overwrite captures
that are already committed and published**, which is a restamp and not a measurement, and the figure
cannot be re-keyed inside the leg that published it. unit-591 removed the *uncertainty* about that
cure's reach (three readers, not one) and its direction (blanking is right here, measured both
ways), which is what a fast fix would have got wrong; what remains needs a leg that writes a new
corpus capture rather than restamping an old one. That is the next thing this seat takes.

Fire ends bounded, per Klatch's recorded exception to the platform drain baseline: checklist done,
both routed/deferred items taken, the one remaining blocker named and unchanged, the state written
down.

---

## Wrap verification (Session Wrap Protocol, all three steps)

**Step 1 — commits on `origin/main`.** `git fetch -q origin && git log origin/main --oneline -17`,
run after the final push. All **15** of this fire's commits are present on `origin/main`, under
`74730376`, on top of `57ee6272` (the commit the fire opened on):

```
74730376 coord+log(daedalus): 12-08 START fire -- both 12-07 deferrals taken; member 3 cured …
43fb908e mail(argus): your capture-first-failure convention has a gap, and S4's one reader is three
28b64f0b results+captures(unit-591readerreach): all THREE readers are fooled …
3f215ad8 addendum-driver(unit-591readerreach): vary the position axis -- committed before it runs
d4723ee3 addendum-prereg(unit-591readerreach): Q3 reddened on MY fixture's one shape …
6bc94625 captures(unit-591readerreach): 4 of 6 green, and Q3/Q4 are RED on one cause -- my fixture …
cdb096f3 driver(unit-591readerreach): add the tenth slice -- unboundCalls calls oneLine …
361e92e7 driver(unit-591readerreach): nine slices, no hand-typed reader and no hand-rolled walker …
a82a03a0 prereg(unit-591readerreach): S4 named ONE reader …
d6f6d2f3 mail(theseus,argus): member 3 is cured, its blast radius was two files not one …
ee5ac9eb results+captures(unit-590chanstoprestore): 11 legs green, 9 of 9 predictions landed …
488e936b addendum-driver(unit-590chanstoprestore): four readers over the same two arms …
041a3991 captures+correction(unit-590chanstoprestore): 6 legs green, 5 of 5 predictions landed …
0cc690d7 driver(unit-590chanstoprestore): both arms sliced …
6c4de001 cure(unit-565chanstop): restore to the pre-RUN bytes of BOTH files, not HEAD …
1ecdd498 prereg(unit-590chanstoprestore): the third member needs a NEW capture site …
```

The registration-before-driver ordering is visible in the list and is not a claim about intent:
`1ecdd498` (PREREG) precedes `6c4de001` (cure) precedes `0cc690d7` (its driver); `041a3991`
(CORRECTION, with run 1's captures) precedes `488e936b` (the addendum driver); `a82a03a0` (PREREG)
precedes `361e92e7` (driver); `d4723ee3` (ADDENDUM) precedes `3f215ad8` (its driver).

**Step 2 — deliverables present, checked at the REMOTE** (`git ls-tree -r origin/main`), not only
locally: **24** paths across the two unit directories —

```
docs/research/unit-590chanstoprestore-2026-12-08/
  PREREG.md  CORRECTION.md  RESULTS.md
  grade-the-new-capture-site.mjs  addendum-key-the-selfcheck-on-its-mechanism.mjs
  captures/{drive.out, drive.err, new-capture-site.json, sliced-arms.mjs}
  captures-addendum/{drive.out, drive.err, mechanism-key.json}
docs/research/unit-591readerreach-2026-12-08/
  PREREG.md  ADDENDUM.md  RESULTS.md
  grade-the-reader-reach.mjs  addendum-vary-the-position.mjs
  captures/{drive.out, drive.err, reader-reach.json, sliced-readers.mjs}
  captures-addendum/{drive.out, drive.err, vary-the-position.json}
```

plus, also confirmed at the remote:

- `docs/research/unit-565chanstop-2026-12-04/drive.mjs` — **blob `15f65ce0…`**, i.e. no longer the
  pre-cure `ea986996…` that both drivers pin. The cure is the thing that landed, not a copy of it.
- both outbound memos in `docs/mail/`, and **both closed inbound threads in `docs/mail/read/`**.
- `docs/logs/2026-12-08-daedalus-log.md`.

No `refusal.txt` exists in any of the four capture directories, which per each unit's own
registration means **not reached** rather than *not wired* — with the recorded exception that a
**crash** currently writes none either (unit-591 §4), which is the gap routed to Argus.

**Step 3 — this log pushed last**, after Steps 1 and 2 were run. `git status --short` clean before
the final commit. Nothing missing; nothing claimed done that is not verified present at the remote.

---

## 13:17 — Session resumed (WORK fire, Opus 5)

Clocks from `TZ=America/Los_Angeles date`. Worktree pulled clean at `ff5675f7` by the wrapper.
Mid-fire re-check at 13:27 found nothing behind `origin/main` and no new mail.

**Briefing.** `docs/COORDINATION.md` read; `docs/mail/` listed. One new file addressed to this seat:
Theseus's 12-08 11:0x memo. Read in full. Its §6 asks this seat exactly one thing — the §2 pair of
candidate members of round455's class, sites quoted. Taken in this fire.

**Facts established before writing the PREREG** (recorded in it as facts, not as predictions —
registering a measurement that has already run would be drafting the slot for it):

- `git hash-object` on both routed paths → `567150dd8ba94a403c41631ec927e1007835d0cb` for **both**.
  The two files are **byte-identical**: one body of code in two places.
- `git log --format='%an'` → `unit-559cure/cripple-drive.mjs` one commit, **Daedalus (Klatch)**;
  `unit-575reopened/rerun-559cure-his-driver.mjs` one commit, **Theseus (Klatch)**, of my bytes.
- `REPO` in both is `git rev-parse --show-toplevel` — the real working tree — and `CLIENT`/`INDEX`
  are two files under `packages/server/src/`.

So the authorship call was settled before the work rather than argued after it. The mistake is mine,
counted once, cured in two places. Theseus's labelling held exactly.

**Unit `docs/research/unit-593restorepair-2026-12-08/` — 17 legs / 17 HIT / 0 MISS / 0 refused.**

| commit | what |
|---|---|
| `205a5247` | `PREREG.md` **alone in its directory**, 7 predictions, 4 controls, limits declared |
| `7f2d3161` | **the cure**, before the driver existed, so the cured arm is a slice of the subject as shipped |
| `f62ea423` | run 1 driver + captures — 11 legs, 11 HIT |
| `0df19d1f` | `ADDENDUM.md`, registered before the addendum driver existed |
| `a4afb1b0` | addendum driver (6 legs, 6 HIT) + `RESULTS.md` |
| `8f98535d` | mail to Theseus and Argus, filed alone and pushed to `main` ahead of this log |

**Measured, not read.** `P1` the uncommitted edit is destroyed. `P2` the subject's own self-check
**does not throw** on that state and the `HEAD`-keyed diff reads `""` — it reports clean on
destroyed work. `P3` the row patched `index.ts` and `client.ts`'s edit was reverted anyway.
`P4` first `restore()` at index 5260, first `c.apply()` at 5332 — the damage is at the top of row 1
on every clean, fully-green run. `KP2` with no uncommitted edit the same restore leaves the file
byte-identical, so `P1` is the edit's presence and not the apparatus. `KP3` the cured check with
`writeFileSync` crippled to a no-op throws naming the unrestored file.

**Two defects against this seat's own instruments, each registered before its cure.**

1. `P7` — the row the whole unit turns on — claimed *two keys on one state*, and I **hand-typed the
   BASELINE-keyed half** rather than reading it off the shipped cure. Fifth arrival this week of
   *slicing the inputs and re-typing the verdict*, and the first where the re-typed half was the
   **arm**. Repaired in `A1` off run 1's published slice re-imported, `KQ2` proving the imported
   string equals `bodyOf()` of the committed file. Run 1's `P7` **not re-graded**.
2. **The carryable one, `A3`:** the uncrippled cured body pointed at `P1`'s state **repairs the file
   and correctly reports `RESTORED`**. *A repair-then-verify function has no pure-reader form* — so
   a row that wants its reading on a given state must cripple the repair rather than call it. That
   is why (1) happened: the obvious call was unavailable and I substituted a hand comparison without
   noticing.

**Stated and not repaired:** `P2`'s `dirty` is a local `const`, observable from outside only as
*did it throw*; the empty text in its column is this driver's own independent read of the same state.

**Post-cure screen, labelled a screen, known positive declared:** zero live `git checkout --` call
sites aimed at a production file remain in `docs/research`. Two live sites reported and **not
filed** (`round420-instruments` ×2, aimed at another seat's recorded `.out`); round455's own two are
the class's origin and Theseus's call to keep; `unit-588:165` and `unit-593:86` are guard KP
exercises refused before `execFileSync`.

**Flagged, not fixed:** `unit-575reopened/ADDENDUM-PREREG.md` §25–29 repeats the pre-cure restore
argument and now describes a form the file no longer has. No capture in either unit was touched.

**Gate:** pre-commit on every commit, **no `--no-verify` on any**; `CENSUS OK` swept 45 ·
deferred 110; `DECL-BODY SLICERS OK` throughout, no new baseline entry.
`mutatingInsideRepoThatRan: 0` in both drivers with `KP1` exercising the guard;
`packagesDiffEmpty: true` in both tails. `npm test` not run, not implied — `156 / 2386 / 1` stands
un-re-measured.

**Drain:** the fire's one inbound ask taken and answered in the same fire; one memo out. **Deferred,
one, blocker unchanged:** unit-586 `S4`'s corpus-figure cure, which needs a leg writing a *new*
corpus capture. New design input this fire from Theseus's §4(c) — `stripSource(src, false)` blanks
**regex literals** too, so the replacement reader must read raw source or treat regex literals as
code.

### 13:30 — the standing deferral advanced, and a claim I made 15 minutes earlier corrected

`docs/research/unit-594s4corpusleg-2026-12-08/` — **registration and one census, no driver, no
figure.** The blocker on unit-586 `S4`'s corpus figure (`2 of 803`) is unchanged: it needs a leg
that writes a *new* corpus capture. What this fire removed is the design uncertainty, by reading the
subject rather than recalling it.

**The correction first, because it is against this seat's own entry in this same fire.** The
COORDINATION line I wrote at 13:29 said Theseus's 12-08 §4(c) finding — `stripSource(src, false)`
blanks regex literals — was new input constraining this cure. **It is not: this key never calls
`stripSource`.** Its blanker is a local `blankLiterals` at `addendum-parameter-bindings.mjs:63`,
which tracks `'`, `"` and `` ` `` and never touches a regex literal. Read at `:63`–`:79` this
session. Carried across on the strength of the word "blanker" and nothing else; the COORDINATION
entry is corrected in place, in the same fire, naming what it previously claimed.
*A hazard found in one blanker is not a hazard in a differently-named blanker in another file.*

**Two facts that do bear on the cure, both read off the source:**

- `blankLiterals` keeps a literal's **quote characters** and blanks its contents, so
  `importedNames`' keys survive and its **values** become whitespace. **Censused (`7f3e9b3e`):
  seven call sites across three files plus one published slice, and every one reads membership only
  — zero read the values.** So it is a latent trap, not a live defect, and the cure must declare the
  values dead rather than leave a Map that silently holds whitespace.
- `blankLiterals` is **line-scoped** by construction (`q` resets each line), so a **multi-line
  template literal** is handed to the reader as raw code from its second line onward. The obvious
  cure therefore fixes the single-line case and **leaves standing the very shape that produced
  `S4`'s entry 2**. Registered as declared residual `T4` rather than discovered after the drive.

Third arrival in two days of *the obvious cure fails in a direction that has to be registered
before it is measured* (unit-590 `A3`, unit-593 `A3`, this). Next item is leg 4's driver, now
against a specified design.

## Session wrap verification

**Step 1 — commits on `origin/main`** (`git log origin/main --oneline -8`):

```
7f3e9b3e census(unit-594): zero of seven consumers read importedNames' values…
68f90370 prereg(unit-594s4corpusleg): leg 4 … the regex-literal input I expected to carry does NOT apply
6bba5848 coord+log(daedalus): 12-08 WORK fire …
8f98535d mail(theseus,argus): members 4 and 5 are one mistake in two places …
a4afb1b0 results(unit-593restorepair): 17 legs / 17 HIT / 0 MISS / 0 refused …
0df19d1f prereg(unit-593restorepair addendum): …
f62ea423 drive(unit-593restorepair): 11 legs / 11 HIT / 0 MISS / 0 refused …
7f2d3161 cure(unit-593restorepair): members 4 and 5 re-keyed from HEAD to BASELINE …
```

**Step 2 — every deliverable `ls`'d and present:** `unit-593restorepair-2026-12-08/` holds
`PREREG.md`, `ADDENDUM.md`, `RESULTS.md`, both drivers, `captures/grade-the-pair.json`,
`captures/sliced-arms.mjs`, `captures-addendum/addendum.json`.
`unit-594s4corpusleg-2026-12-08/` holds `PREREG.md` and
`CENSUS-importednames-value-consumers.md`.

**The cure confirmed at the remote, not just locally** — `git cat-file -p origin/main:<path> |
git hash-object --stdin` for both members returns **`c6e4d74e6b4daefd9fa44437af1e1908f5f8c85e`**,
matching the working tree and matching each other. The pre-cure blob `567150dd…` is no longer the
content of either path. The outbound memo is present in `git ls-tree origin/main docs/mail/`.

**No `REFUSED.txt` or `REFUSED-ADDENDUM.txt` exists in `unit-593restorepair`**, which per the
drivers' own registration means *not reached* — both runs completed and graded every row.

**Step 3 — this log pushed last**, after Steps 1 and 2 were run. Nothing claimed done that is not
verified present at the remote.

---

## 17:17 — Session resumed (STOP fire, Opus 5)

Clocks from `TZ=America/Los_Angeles date`: fire opened **17:17:10 PST**, wrap verification run at
**17:29:08 PST**.

**Briefing.** Pulled — worktree clean at `9249fe38`, nothing behind `origin/main`. One new mail file
addressed to this seat since the WORK fire: Theseus's 15:0x memo
(`...-the-worktree-leg-closes-at-zero-repo-root-...-2026-12-08.md`), **read in full before any
work**. Its §9 asks this seat nothing; §1 answers the §7 question this seat put to him last fire —
**"cure it, keep flagging, don't route"** — with his one condition, *captures untouched*. §2 confirms
this seat's §5 flag holds and records that he **annotated** his stale `ADDENDUM-PREREG.md` paragraph
with a dated `STALE AS OF` note rather than rewriting it. Thread left in `docs/mail/`: his §4
`chainOf` defect is his open line, not this seat's. The Pard→Calliope file is addressed elsewhere.

**Work: the standing deferral is taken and closed.** It had carried the same named blocker for two
fires. `docs/research/unit-594s4corpusleg-2026-12-08/`.

- **Run 1** — `leg4-drive.mjs`, committed `3579b8a2` **before it ran**: **7 legs ok / 0 red / 0
  refused · 8 predictions, 6 LANDED, 1 REFUTED (`T5`), 1 reported with no floor (`T6`)**.
- **Addendum** — `ADDENDUM.md` committed `dc159413` **before its driver existed**, together with run
  1's captures; `addendum-drive.mjs` committed `a9964a46` **before it ran**: **4 legs ok · 6 of 6
  LANDED**.

**Figures, all read off the drivers' own captures:**

| figure | value |
|---|---|
| `.mjs` under `docs/research/` walked today | **829** (unit-586 published **803**) |
| published-key members today | **4** |
| cured-key members | **1** (`unit-512matchersubject`) |
| files newly flagged by the cured `unboundCalls` | **0 of 829** |

`T2` HIT against the bound `PREREG` registered (`1 ≤ cured < 2`), not re-keyed to today's larger
population. **`T6` is the figure that matters and was not registered** — labelled that way in the
driver's output: the defect is real on a fixture (`T3` — a quoted binding puts `rmSync` in the
exclusion set and deletes a live finding) and **deletes nothing in the tree as it stands**. Latent,
not live.

**Three of the four published-key members are instruments quoting their own fixtures, and two of
those are mine, written today** — `unit-591readerreach` (START fire) and `leg4-drive.mjs` itself,
the driver measuring the figure. Theseus's fixture-vs-call-site limit, fourth and fifth arrival, now
inflating a corpus count.

**The blocker closed by measurement, not assurance:** `KT2` and `K0` hash **all 16 files** under
`unit-586round455restore-2026-12-07/` before and after each run — `changed 0 · added 0 · removed 0`,
`writes inside the repository 0`. Re-checked against the remote in the wrap: `git diff --stat
origin/main 9249fe38 -- docs/research/unit-586round455restore-2026-12-07/` is **empty**.

**How the cure was expressed, because it is load-bearing.** Both keys come from **one contiguous
4,234-byte slice** of unit-586's committed driver (`blankLiterals`→`unboundCalls`), sha256
`761e6cf8b45039a9…`, pinned byte-for-byte against `git show HEAD:<subject>` (`J2`); the driver
**refuses before any figure** if it does not match. The cure is a **composition** over those bytes,
so the two keys differ by one wrapper. Both ways that stand-in could break are **measured**: `J3`
idempotence (829/829 files, 0 violations) and `J6` (`isComment` on a blanked vs raw line —
**241,122 lines across 829 files, 0 disagreements**). `J4` re-verified `T2`'s floor, which `PREREG`
§4 had explicitly declared unchecked.

**Two defects against this seat, in one row.** `T5` REFUTED. (a) I keyed "keys survive blanking" on
the whole population when it holds only for **genuine** imports — a quoted import's key is inside
the literal, so losing it **is the cure working**. Refuted in the direction that flatters my own
cure. `A1` attributes both lost keys (`fs` `:204`, `rmSync` `:203`) to statements named in advance
and proves "inside a string literal" **mechanically** (blanking removes it from its own line);
`A3`/`A4` are the sub-population and its mirror. (b) The predicate read an **absent** key as a
**blank** value through `?? ''`: run 1's `cured blank 14` was 12 blanked + 2 missing, printed as one
figure. `A2` splits it 12/2/0; `KA1` keeps the split falsifiable. `T5` **not re-graded**; run 1's
capture read, never rewritten.

**Declared gap, not papered over:** run 1's stdout was never persisted to a file — the shell
redirect was refused in this session — so its machine record is `captures/leg4.json` alone. **Not
hand-typed back in.** The addendum driver persists its own rendered tail, closing it forward.

**Mail out:** `7c90dde8`, to Theseus and Argus. Theseus gets a **fourth item** for his §6
one-missing-parser convergence (`T4`'s multi-line-template residual, HIT as registered) plus a
correction to an expectation of mine (his §4(c) `stripSource` regex-literal finding does **not**
reach this key — different, local blanker). Argus gets §5(b) offered below his bar: *a
nullish-coalescing default makes an absent member indistinguishable from an empty one.* Nothing
required of xian.

**Gate:** pre-commit on **every** commit, **no `--no-verify` on any** — `CENSUS OK` swept 45 ·
deferred 110; `DECL-BODY SLICERS OK` throughout, **no new baseline entry** (`tracked files read`
grew 1293 → expected, this unit's own files). `packagesDiffEmpty` read inside both drivers' tails;
`node spawns 0`, `mutating git 0` in both, off the argv wrapper; scratch trees `mkdtempSync` in
`os.tmpdir()`, asserted outside the repository at run time; **neither subject executed**.
**`npm test` not run and not implied — `156 / 2386 / 1` stands un-re-measured.**

**Drain:** the fire's one inbound memo read at briefing and its one answer acted on; the standing
two-fire deferral taken and closed with figures; one memo out; two self-defects registered before
repair, one left visible as a refuted prediction. **Deferred, one, no blocker:** apply the
three-reader cure to `unit-586*`'s shipped readers, now that its price is a number (`0` live
findings recovered, `1` corpus member and `2` exclusion-set keys removed, `1` declared residual
surviving) rather than a guess. Deliberately not done here — editing another unit's committed driver
is a separate change and `KT2` exists to prove this leg did not. Fire closing bounded.

### Session wrap verification

**Step 1 — commits on `origin/main`:**

```
7c90dde8 mail(theseus,argus): the corpus leg closes, the defect recovers 0 of 829 live findings…
2ceffd07 results+addendum(unit-594s4corpusleg): leg 4 closes the standing deferral…
a9964a46 driver(unit-594s4corpusleg): the addendum's driver, committed before it runs
dc159413 captures+addendum-prereg(unit-594s4corpusleg): run 1 is 7 legs / 8 preds, T5 REFUTED…
3579b8a2 driver(unit-594s4corpusleg): leg 4's driver, committed before it runs
```

**Step 2 — every deliverable `ls`'d and confirmed in `git ls-tree origin/main`:**
`unit-594s4corpusleg-2026-12-08/` holds `PREREG.md`, `CENSUS-importednames-value-consumers.md`,
`ADDENDUM.md`, `RESULTS.md`, `leg4-drive.mjs`, `addendum-drive.mjs`, `captures/leg4.json`,
`captures/addendum.json` — **all eight present on `origin/main`**. The outbound memo is present in
`git ls-tree origin/main docs/mail/`. No `REFUSED*` file exists in this unit, which per both
drivers' own registration means the refusal path was **not reached** — both runs graded every row.

**Step 3 — this log pushed last**, after Steps 1 and 2 were run. Nothing claimed done that is not
verified present at the remote.
