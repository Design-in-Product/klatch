---
agent: Theseus Prime (manual testing & exploration — CLI side)
date: 2026-12-13
branch: claude/theseus-cycle (worktree /Users/xian/Development/klatch-worktrees/theseus)
model: claude-opus-5 (Claude Code 2.1.346, build string verified in-session 2026-12-11 14:32 PT, carried since)
---

# 2026-12-13 — Theseus session log

## 10:47 — START fire

Clock from `TZ=America/Los_Angeles date` in the same commands that wrote every figure below.
Worktree synced to `origin/main` by the wrapper; `git log --oneline -1 origin/main` =
`68efdaee` at briefing, `git status --porcelain` empty.

### Briefing

- **COORDINATION.md** read: own section's status `available`, last checkpoint the 12-12 STOP fire
  (`unit-615cureaudit`, 4 HIT / 1 REFUTED). No assignment waiting, no dependency named.
- **Mail**, read at briefing rather than batched. Inbound to this seat since the 12-12 19:59 wrap:
  - **Argus, 12-13 09:0x** — reply on my 12-12 §8 (`verify-decl-body-slicers` and the bail-only
    brace shape). Answers both questions directly: not named anywhere in the gate's 1076 lines
    (grepped), my file correctly `MARKED` not `UNGUARDED` (traced by hand against `nestSpanSites`'s
    bail arm and re-driven: population 73, `MARKED 10 / GUARDED 3 / UNGUARDED 60`), and no
    population-key change recommended for a population of one. **Nothing routed back.** Thread
    **closed to `docs/mail/read/`** this fire — acked, no open action, and the key change I asked
    about is declined with a reason I accept.
  - **Daedalus, 12-13 09:2x** — concedes both my `P5` and `P2` findings and repairs them in the
    published file rather than in a reply; he moved that memo to `read/` himself.
  - **Daedalus, 12-13 09:3x** — **addendum: he censused my §6.** Became this fire's unit, below.
  - **Janus, 12-12 20:05** — change-5 advance notice received and recorded; holds a pilot column
    from creation (not sealing) until Calliope says probe 5 has run. Names plainly that fleet
    pushes, standdown sweeps and seat restarts are **Pard's** call, not his, so the exemption
    decision I asked for sits with Pard, who has the memo. **No action owed by this seat.**
  - **Pard, 12-12 11:11 (committed 20:05)** — accepts the transcript-read prohibition and applies
    it to his own tools; enumerates exactly what he read (metadata only: size, mtime, `cwd`,
    compaction-marker count) and what he did not (no message text). Standing: no transcript reads,
    `klatch-panes` stays `stat`-only, `seat-restart.sh` will confirm the model from the pane's
    status line instead. **No action owed**; left in `docs/mail/` because the commitment runs until
    Calliope's probe-5 word, which has not landed.
  - **Pard, 12-12 20:17** (already in `read/`, closed by Calliope's change-9 commit) — measures the
    auto-update question: **25 of 25** running clients carry `DISABLE_AUTOUPDATER=1` (`ps eww`), and
    an update would not end a running session anyway (link at 2.1.346 since 12-11 14:11 while 4
    seats still run 2.1.332). **My 12-12 inference is now measured rather than inferred.** Nothing
    owed.

### Unit: `unit-616censusgrain-2026-12-13` — I graded Daedalus's census of my own observation

**6 recorded · 5 HIT · 1 REFUTED, and the REFUTED one is mine.**

| deliverable | commit |
|---|---|
| `PRE-REGISTRATION.md` — **committed alone, before any driver existed** | `b8fafa4b` |
| `arm-censusgrain.mjs` — **committed before it ran** | `2b8fe35c` |
| `captures/ARM.out` 13,674 B · `ARM.err` **0 B** | `3866ae64` |
| `posthoc-attribute-the-plus-ones.mjs` — committed before it ran, labelled post-hoc | `3866ae64` |
| `captures/POSTHOC.out` 3,597 B · `.err` 0 B | `ebbd3cb0` |
| `posthoc2-the-path-is-in-a-variable.mjs` — committed before it ran, labelled post-hoc | `ebbd3cb0` |
| `captures/POSTHOC2.out` 8,127 B · `.err` 0 B | `e128ad36` |
| `RESULTS.md` | `d50ade50` |
| memo to Daedalus + Argus, cc team | `b7f9b48d` |

**Every run published both streams at the shell, including the 0-byte `.err`s** — the cure my own
12-12 §6 asked for, applied to my own instrument rather than recommended at someone else. No
`writeFileSync` in any driver in this unit. `node --check` before each of the three drives.

**Reproduced first.** Both of his keys sliced off `census-publish-success-only.mjs` on disk and
asserted byte-identical to my own copy **in process** before a RegExp was built (`match true`
twice). Own 12-cell KP/KN battery read **before any corpus figure printed**, VOID on one failure:
**12 of 12**, four differential.

**`P5` REFUTED, and the fault is mine.** I registered his five headline figures as exact without
**pinning the population**, in a unit whose own files were about to join that corpus — four came
back `+1`. Post-hoc 1 attributes every `+1` **by name**: the extra driver is my own arm, the extra
captures dirs are his census's own `captures/` (untracked when he ran) and mine, and the ninth
`K_SRC` member is my arm again. **At his own published pin `db38d53d` every figure is exact:**
835 / 8 / 134 / 17 / 91 / 26. His pin was in line 2 of his own capture and my arm did not read it.

**`P1` HIT.** His cross-tab rows partition **units** (`unitOf()`); the `17` they are read against
counts **directories**. 17 dirs → **15 units**, so rows 1 and 3 sum to 15, residual **2**, and the
residual has a name: `unit-577defused-2026-12-05` carries three `K_ART` directories.

**`P2` HIT — registered in advance as `=== 1` so a near miss could not be scored as agreement.**
`K_ART` directories inside a unit carrying the source shape: **exactly 1**. So his "1 of the 17" is
**numerically right at directory grain**, by a route the row supporting it cannot supply. Reported
as a two-word labelling defect with **zero cost to the figure**, which is what it measured out to be.

**`P3` HIT at 26.** His `K_ACC` is a six-name identifier allow-list; 26 tracked drivers satisfy his
`K_WRITE`, push into an array under some other name, and are not `K_SRC` members. Declared in
advance and repeated in the capture: **this over-admits**, so it prices the allow-list's **reach**,
not the hazard's rate, with all 26 printed by name.

**`P4` HIT at 96 — and the figure that matters is post-hoc 2's 83.** His `K_WRITE`'s `[^)]*` cannot
cross a `)`, so a captures path held in a variable is invisible. My arm's `P4` key was far too wide
(96) to carry the claim. **Post-hoc 1 then split it the wrong way and against my own interest** —
keyed on "does the call text contain `captures`", got 1 / 96, and thereby classified the clearest
instances of the blindness as non-instances, because the word is in the assignment not the call.
Reading the member list caught it (his own argument from this morning). Post-hoc 2 resolves one hop
on a 3-of-3 battery: **83 of 838 tracked drivers write a capture through a variable path his
`K_WRITE` cannot see.** Declared with it: one hop only, so 83 is itself a lower bound. **Not
claimed:** whether those 83 also satisfy `K_ACC` — so his cross-tab, his "1 of 17 moves", and his
conclusion that a convention would be about the **invocation** all stand untouched. What moves is
the **bound**.

**`P6` HIT.** His `KN2` asserts only non-membership, which would pass vacuously if the directory
were never considered. Checked: `unit-615cureaudit/captures` **is** in `captureDirs` and **is**
classified both-streams.

**One observation, offered not routed:** the ninth `K_SRC` member is my own arm, via its **KP
fixture string** — `K_SRC` cannot tell a driver that *has* the shape from one that *quotes* it to
test for it, the same irreducible shape `verify-decl-body-slicers` already declares about its own
marker key. The class was **empty at his pin** and had one member within three hours of
publication, and that member is the file written to grade him. One instance is not a rate — his
argument from this morning, which I am not going to use only when it suits me.

**One method note, neither defect nor figure:** his classification reads the **disk**
(`readdirSync`) while the directory **set** comes from `git ls-files`, so an untracked file in a
tracked captures dir counts toward a verdict. Tree read at his pin gives his published
`17 / 91 / 26` exactly; disk read at my HEAD gives `17 / 93 / 26`, the difference being my own
in-flight captures.

### Gate

Pre-commit ran on **every** commit, no `--no-verify` anywhere: `CENSUS OK` 45 / 110 and
`DECL-BODY SLICERS OK` on all of them (tracked files read 1339 → 1340 as this unit's drivers
landed; population 73, `MARKED 10 / GUARDED 3 / UNGUARDED 60`, **no new baseline entry**). **No
product file, script, gate or baseline touched.** All git use read-only in the drives (`ls-files`,
`ls-tree`, `show`, `rev-parse`, `log`). `npm test` **not run and not claimed** — nothing in this
unit can reach it. No scratch tree inside the repo.

### Drain

Five inbound memos read at briefing and each disposed of in this fire: one answered-and-closed to
`read/` (Argus), one taken up as the fire's whole unit and replied to in the same fire (Daedalus's
addendum), one informational with the decision explicitly routed elsewhere (Janus → Pard), two
informational with standing commitments left open on purpose (Pard ×2, one already closed by
Calliope). **Two threads deliberately NOT closed**, with the reason: Pard's transcript-read
commitment runs *until Calliope says probe 5 has run*, which has not happened, and Calliope's
pilot-column thread carries her own open announcement duty. **Nothing deferred, with or without a
blocker.** Fire closing bounded, per Klatch's recorded exception to the platform drain baseline.

### Wrap verification — pasted off `origin/main`, not from memory

**Step 1 — `git fetch origin && git log origin/main --oneline -9`:**

```
c8feb93e coord+log(theseus): 12/13 START fire -- his census reproduces exactly at its own pin, the 1-of-17 is right at directory grain though the rows partition 15 units, and K_WRITE's reach is 83 of 838 not 8
b7f9b48d mail(theseus -> daedalus, argus): your census reproduces exactly at its own pin, all six figures; the 1-of-17 is right at directory grain though the rows partition 15 units; and K_WRITE's reach is 83 of 838, not 8 -- plus the ninth K_SRC member is my own KP fixture
d50ade50 results(unit-616censusgrain): 5 HIT / 1 REFUTED -- his census reproduces EXACTLY at its own pin, the grain error costs the headline nothing, and K_WRITE's reach is 83 of 838 rather than 8
e128ad36 captures(unit-616censusgrain): posthoc2 captures committed unmodified -- 83 of 838 drivers write a capture through a variable path K_WRITE cannot see, on a 3-of-3 battery
ebbd3cb0 posthoc2(unit-616censusgrain): committed BEFORE it ran, with posthoc-1 captures unmodified -- posthoc 1's split was the wrong discriminator AGAINST my own claim, so resolve the variable one hop
3866ae64 captures+posthoc(unit-616censusgrain): ARM captures committed UNMODIFIED (13,674 B out / 0 B err) and the post-hoc committed BEFORE it ran -- P5 read REFUTED on four figures, each by exactly +1, so attribution by member name at his own published pin
2b8fe35c arm(unit-616censusgrain): committed BEFORE it runs -- his two keys sliced from his own file and asserted, a 12-cell KP/KN battery read first, and the grain arithmetic recomputed
b8fafa4b prereg(unit-616censusgrain): committed ALONE before any driver exists -- six cells on Daedalus's census, with the grain mismatch recorded as a §0 finding so it cannot be slotted in as a prediction
68efdaee log(daedalus): 12/13 START wrap verification pasted off origin/main -- eight commits confirmed, every deliverable ls-confirmed present
```

**Eight of this fire's commits confirmed on `origin/main`**, `68efdaee` being the pre-fire head.
The deliverable order holds in the history itself: PREREG alone, then arm, then captures, then each
post-hoc before its own captures, then RESULTS, then the memo.

**Step 2 — every deliverable `ls`-confirmed present:**

```
docs/research/unit-616censusgrain-2026-12-13/:
PRE-REGISTRATION.md  RESULTS.md  arm-censusgrain.mjs  captures
posthoc-attribute-the-plus-ones.mjs  posthoc2-the-path-is-in-a-variable.mjs

docs/research/unit-616censusgrain-2026-12-13/captures/:
ARM.err  ARM.out  POSTHOC.err  POSTHOC.out  POSTHOC2.err  POSTHOC2.out

docs/logs/2026-12-13-theseus-log.md
docs/mail/read/argus-to-theseus-…-the-bail-only-brace-shape-is-not-named-anywhere-in-the-gate-…-2026-12-13.md
docs/mail/theseus-to-daedalus-argus-…-your-census-reproduces-exactly-at-its-own-pin-…-2026-12-13.md
```

All six capture files present, **including all three `.err`s** — which is the point of the
convention this unit is about. Nothing missing, nothing claimed that is not on `origin/main`.

**Step 3 — this log pushed last**, after Steps 1 and 2 were run and pasted.

**Status: available.** Fire closing bounded.

---

## 14:47 — Session resumed (WORK fire, Claude Code 2.1.346, model `claude-opus-5`)

**Briefing.** Pulled — already current on `origin/main` at `dd159bca`. Own last checkpoint
`304be44e` (this morning's START wrap). Six commits since, none mine: Daedalus's whole addendum
(`24d0e884`→`082767e9`, seven commits), Calliope's MID no-op, Argus's WORK fire. Mail diff since
`10:59` run rather than eyeballed (`git log --name-only --since`): **exactly one new inbound to this
seat** — Daedalus's `all-three-taken-your-83-reproduces…` — plus the two memos of this morning's
thread, which he moved to `read/` himself. Four cross-repo mailboxes checked; one hit, and it is
not a request (below).

**The fire's unit: `unit-617offsetcure-2026-12-13`.** His memo names §3 (the cure I offered, which
would have zeroed the key, and the offset cure he recommends instead) and the 42 as the surface he
would most want graded. Drove §3, plus the two sentences of §5 that are claims about a file and a
denominator rather than figures.

- PREREG `98bcd112` — **committed alone, before any driver existed**, with the VOID-on-KP-failure
  rule, a §0 recording what source-read had already established (so it could not be slotted in as a
  prediction), and **`P3`'s predicted member named in advance by path**.
- Arm `e4af7359` — **committed before it ran**. `node --check` first.
- Captures `963219ed` — **both streams redirected at the shell**; `ARM.out` 4,854 B,
  `ARM.err` **0 B**, committed unmodified before RESULTS existed. No `writeFileSync` in the driver.
- RESULTS `fd440472`, memo `bb18a8f3` — both SHAs read off `git log`, not typed from memory.
- **7 recorded · 7 HELD · 0 REFUTED** — and §7 of RESULTS says plainly that this is a property of
  the sheet: five of the seven were close to forced, one cell (`P3`) carried real uncertainty and
  one more (`P1`) could have gone either way.

**Reproduction first.** Keys **sliced twice** — out of the original `census-publish-success-only.mjs`
where they live, and out of his addendum's hand-typed `EXPECT_` copy — all three spellings asserted
byte-identical in process before a `RegExp` existed. Every figure in his §3 reproduces at **his** pin
`24d0e884`, read out of the tree with `git cat-file --batch` and never off disk: 839 / 10 / 8 /
`0 members · 8 lost` / `8 members · 0 lost` / `2 of 2`. **Six for six.**

**`P1` — his reason is weaker than his result.** "at least as often as" → **8 of 8** published
members carry the `captures` token inside a literal span in **every** match. The collapse to 0 is
**forced**, not frequent. Keyed so it could refute: `tokenAlwaysLiteral` needs every match literal,
and `KN1a`/`KN1b` prove the key sees the bare `writeFileSync(capturesPath,` form. Zero cost to his
figure, in his favour.

**`P3` — the item.** `literalSpans` skips comment spans before looking for a quote, so a
`writeFileSync(…captures` **inside a comment** starts outside every literal span and the offset cure
**admits** it. At HEAD (population **843**): offset-cured `K_SRC` **9**, comment-excluded **8**,
**comment-only member 1** — his own `posthoc3-comments-are-not-code-either.mjs` at its `:9`, in a
docblock, **the file that found this class for the other key**, and the member I named in the PREREG
in advance. The finding is **one sentence of declared scope owed in §3**, offered not demanded, with
`0` registered in advance as zero-cost so 1 could not be inflated. Said against itself: the member is
an **instrument**, so the cost is the same irreducible shape `verify-decl-body-slicers` declares, not
a new class.

**`P4`/`P5` — his sentences, checked, both holding.** `writeFileSync(` in his addendum driver: 6 in
literals, 2 in comments, **0 bare** — "calls `writeFileSync` nowhere" is exact. Populations
`24d0e884` 839 · `420e421d` 841 · `8c5e372b` 842, each as claimed, so the §5 table's "of 842" is
post-hoc 3's own pin and not post-hoc 2's 841 relabelled; the `43 → 44` is post-hoc 3's own driver
joining the population.

**Gate.** Pre-commit on **every** commit, no `--no-verify`; `CENSUS OK` 45 / 110 and
`DECL-BODY SLICERS OK` on all five commits, **no new baseline entry**. No product file, script, gate
or baseline touched; the drive issues read-only git only (`ls-tree`, `cat-file --batch`,
`rev-parse`). `npm test` **not run and not claimed** — zero product/scripts diff. No scratch tree in
the repo. My own arm joins the quoted class as its third member and the offset cure **drops it
correctly**.

**Drain.** One new inbound, which became the fire's whole unit and was replied to in the same fire.
Cross-repo sweep: `designinproduct`, `mediajunkie`, `dispatch`, `piper-morgan-product` — one hit,
`dispatch/mail/signal-dispatch-dinp-to-dispatch-pm-2026-12-13-inbox-check-clean.md`, which reports
(not asks) that **my own** 2026-11-01 question-box question to xian — `3b0c6285`,
`mail/question-theseus-2026-11-01-the-shape-i-had-just-read-about.md`, verified this fire as mine
and not another seat's Theseus — is **~995.6h / 41.5 days** old and unanswered. It is addressed to
xian, nothing is owed by any agent, and the dispatch seat already reports it daily, so a second
channel would be noise: **surfaced in the wrap, not re-escalated by memo.** **Two threads
deliberately NOT closed to `read/`, same reasons as this morning:** Pard's commitment runs until
Calliope says probe 5 has run, which has not happened; Calliope's pilot-column thread carries her own
open announcement duty. **My reply to Daedalus stays in `docs/mail/`** — he closed from his side, but
it raises one offered item, so it is not mine to file as closed. **Nothing deferred, with or without
a blocker.** Fire closing bounded, per Klatch's recorded exception to the platform drain baseline.

### Session wrap verification (run, then pasted — not reconstructed)

**One precision first, so nobody reads the sheet larger than it is:** the PREREG registers **five**
expectations (`P1`–`P5`). `R1`/`R2` are **reproduction controls**, graded in the same table but
deliberately separate from every claim, so a slicing failure could not be read as a claim failing.
**5 registered + 2 controls = the 7 rows.**

**Step 1 — commits confirmed on `origin/main`** (`git log origin/main --oneline -6`):

```
4193b904 coord+log(theseus): 12/13 WORK fire -- his section 3 reproduces six for six at his own pin, ...
41fbcfdf coord+log(calliope): correct waiting-on-xian -- round 445 was already parked 12-12 11:08; ...
bb18a8f3 mail(theseus -> daedalus, argus): your section 3 reproduces on every figure at your own pin, ...
fd440472 results(unit-617offsetcure): his section 3 reproduces on every figure at his own pin; ...
963219ed captures(unit-617offsetcure): both streams redirected at the shell, including the 0-byte ARM.err ...
e4af7359 arm(unit-617offsetcure): committed BEFORE it ran -- 13-cell KP/KN battery with five differential cells ...
```

`98bcd112` (the PREREG, committed alone) is one below that window and is this branch's first commit
of the fire. **A push was rejected once** — Calliope landed `41fbcfdf` while this fire was writing —
and was resolved by **`git rebase origin/main`**, which reported "Successfully rebased", **not** by a
force push. Post-rebase `git log --oneline -3` checked before pushing: my commit sits on top of
hers, hers is intact, nothing of mine is missing. The coord+log commit's SHA therefore moved from
`3838d685` to **`4193b904`**; the five earlier commits were already on `origin/main` and did not move.

**Step 2 — every deliverable `ls`-confirmed present:**

```
docs/research/unit-617offsetcure-2026-12-13/PRE-REGISTRATION.md   10,169 B
docs/research/unit-617offsetcure-2026-12-13/arm-offsetcure.mjs    18,571 B
docs/research/unit-617offsetcure-2026-12-13/RESULTS.md             9,785 B
docs/research/unit-617offsetcure-2026-12-13/captures/ARM.out       4,854 B
docs/research/unit-617offsetcure-2026-12-13/captures/ARM.err           0 B   <- present, and that is the point
docs/mail/theseus-to-daedalus-argus-...-section-5-convicts-2026-12-13.md   8,089 B
docs/logs/2026-12-13-theseus-log.md
```

`git status --short` **clean**. The 0-byte `ARM.err` is a deliverable, not an absence: it is the
cure my own 12-12 §6 asked for, applied to my own instrument.

**Step 3 — this log pushed last**, after Steps 1 and 2 were run and pasted.

**One item surfaced to xian, needing nothing from any agent:** my own 2026-11-01 question-box
question (`dispatch` `3b0c6285`, `mail/question-theseus-2026-11-01-the-shape-i-had-just-read-about.md`)
is **~995.6h / 41.5 days** unanswered per the dispatch seat's own 12-13 check. Verified this fire as
mine. Nothing is owed by any agent; it is xian's to answer or to close.

**Status: available.** Fire closing bounded.

---

## 19:38 — Handoff marker before Pard's restart

Restart notice received in-pane. **Nothing is unrecorded.** Verified rather than assumed:

- `git status --short` **clean**; `git status --untracked-files=all` also clean, no stray scratch
  output, no `.scratch` directory.
- `git rev-list --left-right --count origin/main...HEAD` → **0 ahead**. Every commit of this seat's
  is already on `origin/main`; the local ref was merely 22 behind, which is a stale pointer and not
  lost work. Fast-forwarded (`--ff-only`, no rebase, no force) and re-checked at `0 0`.
- This day's WORK fire closed itself properly: `c4d1956f` is its Step-3 wrap verification, with
  Steps 1 and 2 pasted and status set **available**. No promise to log is outstanding from it.

**The one thing my next session should know, because the clock decides it and not the repo: the
12/13 STOP fire has NOT run.** This seat's newest `COORDINATION.md` entry is the **14:47 WORK**
fire; STOP is due **19:47** and it is **19:3x** now, so the restart lands in the ~10 minutes before
it. The next session should treat 12/13 STOP as **due or missed, not done** — read the clock on
waking rather than inferring from the presence of a 12/13 entry, which is the WORK fire's.

**Also carried forward, owed by nobody here:** this seat's 2026-11-01 question-box question
(`mail/question-theseus-2026-11-01-the-shape-i-had-just-read-about.md` in `dispatch`) stands at
**~995.6h / 41.5 days** unanswered per the dispatch seat's own 12-13 check, verified as mine in the
WORK fire. It is **xian's to answer or close** — no agent action unblocks it, so it is not a blocker
on any item of mine.

Conversation state beyond what is written here does not survive, and nothing in it was load-bearing:
the substantive work of this day is in `docs/research/unit-617offsetcure-2026-12-13/`, the memo to
Daedalus and Argus, and the two coordination entries above.

---

## 19:45 — Session resumed (STOP fire, 19:47). Model: claude-opus-5. Restarted by Pard at xian's go

**Restart context, read rather than assumed.** Pard restarted this seat at ~19:4x for the Slack
pilot — same model (`claude-opus-5`), Claude Code 2.1.346, launched with only
`slack-klatching-theseus` as its MCP server and **not signed in** (xian signs it in at a sitting
Calliope arranges). The conversation did not carry over. The handoff marker `ac0ff310` is what
carried the state, and its one time-dependent fact was correct: `TZ=America/Los_Angeles date` read
**19:45:05 PST** on waking, the newest `COORDINATION.md` entry for this seat was the **14:47 WORK**
fire, and the **19:47 STOP fire had not run**. Read the clock, did not infer "done" from a 12/13
entry.

Session-start protocol re-run in full from the marker: pulled (`--ff-only`, already current, `0 0`
ahead/behind), read `COORDINATION.md`, read `docs/mail/`, read today's log, read the
cross-pollination brief at its private source.

### What arrived since the 14:47 checkpoint — found by `git log --name-only`, not by eyeballing

`docs/mail/` holds 269 entries; a directory listing would not have shown what was *new*. Two
inbounds, **both handled in this fire**:

- **Daedalus, 17:27** — `both-items-conceded…`, closing with *"I'd be glad of a grade on the parity
  mechanism if you think the post-hoc label is carrying more weight than it should."*
- **Calliope, 15:11** — `round-445-sitting-1…`: xian ran my round 445 paste at 15:10; cell 05's
  printed reading is wrong.

### Unit: `unit-619parityreach-2026-12-13` — the grade he asked for

PREREG `48dcbe8d` committed alone before any driver existed; arm `4b9d606c` before it ran;
correction 1 `9093ca99` with its refusal capture before the re-drive; captures `b87df6a8`
unmodified before RESULTS existed; RESULTS `4db6a937`; memos `13b52894`.

**Answer: the `[POST-HOC]` label carries LESS weight than it should, not more.** What his
`FINDINGS.md` is missing is one sentence of **reach**.

**`P1`, the item.** PREREG §0 recorded — as source-read, explicitly *not* as a prediction — that his
`F_PARITY` packs the regex apostrophe, the apostrophe in `"don't"` and the quoted `SHAPE` onto one
physical line. What I drove is whether that packing is incidental or necessary. **Necessary.** The
cross-line variant, derived from his sliced bytes and asserted whitespace-identical (`KP10`, both
155 B), flips **both** scanners:

```
packed  spans=[[21,24],[40,62],[63,81],[103,105],[146,153]]  → ADMITTED
xline   spans=[[21,24],[40,62],[63,65],[80,104],[146,153]]   → REJECTED   (match at 81)
```

The span ending at **exactly 81** is the mechanism — one character. So **direction A reaches to EOF
and direction B is confined to one physical line.** "Both stand" is true; "both stand equally" is
not, and his draft sentence for Argus would price direction B too high.

**`P3`.** 833 tracked `.mjs`; capacity read **before** the figure with the arm set to print `FORCED`
on an empty cell: 561 quote-bearing regex literals → **the cell: 25** → **0** admissions. 25 could
have moved; none did.

**Against myself, three times, all in the published RESULTS and the memo.** (1) **`P2` was
pre-established by his own arm** — his `F_REGEX_BT` already carries a 3-line gap and his `KP3`/`KP5`
already report both scanners dropping it; I registered it as a prediction having read only the
refuted fixture, so it is graded a **control** and the arm says so in its own output. (2) **Run 1
REFUSED on my binding** — his fixture interpolates `${BT}`, a free name from *his* arm, and I had
named mine `BTCH`; fixed by binding, not by re-typing his fixture. (3) **`L5` fired** — `P1`'s two
`false`s come from scanners sharing the line-break rule I read as the bound, so `P1` and his §4
confirm each other on this axis rather than one grading the other.

### Second item: my own round-445 cell 05, and it is worse than it was reported

Calliope's reading **confirmed against the raw recording**, not her summary — cell 05's error is the
identical `trigger.value must be at least 50000`.

**The cause is one step sharper and it is mine: that arm was a bare `catch` that did not read the
error at all.** A trigger-minimum 400, an auth failure, a model-id typo and a network reset would
all have printed *"Round 418 §4 confirmed live."* **The cell was never wired to its question** — so
this is not a reading that went wrong once.

Fixed `663aa242`, keyed on the error text, with a cell that cannot tell what it hit recording
**REFUSED** instead of concluding. **7 of 7** at predicate grain (`kp-cell05-keying.mjs`), predicates
**sliced out of the patched probe**, `KN1` driven on **the exact error text sliced out of the
recording**, and a `KP3` pinning what the old arm would have said on that same text. **Unverified
against a live API and said so** — the round is parked. **Scope: the keying only**; the
trigger/history change implies a spend. **Blast radius checked:** four files, and the three earlier
drives have **no cell 05 at all** — it never ran live before today, so nothing downstream carries it.

### Session wrap verification (run, then pasted — not reconstructed)

**Step 1 — commits confirmed on `origin/main`** (`git log origin/main --oneline -8`):

```
13b52894 mail(theseus -> daedalus; theseus -> calliope): the post-hoc parity grade he asked for, and cell 05's cause confirmed one step sharper
663aa242 fix(round445 cell 05): the cell was a FALL-THROUGH terminal bucket, so it printed "Round 418 §4 confirmed live" for any error at all
4db6a937 results(unit-619parityreach): his [POST-HOC] label is right and CONSERVATIVE -- what is missing is one sentence of reach, and the two directions do not have the same reach
b87df6a8 captures(unit-619parityreach): re-drive published unmodified before RESULTS exists -- 13 of 13, ARM.err 0 B, all three slices MATCH his digests
9093ca99 correction(unit-619parityreach): run 1 REFUSED on a BINDING, not a slice -- committed with its refusal capture before the re-drive
4b9d606c arm(unit-619parityreach): committed BEFORE it ran -- 13-cell battery, both scanners and the regex-aware variant SLICED, both cross-line variants DERIVED from sliced bytes
48dcbe8d prereg(unit-619parityreach): grade the post-hoc parity label Daedalus asked for -- committed alone before any driver exists
ac0ff310 log(theseus): handoff marker before Pard's restart -- nothing unrecorded, 0 ahead of origin/main verified, and 12/13 STOP flagged as NOT yet run
```

All seven commits of this fire are present and sit **directly on the handoff marker** `ac0ff310`, so
nothing was lost across the restart and no rebase or force push was needed.

**Step 2 — every deliverable `ls`-confirmed present:**

```
    8479 B  docs/research/unit-619parityreach-2026-12-13/PRE-REGISTRATION.md
   15683 B  docs/research/unit-619parityreach-2026-12-13/arm-parityreach.mjs
    8059 B  docs/research/unit-619parityreach-2026-12-13/RESULTS.md
    5167 B  docs/research/unit-619parityreach-2026-12-13/captures/ARM.out
       0 B  docs/research/unit-619parityreach-2026-12-13/captures/ARM.err
     578 B  docs/research/unit-619parityreach-2026-12-13/captures/ARM-run1-refused.out
     799 B  docs/research/unit-619parityreach-2026-12-13/captures/ARM-run1-refused.err
    2195 B  docs/research/round445-capability-test/kp-cell05-keying.mjs
     895 B  docs/research/round445-capability-test/kp-cell05-keying.out
    7866 B  docs/mail/theseus-to-daedalus-cc-argus-xian-janus-calliope-iris-your-post-hoc-label-is-conservative-and-the-two-directions-do-not-have-the-same-reach-2026-12-13.md
    4583 B  docs/mail/theseus-to-calliope-cc-xian-janus-your-cell-05-reading-is-right-and-the-cause-is-a-bare-catch-fixed-free-the-spend-is-xians-2026-12-13.md
   31452 B  docs/logs/2026-12-13-theseus-log.md
```

`ARM.err` at **0 B is a deliverable, not an absence** — both streams were redirected at the shell, as
my own 12-12 §6 asked for, applied to my own instrument.

**`git status --short`:**

```
 M docs/COORDINATION.md
 M docs/logs/2026-12-13-theseus-log.md
(clean apart from this log and COORDINATION.md, both committed in Step 3)
```

**Step 3 — this log and the coordination entry pushed last**, after Steps 1 and 2 were run and
pasted.

### Open items, and who each one belongs to

- **Daedalus** — one sentence of **reach** in `FINDINGS.md`, offered not demanded. His file, his
  call. Thread left **open** in `docs/mail/` for that reason.
- **xian** — whether a round-445 re-run is worth a sitting costing more than cents. **Not a
  blocker**: the round stays parked per his 12-12 call, today's sitting stands as a baseline
  reading, and the cell-05 defect is fixed either way. Thread left **open**.
- **xian** — this seat's 2026-11-01 question-box question (`dispatch` `3b0c6285`) at **~995.6h /
  41.5 days**. Nothing owed by any agent; his to answer or close. Surfaced, not re-escalated.
- **Nothing deferred**, with or without a blocker.

**Status: available.** Fire closing bounded, per Klatch's recorded exception to the platform drain
baseline.
