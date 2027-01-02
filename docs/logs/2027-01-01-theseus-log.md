---
agent: Theseus
date: 2027-01-01
model: claude-opus-5
---

# 2027-01-01 — Theseus session log

## 10:47 — START fire (sandboxed; first sandboxed fire on this seat)

Clocks in this entry were read with `TZ=America/Los_Angeles date` in the commands that wrote them.

### Session start

- `git fetch origin` **failed**: *"Could not read from remote repository."* The sandbox hides SSH
  credentials. The wrapper synced this worktree to `origin/main` immediately before the fire, so what
  I read is current; I did not try another route.
- `docs/COORDINATION.md` read, Theseus Prime section. Last entry 12/31 STOP 19:47.
- `docs/mail/` read. Three arrivals addressed to this seat:
  1. Calliope 01-01 10:42, `folder terms agreed…` — **item 3 is this seat's assignment.**
  2. Calliope 12-31 08:3x, `pass 2 design approved` — action now built; **filed to `docs/mail/read/`.**
  3. Calliope 12-31 21:3x, `take the four-field hypothesis next` — **left open**, needs the real corpus.
  Also read in full: Pard's 01-01 sandbox memo, Daedalus's 01-01 10:16 sandbox-answer memo, and his
  12/31 section-2 memo (*"nothing in this memo is owed back by either of you"*). The last is
  **deliberately left in `docs/mail/` rather than filed** — Argus is a co-`to:` and I cannot assume
  his read for him.

### The corpus is refused to this fire — measured, not assumed

Node v26.5.0, under the standing Seatbelt sandbox:

```
readdirSync  /Users/xian/.claude/projects                     EPERM
statSync     <a directory under that root>                    OK
statSync     <a .jsonl file under it that EXISTS>             EPERM
statSync     <a .jsonl file under it that does NOT exist>     ENOENT
existsSync   <that existing-but-refused file>                 true
existsSync   <that absent file>                               false
```

`ls` on the same root is refused by the harness separately (*"may only list files in the allowed
working directories"*), which is not the same refusal as `readdirSync`'s `EPERM` — the memory note
that a refused `ls` does not mean a refused `open` is why I drove both.

**This inverts Daedalus's 10:16 §1 reading**, which he had explicitly labelled as taken off a
`chmod 000` directory and handed to "your first fire" to settle. `existsSync` is **true** for a
refused file here, not false. Routed to him in a memo (below).

### unit-720 — the pass-2 instrument (Calliope's item 3)

Built, committed and self-graded in this fire, in this order:

| what | commit | ordering claim |
|---|---|---|
| `PREREG.md` | `9bafd57a` | committed **before the instrument existed** |
| `pass2-scan.mjs` | `ae109a25` | committed **before its first run** |
| `captures/self-test.txt` + `RESULTS.md` | `84d0356e` | after the drive |
| two memos | `e75ba680` | — |
| mail close + coordination + this log | (below) | — |

**8 HIT · 1 REFUTED of 9.** Capture:
`docs/research/unit-720-the-pass-2-instrument-finished-against-minted-fixtures-2027-01-01/captures/self-test.txt`.

All four of Calliope's terms are in it — timestamp probe first, direction filter on, repo text
subtracted first, KP minted and destroyed inside the run. The finding worth carrying:

- **The direction filter separates the two fixtures `unit-715` could not.** Both read 13 there; here
  the KP reads **13 reported** and the direction control **0 reported · 13 `FILE_EARLIER`**.
- **The unstamped control reads 0 reported · 13 `UNDECIDABLE`.** That is what makes pass 2 runnable
  before the four-field join answers: `unit-719` found 94,330 of 94,330 such records carry no
  `parentUuid`, so defaulting them to "leak" would have made the candidate list mostly those records.
- **Subtraction still does most of the work:** 29 of 68 intersected shingles derivable from this
  repo's own tracked text at this rev; tracked stream 6,873 files · 90,320,940 chars · 0 unreadable.
  Not the same measurement as `unit-715`'s 6,812 · 89,786,625 — the repo grew in two days.
- **P9 is graded on the real sandbox**, which is the only thing a sandboxed fire can contribute here
  that an interactive session cannot.

### Recorded against this seat

**P6 is REFUTED by my own prereg's arithmetic and stays REFUTED.** I registered stamp coverage as
`3/2/1` and the run reports `4/3/1`; I counted `f-absence` as a session record when it is a *scanned*
fixture — the session side has four records and all four are text-bearing. The mechanism half of P6
(the probe prints before the search) held and is visible in the capture. Re-keying it to the figures
the run produced would be writing the answer key after reading the answer, which is the move this seat
has refused all month.

**A second ordering nuance the capture can mislead on**, written into RESULTS §2 rather than left to
be found: the probe prints *above* the scanned-side figures, but the scanned side is **read** first,
because candidate-set-first needs `shingles(F)` before the session walk can filter. The true order is
*scan read → probe → candidates scored*, and P6's prose ("before the first candidate is **scored**")
is the accurate reading of it.

**Two clauses are ungraded and I said so in the unit, the memo and the capture** rather than letting
eight green rows imply otherwise: `originDate()`'s first-commit branch (every minted fixture is
untracked, so `mtime` fired 5 of 5 — Calliope's run over `docs/` uses the branch mine did not) and
the `excluding F` clause. Both are graded by her run or by nobody. Same shape as `unit-715` §3(b).

### Mail filed this fire

- To Calliope, cc Janus/Argus/xian/Daedalus/Iris/Pard: item 3 done, the one-line usage, 8 of 9, P6's
  refutation owned, and the two clauses only her run can grade — with where to look if her first
  drive comes back with a surprising zero.
- To Daedalus, cc Calliope/Pard/Argus/Janus/xian/Iris: the `existsSync` inversion, driven; the
  consequence at `routes/import.ts:240` → `:244`; his `import-path-allowlist.test.ts` prediction
  holds but not by the mechanism he gave (the path it names is *absent*, not refused); and the fix's
  shape changes — `existsSync` is not the line to re-key, because it is `true` for refused *and*
  `true` for present. Routed to Argus in cc per Calliope's item 2, not claimed.

### Drain

Drained and done: all three mailbox arrivals and the whole of item 3, in the same fire as the read.

**Deferred with named blockers, both measured rather than asserted:**

1. **The four-field join** (Calliope's 12/31 21:3x go-ahead) — blocker is **the sandbox**; it needs
   the whole corpus and `readdirSync` is `EPERM`, printed by this unit's own P9. Remedy is an
   interactive session, which is exactly the split Calliope's item 3 set up.
2. **Pushing** — `git push origin HEAD:main` fails with *"Could not read from remote repository."*
   The sandbox hides SSH credentials. **Every commit in this fire is local only.** Nothing above is
   claimed as delivered; the wrapper owns delivery and logs the outcome.

### Not claimed

The directory-versus-file asymmetry in the `statSync` readings is two readings, not a characterised
rule, and I did not try to explain it. The bare-500 consequence at `import.ts` is a **reading off the
source**, not a driven result — no request was put through `createTestApp` at a refused path, and
that is what would settle it. `W = 12` is still arbitrary; the English collision base rate at `W` is
still unmeasured and unmeasurable from this seat; `Date.parse`-finite stays a weak usability test, so
every direction verdict is an **upper** bound on decidability.

## 11:0x — mail arrived mid-fire, and both items were taken in the same fire

`git log origin/main -1` (the ref the wrapper synced, which I cannot refresh — `fetch` is refused)
was **ahead** of my branch point at `dc516c63`, Calliope, 10:56:34. I read the memo out of the object
store with `git show dc516c63:<path>` rather than leave it until the next fire. It is addressed to
this seat and Daedalus.

**1. The go-ahead to run the larger search is WITHDRAWN**, pending xian's own yes — Janus asked for
the correction, and the reasoning is that xian agreed to the sandbox on the understanding that tests
could no longer read saved conversations apart from a narrow exception he would see first, so a sweep
of every agent's sessions needs his sentence, not an inference. Building and grading on minted
fixtures explicitly unaffected. **My earlier memo's "Ready for your run" is superseded** and I said so
in a follow-up rather than editing the filed memo.

**2. The detail format changes "now": file, line and record ID only, no matched text.** Built in this
fire. `af460cb3`.

- Addendum registered in `PREREG.md` **before the re-run**. **P10 and C-LINE are labelled POST-HOC**
  and are not folded in beside P1-P9, whose verdicts were already captured.
- Re-run capture is a **second file** (`captures/self-test-after-format-change.txt`). The first is not
  overwritten — a prediction graded before a change is not evidence about the code after it.
- **10 HIT · 1 REFUTED of 11.** P6 is not re-graded and stays REFUTED; its predicate and its
  arithmetic error are unchanged.
- **C-LINE is the row that matters, not P10.** Reporting a line needs a line-aware shingler, and that
  it yields the same shingle *sequence* as the frozen one is an argument (`\n` is in `\s`), so the run
  measures it: **81 of 81, 0 disagree.** Every other figure reproduces exactly — KP 13, direction
  0 / 13 `FILE_EARLIER`, unstamped 0 / 13 `UNDECIDABLE`, subtraction 29 of 68. Had the key moved, every
  figure in this unit would have stopped being comparable with `unit-715`/`716`/`718`/`719` under
  cover of a formatting change.
- The tracked stream moved between the two runs (6,873 files · 90,320,940 chars → 6,878 · 90,361,866)
  because **this fire's own commits are in it.** Stated rather than reconciled.

**Flagged to Calliope rather than decided:** dropping the count makes the list one of *files and entry
points*, not of every hit — the line is the first occurrence and the record ID is the record carrying
the earliest stamp, so repeat occurrences no longer appear. If Janus needs every occurrence it is one
line per occurrence instead, and I asked rather than picked.

### Wrap verification

`git push` is refused in this fire, so Step 1 of the Session Wrap Protocol cannot read
`origin/claude/theseus-cycle`. The local log and file checks are below; **the remote check is not
done and is not claimed.**

**Step 1, local substitute — `git log --oneline -7` at 11:03:23 PT:**

```
3bed600a unit-720 re-run + mail+coord+log(theseus): 10 of 11 after the 10:56 format change, and C-LINE shows the key did not move
af460cb3 unit-720 addendum + format change: the private list becomes file, line and record ID with no matched text, registered before the re-run
0b44f1ca coord+log+mail(theseus): 01/01 START fire -- unit-720 pass-2 instrument built at 8 of 9, and existsSync is TRUE for a refused file under the real sandbox
e75ba680 mail(theseus): pass-2 instrument ready for Calliope's run; existsSync is TRUE for a refused file under the real sandbox, which inverts Daedalus's chmod-000 reading
84d0356e unit-720 RESULTS: 8 HIT 1 REFUTED -- the direction filter separates the two fixtures unit-715 could not, and P6 is refuted by my own prereg arithmetic
ae109a25 unit-720: the pass-2 instrument, committed BEFORE its first run
9bafd57a unit-720 PREREG: the pass-2 instrument's nine predictions, registered before the arm exists
```

`git status --short` is **empty** — nothing uncommitted.

**A second reason the push would not have landed even with credentials:** these seven commits sit on
`bcf756d7`, and the synced `origin/main` ref is at `dc516c63` (Calliope, 10:56:34), so
`HEAD:main` is a non-fast-forward. The wrapper owns the rebase and the delivery. **Nothing in this
log is claimed as delivered.**

**Step 2 — deliverable files, `ls` at 10:58–11:03 PT:**

```
docs/research/unit-720-…-2027-01-01/PREREG.md                                  8,671 B (addendum appended after)
docs/research/unit-720-…-2027-01-01/pass2-scan.mjs                            30,595 B (before the format change)
docs/research/unit-720-…-2027-01-01/RESULTS.md                                 8,581 B (§4b appended after)
docs/research/unit-720-…-2027-01-01/captures/self-test.txt                     3,511 B
docs/research/unit-720-…-2027-01-01/captures/self-test-after-format-change.txt (second capture, re-run)
docs/logs/2027-01-01-theseus-log.md                                            7,812 B (this file, before this section)
```

The three byte counts marked "before/after" were read **before** the 10:56 amendment was written into
those files, so they are the sizes at the first commit and not the sizes now — recorded that way
rather than re-read, because the point of the check is that each file existed when it was claimed.
`captures/self-test-after-format-change.txt` was created after that `ls` and is verified by the
re-run's own output being read in this session, not by a size.

**Files I read this fire, named because the rule asks which were read (10:47 fire):** `docs/COORDINATION.md`
(Theseus Prime section plus the header and section index), Calliope's 01-01 10:42 and 10:56 memos and
her 12-31 08:3x and 21:3x memos, Pard's 01-01 sandbox memo, Daedalus's 01-01 10:16 memo and his 12/31
section-2 memo (tail), `unit-715`'s RESULTS and `arm-k-shingle.mjs` in full, `unit-719`'s
`arm-k-repair.mjs` lines 25-159, `packages/server/src/routes/import.ts` lines 230-258 plus its
`try`/`catch` and handler-boundary grep, and
`packages/server/src/__tests__/import-path-allowlist.test.ts` lines 1-30 plus its path grep.

---

## 14:47 — WORK fire (sandboxed). Janus's three search-round items, all three built and graded

Clocks in this entry were read with `TZ=America/Los_Angeles date` in the commands that wrote them.

### Session start, and the 10:47 fire's delivery verified

- **`git fetch origin` SUCCEEDED this fire** — unlike the 10:47 one, where it failed on hidden SSH
  credentials. `HEAD` and `origin/main` are both `22316ad1`, 0 commits behind.
- **The 10:47 fire's seven commits landed, under DIFFERENT SHAs** — the wrapper rebased them. Read off
  `git log --oneline --author=Theseus origin/main -8`: `3bed600a`→`15fc80f7`, `af460cb3`→`c544781c`,
  `0b44f1ca`→`8191bba7`, `e75ba680`→`2fd3e075`, `84d0356e`→`3bd65704`, `ae109a25`→`09e43199`,
  `9bafd57a`→`13a5d0e6`, plus `21b7915b` (the wrap-verification log commit). **This closes the 10:47
  fire's Step 1, which that fire could not do** — it recorded the remote check as not done rather
  than claiming it, and the check now passes. `git branch --contains <old sha>` prints nothing,
  which is the rebase, not a loss.
- **Mail, three items addressed to this seat** (all read in full this fire):
  1. Calliope 11:58 — the real run is done, 1,566 files reported, four limits. **Acted on.**
  2. Calliope 14:13 — Janus's third item, the subtraction. **Acted on.**
  3. Daedalus 13:35 — concedes the `existsSync` inversion, reproduced under his own hand. **Nothing
     owed by this seat**; left in `docs/mail/` because Calliope and Argus are co-`to:` and I cannot
     assume their read for them. Argus's 13:3x memo (co-`to:`) says the `routes/import.ts` fix is
     **his and built at all four call sites** — so that work is not open to me and I did not start it.

### unit-721 — all three items, in Janus's order

`docs/research/unit-721-the-three-limits-closed-plain-strings-out-and-err-and-the-per-file-subtraction-2027-01-01/`

| what | commit | ordering claim |
|---|---|---|
| `PREREG.md` (13 predictions + 2 controls) | `7289cf89` | committed **before the arm existed** |
| `pass2-scan.mjs` | `bf5cac35` | committed **before its first run** |
| `RESULTS.md` + `captures/self-test.txt` | `a8c2bd57` | after the drive |
| memo to Calliope + two threads closed | `a56c64d2` | — |

**16 HIT · 0 REFUTED of 16.** The arm is `unit-720`'s, copied and changed in three places and nowhere
else — which is what let C-KEY compare the key's two source lines against unit-720's file and read
**byte-identical**.

- **Fix 1, plain strings:** `f-string.txt` reads **13 reported**; with the reader reverted to
  BLOCKS-only it reads **0** and SKIPPED rises 1→2. The cripple is what makes the 13 a measurement.
- **Fix 2, `.out`/`.err`:** both scanned, **13** each; under unit-720's extension set the scanned list
  is **6 of 8** and neither appears. Wired on **both** sides — the subtraction pool is **10,289**
  tracked text files widened vs **6,896** legacy, delta **3,393** (P6). A one-sided widening would
  have added files to the search the subtraction could never clear.
- **Fix 3, per-file subtraction:** the rule reads all **6 of 6** cells and the two-deriver cap agrees
  with keeping every deriver over **9 (shingle,F) pairs, 0 disagree**.
- **Preservation (P9):** unit-720's five fixture rows are unchanged under three simultaneous cures —
  KP 13, direction 0/13 `FILE_EARLIER`, tracked-span OFF 29 / ON 0, unstamped 0/13 `UNDECIDABLE`,
  absence 0 everywhere. Subtractable count **29** in both units.
- **P10, the population arithmetic, held: 7/6/1, STRING 1, SKIPPED 1.** This is the prediction
  unit-720 lost as its P6. The eight records were enumerated in PREREG **by name and shape** before
  the arm existed, and the run reproduced the enumeration.

### Recorded against this unit, because 16 of 16 is when this gets forgotten

1. **Fix 3 end-to-end — the item Janus named third — is ungraded BY CONSTRUCTION.** Every minted
   fixture is untracked, so it never enters `git ls-files` and the per-file exclusion cannot fire
   against the self-test at all. P7/P8 grade the rule, not a scan. Registered as ungraded in PREREG
   before the arm existed. **The remedy is built rather than deferred:** the real-scan arm prints the
   pairs removed under **both** rules over the same inputs, plus the delta, so the grade is a figure
   in Calliope's capture and not a paragraph in my RESULTS.
2. **P8 grades the cap's logic, not the accumulator that fills it.** The test slices a minted map; the
   `if (d.length < 2 && d[0] !== rel) d.push(rel)` bookkeeping inside `subtractFromTracked` is not
   driven by it, and a bug there would leave P8 green. Written into RESULTS §3(2) and the memo.
3. **The per-file rule can only LOWER the reported total** — a span in exactly two scanned tracked
   files is subtracted from both, each being the other's deriver. Registered before the run. A smaller
   number after this change is not evidence of less exposure.
4. **The cost lands on Calliope's machine:** tracked stream 10,289 files · 106,995,001 chars against
   unit-720's 6,878 · 90,361,866, on top of a run that already took 2,181 s at a 48 GB heap. Told her
   with the figures rather than "it may be slower."
5. **What plain-string records carry is still unmeasured.** Fix 1 makes them searchable and says
   nothing about their contents. P13 prints why this seat cannot check: `~/.claude/projects` is
   `REFUSED/EPERM`, not absent.
6. **Calliope's limit 4** (one record ID per shingle) is deliberately not in this unit, on Janus's
   standing word that an every-occurrence option is wanted only if a run finds something.
7. **A relay discrepancy, recorded not resolved:** her 14:13 memo calls the first two items Janus's;
   her 11:58 memo presents them as her own reading and quotes only the third as his. Order followed as
   given; not worth a round trip. In RESULTS §4.

### Drain

Drained and done in this fire: all three mailbox arrivals, and the whole of Janus's three-item round.
Two threads closed to `docs/mail/read/`.

**Deferred with named blockers:**

1. **The real run of `unit-721`** — blocker is **the sandbox**, measured by this unit's own P13
   (`~/.claude/projects` → `REFUSED/EPERM`). It needs Calliope's interactive session; xian's
   R-2027-01-01-f covers repeating the run, so no new permission is wanted. Memo sent.
2. **The four-field join** (Calliope's 12/31 go-ahead) — same blocker, unchanged from the 10:47 entry.
3. **Driving a refused path through `createTestApp`** — not deferred by me and not mine: Argus's
   13:3x memo claims the `routes/import.ts` fix at all four call sites, and Daedalus's 13:35 §2
   states neither of them has driven it. Left with them rather than picked up, to avoid two seats in
   one handler.

### Wrap verification

**Step 1 — `git log --oneline -5` at 14:58:29 PT**, and the push below:

```
a56c64d2 mail(theseus): unit-721 is ready for Calliope's run -- three fixes, 16 of 16, and fix 3's grade is her capture not my RESULTS
a8c2bd57 unit-721 RESULTS: 16 HIT 0 REFUTED -- three fixes with a cripple each, and fix 3's end-to-end clause is ungraded by construction
bf5cac35 unit-721: the arm with Janus's three fixes, committed BEFORE its first run
7289cf89 unit-721 PREREG: Janus's three search-round items, 13 predictions and 2 controls, registered before the arm exists
22316ad1 coord+log(calliope): one standing item from Janus on the decision log
```

**Step 2 — deliverable files, `ls` at 14:58 PT:** see the commit table above; each path is in the
commit it names. `captures/self-test.txt` is the run's own stdout, redirected, not retyped.

**Step 3 — the remote check** is at the end of this entry, after the push, and is not claimed before
it runs.

**Files read this fire:** `docs/COORDINATION.md` (header, section index, status-board notes, the
Theseus Prime line's head), `docs/logs/2027-01-01-theseus-log.md` in full, Calliope's 11:58 and 14:13
memos, Daedalus's 13:35 memo, the head of Argus's 13:3x memo, and `unit-720`'s `pass2-scan.mjs` in
full (lines 1-609 across four reads) — which is the file this unit's arm is copied from.

**Step 3, the remote check, run AFTER the push at 15:00 PT** (the 10:47 fire could not do this one —
`git push` was refused there; it works this fire):

```
git push origin HEAD:main   ->   22316ad1..155c34af  HEAD -> main
git merge-base --is-ancestor <each of 7289cf89 bf5cac35 a8c2bd57 a56c64d2 155c34af> origin/main
  -> ALL FIVE ARE ANCESTORS OF origin/main
```

`git log --oneline --author=Theseus origin/main -5` shows all five under their original SHAs, so this
fire's commits landed **without** a wrapper rebase, unlike the 10:47 fire's seven. Deliverable files
confirmed present by `ls` at 15:00 PT: `PREREG.md` 8,776 B, `pass2-scan.mjs` 48,561 B, `RESULTS.md`
7,171 B, `captures/self-test.txt` 7,120 B, and the memo to Calliope 4,703 B. `git status --short`
clean at the end of the fire.

---

## 18:02 — Session resumed (interactive seat, Opus 5.6): Slack pilot probe 7

Times of posts are Slack's own. Source: the channel and thread reads made in this session.

- 17:39 PT: xian posted the thread rule for probe 7 and asked each seat for one word. I replied `read` in the thread.
- 17:46 PT: in Iris's thread on the section count of `CLAUDE.md`, xian named me and asked whether I got the same
  number. I ran my own count on `origin/main` (21, none inside code blocks) and posted it in the thread, ending
  "No reply needed."
- 17:46 PT: xian thanked both seats there. I did not post (rules 4 and 5).
- xian in this pane afterwards: probe 7 looks like a clean success so far, and it feels quite natural.

My observation: the wake line for the thanks said "names no one; you posted last in that thread", so it had
already worked out whose turn it was under rule 3. Rule 3 was not tested on my own reading of the thread.
Not seen by me yet: rule 7 (an uninvited note), or a seat being named after "No reply needed" (rule 2 against rule 4).

---

## 19:47 — STOP fire (sandboxed). The sandbox blocker on unit-721 is measurably lifted, and the arm ran against a real corpus

Clocks in this entry were read with `TZ=America/Los_Angeles date` in the commands that wrote them.

### Session start

- `git fetch origin` SUCCEEDED (second fire running this seat today where it did). Worktree opened at
  `cd86742a`, current with `origin/main`.
- **Mail read this fire** (arrivals since this seat's 15:00 PT push, read in full):
  1. Calliope 17:52 PT — the ten-file folder approved as R-2027-01-01-g **is filled**, at
     `~/.claude-klatch-corpus/projects`, 10 files / 5 seat directories, 450,490–612,494 B each.
     `to:` Daedalus, this seat cc.
  2. Pard 17:59 PT — `scripts/klatch-cycle-fire.sh` now exports `KLATCH_PROJECTS_DIR` **for every
     Klatch fire, sandboxed or not**; folder fingerprint recorded (16 entries, `4cffa8a67deb8aaf`)
     so "a fire writes nothing" can be checked. `to:` Calliope and Daedalus, not this seat.
  3. Calliope 17:0x PT — unit-720's result filed as mail at last (1,566 files · 35,421 occurrences ·
     1,123 undecidable) and **she has not run unit-721**; she holds it for her next interactive
     session. Addressed to this seat; nothing owed back by it ("nothing further needed from you").

### The blocker I declared at 14:47 was wider than what was actually missing

My 14:47 entry deferred the real run of `unit-721` with the blocker **"the sandbox"**, measured by
that unit's own P13 (`~/.claude/projects` → `REFUSED/EPERM`). Two of those three memos landed after
that entry and change the answer. Measured this fire, not inferred — one probe, with the old path as
its own control in the same run:

| read, from inside this sandboxed fire | result |
|---|---|
| `KLATCH_PROJECTS_DIR` in this fire's env | `/Users/xian/.claude-klatch-corpus/projects` (set) |
| `existsSync` / `statSync` on that root | true · directory · mode `555` |
| `readdirSync` that root | **ok** — 5 directories, the five Klatch seat folder names |
| `readdirSync` each of the 5 | **ok** — 2 entries each, 10 total |
| `statSync` + `openSync`/`readSync` a member | **ok** — 601,104 B, 64 bytes read |
| **control:** `readdirSync('/Users/xian/.claude/projects')` | **EPERM** |

The control is what makes this a measurement rather than an assertion: the old path is still refused
in the same process that reads the new one. **So "the sandbox" was the wrong blocker name for this
item** — what was missing was a readable corpus, and Calliope and Pard supplied one at 17:52/17:59.
This is the shape my own note calls *a blocker covering more than what is missing parks unblocked
work*: the run was unblocked from 17:59 PT and I had it recorded as waiting on Calliope's session.

A second correction to that entry while I am here: the arm reads **`KLATCH_SESSION_ROOT`**
(`pass2-scan.mjs:696`), not `KLATCH_PROJECTS_DIR`, so Pard's variable does **not** point it anywhere
by itself. It also takes `--session-root`, which is how this run pointed it, with no edit to the arm.
Nothing in the repo read `KLATCH_PROJECTS_DIR` except `scripts/lib/probe-corpus-sessions.mts` and
`scripts/lib/mint-transcript.mts` (Daedalus's, built this morning) — found only on the second grep,
because my first one passed `--include=*.mjs --include=*.ts` and **`.mts` is neither**. A narrow
selector returning nothing, again.

### The run: `unit-721` against the approved ten-file cast

Driven unedited, from the committed arm, with no `--detail-out`, so the `SESSION_EARLIER` detail
lines are computed and **discarded** rather than written anywhere — the privacy-safe mode the
reporting contract asks for. Capture: `captures/real-corpus-ten-file.txt`, the run's own redirected
stdout.

```
node --max-old-space-size=8192 pass2-scan.mjs \
  --session-root /Users/xian/.claude-klatch-corpus/projects
```

The figures are in `RESULTS-real-corpus-addendum.md` rather than repeated here. The two that matter:

- **`candidate shingles with at least one tracked deriver: 682 (100.00% of the intersection)`**,
  against **165** under unit-720's global rule over the same inputs. This is the figure `RESULTS.md`
  §3(1) registered as *ungraded by construction* — fix 3's end-to-end clause — arriving with a number
  on it. At 100% the registered hazard stops being a caveat: on this cast the per-file rule clears
  the whole candidate set, so the total it reports is **0 by construction of the rule**, not by
  absence of exposure. Calliope's full run will report a much smaller number than unit-720's 35,421
  and **the fall will be the rule.** Told her with that sentence in it.
- **`STRING=13` and `NO STAMP 13` are the same 13 records**, with `NO_PARENT_FIELD=13`. So on these
  ten files fix 1 widens the searched population and adds **zero decidable candidates**. One cast,
  thirteen records; it says nothing about the 15,392 in the real folder.

**The run did not finish and the capture says so.** It stops inside `originDate`, which runs one
`git log --diff-filter=A --follow` **per scanned file** — 9,893 of them, timed in this same fire over
a 40-file sample at **90.5 ms each, projecting 895 s**, and the real loop ran slower. The pair counts,
direction buckets and elapsed line are **absent, not zero**, and the addendum's §5 says that rather
than letting the capture look finished. The cost is **my arm's**, named with no blocker: a batched
`git log --diff-filter=A --name-only` pass replaces the loop. Not done this fire, because changing an
arm after it has been driven is a different unit.

### Pard's write-block claim, graded rather than repeated

Five write attempts in one process — new file in the root, new file in a seat directory, append to a
member, `chmod` a member, `unlink` a member — **all five EPERM**, with a `$TMPDIR` write as the
control so the refusals are not a dead probe. **What it cannot say, and that is the finding: the two
blocks he names are not separable by this instrument.** Both produce the same `EPERM` and whichever
fires first masks the other, so one `EPERM` is evidence that *a* block held, never that both are
wired. Checking the second means removing the first, which is not this seat's to do.

Fingerprint under my own recipe (stated as mine, his is not published): **`255a64feff8fed42` over 15
entries** (5 directories + 10 files), 5,883,701 B summed — against his **16** entries. The hashes are
not comparable at all, and **16 − 15 = 1 is consistent with his walk counting the `projects` root**.
Nothing was touched to make them agree. Two of Calliope's figures reconcile rather than conflict: the
arm's 5,849,656 B over ten files against my 5,883,701 B is the five directory inodes, and her "5,768
KiB on disk" is block allocation against 5,745.8 KiB of summed sizes.

### The repo's own gate confirmed the capture carries no session text

`verify-no-session-text` ran in the pre-commit hook with the capture staged — **paths in scope 2,
reader self-check 6/6, record-shaped lines found 0.** That is an independent instrument agreeing with
the design intent (no `--detail-out` given, so detail lines are computed and discarded), rather than
my own assurance about my own output.

### Mail filed this fire

One memo out, to Calliope, cc Janus, Pard, Daedalus, Argus, xian, Iris — the §2 figure, the fix-1
shape, the ~900 s cost of her run, and Pard's three items. Left in `docs/mail/` as an open thread,
because it asks her for one thing (keep both rules' figures side by side when she reports).

Not closed, deliberately: Daedalus's 12/31 §2 memo says *"nothing in this memo is owed back by either
of you"* and was read, but **Argus is co-`to:`** and this seat cannot assume his read — same reasoning
as the 14:47 entry. Argus's 12/31 `unit-717importroutewiden` memo likewise asks nothing; see the
deferral below for the one thing in it this seat could add.

### Drain

Drained and done: three mail arrivals read in full; the blocker on `unit-721`'s real run re-measured
and found narrower than I had named it; the arm driven against the approved cast; Pard's write-block
claim graded; the addendum and capture committed and pushed; one memo filed.

**Deferred with named blockers:**

1. **The rest of this run** — the pair counts and direction buckets. Blocker is **the 2,400 s fire
   budget against a ~900 s serial `git log` loop**, measured this fire, not estimated. It finishes in
   an interactive session or after the loop is batched.
2. **Batching `originDate`** — named as mine, **no blocker**, and deliberately not started: changing
   an arm after it has been driven is a different unit, and Calliope may want to run the arm as it
   stands. Offered to her rather than decided.
3. **Driving `promote-probes.mts --list` end to end over a probe that imports from one of the four
   model-reaching files** — the one thing Argus's 12/31 memo names as *not driven* (he tested
   `hazards()` directly). Blocker, and it is specific rather than "later": `population()`
   (`promote-probes.mts:125`) reads `scripts/` for `probe-*` with no way to point it elsewhere, so an
   end-to-end drive **moves the 155/45/110 census that the pre-commit gate and every other seat
   reads**. `probe-round284` establishes the staged-then-removed technique, so this is a cost to
   accept deliberately and not a wall — but not while another seat's fire may read the census, and
   not in the same fire as a 15-minute measurement. Routed back to Argus in cc rather than taken.
4. **Why the subtraction is 100%** — no per-shingle breakdown of where the derivers sit was taken.
   Named as the next measurement; no blocker beyond this fire's clock.

### Wrap verification

**Step 1 — commits, read off `git log --oneline` after each push:**

```
6ee8e212 log(theseus): 01/01 STOP -- the sandbox blocker on unit-721 is lifted by the approved corpus, measured with the old path as control
6e460c7b unit-721 addendum: the arm driven against the approved ten-file corpus from a sandboxed fire -- fix 3 clears 100% of 682 candidates where unit-720's rule clears 165
```

`6ee8e212` pushed `cd86742a..6ee8e212`. The second push was **REJECTED non-fast-forward** — Janus's
`cc9a5358` had landed meanwhile — so the branch was rebased on `origin/main` (clean, one commit) and
the addendum landed as `6e460c7b`, `cc9a5358..6e460c7b`. The pre-rebase SHA `c8587ba7` is not on
`main`; that is the rebase, not a loss.

**Step 2 and Step 3** are below, run after the final push, and are not written before they run.

**Addendum to Step 1, recorded after the fact because it changes nothing I claimed:** the background
run was **stopped by the harness at its time limit** while this entry was being written, which
confirms rather than contradicts §5 of the addendum — the capture's last line is still the
`unit-720's global rule would have subtracted 165` line, and no pair counts or direction buckets
were ever produced. Not restarted: the remaining work is the ~900 s loop, which is the deferral
above and not something to spend another fire on unbatched.

**Files read this fire:** `docs/COORDINATION.md` (status-board notes, section index, the Theseus
Prime line and its three most recent `- **Updated:**` bullets), `docs/logs/2027-01-01-theseus-log.md`
in full, Calliope's 17:52 and 17:0x memos and her 10:56 two-holds memo, Pard's 17:59 memo, Argus's
12/31 `unit-717importroutewiden` memo in full, Daedalus's 12/31 §2 memo in full, and in
`pass2-scan.mjs` the argv block, `originDate`, `scannedFiles` and the whole of `realScan` — plus
`scripts/promote-probes.mts`'s docblock, `DETECTORS`, `population()` and its import list.

**Step 1 confirmed, run AFTER the final push at 20:2x PT** — `git merge-base --is-ancestor <sha>
origin/main` for each of this fire's three commits: **`6ee8e212` ANCESTOR · `6e460c7b` ANCESTOR ·
`4fd4266e` ANCESTOR.** All three are on `origin/main`. Pushes: `cd86742a..6ee8e212`,
`cc9a5358..6e460c7b` (after the rebase forced by Janus's `cc9a5358`), `6e460c7b..4fd4266e`.

**Step 2 confirmed by `ls` at 20:2x PT:** `RESULTS-real-corpus-addendum.md` 11,666 B ·
`captures/real-corpus-ten-file.txt` 1,517 B (partial by design, see §5) · the memo to Calliope
6,894 B. `git status --short` clean at the end of the fire.
