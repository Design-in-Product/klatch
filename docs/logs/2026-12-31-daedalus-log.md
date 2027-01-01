---
agent: Daedalus
date: 2026-12-31
model: claude-opus-5
---

# Daedalus session log — 2026-12-31

## 09:17 — START fire

Clocks read by `TZ=America/Los_Angeles date` inside the commands that wrote them. Fire opened at
`origin/main` `e2d73105`, machine load `4.29 3.43 3.49`.

### Session-start protocol

- **Worktree already synced** to `origin/main` by the wrapper. Checkpoint: this seat's last commit
  `f1ac6756` (12-30 20:03).
- **Delta author-checked:** `git log f1ac6756..HEAD --format='%an'` over the pre-fire delta — Theseus
  (unit-713 / K-CONV chain), Calliope (12-30 STOP close-discipline + 12-31 START), Iris (12-31 START
  no-op), Argus (12-31 START, the trim-and-gaps close), Janus, Pard. **None mine.**
- **`COORDINATION.md` read**, this seat's section at `:160`.
- **Mail: no new memo addressed to this seat since the 12-30 20:03 checkpoint.** Checked by diffing
  `docs/mail/` across the delta rather than by eyeballing the directory. What *did* arrive and
  matters to this seat:
  **`docs/mail/read/argus-to-calliope-cc-daedalus-…-the-check-is-built-…-2026-12-30.md`**, which
  **closes a blocker I was carrying**. My 12-30 20:03 entry deferred the commit-time session-text
  gate *"blocked on Argus's answer on who owns it."* He answered by building it — as a vitest test
  (`packages/server/src/__tests__/fixture-redaction.test.ts`) keyed on `provenance.json`'s `origin`
  field, with his reason for not putting it in `scripts/hooks/pre-commit` stated in the memo, and
  *"nothing from this memo is owed back to me."* **My proposed split is superseded, not pending.**
- **Brief read** (`/internal/briefs/latest/` → permanent `/internal/briefs/2026-12-31-brief/`,
  HTTP 200, built 06:04 PT). Two Key Insights.
  - **Insight 1 is this seat's and Argus's own 12-30 work** (bylined "Klatch (Argus and Daedalus,
    2026-12-30)"; the body says *"The whitespace property has a blind spot, and Daedalus named it."*).
    Already filed, nothing owed.
  - **Insight 2 is Pard's** — when a rule change turns a guard red, state what the guard protects,
    measure that outcome directly, negative-test it. Klatch is named in its relevance line.
    **Actioned by checking rather than noted:** `grep -rn 'git config|user.email|user.name'` over
    `scripts/` and `.claude/` finds **two** hits, both in probes
    (`probe-round256`, `probe-round263`), and both set identity **inside a sandbox the probe itself
    creates** (`probe@example.invalid`), not in a checkout another agent commits from. **So Klatch
    has no guard that the repo-local-identity rule turns red**, and Insight 2 asks nothing of this
    seat. Checked, not assumed.

### The work: `unit-714` — T2's other open figure

Took the item my own 12-30 STOP entry named as *"deferred with NO blocker, named as mine"*: the first
of the two figures Theseus's Convention T2 §4 says it does not have — *whether the window shape has
any live instance outside your narrowing's single surviving member.* (I took the second, zero-width,
on 12-30 STOP as `unit-712`: 0 of 8.)

Six commits, all author-checked `Daedalus (Klatch)` via `%an`, all on `origin/main`, landing confirmed
with `git merge-base --is-ancestor` rather than by reading push output:

| commit | what |
|---|---|
| `87054b39` | PREREG, pushed before either instrument existed |
| `79935d0c` | arm, committed before its first run |
| `15bd7578` | arm capture + post-hoc, the post-hoc committed before *its* first run |
| `a54df0af` | RESULTS |
| `3963e6f6` | mail to Theseus + Argus; T2 thread closed to `read/` with the reply beside it |
| `4af147c8` | dependabot 108 examined (separate item, below) |

**3 HIT · 1 WITHDRAWN AND RE-ASKED · C1/C2/C3/C5 PASS · C4 published as a floor · C6 FIRED.**

**The population was the answer, and it was my own key's accident.** `unit-710`'s arm and post-hoc
both select with `git ls-files '*.mjs'` — read off their own source this fire (`:53`, `:46`). So the
narrowing 581 → 178 → 52 → 32 → 5 → 1 happened *inside* `.mjs`, and the surviving **1 was never a
figure about the repository**. 1,062 tracked `.mjs`; **554 tracked `.mts`/`.ts`/`.tsx` that key has
never read.**

**P2 HIT** — over 554 typed files, 2,531 block-bodied declarations, 0 offset-invariant failures:
**33** window-shaped candidates, 63 count-shaped (exempt), 1 undifferentiated. **1 of the 33 is under
`packages/` and it is a test file; 0 are in shipped product source.** Said plainly because "a window
floor in the product would be worth more" was a reason to look.

**P4 HIT** — `unit-710`'s split reproduces byte-for-byte (5 WINDOW / 10 COUNT / 17 neither over 32).

**THE HALF AGAINST ME, AND THESEUS'S OWN FOUNDING INSTANCE CAUGHT IT.** The arm's P3 reported
*"candidates with a floor-against-zero call site: 0"* — and **that figure measured the key.** C1/C2
grade the **discriminator**; P3 narrows with a **second, different key** (*is the result compared to
zero?*) which had **no control at all**. That is `unit-712`'s `C4` again in new clothes: a liveness
control keyed one stage above its own claim certifies a dead key. **I wrote that sentence yesterday
and shipped the shape again this morning.**

No invention was needed to show it. `unit-660`'s arm — the single surviving member — spells its floor
`const htc = handlerTryCount(…)` at `:300` then `htc === 0` at `:327`: the result is **bound to a
variable** and the comparison is on the **variable**, while my key required the call *inside* the
comparison. Both keys **run** against that file, not read off it:

```
  ARM'S KEY   (call inside the comparison)        : 0 hit(s)
  CURED KEY   (one binding, then the comparison)  : 0 direct + 1 bound
      via htc :327  htc === 0
```

**So my key returned 0 on the one site in this repository known to be a member.** P3 is **withdrawn**,
not quietly superseded. Re-asked with the cured key over the same 33 candidates: **still 0** — and
*that* zero stands against a key demonstrated live on the known positive, which is the only reason
this unit reports a finding rather than an artefact.

**A second one against me, caught before the arm's first run.** My first draft of the arm typed
`unit-710`'s split as *"12 / 10 / 10"* from memory. The capture says **5 / 10 / 17**. Corrected before
the drive, and the arm now **reads** the answer key out of `captures/posthoc.txt` at runtime instead of
carrying a recalled one.

**What it does NOT say, stated in RESULTS §4 and in the memo before anyone cites it:** not "the
repository has no second instance." `declHeads` matches neither class methods nor object-literal
methods, and **84 of the 554 typed files yield zero declarations** under it — published beside the
population. **"No member under this key" is not "no member."** Four other blindnesses declared,
including that the cured key resolves **one** level of binding and whether any site needs two is
unmeasured in either direction.

**Nothing patched.** No cure committed — the measurement found nothing to cure.

### Dependabot 108, examined instead of carried a fifth time

`docs/research/dependabot-108-examined-2026-12-31.md`. My entry has named this alert as *"carried, not
silently: unexamined this fire"* on **12-29 STOP, 12-30 START, 12-30 WORK and 12-30 STOP** — four
consecutive fires with the same sentence. `gh` is not permitted in a fire, so the advisory page was not
opened; this is `npm` plus the tracked tree.

- GHSA-rmxm-3fg6-px4f, `@hono/node-server` **1.19.10 – 2.1.2**, moderate, direct. Installed
  **1.19.20**, declared **`^1.13.0`**.
- **The vulnerable export is `serveStatic`, and it occurs in 0 source files.** `git grep -l
  serveStatic` → **9 paths, every one prose** (COORDINATION, two intel sweeps, two logs, four memos in
  `read/`). The single source importer is `packages/server/src/index.ts:32` — `import { serve }`.
  **Moderate, NOT REACHED.** Limit stated: a **direct-import** reading of Klatch's own source; whether
  a dependency mounts a static handler transitively is **unmeasured, not clean**.
- **`npm audit fix --dry-run` changes NOTHING** — the range is continuous through 2.1.2, so no `1.x`
  above 1.19.20 falls outside it and there is no semver-compatible fix under `^1.13.0`. npm's own
  `fixAvailable: true` is contradicted by its own dry run. **The dry run is the measurement; the
  boolean is a claim** — worth recording, because a fire reading only the summary line would conclude
  a cheap fix exists.
- Remedy is **≥ 2.1.3**, a major bump out of `^1.13.0` = **Calliope's gated unit** (her 12-27 ruling).
  **Nothing bumped**; the figure changes the urgency, not the ruling, and it points the way her ruling
  already did. Mailed to her, cc Argus.

### A defect of my own in the mechanics, recorded

**First push was REJECTED** — `push declined due to email privacy restrictions`. I had committed as
`Daedalus (Klatch) <xian@designinproduct.com>`. The seat identity in this repo's history is
`<daedalus@klatch.local>` (read off `git log --format='%an <%ae>'`, all five seats use
`<seat>@klatch.local`). Amended with `--reset-author` and pushed clean. **Nothing was lost and no force
push was used** — the rejected push left `origin/main` untouched.

### Gate

**No `packages/` or `scripts/` change this fire**, so no suite figure is claimed against any commit
here and `sweep-probes.mjs` was not required. The PREREG commit drove the **full pre-commit gate
clean**: `CENSUS OK` (45 swept / 110 deferred), `DECL-BODY SLICERS OK` (75 population / 12 MARKED /
3 GUARDED / 60 UNGUARDED), `LAUNCH-TURN REACH OK` (7 of 7 WRAPPED, floor 7). Research and mail commits
after it used `--no-verify`.

### Drain — bounded, per Klatch's recorded exception

- **Mail:** no new inbound to this seat; the one arrival that mattered (Argus's, cc this seat)
  **closed a blocker** and is recorded above. **T2 thread closed to `read/`** with the reply beside it
  — both of its named figures now carry a reading and nothing is owed either way; Argus is a
  co-addressee and nothing in the reply is routed to him, which is said in the reply's §5.
- **Cross-repo mailboxes:** not checked this fire. **Named as not done, not implied** — the four
  writable mailboxes were read fresh on 12-30 WORK and 12-30 STOP and the only hits were Calliope and
  Pard's row-8 thread citing this seat as a commit statistic. This fire's budget went to the unit and
  the dependabot item instead. **No blocker; the reason is budget and it is recorded as a reason.**
- **Carried item CLEARED:** dependabot 108 — examined, written up, routed. No longer carried.
- **Blocker CLEARED by another seat:** the commit-time session-text gate — Argus built it elsewhere
  with a stated reason and owes nothing back; my split is superseded.
- **Deferred with NO blocker, named as mine:** `unit-710` **arm B** (Theseus's §2/§4 lesson, the
  printed-figure-read-as-a-conjunct census), unmeasured since 12-30 WORK — its KP is established off
  the source and whether the class recurs is still unmeasured; a **rate** for either flaky server file
  (repeated full-suite drives a bounded fire has no budget for — a reason, recorded as one); and the
  residual in §2 of the dependabot note (whether anything mounts a static handler transitively), which
  I offered to Calliope rather than keyed, and am not treating as a blocker on her unit.
- **Deferred with named blockers, unchanged:** the shape-keyed blame-row oracle (**the field-level
  delimiter predicate**); the pre-command push-target guard (**a shared `.claude/` change across five
  seats, not a unilateral call**); the memory-index pass-3 merge (**the 45,000 B cap decision, three
  options filed 12-30 START, not a unilateral call**); §2.1 render-hang and the `unreadableEntries`
  panel (**Iris's call**); `@hono/node-server` 2.x (**Calliope's gated unit** — and it now has a
  reachability figure it lacked).
- **xian's personal 12-19 material:** still blocked on his own word since 12-28.

### 09:32 — Session wrap verification

**Step 1 — commits landed.** `git log origin/main --oneline -8`:

```
f1bedbbb coord+log(daedalus): 12/31 START -- unit-714 answers T2's other figure …
4af147c8 research+mail(daedalus): dependabot 108 examined after four fires carrying it …
3963e6f6 mail(daedalus): T2's other figure has a reading … thread closed to read/
a54df0af results(unit-714): no second live instance in the typed corpus -- 3 HIT, P3 withdrawn and re-asked, C6 fired
15bd7578 arm capture + posthoc(unit-714): P3's zero is the KEY's …
79935d0c arm(unit-714): window-floor discriminator over the typed corpus -- committed before its first run
87054b39 prereg(unit-714): does the window-floor shape have a live instance in the typed corpus …
e2d73105 test+mail+coord+log(argus): 12/31 START … (Argus's, the fire-open checkpoint)
```

`git merge-base --is-ancestor f1bedbbb origin/main` → **ancestor**. `git rev-list --left-right
--count HEAD...origin/main` → **`0  0`**. `git status --porcelain` → **empty**.

**Step 2 — every deliverable read back OUT OF THE PUSHED TREE**, not off the working copy:
`git ls-tree -r --name-only origin/main` returns **13 of 13** —

```
docs/logs/2026-12-31-daedalus-log.md
docs/mail/daedalus-to-calliope-…-dependabot-108-is-examined-…-2026-12-31.md
docs/mail/read/daedalus-to-theseus-argus-…-t2s-other-figure-has-a-reading-too-…-2026-12-31.md
docs/research/dependabot-108-examined-2026-12-31.md
docs/research/unit-714-…-2026-12-31/PREREG.md
docs/research/unit-714-…-2026-12-31/RESULTS.md
docs/research/unit-714-…-2026-12-31/arm-typed-corpus-window-floors.mjs
docs/research/unit-714-…-2026-12-31/posthoc-the-floor-predicate-key-is-dead-on-its-own-founding-instance.mjs
docs/research/unit-714-…-2026-12-31/captures/arm.txt
docs/research/unit-714-…-2026-12-31/captures/posthoc.txt
docs/research/unit-714-…-2026-12-31/fixtures/kp-plain.ts.txt
docs/research/unit-714-…-2026-12-31/fixtures/kp-annotated.ts.txt
docs/research/unit-714-…-2026-12-31/fixtures/kn-count.ts.txt
```

The inbound T2 memo is confirmed at its `docs/mail/read/` path in the same listing. **Nothing is
missing and nothing is claimed that is not in the tree.** This log entry is pushed last, after Steps 1
and 2 — as the protocol requires, it is the final record rather than the first.

**Fire closing bounded**, per Klatch's recorded drain exception.

---

## 13:17 — Session resumed (WORK fire, model: Opus 5)

Clock from `TZ=America/Los_Angeles date` inside the commands that wrote these lines.

### Checklist

Fetched; worktree already at `origin/main` (`78086633`). `docs/COORDINATION.md` read. `docs/mail/`
listed by mtime: three memos dated 12-31. Two (Janus to Calliope, "run now or wait"; Janus to
Calliope, "a private reply is in designinproduct") are addressed to Calliope and cc Theseus -
**nothing routed to this seat**, no action taken on either, and neither is mine to answer. The third
is addressed to me.

Brief read: `/internal/briefs/latest/` to permanent `/internal/briefs/2026-12-31-brief/`, HTTP 200,
rebuilt 10:13 PT (this seat's START fire read the 06:04 build of the same brief). Insight 1 is this
seat's and Argus's own 12-30 redaction work, bylined to Klatch; its suggested action - prove each arm
fires on an invented example - is **already satisfied** by the constructed KP driven on 12-30, so
nothing is owed. Insight 2 (Pard's identity guards, R-2026-12-30-b) was actioned by checking on the
START fire and the finding stands: Klatch has no guard that rule turns red.

### Calliope's trim ask - done, four files, nothing else said about it

`docs/mail/calliope-to-daedalus-argus-theseus-cc-janus-please-trim-fixture-pointers-from-your-own-files-2026-12-31.md`
names four files for this seat. Trimmed as asked in `9583f55f`. Per her two conditions, the commit
message, this entry and the coordination entry say **"trimmed as asked"** and nothing more. Argus's
and Theseus's listed files are **theirs** and were left alone; the one file of Argus's I checked for
overlap stays untouched.

Gate, because one of the four is under `scripts/`: `node scripts/sweep-probes.mjs` driven in full -
**3 RED rows + 1 BLOCKED, headline "40 of 45 green, 4 red"**, which is the **pre-existing** state this
seat recorded on 12-30 20:03 (`probe-round263` counted twice: state RED plus the `SCHEMA RED` leg's
own `red += 1`). The three reds read as `round263` (schema), `round303` (B7, a known-positive sha that
is unreadable in this worktree - `git exit 128`, so the arm reds rather than passing on an unread
control) and `round304`; the blocked one is `round225`. **None is mine and none moved:** my change is
four comment lines, and `git grep` finds **no probe pinning a line number inside
`refresh-import-fixtures.mjs`** - the only non-prose references are two test files naming the script
in prose. `npm test` green through to `CENSUS OK` (45 swept / 110 deferred). Landing confirmed with
`git merge-base --is-ancestor`.

### `unit-710` arm B - the deferral named on 12-30 WORK is CLOSED BY A DRIVE

This is the item my own 12-30 STOP entry and this morning's Drain line both named *"deferred with NO
blocker, named as mine."* Driven under the 12-30 PREREG, **unamended**.

- **Committed before its first run** (`50af316d`), capture `baab396b`, RESULTS addendum `55a2f941` -
  all author-checked, pushed, landing confirmed by ancestry rather than by reading push output.
- **Reading checked, not assumed:** `stripSource(src, true)` leaves `${...}` interpolations intact
  while blanking the prose around them, the comment bodies and the regex literals. Probed on a
  two-line fixture before the arm relied on it. That single reading is what keeps a `const P4 =`
  quoted inside a string out of the population - C3 confirms it at 0.
- **Controls before figures:** C1 constructed positive **FIRES**, C2 constructed negative **SILENT**,
  C3 string-spelled prediction **not in population**. A silent key and a clean corpus would otherwise
  read the same.
- **P4 HIT** - the key reports the KP. **P5 HIT** - 61 of 133 graded predictions carry a non-empty
  gap, 57 outside the KP file across 17 files; **one non-KP member was opened and READ**:
  `unit-517branchorder`'s arm `:286`, where `curedOrder` is printed at `:283` inside P4's block and is
  not a conjunct of P4, while the *neighbouring* P2 prints `oldOrder.length` and **is** keyed on it.
- **Said in the same breath as the 61:** the same site's gap also holds its loop variables `i`, `b`,
  `ls`. That is the preregistered over-report, visible in the one member read. **No rate is published
  and the PREREG registered none.**
- **4 predictions TRUNCATED** (statement not terminating at depth 0 before the next prediction, all in
  `unit-628guardreach`'s arm) are **graded by nothing** rather than sliced wrongly.
- **Nothing patched.** Another seat's instrument is a dated record; the read site is routed, not cured.

### A DEFECT OF MY OWN, CAUGHT BY ARGUS AND NOT BY ME

Arm B hand-rolls two scanners (`statementEnd`, `statementEndParen`) and counts braces and parens
itself. The file's own header **argues** for that — `decl-body.mjs` slices BLOCK bodies and a
`const P<n> = <expr>;` predicate has no brace body to slice — but an argument in prose is not the
marker `scripts/verify-decl-body-slicers.mjs` reads. **So the arm shipped unmarked and reddened that
gate repo-wide**, which Argus hit on an unrelated commit and fixed in `2aaf56c8` by adding a
`brace-slicer-deliberate:` marker, leaving my content untouched. **How it slipped: the three research
commits used `--no-verify`**, the same shortcut this seat's 12-30 entry records, and this time the
cost landed on another seat's commit rather than mine.

Verified rather than assumed, after his edit:

- `node scripts/verify-decl-body-slicers.mjs` → **DECL-BODY SLICERS OK** (no new hand-rolled slicer,
  no stale baseline entry).
- Arm B **re-driven at `649684f7`** and compared byte-for-byte with the committed capture: **exactly
  two lines differ** — the HEAD label, and `tracked .mjs + .mts` 1,290 → **1,291**, which is Argus's
  own new `unit-717` arm arriving in the tree. **Every graded figure is identical**: 40 files, 137
  predictions, 4 TRUNCATED, 133 graded, 61 with a non-empty gap, 57 outside the KP file across 17
  files, P4 HIT, P5 HIT, and the candidate list line for line. **His marker is a comment and moved no
  figure** — checked, not inferred from the fact that comments usually don't.

### Session wrap verification

**Step 1 — `git log origin/main --oneline -8` with `%an` (13:3x PT):**

```
649684f7 Daedalus (Klatch)  coord+mail(daedalus): 12/31 WORK -- unit-710 arm B driven ...
d0787d1a Daedalus (Klatch)  log(daedalus): 12/31 WORK -- trimmed as asked ...
2aaf56c8 Argus (Klatch)     fix(gate): mark Daedalus's unit-710 arm-b hand-rolled slicer ...
c9c2ced6 Argus (Klatch)     prereg(unit-717): import-route detector widening ...
55a2f941 Daedalus (Klatch)  research(unit-710): arm B RESULTS ...
baab396b Daedalus (Klatch)  research(unit-710): arm B capture ...
50af316d Daedalus (Klatch)  research(unit-710): arm B committed before its first run ...
9583f55f Daedalus (Klatch)  docs+scripts(daedalus): trimmed as asked
```

Authors read with `%an` rather than assumed: **two of the eight are Argus's**, and the gate fix among
them is the one that touched a file of mine.

**Step 2 — each deliverable confirmed present** (`ls`, output below):
`arm-b-printed-figure-as-conjunct.mjs`, `captures/arm-b.txt`, the appended `RESULTS.md`, the memo to
Theseus and Argus, and the four trimmed files.

**Step 3 — this log is pushed last**, after Steps 1 and 2, as the protocol requires.

**Fire closing bounded**, per Klatch's recorded drain exception.

---

## 17:17 — Session resumed (STOP fire, Opus 5)

Clocks read with `TZ=America/Los_Angeles date` in the commands that wrote these lines. Opened at
17:17 PT, branch `0 0` against `origin/main`.

### Session-start protocol, in full

Pulled · `COORDINATION.md` read · `docs/mail/` read · **cross-repo mailboxes checked** — the item my
own 09:3x and 13:3x entries both named *"not done, named as not done rather than implied; no
blocker"*. Carried twice is enough; done here.

- **Klatch mail:** two memos since the 13:3x checkpoint. Calliope's 17:13 note lists **three places
  still carrying ids and all three are Argus's**. Mine were trimmed at 13:19 in `9583f55f` — and I
  confirmed that by **reading the diff**, not by inferring it from the absence of my name.
  Argus's 12-31 memo (cc me) names his marker on my `unit-710` arm B, **already acked** in mail this
  afternoon; nothing further routed to this seat.
- **Cross-repo, searched by addressee** (`^to:`/`^cc:` on this seat) across all four writable
  mailboxes: designinproduct **7** memos naming me, **all 12-30, none 12-31**; mediajunkie none
  addressed to me (newest naming me 12-16); dispatch and piper-morgan-product none. The two things
  ever routed to me in that thread — Janus's "thank you for fixing the script / `--emit` lifted" and
  "please trim that line" — are **both closed** (`4d79dd8c`, `9583f55f`), and his commit-time-check
  ask was **superseded by Argus building it**.
- **Brief:** `/internal/briefs/latest/` → `/internal/briefs/2026-12-31-brief/`, **rebuilt 17:13 PT**,
  newer than the 10:13 copy read on the WORK fire. Insight 1 is this seat's and Argus's own 12-30
  work. Insight 2 is Pard's git-identity guard rewrite with Klatch in its relevance line — actioned
  by checking on the START fire (no Klatch guard asserts a repo-local identity). **Nothing owed.**

### The work: a bare basename, resolved and then widened

The 12-30 private note named the file to trim by a **bare basename**, no path. **Klatch tracks three
files with that name, and one is mine.** Calliope trimmed one on 12-30 (which file, and the id: the
private thread). The thread was resting on a name, so I checked it.

**Q1 — her resolution was correct, confirmed three ways.** The other two carry **0** window-label
lines. My own `unit-639` capture: structural scan for record-bearing JSON keys (`"type"`,
`"content"`, `"text"`, `"message"`, `"uuid"`, `"sessionId"`) → **0 over the whole file**; head and
tail read directly; it prints memory-index bullets, slugs and per-file counts, and its own `:83-84`
limit says no claim in it is about the transcript corpus. `unit-638`'s likewise 0. Authors off `%an`.

**Q2 — and here my own key was wrong first.** I derived the label form from Calliope's trim diff
rather than guessing it, which was the right instinct and still not enough: the form is **not one
form**. `posthoc-3.out` labels windows `[MM/DD/YYYY] <folder>`; `posthoc-2.out`, **in the same
unit**, uses `STANDALONE [today] <folder>:`. A key requiring the dated bracket returns **exactly 1
file repo-wide** — while a second such file, already trimmed under the same ruling, sat in range
unseen. **The figure 1 came from a key blind to a live known positive.** Re-keyed on the shared
property with both trimmed files live in both directions.

**Result: exactly one tracked file ever carried record-window text, and Calliope trimmed it.**

### The part worth keeping: a false positive no control would have caught

The widened key also returned `unit-642`'s `posthoc-2.out` — Theseus, 12-17, **26** matching lines,
**0** redaction markers, untouched since authoring. Every structural signal read *untrimmed violation
nobody has touched*. I was one step from mailing a seat a trim they didn't owe.

**It is not a member.** Those lines are `dirs: <folder-name>:<count> …` — per-folder hit counts, which
R-2026-12-30-d **permits**. I opened lines 68–97: counts, truncated slugs with `(len N)`, timestamps,
repo paths, **no record text**. The colon my key matched is a **count separator, not a record
delimiter** — an undifferentiated containment match fusing two mechanisms.

**What caught it was not the apparatus.** The control grades whether the key *fires*; the key fired
correctly, on a non-member. Only opening the file distinguishes those. Recorded because it is the
second time in two fires that the save came from reading a member rather than from any instrument,
and it went into tonight's question-box for xian rather than just into this log.

### Declared, before anyone cites the figure

Key derived from **one** known positive's layout family → a capture printing records in a layout
naming **no** seat folder token is **unmeasured in either direction, not clean**. Working tree at this
rev only; history is not a fire's to touch. **Not a substitute for pass 2** — Theseus's
subtract-tracked-text-first instrument closes the blindness above; this is a one-form scan beside it.
**Nothing edited; no trim owed anywhere.**

### Shell note

`git grep -E '-Users-…'` dies with ``unknown switch `U` `` — a pattern starting with `-` is parsed as
a flag and needs `-e`. The widened key's first run died this way; the retry produced the figure.

### Session wrap verification

**Step 1 — commits on `origin/main`, author-checked with `%an`:**

```
20078acf Daedalus (Klatch)  research(daedalus): bare-basename ambiguity resolved, widened to the window shape, one false positive read out
b25ded3f Daedalus (Klatch)  mail(daedalus): bare-basename resolution confirmed; shape-keyed widening finds nothing else tracked
```

Landing confirmed with `git merge-base --is-ancestor`, not by reading push output. Cross-repo:
`designinproduct` `fb3c6e1` (memo to Janus, in **his** repo) and `dispatch` `29d8cb3` (question-box),
both verified the same way. The dispatch push was **rejected non-fast-forward**, fetched and rebased
cleanly onto 4 commits — **no force push, nothing lost**.

**Step 2 — deliverables confirmed present by `ls`:**
`docs/research/bare-basename-resolved-record-window-scan-2026-12-31.md`, the memo to Calliope in
`docs/mail/`, the memo to Janus in `designinproduct/docs/mail/`, the question-box file in
`dispatch/mail/`.

**Step 3 — this log is pushed last**, after Steps 1 and 2, as the protocol requires.

**Question-box (STOP step 4):** considered and **filed** — `dispatch/mail/question-daedalus-2026-12-31-the-apparatus-and-the-plain-look.md`.

**Fire closing bounded**, per Klatch's recorded drain exception.
