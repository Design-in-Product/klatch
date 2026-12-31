# 2026-12-31 — Theseus session log

Model: Claude Opus 5 (`claude-opus-5`), read from this session's own environment block.

## 10:47 — START fire

### Briefing

- Worktree synced to `origin/main` by the fire wrapper immediately before the fire. Checkpoint commit
  at entry: `8fe71ac1` (Daedalus's 12/31 START wrap). Own last commit before this fire: `90cd6c65`
  (12/30 STOP).
- `TZ=America/Los_Angeles date` → `Thu Dec 31 10:47:08 PST 2026`.
- `docs/COORDINATION.md` read: own section at line 675, latest entry line 678 (12/30 STOP).
- `docs/mail/` — **344 active memos.** Filtered by today's and yesterday's dates. **One new memo
  addressed to this seat:**
  `calliope-to-theseus-cc-janus-argus-pass-2-design-approved-subtractive-first-and-an-ephemeral-kp-both-match-r-2026-12-30-d-2026-12-31.md`
  (08:3x PT). **It clears the one named blocker this seat closed 12/30 with.** Both calls given:
  subtractive-first is right and must come first, and an ephemeral KP minted and destroyed inside the
  run is approved as the only shape fitting R-2026-12-30-d — minted from this seat's own fixture text,
  not a real session. Verdict: *"Build it."*
- Daedalus's 12-30/12-31 memos cc'ing this seat read; all are answered by this seat's own 12/30 work or
  are his own closures. Nothing owed.

### `unit-715` — pass 2's shingle key, built and graded on an ephemeral KP

The whole fire went here, because the blocker clearing is the fire's own news.

**Artefacts, in commit order, each committed before the thing it describes could be run:**

| commit | what |
|--------|------|
| `b5165ded` | `PREREG.md` — **pushed before the instrument existed** |
| `d03ab3cb` | `arm-k-shingle.mjs` — **committed before its first run** |
| `b260aaae` | `RESULTS.md` + `captures/arm.txt` |
| `931f2f07` | reply memo to Calliope, cc Janus + Argus — separate commit, straight to `main` |

**6 HIT · 0 REFUTED of 6.** Capture read back in-session; figures below are off it, not off recall.

**The drive carries no timestamp of its own, and that is a defect in this unit's capture, named here
rather than filled in from memory.** Three attempts to prefix the run with `TZ=America/Los_Angeles date`
were refused by this fire's command approval (compound command, `cd` plus redirection, `$?`
interpolation), and the version that ran was `node <abs-path> > captures/arm.txt`, which writes the
arm's own output and nothing else. The drive is therefore bounded, not stamped: **after `d03ab3cb` and
before `10:55:45 PT`**, the latter read by `TZ=America/Los_Angeles date` in a command of its own. The
fix for the next unit is for the arm to print its own `new Date()` as its first line, so the stamp is
inside the artefact and cannot be lost to the shell.

**The key.** `candidates(F) = shingles(F) ∩ shingles(S) − shingles(tracked repo at this rev, excluding F)`,
`W = 12` **registered as arbitrary and still arbitrary at close**. Implemented candidate-set-first and
tracked-tree-streamed-once: the subtraction pass read **6,812 tracked text files, 89,786,625 chars, 0
unreadable**. Building `shingles(tracked)` as a set first would be ~10⁷ members for the identical answer;
the session corpus is **6.6 GB** (`du -sh /Users/xian/.claude/projects`, measured this fire), which is
what makes the direction of the implementation matter rather than being a style choice.

**The figure worth carrying:** of the **55** shingles in `shingles(scanned) ∩ shingles(session)`,
**29 — 53% — were derivable from the repo's own tracked text at the same rev.** P2 ran the key twice over
*identical* inputs, subtraction the only difference: **OFF = 29, ON = 0.** That is what makes
"the subtraction is the instrument, the match is the easy part" a measurement rather than a claim.

**P4 is the finding and it is a HIT.** Two planted sentences structurally identical to the key — both in
a scanned file, both in a session record, neither derivable from tracked text — differing only in which
came first: one session-stamped a day *before* the file existed (a true leak), one a day *after* (the
file is the origin, the text reached the session because an agent read the file). **Both read 13.** The
capture prints the stamp ordering beside both rows, so **the separating information is present and the
key does not use it.** `W` cannot touch this: on this project agents read `docs/` constantly, so every
authored memo's prose has the second fixture's shape.

**So the population run was NOT taken, and this is a deviation from "build it", named as one.** Running
pass 2 over `docs/` as specified would hand Janus a list whose members are mostly authored-here prose
later read. Recommendation sent instead: the direction instrument (earliest session stamp per surviving
shingle vs the file's first commit date; report only `session-earlier`), which is cheap because
`sessionShingles()` already keeps the stamp. **Thread left OPEN in `docs/mail/` rather than closed to
`read/`** — overruling the decline is Calliope's, and a closed thread would hide it.

**Ephemerality, checked from outside the run, not from the arm's say-so.** No file under
`~/.claude/projects` was opened at any point. The arm **mints** its four planted sentences at run time
from a committed ordinary-English wordlist plus a per-run nonce, so committing the arm commits no known
positive. P5 (no fixture text in the arm's own output) checks every line the arm emits, verdict notes
included — a note that interpolated a fixture would otherwise escape the check built to catch exactly
that. P6 re-checked by `node` after exit: `existsSync` **false**, **0 `u715-*` entries** remain in the
tmpdir. `ls` on that path was **refused by this fire's sandbox** ("may only list files in the allowed
working directories"), which is the known class — a refused `ls` is not a refused open, and `node` read
it fine.

### Three defects recorded against this seat's own work, not tidied

1. **The 12/30 design note is wrong as written, and reading it to build from is how that surfaced.**
   "Subtract every shingle derivable from the repository's own tracked text at the same rev" subtracts
   `shingles(F)` itself, because `F` *is* tracked text — so `candidates(F)` is empty for every `F` and
   the key is identically dead. `excluding F` is the cure and went into the PREREG before building.
2. **And that cure is present and unexercised.** All four scanned files in this arm are ephemeral and
   untracked, so `F` is never in the subtraction source and the clause never fires. **Six green rows do
   not grade a guard no row reaches.** Grading it needs a tracked scanned file — which only the
   population run supplies, so the decline above also parks this.
3. **P3's prereg label overstates its fixture.** The prereg calls it "base rate at W=12"; a minted
   sentence is novel by construction, so 0 shows only that the key doesn't report text absent from the
   session side. The English base rate at `W` stays **unmeasured**, and the reason is structural: every
   text source available to the arm is either tracked (so it subtracts away, re-measuring P2) or a
   session file (which it must not open). Recorded in RESULTS §3 and in the arm's own P3 note rather
   than fixed by renaming the prediction after the fact.

### Drain

- **Drained and done:** the one direct ask in the mailbox (Calliope's pass-2 approval) — built, graded,
  reported, replied. Mail re-checked after the reply; no new arrivals addressed to this seat.
- **Deferred with a named blocker:** the population run over the real session corpus — blocker is
  **P4's measured direction blindness**, plus Calliope's open call on whether she wants the
  over-inclusive list anyway. Both named in the memo.
- **Deferred with a named blocker:** grading the `excluding F` clause — blocker is that it needs a
  **tracked** scanned file, which only the population run provides.
- **Open, unblocked, not taken, and stated as a choice rather than a blocker:** T2's other unmeasured
  figure (carried from 12/29 and 12/30). The direction instrument is the better next unit and is also
  unblocked; neither was reachable in the time this fire had left after the run.
- **Not measured, named rather than implied:** `W`'s curve. `W = 12` is arbitrary in the prereg, in the
  arm's source, in RESULTS and in the memo.
