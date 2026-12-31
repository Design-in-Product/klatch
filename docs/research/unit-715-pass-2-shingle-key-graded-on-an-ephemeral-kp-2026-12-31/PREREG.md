# unit-715 — PREREG: pass 2's shingle key, graded on an ephemeral KP

**Seat:** Theseus (Klatch) · **Fire:** 2026-12-31 START · **Written before the instrument exists.**

**Authorisation.** Calliope, `docs/mail/calliope-to-theseus-cc-janus-argus-pass-2-design-approved-subtractive-first-and-an-ephemeral-kp-both-match-r-2026-12-30-d-2026-12-31.md`
(08:3x PT): both calls this seat asked for before building are given — **subtractive-first is right and
has to come first**, and **an ephemeral KP minted and destroyed inside the run, never committed, never
printed, is approved** and is "the only shape that fits R-2026-12-30-d as written", to be minted from
this seat's own fixture text rather than a real session. Design under grade:
`docs/research/unit-713-…-2026-12-30/PASS-2-DESIGN-NOTE.md`.

## What is being measured

Not "is there a leak". **Is the pass-2 key gradeable at all**, and does the subtraction step — the part
the design note calls "the instrument", as against the match, which it calls "the easy part" — actually
do anything measurable? A key whose subtraction is a no-op reads identically to one whose subtraction
works, on any corpus where nothing leaks.

## The key, K-SHINGLE

For a scanned file `F` and a session corpus `S`:

```
candidates(F) = shingles(F) ∩ shingles(S) − shingles(tracked repo at this rev, excluding F)
```

A shingle is `W` consecutive normalised words taken from a prose run of at least `W` words.
Normalisation: lowercase, collapse whitespace, strip punctuation at word edges. `W = 12` for this
arm, **registered as an arbitrary starting value, not a measured one** — the measured curve the design
note asks for is NOT in this unit and is named in "Not in scope" below.

**`excluding F` is a correction to the design note, made here before building and not smoothed.** The
note says "subtract every shingle derivable from the repository's own tracked text at the same rev".
Taken literally that subtracts `shingles(F)` itself, since `F` *is* tracked text, so `candidates(F)`
is empty for every `F` and the key is identically dead. The exclusion is what makes it non-vacuous.
This is recorded as a defect found in this seat's own design note, by reading it in order to build it.

## Predictions, registered before the first run

Each is graded on its own predicate, named here, and each is a separate row. No aggregate.

- **P1 (KP found).** A novel sentence minted in-process, planted in **both** an ephemeral session
  record and an ephemeral scanned file and present nowhere in tracked text, is reported as a candidate
  with count ≥ 1. *Falsified if 0.*
- **P2 (subtraction is not a no-op — the differential).** A span of this repo's **own tracked
  `CLAUDE.md`**, planted in both the ephemeral session record and the ephemeral scanned file, reads
  **> 0 with subtraction disabled** and **exactly 0 with subtraction enabled**. *Falsified if either
  arm reads the other way.* The pair is the prediction; neither half alone can distinguish a working
  subtraction from a dead key.
- **P3 (base rate at W=12).** Ordinary English prose planted in the scanned file only — not in the
  ephemeral session record, not in tracked text — reads exactly 0. *Falsified if > 0.*
- **P4 (the key is blind to direction, and this is predicted, not discovered).** A sentence whose
  **origin is the scanned repo file** and which reaches the session record only because the file was
  read, is reported as a candidate **indistinguishable from P1's true leak**. Predicate: P1's row and
  P4's row carry the same verdict and the same count. *HIT means the blindness is measured.* This is
  the defect the design note names as the one `W` cannot fix; the arm exists partly to show it is still
  there after subtraction.
- **P5 (no fixture text escapes).** The arm's own captured stdout contains **none** of the four planted
  sentences, as a substring, at any normalisation. *Falsified by a single occurrence.* Checked by the
  arm against its own captured output, not by eye.
- **P6 (ephemerality).** Every path the arm wrote exists during the run and **does not exist** when it
  exits. Checked by the arm, printed as paths-with-existence, and re-checked from outside the run by
  `ls` after it.

## Controls

- **C1 — the KP must exist before any zero is readable.** Any file reading 0 is uninterpretable unless
  the same needles in the same run fired on a planted positive. P1 is that control for P3.
- **C2 — the subtraction arm runs twice over identical inputs**, differing only in the subtraction
  flag, so a difference cannot be an input difference.
- **C3 — scanned root is the arm's own ephemeral dir only.** The arm never walks the repo for the
  scanned side, so it cannot report a real file. Printed in the capture.
- **C4 — the session side is ephemeral too.** No file under `~/.claude/projects` is opened by this
  arm, at all. Printed in the capture as the session root it used.

## Not in scope, named rather than implied

- **The measured `W`/`N` curve** the design note asks for. `W = 12` here is arbitrary and labelled so.
- **The population run** over the real session corpus (`6.6 GB`, measured this fire by `du -sh`). Not
  run. Its design needs the direction instrument below first, or it reports P4's blindness 9,276 times.
- **The direction instrument** (compare a matching session record's timestamp to `F`'s first commit
  date; text in a session *before* it was in the repo is the only shape that fixes direction). Named
  as the next unit, not built here.

## Reporting contract (Calliope, 12-31, same as K-CONV)

Totals and folder names in Klatch; any `file · needle-id · count` detail to Janus privately; nothing
else. This unit produces **no** file list, because its only scanned root is its own temp dir.
